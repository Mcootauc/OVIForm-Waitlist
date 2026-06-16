"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { collection, query, orderBy, onSnapshot, deleteDoc, doc } from "firebase/firestore";
import { signOut } from "firebase/auth";
import { auth, db } from "@/lib/firebase";
import { useAuth } from "@/lib/useAuth";
import { WaitlistEntry } from "@/lib/types";
import { Button } from "@/components/Button";
import { WaitlistCard } from "@/components/WaitlistCard";

export default function ListPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [entries, setEntries] = useState<WaitlistEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/login");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (!user) return;

    const q = query(collection(db, "waitlist"), orderBy("createdAt", "asc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          clientName: data.clientName,
          petName: data.petName,
          reasonForVisit: data.reasonForVisit,
          needsInfoUpdate: data.needsInfoUpdate,
          phone: data.phone,
          createdAt: data.createdAt,
        } as WaitlistEntry;
      });

      // Handle local writes where createdAt might be null.
      // Firestore sorts nulls first, but we want new local writes at the end.
      docs.sort((a, b) => {
        if (!a.createdAt && !b.createdAt) return 0;
        if (!a.createdAt) return 1; // Put nulls (new local writes) at the end
        if (!b.createdAt) return -1;
        return a.createdAt.toMillis() - b.createdAt.toMillis();
      });

      setEntries(docs);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const handleRemove = async (id: string) => {
    try {
      await deleteDoc(doc(db, "waitlist", id));
    } catch (err) {
      console.error("Error removing document:", err);
      alert("Failed to remove document.");
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      router.replace("/login");
    } catch (err) {
      console.error("Error signing out:", err);
    }
  };

  if (authLoading || (!user && loading)) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-muted">Loading...</p>
      </div>
    );
  }

  if (!user) return null; // Will redirect

  return (
    <div className="min-h-screen bg-background py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-navy">Waitlist Queue</h1>
          <Button variant="secondary" onClick={handleSignOut}>
            Sign out
          </Button>
        </div>

        {loading ? (
          <p className="text-muted text-center">Loading queue...</p>
        ) : entries.length === 0 ? (
          <div className="rounded-lg bg-white p-8 text-center shadow-sm">
            <p className="text-muted">No clients waiting.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {entries.map((entry) => (
              <WaitlistCard
                key={entry.id}
                entry={entry}
                onRemove={handleRemove}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

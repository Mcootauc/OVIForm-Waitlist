"use client";

import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { WaitlistInput } from "@/lib/types";
import { Alert } from "@/components/Alert";
import { FormField } from "@/components/FormField";
import { Checkbox } from "@/components/Checkbox";
import { Button } from "@/components/Button";

export default function CheckinPage() {
  const [formData, setFormData] = useState<WaitlistInput>({
    clientName: "",
    petName: "",
    reasonForVisit: "",
    needsInfoUpdate: false,
    phone: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    // Basic required-field validation
    if (!formData.clientName.trim() || !formData.petName.trim() || !formData.reasonForVisit.trim() || !formData.phone.trim()) {
      setError("Please fill out all required fields.");
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, "waitlist"), {
        ...formData,
        createdAt: serverTimestamp(),
      });
      setSuccess(true);
      setFormData({
        clientName: "",
        petName: "",
        reasonForVisit: "",
        needsInfoUpdate: false,
        phone: "",
      });
    } catch (err: any) {
      console.error("Error adding document: ", err);
      setError("Failed to submit. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-navy">
          Check-in for Visit
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white px-6 py-8 shadow-sm sm:rounded-lg sm:px-10">
          {success && (
            <Alert
              variant="success"
              title="Check-in successful!"
              action={
                <button
                  type="button"
                  onClick={() => setSuccess(false)}
                  className="text-sm font-medium text-primary hover:text-primary-hover"
                >
                  Check in another pet
                </button>
              }
            >
              You have been added to our waitlist. We will be with you shortly.
            </Alert>
          )}

          {error && <Alert variant="error">{error}</Alert>}

          <form className="space-y-6" onSubmit={handleSubmit}>
            <FormField
              id="clientName"
              name="clientName"
              label="Your Name *"
              required
              value={formData.clientName}
              onChange={handleChange}
            />

            <FormField
              id="petName"
              name="petName"
              label="Pet's Name *"
              required
              value={formData.petName}
              onChange={handleChange}
            />

            <FormField
              id="phone"
              name="phone"
              label="Phone Number *"
              type="tel"
              required
              value={formData.phone}
              onChange={handleChange}
            />

            <FormField
              id="reasonForVisit"
              name="reasonForVisit"
              label="Reason for Visit *"
              multiline
              required
              value={formData.reasonForVisit}
              onChange={handleChange}
            />

            <Checkbox
              id="needsInfoUpdate"
              name="needsInfoUpdate"
              label="I need to update my contact or pet info"
              checked={formData.needsInfoUpdate}
              onChange={handleChange}
            />

            <div>
              <Button
                type="submit"
                loading={loading}
                loadingText="Submitting..."
                disabled={success}
                fullWidth
              >
                Check In
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

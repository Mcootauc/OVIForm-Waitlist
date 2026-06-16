import React from "react";
import { WaitlistEntry } from "@/lib/types";
import { Button } from "./Button";

interface WaitlistCardProps {
  entry: WaitlistEntry;
  onRemove: (id: string) => void;
}

export function WaitlistCard({ entry, onRemove }: WaitlistCardProps) {
  const displayTime = entry.createdAt
    ? new Date(entry.createdAt.toMillis()).toLocaleTimeString()
    : "Just now";

  return (
    <div className="rounded-lg bg-white p-6 shadow-sm flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
      <div className="space-y-2 flex-1">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-lg font-semibold text-navy">{entry.petName}</h2>
            <p className="text-sm font-medium text-muted">Client: {entry.clientName}</p>
          </div>
          {entry.needsInfoUpdate && (
            <span className="inline-flex items-center rounded-md bg-yellow-50 px-2 py-1 text-xs font-medium text-yellow-800 ring-1 ring-inset ring-yellow-600/20">
              Needs Info Update
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-muted">
          <p>
            <span className="font-medium text-navy">Phone:</span> {entry.phone}
          </p>
          <p>
            <span className="font-medium text-navy">Time:</span> {displayTime}
          </p>
          <p className="sm:col-span-2">
            <span className="font-medium text-navy">Reason:</span> {entry.reasonForVisit}
          </p>
        </div>
      </div>

      <div className="sm:ml-4 flex-shrink-0">
        <Button
          variant="danger"
          onClick={() => onRemove(entry.id)}
          fullWidth
          className="sm:w-auto"
        >
          Remove
        </Button>
      </div>
    </div>
  );
}

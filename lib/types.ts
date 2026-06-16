import { Timestamp } from "firebase/firestore";

export interface WaitlistEntry {
  id: string;
  clientName: string;
  petName: string;
  reasonForVisit: string;
  needsInfoUpdate: boolean;
  phone: string;
  createdAt: Timestamp | null;
}

export type WaitlistInput = Omit<WaitlistEntry, "id" | "createdAt">;

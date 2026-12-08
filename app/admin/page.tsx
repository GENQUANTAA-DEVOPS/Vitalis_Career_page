import type { Metadata } from "next";
import { AdminDashboard } from "@/components/AdminDashboard";

export const metadata: Metadata = {
  title: "Admin Portal | Vitalis Workforce Careers",
  description:
    "Manage Vitalis Workforce job postings, hiring drives, and incoming candidate applications.",
};

export default function AdminPage() {
  return <AdminDashboard />;
}

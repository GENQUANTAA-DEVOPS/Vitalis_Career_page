import { Navigate, Route, Routes } from "react-router-dom";
import { JobsProvider } from "@/context/JobsContext";
import { CareersPortal } from "@/components/CareersPortal";
import { AdminDashboard } from "@/components/AdminDashboard";

export default function App() {
  return (
    <JobsProvider>
      <Routes>
        <Route path="/" element={<CareersPortal />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </JobsProvider>
  );
}

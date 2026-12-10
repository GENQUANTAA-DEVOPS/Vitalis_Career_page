import { useState } from "react";
import { Hero } from "@/components/Hero";
import { DepartmentFilter, JobList } from "@/components/JobList";
import { JobApplyDrawer } from "@/components/JobApplyDrawer";
import { HiringProcess } from "@/components/HiringProcess";
import { Navbar } from "@/components/Navbar";
import { JobPosting } from "@/lib/types";

export function CareersPortal() {
  const [searchQuery, setSearchQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("All Locations");
  const [workTypeFilter, setWorkTypeFilter] = useState("All Types");
  const [selectedDepartment, setSelectedDepartment] =
    useState<DepartmentFilter>("All Departments");
  const [selectedJob, setSelectedJob] = useState<JobPosting | null>(null);

  const handleResetFilters = () => {
    setSearchQuery("");
    setLocationFilter("All Locations");
    setWorkTypeFilter("All Types");
    setSelectedDepartment("All Departments");
  };

  return (
    <div className="bg-[#FAFAFA]">
      <Navbar />
      <Hero
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        locationFilter={locationFilter}
        onLocationChange={setLocationFilter}
        workTypeFilter={workTypeFilter}
        onWorkTypeChange={setWorkTypeFilter}
      />
      <JobList
        searchQuery={searchQuery}
        locationFilter={locationFilter}
        workTypeFilter={workTypeFilter}
        selectedDepartment={selectedDepartment}
        onSelectDepartment={setSelectedDepartment}
        onSelectJob={setSelectedJob}
        onResetFilters={handleResetFilters}
      />
      <HiringProcess />
      <JobApplyDrawer job={selectedJob} onClose={() => setSelectedJob(null)} />
    </div>
  );
}

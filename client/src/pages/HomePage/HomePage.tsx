import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  BookmarkIcon,
  BriefcaseIcon,
  CurrencyDollarIcon,
  MagnifyingGlassIcon,
  MapPinIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";
import Divider from "@/components/core-ui/Divider";
import PortalLayout from "@/components/layouts/portal/PortalLayout";
import JobsService from "@/services/jobs.service";

interface Job {
  _id: string;
  job_description: string;
  created_date: string;
  is_active: boolean;
  posted_by: { email: string } | null;
  job_type_id: { job_type: string } | null;
  company_id: { company_name: string } | null;
  job_location_id: { city: string; state: string; country: string } | null;
}

const HomePage = () => {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [totalCount, setTotalCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  const fetchJobs = useCallback(async (page = 1, search = "") => {
    try {
      setLoading(true);
      const jobsService = new JobsService();
      const params: any = { page, limit: 9 };
      if (search) {
        params.search = search;
      }
      const response = await jobsService.getJobs(params);
      setJobs(response.jobs || []);
      setTotalCount(response.pagination?.count || 0);
      setCurrentPage(response.pagination?.current || 1);
      setTotalPages(response.pagination?.total || 1);
      if (response.jobs && response.jobs.length > 0) {
        setSelectedJob(response.jobs[0]);
      }
      setError("");
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch jobs");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchJobs(1);
  }, [fetchJobs]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchJobs(1, searchQuery);
  };

  const handleJobClick = (job: Job) => {
    setSelectedJob(job);
  };

  const handleApply = (jobId: string) => {
    navigate(`/jobs/${jobId}`);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  };

  return (
    <PortalLayout title="Home">
      <div className="flex gap-6">
        {/* Left Sidebar - Filters */}
        <aside className="sticky top-24 hidden w-64 shrink-0 xl:block">
          <div className="overflow-hidden rounded-lg bg-white shadow">
            <div className="px-4 py-5 sm:p-6">
              <h4 className="text-lg font-semibold text-gray-900">Filters</h4>
              <div className="py-5"><Divider /></div>

              <div>
                <h5 className="text-sm font-semibold text-gray-900 mb-2">Sort By</h5>
                <div className="grid grid-cols-2 gap-2">
                  {["Most Recent", "A-Z", "Top Salary", "Trending"].map((item) => (
                    <div key={item} className="flex items-center gap-x-2">
                      <input
                        id={`sort-${item}`}
                        name="sort-by"
                        type="radio"
                        className="h-4 w-4 text-indigo-600 focus:ring-indigo-500"
                      />
                      <label htmlFor={`sort-${item}`} className="text-xs text-gray-900">{item}</label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="py-5"><Divider /></div>

              <div>
                <h5 className="text-sm font-semibold text-gray-900 mb-2">Job Type</h5>
                <div className="space-y-2">
                  {["Full-time", "Part-time", "Contract", "Remote"].map((item) => (
                    <label key={item} className="flex items-center gap-2 text-sm text-gray-700">
                      <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-600" />
                      {item}
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="mb-6">
            <div className="flex gap-4">
              <div className="relative flex-1">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="block w-full h-10 rounded-md border-0 py-1.5 pl-10 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm"
                  placeholder="Search jobs..."
                />
              </div>
              <button
                type="submit"
                className="rounded-md bg-indigo-600 px-6 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
              >
                Search
              </button>
            </div>
          </form>

          {/* Results Count */}
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Latest Jobs</h3>
            <span className="text-sm text-gray-500">{totalCount} jobs found</span>
          </div>

          {loading && (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
          )}

          {error && (
            <div className="rounded-md bg-red-50 p-4 mb-4">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          {/* Jobs Grid */}
          {!loading && !error && jobs.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {jobs.map((job) => (
                <div
                  key={job._id}
                  onClick={() => handleJobClick(job)}
                  className={`cursor-pointer overflow-hidden rounded-lg bg-white shadow hover:shadow-md transition-shadow ${
                    selectedJob?._id === job._id ? "ring-2 ring-indigo-500" : ""
                  }`}
                >
                  <div className="p-4">
                    <div className="flex gap-4">
                      <div className="rounded w-12 h-12 bg-indigo-50 flex items-center justify-center shrink-0">
                        <BriefcaseIcon className="h-6 w-6 text-indigo-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-base font-semibold text-gray-900 truncate">
                          {job.job_type_id?.job_type || "Job Position"}
                        </h4>
                        <p className="text-sm text-gray-500 truncate">
                          {job.company_id?.company_name || "Company"}
                        </p>
                        <div className="flex items-center gap-1 mt-1 text-xs text-gray-400">
                          <MapPinIcon className="h-3 w-3" />
                          <span className="truncate">
                            {job.job_location_id
                              ? `${job.job_location_id.city}, ${job.job_location_id.state}`
                              : "Location"}
                          </span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mt-3 line-clamp-2">
                      {job.job_description}
                    </p>
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                      <span className="inline-flex items-center rounded-full bg-indigo-50 px-2 py-0.5 text-xs text-indigo-700">
                        {job.job_type_id?.job_type || "Full-time"}
                      </span>
                      <div className="flex items-center gap-1 text-xs text-gray-400">
                        <ClockIcon className="h-3 w-3" />
                        {formatDate(job.created_date)}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && !error && jobs.length === 0 && (
            <div className="text-center py-12">
              <BriefcaseIcon className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No jobs found. Try adjusting your search.</p>
            </div>
          )}

          {/* Pagination */}
          {!loading && totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-6">
              <button
                onClick={() => fetchJobs(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-3 py-1 rounded-md text-sm font-medium bg-white text-gray-700 ring-1 ring-gray-300 hover:bg-gray-50 disabled:opacity-50"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => fetchJobs(page)}
                  className={`px-3 py-1 rounded-md text-sm font-medium ${
                    currentPage === page
                      ? "bg-indigo-600 text-white"
                      : "bg-white text-gray-700 ring-1 ring-gray-300 hover:bg-gray-50"
                  }`}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => fetchJobs(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-3 py-1 rounded-md text-sm font-medium bg-white text-gray-700 ring-1 ring-gray-300 hover:bg-gray-50 disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </main>

        {/* Right Sidebar - Job Details */}
        <aside className="sticky top-24 hidden w-72 shrink-0 xl:block">
          <div className="overflow-hidden rounded-lg bg-white shadow">
            <div className="p-4">
              {selectedJob ? (
                <>
                  <div className="flex items-start gap-3">
                    <div className="rounded w-14 h-14 bg-indigo-50 flex items-center justify-center shrink-0">
                      <BriefcaseIcon className="h-7 w-7 text-indigo-600" />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-lg font-semibold text-gray-900">
                        {selectedJob.job_type_id?.job_type || "Position"}
                      </h2>
                      <p className="text-sm text-gray-500">
                        {selectedJob.company_id?.company_name}
                      </p>
                    </div>
                  </div>

                  <div className="py-3"><Divider /></div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPinIcon className="h-4 w-4 text-gray-400" />
                      <span>
                        {selectedJob.job_location_id
                          ? `${selectedJob.job_location_id.city}, ${selectedJob.job_location_id.country}`
                          : "Remote"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <ClockIcon className="h-4 w-4 text-gray-400" />
                      <span>{formatDate(selectedJob.created_date)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="inline-flex items-center rounded-full bg-indigo-50 px-2 py-0.5 text-xs text-indigo-700">
                        {selectedJob.job_type_id?.job_type}
                      </span>
                    </div>
                  </div>

                  <div className="py-3"><Divider /></div>

                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-2">Description</h3>
                    <p className="text-sm text-gray-600 line-clamp-4">
                      {selectedJob.job_description}
                    </p>
                  </div>

                  <button
                    onClick={() => handleApply(selectedJob._id)}
                    className="w-full mt-4 rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
                  >
                    Apply Now
                  </button>
                </>
              ) : (
                <div className="text-center py-8">
                  <BriefcaseIcon className="h-10 w-10 text-gray-300 mx-auto mb-3" />
                  <p className="text-sm text-gray-500">Select a job to view details</p>
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>
    </PortalLayout>
  );
};

export default HomePage;

import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  BriefcaseIcon,
  MapPinIcon,
  CalendarIcon,
  BuildingOfficeIcon,
  ArrowLeftIcon,
  BookmarkIcon,
} from "@heroicons/react/24/outline";
import PortalLayout from "@/components/layouts/portal/PortalLayout";
import JobsService from "@/services/jobs.service";
import JobApplicationsService from "@/services/job-applications.service";

interface JobDetail {
  _id: string;
  job_description: string;
  created_date: string;
  is_active: boolean;
  posted_by: { email: string } | null;
  job_type_id: { job_type: string } | null;
  company_id: {
    company_name: string;
    profile_description: string;
  } | null;
  job_location_id: {
    street_address: string;
    city: string;
    state: string;
    country: string;
    zip_code: string;
  } | null;
}

const JobDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [job, setJob] = useState<JobDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      if (!id) return;
      try {
        setLoading(true);
        const jobsService = new JobsService();
        const response = await jobsService.getJob(id);
        setJob(response.job);
      } catch (err: any) {
        setError(err.response?.data?.message || "Failed to fetch job details");
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id]);

  const handleApply = async () => {
    if (!id) return;
    try {
      setApplying(true);
      const appService = new JobApplicationsService();
      await appService.applyForJob(id);
      setApplied(true);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to apply for job");
    } finally {
      setApplying(false);
    }
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (loading) {
    return (
      <PortalLayout title="Job Details">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
      </PortalLayout>
    );
  }

  if (error || !job) {
    return (
      <PortalLayout title="Job Details">
        <div className="max-w-3xl mx-auto mt-8">
          <div className="rounded-lg bg-white shadow p-6 text-center">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              {error || "Job not found"}
            </h2>
            <button
              onClick={() => navigate("/")}
              className="text-indigo-600 hover:text-indigo-500 font-medium"
            >
              Back to Jobs
            </button>
          </div>
        </div>
      </PortalLayout>
    );
  }

  return (
    <PortalLayout title="Job Details">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeftIcon className="h-5 w-5" />
          Back to Jobs
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Job Header */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-start gap-4">
                <div className="rounded-lg w-16 h-16 bg-indigo-50 flex items-center justify-center shrink-0">
                  <BriefcaseIcon className="h-8 w-8 text-indigo-600" />
                </div>
                <div className="flex-1">
                  <h1 className="text-2xl font-bold text-gray-900">
                    {job.job_type_id?.job_type}
                  </h1>
                  <p className="text-lg text-gray-600 mt-1">
                    {job.company_id?.company_name}
                  </p>
                  <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <MapPinIcon className="h-4 w-4" />
                      {job.job_location_id
                        ? `${job.job_location_id.city}, ${job.job_location_id.state}`
                        : "Remote"}
                    </div>
                    <div className="flex items-center gap-1">
                      <CalendarIcon className="h-4 w-4" />
                      Posted {formatDate(job.created_date)}
                    </div>
                    <span className="inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
                      {job.job_type_id?.job_type}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Job Description */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Job Description
              </h2>
              <p className="text-gray-600 whitespace-pre-line leading-relaxed">
                {job.job_description}
              </p>
            </div>

            {/* Company Info */}
            {job.company_id && (
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  About {job.company_id.company_name}
                </h2>
                <div className="flex items-start gap-4">
                  <div className="rounded w-12 h-12 bg-gray-100 flex items-center justify-center shrink-0">
                    <BuildingOfficeIcon className="h-6 w-6 text-gray-500" />
                  </div>
                  <p className="text-gray-600">
                    {job.company_id.profile_description}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6 sticky top-24">
              <h3 className="text-sm font-semibold text-gray-500 uppercase mb-4">
                Quick Info
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPinIcon className="h-5 w-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Location</p>
                    <p className="text-sm text-gray-500">
                      {job.job_location_id
                        ? `${job.job_location_id.street_address}, ${job.job_location_id.city}, ${job.job_location_id.country}`
                        : "Remote"}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <BriefcaseIcon className="h-5 w-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Job Type</p>
                    <p className="text-sm text-gray-500">
                      {job.job_type_id?.job_type}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CalendarIcon className="h-5 w-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Posted</p>
                    <p className="text-sm text-gray-500">
                      {formatDate(job.created_date)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 mt-6 pt-6">
                <button
                  onClick={handleApply}
                  disabled={applying || applied}
                  className={`w-full rounded-lg px-4 py-3 text-sm font-semibold text-white shadow-sm ${
                    applied
                      ? "bg-green-600"
                      : applying
                      ? "bg-indigo-400"
                      : "bg-indigo-600 hover:bg-indigo-500"
                  }`}
                >
                  {applied
                    ? "✓ Application Submitted"
                    : applying
                    ? "Applying..."
                    : "Apply Now"}
                </button>
                <button className="w-full mt-2 rounded-lg border border-gray-300 px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50">
                  <BookmarkIcon className="h-5 w-5 inline-block -mt-0.5 mr-1" />
                  Save Job
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PortalLayout>
  );
};

export default JobDetailPage;

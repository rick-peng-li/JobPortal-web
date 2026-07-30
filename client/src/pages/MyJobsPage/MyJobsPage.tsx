import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { BriefcaseIcon, MapPinIcon, ClockIcon } from "@heroicons/react/24/outline";
import PortalLayout from "@/components/layouts/portal/PortalLayout";
import JobApplicationsService from "@/services/job-applications.service";

interface Application {
  _id: string;
  apply_date: string;
  job_post_id: {
    _id: string;
    company_id: { company_name: string };
    job_type_id: { job_type: string };
    job_location_id: { city: string; state: string };
  };
}

const MyJobsPage = () => {
  const navigate = useNavigate();
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        setLoading(true);
        const appService = new JobApplicationsService();
        const response = await appService.getUserApplications();
        setApplications(response.applications || []);
      } catch (err: any) {
        setError(err.response?.data?.message || "Failed to fetch applications");
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, []);

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <PortalLayout title="My Jobs">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">My Applications</h1>
          <span className="text-sm text-gray-500">
            {applications.length} application{applications.length !== 1 ? "s" : ""}
          </span>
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

        {!loading && !error && applications.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <BriefcaseIcon className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No applications yet
            </h3>
            <p className="text-gray-500 mb-4">
              Browse jobs and apply to start building your application history.
            </p>
            <button
              onClick={() => navigate("/")}
              className="inline-flex items-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
            >
              Browse Jobs
            </button>
          </div>
        )}

        {!loading && applications.length > 0 && (
          <div className="space-y-4">
            {applications.map((app) => (
              <div
                key={app._id}
                onClick={() => navigate(`/jobs/${app.job_post_id._id}`)}
                className="cursor-pointer bg-white rounded-lg shadow hover:shadow-md transition-shadow p-4"
              >
                <div className="flex gap-4">
                  <div className="rounded w-12 h-12 bg-indigo-50 flex items-center justify-center shrink-0">
                    <BriefcaseIcon className="h-6 w-6 text-indigo-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-base font-semibold text-gray-900">
                      {app.job_post_id.job_type_id.job_type}
                    </h4>
                    <p className="text-sm text-gray-500">
                      {app.job_post_id.company_id.company_name}
                    </p>
                    <div className="flex flex-wrap gap-4 mt-2 text-xs text-gray-400">
                      <div className="flex items-center gap-1">
                        <MapPinIcon className="h-3 w-3" />
                        {app.job_post_id.job_location_id.city}, {app.job_post_id.job_location_id.state}
                      </div>
                      <div className="flex items-center gap-1">
                        <ClockIcon className="h-3 w-3" />
                        Applied {formatDate(app.apply_date)}
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-green-700 h-fit">
                    Submitted
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </PortalLayout>
  );
};

export default MyJobsPage;

import { BookmarkIcon, BriefcaseIcon } from "@heroicons/react/24/outline";
import PortalLayout from "@/components/layouts/portal/PortalLayout";

const SavedJobsPage = () => {
  return (
    <PortalLayout title="Saved Jobs">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Saved Jobs</h1>
          <span className="text-sm text-gray-500">
            0 saved jobs
          </span>
        </div>

        <div className="text-center py-16 bg-white rounded-lg shadow">
          <BookmarkIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-gray-900 mb-2">
            No saved jobs
          </h3>
          <p className="text-gray-500 mb-4">
            Save jobs you're interested in to apply later.
          </p>
          <div className="inline-flex items-center rounded-md bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700">
            Tip: Click the bookmark icon on any job to save it
          </div>
        </div>

        {/* Feature Coming Soon Notice */}
        <div className="mt-8 bg-indigo-50 border border-indigo-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <BriefcaseIcon className="h-5 w-5 text-indigo-600 mt-0.5" />
            <div>
              <h3 className="text-sm font-semibold text-indigo-900">
                Feature Coming Soon
              </h3>
              <p className="text-sm text-indigo-700">
                The ability to save jobs will be available in a future update. 
                For now, you can browse and apply to jobs directly from the job listings page.
              </p>
            </div>
          </div>
        </div>
      </div>
    </PortalLayout>
  );
};

export default SavedJobsPage;

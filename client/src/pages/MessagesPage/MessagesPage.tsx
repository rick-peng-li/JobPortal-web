import { EnvelopeIcon, BellIcon } from "@heroicons/react/24/outline";
import PortalLayout from "@/components/layouts/portal/PortalLayout";

const MessagesPage = () => {
  const notifications = [
    {
      id: 1,
      type: "application",
      title: "Application Submitted",
      message: "Your application for Senior Frontend Engineer at Google has been submitted successfully.",
      date: "2 hours ago",
      read: false,
    },
    {
      id: 2,
      type: "profile",
      title: "Profile Updated",
      message: "Your profile information has been updated successfully.",
      date: "1 day ago",
      read: true,
    },
    {
      id: 3,
      type: "job",
      title: "New Jobs Available",
      message: "12 new jobs matching your interests have been posted.",
      date: "2 days ago",
      read: true,
    },
  ];

  return (
    <PortalLayout title="Messages">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Messages</h1>
          <span className="text-sm text-gray-500">
            {notifications.filter((n) => !n.read).length} unread
          </span>
        </div>

        <div className="bg-white rounded-lg shadow divide-y divide-gray-200">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`p-4 hover:bg-gray-50 transition-colors ${
                !notification.read ? "bg-indigo-50/50" : ""
              }`}
            >
              <div className="flex gap-4">
                <div
                  className={`rounded-full w-10 h-10 flex items-center justify-center shrink-0 ${
                    !notification.read ? "bg-indigo-100" : "bg-gray-100"
                  }`}
                >
                  <BellIcon
                    className={`h-5 w-5 ${
                      !notification.read ? "text-indigo-600" : "text-gray-400"
                    }`}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium text-gray-900">{notification.title}</h4>
                    {!notification.read && (
                      <span className="inline-block w-2 h-2 rounded-full bg-indigo-500"></span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                  <p className="text-xs text-gray-400 mt-1">{notification.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Info Section */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <EnvelopeIcon className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <h3 className="text-sm font-semibold text-blue-900">Stay Updated</h3>
              <p className="text-sm text-blue-700">
                You'll receive notifications when:
              </p>
              <ul className="text-sm text-blue-700 mt-2 list-disc list-inside">
                <li>Your application status changes</li>
                <li>New jobs matching your interests are posted</li>
                <li>Companies view your profile</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </PortalLayout>
  );
};

export default MessagesPage;

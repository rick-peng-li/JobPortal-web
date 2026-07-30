import { useState, useEffect } from "react";
import { UserIcon, EnvelopeIcon, PhoneIcon, CakeIcon } from "@heroicons/react/24/outline";
import PortalLayout from "@/components/layouts/portal/PortalLayout";
import UsersService from "@/services/users.service";

interface UserProfile {
  _id: string;
  email: string;
  date_of_birth: string;
  gender: string;
  contact_number: string;
  user_type_id: { user_type_name: string; user_type_display_name: string };
}

interface Profile {
  _id: string;
  full_name: string;
  tag_line: string;
}

interface Education {
  _id: string;
  school_name: string;
  degree: string;
  field_of_study: string;
  start_date: string;
  end_date: string;
}

interface Experience {
  _id: string;
  company_name: string;
  job_title: string;
  start_date: string;
  end_date: string;
}

const ProfilePage = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [education, setEducation] = useState<Education[]>([]);
  const [experience, setExperience] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const usersService = new UsersService();
        const response = await usersService.getUserPersonal();
        setUser(response.user);
        setProfile(response.profile);
        setEducation(response.education || []);
        setExperience(response.experience || []);
      } catch (err: any) {
        setError(err.response?.data?.message || "Failed to fetch profile");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) {
    return (
      <PortalLayout title="My Profile">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
      </PortalLayout>
    );
  }

  if (error) {
    return (
      <PortalLayout title="My Profile">
        <div className="max-w-3xl mx-auto mt-8">
          <div className="rounded-md bg-red-50 p-4">
            <p className="text-sm text-red-700">{error}</p>
          </div>
        </div>
      </PortalLayout>
    );
  }

  return (
    <PortalLayout title="My Profile">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Profile Header */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-start gap-6">
            <div className="rounded-full w-20 h-20 bg-indigo-100 flex items-center justify-center shrink-0">
              <UserIcon className="h-10 w-10 text-indigo-600" />
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-gray-900">
                {profile?.full_name || user?.email.split("@")[0] || "User"}
              </h1>
              <p className="text-gray-500">
                {user?.user_type_id?.user_type_display_name || "Job Seeker"}
              </p>
              {profile?.tag_line && (
                <p className="text-sm text-gray-600 mt-2">{profile.tag_line}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-200">
            <div className="flex items-center gap-3">
              <EnvelopeIcon className="h-5 w-5 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="text-sm font-medium text-gray-900">{user?.email}</p>
              </div>
            </div>
            {user?.contact_number && (
              <div className="flex items-center gap-3">
                <PhoneIcon className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Phone</p>
                  <p className="text-sm font-medium text-gray-900">{user.contact_number}</p>
                </div>
              </div>
            )}
            {user?.gender && (
              <div className="flex items-center gap-3">
                <UserIcon className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Gender</p>
                  <p className="text-sm font-medium text-gray-900">{user.gender}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Education Section */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Education</h2>
          {education.length > 0 ? (
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu._id} className="border-l-2 border-indigo-500 pl-4">
                  <h3 className="font-medium text-gray-900">{edu.school_name}</h3>
                  <p className="text-sm text-gray-600">
                    {edu.degree} in {edu.field_of_study}
                  </p>
                  <p className="text-xs text-gray-400">
                    {new Date(edu.start_date).toLocaleDateString()} - {edu.end_date ? new Date(edu.end_date).toLocaleDateString() : "Present"}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-sm">No education history added yet.</p>
          )}
        </div>

        {/* Experience Section */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Experience</h2>
          {experience.length > 0 ? (
            <div className="space-y-4">
              {experience.map((exp) => (
                <div key={exp._id} className="border-l-2 border-indigo-500 pl-4">
                  <h3 className="font-medium text-gray-900">{exp.job_title}</h3>
                  <p className="text-sm text-gray-600">{exp.company_name}</p>
                  <p className="text-xs text-gray-400">
                    {new Date(exp.start_date).toLocaleDateString()} - {exp.end_date ? new Date(exp.end_date).toLocaleDateString() : "Present"}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-sm">No work experience added yet.</p>
          )}
        </div>
      </div>
    </PortalLayout>
  );
};

export default ProfilePage;

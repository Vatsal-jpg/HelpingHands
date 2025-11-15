// src/pages/dashboards/volunteer/Profile.tsx
"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCloudinaryUpload } from "@/hooks/useCloudinaryUpload";
import { Link, useLocation } from "react-router-dom";
import Select from "@/components/ui/Selects"; // Import custom Select component
import {
  User,
  Home,
  Calendar,
  Heart,
  LogOut,
  Settings,
  TrendingUp,
  Award,
  Users,
} from "lucide-react";
import DashboardSidebar from "@/components/DashboardSidebar";

// Predefined options
const eventTypes = [
  "Food Distribution",
  "Educational Workshops",
  "Healthcare Camps",
  "Environmental Conservation",
  "Community Building",
  "Disaster Relief",
  "Animal Welfare",
  "Arts & Culture",
  "Sports & Recreation",
  "Technology & Innovation",
];

const skillOptions = [
  "Event Management",
  "Marketing & Outreach",
  "Fundraising",
  "Teaching & Training",
  "Medical Services",
  "Counseling",
  "Technical Skills",
  "Logistics & Planning",
  "Photography/Videography",
  "Social Media Management",
];

const availabilityOptions = [
  { value: "Weekdays", label: "Weekdays" },
  { value: "Weekends", label: "Weekends" },
  { value: "Anytime", label: "Anytime" },
];


  const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/volunteer", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "Browse Events", path: "/dashboard/volunteer/events", icon: <Calendar className="w-5 h-5" /> },
    { name: "My Events", path: "/dashboard/volunteer/my-events", icon: <Calendar className="w-5 h-5" /> },
    { name: "Impact & Badges", path: "/dashboard/volunteer/impact", icon: <Award className="w-5 h-5" /> },
    { name: "Communities", path: "/dashboard/volunteer/communities", icon: <Users className="w-5 h-5" /> },
    { name: "Profile", path: "/dashboard/volunteer/profile", icon: <User className="w-5 h-5" /> },
  ];


const VolunteerProfile = () => {
  const [volunteer, setVolunteer] = useState<any>(null);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState<any>({});
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const { uploadImage, uploading } = useCloudinaryUpload();

  // Fetch volunteer profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5001/api/volunteers/profile-volunteer", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setVolunteer(res.data.volunteer);
        setFormData(res.data.volunteer);
      } catch (err) {
        console.error("Profile fetch failed:", err);
      }
    };
    fetchProfile();
  }, []);

  // Handle image upload
  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const preview = URL.createObjectURL(file);
    setPreviewImage(preview);

    const url = await uploadImage(file);
    if (url) {
      setFormData((prev: any) => ({ ...prev, profileImage: url }));
    }
  };

  // Handle profile update
  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.put(
        "http://localhost:5001/api/volunteers/update-profile",
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setVolunteer(res.data.volunteer);
      setEditMode(false);
      setPreviewImage(null);
    } catch (err) {
      console.error("Profile update failed:", err);
    }
  };

  if (!volunteer) return <p className="text-center mt-10">Loading profile...</p>;

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      {/* <Sidebar /> */}
      <DashboardSidebar links={sidebarLinks} role="Volunteer" />


      {/* Main Profile Content */}
      <div className="flex-1 p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto w-full"
        >
          <Card className="shadow-lg border-0">
            <CardHeader>
              <CardTitle className="text-3xl font-bold">My Profile</CardTitle>
              <CardDescription>
                Manage your personal details and achievements
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Profile Picture */}
              <div className="flex flex-col items-center space-y-3">
                <img
                  src={
                    previewImage ||
                    formData.profileImage ||
                    "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                  }
                  alt="profile"
                  className="w-28 h-28 rounded-full object-cover border-2 border-gray-300"
                />
                {editMode && (
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="text-sm"
                  />
                )}
                {uploading && (
                  <p className="text-sm text-gray-500">Uploading image...</p>
                )}
              </div>

              {/* Two-Column Layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Column: Name, Email, Phone, Bio, Location */}
                <div className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium">Name</label>
                    {editMode ? (
                      <Input
                        value={formData.name || ""}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                      />
                    ) : (
                      <p className="text-gray-700">{volunteer.name || "Not added"}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium">Email</label>
                    {editMode ? (
                      <Input
                        value={formData.email || ""}
                        disabled
                        className="bg-gray-100"
                      />
                    ) : (
                      <p className="text-gray-700">{volunteer.email || "Not added"}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium">Phone</label>
                    {editMode ? (
                      <Input
                        value={formData.phone || ""}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                      />
                    ) : (
                      <p className="text-gray-700">{volunteer.phone || "Not added"}</p>
                    )}
                  </div>

                  {/* Bio */}
                  <div>
                    <label className="block text-sm font-medium">Bio</label>
                    {editMode ? (
                      <textarea
                        className="w-full border rounded-md p-2"
                        rows={3}
                        value={formData.bio || ""}
                        onChange={(e) =>
                          setFormData({ ...formData, bio: e.target.value })
                        }
                      />
                    ) : (
                      <p className="text-gray-700">{volunteer.bio || "No bio added yet"}</p>
                    )}
                  </div>

                  {/* Location */}
                  <div>
                    <label className="block text-sm font-medium">Location</label>
                    {editMode ? (
                      <Input
                        value={formData.location || ""}
                        onChange={(e) =>
                          setFormData({ ...formData, location: e.target.value })
                        }
                      />
                    ) : (
                      <p className="text-gray-700">{volunteer.location || "Not specified"}</p>
                    )}
                  </div>
                </div>

                {/* Right Column: Interests, Availability, Skills, Experience */}
                <div className="space-y-4">
                  {/* Interests */}
                  <div>
                    <label className="block text-sm font-medium">Interests</label>
                    {editMode ? (
                      <Select
                        isMulti
                        options={eventTypes.map((type) => ({ value: type, label: type }))}
                        value={formData.interests || []}
                        onChange={(selected) => setFormData({ ...formData, interests: selected })}
                      />
                    ) : (
                      <p className="text-gray-700">
                        {volunteer.interests?.length > 0
                          ? volunteer.interests.join(", ")
                          : "No interests added"}
                      </p>
                    )}
                  </div>

                  {/* Skills */}
                  <div>
                    <label className="block text-sm font-medium">Skills</label>
                    {editMode ? (
                      <Select
                        isMulti
                        options={skillOptions.map((skill) => ({ value: skill, label: skill }))}
                        value={formData.skills || []}
                        onChange={(selected) => setFormData({ ...formData, skills: selected })}
                      />
                    ) : (
                      <p className="text-gray-700">
                        {volunteer.skills?.length > 0 ? volunteer.skills.join(", ") : "No skills added"}
                      </p>
                    )}
                  </div>

                  {/* Availability */}
                  <div>
                    <label className="block text-sm font-medium">Availability</label>
                    {editMode ? (
                      <Select
                        options={availabilityOptions}
                        value={formData.availability || ""}
                        onChange={(selected) => setFormData({ ...formData, availability: selected })}
                      />
                    ) : (
                      <p className="text-gray-700">{volunteer.availability || "Not specified"}</p>
                    )}
                  </div>
                  

                  {/* Experience */}
                  <div>
                    <label className="block text-sm font-medium">Experience</label>
                    {editMode ? (
                      <textarea
                        className="w-full border rounded-md p-2"
                        rows={3}
                        value={formData.experience || ""}
                        onChange={(e) =>
                          setFormData({ ...formData, experience: e.target.value })
                        }
                      />
                    ) : (
                      <p className="text-gray-700">{volunteer.experience || "No experience added"}</p>
                    )}
                  </div>

                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 mt-6">
                {editMode ? (
                  <>
                    <Button
                      variant="secondary"
                      onClick={() => {
                        setEditMode(false);
                        setPreviewImage(null);
                      }}
                    >
                      Cancel
                    </Button>
                    <Button
                      className="bg-green-600 hover:bg-green-700"
                      disabled={uploading}
                      onClick={handleSubmit}
                    >
                      {uploading ? "Uploading..." : "Save Changes"}
                    </Button>
                  </>
                ) : (
                  <Button
                    className="bg-green-600 hover:bg-blue-600"
                    onClick={() => setEditMode(true)}
                  >
                    Edit Profile
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default VolunteerProfile;
import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { User, Mail, Phone, MapPin, Calendar, Trophy, Save, Edit, Camera, Instagram, Twitter, Facebook, Globe, Award, Medal, Target, TrendingUp, Heart, Bell } from "lucide-react";
import { motion } from "framer-motion";
import DashboardSidebar from "@/components/DashboardSidebar";
import axios from "axios";

const AthleteProfilePage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    location: { city: "", state: "", country: "India" },
    primarySport: "",
    specialization: "",
    bio: "",
    coachName: "",
    trainingCenter: "",
    socialMedia: { instagram: "", twitter: "", facebook: "", website: "" },
    careerStartYear: "",
    stats: { totalMedals: 0, goldMedals: 0, worldRanking: null },
    profileImage: null,
    achievements: [],
  });
  const [profileImage, setProfileImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/athlete", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "My Campaign", path: "/dashboard/athlete/campaign", icon: <Target className="w-5 h-5" /> },
    { name: "Donations", path: "/dashboard/athlete/donations", icon: <Heart className="w-5 h-5" /> },
    { name: "Achievements", path: "/dashboard/athlete/achievements", icon: <Trophy className="w-5 h-5" /> },
    { name: "Updates", path: "/dashboard/athlete/updates", icon: <Bell className="w-5 h-5" /> },
    { name: "Profile", path: "/dashboard/athlete/profile", icon: <User className="w-5 h-5" /> },
  ];

  // Fetch profile on mount
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get("http://localhost:5000/api/athletes/profile-athlete", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProfile(response.data.athlete);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to fetch profile");
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  // Handle profile image change
  const handleImageChange = (e) => {
    setProfileImage(e.target.files[0]);
  };

  // Save profile updates
  const handleSave = async () => {
    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();
      formData.append("name", profile.name);
      formData.append("phone", profile.phone);
      formData.append("dateOfBirth", profile.dateOfBirth);
      formData.append("location[city]", profile.location.city);
      formData.append("location[state]", profile.location.state);
      formData.append("location[country]", profile.location.country);
      formData.append("primarySport", profile.primarySport);
      formData.append("specialization", profile.specialization);
      formData.append("bio", profile.bio);
      formData.append("coachName", profile.coachName);
      formData.append("trainingCenter", profile.trainingCenter);
      formData.append("socialMedia[instagram]", profile.socialMedia.instagram);
      formData.append("socialMedia[twitter]", profile.socialMedia.twitter);
      formData.append("socialMedia[facebook]", profile.socialMedia.facebook);
      formData.append("socialMedia[website]", profile.socialMedia.website);
      formData.append("careerStartYear", profile.careerStartYear);
      if (profileImage) {
        formData.append("profileImage", profileImage);
      }

      const response = await axios.patch(
        "http://localhost:5000/api/athletes/update-profile",
        formData,
        { headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" } }
      );
      setProfile(response.data.athlete);
      setProfileImage(null);
      setIsEditing(false);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update profile");
    }
  };

  const profileStats = [
    { label: "Career Medals", value: profile.stats.totalMedals, icon: Medal, color: "text-yellow-500" },
    { label: "Gold Medals", value: profile.stats.goldMedals, icon: Trophy, color: "text-orange-500" },
    { label: "World Ranking", value: profile.stats.worldRanking ? `#${profile.stats.worldRanking}` : "N/A", icon: Award, color: "text-purple-500" },
    { label: "Years Active", value: profile.careerStartYear ? new Date().getFullYear() - parseInt(profile.careerStartYear) : "N/A", icon: Calendar, color: "text-blue-500" },
  ];

  if (loading) return <div className="p-8">Loading...</div>;
  if (error) return <div className="p-8 text-red-600">Error: {error}</div>;

  return (
    <div className="flex min-h-screen bg-gray-50">
      <DashboardSidebar links={sidebarLinks} role="Athlete Dashboard" />
      <main className="flex-1 p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Profile</h1>
            <p className="text-gray-600">Manage your athlete profile information</p>
          </div>
          <Button
            onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
            className="bg-green-600 hover:bg-green-700"
          >
            {isEditing ? (
              <>
                <Save className="w-4 h-4 mr-2" /> Save Changes
              </>
            ) : (
              <>
                <Edit className="w-4 h-4 mr-2" /> Edit Profile
              </>
            )}
          </Button>
        </div>

        {/* Profile Header Card */}
        <Card className="mb-8 bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <div className="relative">
                {profile.profileImage ? (
                  <img
                    src={profile.profileImage}
                    alt={profile.name}
                    className="w-32 h-32 rounded-full object-cover shadow-lg"
                  />
                ) : (
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center text-white text-4xl font-bold shadow-lg">
                    {profile.name ? profile.name[0] : "A"}
                  </div>
                )}
                {isEditing && (
                  <label className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-lg hover:bg-gray-50 transition-colors cursor-pointer">
                    <Camera className="w-5 h-5 text-green-600" />
                    <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                  </label>
                )}
              </div>
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">{profile.name}</h2>
                <p className="text-lg text-green-600 font-semibold mb-3">{profile.primarySport} Athlete</p>
                <div className="flex flex-wrap gap-4 justify-center md:justify-start text-sm text-gray-600">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {`${profile.location.city}, ${profile.location.state}, ${profile.location.country}`}
                  </span>
                  <span className="flex items-center gap-1">
                    <Trophy className="w-4 h-4" />
                    {profile.specialization || "N/A"}
                  </span>
                  <span className="flex items-center gap-1">
                    <Target className="w-4 h-4" />
                    World Rank {profile.stats.worldRanking ? `#${profile.stats.worldRanking}` : "N/A"}
                  </span>
                </div>
              </div>
              <div className="flex gap-3">
                {profile.socialMedia.instagram && (
                  <a
                    href={`https://instagram.com/${profile.socialMedia.instagram.replace("@", "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <div className="p-3 bg-white rounded-lg hover:bg-pink-50 transition-colors border border-gray-200">
                      <Instagram className="w-5 h-5 text-pink-600" />
                    </div>
                  </a>
                )}
                {profile.socialMedia.twitter && (
                  <a
                    href={`https://twitter.com/${profile.socialMedia.twitter.replace("@", "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <div className="p-3 bg-white rounded-lg hover:bg-blue-50 transition-colors border border-gray-200">
                      <Twitter className="w-5 h-5 text-blue-500" />
                    </div>
                  </a>
                )}
                {profile.socialMedia.facebook && (
                  <a
                    href={`https://facebook.com/${profile.socialMedia.facebook}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <div className="p-3 bg-white rounded-lg hover:bg-blue-50 transition-colors border border-gray-200">
                      <Facebook className="w-5 h-5 text-blue-700" />
                    </div>
                  </a>
                )}
                {profile.socialMedia.website && (
                  <a href={`https://${profile.socialMedia.website}`} target="_blank" rel="noopener noreferrer">
                    <div className="p-3 bg-white rounded-lg hover:bg-gray-100 transition-colors border border-gray-200">
                      <Globe className="w-5 h-5 text-gray-600" />
                    </div>
                  </a>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {profileStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">{stat.label}</p>
                      <p className="text-3xl font-bold mt-1">{stat.value}</p>
                    </div>
                    <div className={`p-3 rounded-full bg-gray-100 ${stat.color}`}>
                      <stat.icon className="w-6 h-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Personal Information */}
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Your basic profile details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                {isEditing ? (
                  <Input
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  />
                ) : (
                  <p className="text-gray-900 font-medium">{profile.name}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <p className="text-gray-900 font-medium flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-500" />
                  {profile.email}
                </p>
              </div>
              <div className="space-y-2">
                <Label>Phone</Label>
                {isEditing ? (
                  <Input
                    type="tel"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  />
                ) : (
                  <p className="text-gray-900 font-medium flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gray-500" />
                    {profile.phone || "N/A"}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label>Date of Birth</Label>
                {isEditing ? (
                  <Input
                    type="date"
                    value={profile.dateOfBirth ? new Date(profile.dateOfBirth).toISOString().split("T")[0] : ""}
                    onChange={(e) => setProfile({ ...profile, dateOfBirth: e.target.value })}
                  />
                ) : (
                  <p className="text-gray-900 font-medium flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-500" />
                    {profile.dateOfBirth
                      ? new Date(profile.dateOfBirth).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })
                      : "N/A"}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label>City</Label>
                {isEditing ? (
                  <Input
                    value={profile.location.city}
                    onChange={(e) => setProfile({ ...profile, location: { ...profile.location, city: e.target.value } })}
                  />
                ) : (
                  <p className="text-gray-900 font-medium flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    {profile.location.city || "N/A"}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label>State</Label>
                {isEditing ? (
                  <Input
                    value={profile.location.state}
                    onChange={(e) => setProfile({ ...profile, location: { ...profile.location, state: e.target.value } })}
                  />
                ) : (
                  <p className="text-gray-900 font-medium flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    {profile.location.state || "N/A"}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label>Country</Label>
                {isEditing ? (
                  <Input
                    value={profile.location.country}
                    onChange={(e) => setProfile({ ...profile, location: { ...profile.location, country: e.target.value } })}
                  />
                ) : (
                  <p className="text-gray-900 font-medium flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    {profile.location.country || "N/A"}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Athletic Information */}
          <Card>
            <CardHeader>
              <CardTitle>Athletic Information</CardTitle>
              <CardDescription>Your sporting background</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Primary Sport</Label>
                {isEditing ? (
                  <Input
                    value={profile.primarySport}
                    onChange={(e) => setProfile({ ...profile, primarySport: e.target.value })}
                  />
                ) : (
                  <p className="text-gray-900 font-medium">{profile.primarySport || "N/A"}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label>Specialization</Label>
                {isEditing ? (
                  <Input
                    value={profile.specialization}
                    onChange={(e) => setProfile({ ...profile, specialization: e.target.value })}
                  />
                ) : (
                  <p className="text-gray-900 font-medium">{profile.specialization || "N/A"}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label>Coach Name</Label>
                {isEditing ? (
                  <Input
                    value={profile.coachName}
                    onChange={(e) => setProfile({ ...profile, coachName: e.target.value })}
                  />
                ) : (
                  <p className="text-gray-900 font-medium">{profile.coachName || "N/A"}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label>Training Center</Label>
                {isEditing ? (
                  <Input
                    value={profile.trainingCenter}
                    onChange={(e) => setProfile({ ...profile, trainingCenter: e.target.value })}
                  />
                ) : (
                  <p className="text-gray-900 font-medium">{profile.trainingCenter || "N/A"}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label>Career Start Year</Label>
                {isEditing ? (
                  <Input
                    type="number"
                    value={profile.careerStartYear}
                    onChange={(e) => setProfile({ ...profile, careerStartYear: e.target.value })}
                  />
                ) : (
                  <p className="text-gray-900 font-medium">{profile.careerStartYear || "N/A"}</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bio Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Biography</CardTitle>
            <CardDescription>Tell your story to supporters</CardDescription>
          </CardHeader>
          <CardContent>
            {isEditing ? (
              <Textarea
                value={profile.bio}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                rows={4}
                className="mb-4"
              />
            ) : (
              <p className="text-gray-700 leading-relaxed mb-4">{profile.bio || "No biography provided."}</p>
            )}
          </CardContent>
        </Card>

        {/* Social Media */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Social Media</CardTitle>
            <CardDescription>Connect with your supporters</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Instagram className="w-4 h-4 text-pink-600" />
                  Instagram
                </Label>
                {isEditing ? (
                  <Input
                    placeholder="@username"
                    value={profile.socialMedia.instagram}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        socialMedia: { ...profile.socialMedia, instagram: e.target.value },
                      })
                    }
                  />
                ) : (
                  <p className="text-gray-900 font-medium">{profile.socialMedia.instagram || "Not connected"}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Twitter className="w-4 h-4 text-blue-500" />
                  Twitter
                </Label>
                {isEditing ? (
                  <Input
                    placeholder="@username"
                    value={profile.socialMedia.twitter}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        socialMedia: { ...profile.socialMedia, twitter: e.target.value },
                      })
                    }
                  />
                ) : (
                  <p className="text-gray-900 font-medium">{profile.socialMedia.twitter || "Not connected"}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Facebook className="w-4 h-4 text-blue-700" />
                  Facebook
                </Label>
                {isEditing ? (
                  <Input
                    placeholder="username"
                    value={profile.socialMedia.facebook}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        socialMedia: { ...profile.socialMedia, facebook: e.target.value },
                      })
                    }
                  />
                ) : (
                  <p className="text-gray-900 font-medium">{profile.socialMedia.facebook || "Not connected"}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-gray-600" />
                  Website
                </Label>
                {isEditing ? (
                  <Input
                    placeholder="www.yourwebsite.com"
                    value={profile.socialMedia.website}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        socialMedia: { ...profile.socialMedia, website: e.target.value },
                      })
                    }
                  />
                ) : (
                  <p className="text-gray-900 font-medium">{profile.socialMedia.website || "Not added"}</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Career Highlights */}
        <Card>
          <CardHeader>
            <CardTitle>Career Highlights</CardTitle>
            <CardDescription>Your notable achievements</CardDescription>
          </CardHeader>
          <CardContent>
            {isEditing ? (
              <Textarea
                value={profile.achievements?.join(", ") || ""}
                onChange={(e) => setProfile({ ...profile, achievements: e.target.value.split(", ") })}
                rows={3}
                placeholder="List your major achievements..."
              />
            ) : (
              <p className="text-gray-700 leading-relaxed">
                {profile.achievements?.join(", ") || "No achievements listed."}
              </p>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default AthleteProfilePage;
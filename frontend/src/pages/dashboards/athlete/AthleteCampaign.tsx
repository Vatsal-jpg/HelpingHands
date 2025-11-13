import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Target, Edit, Save, Upload, Image, Video, Link as LinkIcon, TrendingUp, Users, Calendar, X, Heart, Trophy, Bell, User } from "lucide-react";
import { motion } from "framer-motion";
import DashboardSidebar from "@/components/DashboardSidebar";
import axios from "axios";

interface Campaign {
  title: string;
  description: string;
  fundingGoal: number;
  amountRaised: number;
  endDate: string;
  category: string;
  story: string;
  images: string[];
  video: string;
  startDate: string;
}

interface Milestone {
  amount: number;
  label: string;
}

const AthleteCampaignPage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [campaign, setCampaign] = useState<Campaign>({
    title: "",
    description: "",
    fundingGoal: 0,
    amountRaised: 0,
    endDate: "",
    category: "",
    story: "",
    images: [],
    video: "",
    startDate: "",
  });
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [donationsCount, setDonationsCount] = useState<number>(0); // New state for supporters
  const [newImages, setNewImages] = useState<File[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/athlete", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "My Campaign", path: "/dashboard/athlete/campaign", icon: <Target className="w-5 h-5" /> },
    { name: "Donations", path: "/dashboard/athlete/donations", icon: <Heart className="w-5 h-5" /> },
    { name: "Achievements", path: "/dashboard/athlete/achievements", icon: <Trophy className="w-5 h-5" /> },
    { name: "Updates", path: "/dashboard/athlete/updates", icon: <Bell className="w-5 h-5" /> },
    { name: "Profile", path: "/dashboard/athlete/profile", icon: <User className="w-5 h-5" /> },
  ];

  // Fetch campaign on mount
  useEffect(() => {
    const fetchCampaign = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get("http://localhost:5000/api/athletes/campaign", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCampaign({
          title: response.data.campaign.title || "",
          description: response.data.campaign.description || "",
          fundingGoal: response.data.campaign.goalAmount || 0,
          amountRaised: response.data.campaign.raisedAmount || 0,
          endDate: response.data.campaign.endDate || "",
          category: response.data.campaign.category || "",
          story: response.data.campaign.story || "",
          images: response.data.campaign.images || [],
          video: response.data.campaign.videoUrl || "",
          startDate: response.data.campaign.startDate || "",
        });
        setMilestones(
          response.data.campaign.milestones?.map(m => ({
            amount: m.amount || 0,
            label: m.description || "",
          })) || []
        );
        setDonationsCount(response.data.donations?.length || 0); // Set donations count
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to fetch campaign");
        setLoading(false);
      }
    };
    fetchCampaign();
  }, []);

  // Handle image uploads
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setNewImages([...newImages, ...Array.from(e.target.files)]);
    }
  };

  // Remove existing image
  const handleRemoveImage = (index: number) => {
    setCampaign({ ...campaign, images: campaign.images.filter((_, i) => i !== index) });
  };

  // Save campaign updates
  const handleSave = async () => {
    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();
      formData.append("title", campaign.title);
      formData.append("description", campaign.description);
      formData.append("fundingGoal", campaign.fundingGoal.toString());
      formData.append("endDate", campaign.endDate);
      formData.append("category", campaign.category);
      formData.append("story", campaign.story);
      formData.append("video", campaign.video);
      campaign.images.forEach((img, index) => formData.append(`existingImages[${index}]`, img));
      newImages.forEach((img) => formData.append("images", img));
      milestones.forEach((milestone, index) => {
        formData.append(`milestones[${index}][amount]`, milestone.amount.toString());
        formData.append(`milestones[${index}][label]`, milestone.label);
      });

      const response = await axios.put(
        "http://localhost:5000/api/athletes/campaign",
        formData,
        { headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" } }
      );
      setCampaign({
        title: response.data.campaign.title || "",
        description: response.data.campaign.description || "",
        fundingGoal: response.data.campaign.goalAmount || 0,
        amountRaised: response.data.campaign.raisedAmount || 0,
        endDate: response.data.campaign.endDate || "",
        category: response.data.campaign.category || "",
        story: response.data.campaign.story || "",
        images: response.data.campaign.images || [],
        video: response.data.campaign.videoUrl || "",
        startDate: response.data.campaign.startDate || "",
      });
      setMilestones(
        response.data.campaign.milestones?.map(m => ({
          amount: m.amount || 0,
          label: m.description || "",
        })) || []
      );
      setDonationsCount(response.data.donations?.length || 0); // Update donations count
      setNewImages([]);
      setIsEditing(false);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update campaign");
    }
  };

  // Helper function to calculate days active
  const calculateDaysActive = (startDate: string): string => {
    if (!startDate) return "N/A";
    const start = new Date(startDate);
    if (isNaN(start.getTime())) return "N/A";
    const days = Math.ceil((new Date().getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return days.toString();
  };

  // Calculate campaign stats
  const campaignStats = [
    {
      label: "Days Active",
      value: calculateDaysActive(campaign.startDate),
      icon: Calendar,
    },
    {
      label: "Total Supporters",
      value: donationsCount.toString(), // Use donationsCount
      icon: Users,
    },
    {
      label: "Avg Donation",
      value: donationsCount > 0 ? `₹${Math.round(campaign.amountRaised / donationsCount)}` : "₹0",
      icon: TrendingUp,
    },
    {
      label: "Goal Progress",
      value: campaign.fundingGoal > 0 ? `${Math.round((campaign.amountRaised / campaign.fundingGoal) * 100)}%` : "0%",
      icon: Target,
    },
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
            <h1 className="text-4xl font-bold mb-2">My Campaign</h1>
            <p className="text-gray-600">Manage your fundraising campaign</p>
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
                <Edit className="w-4 h-4 mr-2" /> Edit Campaign
              </>
            )}
          </Button>
        </div>

        {/* Campaign Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {campaignStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">{stat.label}</p>
                      <p className="text-2xl font-bold mt-1">{stat.value}</p>
                    </div>
                    <stat.icon className="w-8 h-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Campaign Details */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Campaign Details</CardTitle>
            <CardDescription>Basic information about your campaign</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Campaign Title</Label>
              {isEditing ? (
                <Input
                  value={campaign.title}
                  onChange={(e) => setCampaign({ ...campaign, title: e.target.value })}
                />
              ) : (
                <p className="text-lg font-semibold">{campaign.title || "No title provided"}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label>Short Description</Label>
              {isEditing ? (
                <Textarea
                  value={campaign.description}
                  onChange={(e) => setCampaign({ ...campaign, description: e.target.value })}
                  rows={3}
                />
              ) : (
                <p className="text-gray-700">{campaign.description || "No description provided"}</p>
              )}
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label>Funding Goal</Label>
                {isEditing ? (
                  <Input
                    type="number"
                    value={campaign.fundingGoal}
                    onChange={(e) => setCampaign({ ...campaign, fundingGoal: Number(e.target.value) })}
                  />
                ) : (
                  <p className="text-xl font-bold text-green-600">
                    ₹{campaign.fundingGoal.toLocaleString()}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label>Amount Raised</Label>
                <p className="text-xl font-bold text-blue-600">₹{campaign.amountRaised.toLocaleString()}</p>
              </div>
              <div className="space-y-2">
                <Label>End Date</Label>
                {isEditing ? (
                  <Input
                    type="date"
                    value={campaign.endDate ? new Date(campaign.endDate).toISOString().split("T")[0] : ""}
                    onChange={(e) => setCampaign({ ...campaign, endDate: e.target.value })}
                  />
                ) : (
                  <p className="text-lg font-semibold">
                    {campaign.endDate
                      ? new Date(campaign.endDate).toLocaleDateString()
                      : "No end date set"}
                  </p>
                )}
              </div>
            </div>
            <div className="space-y-2">
              <Label>Category</Label>
              {isEditing ? (
                <Input
                  value={campaign.category}
                  onChange={(e) => setCampaign({ ...campaign, category: e.target.value })}
                />
              ) : (
                <p className="text-lg font-semibold">{campaign.category || "No category set"}</p>
              )}
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-semibold">Campaign Progress</span>
                <span className="text-gray-600">
                  {campaign.fundingGoal > 0
                    ? `${Math.round((campaign.amountRaised / campaign.fundingGoal) * 100)}% complete`
                    : "0% complete"}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className="bg-gradient-to-r from-green-500 to-emerald-500 h-4 rounded-full transition-all duration-500"
                  style={{
                    width: `${
                      campaign.fundingGoal > 0
                        ? Math.min((campaign.amountRaised / campaign.fundingGoal) * 100, 100)
                        : 0
                    }%`,
                  }}
                ></div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Campaign Story */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Your Story</CardTitle>
            <CardDescription>Share your journey and mission with supporters</CardDescription>
          </CardHeader>
          <CardContent>
            {isEditing ? (
              <Textarea
                value={campaign.story}
                onChange={(e) => setCampaign({ ...campaign, story: e.target.value })}
                rows={6}
                className="mb-4"
              />
            ) : (
              <p className="text-gray-700 leading-relaxed mb-4">{campaign.story || "No story provided"}</p>
            )}
          </CardContent>
        </Card>

        {/* Media Gallery */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Media Gallery</CardTitle>
            <CardDescription>Photos and videos showcasing your mission</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4 mb-4">
              {campaign.images.map((img, idx) => (
                <div key={idx} className="relative group">
                  <img src={img} alt={`Campaign ${idx + 1}`} className="w-full h-48 object-cover rounded-lg" />
                  {isEditing && (
                    <button
                      onClick={() => handleRemoveImage(idx)}
                      className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
            <div className="space-y-2 mb-4">
              <Label>Video URL (Optional)</Label>
              {isEditing ? (
                <Input
                  value={campaign.video}
                  onChange={(e) => setCampaign({ ...campaign, video: e.target.value })}
                  placeholder="https://youtube.com/example"
                />
              ) : (
                <p className="text-gray-700">
                  {campaign.video ? (
                    <a href={campaign.video} target="_blank" rel="noopener noreferrer" className="text-blue-600">
                      Watch Video
                    </a>
                  ) : (
                    "No video provided"
                  )}
                </p>
              )}
            </div>
            {isEditing && (
              <div className="flex gap-3">
                <label className="flex-1">
                  <Button variant="outline" className="w-full">
                    <Image className="w-4 h-4 mr-2" />
                    Add Photos
                  </Button>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setCampaign({ ...campaign, video: prompt("Enter video URL") || campaign.video })}
                >
                  <Video className="w-4 h-4 mr-2" />
                  Update Video URL
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Milestones */}
        <Card>
          <CardHeader>
            <CardTitle>Campaign Milestones</CardTitle>
            <CardDescription>Track your progress towards specific goals</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {milestones.map((milestone, idx) => {
                const progress = (campaign.amountRaised / milestone.amount) * 100;
                const achieved = campaign.amountRaised >= milestone.amount;
                return (
                  <div
                    key={idx}
                    className={`p-4 border rounded-lg ${achieved ? "bg-green-50 border-green-300" : "bg-gray-50"}`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            achieved ? "bg-green-500" : "bg-gray-300"
                          }`}
                        >
                          <span className="text-white font-bold text-sm">{idx + 1}</span>
                        </div>
                        <div>
                          <p className="font-semibold">{milestone.label}</p>
                          <p className="text-sm text-gray-600">₹{milestone.amount.toLocaleString()}</p>
                        </div>
                      </div>
                      {achieved && (
                        <span className="px-3 py-1 bg-green-500 text-white text-sm rounded-full">
                          Achieved! 🎉
                        </span>
                      )}
                    </div>
                    {!achieved && (
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                        <div
                          className="bg-green-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${Math.min(progress, 100)}%` }}
                        ></div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default AthleteCampaignPage;
import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trophy, Heart, TrendingUp, Plus, LogOut, Award, User, Target, Users, DollarSign, Calendar, Share2, Bell } from "lucide-react";
import { motion } from "framer-motion";
import DashboardSidebar from "@/components/DashboardSidebar";
import axios from "axios";

interface Campaign {
  title: string;
  description: string;
  goalAmount: number;
  raisedAmount: number;
  startDate: string;
  endDate: string;
  category: string;
  story: string;
  images: string[];
  videoUrl: string;
}

interface Donation {
  _id: string;
  donorName: string;
  amount: number;
  date: string;
  message: string;
  anonymous: boolean;
}

interface Achievement {
  _id: string;
  title: string;
  description: string;
  date: string;
  sport: string;
  verified: boolean;
}

const AthleteDashboard = () => {
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [donations, setDonations] = useState<Donation[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [athleteName, setAthleteName] = useState("Athlete");

  const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/athlete", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "My Campaign", path: "/dashboard/athlete/campaign", icon: <Target className="w-5 h-5" /> },
    { name: "Donations", path: "/dashboard/athlete/donations", icon: <Heart className="w-5 h-5" /> },
    { name: "Achievements", path: "/dashboard/athlete/achievements", icon: <Trophy className="w-5 h-5" /> },
    { name: "Updates", path: "/dashboard/athlete/updates", icon: <Bell className="w-5 h-5" /> },
    { name: "Profile", path: "/dashboard/athlete/profile", icon: <User className="w-5 h-5" /> },
  ];

  // Fetch data on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) throw new Error("No authentication token found");

        // Fetch campaign
        const campaignResponse = await axios.get("http://localhost:5001/api/athletes/campaign", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCampaign(campaignResponse.data.campaign || null);

        // Fetch donations
        const donationsResponse = await axios.get("http://localhost:5001/api/athletes/donations", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setDonations(donationsResponse.data.donations || []);

        // Fetch achievements
        const achievementsResponse = await axios.get("http://localhost:5001/api/athletes/achievements", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setAchievements(achievementsResponse.data.achievements || []);

        // Fetch athlete profile for name (optional)
        try {
          const profileResponse = await axios.get("http://localhost:5001/api/athletes/profile-athlete", {
            headers: { Authorization: `Bearer ${token}` },
          });
          setAthleteName(profileResponse.data.athlete.name || "Athlete");
        } catch (profileErr) {
          console.warn("Failed to fetch profile:", profileErr.response?.data?.message);
        }

        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to fetch dashboard data");
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Calculate stats
  const stats = [
    {
      label: "Total Raised",
      value: campaign ? `₹${campaign.raisedAmount.toLocaleString()}` : "₹0",
      icon: DollarSign,
      color: "text-green-500",
      trend: campaign && campaign.raisedAmount > 0 ? "+12%" : "0%",
    },
    {
      label: "Supporters",
      value: donations.length.toString(),
      icon: Users,
      color: "text-blue-500",
      trend: donations.length > 0 ? "+8%" : "0%",
    },
    {
      label: "Campaign Goal",
      value: campaign ? `₹${campaign.goalAmount.toLocaleString()}` : "₹0",
      icon: Target,
      color: "text-purple-500",
      progress: campaign && campaign.goalAmount > 0
        ? `${Math.round((campaign.raisedAmount / campaign.goalAmount) * 100)}%`
        : "0%",
    },
    {
      label: "Achievements",
      value: achievements.length.toString(),
      icon: Award,
      color: "text-orange-500",
      trend: achievements.length > 0 ? `+${Math.min(achievements.length, 2)}` : "0",
    },
  ];

  // Calculate days remaining
  const daysRemaining = campaign?.endDate
    ? Math.max(0, Math.ceil((new Date(campaign.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)))
    : 0;

  // Limit recent donations to 4
  const recentDonations = donations
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 4);

  // Limit recent achievements to 4
  const recentAchievements = achievements
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 4);

  // Placeholder for upcoming events
  const upcomingEvents: any[] = [];

  // Handlers
  const handleShareCampaign = () => {
    alert("Share campaign functionality not implemented yet");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  if (loading) return <div className="p-8">Loading...</div>;
  if (error) return <div className="p-8 text-red-600">Error: {error}</div>;

  return (
    <div className="flex min-h-screen bg-gray-50">
      <DashboardSidebar links={sidebarLinks} role="Athlete Dashboard" />
      <main className="flex-1 p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Welcome back, {athleteName}! 👋</h1>
            <p className="text-gray-600">Track your campaign progress and connect with supporters</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={handleShareCampaign}>
              <Share2 className="w-4 h-4 mr-2" />
              Share Campaign
            </Button>
            <Button variant="outline" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-gray-600">{stat.label}</p>
                      <p className="text-3xl font-bold mt-1">{stat.value}</p>
                    </div>
                    <div className={`p-3 rounded-full bg-gray-100 ${stat.color}`}>
                      <stat.icon className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="flex items-center text-sm">
                    <span className="text-green-600 font-semibold">{stat.trend || stat.progress}</span>
                    <span className="text-gray-500 ml-2">from last month</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Campaign Progress */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5 text-green-600" />
                Campaign Progress
              </CardTitle>
              <CardDescription>{campaign?.title || "No campaign set up"}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-semibold">
                      {campaign ? `₹${campaign.raisedAmount.toLocaleString()} raised of ₹${campaign.goalAmount.toLocaleString()} goal` : "No funds raised"}
                    </span>
                    <span className="text-gray-600">
                      {campaign && campaign.goalAmount > 0
                        ? `${Math.round((campaign.raisedAmount / campaign.goalAmount) * 100)}% complete`
                        : "0% complete"}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-green-500 to-emerald-500 h-3 rounded-full"
                      style={{
                        width: campaign && campaign.goalAmount > 0
                          ? `${Math.min((campaign.raisedAmount / campaign.goalAmount) * 100, 100)}%`
                          : "0%",
                      }}
                    ></div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 pt-4">
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{donations.length}</div>
                    <div className="text-sm text-gray-600">Supporters</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {donations.length > 0
                        ? `₹${Math.round(donations.reduce((sum, d) => sum + d.amount, 0) / donations.length).toLocaleString()}`
                        : "₹0"}
                    </div>
                    <div className="text-sm text-gray-600">Avg. Donation</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">{daysRemaining}</div>
                    <div className="text-sm text-gray-600">Days Remaining</div>
                  </div>
                </div>
                <Button
                  className="w-full bg-green-600 hover:bg-green-700 mt-4"
                  onClick={() => window.location.href = "/dashboard/athlete/campaign"}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Update Campaign
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                className="w-full justify-start"
                variant="outline"
                onClick={() => window.location.href = "/dashboard/athlete/achievements"}
              >
                <Trophy className="w-4 h-4 mr-2" />
                Post Achievement
              </Button>
              <Button
                className="w-full justify-start"
                variant="outline"
                onClick={() => window.location.href = "/dashboard/athlete/updates"}
              >
                <Bell className="w-4 h-4 mr-2" />
                Send Update
              </Button>
              <Button className="w-full justify-start" variant="outline" disabled>
                <Calendar className="w-4 h-4 mr-2" />
                Schedule Event
              </Button>
              <Button className="w-full justify-start" variant="outline" onClick={handleShareCampaign}>
                <Share2 className="w-4 h-4 mr-2" />
                Share on Social
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Recent Donations */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="w-5 h-5 text-red-500" />
                    Recent Donations
                  </CardTitle>
                  <CardDescription>Your latest supporters</CardDescription>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => window.location.href = "/dashboard/athlete/donations"}
                >
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentDonations.map((donation) => (
                  <div
                    key={donation._id}
                    className="flex items-start justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                          <Heart className="w-4 h-4 text-green-600" />
                        </div>
                        <div>
                          <p className="font-semibold text-sm">
                            {donation.anonymous ? "Anonymous" : donation.donorName || "Unknown"}
                          </p>
                          <p className="text-xs text-gray-500">
                            {new Date(donation.date).toLocaleString()}
                          </p>
                        </div>
                      </div>
                      {donation.message && (
                        <p className="text-sm text-gray-600 ml-10 italic">"{donation.message}"</p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-600">₹{donation.amount.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
                {recentDonations.length === 0 && (
                  <p className="text-center text-gray-500 py-4">No recent donations</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Recent Achievements */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-yellow-500" />
                    Recent Achievements
                  </CardTitle>
                  <CardDescription>Your latest milestones</CardDescription>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => window.location.href = "/dashboard/athlete/achievements"}
                >
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentAchievements.map((achievement) => (
                  <div
                    key={achievement._id}
                    className="flex items-start gap-3 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-200"
                  >
                    <div className="p-2 bg-yellow-100 rounded-lg">
                      <Trophy className="w-5 h-5 text-yellow-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-sm">{achievement.title}</h4>
                        {achievement.verified && (
                          <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">Verified</span>
                        )}
                      </div>
                      <p className="text-xs text-gray-600">{achievement.sport} • {new Date(achievement.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                ))}
                {recentAchievements.length === 0 && (
                  <p className="text-center text-gray-500 py-4">No recent achievements</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Upcoming Events (Placeholder) */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-blue-500" />
                  Upcoming Events
                </CardTitle>
                <CardDescription>Your scheduled activities</CardDescription>
              </div>
              <Button variant="outline" size="sm" disabled>
                <Plus className="w-4 h-4 mr-2" />
                Add Event
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No upcoming events scheduled</p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default AthleteDashboard;
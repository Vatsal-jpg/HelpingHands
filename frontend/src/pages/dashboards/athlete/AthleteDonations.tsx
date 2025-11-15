import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Heart, Download, Search, Filter, TrendingUp, Calendar, DollarSign, Users, Mail, MessageSquare, Trophy, Target, Bell, User } from "lucide-react";
import { motion } from "framer-motion";
import DashboardSidebar from "@/components/DashboardSidebar";
import axios from "axios";

interface Donation {
  _id: string;
  donorName: string;
  amount: number;
  date: string;
  message: string;
  type: "one-time" | "monthly";
  anonymous: boolean;
  thanked: boolean;
}

interface TopDonor {
  name: string;
  amount: number;
  donations: number;
}

const AthleteDonationsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [donations, setDonations] = useState<Donation[]>([]);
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

  // Fetch donations on mount
  useEffect(() => {
    const fetchDonations = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get("http://localhost:5001/api/athletes/donations", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setDonations(response.data.donations || []);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to fetch donations");
        setLoading(false);
      }
    };
    fetchDonations();
  }, []);

  // Calculate stats
  const totalRaised = donations.reduce((sum, d) => sum + d.amount, 0);
  const totalDonors = donations.length;
  const avgDonation = totalDonors > 0 ? Math.round(totalRaised / totalDonors) : 0;
  const thisMonth = donations
    .filter(d => new Date(d.date).getMonth() === new Date().getMonth())
    .reduce((sum, d) => sum + d.amount, 0);

  const stats = [
    {
      label: "Total Raised",
      value: `₹${totalRaised.toLocaleString()}`,
      icon: DollarSign,
      color: "text-green-500",
      change: `+₹${thisMonth.toLocaleString()} this month`,
    },
    {
      label: "Total Donors",
      value: totalDonors.toString(),
      icon: Users,
      color: "text-blue-500",
      change: `${totalDonors} unique supporters`,
    },
    {
      label: "Avg Donation",
      value: `₹${avgDonation.toLocaleString()}`,
      icon: TrendingUp,
      color: "text-purple-500",
      change: totalDonors > 0 ? "Based on all donations" : "No donations yet",
    },
    {
      label: "This Month",
      value: `₹${thisMonth.toLocaleString()}`,
      icon: Calendar,
      color: "text-orange-500",
      change: `${donations.filter(d => new Date(d.date).getMonth() === new Date().getMonth()).length} donations`,
    },
  ];

  // Calculate top donors
  const topDonors: TopDonor[] = Object.values(
    donations.reduce((acc, d) => {
      const name = d.anonymous ? "Anonymous" : d.donorName || "Unknown";
      if (!acc[name]) {
        acc[name] = { name, amount: 0, donations: 0 };
      }
      acc[name].amount += d.amount;
      acc[name].donations += 1;
      return acc;
    }, {} as Record<string, TopDonor>)
  )
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5);

  // Filter monthly donors
  const monthlyDonors = donations.filter(d => d.type === "monthly");

  // Filter donations for display
  const filteredDonations = donations
    .filter(d => filterType === "all" || d.type === filterType)
    .filter(d => 
      searchQuery === "" || 
      (d.donorName?.toLowerCase().includes(searchQuery.toLowerCase()) ?? d.anonymous) ||
      d.message.toLowerCase().includes(searchQuery.toLowerCase())
    );

  // Thank donor function
  const handleThankDonor = async (donation: Donation) => {
    if (donation.thanked) {
      alert(`${donation.donorName || "Donor"} has already been thanked!`);
      return;
    }
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        `http://localhost:5001/api/athletes/donations/${donation._id}/thank`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setDonations(donations.map(d => 
        d._id === donation._id ? { ...d, thanked: true } : d
      ));
      alert(`Thank you message sent to ${donation.donorName || "Anonymous"}`);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to send thank you");
    }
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
            <h1 className="text-4xl font-bold mb-2">Donations</h1>
            <p className="text-gray-600">Track and manage your campaign donations</p>
          </div>
          <Button className="bg-green-600 hover:bg-green-700">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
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
                  <p className="text-sm text-gray-500">{stat.change}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Top Donors */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-red-500" />
                Top Donors
              </CardTitle>
              <CardDescription>Your biggest supporters</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topDonors.map((donor, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">
                        #{idx + 1}
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{donor.name}</p>
                        <p className="text-xs text-gray-600">{donor.donations} donation{donor.donations > 1 ? 's' : ''}</p>
                      </div>
                    </div>
                    <p className="font-bold text-green-600">₹{donor.amount.toLocaleString()}</p>
                  </div>
                ))}
                {topDonors.length === 0 && (
                  <p className="text-center text-gray-500 py-4">No donors yet</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Monthly Supporters */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-500" />
                Monthly Supporters
              </CardTitle>
              <CardDescription>Recurring donations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {monthlyDonors.map((donor) => (
                  <div key={donor._id} className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-100">
                    <div>
                      <p className="font-semibold text-sm">{donor.anonymous ? "Anonymous" : donor.donorName || "Unknown"}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-blue-600">₹{donor.amount.toLocaleString()}</p>
                      <p className="text-xs text-gray-500">per month</p>
                    </div>
                  </div>
                ))}
                {monthlyDonors.length === 0 && (
                  <p className="text-center text-gray-500 py-4">No monthly supporters yet</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Donation Trends */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-purple-500" />
                This Week
              </CardTitle>
              <CardDescription>Recent activity</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg border border-purple-100">
                  <p className="text-3xl font-bold text-purple-600 mb-1">
                    ₹{donations
                      .filter(d => {
                        const date = new Date(d.date);
                        const now = new Date();
                        const diffDays = (now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24);
                        return diffDays <= 7;
                      })
                      .reduce((sum, d) => sum + d.amount, 0)
                      .toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-600">Total raised this week</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <p className="text-xl font-bold text-green-600">
                      {donations
                        .filter(d => {
                          const date = new Date(d.date);
                          const now = new Date();
                          const diffDays = (now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24);
                          return diffDays <= 7;
                        })
                        .length}
                    </p>
                    <p className="text-xs text-gray-600">New donations</p>
                  </div>
                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <p className="text-xl font-bold text-blue-600">
                      {new Set(
                        donations
                          .filter(d => {
                            const date = new Date(d.date);
                            const now = new Date();
                            const diffDays = (now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24);
                            return diffDays <= 7;
                          })
                          .map(d => d.anonymous ? "Anonymous" : d.donorName)
                      ).size}
                    </p>
                    <p className="text-xs text-gray-600">Unique donors</p>
                  </div>
                </div>
                <div className="pt-3 border-t">
                  <p className="text-sm text-center text-gray-600">
                    <span className="font-semibold text-green-600">
                      {donations.length > 0 ? "+100%" : "0%"}
                    </span> vs last week
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* All Donations List */}
        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <CardTitle>All Donations</CardTitle>
                <CardDescription>Complete list of contributions to your campaign</CardDescription>
              </div>
              <div className="flex gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Search donors..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 w-64"
                  />
                </div>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="px-4 py-2 border rounded-lg bg-white text-sm"
                >
                  <option value="all">All Types</option>
                  <option value="one-time">One-time</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {filteredDonations.map((donation) => (
                <div key={donation._id} className="flex items-start justify-between p-4 bg-white border rounded-lg hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center">
                      <Heart className="w-6 h-6 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold">{donation.anonymous ? "Anonymous" : donation.donorName || "Unknown"}</p>
                        {donation.type === "monthly" && (
                          <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full">Monthly</span>
                        )}
                        {donation.thanked && (
                          <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">Thanked</span>
                        )}
                      </div>
                      <p className="text-sm text-gray-500 mb-2">
                        {new Date(donation.date).toLocaleString()}
                      </p>
                      {donation.message && (
                        <div className="bg-gray-50 border-l-4 border-green-500 p-3 rounded">
                          <p className="text-sm text-gray-700 italic">"{donation.message}"</p>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2 ml-4">
                    <p className="text-2xl font-bold text-green-600">₹{donation.amount.toLocaleString()}</p>
                    <div className="flex gap-2">
                      {!donation.thanked && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleThankDonor(donation)}
                        >
                          <Mail className="w-4 h-4 mr-1" />
                          Thank
                        </Button>
                      )}
                      <Button size="sm" variant="outline" disabled>
                        <MessageSquare className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredDonations.length === 0 && (
              <div className="text-center py-12">
                <Heart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No donations found matching your criteria</p>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default AthleteDonationsPage;
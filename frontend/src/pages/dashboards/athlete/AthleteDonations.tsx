import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Heart, Download, Search, Filter, TrendingUp, Calendar, DollarSign, Users, Mail, MessageSquare, Trophy, Target, Bell, User } from "lucide-react";
import { motion } from "framer-motion";
import DashboardSidebar from "@/components/DashboardSidebar";

const AthleteDonationsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");

  const donations = [
    { 
      id: 1, 
      donor: "Rajesh Kumar", 
      amount: 5000, 
      date: "Nov 8, 2024 2:30 PM", 
      message: "Keep inspiring us! Your dedication is amazing.", 
      type: "one-time",
      email: "rajesh@example.com",
      location: "Mumbai"
    },
    { 
      id: 2, 
      donor: "Priya Sharma", 
      amount: 2000, 
      date: "Nov 8, 2024 10:15 AM", 
      message: "All the best! Can't wait to see the impact.", 
      type: "one-time",
      email: "priya@example.com",
      location: "Delhi"
    },
    { 
      id: 3, 
      donor: "Anonymous", 
      amount: 10000, 
      date: "Nov 7, 2024 8:45 PM", 
      message: "Great work! Keep it up.", 
      type: "one-time",
      email: null,
      location: "Unknown"
    },
    { 
      id: 4, 
      donor: "Amit Patel", 
      amount: 1000, 
      date: "Nov 7, 2024 3:20 PM", 
      message: "Supporting your mission to help rural communities.", 
      type: "monthly",
      email: "amit@example.com",
      location: "Ahmedabad"
    },
    { 
      id: 5, 
      donor: "Sneha Reddy", 
      amount: 3000, 
      date: "Nov 6, 2024 11:30 AM", 
      message: "Your story inspired me to contribute!", 
      type: "one-time",
      email: "sneha@example.com",
      location: "Bangalore"
    },
    { 
      id: 6, 
      donor: "Vikram Singh", 
      amount: 1500, 
      date: "Nov 6, 2024 9:00 AM", 
      message: "", 
      type: "monthly",
      email: "vikram@example.com",
      location: "Jaipur"
    },
    { 
      id: 7, 
      donor: "Deepika Verma", 
      amount: 7500, 
      date: "Nov 5, 2024 6:15 PM", 
      message: "Making a difference one child at a time. God bless!", 
      type: "one-time",
      email: "deepika@example.com",
      location: "Pune"
    },
    { 
      id: 8, 
      donor: "Arjun Mehta", 
      amount: 2500, 
      date: "Nov 5, 2024 2:40 PM", 
      message: "Proud to support your initiative!", 
      type: "one-time",
      email: "arjun@example.com",
      location: "Chennai"
    },
  ];

    const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/athlete", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "My Campaign", path: "/dashboard/athlete/campaign", icon: <Target className="w-5 h-5" /> },
    { name: "Donations", path: "/dashboard/athlete/donations", icon: <Heart className="w-5 h-5" /> },
    { name: "Achievements", path: "/dashboard/athlete/achievements", icon: <Trophy className="w-5 h-5" /> },
    { name: "Updates", path: "/dashboard/athlete/updates", icon: <Bell className="w-5 h-5" /> },
    { name: "Profile", path: "/dashboard/athlete/profile", icon: <User className="w-5 h-5" /> },
  ];

  const stats = [
    { label: "Total Raised", value: "₹3.2L", icon: DollarSign, color: "text-green-500", change: "+₹32K this week" },
    { label: "Total Donors", value: "247", icon: Users, color: "text-blue-500", change: "+18 new donors" },
    { label: "Avg Donation", value: "₹1,295", icon: TrendingUp, color: "text-purple-500", change: "+5% from last month" },
    { label: "This Month", value: "₹45K", icon: Calendar, color: "text-orange-500", change: "23 donations" },
  ];

  const topDonors = [
    { name: "Anonymous", amount: 10000, donations: 1 },
    { name: "Deepika Verma", amount: 7500, donations: 1 },
    { name: "Rajesh Kumar", amount: 5000, donations: 2 },
    { name: "Sneha Reddy", amount: 3000, donations: 1 },
    { name: "Arjun Mehta", amount: 2500, donations: 1 },
  ];

  const monthlyDonors = donations.filter(d => d.type === "monthly");

  const filteredDonations = donations
    .filter(d => filterType === "all" || d.type === filterType)
    .filter(d => 
      searchQuery === "" || 
      d.donor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.message.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const handleThankDonor = (donor) => {
    alert(`Send thank you message to ${donor.donor}`);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar placeholder */}
      {/* <div className="w-64 bg-white border-r"></div> */}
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
                  <div key={donor.id} className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-100">
                    <div>
                      <p className="font-semibold text-sm">{donor.donor}</p>
                      <p className="text-xs text-gray-600">{donor.location}</p>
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
                  <p className="text-3xl font-bold text-purple-600 mb-1">₹32,000</p>
                  <p className="text-sm text-gray-600">Total raised this week</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <p className="text-xl font-bold text-green-600">18</p>
                    <p className="text-xs text-gray-600">New donors</p>
                  </div>
                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <p className="text-xl font-bold text-blue-600">23</p>
                    <p className="text-xs text-gray-600">Donations</p>
                  </div>
                </div>
                <div className="pt-3 border-t">
                  <p className="text-sm text-center text-gray-600">
                    <span className="font-semibold text-green-600">+125%</span> vs last week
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
                <div key={donation.id} className="flex items-start justify-between p-4 bg-white border rounded-lg hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center">
                      <Heart className="w-6 h-6 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold">{donation.donor}</p>
                        {donation.type === "monthly" && (
                          <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full">Monthly</span>
                        )}
                      </div>
                      <p className="text-sm text-gray-500 mb-2">{donation.date} • {donation.location}</p>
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
                      {donation.email && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleThankDonor(donation)}
                        >
                          <Mail className="w-4 h-4 mr-1" />
                          Thank
                        </Button>
                      )}
                      <Button size="sm" variant="outline">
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
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trophy, Heart, TrendingUp, Plus, LogOut, Award, User, Target, Users, DollarSign, Calendar, Share2, Bell } from "lucide-react";
import { motion } from "framer-motion";
import DashboardSidebar from "@/components/DashboardSidebar";

// Mock Sidebar Component
// const DashboardSidebar = ({ links, role }) => (
//   <aside className="w-64 bg-white border-r min-h-screen p-6">
//     <div className="mb-8">
//       <h2 className="text-2xl font-bold text-green-600">SportsCause</h2>
//       <p className="text-sm text-gray-600 mt-1">{role}</p>
//     </div>
//     <nav className="space-y-2">
//       {links.map((link) => (
//         <button
//           key={link.name}
//           className="w-full flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-green-50 transition-colors text-left"
//         >
//           {link.icon}
//           <span>{link.name}</span>
//         </button>
//       ))}
//     </nav>
//   </aside>
// );

const AthleteDashboard = () => {
  const [activeView, setActiveView] = useState("dashboard");

  const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/athlete", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "My Campaign", path: "/dashboard/athlete/campaign", icon: <Target className="w-5 h-5" /> },
    { name: "Donations", path: "/dashboard/athlete/donations", icon: <Heart className="w-5 h-5" /> },
    { name: "Achievements", path: "/dashboard/athlete/achievements", icon: <Trophy className="w-5 h-5" /> },
    { name: "Updates", path: "/dashboard/athlete/updates", icon: <Bell className="w-5 h-5" /> },
    { name: "Profile", path: "/dashboard/athlete/profile", icon: <User className="w-5 h-5" /> },
  ];

  const stats = [
    { label: "Total Raised", value: "₹3.2L", icon: DollarSign, color: "text-green-500", trend: "+12%" },
    { label: "Supporters", value: "247", icon: Users, color: "text-blue-500", trend: "+8%" },
    { label: "Campaign Goal", value: "₹25L", icon: Target, color: "text-purple-500", progress: "13%" },
    { label: "Achievements", value: "12", icon: Award, color: "text-orange-500", trend: "+2" },
  ];

  const recentDonations = [
    { id: 1, donor: "Rajesh Kumar", amount: 5000, date: "2 hours ago", message: "Keep inspiring us!" },
    { id: 2, donor: "Priya Sharma", amount: 2000, date: "5 hours ago", message: "All the best!" },
    { id: 3, donor: "Anonymous", amount: 10000, date: "1 day ago", message: "Great work!" },
    { id: 4, donor: "Amit Patel", amount: 1000, date: "2 days ago", message: "Supporting your mission" },
  ];

  const achievements = [
    { id: 1, title: "Asian Games Gold Medal", date: "Nov 2024", sport: "Swimming", verified: true },
    { id: 2, title: "National Record 100m Freestyle", date: "Oct 2024", sport: "Swimming", verified: true },
    { id: 3, title: "Commonwealth Games Silver", date: "Aug 2024", sport: "Swimming", verified: true },
  ];

  const upcomingEvents = [
    { id: 1, title: "Training Camp with Kids", date: "Nov 15, 2024", location: "Mumbai", attendees: 45 },
    { id: 2, title: "Fundraising Gala", date: "Nov 20, 2024", location: "Delhi", attendees: 120 },
    { id: 3, title: "Swimming Workshop", date: "Nov 25, 2024", location: "Bangalore", attendees: 60 },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <DashboardSidebar links={sidebarLinks} role="Athlete Dashboard" />
      
      <main className="flex-1 p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Welcome back, Priya! 👋</h1>
            <p className="text-gray-600">Track your campaign progress and connect with supporters</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">
              <Share2 className="w-4 h-4 mr-2" />
              Share Campaign
            </Button>
            <Button variant="outline">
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
              <CardDescription>Swimming training for 5,000 rural kids</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-semibold">₹3.2L raised of ₹25L goal</span>
                    <span className="text-gray-600">13% complete</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-3 rounded-full" style={{ width: "13%" }}></div>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4 pt-4">
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">247</div>
                    <div className="text-sm text-gray-600">Supporters</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">₹1,295</div>
                    <div className="text-sm text-gray-600">Avg. Donation</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">45 days</div>
                    <div className="text-sm text-gray-600">Remaining</div>
                  </div>
                </div>

                <Button className="w-full bg-green-600 hover:bg-green-700 mt-4">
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
              <Button className="w-full justify-start" variant="outline">
                <Trophy className="w-4 h-4 mr-2" />
                Post Achievement
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Bell className="w-4 h-4 mr-2" />
                Send Update
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Calendar className="w-4 h-4 mr-2" />
                Schedule Event
              </Button>
              <Button className="w-full justify-start" variant="outline">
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
                <Button variant="ghost" size="sm">View All</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentDonations.map((donation) => (
                  <div key={donation.id} className="flex items-start justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                          <Heart className="w-4 h-4 text-green-600" />
                        </div>
                        <div>
                          <p className="font-semibold text-sm">{donation.donor}</p>
                          <p className="text-xs text-gray-500">{donation.date}</p>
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
                <Button variant="ghost" size="sm">View All</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {achievements.map((achievement) => (
                  <div key={achievement.id} className="flex items-start gap-3 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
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
                      <p className="text-xs text-gray-600">{achievement.sport} • {achievement.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Upcoming Events */}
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
              <Button variant="outline" size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Event
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <Calendar className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold">{event.title}</h4>
                      <p className="text-sm text-gray-600">{event.date} • {event.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Users className="w-4 h-4" />
                        <span>{event.attendees} attendees</span>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Manage</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default AthleteDashboard;
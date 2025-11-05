import DashboardSidebar from "@/components/DashboardSidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, TrendingUp, Users, DollarSign, Award, LogOut, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const DonorDashboard = () => {
  const navigate = useNavigate();

  const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/donor", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "Browse Causes", path: "/dashboard/donor/causes", icon: <Heart className="w-5 h-5" /> },
    { name: "Donation History", path: "/dashboard/donor/history", icon: <DollarSign className="w-5 h-5" /> },
    { name: "Impact & Leaderboard", path: "/dashboard/donor/impact", icon: <Award className="w-5 h-5" /> },
        { name: "Profile", path: "/dashboard/donor/profile", icon: <User className="w-5 h-5" /> },

  ];

  const stats = [
    { label: "Total Donated", value: "$2,450", icon: DollarSign, color: "text-green-500" },
    { label: "Causes Supported", value: "8", icon: Heart, color: "text-red-500" },
    { label: "Lives Impacted", value: "124", icon: Users, color: "text-blue-500" },
    { label: "This Month", value: "$350", icon: TrendingUp, color: "text-purple-500" },
  ];

  const recentCauses = [
    { id: 1, title: "Education for All", ngo: "Learn & Grow Foundation", amount: 500, impact: "15 students supported", date: "Nov 1, 2025" },
    { id: 2, title: "Clean Water Project", ngo: "Water for Life", amount: 750, impact: "3 wells built", date: "Oct 28, 2025" },
    { id: 3, title: "Medical Aid Fund", ngo: "Healthcare Heroes", amount: 400, impact: "8 patients treated", date: "Oct 15, 2025" },
  ];

  return (
    <div className="flex min-h-screen bg-muted/30">
      <DashboardSidebar links={sidebarLinks} role="Donor" />
      
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Welcome Back, Donor!</h1>
            <p className="text-muted-foreground">Thank you for your generous support</p>
          </div>
          <Button variant="outline" onClick={() => navigate("/")}>
            <LogOut className="w-4 h-4 mr-2" />
            Logout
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
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className="text-3xl font-bold mt-1">{stat.value}</p>
                    </div>
                    <stat.icon className={`w-10 h-10 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Recent Donations */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Recent Donations</CardTitle>
            <CardDescription>Your latest contributions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentCauses.map((cause) => (
                <div key={cause.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <Heart className="w-10 h-10 text-accent" />
                    <div>
                      <h3 className="font-semibold">{cause.title}</h3>
                      <p className="text-sm text-muted-foreground">{cause.ngo} • {cause.date}</p>
                      <p className="text-xs text-accent mt-1">Impact: {cause.impact}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-2xl text-accent">${cause.amount}</div>
                    <Button variant="outline" size="sm" className="mt-2">View Receipt</Button>
                  </div>
                </div>
              ))}
            </div>
            <Button className="w-full mt-4 bg-accent hover:bg-accent/90" onClick={() => navigate("/dashboard/donor/causes")}>
              Explore More Causes
            </Button>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate("/dashboard/donor/impact")}>
            <CardHeader>
              <Award className="w-12 h-12 text-accent mb-2" />
              <CardTitle>View Your Impact</CardTitle>
              <CardDescription>See how your donations are making a difference</CardDescription>
            </CardHeader>
          </Card>
          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate("/dashboard/donor/history")}>
            <CardHeader>
              <DollarSign className="w-12 h-12 text-accent mb-2" />
              <CardTitle>Donation History</CardTitle>
              <CardDescription>Access receipts and track your giving</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default DonorDashboard;

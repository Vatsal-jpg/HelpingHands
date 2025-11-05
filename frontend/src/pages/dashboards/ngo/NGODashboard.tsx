import DashboardSidebar from "@/components/DashboardSidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Users, DollarSign, TrendingUp, Plus, LogOut, Building2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const NGODashboard = () => {
  const navigate = useNavigate();

  const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/ngo", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "Create Campaign", path: "/dashboard/ngo/create-campaign", icon: <Plus className="w-5 h-5" /> },
    { name: "Manage Campaigns", path: "/dashboard/ngo/campaigns", icon: <Calendar className="w-5 h-5" /> },
    { name: "Volunteers", path: "/dashboard/ngo/volunteers", icon: <Users className="w-5 h-5" /> },
    { name: "Funds Report", path: "/dashboard/ngo/funds", icon: <DollarSign className="w-5 h-5" /> },
    { name: "Organization Profile", path: "/dashboard/ngo/profile", icon: <Building2 className="w-5 h-5" /> },

  ];

  const stats = [
    { label: "Active Campaigns", value: "8", icon: Calendar, color: "text-blue-500" },
    { label: "Volunteers", value: "234", icon: Users, color: "text-green-500" },
    { label: "Funds Raised", value: "$45.2K", icon: DollarSign, color: "text-purple-500" },
    { label: "People Helped", value: "1,250", icon: TrendingUp, color: "text-orange-500" },
  ];

  const activeCampaigns = [
    { id: 1, title: "Beach Cleanup Drive", volunteers: 45, goal: 100, raised: 3500, date: "Nov 15, 2025", status: "Active" },
    { id: 2, title: "Food Distribution", volunteers: 32, goal: 80, raised: 2800, date: "Nov 18, 2025", status: "Active" },
    { id: 3, title: "Tree Plantation", volunteers: 28, goal: 50, raised: 1200, date: "Nov 20, 2025", status: "Active" },
  ];

  return (
    <div className="flex min-h-screen bg-muted/30">
      <DashboardSidebar links={sidebarLinks} role="NGO" />
      
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">NGO Dashboard</h1>
            <p className="text-muted-foreground">Manage your campaigns and track impact</p>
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

        {/* Active Campaigns */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Active Campaigns</CardTitle>
                <CardDescription>Your ongoing initiatives</CardDescription>
              </div>
              <Button className="bg-accent hover:bg-accent/90" onClick={() => navigate("/dashboard/ngo/create-campaign")}>
                <Plus className="w-4 h-4 mr-2" />
                Create Campaign
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeCampaigns.map((campaign) => (
                <div key={campaign.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">{campaign.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {campaign.volunteers}/{campaign.goal} volunteers
                      </span>
                      <span className="flex items-center gap-1">
                        <DollarSign className="w-4 h-4" />
                        ${campaign.raised} raised
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {campaign.date}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                      {campaign.status}
                    </span>
                    <Button variant="outline" size="sm">Manage</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate("/dashboard/ngo/volunteers")}>
            <CardHeader>
              <Users className="w-12 h-12 text-accent mb-2" />
              <CardTitle>Manage Volunteers</CardTitle>
              <CardDescription>Review and approve registrations</CardDescription>
            </CardHeader>
          </Card>
          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate("/dashboard/ngo/funds")}>
            <CardHeader>
              <DollarSign className="w-12 h-12 text-accent mb-2" />
              <CardTitle>Funds Report</CardTitle>
              <CardDescription>Track donations and expenses</CardDescription>
            </CardHeader>
          </Card>
          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate("/dashboard/ngo/campaigns")}>
            <CardHeader>
              <Calendar className="w-12 h-12 text-accent mb-2" />
              <CardTitle>All Campaigns</CardTitle>
              <CardDescription>View complete campaign history</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default NGODashboard;

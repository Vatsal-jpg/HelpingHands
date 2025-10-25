import DashboardSidebar from "@/components/DashboardSidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Award, Users, TrendingUp, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const VolunteerDashboard = () => {
  const navigate = useNavigate();

  const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/volunteer", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "Browse Events", path: "/dashboard/volunteer/events", icon: <Calendar className="w-5 h-5" /> },
    { name: "My Events", path: "/dashboard/volunteer/my-events", icon: <Calendar className="w-5 h-5" /> },
    { name: "Impact & Badges", path: "/dashboard/volunteer/impact", icon: <Award className="w-5 h-5" /> },
    { name: "Communities", path: "/dashboard/volunteer/communities", icon: <Users className="w-5 h-5" /> },
  ];

  const upcomingEvents = [
    { id: 1, title: "Beach Cleanup Drive", date: "Nov 15, 2025", location: "Santa Monica Beach", participants: 45 },
    { id: 2, title: "Food Distribution", date: "Nov 18, 2025", location: "Downtown LA", participants: 32 },
    { id: 3, title: "Tree Plantation", date: "Nov 20, 2025", location: "Central Park", participants: 28 },
  ];

  const stats = [
    { label: "Events Completed", value: "12", icon: Calendar, color: "text-blue-500" },
    { label: "Total Hours", value: "48", icon: TrendingUp, color: "text-green-500" },
    { label: "Badges Earned", value: "8", icon: Award, color: "text-yellow-500" },
    { label: "Impact Points", value: "1,250", icon: TrendingUp, color: "text-purple-500" },
  ];

  return (
    <div className="flex min-h-screen bg-muted/30">
      <DashboardSidebar links={sidebarLinks} role="Volunteer" />
      
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Welcome Back, Volunteer!</h1>
            <p className="text-muted-foreground">Track your impact and find new opportunities</p>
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

        {/* Upcoming Events */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Upcoming Events</CardTitle>
            <CardDescription>Events you're registered for</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <Calendar className="w-10 h-10 text-accent" />
                    <div>
                      <h3 className="font-semibold">{event.title}</h3>
                      <p className="text-sm text-muted-foreground">{event.location} • {event.date}</p>
                      <p className="text-xs text-muted-foreground mt-1">{event.participants} volunteers registered</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">View Details</Button>
                </div>
              ))}
            </div>
            <Button className="w-full mt-4 bg-accent hover:bg-accent/90" onClick={() => navigate("/dashboard/volunteer/events")}>
              Browse More Events
            </Button>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate("/dashboard/volunteer/impact")}>
            <CardHeader>
              <Award className="w-12 h-12 text-accent mb-2" />
              <CardTitle>View Your Impact</CardTitle>
              <CardDescription>See your badges, leaderboard ranking, and achievements</CardDescription>
            </CardHeader>
          </Card>
          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate("/dashboard/volunteer/communities")}>
            <CardHeader>
              <Users className="w-12 h-12 text-accent mb-2" />
              <CardTitle>Join Communities</CardTitle>
              <CardDescription>Connect with other volunteers and share experiences</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default VolunteerDashboard;

import DashboardSidebar from "@/components/DashboardSidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Award, Users, TrendingUp, MapPin, Clock, CheckCircle, User } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

const MyEvents = () => {
  const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/volunteer", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "Browse Events", path: "/dashboard/volunteer/events", icon: <Calendar className="w-5 h-5" /> },
    { name: "My Events", path: "/dashboard/volunteer/my-events", icon: <Calendar className="w-5 h-5" /> },
    { name: "Impact & Badges", path: "/dashboard/volunteer/impact", icon: <Award className="w-5 h-5" /> },
    { name: "Communities", path: "/dashboard/volunteer/communities", icon: <Users className="w-5 h-5" /> },
        { name: "Profile", path: "/dashboard/volunteer/profile", icon: <User className="w-5 h-5" /> },

  ];

  const upcomingEvents = [
    { id: 1, title: "Beach Cleanup Drive", ngo: "Ocean Care Foundation", date: "Nov 15, 2025", time: "9:00 AM - 1:00 PM", location: "Santa Monica Beach", status: "confirmed" },
    { id: 2, title: "Food Distribution", ngo: "Hunger Relief Network", date: "Nov 18, 2025", time: "8:00 AM - 12:00 PM", location: "Downtown LA", status: "confirmed" },
    { id: 3, title: "Tree Plantation", ngo: "Green Earth Initiative", date: "Nov 20, 2025", time: "7:00 AM - 11:00 AM", location: "Central Park", status: "pending" },
  ];

  const completedEvents = [
    { id: 4, title: "Community Garden", ngo: "Urban Green Spaces", date: "Oct 5, 2025", hours: 4, impact: "Planted 50 trees" },
    { id: 5, title: "School Supply Drive", ngo: "Education First", date: "Oct 12, 2025", hours: 3, impact: "Helped 100 students" },
    { id: 6, title: "Elderly Care", ngo: "Senior Support Network", date: "Oct 18, 2025", hours: 5, impact: "Assisted 20 seniors" },
  ];

  const handleCancel = (eventTitle: string) => {
    toast.success(`Cancelled registration for ${eventTitle}`);
  };

  return (
    <div className="flex min-h-screen bg-muted/30">
      <DashboardSidebar links={sidebarLinks} role="Volunteer" />
      
      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">My Events</h1>
          <p className="text-muted-foreground">Manage your volunteering activities</p>
        </div>

        <Tabs defaultValue="upcoming" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="space-y-6">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl mb-1">{event.title}</CardTitle>
                        <CardDescription>{event.ngo}</CardDescription>
                      </div>
                      <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                        event.status === "confirmed" 
                          ? "bg-green-100 text-green-700" 
                          : "bg-yellow-100 text-yellow-700"
                      }`}>
                        {event.status === "confirmed" ? "Confirmed" : "Pending Approval"}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4 mr-2" />
                        {event.date}
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Clock className="w-4 h-4 mr-2" />
                        {event.time}
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4 mr-2" />
                        {event.location}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" className="flex-1">View Details</Button>
                      <Button variant="destructive" onClick={() => handleCancel(event.title)}>Cancel Registration</Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </TabsContent>

          <TabsContent value="completed" className="space-y-6">
            {completedEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl mb-1 flex items-center gap-2">
                          {event.title}
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        </CardTitle>
                        <CardDescription>{event.ngo}</CardDescription>
                      </div>
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                        Completed
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4 mr-2" />
                        {event.date}
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Clock className="w-4 h-4 mr-2" />
                        {event.hours} hours contributed
                      </div>
                      <div className="flex items-center text-sm text-accent font-medium">
                        <TrendingUp className="w-4 h-4 mr-2" />
                        Impact: {event.impact}
                      </div>
                    </div>
                    <Button variant="outline" className="w-full">View Certificate</Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default MyEvents;

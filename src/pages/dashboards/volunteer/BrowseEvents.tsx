import DashboardSidebar from "@/components/DashboardSidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar, Award, Users, TrendingUp, MapPin, Clock, Search } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

const BrowseEvents = () => {
  const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/volunteer", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "Browse Events", path: "/dashboard/volunteer/events", icon: <Calendar className="w-5 h-5" /> },
    { name: "My Events", path: "/dashboard/volunteer/my-events", icon: <Calendar className="w-5 h-5" /> },
    { name: "Impact & Badges", path: "/dashboard/volunteer/impact", icon: <Award className="w-5 h-5" /> },
    { name: "Communities", path: "/dashboard/volunteer/communities", icon: <Users className="w-5 h-5" /> },
  ];

  const events = [
    { id: 1, title: "Beach Cleanup Drive", ngo: "Ocean Care Foundation", date: "Nov 15, 2025", time: "9:00 AM - 1:00 PM", location: "Santa Monica Beach", category: "Environment", participants: 45, spotsLeft: 15 },
    { id: 2, title: "Food Distribution", ngo: "Hunger Relief Network", date: "Nov 18, 2025", time: "8:00 AM - 12:00 PM", location: "Downtown LA", category: "Community", participants: 32, spotsLeft: 8 },
    { id: 3, title: "Tree Plantation", ngo: "Green Earth Initiative", date: "Nov 20, 2025", time: "7:00 AM - 11:00 AM", location: "Central Park", category: "Environment", participants: 28, spotsLeft: 22 },
    { id: 4, title: "Education Workshop", ngo: "Learn & Grow Foundation", date: "Nov 22, 2025", time: "2:00 PM - 5:00 PM", location: "Community Center", category: "Education", participants: 18, spotsLeft: 12 },
    { id: 5, title: "Senior Care Visit", ngo: "Elder Care Society", date: "Nov 25, 2025", time: "10:00 AM - 3:00 PM", location: "Sunset Care Home", category: "Healthcare", participants: 15, spotsLeft: 5 },
    { id: 6, title: "Animal Shelter Help", ngo: "Pet Rescue Alliance", date: "Nov 27, 2025", time: "9:00 AM - 2:00 PM", location: "City Animal Shelter", category: "Animal Welfare", participants: 20, spotsLeft: 10 },
  ];

  const handleRegister = (eventTitle: string) => {
    toast.success(`Successfully registered for ${eventTitle}!`);
  };

  return (
    <div className="flex min-h-screen bg-muted/30">
      <DashboardSidebar links={sidebarLinks} role="Volunteer" />
      
      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Browse Events</h1>
          <p className="text-muted-foreground">Find volunteering opportunities that match your interests</p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                <Input placeholder="Search events by title, location, or category..." className="pl-10" />
              </div>
              <Button className="bg-accent hover:bg-accent/90">Search</Button>
            </div>
          </CardContent>
        </Card>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {events.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-1">{event.title}</CardTitle>
                      <CardDescription className="text-sm">{event.ngo}</CardDescription>
                    </div>
                    <span className="px-3 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full">
                      {event.category}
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
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Users className="w-4 h-4 mr-2" />
                      {event.participants} registered • {event.spotsLeft} spots left
                    </div>
                  </div>
                  <Button 
                    className="w-full bg-accent hover:bg-accent/90"
                    onClick={() => handleRegister(event.title)}
                  >
                    Register Now
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default BrowseEvents;

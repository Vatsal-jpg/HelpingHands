import DashboardSidebar from "@/components/DashboardSidebar";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Calendar,
  Award,
  Users,
  TrendingUp,
  MapPin,
  Clock,
  CheckCircle,
  User,
} from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import axios from "axios";
import { useEffect, useState } from "react";

const MyEvents = () => {
  const [events, setEvents] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [completedEvents, setCompletedEvents] = useState([]);
   const navigate = useNavigate();

  // MUST match your login storage key
  const userId = localStorage.getItem("userId");

  const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/volunteer", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "Browse Events", path: "/dashboard/volunteer/events", icon: <Calendar className="w-5 h-5" /> },
    { name: "My Events", path: "/dashboard/volunteer/my-events", icon: <Calendar className="w-5 h-5" /> },
    { name: "Impact & Badges", path: "/dashboard/volunteer/impact", icon: <Award className="w-5 h-5" /> },
    { name: "Communities", path: "/dashboard/volunteer/communities", icon: <Users className="w-5 h-5" /> },
    { name: "Profile", path: "/dashboard/volunteer/profile", icon: <User className="w-5 h-5" /> },
  ];

  // ------------------------------------------------------
  // FETCH EVENTS (Corrected)
  // ------------------------------------------------------
  const fetchEvents = async () => {
  if (!userId) {
    console.error("No userId found in localStorage");
    return;
  }

  try {
    const token = localStorage.getItem("token");

    const res = await axios.get(
      `http://localhost:5001/api/events/registered/${userId}`,
      { 
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${token}`,
        }
      }
    );

    const registered = res.data.data || [];
    console.log("REGISTERED EVENTS →", registered);

    const now = new Date();

    const upcoming = registered.filter(ev => new Date(ev.startDate) > now);
    const completed = registered.filter(ev => new Date(ev.startDate) <= now);

    setEvents(registered);
    setUpcomingEvents(upcoming);
    setCompletedEvents(completed);

  } catch (err) {
    console.error(err.response?.data || err);
    toast.error("Failed to load your events");
  }
};


  useEffect(() => {
    fetchEvents();
  }, [userId]);

  // ------------------------------------------------------
  // CANCEL REGISTRATION
  // ------------------------------------------------------
  const handleCancel = async (eventId, eventTitle) => {
    try {
      await axios.put(
        `http://localhost:5001/api/events/${eventId}/cancel`,
        { userId },
        { withCredentials: true }
      );

      toast.success(`Cancelled registration for ${eventTitle}`);
      fetchEvents();
    } catch (err) {
      toast.error("Unable to cancel registration");
    }
  };

  const handleViewDetails = (eventId) => {
    window.location.href = `/dashboard/volunteer/event/${eventId}`;
  };

  return (
    <div className="flex min-h-screen bg-muted/30">
      <DashboardSidebar links={sidebarLinks} role="Volunteer" />

      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">My Events</h1>
          <p className="text-muted-foreground">
            Manage your volunteering activities
          </p>
        </div>

        <Tabs defaultValue="upcoming" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
          </TabsList>

          {/* Upcoming */}
          <TabsContent value="upcoming" className="space-y-6">
            {upcomingEvents.length === 0 && <p>No upcoming events</p>}

            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event._id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl mb-1">{event.name}</CardTitle>
                        <CardDescription>{event.organizerName}</CardDescription>
                        <CardDescription>{event.organizer?.name}</CardDescription>
                        
                      </div>
                      <span className="px-3 py-1 text-xs font-medium rounded-full bg-green-100 text-green-700">
                        Registered
                      </span>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4 mr-2" />
                        {new Date(event.startDate).toDateString()}
                      </div>


                      <div className="flex items-center text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4 mr-2" />
                        {[event.location, event.city, event.country].filter(Boolean).join(", ")}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={() => navigate(`/dashboard/volunteer/my-events/${event._id}`)}
                      >
                        View Details
                      </Button>

                      <Button
                        variant="destructive"
                        onClick={() => handleCancel(event._id, event.name)}
                      >
                        Cancel Registration
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </TabsContent>

          {/* Completed */}
          <TabsContent value="completed" className="space-y-6">
            {completedEvents.length === 0 && <p>No completed events</p>}

            {completedEvents.map((event, index) => (
              <motion.div
                key={event._id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl mb-1 flex items-center gap-2">
                          {event.name}
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        </CardTitle>
                        <CardDescription>{event.organizer?.name}</CardDescription>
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
                        {new Date(event.startDate).toDateString()}
                      </div>

                      <div className="flex items-center text-sm text-muted-foreground">
                        <Clock className="w-4 h-4 mr-2" />
                        Hours: {event.hours || 0}
                      </div>

                      <div className="flex items-center text-sm text-accent font-medium">
                        <TrendingUp className="w-4 h-4 mr-2" />
                        Impact: {event.impact || "Not recorded"}
                      </div>
                    </div>

                    <Button variant="outline" className="w-full">
                      View Certificate
                    </Button>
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

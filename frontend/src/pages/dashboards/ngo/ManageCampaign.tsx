import { useState, useEffect, ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, Edit, Trash2, Eye, Users, Calendar, MapPin, Building2, Plus, TrendingUp, User, Calendar1Icon } from "lucide-react";
import { format } from "date-fns";
import DashboardSidebar from "@/components/DashboardSidebar";

interface Event {
  _id: string;
  name: string;
  description: string;
  status: string;
  mode: string;
  visibility: string;
  startDate: string;
  location?: string;
  city?: string;
  registrations: any[];
  organizerName: string;
  organizerModel: string; // 👈 Added this
}

const ManageCampaign: React.FC = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState<Event[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [modeFilter, setModeFilter] = useState<string>("all");
  const [visibilityFilter, setVisibilityFilter] = useState<string>("all");
  const [loading, setLoading] = useState<boolean>(false);

 
  const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/ngo", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "Create Campaign", path: "/dashboard/ngo/create-campaign", icon: <Plus className="w-5 h-5" /> },
    {
      name: "Manage Campaigns", path: "/dashboard/ngo/campaigns", icon: <Calendar1Icon className="w-5 h-5" />
    },
    { name: "Volunteer Management", path: "/dashboard/ngo/volunteers", icon: <Users className="w-5 h-5" /> },
    { name: "Organization Profile", path: "/dashboard/ngo/profile", icon: <Building2 className="w-5 h-5" /> },
  ];


  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true);
      try {
        const response = await fetch("http://localhost:5001/api/events/all");
        const result = await response.json();

        // ✅ Filter events where organizerModel === "ngo"
        const ngoEvents = Array.isArray(result.data)
          ? result.data.filter((event: Event) => event.organizerModel === "NGO")
          : [];

        setEvents(ngoEvents);
      } catch (error) {
        console.error("Error fetching events:", error);
        setEvents([]);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  const filteredEvents = events.filter(event => {
    const matchesSearch =
      event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || event.status === statusFilter;
    const matchesMode = modeFilter === "all" || event.mode === modeFilter;
    const matchesVisibility = visibilityFilter === "all" || event.visibility === visibilityFilter;
    return matchesSearch && matchesStatus && matchesMode && matchesVisibility;
  });

  const handleDeleteEvent = async (eventId: string) => {
  if (window.confirm("Are you sure you want to delete this event?")) {
    try {
      setLoading(true);

      // ✅ Send delete request to backend
      const response = await fetch(`http://localhost:5001/api/events/${eventId}/delete`, {
        method: "DELETE",
        credentials: "include", // ensures cookies are sent for authentication
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token") || ""}`, // in case token is stored in localStorage
        },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to delete event");
      }

      // ✅ Remove deleted event from frontend list
      setEvents(events.filter((event) => event._id !== eventId));

      alert("Event deleted successfully!");
    } catch (error) {
      console.error("Error deleting event:", error);
      alert("Failed to delete event. Please try again.");
    } finally {
      setLoading(false);
    }
  }
};


  const handleEditEvent = (eventId: string) => navigate(`/dashboard/ngo/edit-campaign/${eventId}`);
  const handleViewDetails = (eventId: string) => navigate(`/dashboard/ngo/campaign/${eventId}`);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-700 border-green-200";
      case "completed": return "bg-blue-100 text-blue-700 border-blue-200";
      case "draft": return "bg-gray-100 text-gray-700 border-gray-200";
      default: return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getModeColor = (mode: string) => {
    switch (mode) {
      case "Physical": return "bg-orange-100 text-orange-700 border-orange-200";
      case "Virtual": return "bg-purple-100 text-purple-700 border-purple-200";
      case "Hybrid": return "bg-indigo-100 text-indigo-700 border-indigo-200";
      default: return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } } };
  const cardHoverVariants = { initial: { scale: 1, y: 0 }, hover: { scale: 1.02, y: -4, transition: { duration: 0.2, ease: "easeInOut" } } };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-background to-muted/30">
      <DashboardSidebar links={sidebarLinks} role="ngo CSR" />
      <div className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
                Manage Campaigns
              </h1>
              <p className="text-muted-foreground text-lg">Monitor and manage your corporate social responsibility initiatives</p>
            </div>
            <Button
              onClick={() => navigate("/dashboard/ngo/create-campaign")}
              className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg hover:shadow-xl transition-all duration-300 group"
              disabled={loading}
            >
              <Plus className="w-4 h-4 mr-2 transition-transform group-hover:rotate-90" />Create New campaign
            </Button>
          </motion.div>

          {/* Filters (unchanged) */}
          {/* ... */}
          
          {/* Render Events */}
          {!loading && filteredEvents.length > 0 ? (
            <motion.div variants={containerVariants} className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              <AnimatePresence>
                {filteredEvents.map(event => (
                  <motion.div key={event._id} variants={itemVariants}>
                    <motion.div variants={cardHoverVariants}>
                      <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                        <CardHeader>
                          <div className="flex justify-between items-start mb-3">
                            <Badge className={getStatusColor(event.status)}>{event.status}</Badge>
                            <Badge className={getModeColor(event.mode)}>{event.mode}</Badge>
                          </div>
                          <CardTitle className="text-2xl">{event.name}</CardTitle>
                          <CardTitle className="text-xl text-black font-bold">{event.organizerName}</CardTitle>
                          <CardDescription className="line-clamp-2">{event.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4" />
                              <span>{format(new Date(event.startDate), "MMM d, yyyy")}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Users className="w-4 h-4" />
                              <span>{event.registrations?.length || 0} participants</span>
                            </div>
                          </div>
                          {event.location && (
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <MapPin className="w-4 h-4" />
                              <span>{event.location}, {event.city}</span>
                            </div>
                          )}
                          <div className="flex gap-2 pt-4 border-t border-border/50 mt-4">
                            <Button variant="outline" size="sm" onClick={() => handleViewDetails(event._id)}>
                              <Eye className="w-4 h-4 mr-2" />View
                            </Button>
                            <Button variant="outline" size="sm" onClick={() => handleEditEvent(event._id)}>
                              <Edit className="w-4 h-4 mr-2" />Edit
                            </Button>
                            <Button variant="outline" size="sm" onClick={() => handleDeleteEvent(event._id)}>
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            !loading && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
                <h3 className="text-xl font-semibold">No campaigns found for your ngo</h3>
              </motion.div>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default ManageCampaign;

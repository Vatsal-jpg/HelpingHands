import { useEffect, useState } from "react";
import DashboardSidebar from "@/components/DashboardSidebar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  Award,
  Users,
  TrendingUp,
  MapPin,
  X,
  User,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import axios from "axios";
import { jwtDecode } from "jwt-decode";

interface Registration {
  user: { _id: string } | string;
  userModel: string;
  status: string;
}

interface Event {
  _id: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  location: string;
  mode: string;
  capacity: number;
  visibility: string;
  organizerModel: string;
  organizer: { name: string };
  registrations: Registration[];
  totalRegistrations: number;
  images: string[];
}

const BrowseEvents = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0); // Track current image

  const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/volunteer", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "Browse Events", path: "/dashboard/volunteer/events", icon: <Calendar className="w-5 h-5" /> },
    { name: "My Events", path: "/dashboard/volunteer/my-events", icon: <Calendar className="w-5 h-5" /> },
    { name: "Impact & Badges", path: "/dashboard/volunteer/impact", icon: <Award className="w-5 h-5" /> },
    { name: "Communities", path: "/dashboard/volunteer/communities", icon: <Users className="w-5 h-5" /> },
    { name: "Profile", path: "/dashboard/volunteer/profile", icon: <User className="w-5 h-5" /> },
  ];

  // ✅ Fetch all events
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("token");
        if (!token) return toast.error("Please log in first");

        const decoded: any = jwtDecode(token);
        const currentUserId = decoded?.id;
        setUserId(currentUserId);

        const response = await axios.get("http://localhost:5001/api/events/all", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const allEvents = Array.isArray(response.data?.data)
          ? response.data.data
          : Array.isArray(response.data)
          ? response.data
          : [];

        setEvents(allEvents);
      } catch (err) {
        console.error("Error fetching events:", err);
        toast.error("Failed to load events");
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  // ✅ Filter events (show only those user not registered in)
  const availableEvents = Array.isArray(events)
    ? events.filter((event) => {
        const now = new Date();
        const eventStart = new Date(event.startDate);

        // ❌ Skip expired events
        if (eventStart < now) return false;

        // ❌ Skip events where user is already registered
        if (
          event.registrations?.some((r) => {
            const registeredUserId =
              typeof r.user === "string" ? r.user : r.user?._id;
            return registeredUserId === userId;
          })
        ) {
          return false;
        }

        // ✅ Otherwise show it
        return true;
      })
    : [];

  // ✅ Register user for an event
  const handleRegister = async (eventId: string, eventName: string) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("Please log in to register");
        return;
      }

      const decoded: any = jwtDecode(token);
      const currentUserId = decoded?.id;
      const role = decoded?.role || decoded?.userModel || "Volunteer";

      await axios.post(
        `http://localhost:5001/api/events/${eventId}/register`,
        { userId: currentUserId, userModel: role },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success(`Successfully registered for ${eventName}!`);

      // Instantly update UI
      setEvents((prev) =>
        prev.map((ev) =>
          ev._id === eventId
            ? {
                ...ev,
                totalRegistrations: ev.totalRegistrations + 1,
                registrations: [
                  ...ev.registrations,
                  { user: { _id: currentUserId }, userModel: role, status: "Registered" },
                ],
              }
            : ev
        )
      );
    } catch (err: any) {
      const msg = err.response?.data?.message || "Failed to register";
      toast.error(msg);
      console.error("Registration failed:", msg);
    }
  };

  const openModal = (event: Event) => {
    setSelectedEvent(event);
    setCurrentImageIndex(0); // Reset image index when opening modal
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedEvent(null);
    setCurrentImageIndex(0); // Reset image index when closing
    setIsModalOpen(false);
  };

  // ✅ Navigate images
  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleNextImage = () => {
    if (selectedEvent && selectedEvent.images) {
      setCurrentImageIndex((prev) => Math.min(prev + 1, selectedEvent.images.length - 1));
    }
  };

  return (
    <div className="flex min-h-screen bg-muted/30">
      <DashboardSidebar links={sidebarLinks} role="Volunteer" />

      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Browse Events</h1>
          <p className="text-muted-foreground">
            Discover opportunities and register for exciting upcoming events!
          </p>
        </div>

        {loading ? (
          <p className="text-center text-gray-500 mt-10">Loading events...</p>
        ) : availableEvents.length === 0 ? (
          <p className="text-center text-gray-500 mt-10">
            🎉 You’ve already registered for all available events!
          </p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableEvents.map((event) => {
              const isRegistered =
                event.registrations?.some(
                  (r) =>
                    (typeof r.user === "string" && r.user === userId) ||
                    (typeof r.user === "object" && r.user?._id === userId)
                ) ?? false;

              const imageCount = event.images && event.images.length > 1 ? event.images.length - 1 : 0;

              return (
                <motion.div
                  key={event._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card
                    className="cursor-pointer hover:shadow-lg border-2 border-green-200 hover:border-blue-300 transition-all"
                    onClick={() => openModal(event)}
                  >
                    <div className="h-48 bg-gray-200 overflow-hidden relative">
                      <img
                        src={event.images && event.images.length > 0 ? event.images[0] : "/placeholder.jpg"}
                        alt={event.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform"
                      />
                      {imageCount > 0 && (
                        <Badge className="absolute bottom-2 right-2 bg-black/70 text-white">
                          +{imageCount}
                        </Badge>
                      )}
                    </div>
                    <CardHeader>
                      <CardTitle className="text-2xl">{event.name}</CardTitle>
                      <CardDescription className="text-xl text-black font-bold">{event.organizerName}</CardDescription>
                      <CardTitle className="text-xs">{event.description}</CardTitle>
                      <CardDescription>{event.organizer?.name}</CardDescription>
                      <Badge className="bg-green-100 text-green-700 mt-2">
                        {event.mode}
                      </Badge>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm text-muted-foreground mb-3">
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-2" />
                          {new Date(event.startDate).toLocaleDateString()}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-2" />
                          {event.location}
                        </div>
                        <div className="flex items-center">
                          <Users className="w-4 h-4 mr-2" />
                          {event.registrations.length}/{event.capacity} Registered
                        </div>
                      </div>

                      <Button
                        className={`w-full ${
                          isRegistered
                            ? "bg-gray-400 cursor-not-allowed"
                            : "bg-green-600 hover:bg-green-700"
                        }`}
                        disabled={isRegistered}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (!isRegistered) handleRegister(event._id, event.name);
                        }}
                      >
                        {isRegistered ? "Already Registered" : "Register Now"}
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* ✅ Modal */}
        <AnimatePresence>
          {isModalOpen && selectedEvent && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
              onClick={closeModal}
            >
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                className="bg-white rounded-xl max-w-3xl w-full overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative h-56 bg-gray-200 flex items-center justify-between">
                  {selectedEvent.images && selectedEvent.images.length > 0 ? (
                    <img
                      src={selectedEvent.images[currentImageIndex]}
                      alt={`${selectedEvent.name} ${currentImageIndex + 1}`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src="/placeholder.jpg"
                      alt={selectedEvent.name}
                      className="w-full h-full object-cover"
                    />
                  )}
                  {selectedEvent.images && selectedEvent.images.length > 1 && (
                    <>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white"
                        onClick={handlePrevImage}
                        disabled={currentImageIndex === 0}
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white"
                        onClick={handleNextImage}
                        disabled={currentImageIndex === selectedEvent.images.length - 1}
                      >
                        <ChevronRight className="w-5 h-5" />
                      </Button>
                    </>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-3 right-3 bg-white/80 hover:bg-white"
                    onClick={closeModal}
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>

                <div className="p-6">
                  <h2 className="text-2xl font-bold mb-2">{selectedEvent.name}</h2>
                  <p className="text-gray-600 mb-4">{selectedEvent.description}</p>

                  <div className="text-sm text-gray-500 mb-4 space-y-1">
                    <p><strong>Organizer:</strong> {selectedEvent.organizer?.name}</p>
                    <p><strong>Mode:</strong> {selectedEvent.mode}</p>
                    <p><strong>Location:</strong> {selectedEvent.location}</p>
                    <p><strong>Date:</strong> {new Date(selectedEvent.startDate).toLocaleDateString()}</p>
                    <p><strong>Registered:</strong> {selectedEvent.totalRegistrations}/{selectedEvent.capacity}</p>
                  </div>

                  {(() => {
                    const isRegistered =
                      selectedEvent.registrations?.some(
                        (r) =>
                          (typeof r.user === "string" && r.user === userId) ||
                          (typeof r.user === "object" && r.user?._id === userId)
                      ) ?? false;

                    return (
                      <Button
                        className={`w-full ${
                          isRegistered
                            ? "bg-gray-400 cursor-not-allowed"
                            : "bg-green-600 hover:bg-green-700"
                        }`}
                        disabled={isRegistered}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (!isRegistered)
                            handleRegister(selectedEvent._id, selectedEvent.name);
                        }}
                      >
                        {isRegistered ? "Already Registered" : "Register Now"}
                      </Button>
                    );
                  })()}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default BrowseEvents;
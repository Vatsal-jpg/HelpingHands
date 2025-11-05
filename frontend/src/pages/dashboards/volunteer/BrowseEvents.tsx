import DashboardSidebar from "@/components/DashboardSidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Calendar, Award, Users, TrendingUp, MapPin, Clock, Search, Filter, Download, QrCode, X, ChevronDown, ChevronUp, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { useState } from "react";
import { jsPDF } from "jspdf";
import QRCode from "qrcode";

const BrowseEvents = () => {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState("recent");
  const [filters, setFilters] = useState({
    status: "all",
    userType: "all",
    domain: "all",
    category: "all"
  });

  const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/volunteer", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "Browse Events", path: "/dashboard/volunteer/events", icon: <Calendar className="w-5 h-5" /> },
    { name: "My Events", path: "/dashboard/volunteer/my-events", icon: <Calendar className="w-5 h-5" /> },
    { name: "Impact & Badges", path: "/dashboard/volunteer/impact", icon: <Award className="w-5 h-5" /> },
    { name: "Communities", path: "/dashboard/volunteer/communities", icon: <Users className="w-5 h-5" /> },
        { name: "Profile", path: "/dashboard/volunteer/profile", icon: <User className="w-5 h-5" /> },

  ];

  const events = [
    { 
      id: 1, 
      title: "Beach Cleanup Drive", 
      ngo: "Ocean Care Foundation", 
      date: "Nov 15, 2025", 
      time: "9:00 AM - 1:00 PM", 
      location: "Santa Monica Beach", 
      category: "Environment", 
      participants: 45, 
      spotsLeft: 15,
      image: "/events/beach-cleanup.jpg",
      registrationDeadline: "Nov 12, 2025",
      impressions: 968,
      teamSize: "Individual",
      eligibility: "All volunteers",
      description: "Join us for a coastal cleanup drive to preserve our beautiful beaches and marine life.",
      stages: [
        {
          title: "Beach Cleanup Activity",
          description: "Volunteers will work together to clean up the beach area, collect trash, and help maintain the coastal ecosystem.",
          start: "Nov 15, 2025, 9:00 AM",
          end: "Nov 15, 2025, 1:00 PM"
        }
      ],
      guidelines: [
        "Wear comfortable clothing and closed-toe shoes",
        "Bring reusable water bottles",
        "Gloves and bags will be provided",
        "All ages welcome"
      ]
    },
    { 
      id: 2, 
      title: "Food Distribution", 
      ngo: "Hunger Relief Network", 
      date: "Nov 18, 2025", 
      time: "8:00 AM - 12:00 PM", 
      location: "Downtown LA", 
      category: "Community", 
      participants: 32, 
      spotsLeft: 8,
      image: "/events/food-distribution.jpg",
      registrationDeadline: "Nov 15, 2025",
      impressions: 754,
      teamSize: "2-4 Members",
      eligibility: "All volunteers",
      description: "Help distribute food packages to families in need across downtown communities.",
      stages: [
        {
          title: "Food Packaging",
          description: "Prepare and package food items for distribution.",
          start: "Nov 18, 2025, 8:00 AM",
          end: "Nov 18, 2025, 10:00 AM"
        },
        {
          title: "Distribution",
          description: "Distribute food packages to designated locations.",
          start: "Nov 18, 2025, 10:00 AM",
          end: "Nov 18, 2025, 12:00 PM"
        }
      ]
    },
    // ... other events (same as before)
  ];

  const generateTicketPDF = async (event) => {
    try {
      // Create PDF instance
      const pdf = new jsPDF();
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      // Add background color
      pdf.setFillColor(240, 249, 235);
      pdf.rect(0, 0, pageWidth, pageHeight, 'F');

      // Header with gradient effect
      pdf.setFillColor(34, 197, 94);
      pdf.rect(0, 0, pageWidth, 60, 'F');
      
      // Title
      pdf.setFontSize(20);
      pdf.setTextColor(255, 255, 255);
      pdf.text("VOLUNTEER TICKET", pageWidth / 2, 25, { align: 'center' });
      
      pdf.setFontSize(16);
      pdf.text(event.title, pageWidth / 2, 40, { align: 'center' });

      // Event Details Section
      pdf.setFillColor(255, 255, 255);
      pdf.rect(20, 70, pageWidth - 40, 80, 'F');
      
      pdf.setTextColor(0, 0, 0);
      pdf.setFontSize(12);
      
      let yPosition = 85;
      pdf.text(`Organization: ${event.ngo}`, 30, yPosition);
      yPosition += 10;
      pdf.text(`Date: ${event.date}`, 30, yPosition);
      yPosition += 10;
      pdf.text(`Time: ${event.time}`, 30, yPosition);
      yPosition += 10;
      pdf.text(`Location: ${event.location}`, 30, yPosition);
      yPosition += 10;
      pdf.text(`Category: ${event.category}`, 30, yPosition);

      // Generate QR Code
      const qrData = JSON.stringify({
        eventId: event.id,
        eventTitle: event.title,
        volunteerId: `VOL-${Date.now()}`,
        registrationDate: new Date().toISOString(),
        ticketId: `TKT-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
      });

      const qrCodeDataURL = await QRCode.toDataURL(qrData, {
        width: 80,
        margin: 1,
        color: {
          dark: '#22c55e',
          light: '#ffffff'
        }
      });

      // Add QR Code
      pdf.addImage(qrCodeDataURL, 'PNG', pageWidth - 110, 75, 80, 80);

      // Ticket Info Section
      pdf.setFillColor(255, 255, 255);
      pdf.rect(20, 160, pageWidth - 40, 50, 'F');
      
      const ticketId = `TKT-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
      const volunteerId = `VOL-${Date.now()}`;
      
      pdf.setTextColor(34, 197, 94);
      pdf.setFontSize(14);
      pdf.text("TICKET INFORMATION", 30, 175);
      
      pdf.setTextColor(0, 0, 0);
      pdf.setFontSize(10);
      pdf.text(`Ticket ID: ${ticketId}`, 30, 185);
      pdf.text(`Volunteer ID: ${volunteerId}`, 30, 195);
      pdf.text(`Issued: ${new Date().toLocaleDateString()}`, 30, 205);

      // Instructions Section
      pdf.setFillColor(248, 250, 252);
      pdf.rect(20, 220, pageWidth - 40, 50, 'F');
      
      pdf.setTextColor(34, 197, 94);
      pdf.setFontSize(12);
      pdf.text("IMPORTANT INSTRUCTIONS", pageWidth / 2, 235, { align: 'center' });
      
      pdf.setTextColor(0, 0, 0);
      pdf.setFontSize(8);
      pdf.text("• Please bring this ticket and a valid ID to the event", pageWidth / 2, 245, { align: 'center' });
      pdf.text("• Arrive 15 minutes before the scheduled time", pageWidth / 2, 252, { align: 'center' });
      pdf.text("• Show QR code at registration desk for verification", pageWidth / 2, 259, { align: 'center' });

      // Footer
      pdf.setTextColor(100, 116, 139);
      pdf.setFontSize(8);
      pdf.text("Thank you for volunteering! Together we make a difference.", pageWidth / 2, pageHeight - 10, { align: 'center' });

      // Save PDF
      pdf.save(`ticket-${event.title.toLowerCase().replace(/\s+/g, '-')}.pdf`);
      
      return true;
    } catch (error) {
      console.error('Error generating PDF:', error);
      return false;
    }
  };

  const handleRegister = (event) => {
    setIsRegistered(true);
    toast.success(`Successfully registered for ${event.title}!`);
  };

  const handleDownloadTicket = async (event) => {
    const success = await generateTicketPDF(event);
    if (success) {
      toast.success(`Ticket for ${event.title} downloaded successfully!`);
    } else {
      toast.error("Failed to generate ticket. Please try again.");
    }
  };

  const openEventModal = (event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
    setIsRegistered(false);
  };

  const closeEventModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null);
  };

  const calculateDaysLeft = (deadline) => {
    const deadlineDate = new Date(deadline);
    const today = new Date();
    const diffTime = deadlineDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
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
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex gap-4 mb-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                <Input placeholder="Search events by title, location, or category..." className="pl-10" />
              </div>
              <Button className="bg-green-600 hover:bg-green-700">Search</Button>
            </div>

            {/* Filter Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="font-medium">Volunteer Events</span>
                <Button variant="outline" size="sm" onClick={() => setShowFilters(!showFilters)}>
                  <Filter className="w-4 h-4 mr-2" />
                  Filters
                  {showFilters ? <ChevronUp className="w-4 h-4 ml-2" /> : <ChevronDown className="w-4 h-4 ml-2" />}
                </Button>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Sort By</span>
                <select 
                  className="border rounded-md px-3 py-1 text-sm"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="recent">Most Recent</option>
                  <option value="popular">Most Popular</option>
                  <option value="deadline">Registration Deadline</option>
                  <option value="spots">Most Spots Left</option>
                </select>
              </div>
            </div>

            {/* Expanded Filters */}
            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4"
                >
                  <div>
                    <label className="text-sm font-medium mb-2 block">Status</label>
                    <select 
                      className="w-full border rounded-md px-3 py-2 text-sm"
                      value={filters.status}
                      onChange={(e) => setFilters({...filters, status: e.target.value})}
                    >
                      <option value="all">All Status</option>
                      <option value="upcoming">Upcoming</option>
                      <option value="ongoing">Ongoing</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium mb-2 block">User Type</label>
                    <select 
                      className="w-full border rounded-md px-3 py-2 text-sm"
                      value={filters.userType}
                      onChange={(e) => setFilters({...filters, userType: e.target.value})}
                    >
                      <option value="all">All Users</option>
                      <option value="individual">Individual</option>
                      <option value="team">Team</option>
                      <option value="corporate">Corporate</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium mb-2 block">Domain</label>
                    <select 
                      className="w-full border rounded-md px-3 py-2 text-sm"
                      value={filters.domain}
                      onChange={(e) => setFilters({...filters, domain: e.target.value})}
                    >
                      <option value="all">All Domains</option>
                      <option value="environment">Environment</option>
                      <option value="education">Education</option>
                      <option value="healthcare">Healthcare</option>
                      <option value="community">Community</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium mb-2 block">Category</label>
                    <select 
                      className="w-full border rounded-md px-3 py-2 text-sm"
                      value={filters.category}
                      onChange={(e) => setFilters({...filters, category: e.target.value})}
                    >
                      <option value="all">All Categories</option>
                      <option value="environment">Environment</option>
                      <option value="education">Education</option>
                      <option value="healthcare">Healthcare</option>
                      <option value="animals">Animal Welfare</option>
                      <option value="community">Community</option>
                    </select>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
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
              <Card 
                className="h-full hover:shadow-lg transition-shadow cursor-pointer border-2 border-green-300 hover:border-blue-400"
                onClick={() => openEventModal(event)}
              >
                <div className="h-48 bg-gray-200 overflow-hidden">
                  <img 
                    src={event.image} 
                    alt={event.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-1">{event.title}</CardTitle>
                      <CardDescription className="text-sm">{event.ngo}</CardDescription>
                    </div>
                    <Badge variant="secondary" className="bg-green-100 text-green-700">
                      {event.category}
                    </Badge>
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
                    className="w-full bg-green-600 hover:bg-green-700"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRegister(event);
                    }}
                  >
                    Register Now
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Event Detail Modal */}
        <AnimatePresence>
          {isModalOpen && selectedEvent && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
              onClick={closeEventModal}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative">
                  {/* Header Image */}
                  <div className="h-64 bg-gray-200 relative">
                    <img 
                      src={selectedEvent.image} 
                      alt={selectedEvent.title}
                      className="w-full h-full object-cover"
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute top-4 right-4 bg-white/90 hover:bg-white"
                      onClick={closeEventModal}
                    >
                      <X className="w-5 h-5" />
                    </Button>
                  </div>

                  <div className="p-6">
                    {/* Event Header */}
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                            {selectedEvent.category}
                          </Badge>
                          <Badge variant="secondary" className="bg-green-100 text-green-700">
                            Free
                          </Badge>
                        </div>
                        <h1 className="text-3xl font-bold mb-2">{selectedEvent.title}</h1>
                        <p className="text-lg text-muted-foreground mb-1">{selectedEvent.ngo}</p>
                        <p className="text-muted-foreground">{selectedEvent.location}</p>
                        <p className="text-sm text-muted-foreground mt-2">
                          Updated On: {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </p>
                      </div>
                      
                      <div className="text-right">
                        {isRegistered ? (
                          <div className="space-y-2">
                            <Badge className="bg-green-100 text-green-700 px-3 py-1">
                              Registered
                            </Badge>
                            <Button 
                              className="bg-blue-600 hover:bg-blue-700"
                              onClick={() => handleDownloadTicket(selectedEvent)}
                            >
                              <Download className="w-4 h-4 mr-2" />
                              Download Ticket
                            </Button>
                          </div>
                        ) : (
                          <Button 
                            className="bg-green-600 hover:bg-green-700 px-8"
                            onClick={() => handleRegister(selectedEvent)}
                          >
                            Register
                          </Button>
                        )}
                      </div>
                    </div>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-4 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">{selectedEvent.participants}</div>
                        <div className="text-sm text-muted-foreground">Registered</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-orange-600">
                          {calculateDaysLeft(selectedEvent.registrationDeadline)}
                        </div>
                        <div className="text-sm text-muted-foreground">Days Left</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600">{selectedEvent.impressions}</div>
                        <div className="text-sm text-muted-foreground">Impressions</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">{selectedEvent.teamSize}</div>
                        <div className="text-sm text-muted-foreground">Team Size</div>
                      </div>
                    </div>

                    {/* Event Details */}
                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <h2 className="text-xl font-bold mb-4">Event Details</h2>
                        <div className="space-y-3">
                          <div>
                            <span className="font-semibold">Eligibility:</span>
                            <span className="ml-2 text-muted-foreground">{selectedEvent.eligibility}</span>
                          </div>
                          <div>
                            <span className="font-semibold">Registration Deadline:</span>
                            <span className="ml-2 text-muted-foreground">{selectedEvent.registrationDeadline}</span>
                          </div>
                          <div>
                            <span className="font-semibold">Date & Time:</span>
                            <span className="ml-2 text-muted-foreground">{selectedEvent.date}, {selectedEvent.time}</span>
                          </div>
                          <div>
                            <span className="font-semibold">Location:</span>
                            <span className="ml-2 text-muted-foreground">{selectedEvent.location}</span>
                          </div>
                        </div>

                        {/* Stages and Timelines */}
                        {selectedEvent.stages && (
                          <div className="mt-6">
                            <h3 className="text-lg font-bold mb-3">Event Stages</h3>
                            <div className="space-y-4">
                              {selectedEvent.stages.map((stage, index) => (
                                <div key={index} className="border-l-2 border-green-500 pl-4">
                                  <h4 className="font-semibold">{stage.title}</h4>
                                  <p className="text-sm text-muted-foreground mb-2">{stage.description}</p>
                                  <div className="text-xs text-muted-foreground">
                                    <div>Start: {stage.start}</div>
                                    <div>End: {stage.end}</div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      <div>
                        <h2 className="text-xl font-bold mb-4">Description</h2>
                        <p className="text-muted-foreground mb-6">
                          {selectedEvent.description || "Join us for this meaningful volunteering opportunity to make a positive impact in the community."}
                        </p>

                        {/* Guidelines */}
                        {selectedEvent.guidelines && (
                          <div>
                            <h3 className="text-lg font-bold mb-3">Guidelines</h3>
                            <ul className="space-y-2 text-muted-foreground">
                              {selectedEvent.guidelines.map((guideline, index) => (
                                <li key={index} className="flex items-start">
                                  <span className="mr-2">•</span>
                                  {guideline}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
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
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, Edit, Trash2, Eye, Users, Calendar, MapPin, Building2, Plus, TrendingUp, DollarSign } from "lucide-react";
import { format } from "date-fns";
import DashboardSidebar from "@/components/DashboardSidebar";

// Mock data - replace with actual API calls
const mockEvents = [
  {
    _id: "1",
    name: "Green Office Initiative",
    description: "Reducing carbon footprint through sustainable office practices",
    startDate: new Date("2024-03-01"),
    endDate: new Date("2024-06-30"),
    mode: "Physical",
    location: "Main Office Building",
    city: "San Francisco",
    country: "USA",
    visibility: "Company",
    capacity: 200,
    esgPillars: ["Environment", "Social"],
    sdgGoals: [7, 11, 13],
    beneficiaries: "Employees",
    expectedImpact: "Reduce office carbon emissions by 50%",
    images: [],
    createdAt: new Date("2024-01-15"),
    volunteerCount: 45,
    status: "active"
  },
  {
    _id: "2",
    name: "Skills Training Workshop",
    description: "Providing digital skills training to underprivileged youth",
    startDate: new Date("2024-02-15"),
    endDate: new Date("2024-05-15"),
    mode: "Hybrid",
    location: "Community Center",
    city: "New York",
    country: "USA",
    visibility: "Public",
    capacity: 100,
    esgPillars: ["Social"],
    sdgGoals: [4, 8],
    beneficiaries: "Students",
    expectedImpact: "Train 100+ students in digital skills",
    images: [],
    createdAt: new Date("2024-01-10"),
    volunteerCount: 32,
    status: "active"
  },
  {
    _id: "3",
    name: "Community Garden Project",
    description: "Creating urban gardens in food desert neighborhoods",
    startDate: new Date("2024-01-20"),
    endDate: new Date("2024-12-31"),
    mode: "Physical",
    location: "Various locations",
    city: "Chicago",
    country: "USA",
    visibility: "Public",
    capacity: 150,
    esgPillars: ["Environment", "Social"],
    sdgGoals: [2, 11, 15],
    beneficiaries: "Local Community",
    expectedImpact: "Create 5 community gardens serving 500+ families",
    images: [],
    createdAt: new Date("2024-01-05"),
    volunteerCount: 28,
    status: "completed"
  }
];

const ManageEvents = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState(mockEvents);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [modeFilter, setModeFilter] = useState("all");
  const [visibilityFilter, setVisibilityFilter] = useState("all");
  const [loading, setLoading] = useState(false);

  // Sidebar links
  const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/company", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "Create ESG Program", path: "/dashboard/company/create-program", icon: <Plus className="w-5 h-5" /> },
    { name: "Manage Programs", path: "/dashboard/company/programs", icon: <Building2 className="w-5 h-5" /> },
    { name: "Employee Participation", path: "/dashboard/company/employees", icon: <Users className="w-5 h-5" /> },
    { name: "Sponsorships", path: "/dashboard/company/sponsorships", icon: <DollarSign className="w-5 h-5" /> },
  ];

  const sdgGoals = [
    { value: 1, label: "No Poverty" },
    { value: 2, label: "Zero Hunger" },
    { value: 3, label: "Good Health" },
    { value: 4, label: "Quality Education" },
    { value: 5, label: "Gender Equality" },
    { value: 6, label: "Clean Water" },
    { value: 7, label: "Clean Energy" },
    { value: 8, label: "Economic Growth" },
    { value: 9, label: "Innovation" },
    { value: 10, label: "Reduced Inequality" },
    { value: 11, label: "Sustainable Cities" },
    { value: 12, label: "Responsible Consumption" },
    { value: 13, label: "Climate Action" },
    { value: 14, label: "Life Below Water" },
    { value: 15, label: "Life on Land" },
    { value: 16, label: "Peace & Justice" },
    { value: 17, label: "Partnerships" },
  ];

  // Fetch events from backend (replace with actual API call)
  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true);
      try {
        // Replace with actual API call
        // const response = await fetch('/api/events/company');
        // const data = await response.json();
        // setEvents(data);
        
        // For now, using mock data
        setEvents(mockEvents);
      } catch (error) {
        console.error('Error fetching events:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || event.status === statusFilter;
    const matchesMode = modeFilter === "all" || event.mode === modeFilter;
    const matchesVisibility = visibilityFilter === "all" || event.visibility === visibilityFilter;
    
    return matchesSearch && matchesStatus && matchesMode && matchesVisibility;
  });

  const handleDeleteEvent = async (eventId: string) => {
    if (window.confirm("Are you sure you want to delete this program?")) {
      try {
        setLoading(true);
        // Replace with actual API call
        // await fetch(`/api/events/${eventId}`, { method: 'DELETE' });
        
        // For now, update local state
        setEvents(events.filter(event => event._id !== eventId));
        
        // Show success message
        console.log('Program deleted successfully');
      } catch (error) {
        console.error('Error deleting program:', error);
        alert('Failed to delete program. Please try again.');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleEditEvent = (eventId: string) => {
    // Navigate to edit page with event ID
    navigate(`/dashboard/company/edit-program/${eventId}`);
  };

  const handleViewDetails = (eventId: string) => {
    // Navigate to program details page
    navigate(`/dashboard/company/program/${eventId}`);
  };

  const handleDuplicateEvent = async (eventId: string) => {
    try {
      setLoading(true);
      const eventToDuplicate = events.find(event => event._id === eventId);
      if (!eventToDuplicate) return;

      // Create duplicate with new ID and "Copy" in name
      const duplicatedEvent = {
        ...eventToDuplicate,
        _id: Date.now().toString(),
        name: `${eventToDuplicate.name} (Copy)`,
        status: "draft",
        createdAt: new Date(),
        volunteerCount: 0
      };

      // Replace with actual API call
      // await fetch('/api/events', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(duplicatedEvent)
      // });

      // For now, update local state
      setEvents(prev => [duplicatedEvent, ...prev]);
      
      console.log('Program duplicated successfully');
    } catch (error) {
      console.error('Error duplicating program:', error);
      alert('Failed to duplicate program. Please try again.');
    } finally {
      setLoading(false);
    }
  };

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

  const getPillarColor = (pillar: string) => {
    switch (pillar) {
      case "Environment": return "bg-green-100 text-green-700 border-green-200";
      case "Social": return "bg-blue-100 text-blue-700 border-blue-200";
      case "Governance": return "bg-purple-100 text-purple-700 border-purple-200";
      default: return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const cardHoverVariants = {
    initial: { scale: 1, y: 0 },
    hover: { 
      scale: 1.02, 
      y: -4,
      transition: {
        duration: 0.2,
        ease: "easeInOut"
      }
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-background to-muted/30">
      <DashboardSidebar links={sidebarLinks} role="Company CSR" />
      
      <div className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4"
          >
            <div className="space-y-2">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
                Manage ESG Programs
              </h1>
              <p className="text-muted-foreground text-lg">
                Monitor and manage your corporate social responsibility initiatives
              </p>
            </div>
            <Button 
              onClick={() => navigate("/dashboard/company/create-program")}
              className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg hover:shadow-xl transition-all duration-300 group"
              disabled={loading}
            >
              <Plus className="w-4 h-4 mr-2 transition-transform group-hover:rotate-90" />
              Create New Program
            </Button>
          </motion.div>

          {/* Filters and Search */}
          <motion.div
            variants={itemVariants}
            className="mb-8"
          >
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search programs..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-background/50 border-border/50"
                      disabled={loading}
                    />
                  </div>
                  
                  <Select value={statusFilter} onValueChange={setStatusFilter} disabled={loading}>
                    <SelectTrigger className="bg-background/50 border-border/50">
                      <Filter className="w-4 h-4 mr-2" />
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="draft">Draft</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={modeFilter} onValueChange={setModeFilter} disabled={loading}>
                    <SelectTrigger className="bg-background/50 border-border/50">
                      <SelectValue placeholder="Mode" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Modes</SelectItem>
                      <SelectItem value="Physical">Physical</SelectItem>
                      <SelectItem value="Virtual">Virtual</SelectItem>
                      <SelectItem value="Hybrid">Hybrid</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={visibilityFilter} onValueChange={setVisibilityFilter} disabled={loading}>
                    <SelectTrigger className="bg-background/50 border-border/50">
                      <SelectValue placeholder="Visibility" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Visibility</SelectItem>
                      <SelectItem value="Private">Private</SelectItem>
                      <SelectItem value="Company">Company</SelectItem>
                      <SelectItem value="Public">Public</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Stats Overview */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
          >
            {[
              { label: "Total Programs", value: events.length, icon: Building2, color: "text-blue-600" },
              { label: "Active Programs", value: events.filter(e => e.status === "active").length, icon: Calendar, color: "text-green-600" },
              { label: "Total Volunteers", value: events.reduce((sum, event) => sum + event.volunteerCount, 0), icon: Users, color: "text-purple-600" },
              { label: "Completion Rate", value: "78%", icon: Eye, color: "text-orange-600" },
            ].map((stat, index) => (
              <motion.div key={stat.label} variants={itemVariants}>
                <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-md transition-all duration-300">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                        <p className="text-2xl font-bold text-foreground mt-1">{stat.value}</p>
                      </div>
                      <div className={`p-3 rounded-xl bg-accent/10 ${stat.color}`}>
                        <stat.icon className="w-6 h-6" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Loading State */}
          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-8"
            >
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto"></div>
              <p className="text-muted-foreground mt-4">Loading programs...</p>
            </motion.div>
          )}

          {/* Events Grid */}
          {!loading && (
            <motion.div
              variants={containerVariants}
              className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6"
            >
              <AnimatePresence>
                {filteredEvents.map((event) => (
                  <motion.div
                    key={event._id}
                    variants={itemVariants}
                    whileHover="hover"
                    initial="initial"
                    layout
                  >
                    <motion.div
                      variants={cardHoverVariants}
                      className="h-full"
                    >
                      <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300 overflow-hidden">
                        <CardHeader className="pb-4">
                          <div className="flex justify-between items-start mb-3">
                            <Badge className={getStatusColor(event.status)}>
                              {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                            </Badge>
                            <Badge className={getModeColor(event.mode)}>
                              {event.mode}
                            </Badge>
                          </div>
                          
                          <CardTitle className="text-xl mb-2 line-clamp-2 text-foreground">
                            {event.name}
                          </CardTitle>
                          
                          <CardDescription className="line-clamp-2 text-muted-foreground">
                            {event.description}
                          </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-4">
                          {/* Event Details */}
                          <div className="space-y-3">
                            <div className="flex items-center justify-between text-sm">
                              <div className="flex items-center gap-2 text-muted-foreground">
                                <Calendar className="w-4 h-4" />
                                <span>{format(event.startDate, "MMM d, yyyy")}</span>
                              </div>
                              <div className="flex items-center gap-2 text-muted-foreground">
                                <Users className="w-4 h-4" />
                                <span>{event.volunteerCount} volunteers</span>
                              </div>
                            </div>

                            {event.location && (
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <MapPin className="w-4 h-4" />
                                <span className="line-clamp-1">
                                  {event.location}, {event.city}
                                </span>
                              </div>
                            )}

                            <div className="flex items-center justify-between text-sm">
                              <span className="text-muted-foreground">Capacity:</span>
                              <span className="font-medium text-foreground">{event.capacity}</span>
                            </div>

                            <div className="flex items-center justify-between text-sm">
                              <span className="text-muted-foreground">Visibility:</span>
                              <Badge variant="outline" className="border-border text-foreground">
                                {event.visibility}
                              </Badge>
                            </div>
                          </div>

                          {/* ESG Pillars */}
                          <div className="space-y-2">
                            <p className="text-sm font-medium text-foreground">ESG Pillars:</p>
                            <div className="flex flex-wrap gap-2">
                              {event.esgPillars.map((pillar) => (
                                <Badge 
                                  key={pillar} 
                                  variant="secondary"
                                  className={getPillarColor(pillar)}
                                >
                                  {pillar}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          {/* SDG Goals */}
                          {event.sdgGoals.length > 0 && (
                            <div className="space-y-2">
                              <p className="text-sm font-medium text-foreground">SDG Goals:</p>
                              <div className="flex flex-wrap gap-1">
                                {event.sdgGoals.map((goal) => (
                                  <Badge 
                                    key={goal} 
                                    variant="outline"
                                    className="text-xs border-accent/30 text-accent bg-accent/10"
                                  >
                                    {goal}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Action Buttons */}
                          <div className="flex gap-2 pt-4 border-t border-border/50">
                            <Button
                              variant="outline"
                              size="sm"
                              className="flex-1 border-border/50 hover:border-accent/50 transition-colors"
                              onClick={() => handleViewDetails(event._id)}
                              disabled={loading}
                            >
                              <Eye className="w-4 h-4 mr-2" />
                              View
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="flex-1 border-border/50 hover:border-blue-500/50 transition-colors"
                              onClick={() => handleEditEvent(event._id)}
                              disabled={loading}
                            >
                              <Edit className="w-4 h-4 mr-2" />
                              Edit
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="border-border/50 hover:border-destructive/50 text-destructive hover:text-destructive transition-colors"
                              onClick={() => handleDeleteEvent(event._id)}
                              disabled={loading}
                            >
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
          )}

          {/* Empty State */}
          {!loading && filteredEvents.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16"
            >
              <div className="w-24 h-24 mx-auto mb-4 bg-muted/50 rounded-full flex items-center justify-center">
                <Building2 className="w-12 h-12 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                No programs found
              </h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                {searchTerm || statusFilter !== "all" || modeFilter !== "all" || visibilityFilter !== "all" 
                  ? "Try adjusting your filters to see more results."
                  : "Get started by creating your first ESG program."}
              </p>
              <Button 
                onClick={() => navigate("/dashboard/company/create-program")}
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
                disabled={loading}
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Your First Program
              </Button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ManageEvents;
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, Filter, Users, Calendar, MapPin, Eye, Download, TrendingUp, Building2, DollarSign, Plus } from "lucide-react";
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
    status: "active",
    participants: [
      { _id: "1", name: "John Smith", email: "john.smith@company.com", department: "Engineering", hours: 24, joinedAt: new Date("2024-01-20") },
      { _id: "2", name: "Sarah Johnson", email: "sarah.j@company.com", department: "Marketing", hours: 18, joinedAt: new Date("2024-01-22") },
      { _id: "3", name: "Mike Chen", email: "mike.chen@company.com", department: "HR", hours: 32, joinedAt: new Date("2024-01-18") }
    ]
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
    status: "upcoming",
    participants: []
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
    status: "completed",
    participants: [
      { _id: "4", name: "Emily Davis", email: "emily.d@company.com", department: "Finance", hours: 40, joinedAt: new Date("2024-01-25") },
      { _id: "5", name: "David Wilson", email: "david.w@company.com", department: "Operations", hours: 36, joinedAt: new Date("2024-01-28") }
    ]
  }
];

const EmployeeParticipation = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState(mockEvents);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [loading, setLoading] = useState(false);

  // Sidebar links
  const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/company", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "Create ESG Program", path: "/dashboard/company/create-program", icon: <Plus className="w-5 h-5" /> },
    { name: "Manage Programs", path: "/dashboard/company/programs", icon: <Building2 className="w-5 h-5" /> },
    { name: "Employee Participation", path: "/dashboard/company/employees", icon: <Users className="w-5 h-5" /> },
    { name: "Sponsorships", path: "/dashboard/company/sponsorships", icon: <DollarSign className="w-5 h-5" /> },
  ];

  // Departments for filtering
  const departments = ["Engineering", "Marketing", "HR", "Finance", "Operations", "Sales", "Design"];

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || event.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const filteredParticipants = selectedEvent?.participants?.filter(participant => {
    const matchesDepartment = departmentFilter === "all" || participant.department === departmentFilter;
    const matchesSearch = participant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         participant.email.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDepartment && matchesSearch;
  }) || [];

  const handleViewEventDetails = (event) => {
    setSelectedEvent(event);
  };

  const handleBackToEvents = () => {
    setSelectedEvent(null);
    setSearchTerm("");
    setDepartmentFilter("all");
  };

  const handleExportData = () => {
    if (!selectedEvent) return;
    
    const csvContent = [
      ["Name", "Email", "Department", "Hours", "Join Date"],
      ...selectedEvent.participants.map(p => [
        p.name,
        p.email,
        p.department,
        p.hours,
        format(p.joinedAt, "yyyy-MM-dd")
      ])
    ].map(row => row.join(",")).join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${selectedEvent.name.replace(/\s+/g, "_")}_participants.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "active": return "bg-green-500";
      case "upcoming": return "bg-blue-500";
      case "completed": return "bg-purple-500";
      default: return "bg-gray-500";
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "active": return "Active";
      case "upcoming": return "Upcoming";
      case "completed": return "Completed";
      default: return status;
    }
  };

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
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

  const pageTransition = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-background to-muted/30">
      <DashboardSidebar links={sidebarLinks} role="Company CSR" />
      
      <div className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            {!selectedEvent ? (
              // Events List View
              <motion.div
                key="events-view"
                initial="initial"
                animate="animate"
                exit="exit"
                variants={pageTransition}
                className="space-y-8"
              >
                {/* Header */}
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4"
                >
                  <div className="space-y-2">
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
                      Employee Participation
                    </h1>
                    <p className="text-muted-foreground text-lg">
                      Track employee engagement across all CSR programs
                    </p>
                  </div>
                </motion.div>

                {/* Stats Overview */}
                <motion.div
                  variants={containerVariants}
                  className="grid grid-cols-1 md:grid-cols-4 gap-6"
                >
                  {[
                    { label: "Total Programs", value: events.length, icon: Building2, color: "text-blue-600" },
                    { label: "Active Volunteers", value: events.reduce((sum, event) => sum + event.volunteerCount, 0), icon: Users, color: "text-green-600" },
                    { label: "Participation Rate", value: "68%", icon: TrendingUp, color: "text-purple-600" },
                    { label: "Total Hours", value: "1,240", icon: Calendar, color: "text-orange-600" },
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

                {/* Filters */}
                <motion.div variants={itemVariants}>
                  <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                    <CardContent className="pt-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="relative">
                          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input
                            placeholder="Search programs..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 bg-background/50 border-border/50"
                          />
                        </div>
                        
                        <Select value={statusFilter} onValueChange={setStatusFilter}>
                          <SelectTrigger className="bg-background/50 border-border/50">
                            <Filter className="w-4 h-4 mr-2" />
                            <SelectValue placeholder="Program Status" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Status</SelectItem>
                            <SelectItem value="active">Active</SelectItem>
                            <SelectItem value="upcoming">Upcoming</SelectItem>
                            <SelectItem value="completed">Completed</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Events Grid */}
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
                          className="h-full cursor-pointer"
                          onClick={() => handleViewEventDetails(event)}
                        >
                          <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300 overflow-hidden group">
                            <div className={`h-2 ${getStatusColor(event.status)}`} />
                            <CardHeader className="pb-4">
                              <div className="flex justify-between items-start mb-3">
                                <Badge className={getStatusColor(event.status) + " text-white"}>
                                  {getStatusText(event.status)}
                                </Badge>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                  <Users className="w-4 h-4" />
                                  <span>{event.volunteerCount} participants</span>
                                </div>
                              </div>
                              
                              <CardTitle className="text-xl mb-2 line-clamp-2 text-foreground group-hover:text-accent transition-colors">
                                {event.name}
                              </CardTitle>
                              
                              <CardDescription className="line-clamp-2 text-muted-foreground">
                                {event.description}
                              </CardDescription>
                            </CardHeader>

                            <CardContent className="space-y-4">
                              <div className="space-y-3">
                                <div className="flex items-center justify-between text-sm">
                                  <div className="flex items-center gap-2 text-muted-foreground">
                                    <Calendar className="w-4 h-4" />
                                    <span>{format(event.startDate, "MMM d, yyyy")}</span>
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
                              </div>

                              {/* ESG Pillars */}
                              <div className="space-y-2">
                                <p className="text-sm font-medium text-foreground">ESG Pillars:</p>
                                <div className="flex flex-wrap gap-2">
                                  {event.esgPillars.map((pillar) => (
                                    <Badge 
                                      key={pillar} 
                                      variant="secondary"
                                      className="bg-accent/10 text-accent border-accent/20"
                                    >
                                      {pillar}
                                    </Badge>
                                  ))}
                                </div>
                              </div>

                              <div className="pt-2">
                                <Button variant="outline" className="w-full group-hover:bg-accent group-hover:text-accent-foreground transition-all">
                                  <Eye className="w-4 h-4 mr-2" />
                                  View Participants
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>

                {/* Empty State */}
                {filteredEvents.length === 0 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-16"
                  >
                    <div className="w-24 h-24 mx-auto mb-4 bg-muted/50 rounded-full flex items-center justify-center">
                      <Users className="w-12 h-12 text-muted-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      No programs found
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      {searchTerm || statusFilter !== "all" 
                        ? "Try adjusting your filters to see more results."
                        : "No employee participation data available yet."}
                    </p>
                  </motion.div>
                )}
              </motion.div>
            ) : (
              // Participant Details View
              <motion.div
                key="participants-view"
                initial="initial"
                animate="animate"
                exit="exit"
                variants={pageTransition}
                className="space-y-8"
              >
                {/* Header */}
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-4">
                      <Button
                        variant="ghost"
                        onClick={handleBackToEvents}
                        className="p-2 hover:bg-accent/10 transition-colors"
                      >
                        ← Back
                      </Button>
                      <div>
                        <h1 className="text-4xl font-bold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
                          {selectedEvent.name}
                        </h1>
                        <p className="text-muted-foreground text-lg">
                          Participant details and engagement metrics
                        </p>
                      </div>
                    </div>
                  </div>
                  <Button 
                    onClick={handleExportData}
                    className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg hover:shadow-xl transition-all duration-300"
                    disabled={!selectedEvent.participants.length}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Export CSV
                  </Button>
                </motion.div>

                {/* Event Stats */}
                <motion.div
                  variants={containerVariants}
                  className="grid grid-cols-1 md:grid-cols-4 gap-6"
                >
                  {[
                    { label: "Total Participants", value: selectedEvent.participants.length, icon: Users, color: "text-blue-600" },
                    { label: "Capacity Used", value: `${Math.round((selectedEvent.participants.length / selectedEvent.capacity) * 100)}%`, icon: TrendingUp, color: "text-green-600" },
                    { label: "Total Hours", value: selectedEvent.participants.reduce((sum, p) => sum + p.hours, 0), icon: Calendar, color: "text-purple-600" },
                    { label: "Avg Hours/Participant", value: selectedEvent.participants.length ? Math.round(selectedEvent.participants.reduce((sum, p) => sum + p.hours, 0) / selectedEvent.participants.length) : 0, icon: Users, color: "text-orange-600" },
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

                {/* Participant Filters */}
                <motion.div variants={itemVariants}>
                  <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                    <CardContent className="pt-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="relative">
                          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input
                            placeholder="Search participants..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 bg-background/50 border-border/50"
                          />
                        </div>
                        
                        <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                          <SelectTrigger className="bg-background/50 border-border/50">
                            <Filter className="w-4 h-4 mr-2" />
                            <SelectValue placeholder="All Departments" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Departments</SelectItem>
                            {departments.map(dept => (
                              <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Participants List */}
                <motion.div variants={containerVariants}>
                  <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle>Participants ({filteredParticipants.length})</CardTitle>
                      <CardDescription>
                        Employees participating in this program
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <AnimatePresence>
                          {filteredParticipants.map((participant, index) => (
                            <motion.div
                              key={participant._id}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -20 }}
                              transition={{ delay: index * 0.1 }}
                              className="flex items-center justify-between p-4 border border-border/50 rounded-lg hover:bg-muted/50 transition-all duration-200 group"
                            >
                              <div className="flex items-center gap-4">
                                <Avatar className="h-12 w-12">
                                  <AvatarImage src={participant.profileImage} />
                                  <AvatarFallback className="bg-accent/20 text-accent">
                                    {getInitials(participant.name)}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors">
                                    {participant.name}
                                  </h3>
                                  <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                                    <span>{participant.email}</span>
                                    <span className="flex items-center gap-1">
                                      <Badge variant="outline" className="text-xs">
                                        {participant.department}
                                      </Badge>
                                    </span>
                                    <span className="flex items-center gap-1">
                                      <Calendar className="w-3 h-3" />
                                      Joined {format(participant.joinedAt, "MMM d, yyyy")}
                                    </span>
                                  </div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-lg font-bold text-foreground">
                                  {participant.hours}h
                                </div>
                                <div className="text-sm text-muted-foreground">
                                  volunteered
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </AnimatePresence>

                        {/* Empty Participants State */}
                        {filteredParticipants.length === 0 && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center py-12"
                          >
                            <div className="w-20 h-20 mx-auto mb-4 bg-muted/50 rounded-full flex items-center justify-center">
                              <Users className="w-10 h-10 text-muted-foreground" />
                            </div>
                            <h3 className="text-lg font-semibold text-foreground mb-2">
                              No participants found
                            </h3>
                            <p className="text-muted-foreground">
                              {searchTerm || departmentFilter !== "all" 
                                ? "Try adjusting your filters to see more results."
                                : "No employees have joined this program yet."}
                            </p>
                          </motion.div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default EmployeeParticipation;
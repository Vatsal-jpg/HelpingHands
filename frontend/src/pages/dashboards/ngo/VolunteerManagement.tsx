import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, Filter, Users, Calendar, MapPin, Eye, Download, TrendingUp, Target, Heart, Plus, User, Clock, Award, Star } from "lucide-react";
import { format } from "date-fns";
import DashboardSidebar from "@/components/DashboardSidebar";

const VolunteerManagement = () => {
  const navigate = useNavigate();
  const [campaigns, setCampaigns] = useState([]);
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [skillFilter, setSkillFilter] = useState("all");
  const [loading, setLoading] = useState(false);

  // Sidebar links for NGO
  const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/ngo", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "Create Campaign", path: "/dashboard/ngo/create-campaign", icon: <Plus className="w-5 h-5" /> },
    { name: "Manage Campaigns", path: "/dashboard/ngo/campaigns", icon: <Target className="w-5 h-5" /> },
    { name: "Volunteer Management", path: "/dashboard/ngo/volunteers", icon: <Users className="w-5 h-5" /> },
    { name: "Impact Analytics", path: "/dashboard/ngo/analytics", icon: <Heart className="w-5 h-5" /> },
    { name: "Profile", path: "/dashboard/ngo/profile", icon: <User className="w-5 h-5" /> },
  ];

  // Volunteer skills for filtering
  const volunteerSkills = ["Teaching", "Medical", "Technical", "Construction", "Counseling", "Art & Culture", "Sports", "Administrative", "Fundraising", "Event Management"];

  // Mock data - replace with actual API calls
  useEffect(() => {
    const fetchCampaigns = async () => {
      setLoading(true);
      try {
        // Replace with actual API call
        const mockCampaigns = [
          {
            _id: "1",
            name: "Rural Education Drive",
            description: "Providing quality education to children in remote villages",
            startDate: new Date("2024-03-01"),
            endDate: new Date("2024-06-30"),
            mode: "Physical",
            location: "Rural Maharashtra",
            city: "Nashik",
            country: "India",
            visibility: "Public",
            capacity: 50,
            esgPillars: ["Social"],
            sdgGoals: [4],
            beneficiaries: "Students",
            expectedImpact: "Educate 500+ children in remote areas",
            images: [],
            createdAt: new Date("2024-01-15"),
            status: "active",
            registrations: [
              { 
                _id: "1", 
                user: {
                  _id: "v1",
                  name: "Priya Sharma",
                  email: "priya.sharma@example.com",
                  profileImage: "",
                  skills: ["Teaching", "Counseling"],
                  totalHours: 120,
                  joinedAt: new Date("2023-06-15")
                },
                registeredAt: new Date("2024-01-20"),
                status: "Registered",
                hoursContributed: 24
              },
              { 
                _id: "2", 
                user: {
                  _id: "v2",
                  name: "Rahul Kumar",
                  email: "rahul.k@example.com",
                  profileImage: "",
                  skills: ["Technical", "Teaching"],
                  totalHours: 85,
                  joinedAt: new Date("2023-08-10")
                },
                registeredAt: new Date("2024-01-22"),
                status: "Registered",
                hoursContributed: 18
              },
              { 
                _id: "3", 
                user: {
                  _id: "v3",
                  name: "Ananya Patel",
                  email: "ananya.p@example.com",
                  profileImage: "",
                  skills: ["Medical", "Counseling"],
                  totalHours: 200,
                  joinedAt: new Date("2023-03-20")
                },
                registeredAt: new Date("2024-01-18"),
                status: "Registered",
                hoursContributed: 32
              }
            ]
          },
          {
            _id: "2",
            name: "Health Awareness Camp",
            description: "Medical checkups and health education in urban slums",
            startDate: new Date("2024-02-15"),
            endDate: new Date("2024-05-15"),
            mode: "Physical",
            location: "Urban Slums",
            city: "Mumbai",
            country: "India",
            visibility: "Public",
            capacity: 30,
            esgPillars: ["Social"],
            sdgGoals: [3],
            beneficiaries: "Local Community",
            expectedImpact: "Serve 1000+ families with healthcare services",
            images: [],
            createdAt: new Date("2024-01-10"),
            status: "upcoming",
            registrations: []
          },
          {
            _id: "3",
            name: "Digital Literacy Program",
            description: "Teaching digital skills to senior citizens and underprivileged youth",
            startDate: new Date("2024-01-20"),
            endDate: new Date("2024-12-31"),
            mode: "Hybrid",
            location: "Community Centers",
            city: "Bangalore",
            country: "India",
            visibility: "Public",
            capacity: 100,
            esgPillars: ["Social"],
            sdgGoals: [4, 8],
            beneficiaries: "Students & Senior Citizens",
            expectedImpact: "Train 2000+ individuals in digital skills",
            images: [],
            createdAt: new Date("2024-01-05"),
            status: "completed",
            registrations: [
              { 
                _id: "4", 
                user: {
                  _id: "v4",
                  name: "Sneha Reddy",
                  email: "sneha.r@example.com",
                  profileImage: "",
                  skills: ["Technical", "Teaching"],
                  totalHours: 150,
                  joinedAt: new Date("2023-05-12")
                },
                registeredAt: new Date("2024-01-25"),
                status: "Registered",
                hoursContributed: 40
              },
              { 
                _id: "5", 
                user: {
                  _id: "v5",
                  name: "Arjun Mehta",
                  email: "arjun.m@example.com",
                  profileImage: "",
                  skills: ["Technical", "Event Management"],
                  totalHours: 95,
                  joinedAt: new Date("2023-09-08")
                },
                registeredAt: new Date("2024-01-28"),
                status: "Registered",
                hoursContributed: 36
              }
            ]
          }
        ];
        setCampaigns(mockCampaigns);
      } catch (error) {
        console.error("Error fetching campaigns:", error);
        setCampaigns([]);
      } finally {
        setLoading(false);
      }
    };
    fetchCampaigns();
  }, []);

  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesSearch = campaign.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         campaign.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || getCampaignStatus(campaign) === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getCampaignStatus = (campaign) => {
    const now = new Date();
    const startDate = new Date(campaign.startDate);
    const endDate = new Date(campaign.endDate);
    
    if (now < startDate) return "upcoming";
    if (now > endDate) return "completed";
    return "active";
  };

  const filteredVolunteers = selectedCampaign?.registrations?.filter(registration => {
    const matchesSkill = skillFilter === "all" || 
                        registration.user.skills.some(skill => 
                          skill.toLowerCase().includes(skillFilter.toLowerCase())
                        );
    const matchesSearch = registration.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         registration.user.email.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSkill && matchesSearch;
  }) || [];

  const handleViewCampaignDetails = (campaign) => {
    setSelectedCampaign(campaign);
  };

  const handleBackToCampaigns = () => {
    setSelectedCampaign(null);
    setSearchTerm("");
    setSkillFilter("all");
  };

  const handleExportData = () => {
    if (!selectedCampaign) return;
    
    const csvContent = [
      ["Name", "Email", "Skills", "Hours Contributed", "Join Date", "Total Volunteer Hours"],
      ...selectedCampaign.registrations.map(reg => [
        reg.user.name,
        reg.user.email,
        reg.user.skills.join("; "),
        reg.hoursContributed,
        format(reg.registeredAt, "yyyy-MM-dd"),
        reg.user.totalHours
      ])
    ].map(row => row.join(",")).join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${selectedCampaign.name.replace(/\s+/g, "_")}_volunteers.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "active": return "bg-green-500";
      case "upcoming": return "bg-orange-500";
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

  const getVolunteerLevel = (totalHours) => {
    if (totalHours >= 200) return { level: "Expert", color: "bg-purple-100 text-purple-700 border-purple-200", icon: <Award className="w-3 h-3" /> };
    if (totalHours >= 100) return { level: "Advanced", color: "bg-blue-100 text-blue-700 border-blue-200", icon: <Star className="w-3 h-3" /> };
    if (totalHours >= 50) return { level: "Intermediate", color: "bg-green-100 text-green-700 border-green-200", icon: <Star className="w-3 h-3" /> };
    return { level: "Beginner", color: "bg-gray-100 text-gray-700 border-gray-200", icon: <Heart className="w-3 h-3" /> };
  };

  // Animation variants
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
        duration: 0.6,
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
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  const pageTransition = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 }
  };

  const pulseVariants = {
    pulse: {
      scale: [1, 1.05, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-green-50/50 to-emerald-50/30">
      <DashboardSidebar links={sidebarLinks} role="NGO Manager" />
      
      <div className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            {!selectedCampaign ? (
              // Campaigns List View
              <motion.div
                key="campaigns-view"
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
                  className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6"
                >
                  <div className="space-y-3">
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                      className="flex items-center gap-3"
                    >
                      <div className="p-3 bg-green-500 rounded-2xl shadow-lg">
                        <Users className="w-6 h-6 text-white" />
                      </div>
                      <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                        Volunteer Management
                      </h1>
                    </motion.div>
                    <motion.p 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="text-lg text-gray-600 max-w-2xl"
                    >
                      Manage and track volunteer participation across all your campaigns
                    </motion.p>
                  </div>
                </motion.div>

                {/* Filters */}
                <motion.div variants={itemVariants}>
                  <Card className="border-green-200/50 bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-md transition-shadow duration-300">
                    <CardContent className="pt-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="relative">
                          <Search className="absolute left-3 top-3 h-4 w-4 text-green-600" />
                          <Input
                            placeholder="Search campaigns..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 bg-white border-green-200 focus:border-green-400 transition-colors"
                          />
                        </div>
                        
                        <Select value={statusFilter} onValueChange={setStatusFilter}>
                          <SelectTrigger className="bg-white border-green-200 focus:border-green-400">
                            <Filter className="w-4 h-4 mr-2 text-green-600" />
                            <SelectValue placeholder="Campaign Status" />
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

                {/* Campaigns Grid */}
                <motion.div
                  variants={containerVariants}
                  className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6"
                >
                  <AnimatePresence>
                    {filteredCampaigns.map((campaign) => (
                      <motion.div
                        key={campaign._id}
                        variants={itemVariants}
                        whileHover="hover"
                        initial="initial"
                        layout
                      >
                        <motion.div
                          variants={cardHoverVariants}
                          className="h-full cursor-pointer"
                          onClick={() => handleViewCampaignDetails(campaign)}
                        >
                          <Card className="h-full border-green-200/50 bg-white/90 backdrop-blur-sm hover:shadow-xl transition-all duration-300 overflow-hidden group">
                            <div className={`h-2 ${getStatusColor(getCampaignStatus(campaign))}`} />
                            <CardHeader className="pb-4">
                              <div className="flex justify-between items-start mb-3">
                                <Badge className={getStatusColor(getCampaignStatus(campaign)) + " text-white"}>
                                  {getStatusText(getCampaignStatus(campaign))}
                                </Badge>
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                  <Users className="w-4 h-4" />
                                  <span>{campaign.registrations?.length || 0} volunteers</span>
                                </div>
                              </div>
                              
                              <CardTitle className="text-xl mb-2 line-clamp-2 text-gray-900 group-hover:text-green-700 transition-colors">
                                {campaign.name}
                              </CardTitle>
                              
                              <CardDescription className="line-clamp-2 text-gray-600">
                                {campaign.description}
                              </CardDescription>
                            </CardHeader>

                            <CardContent className="space-y-4">
                              <div className="space-y-3">
                                <div className="flex items-center justify-between text-sm">
                                  <div className="flex items-center gap-2 text-gray-600">
                                    <Calendar className="w-4 h-4 text-green-600" />
                                    <span>{format(campaign.startDate, "MMM d, yyyy")}</span>
                                  </div>
                                </div>

                                {campaign.location && (
                                  <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <MapPin className="w-4 h-4 text-green-600" />
                                    <span className="line-clamp-1">
                                      {campaign.location}, {campaign.city}
                                    </span>
                                  </div>
                                )}

                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-gray-600">Capacity:</span>
                                  <span className="font-medium text-gray-900">{campaign.capacity}</span>
                                </div>
                              </div>

                              {/* ESG Pillars */}
                              <div className="space-y-2">
                                <p className="text-sm font-medium text-gray-900">ESG Pillars:</p>
                                <div className="flex flex-wrap gap-2">
                                  {campaign.esgPillars?.map((pillar) => (
                                    <Badge 
                                      key={pillar} 
                                      className="bg-green-50 text-green-700 border-green-200"
                                    >
                                      {pillar}
                                    </Badge>
                                  ))}
                                </div>
                              </div>

                              <div className="pt-2">
                                <Button variant="outline" className="w-full border-green-200 text-green-700 hover:bg-green-50 hover:border-green-300 transition-all group">
                                  <Eye className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                                  View Volunteers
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
                {filteredCampaigns.length === 0 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-16"
                  >
                    <motion.div
                      animate={{ 
                        y: [0, -10, 0],
                        rotate: [0, 5, -5, 0]
                      }}
                      transition={{ 
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-green-100 to-emerald-100 rounded-3xl flex items-center justify-center shadow-lg"
                    >
                      <Users className="w-12 h-12 text-green-600" />
                    </motion.div>
                    <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                      {searchTerm || statusFilter !== "all" 
                        ? "No campaigns found"
                        : "No volunteer data available yet"}
                    </h3>
                    <p className="text-gray-600 mb-6 max-w-md mx-auto text-lg">
                      {searchTerm || statusFilter !== "all" 
                        ? "Try adjusting your filters to see more results."
                        : "Create campaigns to start tracking volunteer participation."}
                    </p>
                    <Button 
                      onClick={() => navigate("/dashboard/ngo/create-campaign")} 
                      className="bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 px-8 py-6 text-base font-semibold"
                    >
                      <Plus className="w-5 h-5 mr-2" />
                      Create Your First Campaign
                    </Button>
                  </motion.div>
                )}
              </motion.div>
            ) : (
              // Volunteer Details View
              <motion.div
                key="volunteers-view"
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
                  className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-4">
                      <Button
                        variant="ghost"
                        onClick={handleBackToCampaigns}
                        className="p-2 hover:bg-green-50 text-green-700 transition-colors rounded-xl"
                      >
                        ← Back to Campaigns
                      </Button>
                      <div>
                        <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                          {selectedCampaign.name}
                        </h1>
                        <p className="text-gray-600 text-lg">
                          Volunteer details and engagement metrics
                        </p>
                      </div>
                    </div>
                  </div>
                  <motion.div
                    variants={pulseVariants}
                    animate="pulse"
                  >
                    <Button 
                      onClick={handleExportData}
                      className="bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                      disabled={!selectedCampaign.registrations.length}
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Export CSV
                    </Button>
                  </motion.div>
                </motion.div>

                {/* Campaign Stats */}
                <motion.div
                  variants={containerVariants}
                  className="grid grid-cols-1 md:grid-cols-4 gap-6"
                >
                  {[
                    { label: "Total Volunteers", value: selectedCampaign.registrations.length, icon: Users, color: "text-blue-600" },
                    { label: "Capacity Used", value: `${Math.round((selectedCampaign.registrations.length / selectedCampaign.capacity) * 100)}%`, icon: TrendingUp, color: "text-green-600" },
                    { label: "Total Hours", value: selectedCampaign.registrations.reduce((sum, reg) => sum + reg.hoursContributed, 0), icon: Clock, color: "text-purple-600" },
                    { label: "Avg Hours/Volunteer", value: selectedCampaign.registrations.length ? Math.round(selectedCampaign.registrations.reduce((sum, reg) => sum + reg.hoursContributed, 0) / selectedCampaign.registrations.length) : 0, icon: Users, color: "text-orange-600" },
                  ].map((stat, index) => (
                    <motion.div key={stat.label} variants={itemVariants}>
                      <Card className="border-green-200/50 bg-white/80 backdrop-blur-sm hover:shadow-md transition-all duration-300">
                        <CardContent className="pt-6">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm text-gray-600">{stat.label}</p>
                              <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                            </div>
                            <div className={`p-3 rounded-xl bg-green-50 ${stat.color}`}>
                              <stat.icon className="w-6 h-6" />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Volunteer Filters */}
                <motion.div variants={itemVariants}>
                  <Card className="border-green-200/50 bg-white/80 backdrop-blur-sm">
                    <CardContent className="pt-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="relative">
                          <Search className="absolute left-3 top-3 h-4 w-4 text-green-600" />
                          <Input
                            placeholder="Search volunteers..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 bg-white border-green-200 focus:border-green-400 transition-colors"
                          />
                        </div>
                        
                        <Select value={skillFilter} onValueChange={setSkillFilter}>
                          <SelectTrigger className="bg-white border-green-200 focus:border-green-400">
                            <Filter className="w-4 h-4 mr-2 text-green-600" />
                            <SelectValue placeholder="All Skills" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Skills</SelectItem>
                            {volunteerSkills.map(skill => (
                              <SelectItem key={skill} value={skill}>{skill}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Volunteers List */}
                <motion.div variants={containerVariants}>
                  <Card className="border-green-200/50 bg-white/80 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-gray-900">Volunteers ({filteredVolunteers.length})</CardTitle>
                      <CardDescription className="text-gray-600">
                        Volunteers participating in this campaign
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <AnimatePresence>
                          {filteredVolunteers.map((registration, index) => (
                            <motion.div
                              key={registration._id}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -20 }}
                              transition={{ delay: index * 0.1 }}
                              className="flex items-center justify-between p-6 border border-green-200/50 rounded-xl hover:bg-green-50/50 transition-all duration-300 group"
                            >
                              <div className="flex items-center gap-4">
                                <Avatar className="h-14 w-14 border-2 border-green-200 group-hover:border-green-300 transition-colors">
                                  <AvatarImage src={registration.user.profileImage} />
                                  <AvatarFallback className="bg-green-100 text-green-700 text-lg font-semibold">
                                    {getInitials(registration.user.name)}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <div className="flex items-center gap-3 mb-2">
                                    <h3 className="font-semibold text-gray-900 group-hover:text-green-700 transition-colors text-lg">
                                      {registration.user.name}
                                    </h3>
                                    <Badge className={getVolunteerLevel(registration.user.totalHours).color + " text-xs"}>
                                      {getVolunteerLevel(registration.user.totalHours).icon}
                                      <span className="ml-1">{getVolunteerLevel(registration.user.totalHours).level}</span>
                                    </Badge>
                                  </div>
                                  <div className="flex items-center gap-4 text-sm text-gray-600">
                                    <span>{registration.user.email}</span>
                                    <span className="flex items-center gap-1">
                                      <Calendar className="w-3 h-3" />
                                      Joined {format(registration.registeredAt, "MMM d, yyyy")}
                                    </span>
                                  </div>
                                  <div className="flex flex-wrap gap-2 mt-2">
                                    {registration.user.skills.map((skill, skillIndex) => (
                                      <Badge key={skillIndex} variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 text-xs">
                                        {skill}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-xl font-bold text-gray-900">
                                  {registration.hoursContributed}h
                                </div>
                                <div className="text-sm text-gray-600">
                                  in this campaign
                                </div>
                                <div className="text-sm text-gray-500 mt-1">
                                  {registration.user.totalHours} total hours
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </AnimatePresence>

                        {/* Empty Volunteers State */}
                        {filteredVolunteers.length === 0 && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center py-16"
                          >
                            <motion.div
                              animate={{ 
                                y: [0, -8, 0],
                              }}
                              transition={{ 
                                duration: 3,
                                repeat: Infinity,
                                ease: "easeInOut"
                              }}
                              className="w-20 h-20 mx-auto mb-6 bg-green-100 rounded-2xl flex items-center justify-center"
                            >
                              <Users className="w-10 h-10 text-green-600" />
                            </motion.div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-3">
                              No volunteers found
                            </h3>
                            <p className="text-gray-600 max-w-md mx-auto text-lg">
                              {searchTerm || skillFilter !== "all" 
                                ? "Try adjusting your filters to see more results."
                                : "No volunteers have joined this campaign yet."}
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

export default VolunteerManagement;
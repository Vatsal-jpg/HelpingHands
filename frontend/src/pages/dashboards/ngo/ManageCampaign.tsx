import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, Edit, Trash2, Eye, Users, Calendar, MapPin, Heart, Plus, TrendingUp, User, Target, Globe } from "lucide-react";
import { format } from "date-fns";
import DashboardSidebar from "@/components/DashboardSidebar";

const ManageCampaigns = () => {
  const navigate = useNavigate();
  const [campaigns, setCampaigns] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [modeFilter, setModeFilter] = useState("all");
  const [visibilityFilter, setVisibilityFilter] = useState("all");
  const [loading, setLoading] = useState(false);

  // Sidebar links for NGO
  const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/ngo", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "Create Campaign", path: "/dashboard/ngo/create-campaign", icon: <Plus className="w-5 h-5" /> },
    { name: "Manage Campaigns", path: "/dashboard/ngo/campaigns", icon: <Target className="w-5 h-5" /> },
    { name: "Volunteer Management", path: "/dashboard/ngo/volunteers", icon: <Users className="w-5 h-5" /> },
    { name: "Impact Analytics", path: "/dashboard/ngo/analytics", icon: <Globe className="w-5 h-5" /> },
    { name: "Profile", path: "/dashboard/ngo/profile", icon: <User className="w-5 h-5" /> },
  ];

  // Fetch campaigns from backend
  useEffect(() => {
    const fetchCampaigns = async () => {
      setLoading(true);
      try {
        const response = await fetch("http://localhost:5001/api/events/ngo");
        const result = await response.json();
        console.log("NGO Campaigns API response:", result);
        setCampaigns(Array.isArray(result.data) ? result.data : []);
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
    const matchesMode = modeFilter === "all" || campaign.mode === modeFilter;
    const matchesVisibility = visibilityFilter === "all" || campaign.visibility === visibilityFilter;
    return matchesSearch && matchesStatus && matchesMode && matchesVisibility;
  });

  const getCampaignStatus = (campaign) => {
    const now = new Date();
    const startDate = new Date(campaign.startDate);
    const endDate = new Date(campaign.endDate);
    
    if (now < startDate) return "upcoming";
    if (now > endDate) return "completed";
    return "active";
  };

  const handleDeleteCampaign = async (campaignId: string) => {
    if (window.confirm("Are you sure you want to delete this campaign?")) {
      try {
        setLoading(true);
        setCampaigns(campaigns.filter(campaign => campaign._id !== campaignId));
        console.log('Campaign deleted successfully');
      } catch (error) {
        console.error('Error deleting campaign:', error);
        alert('Failed to delete campaign. Please try again.');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleEditCampaign = (campaignId: string) => {
    navigate(`/dashboard/ngo/edit-campaign/${campaignId}`);
  };

  const handleViewDetails = (campaignId: string) => {
    navigate(`/dashboard/ngo/campaign/${campaignId}`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-700 border-green-200";
      case "completed": return "bg-blue-100 text-blue-700 border-blue-200";
      case "upcoming": return "bg-orange-100 text-orange-700 border-orange-200";
      case "draft": return "bg-gray-100 text-gray-700 border-gray-200";
      default: return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getModeColor = (mode: string) => {
    switch (mode) {
      case "Physical": return "bg-emerald-100 text-emerald-700 border-emerald-200";
      case "Virtual": return "bg-purple-100 text-purple-700 border-purple-200";
      case "Hybrid": return "bg-indigo-100 text-indigo-700 border-indigo-200";
      default: return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getVisibilityColor = (visibility: string) => {
    switch (visibility) {
      case "Public": return "bg-green-100 text-green-700 border-green-200";
      case "Private": return "bg-red-100 text-red-700 border-red-200";
      case "Company": return "bg-blue-100 text-blue-700 border-blue-200";
      default: return "bg-gray-100 text-gray-700 border-gray-200";
    }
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
    hidden: { 
      opacity: 0, 
      y: 20,
      scale: 0.95
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const cardHoverVariants = {
    initial: { 
      scale: 1, 
      y: 0,
      rotateX: 0
    },
    hover: { 
      scale: 1.02, 
      y: -8,
      rotateX: 2,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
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
          {/* Header Section */}
          <motion.div 
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-6"
          >
            <div className="space-y-3">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-3"
              >
                <div className="p-3 bg-green-500 rounded-2xl shadow-lg">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  Manage Campaigns
                </h1>
              </motion.div>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-lg text-gray-600 max-w-2xl"
              >
                Organize and monitor your social impact campaigns with real-time insights
              </motion.p>
            </div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, type: "spring" }}
            >
              <Button 
                onClick={() => navigate("/dashboard/ngo/create-campaign")} 
                className="bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 group px-6 py-6 text-base font-semibold"
                disabled={loading}
              >
                <motion.div
                  variants={pulseVariants}
                  animate="pulse"
                  className="flex items-center"
                >
                  <Plus className="w-5 h-5 mr-2 transition-transform group-hover:rotate-90 duration-300" />
                  Create New Campaign
                </motion.div>
              </Button>
            </motion.div>
          </motion.div>

          {/* Filters and Search Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mb-8"
          >
            <Card className="border-green-200/50 bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-md transition-shadow duration-300">
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {/* Search Input */}
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-green-600" />
                    <Input 
                      placeholder="Search campaigns..." 
                      value={searchTerm} 
                      onChange={(e) => setSearchTerm(e.target.value)} 
                      className="pl-10 bg-white border-green-200 focus:border-green-400 transition-colors"
                      disabled={loading}
                    />
                  </div>
                  
                  {/* Status Filter */}
                  <Select value={statusFilter} onValueChange={setStatusFilter} disabled={loading}>
                    <SelectTrigger className="bg-white border-green-200 focus:border-green-400">
                      <Filter className="w-4 h-4 mr-2 text-green-600" />
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="upcoming">Upcoming</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="draft">Draft</SelectItem>
                    </SelectContent>
                  </Select>

                  {/* Mode Filter */}
                  <Select value={modeFilter} onValueChange={setModeFilter} disabled={loading}>
                    <SelectTrigger className="bg-white border-green-200 focus:border-green-400">
                      <SelectValue placeholder="Mode" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Modes</SelectItem>
                      <SelectItem value="Physical">Physical</SelectItem>
                      <SelectItem value="Virtual">Virtual</SelectItem>
                      <SelectItem value="Hybrid">Hybrid</SelectItem>
                    </SelectContent>
                  </Select>

                  {/* Visibility Filter */}
                  <Select value={visibilityFilter} onValueChange={setVisibilityFilter} disabled={loading}>
                    <SelectTrigger className="bg-white border-green-200 focus:border-green-400">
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

          {/* Loading State */}
          {loading && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 border-4 border-green-200 border-t-green-600 rounded-full mx-auto mb-4"
              />
              <p className="text-green-600 font-medium">Loading your campaigns...</p>
            </motion.div>
          )}

          {/* Campaigns Grid */}
          {!loading && filteredCampaigns.length > 0 && (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6"
            >
              <AnimatePresence>
                {filteredCampaigns.map(campaign => (
                  <motion.div
                    key={campaign._id}
                    variants={itemVariants}
                    whileHover="hover"
                    initial="initial"
                    layout
                    className="h-full"
                  >
                    <motion.div variants={cardHoverVariants} className="h-full">
                      <Card className="h-full border-green-200/50 bg-white/90 backdrop-blur-sm hover:shadow-xl transition-all duration-300 overflow-hidden group">
                        {/* Campaign Header */}
                        <CardHeader className="pb-4 relative">
                          {/* Status Badges */}
                          <div className="flex justify-between items-start mb-3">
                            <Badge className={getStatusColor(getCampaignStatus(campaign))}>
                              {getCampaignStatus(campaign)?.charAt(0).toUpperCase() + getCampaignStatus(campaign)?.slice(1)}
                            </Badge>
                            <div className="flex gap-2">
                              <Badge className={getModeColor(campaign.mode)}>
                                {campaign.mode}
                              </Badge>
                              <Badge className={getVisibilityColor(campaign.visibility)}>
                                {campaign.visibility}
                              </Badge>
                            </div>
                          </div>
                          
                          {/* Campaign Title */}
                          <CardTitle className="text-xl mb-2 line-clamp-2 text-gray-900 group-hover:text-green-700 transition-colors">
                            {campaign.name}
                          </CardTitle>
                          
                          {/* Campaign Description */}
                          <CardDescription className="line-clamp-2 text-gray-600">
                            {campaign.description}
                          </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-4">
                          {/* Campaign Details */}
                          <div className="space-y-3">
                            <div className="flex items-center justify-between text-sm">
                              <div className="flex items-center gap-2 text-gray-600">
                                <Calendar className="w-4 h-4 text-green-600" />
                                <span>{format(new Date(campaign.startDate), "MMM d, yyyy")}</span>
                              </div>
                              <div className="flex items-center gap-2 text-gray-600">
                                <Users className="w-4 h-4 text-green-600" />
                                <span>{campaign.registrations?.length || 0} volunteers</span>
                              </div>
                            </div>
                            
                            {campaign.location && (
                              <div className="flex items-center gap-2 text-sm text-gray-600">
                                <MapPin className="w-4 h-4 text-green-600" />
                                <span className="line-clamp-1">{campaign.location}</span>
                              </div>
                            )}

                            {/* ESG Pillars */}
                            {campaign.esgPillars && campaign.esgPillars.length > 0 && (
                              <div className="flex flex-wrap gap-1 pt-2">
                                {campaign.esgPillars.map((pillar, index) => (
                                  <Badge key={index} variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                                    {pillar}
                                  </Badge>
                                ))}
                              </div>
                            )}
                          </div>

                          {/* Action Buttons */}
                          <div className="flex gap-2 pt-4 border-t border-green-200/50">
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="flex-1 border-green-200 text-green-700 hover:bg-green-50 hover:border-green-300 transition-all duration-300 group"
                              onClick={() => handleViewDetails(campaign._id)}
                              disabled={loading}
                            >
                              <Eye className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                              View
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="flex-1 border-blue-200 text-blue-700 hover:bg-blue-50 hover:border-blue-300 transition-all duration-300 group"
                              onClick={() => handleEditCampaign(campaign._id)}
                              disabled={loading}
                            >
                              <Edit className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                              Edit
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="border-red-200 text-red-700 hover:bg-red-50 hover:border-red-300 transition-all duration-300 group"
                              onClick={() => handleDeleteCampaign(campaign._id)}
                              disabled={loading}
                            >
                              <Trash2 className="w-4 h-4 group-hover:scale-110 transition-transform" />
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
          {!loading && filteredCampaigns.length === 0 && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="text-center py-20"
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
                className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-green-100 to-emerald-100 rounded-3xl flex items-center justify-center shadow-lg"
              >
                <Target className="w-16 h-16 text-green-600" />
              </motion.div>
              
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                {searchTerm || statusFilter !== "all" || modeFilter !== "all" || visibilityFilter !== "all" 
                  ? "No campaigns found"
                  : "No campaigns yet"}
              </h3>
              
              <p className="text-gray-600 mb-8 max-w-md mx-auto text-lg">
                {searchTerm || statusFilter !== "all" || modeFilter !== "all" || visibilityFilter !== "all" 
                  ? "Try adjusting your search terms or filters to find what you're looking for."
                  : "Start making an impact by creating your first campaign."}
              </p>
              
              <Button 
                onClick={() => navigate("/dashboard/ngo/create-campaign")} 
                className="bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 px-8 py-6 text-base font-semibold"
                disabled={loading}
              >
                <Plus className="w-5 h-5 mr-2" />
                Create Your First Campaign
              </Button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ManageCampaigns;
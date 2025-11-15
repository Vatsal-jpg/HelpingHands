import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, ArrowLeft, Upload, MapPin, Users, Target, Image as ImageIcon, Heart, TrendingUp, Plus, Building2, Globe } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import DashboardSidebar from "@/components/DashboardSidebar";
import { useCloudinaryUpload } from "@/hooks/useCloudinaryUpload"; 

const CreateNGOCampaign = () => {
  const navigate = useNavigate();
  const { uploadImage } = useCloudinaryUpload();

  
  // Sidebar links for NGO
  const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/ngo", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "Create Campaign", path: "/dashboard/ngo/create-campaign", icon: <Plus className="w-5 h-5" /> },
    { name: "Manage Campaigns", path: "/dashboard/ngo/campaigns", icon: <Heart className="w-5 h-5" /> },
    { name: "Volunteer Management", path: "/dashboard/ngo/volunteers", icon: <Users className="w-5 h-5" /> },
    { name: "Organization Profile", path: "/dashboard/ngo/profile", icon: <Building2 className="w-5 h-5" /> },
  ];

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    organizerName: "",
    startDate: undefined as Date | undefined,
    endDate: undefined as Date | undefined,
    mode: "",
    location: "",
    city: "",
    country: "",
    visibility: "Public",
    capacity: 0,
    esgPillars: [] as string[],
    sdgGoals: [] as number[],
    beneficiaries: "",
    expectedImpact: "",
    images: [] as string[],
    fundingGoal: 0,
    volunteerRequirements: "",
  });

  const esgPillars = ["Environment", "Social", "Governance"];
  const sdgGoals = [
    { value: 1, label: "No Poverty" },
    { value: 2, label: "Zero Hunger" },
    { value: 3, label: "Good Health and Well-being" },
    { value: 4, label: "Quality Education" },
    { value: 5, label: "Gender Equality" },
    { value: 6, label: "Clean Water and Sanitation" },
    { value: 7, label: "Affordable and Clean Energy" },
    { value: 8, label: "Decent Work and Economic Growth" },
    { value: 9, label: "Industry, Innovation and Infrastructure" },
    { value: 10, label: "Reduced Inequality" },
    { value: 11, label: "Sustainable Cities and Communities" },
    { value: 12, label: "Responsible Consumption and Production" },
    { value: 13, label: "Climate Action" },
    { value: 14, label: "Life Below Water" },
    { value: 15, label: "Life on Land" },
    { value: 16, label: "Peace, Justice and Strong Institutions" },
    { value: 17, label: "Partnerships for the Goals" },
  ];

  const beneficiariesOptions = [
    "Local Community",
    "Students",
    "Public",
    "NGO Partners",
    "Underprivileged Groups",
  ];

  const volunteerSkillOptions = [
    "Teaching",
    "Medical",
    "Construction",
    "Administrative",
    "Technical",
    "Creative",
    "Logistics",
    "Fundraising",
  ];

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleArrayToggle = (field: 'esgPillars' | 'sdgGoals', value: string | number) => {
    setFormData(prev => {
      const currentArray = prev[field];
      const newArray = currentArray.includes(value as never)
        ? currentArray.filter(item => item !== value)
        : [...currentArray, value];
      
      return {
        ...prev,
        [field]: newArray
      };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    const token = localStorage.getItem("token"); // wherever you store JWT after login

const response = await fetch("http://localhost:5001/api/events/create", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${token}`, // important
  },
  body: JSON.stringify({
    ...formData,
    organizer: "YOUR_NGO_ID_HERE",
    organizerModel: "NGO",
  }),
});


    if (!response.ok) {
      const errorData = await response.json();
      console.error("Error creating campaign:", errorData);
      return;
    }

    const data = await response.json();
    console.log("Campaign created:", data);
    navigate("/dashboard/ngo"); // navigate back to NGO dashboard
  } catch (error) {
    console.error("Network error:", error);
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
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  const cardHoverVariants = {
    initial: { scale: 1, y: 0 },
    hover: { 
      scale: 1.02, 
      y: -5,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  const floatAnimation = {
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-blue-50/30 via-white to-green-50/20">
      <DashboardSidebar links={sidebarLinks} role="NGO Partner" />
      
      <div className="flex-100 p-6 lg:p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header with Floating Animation */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex items-center gap-4 mb-8"
          >
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="ghost"
                onClick={() => navigate("/dashboard/ngo")}
                className="p-2 hover:bg-accent/10 transition-all duration-300 rounded-xl"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </motion.div>
            <div className="space-y-2">
              <motion.h1 
                className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-600 via-green-600 to-purple-600 bg-clip-text text-transparent"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                Create Campaign
              </motion.h1>
              <motion.p 
                className="text-muted-foreground text-lg"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                Launch a new social impact campaign and make a difference
              </motion.p>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {/* Campaign Details */}
            <motion.div variants={itemVariants} whileHover="hover" initial="initial">
              <motion.div variants={cardHoverVariants}>
                <Card className="border-blue-200/50 bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-lg transition-all duration-500 overflow-hidden relative">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-green-500" />
                  <CardHeader className="pb-4">
                    <motion.div 
                      className="flex items-center gap-3"
                      variants={floatAnimation}
                      animate="animate"
                    >
                      <div className="p-2 rounded-xl bg-blue-100 text-blue-600">
                        <Target className="w-6 h-6" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl bg-gradient-to-r from-blue-900 to-green-800 bg-clip-text text-transparent">
                          Campaign Details
                        </CardTitle>
                        <CardDescription>
                          Basic information about your social impact campaign
                        </CardDescription>
                      </div>
                    </motion.div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">
                          Campaign Name *
                        </label>
                        <Input
                          value={formData.name}
                          onChange={(e) => handleInputChange("name", e.target.value)}
                          placeholder="Enter campaign name"
                          className="bg-white/50 border-gray-200 focus:border-blue-300 transition-colors"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">
                          NGO name*
                        </label>
                        <Input
                          value={formData.organizerName}
                          onChange={(e) => handleInputChange("organizerName", e.target.value)}
                          placeholder="Your NGO Name"
                          className="bg-white/50 border-gray-200 focus:border-blue-300 transition-colors"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">
                          Visibility *
                        </label>
                        <Select
                          value={formData.visibility}
                          onValueChange={(value) => handleInputChange("visibility", value)}
                        >
                          <SelectTrigger className="bg-white/50 border-gray-200">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Private">Private</SelectItem>
                            <SelectItem value="Public">Public</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">
                        Description *
                      </label>
                      <Textarea
                        value={formData.description}
                        onChange={(e) => handleInputChange("description", e.target.value)}
                        placeholder="Describe your campaign's mission, goals, and how it creates social impact..."
                        className="min-h-[120px] bg-white/50 border-gray-200 focus:border-blue-300 transition-colors"
                        required
                      />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>

            {/* Timing & Location */}
            <motion.div variants={itemVariants} whileHover="hover" initial="initial">
              <motion.div variants={cardHoverVariants}>
                <Card className="border-green-200/50 bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-lg transition-all duration-500 overflow-hidden relative">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-blue-500" />
                  <CardHeader className="pb-4">
                    <motion.div 
                      className="flex items-center gap-3"
                      variants={floatAnimation}
                      animate="animate"
                    >
                      <div className="p-2 rounded-xl bg-green-100 text-green-600">
                        <CalendarIcon className="w-6 h-6" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl bg-gradient-to-r from-green-900 to-blue-800 bg-clip-text text-transparent">
                          Timing & Location
                        </CardTitle>
                        <CardDescription>
                          When and where will this campaign take place?
                        </CardDescription>
                      </div>
                    </motion.div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">
                          Start Date *
                        </label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              className={cn(
                                "w-full justify-start text-left font-normal bg-white/50 border-gray-200 hover:border-blue-300 transition-colors",
                                !formData.startDate && "text-gray-500"
                              )}
                            >
                              <CalendarIcon className="w-4 h-4 mr-2" />
                              {formData.startDate ? (
                                format(formData.startDate, "PPP")
                              ) : (
                                <span>Pick a start date</span>
                              )}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0">
                            <Calendar
                              mode="single"
                              selected={formData.startDate}
                              onSelect={(date) => handleInputChange("startDate", date)}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">
                          End Date *
                        </label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              className={cn(
                                "w-full justify-start text-left font-normal bg-white/50 border-gray-200 hover:border-blue-300 transition-colors",
                                !formData.endDate && "text-gray-500"
                              )}
                            >
                              <CalendarIcon className="w-4 h-4 mr-2" />
                              {formData.endDate ? (
                                format(formData.endDate, "PPP")
                              ) : (
                                <span>Pick an end date</span>
                              )}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0">
                            <Calendar
                              mode="single"
                              selected={formData.endDate}
                              onSelect={(date) => handleInputChange("endDate", date)}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">
                          Mode *
                        </label>
                        <Select
                          value={formData.mode}
                          onValueChange={(value) => handleInputChange("mode", value)}
                        >
                          <SelectTrigger className="bg-white/50 border-gray-200">
                            <SelectValue placeholder="Select campaign mode" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Physical">Physical</SelectItem>
                            <SelectItem value="Virtual">Virtual</SelectItem>
                            <SelectItem value="Hybrid">Hybrid</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">
                          Capacity
                        </label>
                        <Input
                          type="number"
                          value={formData.capacity}
                          onChange={(e) => handleInputChange("capacity", parseInt(e.target.value) || 0)}
                          placeholder="Maximum participants"
                          className="bg-white/50 border-gray-200 focus:border-blue-300 transition-colors"
                        />
                      </div>
                    </div>

                    {formData.mode !== "Virtual" && (
                      <motion.div 
                        className="grid md:grid-cols-3 gap-6"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        transition={{ duration: 0.5 }}
                      >
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-gray-700">
                            Location
                          </label>
                          <Input
                            value={formData.location}
                            onChange={(e) => handleInputChange("location", e.target.value)}
                            placeholder="Venue or address"
                            className="bg-white/50 border-gray-200 focus:border-blue-300 transition-colors"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-gray-700">
                            City
                          </label>
                          <Input
                            value={formData.city}
                            onChange={(e) => handleInputChange("city", e.target.value)}
                            placeholder="City"
                            className="bg-white/50 border-gray-200 focus:border-blue-300 transition-colors"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-gray-700">
                            Country
                          </label>
                          <Input
                            value={formData.country}
                            onChange={(e) => handleInputChange("country", e.target.value)}
                            placeholder="Country"
                            className="bg-white/50 border-gray-200 focus:border-blue-300 transition-colors"
                          />
                        </div>
                      </motion.div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>

            {/* Impact & Classification */}
            <motion.div variants={itemVariants} whileHover="hover" initial="initial">
              <motion.div variants={cardHoverVariants}>
                <Card className="border-purple-200/50 bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-lg transition-all duration-500 overflow-hidden relative">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-pink-500" />
                  <CardHeader className="pb-4">
                    <motion.div 
                      className="flex items-center gap-3"
                      variants={floatAnimation}
                      animate="animate"
                    >
                      <div className="p-2 rounded-xl bg-purple-100 text-purple-600">
                        <Users className="w-6 h-6" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl bg-gradient-to-r from-purple-900 to-pink-800 bg-clip-text text-transparent">
                          Impact & Classification
                        </CardTitle>
                        <CardDescription>
                          Categorize your campaign according to impact standards
                        </CardDescription>
                      </div>
                    </motion.div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <label className="text-sm font-medium text-gray-700">
                        ESG Pillars *
                      </label>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {esgPillars.map((pillar) => (
                          <motion.div key={pillar} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Button
                              type="button"
                              variant={formData.esgPillars.includes(pillar) ? "default" : "outline"}
                              className={cn(
                                "w-full justify-start transition-all duration-300",
                                formData.esgPillars.includes(pillar) 
                                  ? "bg-gradient-to-r from-blue-500 to-purple-600 border-transparent text-white shadow-lg" 
                                  : "border-gray-200 hover:border-blue-300"
                              )}
                              onClick={() => handleArrayToggle('esgPillars', pillar)}
                            >
                              {pillar}
                            </Button>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <label className="text-sm font-medium text-gray-700">
                        UN Sustainable Development Goals
                      </label>
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 max-h-60 overflow-y-auto p-2">
                        {sdgGoals.map((goal) => (
                          <motion.div key={goal.value} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Button
                              type="button"
                              variant={formData.sdgGoals.includes(goal.value) ? "default" : "outline"}
                              className={cn(
                                "h-auto py-3 px-4 text-xs justify-start transition-all duration-300",
                                formData.sdgGoals.includes(goal.value) 
                                  ? "bg-gradient-to-r from-green-500 to-blue-600 border-transparent text-white shadow-lg" 
                                  : "border-gray-200 hover:border-green-300"
                              )}
                              onClick={() => handleArrayToggle('sdgGoals', goal.value)}
                            >
                              <span className="font-mono mr-2 text-xs">{goal.value}.</span>
                              {goal.label}
                            </Button>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">
                          Primary Beneficiaries
                        </label>
                        <Select
                          value={formData.beneficiaries}
                          onValueChange={(value) => handleInputChange("beneficiaries", value)}
                        >
                          <SelectTrigger className="bg-white/50 border-gray-200">
                            <SelectValue placeholder="Select beneficiaries" />
                          </SelectTrigger>
                          <SelectContent>
                            {beneficiariesOptions.map((option) => (
                              <SelectItem key={option} value={option}>
                                {option}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">
                          Funding Goal ($)
                        </label>
                        <Input
                          type="number"
                          value={formData.fundingGoal}
                          onChange={(e) => handleInputChange("fundingGoal", parseInt(e.target.value) || 0)}
                          placeholder="Campaign funding target"
                          className="bg-white/50 border-gray-200 focus:border-blue-300 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">
                        Expected Impact
                      </label>
                      <Textarea
                        value={formData.expectedImpact}
                        onChange={(e) => handleInputChange("expectedImpact", e.target.value)}
                        placeholder="Describe the expected social and environmental impact, metrics for success..."
                        className="min-h-[100px] bg-white/50 border-gray-200 focus:border-blue-300 transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">
                        Volunteer Requirements
                      </label>
                      <Textarea
                        value={formData.volunteerRequirements}
                        onChange={(e) => handleInputChange("volunteerRequirements", e.target.value)}
                        placeholder="Describe skills needed, time commitment, training requirements..."
                        className="min-h-[80px] bg-white/50 border-gray-200 focus:border-blue-300 transition-colors"
                      />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>

            {/* Media & Finalization */}
            <motion.div variants={itemVariants} whileHover="hover" initial="initial">
              <motion.div variants={cardHoverVariants}>
                <Card className="border-pink-200/50 bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-lg transition-all duration-500 overflow-hidden relative">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-pink-500 to-orange-500" />
                  <CardHeader className="pb-4">
                    <motion.div 
                      className="flex items-center gap-3"
                      variants={floatAnimation}
                      animate="animate"
                    >
                      <div className="p-2 rounded-xl bg-pink-100 text-pink-600">
                        <ImageIcon className="w-6 h-6" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl bg-gradient-to-r from-pink-900 to-orange-800 bg-clip-text text-transparent">
                          Media & Finalization
                        </CardTitle>
                        <CardDescription>
                          Add visual content and launch your campaign
                        </CardDescription>
                      </div>
                    </motion.div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
  <label className="text-sm font-medium text-gray-700">
    Campaign Images
  </label>

  <motion.div
    className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-400 transition-all duration-300 bg-white/50"
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
  >
    <motion.div
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
    </motion.div>

    <p className="text-gray-600 mb-2">
      Upload images that showcase your campaign
    </p>

    {/* ✅ Hidden input, but manually triggered via ref */}
    <input
      ref={(ref) => (window.fileInputRef = ref)} // attach to global for clarity
      type="file"
      accept="image/*"
      multiple
      onChange={async (e) => {
        const files = e.target.files;
        if (!files) return;

        const uploadedUrls: string[] = [];
        for (const file of files) {
          const url = await uploadImage(file);
          if (url) uploadedUrls.push(url);
        }

        setFormData((prev) => ({
          ...prev,
          images: [...prev.images, ...uploadedUrls],
        }));
      }}
      className="hidden"
    />

    {/* ✅ This now reliably opens file dialog */}
    <Button
      variant="outline"
      type="button"
      className="border-gray-300 hover:border-blue-400"
      onClick={() => window.fileInputRef?.click()}
    >
      Select Files
    </Button>

    {formData.images.length > 0 && (
      <div className="mt-4 flex flex-wrap gap-3 justify-center">
        {formData.images.map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt={`Campaign ${idx + 1}`}
            className="w-24 h-24 object-cover rounded-lg shadow-md"
          />
        ))}
      </div>
    )}
  </motion.div>
</div>


                    <motion.div 
                      className="flex gap-4 pt-4"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => navigate("/dashboard/ngo")}
                          className="w-full border-gray-300 hover:border-gray-400 transition-all duration-300"
                        >
                          Cancel
                        </Button>
                      </motion.div>
                      <motion.div 
                        whileHover={{ scale: 1.05 }} 
                        whileTap={{ scale: 0.95 }}
                        className="flex-1"
                        animate={{
                          boxShadow: [
                            "0 0 0 0 rgba(59, 130, 246, 0.7)",
                            "0 0 0 10px rgba(59, 130, 246, 0)",
                            "0 0 0 0 rgba(59, 130, 246, 0)"
                          ]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          repeatDelay: 1
                        }}
                      >
                        <Button
                          type="submit"
                          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-xl hover:shadow-2xl transition-all duration-300"
                        >
                          Launch Campaign
                        </Button>
                      </motion.div>
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </motion.form>
        </div>
      </div>
    </div>
  );
};

export default CreateNGOCampaign;
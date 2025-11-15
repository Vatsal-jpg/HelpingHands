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
import { CalendarIcon, ArrowLeft, Upload, MapPin, Users, User, Target, Image as ImageIcon, Building2, DollarSign, TrendingUp, Plus } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import DashboardSidebar from "@/components/DashboardSidebar"; // Add this import
import { useCloudinaryUpload } from "@/hooks/useCloudinaryUpload";

const CreateESGProgram = () => {
  const navigate = useNavigate();
  const { uploadImage, uploading } = useCloudinaryUpload();

  
  // Add sidebar links for the DashboardSidebar
  const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/company", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "Create ESG Program", path: "/dashboard/company/create-program", icon: <Plus className="w-5 h-5" /> },
    { name: "Manage Programs", path: "/dashboard/company/programs", icon: <Building2 className="w-5 h-5" /> },
    { name: "Employee Participation", path: "/dashboard/company/employees", icon: <Users className="w-5 h-5" /> },
      { name: "Profile", path: "/dashboard/company/profile", icon: <User className="w-5 h-5" /> },

  ];

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
  const files = e.target.files;
  if (!files || files.length === 0) return;

  const uploadedUrls: string[] = [];

  for (const file of Array.from(files)) {
    const url = await uploadImage(file);
    if (url) uploadedUrls.push(url);
  }

  setFormData(prev => ({
    ...prev,
    images: [...prev.images, ...uploadedUrls],
  }));
};


  const [formData, setFormData] = useState({
    name: "",
    organizerName: "",
    description: "",
    startDate: undefined as Date | undefined,
    endDate: undefined as Date | undefined,
    mode: "",
    location: "",
    city: "",
    country: "",
    visibility: "Company",
    capacity: 0,
    esgPillars: [] as string[],
    sdgGoals: [] as number[],
    beneficiaries: "",
    expectedImpact: "",
    images: [] as string[],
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
    "Employees",
    "Local Community",
    "Students",
    "Public",
    "NGO Partners",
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
    const token = localStorage.getItem("token"); // assuming you store JWT here
    const organizerId = localStorage.getItem("userId"); // your logged-in company/NGO id
    const organizerModel = "Company"; // or "NGO" depending on logged in user

    const payload = {
      ...formData,
      organizer: organizerId,
      organizerModel,
      organizerName: formData.organizerName
    };

    const res = await fetch("http://localhost:5001/api/events/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (res.ok) {
      alert("Event created successfully!");
      navigate("/dashboard/company");
    } else {
      alert(`Failed to create event: ${data.message}`);
    }
  } catch (err) {
    console.error("Error creating event:", err);
    alert("An unexpected error occurred while creating the event.");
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

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-background to-muted/30">
      {/* Add DashboardSidebar with proper props */}
      <DashboardSidebar links={sidebarLinks} role="Company CSR" />
      
      <div className="flex-1000 p-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4 mb-8"
          >
            <Button
              variant="ghost"
              onClick={() => navigate("/dashboard/company")}
              className="p-2 hover:bg-accent/10 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
                Create ESG Program
              </h1>
              <p className="text-muted-foreground mt-2">
                Launch a new corporate social responsibility initiative
              </p>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {/* Basic Information */}
            <motion.div variants={itemVariants}>
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <Target className="w-6 h-6 text-accent" />
                    Program Details
                  </CardTitle>
                  <CardDescription>
                    Basic information about your ESG program
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">
                        Program Name *
                      </label>
                      <Input
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        placeholder="Enter program name"
                        className="bg-background/50 border-border/50"
                        required
                      />
                    </div>
                    <div className="space-y-2">
  <label className="text-sm font-medium text-foreground">
    Company / NGO Name *
  </label>
  <Input
    value={formData.organizerName}
    onChange={(e) => handleInputChange("organizerName", e.target.value)}
    placeholder="Enter organizer name"
    className="bg-background/50 border-border/50"
    required
  />
</div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">
                        Visibility *
                      </label>
                      <Select
                        value={formData.visibility}
                        onValueChange={(value) => handleInputChange("visibility", value)}
                      >
                        <SelectTrigger className="bg-background/50 border-border/50">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Private">Private</SelectItem>
                          <SelectItem value="Company">Company</SelectItem>
                          <SelectItem value="Public">Public</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">
                      Description *
                    </label>
                    <Textarea
                      value={formData.description}
                      onChange={(e) => handleInputChange("description", e.target.value)}
                      placeholder="Describe your ESG program, its goals, and expected outcomes..."
                      className="min-h-[120px] bg-background/50 border-border/50"
                      required
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Date & Location */}
            <motion.div variants={itemVariants}>
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <CalendarIcon className="w-6 h-6 text-accent" />
                    Timing & Location
                  </CardTitle>
                  <CardDescription>
                    When and where will this program take place?
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">
                        Start Date *
                      </label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-left font-normal bg-background/50 border-border/50",
                              !formData.startDate && "text-muted-foreground"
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
                      <label className="text-sm font-medium text-foreground">
                        End Date *
                      </label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-left font-normal bg-background/50 border-border/50",
                              !formData.endDate && "text-muted-foreground"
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
                      <label className="text-sm font-medium text-foreground">
                        Mode *
                      </label>
                      <Select
                        value={formData.mode}
                        onValueChange={(value) => handleInputChange("mode", value)}
                      >
                        <SelectTrigger className="bg-background/50 border-border/50">
                          <SelectValue placeholder="Select program mode" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Physical">Physical</SelectItem>
                          <SelectItem value="Virtual">Virtual</SelectItem>
                          <SelectItem value="Hybrid">Hybrid</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">
                        Capacity
                      </label>
                      <Input
                        type="number"
                        value={formData.capacity}
                        onChange={(e) => handleInputChange("capacity", parseInt(e.target.value) || 0)}
                        placeholder="Maximum participants"
                        className="bg-background/50 border-border/50"
                      />
                    </div>
                  </div>

                  {formData.mode !== "Virtual" && (
                    <div className="grid md:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">
                          Location
                        </label>
                        <Input
                          value={formData.location}
                          onChange={(e) => handleInputChange("location", e.target.value)}
                          placeholder="Venue or address"
                          className="bg-background/50 border-border/50"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">
                          City
                        </label>
                        <Input
                          value={formData.city}
                          onChange={(e) => handleInputChange("city", e.target.value)}
                          placeholder="City"
                          className="bg-background/50 border-border/50"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">
                          Country
                        </label>
                        <Input
                          value={formData.country}
                          onChange={(e) => handleInputChange("country", e.target.value)}
                          placeholder="Country"
                          className="bg-background/50 border-border/50"
                        />
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* ESG Classification */}
            <motion.div variants={itemVariants}>
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <Users className="w-6 h-6 text-accent" />
                    ESG Classification
                  </CardTitle>
                  <CardDescription>
                    Categorize your program according to ESG standards
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <label className="text-sm font-medium text-foreground">
                      ESG Pillars *
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {esgPillars.map((pillar) => (
                        <Button
                          key={pillar}
                          type="button"
                          variant={formData.esgPillars.includes(pillar) ? "default" : "outline"}
                          className={cn(
                            "justify-start transition-all",
                            formData.esgPillars.includes(pillar) && "bg-accent border-accent"
                          )}
                          onClick={() => handleArrayToggle('esgPillars', pillar)}
                        >
                          {pillar}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-sm font-medium text-foreground">
                      UN Sustainable Development Goals
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 max-h-60 overflow-y-auto p-2">
                      {sdgGoals.map((goal) => (
                        <Button
                          key={goal.value}
                          type="button"
                          variant={formData.sdgGoals.includes(goal.value) ? "default" : "outline"}
                          className={cn(
                            "h-auto py-3 px-4 text-xs justify-start transition-all",
                            formData.sdgGoals.includes(goal.value) && "bg-accent border-accent"
                          )}
                          onClick={() => handleArrayToggle('sdgGoals', goal.value)}
                        >
                          <span className="font-mono mr-2 text-xs">{goal.value}.</span>
                          {goal.label}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">
                      Primary Beneficiaries
                    </label>
                    <Select
                      value={formData.beneficiaries}
                      onValueChange={(value) => handleInputChange("beneficiaries", value)}
                    >
                      <SelectTrigger className="bg-background/50 border-border/50">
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
                    <label className="text-sm font-medium text-foreground">
                      Expected Impact
                    </label>
                    <Textarea
                      value={formData.expectedImpact}
                      onChange={(e) => handleInputChange("expectedImpact", e.target.value)}
                      placeholder="Describe the expected social and environmental impact..."
                      className="min-h-[100px] bg-background/50 border-border/50"
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Media & Submission */}
            <motion.div variants={itemVariants}>
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <ImageIcon className="w-6 h-6 text-accent" />
                    Media & Finalization
                  </CardTitle>
                  <CardDescription>
                    Add visual content and launch your program
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">
                      Program Images
                    </label>
                    <div className="border-2 border-dashed border-border/50 rounded-lg p-8 text-center hover:border-accent/50 transition-colors">
  <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
  <p className="text-muted-foreground mb-2">
    Upload images related to your program
  </p>
  <Input
    type="file"
    accept="image/*"
    multiple
    onChange={handleFileChange}
    disabled={uploading}
    className="cursor-pointer bg-background/50 border-border/50"
  />
  {uploading && <p className="text-sm text-muted-foreground mt-2">Uploading...</p>}

  {formData.images.length > 0 && (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
      {formData.images.map((img, idx) => (
        <img key={idx} src={img} alt={`Program image ${idx}`} className="rounded-lg object-cover w-full h-32" />
      ))}
    </div>
  )}
</div>

                  </div>

                  <div className="flex gap-4 pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => navigate("/dashboard/company")}
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      Create ESG Program
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.form>
        </div>
      </div>
    </div>
  );
};

export default CreateESGProgram;
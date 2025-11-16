import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Card, CardContent, CardDescription, CardHeader, CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  CalendarIcon, ArrowLeft, Users, Target, Image as ImageIcon,
  Building2, TrendingUp, Plus, Calendar1Icon,
} from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import DashboardSidebar from "@/components/DashboardSidebar";
import { useCloudinaryUpload } from "@/hooks/useCloudinaryUpload"; // Added import

interface EventFormData {
  name: string;
  description: string;
  organizerName: string;
  startDate?: Date;
  endDate?: Date;
  mode: string;
  location?: string;
  city?: string;
  country?: string;
  visibility: "Private" | "ngo" | "Public";
  capacity?: number;
  esgPillars: string[];
  sdgGoals: number[];
  beneficiaries?: string;
  expectedImpact?: string;
  images: string[];
}

const EditCampaign: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const { uploadImage, uploading, error: uploadError } = useCloudinaryUpload(); // Initialize hook

  const [formData, setFormData] = useState<EventFormData>({
    name: "",
    description: "",
    startDate: undefined,
    endDate: undefined,
    mode: "",
    location: "",
    city: "",
    country: "",
    visibility: "ngo",
    capacity: 0,
    esgPillars: [],
    sdgGoals: [],
    beneficiaries: "",
    expectedImpact: "",
    organizerName: "",
    images: [],
  });

  const esgPillars = ["Environment", "Social", "Governance"];
  const sdgGoals = [
    { value: 1, label: "No Poverty" }, { value: 2, label: "Zero Hunger" }, { value: 3, label: "Good Health and Well-being" },
    { value: 4, label: "Quality Education" }, { value: 5, label: "Gender Equality" }, { value: 6, label: "Clean Water and Sanitation" },
    { value: 7, label: "Affordable and Clean Energy" }, { value: 8, label: "Decent Work and Economic Growth" },
    { value: 9, label: "Industry, Innovation and Infrastructure" }, { value: 10, label: "Reduced Inequality" },
    { value: 11, label: "Sustainable Cities and Communities" }, { value: 12, label: "Responsible Consumption and Production" },
    { value: 13, label: "Climate Action" }, { value: 14, label: "Life Below Water" }, { value: 15, label: "Life on Land" },
    { value: 16, label: "Peace, Justice and Strong Institutions" }, { value: 17, label: "Partnerships for the Goals" },
  ];

  const beneficiariesOptions = ["Employees", "Local Community", "Students", "Public", "NGO Partners"];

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
    if (!id) return;

    const fetchEvent = async () => {
      setLoading(true);
      try {
        const res = await fetch(`http://localhost:5001/api/events/${id}/details`);
        const data = await res.json();
        console.log("Fetched event:", data);

        const event = data.data;
        setFormData({
          name: event.name || "",
          organizerName: event.organizerName || "",
          description: event.description || "",
          startDate: event.startDate ? new Date(event.startDate) : undefined,
          endDate: event.endDate ? new Date(event.endDate) : undefined,
          mode: event.mode || "",
          location: event.location || "",
          city: event.city || "",
          country: event.country || "",
          visibility: event.visibility || "ngo",
          capacity: event.capacity ? Number(event.capacity) : 0,
          esgPillars: Array.isArray(event.esgPillars) ? event.esgPillars : (event.esgPillars?.split(",") || []),
          sdgGoals: Array.isArray(event.sdgGoals) ? event.sdgGoals : (event.sdgGoals?.split(",").map((n: string) => Number(n)) || []),
          beneficiaries: event.beneficiaries || "",
          expectedImpact: event.expectedImpact || "",
          images: Array.isArray(event.images) ? event.images : [],
        });
      } catch (err) {
        console.error(err);
        alert("Failed to fetch event details");
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  const handleInputChange = (field: keyof EventFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleArrayToggle = (field: "esgPillars" | "sdgGoals", value: string | number) => {
    setFormData(prev => {
      const currentArray = prev[field];
      const newArray = currentArray.includes(value as never)
        ? currentArray.filter(item => item !== value)
        : [...currentArray, value as never];
      return { ...prev, [field]: newArray };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("You must be logged in to update this program.");
        return;
      }

      const res = await fetch(`http://localhost:5001/api/events/${id}/update`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
        credentials: "include",
      });

      const data = await res.json();

      if (res.ok) {
        alert("Program updated successfully!");
        navigate("/dashboard/ngo/campaigns");
      } else {
        alert(`Failed to update: ${data.message}`);
      }
    } catch (err) {
      console.error(err);
      alert("An unexpected error occurred");
    }
  };

  if (loading) return <div className="text-center mt-12">Loading...</div>;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };
  const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } } };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-background to-muted/30">
      <DashboardSidebar links={sidebarLinks} role="NGO CSR" />
      <div className="flex-1 p-6">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-4 mb-8">
            <Button variant="ghost" onClick={() => navigate("/dashboard/ngo/campaigns")} className="p-2 hover:bg-accent/10 transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">Edit ESG Program</h1>
              <p className="text-muted-foreground mt-2">Update your corporate social responsibility initiative</p>
            </div>
          </motion.div>

          <motion.form onSubmit={handleSubmit} variants={containerVariants} initial="hidden" animate="visible" className="space-y-8">
            
            {/* Program Details */}
            <motion.div variants={itemVariants}>
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl"><Target className="w-6 h-6 text-accent" /> Program Details</CardTitle>
                  <CardDescription>Basic information about your ESG program</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Program Name *</label>
                      <Input value={formData.name} onChange={(e) => handleInputChange("name", e.target.value)} placeholder="Enter program name" className="bg-background/50 border-border/50" required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Organizer Name *</label>
                      <Input value={formData.organizerName} onChange={(e) => handleInputChange("organizerName", e.target.value)} placeholder="Campaign Organizer name" className="bg-background/50 border-border/50" required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Visibility *</label>
                      <Select value={formData.visibility} onValueChange={(v) => handleInputChange("visibility", v as any)}>
                        <SelectTrigger className="bg-background/50 border-border/50"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Private">Private</SelectItem>
                          <SelectItem value="ngo">NGO</SelectItem>
                          <SelectItem value="Public">Public</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Description *</label>
                    <Textarea value={formData.description} onChange={(e) => handleInputChange("description", e.target.value)} placeholder="Describe your ESG program" className="min-h-[120px] bg-background/50 border-border/50" required />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Timing & Location */}
            <motion.div variants={itemVariants}>
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl"><CalendarIcon className="w-6 h-6 text-accent" /> Timing & Location</CardTitle>
                  <CardDescription>When and where will this program take place?</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Start Date */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Start Date *</label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline" className={cn("w-full justify-start text-left font-normal bg-background/50 border-border/50", !formData.startDate && "text-muted-foreground")}>
                            <CalendarIcon className="w-4 h-4 mr-2" />
                            {formData.startDate ? format(formData.startDate, "PPP") : "Pick a start date"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar mode="single" selected={formData.startDate} onSelect={(date) => handleInputChange("startDate", date)} initialFocus />
                        </PopoverContent>
                      </Popover>
                    </div>
                    {/* End Date */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">End Date *</label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline" className={cn("w-full justify-start text-left font-normal bg-background/50 border-border/50", !formData.endDate && "text-muted-foreground")}>
                            <CalendarIcon className="w-4 h-4 mr-2" />
                            {formData.endDate ? format(formData.endDate, "PPP") : "Pick an end date"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar mode="single" selected={formData.endDate} onSelect={(date) => handleInputChange("endDate", date)} initialFocus />
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Mode *</label>
                      <Select value={formData.mode} onValueChange={(v) => handleInputChange("mode", v)}>
                        <SelectTrigger className="bg-background/50 border-border/50"><SelectValue placeholder="Select program mode" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Physical">Physical</SelectItem>
                          <SelectItem value="Virtual">Virtual</SelectItem>
                          <SelectItem value="Hybrid">Hybrid</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Capacity</label>
                      <Input type="number" value={formData.capacity} onChange={(e) => handleInputChange("capacity", parseInt(e.target.value) || 0)} placeholder="Maximum participants" className="bg-background/50 border-border/50" />
                    </div>
                  </div>

                  {formData.mode !== "Virtual" && (
                    <div className="grid md:grid-cols-3 gap-6">
                      <InputField label="Location" value={formData.location} onChange={(v) => handleInputChange("location", v)} />
                      <InputField label="City" value={formData.city} onChange={(v) => handleInputChange("city", v)} />
                      <InputField label="Country" value={formData.country} onChange={(v) => handleInputChange("country", v)} />
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* ESG Classification */}
            <motion.div variants={itemVariants}>
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl"><Users className="w-6 h-6 text-accent" /> ESG Classification</CardTitle>
                  <CardDescription>Categorize your program according to ESG standards</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <label className="text-sm font-medium text-foreground">ESG Pillars *</label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {esgPillars.map(p => (
                        <Button key={p} type="button" variant={formData.esgPillars.includes(p) ? "default" : "outline"} className={cn("justify-start transition-all", formData.esgPillars.includes(p) && "bg-accent border-accent")} onClick={() => handleArrayToggle("esgPillars", p)}>{p}</Button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-sm font-medium text-foreground">UN Sustainable Development Goals</label>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 max-h-60 overflow-y-auto p-2">
                      {sdgGoals.map(goal => (
                        <Button key={goal.value} type="button" variant={formData.sdgGoals.includes(goal.value) ? "default" : "outline"} className={cn("h-auto py-3 px-4 text-xs justify-start transition-all", formData.sdgGoals.includes(goal.value) && "bg-accent border-accent")} onClick={() => handleArrayToggle("sdgGoals", goal.value)}>
                          <span className="font-mono mr-2 text-xs">{goal.value}.</span>{goal.label}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Primary Beneficiaries</label>
                    <Select value={formData.beneficiaries} onValueChange={(v) => handleInputChange("beneficiaries", v)}>
                      <SelectTrigger className="bg-background/50 border-border/50"><SelectValue placeholder="Select beneficiaries" /></SelectTrigger>
                      <SelectContent>{beneficiariesOptions.map(opt => <SelectItem key={opt} value={opt}>{opt}</SelectItem>)}</SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Expected Impact</label>
                    <Textarea value={formData.expectedImpact} onChange={(e) => handleInputChange("expectedImpact", e.target.value)} placeholder="Describe expected impact..." className="min-h-[100px] bg-background/50 border-border/50" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Media & Submission */}
            <motion.div variants={itemVariants}>
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl"><ImageIcon className="w-6 h-6 text-accent" /> Media & Finalization</CardTitle>
                  <CardDescription>Upload images or media for your ESG program</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Program Images</label>
                    <Input
                      type="file"
                      multiple
                      onChange={async (e) => {
                        const files = Array.from(e.target.files || []);
                        const uploadedUrls = await Promise.all(
                          files.map(async (file) => {
                            const url = await uploadImage(file);
                            return url;
                          })
                        );
                        const validUrls = uploadedUrls.filter((url): url is string => url !== null);
                        if (uploadedUrls.some(url => url === null)) {
                          alert("Some images failed to upload: " + uploadError);
                        }
                        handleInputChange("images", validUrls);
                      }}
                      disabled={uploading}
                    />
                    {uploading && <p className="text-sm text-muted-foreground">Uploading images...</p>}
                    {uploadError && <p className="text-sm text-destructive">{uploadError}</p>}
                    <div className="flex gap-2 flex-wrap mt-2">
                      {formData.images.map((img, idx) => <img key={idx} src={img} alt="Program" className="w-20 h-20 object-cover rounded" />)}
                    </div>
                  </div>

                  <Button type="submit" className="w-full mt-4">Update Program</Button>
                </CardContent>
              </Card>
            </motion.div>

          </motion.form>
        </div>
      </div>
    </div>
  );
};

// Small helper for input fields
const InputField: React.FC<{ label: string; value?: string; onChange: (v: string) => void }> = ({ label, value, onChange }) => (
  <div className="space-y-2">
    <label className="text-sm font-medium text-foreground">{label}</label>
    <Input value={value} onChange={(e) => onChange(e.target.value)} className="bg-background/50 border-border/50" />
  </div>
);

export default EditCampaign;
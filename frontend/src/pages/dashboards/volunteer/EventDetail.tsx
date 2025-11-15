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
  Calendar as CalendarIcon,
  ArrowLeft,
  Users,
  Target,
  Image as ImageIcon,
  Award,
  User,
  TrendingUp,
} from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import DashboardSidebar from "@/components/DashboardSidebar";

interface EventData {
  name: string;
  description: string;
  organizerName: string;
  startDate?: string;
  endDate?: string;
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

const EventDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [event, setEvent] = useState<EventData | null>(null);

   const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/volunteer", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "Browse Events", path: "/dashboard/volunteer/events", icon: <CalendarIcon className="w-5 h-5" /> },
    { name: "My Events", path: "/dashboard/volunteer/my-events", icon: <CalendarIcon className="w-5 h-5" /> },
    { name: "Impact & Badges", path: "/dashboard/volunteer/impact", icon: <Award className="w-5 h-5" /> },
    { name: "Communities", path: "/dashboard/volunteer/communities", icon: <Users className="w-5 h-5" /> },
    { name: "Profile", path: "/dashboard/volunteer/profile", icon: <User className="w-5 h-5" /> },
  ];

  useEffect(() => {
    const fetchEvent = async () => {
      setLoading(true);
      try {
        const res = await fetch(`http://localhost:5001/api/events/${id}/details`);
        const data = await res.json();
        setEvent(data.data);
      } catch (err) {
        console.error(err);
        alert("Failed to fetch event details");
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [id]);

  if (loading) return <div className="text-center mt-12">Loading...</div>;
  if (!event) return <div className="text-center mt-12">Event not found</div>;

  const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-background to-muted/30">
      <DashboardSidebar links={sidebarLinks} role="ngo CSR" />
      <div className="flex-1 p-6">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-4 mb-8">
            <Button variant="ghost" onClick={() => navigate("/dashboard/volunteer/my-events")} className="p-2 hover:bg-accent/10 transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
                My Registered Events
              </h1>
              <p className="text-muted-foreground mt-2">View the complete details of this registered Event</p>
            </div>
          </motion.div>

          <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }} className="space-y-8">
            
            {/* campaign Details */}
            <motion.div variants={itemVariants}>
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <Target className="w-6 h-6 text-accent" /> Event Details
                  </CardTitle>
                  <CardDescription>Basic information about this ESG campaign</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <ReadonlyField label="campaign Name" value={event.name} />
                    <ReadonlyField label="Organizer Name" value={event.organizerName} />
                    <ReadonlyField label="Visibility" value={event.visibility} />
                  </div>
                  <ReadonlyTextArea label="Description" value={event.description} />
                </CardContent>
              </Card>
            </motion.div>

            {/* Timing & Location */}
            <motion.div variants={itemVariants}>
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <CalendarIcon className="w-6 h-6 text-accent" /> Timing & Location
                  </CardTitle>
                  <CardDescription>When and where this campaign takes place</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <ReadonlyField label="Start Date" value={event.startDate ? format(new Date(event.startDate), "PPP") : "-"} />
                    <ReadonlyField label="End Date" value={event.endDate ? format(new Date(event.endDate), "PPP") : "-"} />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <ReadonlyField label="Mode" value={event.mode} />
                    <ReadonlyField label="Capacity" value={String(event.capacity || 0)} />
                  </div>

                  {event.mode !== "Virtual" && (
                    <div className="grid md:grid-cols-3 gap-6">
                      <ReadonlyField label="Location" value={event.location || "-"} />
                      <ReadonlyField label="City" value={event.city || "-"} />
                      <ReadonlyField label="Country" value={event.country || "-"} />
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
                    <Users className="w-6 h-6 text-accent" /> ESG Classification
                  </CardTitle>
                  <CardDescription>How this campaign aligns with ESG & SDG standards</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <ReadonlyList label="ESG Pillars" items={event.esgPillars} />
                  <ReadonlyList label="UN Sustainable Development Goals" items={event.sdgGoals.map(String)} />
                  <ReadonlyField label="Beneficiaries" value={event.beneficiaries || "-"} />
                  <ReadonlyTextArea label="Expected Impact" value={event.expectedImpact || "-"} />
                </CardContent>
              </Card>
            </motion.div>

            {/* Media */}
            <motion.div variants={itemVariants}>
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <ImageIcon className="w-6 h-6 text-accent" /> campaign Media
                  </CardTitle>
                  <CardDescription>Visuals and media attached to the campaign</CardDescription>
                </CardHeader>
                <CardContent>
                  {event.images?.length > 0 ? (
                    <div className="flex gap-2 flex-wrap mt-2">
                      {event.images.map((img, idx) => (
                        <img key={idx} src={img} alt="campaign" className="w-24 h-24 object-cover rounded" />
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">No images uploaded</p>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            <div className="flex justify-center mt-8">
              <Button onClick={() => navigate("/dashboard/volunteer/my-events")}>Back to My Events</Button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

// Reusable read-only components
const ReadonlyField: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="space-y-2">
    <label className="text-sm font-medium text-foreground">{label}</label>
    <Input value={value} readOnly className="bg-background/30 border-border/30 cursor-not-allowed" />
  </div>
);

const ReadonlyTextArea: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="space-y-2">
    <label className="text-sm font-medium text-foreground">{label}</label>
    <Textarea value={value} readOnly className="bg-background/30 border-border/30 cursor-not-allowed min-h-[100px]" />
  </div>
);

const ReadonlyList: React.FC<{ label: string; items: string[] }> = ({ label, items }) => (
  <div className="space-y-2">
    <label className="text-sm font-medium text-foreground">{label}</label>
    {items.length > 0 ? (
      <div className="flex flex-wrap gap-2">
        {items.map((item, idx) => (
          <span key={idx} className="px-3 py-1 text-sm bg-accent/10 rounded-md border border-border/50">{item}</span>
        ))}
      </div>
    ) : (
      <p className="text-muted-foreground">No data available</p>
    )}
  </div>
);

export default EventDetail;

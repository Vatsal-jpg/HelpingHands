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
  Download,
  QrCode,
} from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import DashboardSidebar from "@/components/DashboardSidebar";
import jsPDF from "jspdf";
import QRCode from "qrcode";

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
  const [generatingPdf, setGeneratingPdf] = useState(false);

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

  const generatePDF = async () => {
    if (!event) return;
    
    setGeneratingPdf(true);
    try {
      const pdf = new jsPDF();
      const pageWidth = pdf.internal.pageSize.getWidth();
      const margin = 20;
      let yPosition = margin;

      // Color scheme
      const primaryColor = [41, 128, 185]; // Blue
      const secondaryColor = [46, 204, 113]; // Green
      const accentColor = [52, 152, 219]; // Light Blue
      const darkColor = [44, 62, 80]; // Dark Blue
      const lightColor = [236, 240, 241]; // Light Gray

      // Helper function to draw colored sections
      const drawSectionHeader = (title: string, y: number) => {
        pdf.setFillColor(...primaryColor);
        pdf.roundedRect(margin, y, pageWidth - margin * 2, 12, 3, 3, 'F');
        pdf.setTextColor(255, 255, 255);
        pdf.setFontSize(12);
        pdf.setFont("helvetica", "bold");
        pdf.text(title, margin + 8, y + 8);
        return y + 15;
      };

      // Add header with gradient effect
      pdf.setFillColor(...primaryColor);
      pdf.rect(0, 0, pageWidth, 60, 'F');
      
      // Add decorative elements to header
      pdf.setFillColor(...secondaryColor);
      pdf.rect(0, 50, pageWidth, 10, 'F');
      
      // Title in header
      pdf.setTextColor(255, 255, 255);
      pdf.setFontSize(24);
      pdf.setFont("helvetica", "bold");
      pdf.text("EVENT DETAILS", pageWidth / 2, 35, { align: "center" });
      
      pdf.setFontSize(10);
      pdf.setTextColor(255, 255, 255, 0.8);
      pdf.text("Official Event Documentation", pageWidth / 2, 45, { align: "center" });

      yPosition = 75;

      // Event Details Section
      yPosition = drawSectionHeader("BASIC INFORMATION", yPosition);
      
      pdf.setFontSize(10);
      
      const addField = (label: string, value: string, y: number) => {
        // Label with background
        pdf.setFillColor(...accentColor);
        pdf.roundedRect(margin, y, 35, 6, 2, 2, 'F');
        pdf.setTextColor(255, 255, 255);
        pdf.setFont("helvetica", "bold");
        pdf.text(label, margin + 3, y + 4);
        
        // Value
        pdf.setTextColor(...darkColor);
        pdf.setFont("helvetica", "normal");
        const lines = pdf.splitTextToSize(value || "-", pageWidth - margin * 2 - 45);
        pdf.text(lines, margin + 40, y + 4);
        return y + Math.max(lines.length * 5 + 8, 12);
      };

      yPosition = addField("Event Name", event.name, yPosition);
      yPosition = addField("Organizer", event.organizerName, yPosition);
      yPosition = addField("Visibility", event.visibility, yPosition);
      
      // Description with styled background
      yPosition += 5;
      pdf.setFillColor(...lightColor);
      pdf.roundedRect(margin, yPosition, pageWidth - margin * 2, 6, 2, 2, 'F');
      pdf.setTextColor(...darkColor);
      pdf.setFont("helvetica", "bold");
      pdf.text("Description", margin + 5, yPosition + 4);
      yPosition += 10;
      
      pdf.setFillColor(248, 249, 250);
      pdf.roundedRect(margin, yPosition, pageWidth - margin * 2, 30, 3, 3, 'F');
      pdf.setTextColor(85, 85, 85);
      pdf.setFont("helvetica", "normal");
      const descLines = pdf.splitTextToSize(event.description, pageWidth - margin * 2 - 10);
      pdf.text(descLines, margin + 5, yPosition + 5);
      yPosition += 35 + descLines.length * 5;

      // Timing & Location Section
      if (yPosition > 220) {
        pdf.addPage();
        yPosition = margin;
      }

      yPosition = drawSectionHeader("TIMING & LOCATION", yPosition + 5);

      yPosition = addField("Start Date", event.startDate ? format(new Date(event.startDate), "PPP") : "-", yPosition);
      yPosition = addField("End Date", event.endDate ? format(new Date(event.endDate), "PPP") : "-", yPosition);
      yPosition = addField("Mode", event.mode, yPosition);
      yPosition = addField("Capacity", String(event.capacity || 0), yPosition);

      if (event.mode !== "Virtual") {
        yPosition = addField("Location", event.location || "-", yPosition);
        yPosition = addField("City", event.city || "-", yPosition);
        yPosition = addField("Country", event.country || "-", yPosition);
      }

      // ESG Classification Section
      if (yPosition > 200) {
        pdf.addPage();
        yPosition = margin;
      }

      yPosition = drawSectionHeader("ESG CLASSIFICATION", yPosition + 10);

      // ESG Pillars with tags
      pdf.setFillColor(...lightColor);
      pdf.roundedRect(margin, yPosition, 25, 6, 2, 2, 'F');
      pdf.setTextColor(...darkColor);
      pdf.setFont("helvetica", "bold");
      pdf.text("ESG", margin + 3, yPosition + 4);
      yPosition += 10;

      if (event.esgPillars.length > 0) {
        let xOffset = margin;
        event.esgPillars.forEach((pillar, index) => {
          const textWidth = pdf.getTextWidth(pillar) + 6;
          if (xOffset + textWidth > pageWidth - margin) {
            xOffset = margin;
            yPosition += 8;
          }
          pdf.setFillColor(...secondaryColor);
          pdf.roundedRect(xOffset, yPosition, textWidth, 6, 3, 3, 'F');
          pdf.setTextColor(255, 255, 255);
          pdf.setFontSize(8);
          pdf.text(pillar, xOffset + 3, yPosition + 4);
          xOffset += textWidth + 3;
        });
        yPosition += 12;
      } else {
        pdf.setTextColor(150);
        pdf.setFont("helvetica", "italic");
        pdf.text("No ESG pillars specified", margin, yPosition);
        yPosition += 8;
      }

      // SDG Goals with numbered badges
      pdf.setFillColor(...lightColor);
      pdf.roundedRect(margin, yPosition, 35, 6, 2, 2, 'F');
      pdf.setTextColor(...darkColor);
      pdf.setFont("helvetica", "bold");
      pdf.text("SDG Goals", margin + 3, yPosition + 4);
      yPosition += 10;

      if (event.sdgGoals.length > 0) {
        let xOffset = margin;
        event.sdgGoals.forEach((goal, index) => {
          const goalText = `SDG ${goal}`;
          const textWidth = pdf.getTextWidth(goalText) + 8;
          if (xOffset + textWidth > pageWidth - margin) {
            xOffset = margin;
            yPosition += 8;
          }
          pdf.setFillColor(...accentColor);
          pdf.roundedRect(xOffset, yPosition, textWidth, 6, 3, 3, 'F');
          pdf.setTextColor(255, 255, 255);
          pdf.setFontSize(8);
          pdf.text(goalText, xOffset + 4, yPosition + 4);
          xOffset += textWidth + 3;
        });
        yPosition += 12;
      } else {
        pdf.setTextColor(150);
        pdf.setFont("helvetica", "italic");
        pdf.text("No SDG goals specified", margin, yPosition);
        yPosition += 8;
      }

      yPosition = addField("Beneficiaries", event.beneficiaries || "-", yPosition);
      
      // Expected Impact
      yPosition += 5;
      pdf.setFillColor(...lightColor);
      pdf.roundedRect(margin, yPosition, 45, 6, 2, 2, 'F');
      pdf.setTextColor(...darkColor);
      pdf.setFont("helvetica", "bold");
      pdf.text("Expected Impact", margin + 5, yPosition + 4);
      yPosition += 10;
      
      pdf.setFillColor(248, 249, 250);
      pdf.roundedRect(margin, yPosition, pageWidth - margin * 2, 25, 3, 3, 'F');
      pdf.setTextColor(85, 85, 85);
      pdf.setFont("helvetica", "normal");
      const impactLines = pdf.splitTextToSize(event.expectedImpact || "No impact description provided", pageWidth - margin * 2 - 10);
      pdf.text(impactLines, margin + 5, yPosition + 5);
      yPosition += 30;

      // Add QR Code at the bottom
      const qrData = JSON.stringify({
        eventId: id,
        eventName: event.name,
        organizer: event.organizerName,
        startDate: event.startDate,
        endDate: event.endDate,
        mode: event.mode,
        timestamp: new Date().toISOString(),
        verification: "ESG Event Platform"
      });

      const qrCodeDataURL = await QRCode.toDataURL(qrData, {
        width: 80,
        margin: 1,
        color: {
          dark: '#2C3E50',
          light: '#FFFFFF'
        }
      });

      // Add space before QR section
      yPosition += 10;

      // QR Code section header
      yPosition = drawSectionHeader("VERIFICATION", yPosition);

      // QR Code container at bottom
      const qrSize = 70;
      const qrX = (pageWidth - qrSize) / 2;
      const qrY = yPosition + 10;

      // QR Code background
      pdf.setFillColor(...lightColor);
      pdf.roundedRect(qrX - 10, qrY - 10, qrSize + 20, qrSize + 40, 10, 10, 'F');
      
      // Add QR Code
      pdf.addImage(qrCodeDataURL, 'PNG', qrX, qrY, qrSize, qrSize);
      
      // QR Code text
      pdf.setTextColor(...darkColor);
      pdf.setFontSize(10);
      pdf.setFont("helvetica", "bold");
      pdf.text("SCAN TO VERIFY EVENT", pageWidth / 2, qrY + qrSize + 15, { align: "center" });
      
      pdf.setFontSize(8);
      pdf.setFont("helvetica", "normal");
      pdf.text("Contains event details and verification data", pageWidth / 2, qrY + qrSize + 20, { align: "center" });

      // Footer with gradient
      const footerY = qrY + qrSize + 40;
      pdf.setFillColor(...darkColor);
      pdf.rect(0, footerY, pageWidth, 20, 'F');
      
      pdf.setTextColor(255, 255, 255, 0.8);
      pdf.setFontSize(8);
      pdf.text(`Generated on ${format(new Date(), "PPP 'at' p")}`, margin, footerY + 8);
      pdf.text("ESG Event Platform - Official Document", pageWidth - margin, footerY + 8, { align: "right" });
      
      // Add decorative element in footer
      pdf.setFillColor(...secondaryColor);
      pdf.rect(0, footerY, pageWidth, 3, 'F');

      // Save PDF
      pdf.save(`event-details-${event.name.replace(/\s+/g, '-').toLowerCase()}.pdf`);

    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Failed to generate PDF");
    } finally {
      setGeneratingPdf(false);
    }
  };

  if (loading) return <div className="text-center mt-12">Loading...</div>;
  if (!event) return <div className="text-center mt-12">Event not found</div>;

  const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-background to-muted/30">
      <DashboardSidebar links={sidebarLinks} role="volunteer" />
      <div className="flex-1 p-6">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={() => navigate("/dashboard/volunteer/my-events")} className="p-2 hover:bg-accent/10 transition-colors">
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
                  My Registered Events
                </h1>
                <p className="text-muted-foreground mt-2">View the complete details of this registered Event</p>
              </div>
            </div>
            <Button 
              onClick={generatePDF} 
              disabled={generatingPdf}
              className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {generatingPdf ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Generating PDF...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  Download PDF
                </>
              )}
            </Button>
          </motion.div>

          <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }} className="space-y-8">
            
            {/* Event Details */}
            <motion.div variants={itemVariants}>
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-green-50 border-b">
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <Target className="w-6 h-6 text-blue-600" /> Event Details
                  </CardTitle>
                  <CardDescription>Basic information about this ESG campaign</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <ReadonlyField label="Event Name" value={event.name} />
                    <ReadonlyField label="Organizer Name" value={event.organizerName} />
                    <ReadonlyField label="Visibility" value={event.visibility} />
                  </div>
                  <ReadonlyTextArea label="Description" value={event.description} />
                </CardContent>
              </Card>
            </motion.div>

            {/* Timing & Location */}
            <motion.div variants={itemVariants}>
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-green-50 border-b">
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <CalendarIcon className="w-6 h-6 text-blue-600" /> Timing & Location
                  </CardTitle>
                  <CardDescription>When and where this campaign takes place</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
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
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-green-50 border-b">
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <Users className="w-6 h-6 text-blue-600" /> ESG Classification
                  </CardTitle>
                  <CardDescription>How this campaign aligns with ESG & SDG standards</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                  <ReadonlyList label="ESG Pillars" items={event.esgPillars} />
                  <ReadonlyList label="UN Sustainable Development Goals" items={event.sdgGoals.map(String)} />
                  <ReadonlyField label="Beneficiaries" value={event.beneficiaries || "-"} />
                  <ReadonlyTextArea label="Expected Impact" value={event.expectedImpact || "-"} />
                </CardContent>
              </Card>
            </motion.div>

            {/* Media */}
            <motion.div variants={itemVariants}>
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-green-50 border-b">
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <ImageIcon className="w-6 h-6 text-blue-600" /> Event Media
                  </CardTitle>
                  <CardDescription>Visuals and media attached to the campaign</CardDescription>
                </CardHeader>
                <CardContent>
                  {event.images?.length > 0 ? (
                    <div className="flex gap-2 flex-wrap mt-2">
                      {event.images.map((img, idx) => (
                        <img key={idx} src={img} alt="event" className="w-24 h-24 object-cover rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300" />
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">No images uploaded</p>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            <div className="flex justify-center gap-4 mt-8">
              <Button 
                onClick={() => navigate("/dashboard/volunteer/my-events")}
                variant="outline"
                className="border-2 hover:bg-accent/10 transition-colors"
              >
                Back to My Events
              </Button>
              <Button 
                onClick={generatePDF} 
                disabled={generatingPdf}
                className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Download className="w-4 h-4" />
                {generatingPdf ? "Generating PDF..." : "Download Event Details"}
              </Button>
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
    <Input value={value} readOnly className="bg-background/30 border-border/30 cursor-not-allowed hover:bg-background/40 transition-colors" />
  </div>
);

const ReadonlyTextArea: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="space-y-2">
    <label className="text-sm font-medium text-foreground">{label}</label>
    <Textarea value={value} readOnly className="bg-background/30 border-border/30 cursor-not-allowed min-h-[100px] hover:bg-background/40 transition-colors" />
  </div>
);

const ReadonlyList: React.FC<{ label: string; items: string[] }> = ({ label, items }) => (
  <div className="space-y-2">
    <label className="text-sm font-medium text-foreground">{label}</label>
    {items.length > 0 ? (
      <div className="flex flex-wrap gap-2">
        {items.map((item, idx) => (
          <span 
            key={idx} 
            className="px-3 py-1 text-sm bg-gradient-to-r from-blue-100 to-green-100 text-blue-800 rounded-full border border-blue-200/50 shadow-sm hover:shadow-md transition-shadow duration-300"
          >
            {item}
          </span>
        ))}
      </div>
    ) : (
      <p className="text-muted-foreground">No data available</p>
    )}
  </div>
);

export default EventDetail;
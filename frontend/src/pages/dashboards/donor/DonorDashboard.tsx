import DashboardSidebar from "@/components/DashboardSidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, TrendingUp, Users, DollarSign, Award, LogOut, User, Download, BaggageClaimIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import jsPDF from "jspdf";

const DonorDashboard = () => {
  const navigate = useNavigate();

  const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/donor", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "Browse Causes", path: "/dashboard/donor/causes", icon: <Heart className="w-5 h-5" /> },
    { name: "Donation History", path: "/dashboard/donor/history", icon: <BaggageClaimIcon className="w-5 h-5" /> },
    { name: "Impact & Leaderboard", path: "/dashboard/donor/impact", icon: <Award className="w-5 h-5" /> },
    { name: "Profile", path: "/dashboard/donor/profile", icon: <User className="w-5 h-5" /> },
  ];

  const stats = [
    { label: "Total Donated", value: "₹2,450", icon: BaggageClaimIcon, color: "text-green-500" },
    { label: "Causes Supported", value: "8", icon: Heart, color: "text-red-500" },
    { label: "Lives Impacted", value: "124", icon: Users, color: "text-blue-500" },
    { label: "This Month", value: "₹350", icon: TrendingUp, color: "text-purple-500" },
  ];

  const recentCauses = [
    { id: 1, title: "Education for All", ngo: "Learn & Grow Foundation", amount: 500, impact: "15 students supported", date: "Nov 1, 2025" },
    { id: 2, title: "Clean Water Project", ngo: "Water for Life", amount: 750, impact: "3 wells built", date: "Oct 28, 2025" },
    { id: 3, title: "Medical Aid Fund", ngo: "Healthcare Heroes", amount: 400, impact: "8 patients treated", date: "Oct 15, 2025" },
  ];

  // Function to generate and download PDF receipt
  const downloadPDFReceipt = (donation) => {
    // Create new PDF document
    const pdf = new jsPDF();
    
    // Set PDF properties
    pdf.setProperties({
      title: `Helping Hand Receipt - ${donation.title}`,
      subject: 'Donation Receipt',
      author: 'Helping Hand Foundation',
      keywords: 'donation, receipt, charity',
      creator: 'Helping Hand Foundation'
    });

    // Add header with logo and organization name
    pdf.setFillColor(59, 130, 246); // Blue color
    pdf.rect(0, 0, 210, 30, 'F');
    
    // Header text
    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(20);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Helping Hand Foundation', 105, 18, { align: 'center' });
    
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    pdf.text('Making a Difference, One Donation at a Time', 105, 25, { align: 'center' });

    // Reset text color
    pdf.setTextColor(0, 0, 0);

    // Add receipt title
    pdf.setFontSize(16);
    pdf.setFont('helvetica', 'bold');
    pdf.text('DONATION RECEIPT', 105, 45, { align: 'center' });

    // Thank you message
    pdf.setFontSize(12);
    pdf.setFont('helvetica', 'italic');
    pdf.setTextColor(59, 130, 246);
    pdf.text('Thank you for your generous donation!', 105, 55, { align: 'center' });

    // Donation amount
    pdf.setTextColor(5, 150, 105);
    pdf.setFontSize(24);
    pdf.setFont('helvetica', 'bold');
    pdf.text(`$${donation.amount}`, 105, 70, { align: 'center' });

    // Reset text color
    pdf.setTextColor(0, 0, 0);

    // Receipt details section
    pdf.setFontSize(12);
    pdf.setFont('helvetica', 'bold');
    pdf.text('RECEIPT DETAILS', 20, 90);
    
    pdf.setDrawColor(59, 130, 246);
    pdf.line(20, 92, 80, 92);

    // Receipt details content
    pdf.setFont('helvetica', 'normal');
    let yPosition = 100;
    
    const details = [
      { label: 'Donation ID:', value: `#${donation.id.toString().padStart(6, '0')}` },
      { label: 'Date:', value: donation.date },
      { label: 'Cause:', value: donation.title },
      { label: 'NGO:', value: donation.ngo },
      { label: 'Impact:', value: donation.impact },
      { label: 'Payment Method:', value: 'Credit Card ending in ****1234' },
    ];

    details.forEach(detail => {
      pdf.setFont('helvetica', 'bold');
      pdf.text(detail.label, 25, yPosition);
      pdf.setFont('helvetica', 'normal');
      pdf.text(detail.value, 70, yPosition);
      yPosition += 8;
    });

    // Donor information section
    yPosition += 10;
    pdf.setFont('helvetica', 'bold');
    pdf.text('DONOR INFORMATION', 20, yPosition);
    pdf.line(20, yPosition + 2, 85, yPosition + 2);
    
    yPosition += 12;
    
    const donorInfo = [
      { label: 'Name:', value: 'John Doe' }, // Replace with actual donor data
      { label: 'Email:', value: 'john.doe@email.com' },
      { label: 'Address:', value: '123 Main Street, City, State 12345' },
    ];

    donorInfo.forEach(info => {
      pdf.setFont('helvetica', 'bold');
      pdf.text(info.label, 25, yPosition);
      pdf.setFont('helvetica', 'normal');
      pdf.text(info.value, 70, yPosition);
      yPosition += 8;
    });

    // Tax information section
    yPosition += 10;
    pdf.setFont('helvetica', 'bold');
    pdf.text('TAX INFORMATION', 20, yPosition);
    pdf.line(20, yPosition + 2, 65, yPosition + 2);
    
    yPosition += 12;
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(10);
    const taxText = [
      'Helping Hand Foundation is a registered 501(c)(3) organization.',
      'Tax ID: 12-3456789',
      'This receipt acknowledges your tax-deductible charitable contribution.',
      'No goods or services were provided in exchange for this donation.'
    ];
    
    taxText.forEach(line => {
      pdf.text(line, 25, yPosition);
      yPosition += 6;
    });

    // Footer
    const footerY = 270;
    pdf.setDrawColor(200, 200, 200);
    pdf.line(20, footerY, 190, footerY);
    
    pdf.setFontSize(9);
    pdf.setTextColor(100, 100, 100);
    pdf.setFont('helvetica', 'normal');
    pdf.text('Helping Hand Foundation • 123 Charity Street, Hope City, HC 12345', 105, footerY + 8, { align: 'center' });
    pdf.text('contact@helpinghand.org • (555) 123-HELP • www.helpinghand.org', 105, footerY + 14, { align: 'center' });

    // Save the PDF
    pdf.save(`HelpingHand_Receipt_${donation.title.replace(/\s+/g, '_')}_${donation.date.replace(/\s+/g, '_')}.pdf`);
  };

  return (
    <div className="flex min-h-screen bg-muted/30">
      <DashboardSidebar links={sidebarLinks} role="Donor" />
      
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Welcome Back, Donor!</h1>
            <p className="text-muted-foreground">Thank you for your generous support</p>
          </div>
          <Button variant="outline" onClick={() => navigate("/")}>
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className="text-3xl font-bold mt-1">{stat.value}</p>
                    </div>
                    <stat.icon className={`w-10 h-10 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Recent Donations */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Recent Donations</CardTitle>
            <CardDescription>Your latest contributions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentCauses.map((cause) => (
                <div key={cause.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <Heart className="w-10 h-10 text-accent" />
                    <div>
                      <h3 className="font-semibold">{cause.title}</h3>
                      <p className="text-sm text-muted-foreground">{cause.ngo} • {cause.date}</p>
                      <p className="text-xs text-accent mt-1">Impact: {cause.impact}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-2xl text-accent">₹{cause.amount}</div>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="mt-2"
                      onClick={() => downloadPDFReceipt(cause)}
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download Receipt
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            <Button className="w-full mt-4 bg-accent hover:bg-accent/90" onClick={() => navigate("/dashboard/donor/causes")}>
              Explore More Causes
            </Button>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate("/dashboard/donor/impact")}>
            <CardHeader>
              <Award className="w-12 h-12 text-accent mb-2" />
              <CardTitle>View Your Impact</CardTitle>
              <CardDescription>See how your donations are making a difference</CardDescription>
            </CardHeader>
          </Card>
          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate("/dashboard/donor/history")}>
            <CardHeader>
              <DollarSign className="w-12 h-12 text-accent mb-2" />
              <CardTitle>Donation History</CardTitle>
              <CardDescription>Access receipts and track your giving</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default DonorDashboard;
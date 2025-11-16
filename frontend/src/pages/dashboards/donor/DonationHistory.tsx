import DashboardSidebar from "@/components/DashboardSidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, TrendingUp, Award, DollarSign, Download, FileText, User, BaggageClaim } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import jsPDF from "jspdf";

const DonationHistory = () => {
  const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/donor", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "Browse Causes", path: "/dashboard/donor/causes", icon: <Heart className="w-5 h-5" /> },
    { name: "Donation History", path: "/dashboard/donor/history", icon: <BaggageClaim className="w-5 h-5" /> },
    { name: "Impact & Leaderboard", path: "/dashboard/donor/impact", icon: <Award className="w-5 h-5" /> },
    { name: "Profile", path: "/dashboard/donor/profile", icon: <User className="w-5 h-5" /> },
  ];

  const donations = [
    { id: 1, title: "Education for All", ngo: "Learn & Grow Foundation", amount: 500, date: "Nov 1, 2025", status: "Completed", impact: "15 students supported", receiptId: "RCP001" },
    { id: 2, title: "Clean Water Project", ngo: "Water for Life", amount: 750, date: "Oct 28, 2025", status: "Completed", impact: "3 wells built", receiptId: "RCP002" },
    { id: 3, title: "Medical Aid Fund", ngo: "Healthcare Heroes", amount: 400, date: "Oct 15, 2025", status: "Completed", impact: "8 patients treated", receiptId: "RCP003" },
    { id: 4, title: "Homeless Shelter Support", ngo: "Safe Haven Society", amount: 300, date: "Sep 20, 2025", status: "Completed", impact: "12 meals provided", receiptId: "RCP004" },
    { id: 5, title: "Wildlife Conservation", ngo: "Nature Guardians", amount: 250, date: "Sep 5, 2025", status: "Completed", impact: "5 acres protected", receiptId: "RCP005" },
    { id: 6, title: "Senior Care Program", ngo: "Elder Support Network", amount: 350, date: "Aug 12, 2025", status: "Completed", impact: "10 seniors assisted", receiptId: "RCP006" },
  ];

  const totalDonated = donations.reduce((sum, donation) => sum + donation.amount, 0);

  // Function to generate and download PDF receipt
  const downloadPDFReceipt = (donation) => {
    // Create new PDF document
    const pdf = new jsPDF();
    
    // Set PDF properties
    pdf.setProperties({
      title: `Helping Hand Receipt - ${donation.title}`,
      subject: 'Donation Receipt',
      author: 'Helping Hand Foundation',
      keywords: 'donation, receipt, charity, tax',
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
    pdf.text(`₹${donation.amount}`, 105, 70, { align: 'center' });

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
      { label: 'Receipt ID:', value: donation.receiptId },
      { label: 'Donation ID:', value: `#${donation.id.toString().padStart(6, '0')}` },
      { label: 'Date:', value: donation.date },
      { label: 'Cause:', value: donation.title },
      { label: 'NGO:', value: donation.ngo },
      { label: 'Impact:', value: donation.impact },
      { label: 'Status:', value: donation.status },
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
      'No goods or services were provided in exchange for this donation.',
      `Receipt issued on: ${new Date().toLocaleDateString()}`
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
    pdf.save(`HelpingHand_Receipt_${donation.receiptId}_${donation.title.replace(/\s+/g, '_')}.pdf`);
    
    // Show success toast
    toast.success(`Receipt ${donation.receiptId} downloaded successfully!`);
  };

  // Function to download all receipts as a zip (placeholder - would need additional library)
  const handleDownloadAllReceipts = () => {
    toast.info("Downloading all receipts...");
    
    // Download receipts one by one (in real app, you might want to zip them)
    donations.forEach((donation, index) => {
      setTimeout(() => {
        downloadPDFReceipt(donation);
      }, index * 500); // Stagger downloads
    });
  };

  const handleDownloadReceipt = (receiptId: string, title: string) => {
    const donation = donations.find(d => d.receiptId === receiptId);
    if (donation) {
      downloadPDFReceipt(donation);
    } else {
      toast.error("Receipt not found");
    }
  };

  return (
    <div className="flex min-h-screen bg-muted/30">
      <DashboardSidebar links={sidebarLinks} role="Donor" />
      
      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Donation History</h1>
          <p className="text-muted-foreground">View all your contributions and download receipts</p>
        </div>

        {/* Summary Card */}
        <Card className="mb-8 bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
          <CardHeader>
            <CardTitle className="text-2xl">Total Contribution</CardTitle>
            <CardDescription>Your generous support so far</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-8">
              <div>
                <BaggageClaim className="w-16 h-16 text-accent mb-2" />
                <div className="text-4xl font-bold text-accent">₹{totalDonated.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground mt-1">Across {donations.length} donations</div>
              </div>
              <div className="flex-1 grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold">8</div>
                  <div className="text-xs text-muted-foreground">Causes Supported</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">124</div>
                  <div className="text-xs text-muted-foreground">Lives Impacted</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">6</div>
                  <div className="text-xs text-muted-foreground">Tax Receipts</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Donation History Table */}
        <Card>
          <CardHeader>
            <CardTitle>All Donations</CardTitle>
            <CardDescription>Complete history of your contributions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {donations.map((donation, index) => (
                <motion.div
                  key={donation.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <Heart className="w-10 h-10 text-accent" />
                    <div className="flex-1">
                      <h3 className="font-semibold">{donation.title}</h3>
                      <p className="text-sm text-muted-foreground">{donation.ngo}</p>
                      <div className="flex items-center gap-4 mt-1">
                        <span className="text-xs text-muted-foreground">{donation.date}</span>
                        <span className="text-xs text-accent">{donation.impact}</span>
                        <span className="text-xs text-muted-foreground">ID: {donation.receiptId}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-2xl font-bold text-accent">₹{donation.amount}</div>
                      <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full">
                        {donation.status}
                      </span>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleDownloadReceipt(donation.receiptId, donation.title)}
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Receipt
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="mt-6 pt-6 border-t flex justify-between items-center">
              <div>
                <p className="text-sm text-muted-foreground">Need tax documentation?</p>
                <p className="text-xs text-muted-foreground">All receipts are tax-deductible</p>
              </div>
              <Button variant="outline" onClick={handleDownloadAllReceipts}>
                <FileText className="w-4 h-4 mr-2" />
                Download All Receipts
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default DonationHistory;
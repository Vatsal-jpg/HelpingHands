import DashboardSidebar from "@/components/DashboardSidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, TrendingUp, Award, DollarSign, Download, FileText, User } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

const DonationHistory = () => {
  const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/donor", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "Browse Causes", path: "/dashboard/donor/causes", icon: <Heart className="w-5 h-5" /> },
    { name: "Donation History", path: "/dashboard/donor/history", icon: <DollarSign className="w-5 h-5" /> },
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

  const handleDownloadReceipt = (receiptId: string, title: string) => {
    toast.success(`Downloading receipt ${receiptId} for ${title}`);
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
                <DollarSign className="w-16 h-16 text-accent mb-2" />
                <div className="text-4xl font-bold text-accent">${totalDonated.toLocaleString()}</div>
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
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-2xl font-bold text-accent">${donation.amount}</div>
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
              <Button variant="outline">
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

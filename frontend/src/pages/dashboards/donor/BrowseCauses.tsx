import DashboardSidebar from "@/components/DashboardSidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Heart, TrendingUp, Award, DollarSign, Search, Users, User, BaggageClaim } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "sonner";
import { useStripeCheckout } from "@/hooks/useStripeCheckout";
import { useState, useEffect } from "react";
import axios from "axios";

const BrowseCauses = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { redirectToCheckout, loading, error } = useStripeCheckout();
  const [campaigns, setCampaigns] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/donor", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "Browse Causes", path: "/dashboard/donor/causes", icon: <Heart className="w-5 h-5" /> },
    { name: "Donation History", path: "/dashboard/donor/history", icon: <BaggageClaim className="w-5 h-5" /> },
    { name: "Impact & Leaderboard", path: "/dashboard/donor/impact", icon: <Award className="w-5 h-5" /> },
    { name: "Profile", path: "/dashboard/donor/profile", icon: <User className="w-5 h-5" /> },
  ];

  const causes = [
    { id: 1, title: "Education for Underprivileged Children", ngo: "Learn & Grow Foundation", raised: 45000, goal: 100000, donors: 234, category: "Education", urgency: "High" },
    { id: 2, title: "Clean Water Access", ngo: "Water for Life", raised: 78000, goal: 150000, donors: 456, category: "Environment", urgency: "Medium" },
    { id: 3, title: "Medical Equipment Fund", ngo: "Healthcare Heroes", raised: 23000, goal: 50000, donors: 128, category: "Healthcare", urgency: "High" },
    { id: 4, title: "Homeless Shelter Support", ngo: "Safe Haven Society", raised: 67000, goal: 80000, donors: 389, category: "Community", urgency: "Medium" },
    { id: 5, title: "Wildlife Conservation", ngo: "Nature Guardians", raised: 12000, goal: 40000, donors: 92, category: "Environment", urgency: "Low" },
    { id: 6, title: "Senior Care Program", ngo: "Elder Support Network", raised: 34000, goal: 60000, donors: 167, category: "Healthcare", urgency: "Medium" },
  ];

  // Handle payment success redirect
  useEffect(() => {
    console.log("Location:", location.pathname, location.search); // Debug: Log URL and query params
    const query = new URLSearchParams(location.search);
    const success = query.get("success") || location.pathname.includes("success");

    // Retrieve stored donation details
    const donationDetails = JSON.parse(localStorage.getItem("pendingDonation") || "{}");
    console.log("Pending donation:", donationDetails); // Debug: Log stored details

    if (success && donationDetails.id && donationDetails.type) {
      const { id, title, type, amount } = donationDetails;

      if (type === "Athlete Campaign") {
        console.log("Processing athlete donation:", { id, amount, title }); // Debug
        const addDonation = async () => {
          try {
            const donorId = localStorage.getItem("userId") || "anonymous";
            const donorName = localStorage.getItem("userName") || "Anonymous";
            console.log("Sending POST to /api/athletes/donations/", id); // Debug
            const response = await axios.post(
              `http://localhost:5001/api/athletes/donations/${id}`,
              {
                donorId,
                donorName,
                amount,
                message: `Donation to ${title}`,
                type: "one-time",
                anonymous: false,
              },
              {
                headers: {
                  Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
              }
            );
            console.log("Donation response:", response.data); // Debug
            if (response.data.success) {
              toast.success(`Donation of ₹${amount} to ${title} recorded successfully!`);
            } else {
              toast.error(response.data.message || "Failed to record donation");
            }
          } catch (err: any) {
            console.error("Add donation error:", err.response?.data || err.message); // Debug
            toast.error(err.response?.data?.message || err.message || "Error recording donation");
          } finally {
            localStorage.removeItem("pendingDonation");
            navigate("/dashboard/donor/causes", { replace: true }); // Clear query params
          }
        };
        addDonation();
      } else {
        console.log("Non-athlete donation, clearing pending:", type); // Debug
        localStorage.removeItem("pendingDonation");
        navigate("/dashboard/donor/causes", { replace: true });
      }
    }
  }, [location, navigate]);

  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        setIsLoading(true);
        const response = await axios.get("http://localhost:5001/api/athletes/campaigns", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        const data = response.data;
        if (data.success) {
          setCampaigns(data.campaigns);
          console.log("Fetched campaigns:", data.campaigns);
        } else {
          toast.error(data.message || "Failed to fetch campaigns");
        }
      } catch (err) {
        console.error("Axios error:", err);
        toast.error((err as any).message || "Error fetching campaigns");
      } finally {
        setIsLoading(false);
      }
    };
    fetchCampaigns();
  }, []);

  useEffect(() => {
    console.log("All causes:", allCauses);
  }, [campaigns]);

  const handleDonate = async (id: string | number, title: string, type: string) => {
    const amount = 1000;
    try {
      console.log("Initiating donation:", { id, title, type, amount }); // Debug
      localStorage.setItem("pendingDonation", JSON.stringify({ id, title, type, amount }));
      toast.success(`Initiating donation to ${title}`);
      await redirectToCheckout(Number(id), amount);
    } catch (err: any) {
      console.error("Stripe checkout error:", err);
      toast.error(err.message || "Failed to initiate donation");
      localStorage.removeItem("pendingDonation");
    }
  };

  // Combine NGO causes and athlete campaigns
  const allCauses = [
    ...causes.map((cause) => ({
      id: `ngo-${cause.id}`,
      type: "NGO Cause",
      title: cause.title,
      organization: cause.ngo,
      raised: cause.raised,
      goal: cause.goal,
      donors: cause.donors,
      category: cause.category,
      urgency: cause.urgency,
    })),
    ...campaigns.map((campaign: any) => ({
      id: campaign.athleteId,
      type: "Athlete Campaign",
      title: campaign.athleteName,
      organization: campaign.athleteName,
      raised: campaign.campaign.raisedAmount || 0,
      goal: campaign.campaign.goalAmount || 0,
      donors: campaign.campaign.donors || 0,
      category: campaign.primarySport || "General",
      urgency: campaign.campaign.status === "active" ? "High" : "Medium",
    })),
  ];

  // Filter combined causes
  const filteredCauses = allCauses.filter(
    (cause) =>
      cause.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cause.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cause.organization.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-muted/30">
      <DashboardSidebar links={sidebarLinks} role="Donor" />

      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Browse Causes</h1>
          <p className="text-muted-foreground">Find causes that matter to you and make an impact</p>
        </div>

        {/* Search */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Search causes by title, category, or organization..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button className="bg-accent hover:bg-accent/90">Search</Button>
            </div>
          </CardContent>
        </Card>

        {/* Causes Grid */}
        {isLoading ? (
          <p>Loading campaigns...</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {filteredCauses.map((cause, index) => {
              const progress = cause.goal > 0 ? (cause.raised / cause.goal) * 100 : 0;
              return (
                <motion.div
                  key={cause.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-2">
                        <span className="px-3 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full">
                          {cause.category}
                        </span>
                        <span
                          className={`px-3 py-1 text-xs font-medium rounded-full ${
                            cause.urgency === "High"
                              ? "bg-red-100 text-red-700"
                              : cause.urgency === "Medium"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-green-100 text-green-700"
                          }`}
                        >
                          {cause.type === "NGO Cause" ? `${cause.urgency} Priority` : `${cause.urgency} Campaign`}
                        </span>
                      </div>
                      <CardTitle className="text-xl">{cause.title}</CardTitle>
                      <CardDescription>{cause.organization}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span className="text-muted-foreground">Raised</span>
                            <span className="font-semibold">
                              ₹{cause.raised.toLocaleString()} of ₹{cause.goal.toLocaleString()}
                            </span>
                          </div>
                          <Progress value={progress} className="h-2" />
                          <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                            <Users className="w-4 h-4" />
                            {cause.donors} donors
                          </div>
                        </div>
                        <Button
                          className="w-full bg-accent hover:bg-accent/90"
                          onClick={() => handleDonate(cause.id, cause.title, cause.type)}
                          disabled={loading}
                        >
                          <Heart className="w-4 h-4 mr-2" />
                          Donate Now
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default BrowseCauses;
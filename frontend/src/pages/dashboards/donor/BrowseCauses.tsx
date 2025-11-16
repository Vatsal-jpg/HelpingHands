import DashboardSidebar from "@/components/DashboardSidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Heart, TrendingUp, Award, DollarSign, Search, Users , User, BaggageClaim} from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { useStripeCheckout } from "@/hooks/useStripeCheckout";
// const { redirectToCheckout } = useStripeCheckout();


const BrowseCauses = () => {
  
  const navigate = useNavigate();
 const { redirectToCheckout, loading, error } = useStripeCheckout();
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

  const handleDonate = (causeTitle: string) => {
    toast.success(`Thank you for your interest in ${causeTitle}!`);
  };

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
                <Input placeholder="Search causes by title, category, or NGO..." className="pl-10" />
              </div>
              <Button className="bg-accent hover:bg-accent/90">Search</Button>
            </div>
          </CardContent>
        </Card>

        {/* Causes Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {causes.map((cause, index) => {
            const progress = (cause.raised / cause.goal) * 100;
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
                      <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                        cause.urgency === "High" ? "bg-red-100 text-red-700" :
                        cause.urgency === "Medium" ? "bg-yellow-100 text-yellow-700" :
                        "bg-green-100 text-green-700"
                      }`}>
                        {cause.urgency} Priority
                      </span>
                    </div>
                    <CardTitle className="text-xl">{cause.title}</CardTitle>
                    <CardDescription>{cause.ngo}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-muted-foreground">Raised</span>
                          <span className="font-semibold">${cause.raised.toLocaleString()} of ${cause.goal.toLocaleString()}</span>
                        </div>
                        <Progress value={progress} className="h-2" />
                        <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                          <Users className="w-4 h-4" />
                          {cause.donors} donors
                        </div>
                      </div>
                      <Button 
                        className="w-full bg-accent hover:bg-accent/90"
                        onClick={() => redirectToCheckout(cause.id, 1000)}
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
      </main>
    </div>
  );
};

export default BrowseCauses;

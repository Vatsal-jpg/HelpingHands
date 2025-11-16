import DashboardSidebar from "@/components/DashboardSidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, TrendingUp, Award, DollarSign, Trophy, Users, User, BaggageClaim } from "lucide-react";
import { motion } from "framer-motion";

const DonorImpact = () => {
  const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/donor", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "Browse Causes", path: "/dashboard/donor/causes", icon: <Heart className="w-5 h-5" /> },
    { name: "Donation History", path: "/dashboard/donor/history", icon: <BaggageClaim className="w-5 h-5" /> },
    { name: "Impact & Leaderboard", path: "/dashboard/donor/impact", icon: <Award className="w-5 h-5" /> },
        { name: "Profile", path: "/dashboard/donor/profile", icon: <User className="w-5 h-5" /> },

  ];

  const impactMetrics = [
    { label: "Lives Changed", value: "124", icon: Users, description: "People directly impacted by your donations" },
    { label: "Communities Reached", value: "8", icon: TrendingUp, description: "Different communities benefited" },
    { label: "Projects Funded", value: "12", icon: Heart, description: "Active projects you've supported" },
    { label: "Impact Score", value: "2,450", icon: Trophy, description: "Your total impact points" },
  ];

  const leaderboard = [
    { rank: 1, name: "Alexandra Chen", amount: 15750, causes: 24, badge: "Platinum Donor" },
    { rank: 2, name: "Robert Martinez", amount: 12890, causes: 19, badge: "Platinum Donor" },
    { rank: 3, name: "Jessica Williams", amount: 9456, causes: 16, badge: "Gold Donor" },
    { rank: 4, name: "You", amount: 2550, causes: 8, isCurrentUser: true, badge: "Silver Donor" },
    { rank: 5, name: "Michael Brown", amount: 2180, causes: 7, badge: "Silver Donor" },
  ];

  const impactStories = [
    { title: "Clean Water Success", description: "Your donation helped build 3 wells providing clean water to 500 families", impact: "1,500+ people", image: "💧" },
    { title: "Education Milestone", description: "15 underprivileged children received scholarships through your support", impact: "15 students", image: "📚" },
    { title: "Healthcare Aid", description: "Medical equipment purchased helped treat 8 critical patients", impact: "8 lives saved", image: "🏥" },
  ];

  return (
    <div className="flex min-h-screen bg-muted/30">
      <DashboardSidebar links={sidebarLinks} role="Donor" />
      
      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Your Impact</h1>
          <p className="text-muted-foreground">See the difference you're making in the world</p>
        </div>

        {/* Impact Metrics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {impactMetrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="text-center h-full">
                <CardContent className="pt-6">
                  <metric.icon className="w-12 h-12 mx-auto mb-3 text-accent" />
                  <div className="text-3xl font-bold text-accent mb-1">{metric.value}</div>
                  <div className="font-semibold mb-2">{metric.label}</div>
                  <div className="text-xs text-muted-foreground">{metric.description}</div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Impact Stories */}
          <Card>
            <CardHeader>
              <CardTitle>Impact Stories</CardTitle>
              <CardDescription>Real stories from your contributions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {impactStories.map((story, index) => (
                  <motion.div
                    key={story.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 rounded-lg bg-muted/50 border"
                  >
                    <div className="flex items-start gap-3">
                      <div className="text-3xl">{story.image}</div>
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1">{story.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{story.description}</p>
                        <span className="text-xs px-2 py-1 bg-accent/10 text-accent rounded-full font-medium">
                          Impact: {story.impact}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Leaderboard */}
          <Card>
            <CardHeader>
              <CardTitle>Donor Leaderboard</CardTitle>
              <CardDescription>Top donors this month</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {leaderboard.map((donor, index) => (
                  <motion.div
                    key={donor.rank}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`flex items-center justify-between p-3 rounded-lg ${
                      donor.isCurrentUser 
                        ? "bg-accent/10 border-2 border-accent" 
                        : "bg-muted/30"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                        donor.rank === 1 ? "bg-yellow-500 text-white" :
                        donor.rank === 2 ? "bg-gray-400 text-white" :
                        donor.rank === 3 ? "bg-orange-600 text-white" :
                        "bg-muted text-foreground"
                      }`}>
                        {donor.rank}
                      </div>
                      <div>
                        <div className="font-semibold">{donor.name}</div>
                        <div className="text-xs text-muted-foreground">{donor.causes} causes • {donor.badge}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-accent">₹{donor.amount.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">donated</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Badges */}
        <Card>
          <CardHeader>
            <CardTitle>Your Donor Badges</CardTitle>
            <CardDescription>Achievements unlocked through your generosity</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 rounded-lg bg-accent/10 border-2 border-accent">
                <Award className="w-12 h-12 mx-auto mb-2 text-accent" />
                <div className="font-semibold">First Donation</div>
                <div className="text-xs text-muted-foreground">Started your journey</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-accent/10 border-2 border-accent">
                <Heart className="w-12 h-12 mx-auto mb-2 text-accent" />
                <div className="font-semibold">Generous Giver</div>
                <div className="text-xs text-muted-foreground">5+ donations</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-accent/10 border-2 border-accent">
                <Users className="w-12 h-12 mx-auto mb-2 text-accent" />
                <div className="font-semibold">Community Hero</div>
                <div className="text-xs text-muted-foreground">Helped 100+ people</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-muted/30 opacity-50">
                <Trophy className="w-12 h-12 mx-auto mb-2 text-muted-foreground" />
                <div className="font-semibold">Platinum Donor</div>
                <div className="text-xs text-muted-foreground">₹10,000+ donated</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default DonorImpact;

import DashboardSidebar from "@/components/DashboardSidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Award, Users, TrendingUp, Trophy, Star, Medal, User } from "lucide-react";
import { motion } from "framer-motion";

const Impact = () => {
  const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/volunteer", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "Browse Events", path: "/dashboard/volunteer/events", icon: <Calendar className="w-5 h-5" /> },
    { name: "My Events", path: "/dashboard/volunteer/my-events", icon: <Calendar className="w-5 h-5" /> },
    { name: "Impact & Badges", path: "/dashboard/volunteer/impact", icon: <Award className="w-5 h-5" /> },
    { name: "Communities", path: "/dashboard/volunteer/communities", icon: <Users className="w-5 h-5" /> },
        { name: "Profile", path: "/dashboard/volunteer/profile", icon: <User className="w-5 h-5" /> },

  ];

  const badges = [
    { id: 1, name: "First Event", description: "Completed your first volunteer event", icon: Star, color: "text-yellow-500", earned: true },
    { id: 2, name: "Environment Hero", description: "Participated in 5 environmental events", icon: Award, color: "text-green-500", earned: true },
    { id: 3, name: "Community Builder", description: "Helped 100+ community members", icon: Users, color: "text-blue-500", earned: true },
    { id: 4, name: "Time Champion", description: "Contributed 50+ volunteer hours", icon: Medal, color: "text-purple-500", earned: true },
    { id: 5, name: "Consistency Star", description: "Volunteered every month for 6 months", icon: Trophy, color: "text-orange-500", earned: false },
    { id: 6, name: "Impact Leader", description: "Reached 2000 impact points", icon: TrendingUp, color: "text-red-500", earned: false },
  ];

  const leaderboard = [
    { rank: 1, name: "Sarah Johnson", points: 3250, events: 28 },
    { rank: 2, name: "Michael Chen", points: 2890, events: 25 },
    { rank: 3, name: "Emma Williams", points: 2456, events: 22 },
    { rank: 4, name: "You", points: 1250, events: 12, isCurrentUser: true },
    { rank: 5, name: "David Brown", points: 1180, events: 11 },
  ];

  return (
    <div className="flex min-h-screen bg-muted/30">
      <DashboardSidebar links={sidebarLinks} role="Volunteer" />
      
      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Impact & Achievements</h1>
          <p className="text-muted-foreground">Track your badges, points, and leaderboard ranking</p>
        </div>

        {/* Overall Impact */}
        <Card className="mb-8 bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
          <CardHeader>
            <CardTitle className="text-2xl">Your Total Impact</CardTitle>
            <CardDescription>Keep up the amazing work!</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <Trophy className="w-12 h-12 mx-auto mb-2 text-accent" />
                <div className="text-3xl font-bold text-accent">1,250</div>
                <div className="text-sm text-muted-foreground">Impact Points</div>
              </div>
              <div className="text-center">
                <Calendar className="w-12 h-12 mx-auto mb-2 text-blue-500" />
                <div className="text-3xl font-bold">12</div>
                <div className="text-sm text-muted-foreground">Events Completed</div>
              </div>
              <div className="text-center">
                <Award className="w-12 h-12 mx-auto mb-2 text-yellow-500" />
                <div className="text-3xl font-bold">8</div>
                <div className="text-sm text-muted-foreground">Badges Earned</div>
              </div>
              <div className="text-center">
                <Users className="w-12 h-12 mx-auto mb-2 text-purple-500" />
                <div className="text-3xl font-bold">48</div>
                <div className="text-sm text-muted-foreground">Hours Contributed</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Badges */}
          <Card>
            <CardHeader>
              <CardTitle>Your Badges</CardTitle>
              <CardDescription>Earn badges by completing milestones</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {badges.map((badge, index) => (
                  <motion.div
                    key={badge.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      badge.earned 
                        ? "border-accent bg-accent/5" 
                        : "border-muted bg-muted/30 opacity-50"
                    }`}
                  >
                    <badge.icon className={`w-10 h-10 mb-2 ${badge.earned ? badge.color : "text-muted-foreground"}`} />
                    <h3 className="font-semibold text-sm mb-1">{badge.name}</h3>
                    <p className="text-xs text-muted-foreground">{badge.description}</p>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Leaderboard */}
          <Card>
            <CardHeader>
              <CardTitle>Community Leaderboard</CardTitle>
              <CardDescription>Top volunteers this month</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {leaderboard.map((user, index) => (
                  <motion.div
                    key={user.rank}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`flex items-center justify-between p-3 rounded-lg ${
                      user.isCurrentUser 
                        ? "bg-accent/10 border-2 border-accent" 
                        : "bg-muted/30"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                        user.rank === 1 ? "bg-yellow-500 text-white" :
                        user.rank === 2 ? "bg-gray-400 text-white" :
                        user.rank === 3 ? "bg-orange-600 text-white" :
                        "bg-muted text-foreground"
                      }`}>
                        {user.rank}
                      </div>
                      <div>
                        <div className="font-semibold">{user.name}</div>
                        <div className="text-xs text-muted-foreground">{user.events} events</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-accent">{user.points}</div>
                      <div className="text-xs text-muted-foreground">points</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Impact;

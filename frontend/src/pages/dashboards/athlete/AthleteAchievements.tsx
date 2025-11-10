import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Trophy, Plus, Calendar, MapPin, Award, Medal, Star, CheckCircle, X, Upload, Edit, Trash2, TrendingUp, Target, Heart, Bell, User } from "lucide-react";
import { motion } from "framer-motion";
import DashboardSidebar from "@/components/DashboardSidebar";

const AthleteAchievementsPage = () => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newAchievement, setNewAchievement] = useState({
    title: "",
    date: "",
    location: "",
    sport: "",
    description: "",
    type: "medal",
    image: null
  });

  const achievements = [
    {
      id: 1,
      title: "Asian Games Gold Medal",
      date: "Nov 2024",
      location: "Hangzhou, China",
      sport: "Swimming - 100m Freestyle",
      description: "Won gold medal in 100m freestyle with a time of 52.34 seconds, breaking the Asian Games record.",
      type: "medal",
      verified: true,
      image: "/achievement-1.jpg",
      likes: 234,
      comments: 45
    },
    {
      id: 2,
      title: "National Record 100m Freestyle",
      date: "Oct 2024",
      location: "New Delhi, India",
      sport: "Swimming",
      description: "Set a new national record of 51.98 seconds in the 100m freestyle at the National Championships.",
      type: "record",
      verified: true,
      image: "/achievement-2.jpg",
      likes: 189,
      comments: 32
    },
    {
      id: 3,
      title: "Commonwealth Games Silver Medal",
      date: "Aug 2024",
      location: "Birmingham, UK",
      sport: "Swimming - 200m Freestyle",
      description: "Secured silver medal in 200m freestyle event with a personal best time.",
      type: "medal",
      verified: true,
      image: "/achievement-3.jpg",
      likes: 156,
      comments: 28
    },
    {
      id: 4,
      title: "Sports Excellence Award",
      date: "Jul 2024",
      location: "Mumbai, India",
      sport: "Swimming",
      description: "Received the State Sports Excellence Award for outstanding contribution to swimming.",
      type: "award",
      verified: true,
      image: null,
      likes: 98,
      comments: 15
    },
  ];

    const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/athlete", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "My Campaign", path: "/dashboard/athlete/campaign", icon: <Target className="w-5 h-5" /> },
    { name: "Donations", path: "/dashboard/athlete/donations", icon: <Heart className="w-5 h-5" /> },
    { name: "Achievements", path: "/dashboard/athlete/achievements", icon: <Trophy className="w-5 h-5" /> },
    { name: "Updates", path: "/dashboard/athlete/updates", icon: <Bell className="w-5 h-5" /> },
    { name: "Profile", path: "/dashboard/athlete/profile", icon: <User className="w-5 h-5" /> },
  ];

  const stats = [
    { label: "Total Achievements", value: "12", icon: Trophy, color: "text-yellow-500" },
    { label: "Gold Medals", value: "5", icon: Medal, color: "text-yellow-600" },
    { label: "World Rankings", value: "#8", icon: Star, color: "text-purple-500" },
    { label: "Verified", value: "12/12", icon: CheckCircle, color: "text-green-500" },
  ];

  const achievementTypes = [
    { value: "medal", label: "Medal", icon: Medal, color: "bg-yellow-100 text-yellow-700" },
    { value: "record", label: "Record", icon: Star, color: "bg-purple-100 text-purple-700" },
    { value: "award", label: "Award", icon: Award, color: "bg-blue-100 text-blue-700" },
    { value: "milestone", label: "Milestone", icon: Trophy, color: "bg-green-100 text-green-700" },
  ];

  const handleAddAchievement = () => {
    // Add achievement logic
    console.log("Adding achievement:", newAchievement);
    setShowAddForm(false);
    setNewAchievement({
      title: "",
      date: "",
      location: "",
      sport: "",
      description: "",
      type: "medal",
      image: null
    });
  };

  const getAchievementIcon = (type) => {
    const typeMap = {
      medal: Medal,
      record: Star,
      award: Award,
      milestone: Trophy
    };
    return typeMap[type] || Trophy;
  };

  const getAchievementColor = (type) => {
    const colorMap = {
      medal: "from-yellow-100 to-orange-100",
      record: "from-purple-100 to-pink-100",
      award: "from-blue-100 to-cyan-100",
      milestone: "from-green-100 to-emerald-100"
    };
    return colorMap[type] || "from-gray-100 to-gray-200";
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar placeholder */}
      {/* <div className="w-64 bg-white border-r"></div> */}
      <DashboardSidebar links={sidebarLinks} role="Athlete Dashboard" />
      
      <main className="flex-1 p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Achievements</h1>
            <p className="text-gray-600">Showcase your sporting accomplishments</p>
          </div>
          <Button 
            onClick={() => setShowAddForm(true)}
            className="bg-green-600 hover:bg-green-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Achievement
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
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">{stat.label}</p>
                      <p className="text-3xl font-bold mt-1">{stat.value}</p>
                    </div>
                    <div className={`p-3 rounded-full bg-gray-100 ${stat.color}`}>
                      <stat.icon className="w-6 h-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Add Achievement Form */}
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <Card className="border-2 border-green-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Add New Achievement</CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowAddForm(false)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Achievement Title *</Label>
                    <Input
                      placeholder="e.g., Olympic Gold Medal"
                      value={newAchievement.title}
                      onChange={(e) => setNewAchievement({...newAchievement, title: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Sport/Event *</Label>
                    <Input
                      placeholder="e.g., Swimming - 100m Freestyle"
                      value={newAchievement.sport}
                      onChange={(e) => setNewAchievement({...newAchievement, sport: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Date *</Label>
                    <Input
                      type="date"
                      value={newAchievement.date}
                      onChange={(e) => setNewAchievement({...newAchievement, date: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Location *</Label>
                    <Input
                      placeholder="e.g., Tokyo, Japan"
                      value={newAchievement.location}
                      onChange={(e) => setNewAchievement({...newAchievement, location: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Type *</Label>
                  <div className="grid grid-cols-4 gap-3">
                    {achievementTypes.map((type) => (
                      <button
                        key={type.value}
                        onClick={() => setNewAchievement({...newAchievement, type: type.value})}
                        className={`p-3 rounded-lg border-2 transition-all ${
                          newAchievement.type === type.value
                            ? `${type.color} border-current`
                            : 'bg-white border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <type.icon className="w-6 h-6 mx-auto mb-1" />
                        <p className="text-xs font-semibold">{type.label}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Description *</Label>
                  <Textarea
                    placeholder="Describe your achievement..."
                    value={newAchievement.description}
                    onChange={(e) => setNewAchievement({...newAchievement, description: e.target.value})}
                    rows={4}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Upload Image/Certificate (Optional)</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-green-400 transition-colors cursor-pointer">
                    <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                    <p className="text-sm text-gray-600">Click to upload or drag and drop</p>
                    <p className="text-xs text-gray-500 mt-1">PNG, JPG or PDF (max 5MB)</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button 
                    onClick={handleAddAchievement}
                    className="bg-green-600 hover:bg-green-700 flex-1"
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Add Achievement
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => setShowAddForm(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {achievements.map((achievement, index) => {
            const Icon = getAchievementIcon(achievement.type);
            return (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="hover:shadow-xl transition-shadow overflow-hidden">
                  {achievement.image && (
                    <div className="h-48 overflow-hidden bg-gray-100">
                      <img 
                        src={achievement.image} 
                        alt={achievement.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${getAchievementColor(achievement.type)}`}>
                        <Icon className="w-6 h-6 text-gray-700" />
                      </div>
                      {achievement.verified && (
                        <div className="flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                          <CheckCircle className="w-4 h-4" />
                          <span className="font-semibold">Verified</span>
                        </div>
                      )}
                    </div>

                    <h3 className="text-xl font-bold mb-2 text-gray-900">{achievement.title}</h3>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm text-gray-600">
                        <Trophy className="w-4 h-4 mr-2 text-green-600" />
                        {achievement.sport}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar className="w-4 h-4 mr-2 text-blue-600" />
                        {achievement.date}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="w-4 h-4 mr-2 text-red-600" />
                        {achievement.location}
                      </div>
                    </div>

                    <p className="text-gray-700 text-sm leading-relaxed mb-4">
                      {achievement.description}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t">
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          ❤️ {achievement.likes}
                        </span>
                        <span className="flex items-center gap-1">
                          💬 {achievement.comments}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost">
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {achievements.length === 0 && !showAddForm && (
          <Card className="py-12">
            <CardContent className="text-center">
              <Trophy className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No Achievements Yet</h3>
              <p className="text-gray-600 mb-6">Start showcasing your sporting accomplishments</p>
              <Button 
                onClick={() => setShowAddForm(true)}
                className="bg-green-600 hover:bg-green-700"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Your First Achievement
              </Button>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
};

export default AthleteAchievementsPage;
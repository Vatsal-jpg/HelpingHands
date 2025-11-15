import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Trophy, Plus, Calendar, MapPin, Award, Medal, Star, CheckCircle, X, Upload, Edit, Trash2, TrendingUp, Target, Heart, Bell, User } from "lucide-react";
import { motion } from "framer-motion";
import DashboardSidebar from "@/components/DashboardSidebar";
import axios from "axios";

const AthleteAchievementsPage = () => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [achievements, setAchievements] = useState([]);
  const [stats, setStats] = useState({
    totalAchievements: 0,
    goldMedals: 0,
    worldRanking: null,
    verified: 0,
  });
  const [newAchievement, setNewAchievement] = useState({
    title: "",
    date: "",
    location: "",
    sport: "",
    description: "",
    type: "medal",
    image: null,
  });
  const [editAchievement, setEditAchievement] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/athlete", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "My Campaign", path: "/dashboard/athlete/campaign", icon: <Target className="w-5 h-5" /> },
    { name: "Donations", path: "/dashboard/athlete/donations", icon: <Heart className="w-5 h-5" /> },
    { name: "Achievements", path: "/dashboard/athlete/achievements", icon: <Trophy className="w-5 h-5" /> },
    { name: "Updates", path: "/dashboard/athlete/updates", icon: <Bell className="w-5 h-5" /> },
    { name: "Profile", path: "/dashboard/athlete/profile", icon: <User className="w-5 h-5" /> },
  ];

  const achievementTypes = [
    { value: "medal", label: "Medal", icon: Medal, color: "bg-yellow-100 text-yellow-700" },
    { value: "record", label: "Record", icon: Star, color: "bg-purple-100 text-purple-700" },
    { value: "award", label: "Award", icon: Award, color: "bg-blue-100 text-blue-700" },
    { value: "milestone", label: "Milestone", icon: Trophy, color: "bg-green-100 text-green-700" },
  ];

  // Fetch achievements on mount
  useEffect(() => {
    const fetchAchievements = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get("http://localhost:5001/api/athletes/achievements", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setAchievements(response.data.achievements);
        setStats({
          totalAchievements: response.data.achievements.length,
          goldMedals: response.data.stats.goldMedals,
          worldRanking: response.data.stats.worldRanking || "N/A",
          verified: response.data.achievements.filter((a) => a.verified).length,
        });
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to fetch achievements");
        setLoading(false);
      }
    };
    fetchAchievements();
  }, []);

  // Handle file input change
  const handleFileChange = (e) => {
    setNewAchievement({ ...newAchievement, image: e.target.files[0] });
  };

  // Add or update achievement
  const handleAddAchievement = async () => {
    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();
      formData.append("title", newAchievement.title);
      formData.append("date", newAchievement.date);
      formData.append("location", newAchievement.location);
      formData.append("sport", newAchievement.sport);
      formData.append("description", newAchievement.description);
      formData.append("type", newAchievement.type);
      if (newAchievement.image) {
        formData.append("image", newAchievement.image);
      }

      let response;
      if (editAchievement) {
        // Update achievement
        response = await axios.put(
          `http://localhost:5001/api/athletes/achievements/${editAchievement._id}`,
          formData,
          { headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" } }
        );
        setAchievements(
          achievements.map((ach) => (ach._id === editAchievement._id ? response.data.achievement : ach))
        );
      } else {
        // Add new achievement
        response = await axios.post(
          "http://localhost:5001/api/athletes/achievements",
          formData,
          { headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" } }
        );
        setAchievements([...achievements, response.data.achievement]);
      }

      // Update stats
      setStats({
        totalAchievements: editAchievement ? stats.totalAchievements : stats.totalAchievements + 1,
        goldMedals: response.data.stats.goldMedals,
        worldRanking: response.data.stats.worldRanking || "N/A",
        verified: achievements.filter((a) => a.verified).length + (response.data.achievement.verified ? 1 : 0),
      });

      setShowAddForm(false);
      setEditAchievement(null);
      setNewAchievement({
        title: "",
        date: "",
        location: "",
        sport: "",
        description: "",
        type: "medal",
        image: null,
      });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save achievement");
    }
  };

  // Start editing an achievement
  const handleEditAchievement = (achievement) => {
    setEditAchievement(achievement);
    setNewAchievement({
      title: achievement.title,
      date: new Date(achievement.date).toISOString().split("T")[0],
      location: achievement.location,
      sport: achievement.sport,
      description: achievement.description,
      type: achievement.type,
      image: null,
    });
    setShowAddForm(true);
  };

  // Delete achievement
  const handleDeleteAchievement = async (achievementId) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:5001/api/athletes/achievements/${achievementId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAchievements(achievements.filter((ach) => ach._id !== achievementId));
      setStats({
        ...stats,
        totalAchievements: stats.totalAchievements - 1,
        verified: achievements.filter((a) => a.verified && a._id !== achievementId).length,
      });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete achievement");
    }
  };

  const getAchievementIcon = (type) => {
    const typeMap = {
      medal: Medal,
      record: Star,
      award: Award,
      milestone: Trophy,
    };
    return typeMap[type] || Trophy;
  };

  const getAchievementColor = (type) => {
    const colorMap = {
      medal: "from-yellow-100 to-orange-100",
      record: "from-purple-100 to-pink-100",
      award: "from-blue-100 to-cyan-100",
      milestone: "from-green-100 to-emerald-100",
    };
    return colorMap[type] || "from-gray-100 to-gray-200";
  };

  if (loading) return <div className="p-8">Loading...</div>;
  if (error) return <div className="p-8 text-red-600">Error: {error}</div>;

  return (
    <div className="flex min-h-screen bg-gray-50">
      <DashboardSidebar links={sidebarLinks} role="Athlete Dashboard" />
      <main className="flex-1 p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Achievements</h1>
            <p className="text-gray-600">Showcase your sporting accomplishments</p>
          </div>
          <Button onClick={() => setShowAddForm(true)} className="bg-green-600 hover:bg-green-700">
            <Plus className="w-4 h-4 mr-2" />
            Add Achievement
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            { label: "Total Achievements", value: stats.totalAchievements, icon: Trophy, color: "text-yellow-500" },
            { label: "Gold Medals", value: stats.goldMedals, icon: Medal, color: "text-yellow-600" },
            { label: "World Rankings", value: stats.worldRanking, icon: Star, color: "text-purple-500" },
            { label: "Verified", value: `${stats.verified}/${stats.totalAchievements}`, icon: CheckCircle, color: "text-green-500" },
          ].map((stat, index) => (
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

        {/* Add/Edit Achievement Form */}
        {showAddForm && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <Card className="border-2 border-green-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>{editAchievement ? "Edit Achievement" : "Add New Achievement"}</CardTitle>
                  <Button variant="ghost" size="sm" onClick={() => { setShowAddForm(false); setEditAchievement(null); }}>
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
                      onChange={(e) => setNewAchievement({ ...newAchievement, title: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Sport/Event *</Label>
                    <Input
                      placeholder="e.g., Swimming - 100m Freestyle"
                      value={newAchievement.sport}
                      onChange={(e) => setNewAchievement({ ...newAchievement, sport: e.target.value })}
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Date *</Label>
                    <Input
                      type="date"
                      value={newAchievement.date}
                      onChange={(e) => setNewAchievement({ ...newAchievement, date: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Location *</Label>
                    <Input
                      placeholder="e.g., Tokyo, Japan"
                      value={newAchievement.location}
                      onChange={(e) => setNewAchievement({ ...newAchievement, location: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Type *</Label>
                  <div className="grid grid-cols-4 gap-3">
                    {achievementTypes.map((type) => (
                      <button
                        key={type.value}
                        onClick={() => setNewAchievement({ ...newAchievement, type: type.value })}
                        className={`p-3 rounded-lg border-2 transition-all ${
                          newAchievement.type === type.value
                            ? `${type.color} border-current`
                            : "bg-white border-gray-200 hover:border-gray-300"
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
                    onChange={(e) => setNewAchievement({ ...newAchievement, description: e.target.value })}
                    rows={4}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Upload Image/Certificate (Optional)</Label>
                  <Input type="file" accept="image/*,application/pdf" onChange={handleFileChange} />
                </div>
                <div className="flex gap-3">
                  <Button
                    onClick={handleAddAchievement}
                    className="bg-green-600 hover:bg-green-700 flex-1"
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    {editAchievement ? "Update Achievement" : "Add Achievement"}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setShowAddForm(false);
                      setEditAchievement(null);
                    }}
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
                key={achievement._id}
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
                        {new Date(achievement.date).toLocaleDateString()}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="w-4 h-4 mr-2 text-red-600" />
                        {achievement.location}
                      </div>
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed mb-4">{achievement.description}</p>
                    <div className="flex items-center justify-between pt-4 border-t">
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1">❤️ {achievement.likes}</span>
                        <span className="flex items-center gap-1">💬 {achievement.comments}</span>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost" onClick={() => handleEditAchievement(achievement)}>
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => handleDeleteAchievement(achievement._id)}>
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
              <Button onClick={() => setShowAddForm(true)} className="bg-green-600 hover:bg-green-700">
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
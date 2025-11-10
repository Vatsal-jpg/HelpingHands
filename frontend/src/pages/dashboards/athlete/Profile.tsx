import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { User, Mail, Phone, MapPin, Calendar, Trophy, Save, Edit, Camera, Instagram, Twitter, Facebook, Globe, Award, Medal, Target, TrendingUp, Heart, Bell } from "lucide-react";
import { motion } from "framer-motion";
import DashboardSidebar from "@/components/DashboardSidebar";

const AthleteProfilePage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "Priya Sharma",
    email: "priya.sharma@example.com",
    phone: "+91 98765 43210",
    dateOfBirth: "1998-05-15",
    location: "Mumbai, Maharashtra, India",
    sport: "Swimming",
    specialization: "Freestyle, Butterfly",
    bio: "Asian Games Gold Medalist and National Record Holder. Passionate about bringing swimming opportunities to rural communities across India.",
    achievements: "2x Asian Games Gold, 8 National Records, Commonwealth Games Medalist",
    coachName: "Rajesh Kumar",
    trainingCenter: "Aquatic Sports Academy, Mumbai",
    
    // Social Media
    instagram: "@priyasharma_swimmer",
    twitter: "@priyasharma",
    facebook: "priya.sharma.swimmer",
    website: "www.priyasharma.in",
    
    // Stats
    careerStart: "2010",
    totalMedals: 45,
    goldMedals: 18,
    worldRanking: 8,
  });

    const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/athlete", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "My Campaign", path: "/dashboard/athlete/campaign", icon: <Target className="w-5 h-5" /> },
    { name: "Donations", path: "/dashboard/athlete/donations", icon: <Heart className="w-5 h-5" /> },
    { name: "Achievements", path: "/dashboard/athlete/achievements", icon: <Trophy className="w-5 h-5" /> },
    { name: "Updates", path: "/dashboard/athlete/updates", icon: <Bell className="w-5 h-5" /> },
    { name: "Profile", path: "/dashboard/athlete/profile", icon: <User className="w-5 h-5" /> },
  ];

  const profileStats = [
    { label: "Career Medals", value: profile.totalMedals, icon: Medal, color: "text-yellow-500" },
    { label: "Gold Medals", value: profile.goldMedals, icon: Trophy, color: "text-orange-500" },
    { label: "World Ranking", value: `#${profile.worldRanking}`, icon: Award, color: "text-purple-500" },
    { label: "Years Active", value: new Date().getFullYear() - parseInt(profile.careerStart), icon: Calendar, color: "text-blue-500" },
  ];


  const handleSave = () => {
    setIsEditing(false);
    // Save logic here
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
            <h1 className="text-4xl font-bold mb-2">Profile</h1>
            <p className="text-gray-600">Manage your athlete profile information</p>
          </div>
          <Button 
            onClick={() => isEditing ? handleSave() : setIsEditing(true)}
            className="bg-green-600 hover:bg-green-700"
          >
            {isEditing ? <><Save className="w-4 h-4 mr-2" /> Save Changes</> : <><Edit className="w-4 h-4 mr-2" /> Edit Profile</>}
          </Button>
        </div>

        {/* Profile Header Card */}
        <Card className="mb-8 bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <div className="relative">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center text-white text-4xl font-bold shadow-lg">
                  PS
                </div>
                {isEditing && (
                  <button className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-lg hover:bg-gray-50 transition-colors">
                    <Camera className="w-5 h-5 text-green-600" />
                  </button>
                )}
              </div>
              
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">{profile.name}</h2>
                <p className="text-lg text-green-600 font-semibold mb-3">{profile.sport} Athlete</p>
                <div className="flex flex-wrap gap-4 justify-center md:justify-start text-sm text-gray-600">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {profile.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Trophy className="w-4 h-4" />
                    {profile.specialization}
                  </span>
                  <span className="flex items-center gap-1">
                    <Target className="w-4 h-4" />
                    World Rank #{profile.worldRanking}
                  </span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex gap-3">
                {profile.instagram && (
                  <a href={`https://instagram.com/${profile.instagram.replace('@', '')}`} target="_blank" rel="noopener noreferrer">
                    <div className="p-3 bg-white rounded-lg hover:bg-pink-50 transition-colors border border-gray-200">
                      <Instagram className="w-5 h-5 text-pink-600" />
                    </div>
                  </a>
                )}
                {profile.twitter && (
                  <a href={`https://twitter.com/${profile.twitter.replace('@', '')}`} target="_blank" rel="noopener noreferrer">
                    <div className="p-3 bg-white rounded-lg hover:bg-blue-50 transition-colors border border-gray-200">
                      <Twitter className="w-5 h-5 text-blue-500" />
                    </div>
                  </a>
                )}
                {profile.facebook && (
                  <a href={`https://facebook.com/${profile.facebook}`} target="_blank" rel="noopener noreferrer">
                    <div className="p-3 bg-white rounded-lg hover:bg-blue-50 transition-colors border border-gray-200">
                      <Facebook className="w-5 h-5 text-blue-700" />
                    </div>
                  </a>
                )}
                {profile.website && (
                  <a href={`https://${profile.website}`} target="_blank" rel="noopener noreferrer">
                    <div className="p-3 bg-white rounded-lg hover:bg-gray-100 transition-colors border border-gray-200">
                      <Globe className="w-5 h-5 text-gray-600" />
                    </div>
                  </a>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {profileStats.map((stat, index) => (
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

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Personal Information */}
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Your basic profile details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                {isEditing ? (
                  <Input 
                    value={profile.name}
                    onChange={(e) => setProfile({...profile, name: e.target.value})}
                  />
                ) : (
                  <p className="text-gray-900 font-medium">{profile.name}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label>Email</Label>
                {isEditing ? (
                  <Input 
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({...profile, email: e.target.value})}
                  />
                ) : (
                  <p className="text-gray-900 font-medium flex items-center gap-2">
                    <Mail className="w-4 h-4 text-gray-500" />
                    {profile.email}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label>Phone</Label>
                {isEditing ? (
                  <Input 
                    type="tel"
                    value={profile.phone}
                    onChange={(e) => setProfile({...profile, phone: e.target.value})}
                  />
                ) : (
                  <p className="text-gray-900 font-medium flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gray-500" />
                    {profile.phone}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label>Date of Birth</Label>
                {isEditing ? (
                  <Input 
                    type="date"
                    value={profile.dateOfBirth}
                    onChange={(e) => setProfile({...profile, dateOfBirth: e.target.value})}
                  />
                ) : (
                  <p className="text-gray-900 font-medium flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-500" />
                    {new Date(profile.dateOfBirth).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label>Location</Label>
                {isEditing ? (
                  <Input 
                    value={profile.location}
                    onChange={(e) => setProfile({...profile, location: e.target.value})}
                  />
                ) : (
                  <p className="text-gray-900 font-medium flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    {profile.location}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Athletic Information */}
          <Card>
            <CardHeader>
              <CardTitle>Athletic Information</CardTitle>
              <CardDescription>Your sporting background</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Primary Sport</Label>
                {isEditing ? (
                  <Input 
                    value={profile.sport}
                    onChange={(e) => setProfile({...profile, sport: e.target.value})}
                  />
                ) : (
                  <p className="text-gray-900 font-medium">{profile.sport}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label>Specialization</Label>
                {isEditing ? (
                  <Input 
                    value={profile.specialization}
                    onChange={(e) => setProfile({...profile, specialization: e.target.value})}
                  />
                ) : (
                  <p className="text-gray-900 font-medium">{profile.specialization}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label>Coach Name</Label>
                {isEditing ? (
                  <Input 
                    value={profile.coachName}
                    onChange={(e) => setProfile({...profile, coachName: e.target.value})}
                  />
                ) : (
                  <p className="text-gray-900 font-medium">{profile.coachName}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label>Training Center</Label>
                {isEditing ? (
                  <Input 
                    value={profile.trainingCenter}
                    onChange={(e) => setProfile({...profile, trainingCenter: e.target.value})}
                  />
                ) : (
                  <p className="text-gray-900 font-medium">{profile.trainingCenter}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label>Career Start Year</Label>
                {isEditing ? (
                  <Input 
                    type="number"
                    value={profile.careerStart}
                    onChange={(e) => setProfile({...profile, careerStart: e.target.value})}
                  />
                ) : (
                  <p className="text-gray-900 font-medium">{profile.careerStart}</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bio Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Biography</CardTitle>
            <CardDescription>Tell your story to supporters</CardDescription>
          </CardHeader>
          <CardContent>
            {isEditing ? (
              <Textarea 
                value={profile.bio}
                onChange={(e) => setProfile({...profile, bio: e.target.value})}
                rows={4}
                className="mb-4"
              />
            ) : (
              <p className="text-gray-700 leading-relaxed mb-4">{profile.bio}</p>
            )}
          </CardContent>
        </Card>

        {/* Social Media */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Social Media</CardTitle>
            <CardDescription>Connect with your supporters</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Instagram className="w-4 h-4 text-pink-600" />
                  Instagram
                </Label>
                {isEditing ? (
                  <Input 
                    placeholder="@username"
                    value={profile.instagram}
                    onChange={(e) => setProfile({...profile, instagram: e.target.value})}
                  />
                ) : (
                  <p className="text-gray-900 font-medium">{profile.instagram || "Not connected"}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Twitter className="w-4 h-4 text-blue-500" />
                  Twitter
                </Label>
                {isEditing ? (
                  <Input 
                    placeholder="@username"
                    value={profile.twitter}
                    onChange={(e) => setProfile({...profile, twitter: e.target.value})}
                  />
                ) : (
                  <p className="text-gray-900 font-medium">{profile.twitter || "Not connected"}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Facebook className="w-4 h-4 text-blue-700" />
                  Facebook
                </Label>
                {isEditing ? (
                  <Input 
                    placeholder="username"
                    value={profile.facebook}
                    onChange={(e) => setProfile({...profile, facebook: e.target.value})}
                  />
                ) : (
                  <p className="text-gray-900 font-medium">{profile.facebook || "Not connected"}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-gray-600" />
                  Website
                </Label>
                {isEditing ? (
                  <Input 
                    placeholder="www.yourwebsite.com"
                    value={profile.website}
                    onChange={(e) => setProfile({...profile, website: e.target.value})}
                  />
                ) : (
                  <p className="text-gray-900 font-medium">{profile.website || "Not added"}</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Career Highlights */}
        <Card>
          <CardHeader>
            <CardTitle>Career Highlights</CardTitle>
            <CardDescription>Your notable achievements</CardDescription>
          </CardHeader>
          <CardContent>
            {isEditing ? (
              <Textarea 
                value={profile.achievements}
                onChange={(e) => setProfile({...profile, achievements: e.target.value})}
                rows={3}
                placeholder="List your major achievements..."
              />
            ) : (
              <p className="text-gray-700 leading-relaxed">{profile.achievements}</p>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default AthleteProfilePage;
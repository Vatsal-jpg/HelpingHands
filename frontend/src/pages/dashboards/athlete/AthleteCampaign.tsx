import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Target, Edit, Save, Upload, Image, Video, Link as LinkIcon, TrendingUp, Users, Calendar, X , Heart, Trophy, Bell, User} from "lucide-react";
import { motion } from "framer-motion";
import DashboardSidebar from "@/components/DashboardSidebar";

const AthleteCampaignPage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [campaign, setCampaign] = useState({
    title: "Swimming Training for 5,000 Rural Kids",
    description: "From learning to swim in a local pond in Kerala to winning gold at the Asian Games, my journey is truly inspirational. I now train young swimmers from rural areas and aim to build proper swimming facilities in villages.",
    goal: 2500000,
    raised: 320000,
    endDate: "2025-01-15",
    category: "Swimming",
    story: "Growing up in a small village with limited resources, I understand the challenges faced by aspiring athletes. With your support, I want to create opportunities for 5,000 children from rural areas to learn swimming and pursue their dreams.",
    images: ["/campaign-1.jpg", "/campaign-2.jpg", "/campaign-3.jpg"],
    video: "https://youtube.com/example"
  });

    const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/athlete", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "My Campaign", path: "/dashboard/athlete/campaign", icon: <Target className="w-5 h-5" /> },
    { name: "Donations", path: "/dashboard/athlete/donations", icon: <Heart className="w-5 h-5" /> },
    { name: "Achievements", path: "/dashboard/athlete/achievements", icon: <Trophy className="w-5 h-5" /> },
    { name: "Updates", path: "/dashboard/athlete/updates", icon: <Bell className="w-5 h-5" /> },
    { name: "Profile", path: "/dashboard/athlete/profile", icon: <User className="w-5 h-5" /> },
  ];

  const milestones = [
    { amount: 500000, label: "First 5 village pools", achieved: false },
    { amount: 1000000, label: "Training equipment for 1000 kids", achieved: false },
    { amount: 1500000, label: "Hire 10 certified trainers", achieved: false },
    { amount: 2000000, label: "Build community training center", achieved: false },
    { amount: 2500000, label: "Full program launch for 5000 kids", achieved: false },
  ];

  const campaignStats = [
    { label: "Days Active", value: "45", icon: Calendar },
    { label: "Total Supporters", value: "247", icon: Users },
    { label: "Avg Donation", value: "₹1,295", icon: TrendingUp },
    { label: "Goal Progress", value: "13%", icon: Target },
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
            <h1 className="text-4xl font-bold mb-2">My Campaign</h1>
            <p className="text-gray-600">Manage your fundraising campaign</p>
          </div>
          <Button 
            onClick={() => isEditing ? handleSave() : setIsEditing(true)}
            className="bg-green-600 hover:bg-green-700"
          >
            {isEditing ? <><Save className="w-4 h-4 mr-2" /> Save Changes</> : <><Edit className="w-4 h-4 mr-2" /> Edit Campaign</>}
          </Button>
        </div>

        {/* Campaign Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {campaignStats.map((stat, index) => (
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
                      <p className="text-sm text-gray-600">{stat.label}</p>
                      <p className="text-2xl font-bold mt-1">{stat.value}</p>
                    </div>
                    <stat.icon className="w-8 h-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Campaign Details */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Campaign Details</CardTitle>
            <CardDescription>Basic information about your campaign</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Campaign Title</Label>
              {isEditing ? (
                <Input 
                  value={campaign.title} 
                  onChange={(e) => setCampaign({...campaign, title: e.target.value})}
                />
              ) : (
                <p className="text-lg font-semibold">{campaign.title}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label>Short Description</Label>
              {isEditing ? (
                <Textarea 
                  value={campaign.description}
                  onChange={(e) => setCampaign({...campaign, description: e.target.value})}
                  rows={3}
                />
              ) : (
                <p className="text-gray-700">{campaign.description}</p>
              )}
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label>Funding Goal</Label>
                {isEditing ? (
                  <Input 
                    type="number" 
                    value={campaign.goal}
                    onChange={(e) => setCampaign({...campaign, goal: Number(e.target.value)})}
                  />
                ) : (
                  <p className="text-xl font-bold text-green-600">₹{campaign.goal.toLocaleString()}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label>Amount Raised</Label>
                <p className="text-xl font-bold text-blue-600">₹{campaign.raised.toLocaleString()}</p>
              </div>

              <div className="space-y-2">
                <Label>End Date</Label>
                {isEditing ? (
                  <Input 
                    type="date" 
                    value={campaign.endDate}
                    onChange={(e) => setCampaign({...campaign, endDate: e.target.value})}
                  />
                ) : (
                  <p className="text-lg font-semibold">{new Date(campaign.endDate).toLocaleDateString()}</p>
                )}
              </div>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-semibold">Campaign Progress</span>
                <span className="text-gray-600">{Math.round((campaign.raised / campaign.goal) * 100)}% complete</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div 
                  className="bg-gradient-to-r from-green-500 to-emerald-500 h-4 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min((campaign.raised / campaign.goal) * 100, 100)}%` }}
                ></div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Campaign Story */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Your Story</CardTitle>
            <CardDescription>Share your journey and mission with supporters</CardDescription>
          </CardHeader>
          <CardContent>
            {isEditing ? (
              <Textarea 
                value={campaign.story}
                onChange={(e) => setCampaign({...campaign, story: e.target.value})}
                rows={6}
                className="mb-4"
              />
            ) : (
              <p className="text-gray-700 leading-relaxed mb-4">{campaign.story}</p>
            )}
          </CardContent>
        </Card>

        {/* Media Gallery */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Media Gallery</CardTitle>
            <CardDescription>Photos and videos showcasing your mission</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4 mb-4">
              {campaign.images.map((img, idx) => (
                <div key={idx} className="relative group">
                  <img src={img} alt={`Campaign ${idx + 1}`} className="w-full h-48 object-cover rounded-lg" />
                  {isEditing && (
                    <button className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {isEditing && (
              <div className="flex gap-3">
                <Button variant="outline" className="flex-1">
                  <Image className="w-4 h-4 mr-2" />
                  Add Photos
                </Button>
                <Button variant="outline" className="flex-1">
                  <Video className="w-4 h-4 mr-2" />
                  Add Video
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Milestones */}
        <Card>
          <CardHeader>
            <CardTitle>Campaign Milestones</CardTitle>
            <CardDescription>Track your progress towards specific goals</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {milestones.map((milestone, idx) => {
                const progress = (campaign.raised / milestone.amount) * 100;
                const achieved = campaign.raised >= milestone.amount;
                
                return (
                  <div key={idx} className={`p-4 border rounded-lg ${achieved ? 'bg-green-50 border-green-300' : 'bg-gray-50'}`}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${achieved ? 'bg-green-500' : 'bg-gray-300'}`}>
                          <span className="text-white font-bold text-sm">{idx + 1}</span>
                        </div>
                        <div>
                          <p className="font-semibold">{milestone.label}</p>
                          <p className="text-sm text-gray-600">₹{milestone.amount.toLocaleString()}</p>
                        </div>
                      </div>
                      {achieved && (
                        <span className="px-3 py-1 bg-green-500 text-white text-sm rounded-full">Achieved! 🎉</span>
                      )}
                    </div>
                    {!achieved && (
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                        <div 
                          className="bg-green-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${Math.min(progress, 100)}%` }}
                        ></div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default AthleteCampaignPage;
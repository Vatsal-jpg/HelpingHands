import DashboardSidebar from "@/components/DashboardSidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Award, Users, TrendingUp, LogOut, Clock, MapPin, Heart, ArrowRight, Star, Target, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const VolunteerDashboard = () => {
  const navigate = useNavigate();

  const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/volunteer", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "Browse Events", path: "/dashboard/volunteer/events", icon: <Calendar className="w-5 h-5" /> },
    { name: "My Events", path: "/dashboard/volunteer/my-events", icon: <Calendar className="w-5 h-5" /> },
    { name: "Impact & Badges", path: "/dashboard/volunteer/impact", icon: <Award className="w-5 h-5" /> },
    { name: "Communities", path: "/dashboard/volunteer/communities", icon: <Users className="w-5 h-5" /> },
    { name: "Profile", path: "/dashboard/volunteer/profile", icon: <User className="w-5 h-5" /> },
  ];

  // Hero Section Data
  const heroStats = [
    { icon: Clock, value: "48", label: "Hours Served", color: "text-blue-500", bgColor: "bg-blue-500/10" },
    { icon: Target, value: "12", label: "Events Completed", color: "text-green-500", bgColor: "bg-green-500/10" },
    { icon: Star, value: "1,250", label: "Impact Points", color: "text-purple-500", bgColor: "bg-purple-500/10" },
    { icon: Award, value: "8", label: "Badges Earned", color: "text-yellow-500", bgColor: "bg-yellow-500/10" },
  ];

  // Category Filter Strip
  const eventCategories = [
    { name: "Environmental", icon: "🌱", color: "bg-green-100 text-green-700 border-green-200" },
    { name: "Education", icon: "📚", color: "bg-blue-100 text-blue-700 border-blue-200" },
    { name: "Healthcare", icon: "🏥", color: "bg-red-100 text-red-700 border-red-200" },
    { name: "Community", icon: "🏘️", color: "bg-purple-100 text-purple-700 border-purple-200" },
    { name: "Animals", icon: "🐾", color: "bg-orange-100 text-orange-700 border-orange-200" },
    { name: "Elderly", icon: "👵", color: "bg-pink-100 text-pink-700 border-pink-200" },
  ];

  // Featured Events Carousel
  const featuredEvents = [
    { 
      id: 1, 
      title: "Beach Cleanup Drive", 
      date: "Nov 15, 2025", 
      location: "Santa Monica Beach", 
      participants: 45,
      type: "ENVIRONMENTAL",
      status: "FREE",
      image: "/events/beach-cleanup.jpg"
    },
    { 
      id: 2, 
      title: "Food Distribution", 
      date: "Nov 18, 2025", 
      location: "Downtown LA", 
      participants: 32,
      type: "COMMUNITY",
      status: "FREE",
      image: "/events/food-distribution.jpg"
    },
    { 
      id: 3, 
      title: "Tree Plantation", 
      date: "Nov 20, 2025", 
      location: "Central Park", 
      participants: 28,
      type: "ENVIRONMENTAL",
      status: "FREE",
      image: "/events/tree-plant.jpg"
    },
  ];

  // Explore Events Grid
  const exploreEvents = [
    { 
      id: 1, 
      title: "Youth Mentorship Program", 
      date: "Nov 22, 2025", 
      location: "Community Center", 
      type: "EDUCATION | FREE",
      image: "/events/mentorship.jpg"
    },
    { 
      id: 2, 
      title: "Animal Shelter Support", 
      date: "Nov 25, 2025", 
      location: "Local Shelter", 
      type: "ANIMALS | FREE",
      image: "/events/animal-shelter.jpg"
    },
    { 
      id: 3, 
      title: "Park Restoration", 
      date: "Nov 28, 2025", 
      location: "City Park", 
      type: "ENVIRONMENTAL | FREE",
      image: "/events/park-restoration.jpg"
    },
  ];

  // Impact Categories Grid
  const impactCategories = [
    { 
      title: "Environmental", 
      description: "Cleanups & Conservation", 
      icon: "🌍",
      color: "bg-gradient-to-br from-green-400 to-emerald-600",
      stats: "15K+ Volunteers"
    },
    { 
      title: "Education", 
      description: "Teaching & Mentoring", 
      icon: "📖",
      color: "bg-gradient-to-br from-blue-400 to-cyan-600",
      stats: "8K+ Volunteers"
    },
    { 
      title: "Community", 
      description: "Support & Development", 
      icon: "🏘️",
      color: "bg-gradient-to-br from-purple-400 to-pink-600",
      stats: "12K+ Volunteers"
    },
    { 
      title: "Healthcare", 
      description: "Awareness & Support", 
      icon: "🏥",
      color: "bg-gradient-to-br from-red-400 to-orange-600",
      stats: "6K+ Volunteers"
    },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50/30">
      <DashboardSidebar links={sidebarLinks} role="Volunteer" />
      
      <main className="flex-1 p-8 overflow-auto">
        {/* Header Section */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl font-bold mb-2 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent"
            >
              Unlock Your <span className="text-green-600">Volunteer</span> Potential
            </motion.h1>
            <p className="text-muted-foreground text-lg">Make the most of every opportunity to serve and create impact</p>
          </div>
          <Button variant="outline" onClick={() => navigate("/")}>
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>

        {/* Hero Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {heroStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className="text-3xl font-bold mt-1">{stat.value}</p>
                    </div>
                    <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                      <stat.icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Category Filter Strip */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4 text-gray-700">Browse by category</h3>
          <div className="flex space-x-4 overflow-x-auto pb-4">
            {eventCategories.map((category, index) => (
              <motion.button
                key={category.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`flex items-center space-x-2 px-4 py-3 rounded-2xl border-2 ${category.color} whitespace-nowrap hover:scale-105 transition-transform duration-200`}
              >
                <span className="text-lg">{category.icon}</span>
                <span className="font-medium">{category.name}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Featured Events Carousel */}
        <Card className="mb-8 border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-2xl">Featured Opportunities</CardTitle>
              <CardDescription>High-impact events you won't want to miss</CardDescription>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" size="icon">
                <ArrowRight className="w-4 h-4 rotate-180" />
              </Button>
              <Button variant="outline" size="icon">
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              {featuredEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer border-2 border-green-400 hover:border-blue-500"
                >
                  {/* Event Image */}
                  <div className="h-48 bg-gray-200 relative overflow-hidden">
                    <img 
                      src={event.image} 
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full text-sm font-medium">
                        {event.type}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <Button variant="ghost" size="icon" className="bg-white/90 backdrop-blur-sm hover:bg-white">
                        <Heart className="w-4 h-4 text-gray-700" />
                      </Button>
                    </div>
                  </div>
                  <div className="p-6 bg-white">
                    <h3 className="font-bold text-lg mb-2">{event.title}</h3>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-4 h-4" />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{event.date}</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">
                        {event.participants} volunteers registered
                      </span>
                      <Button size="sm" className="bg-green-600 hover:bg-blue-600">
                        Join Event
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Explore Events Section */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold">Explore Volunteer Events</h2>
              <p className="text-muted-foreground">Find the perfect opportunity to make a difference</p>
            </div>
            <Button variant="ghost" className="text-green-600 hover:text-blue-600">
              View all <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          {/* Tabs */}
          <div className="flex space-x-4 mb-6">
            {['All', 'Environmental', 'Education', 'Community', 'Healthcare'].map((tab) => (
              <button
                key={tab}
                className={`px-4 py-2 rounded-full font-medium transition-colors ${
                  tab === 'All' 
                    ? 'bg-green-600 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Events Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {exploreEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border-2 border-green-300 hover:border-blue-400"
              >
                {/* Event Image */}
                <div className="h-40 bg-gray-200 relative overflow-hidden">
                  <img 
                    src={event.image} 
                    alt={event.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg">{event.title}</h3>
                    <Button variant="ghost" size="icon">
                      <Heart className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-3">
                    <MapPin className="w-4 h-4" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                      {event.type}
                    </span>
                    <Button size="sm" variant="outline" className="border-green-300 hover:border-blue-400 hover:text-blue-600">
                      Details
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Impact Categories Grid */}
        <div className="mb-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2">Choose Your Impact Area</h2>
            <p className="text-muted-foreground text-lg">Find the perfect volunteer opportunity that matches your passion</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {impactCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className={`${category.color} rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer`}
              >
                <div className="text-4xl mb-4">{category.icon}</div>
                <h3 className="font-bold text-xl mb-2">{category.title}</h3>
                <p className="text-white/80 mb-4">{category.description}</p>
                <p className="text-white/60 text-sm">{category.stats}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="cursor-pointer hover:shadow-xl transition-all duration-300 border-0 shadow-lg border-2 border-green-300 hover:border-blue-400" onClick={() => navigate("/dashboard/volunteer/impact")}>
            <CardHeader className="flex flex-row items-center space-x-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500">
                <Award className="w-8 h-8 text-white" />
              </div>
              <div>
                <CardTitle>View Your Impact Journey</CardTitle>
                <CardDescription>Track your badges, achievements, and volunteer story</CardDescription>
              </div>
            </CardHeader>
          </Card>
          <Card className="cursor-pointer hover:shadow-xl transition-all duration-300 border-0 shadow-lg border-2 border-green-300 hover:border-blue-400" onClick={() => navigate("/dashboard/volunteer/communities")}>
            <CardHeader className="flex flex-row items-center space-x-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-blue-400 to-cyan-500">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div>
                <CardTitle>Join Volunteer Communities</CardTitle>
                <CardDescription>Connect, share stories, and grow with fellow volunteers</CardDescription>
              </div>
            </CardHeader>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default VolunteerDashboard;
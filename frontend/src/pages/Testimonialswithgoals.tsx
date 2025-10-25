import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Heart, 
  Users, 
  TrendingUp, 
  HandHeart, 
  Building2, 
  Coins, 
  ArrowRight,
  Target,
  Shield,
  Globe,
  Lightbulb,
  BookOpen,
  PlayCircle,
  Star,
  Award,
  Clock,
  CheckCircle,
  X,
  TargetIcon,
  Leaf,
  Zap,
  Globe2,
  Scale,
  Building,
  Users2,
  BookOpenCheck
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import communityImg from "@/assets/community.jpg";
import volunteerImg from "@/assets/volunteer.jpg";
import donateImg from "@/assets/donate.jpg";

// Circular Goals Section Component
const SustainableGoalsSection = () => {
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const ringRef = useRef(null);

  const goals = [
    { id: 1, number: "01", title: "BREAKING", description: "Break barriers and create new opportunities for underserved communities through innovative solutions." },
    { id: 2, number: "02", title: "SERVICES", description: "Provide essential services and support systems to empower communities and individuals in need." },
    { id: 3, number: "03", title: "DRAWER", description: "Draw out hidden potential and talents through education, mentorship, and skill development programs." },
    { id: 4, number: "04", title: "FUNCTIONAL", description: "Build functional, sustainable systems that create lasting impact and positive change." },
    { id: 5, number: "05", title: "GREATLY FINALLY", description: "Achieve significant, long-term transformations through dedicated efforts and strategic partnerships." },
    { id: 6, number: "06", title: "EXCELLENT", description: "Strive for excellence in all our initiatives, ensuring quality and measurable impact." },
    { id: 7, number: "07", title: "RESPONSIBLE", description: "Promote responsible practices and ethical standards in all community engagements." },
    { id: 8, number: "08", title: "SUPERMANUAL", description: "Go beyond manual efforts with super-powered initiatives that maximize efficiency and reach." },
    { id: 9, number: "09", title: "CERTIFIED", description: "Ensure all programs are certified and meet international standards of quality and impact." },
    { id: 10, number: "10", title: "HIGHER", description: "Reach higher goals and aspirations through continuous improvement and innovation." },
    { id: 11, number: "11", title: "NON-CHARGED", description: "Provide free, accessible services to ensure no one is left behind due to financial constraints." }
  ];

  const handleGoalClick = (goal) => {
    setSelectedGoal(goal);
    setIsModalOpen(true);
  };

  const handleRegister = () => {
    setIsModalOpen(false);
    // Navigate to registration page
    navigate("/page/auth/role-selection?mode=signup");
  };

  // Calculate positions for circular layout
  const getGoalPosition = (index, total) => {
    const angle = (index / total) * 2 * Math.PI - Math.PI / 2; // Start from top
    const radius = 200; // Increased radius for better spacing
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius
    };
  };

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 mix-blend-overlay"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-black mb-6 text-white tracking-tight">
            SUSTAINABLE DEVELOPMENT
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-8"></div>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left Side - Circular Ring */}
          <div className="lg:w-1/2 flex justify-center">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              transition={{ duration: 1, type: "spring" }}
              viewport={{ once: true }}
              className="relative w-96 h-96"
            >
              {/* Outer Spinning Ring */}
              <motion.div
                ref={ringRef}
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-4 border-blue-500/20 rounded-full"
              >
                {/* Decorative elements on the ring */}
                {[...Array(12)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-3 h-3 bg-blue-500 rounded-full"
                    style={{
                      left: '50%',
                      top: '0%',
                      transform: `rotate(${i * 30}deg) translateX(190px)`,
                    }}
                  />
                ))}
              </motion.div>

              {/* Middle Ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute inset-8 border-2 border-purple-500/30 rounded-full"
              />

              {/* Inner Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute inset-16 border border-green-500/20 rounded-full"
              />

              {/* Center Content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: 0.5, type: "spring" }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <TargetIcon className="w-16 h-16 text-blue-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-white">Global Goals</h3>
                  <p className="text-blue-300 text-sm">11 Objectives</p>
                </motion.div>
              </div>

              {/* Goal Items Around the Circle */}
              {goals.map((goal, index) => {
                const position = getGoalPosition(index, goals.length);
                return (
                  <motion.button
                    key={goal.id}
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ delay: index * 0.1, type: "spring" }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleGoalClick(goal)}
                    className="absolute w-24 h-24 flex items-center justify-center bg-slate-800/80 backdrop-blur-sm border border-slate-600 rounded-lg shadow-lg hover:shadow-xl hover:border-blue-500 transition-all duration-300 group"
                    style={{
                      left: `calc(50% + ${position.x}px)`,
                      top: `calc(50% + ${position.y}px)`,
                      transform: 'translate(-50%, -50%)'
                    }}
                  >
                    <div className="text-center">
                      <div className="text-xs text-blue-400 font-mono mb-1">
                        {goal.number}
                      </div>
                      <div className="text-white font-bold text-sm leading-tight group-hover:text-blue-300 transition-colors">
                        {goal.title}
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>
          </div>

          {/* Right Side - Content */}
          <div className="lg:w-1/2 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Pick your goals, make your impact.
              </h3>
              <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                Our catalog is aligned with UN-SDGs. By volunteering with us, you become part of the global movement to make our planet better.
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { icon: Leaf, text: "Environmental" },
                  { icon: Users2, text: "Social" },
                  { icon: Building, text: "Economic" },
                  { icon: Scale, text: "Governance" }
                ].map((item, index) => (
                  <motion.div
                    key={item.text}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg"
                  >
                    <item.icon className="w-5 h-5 text-green-400" />
                    <span className="text-white text-sm font-medium">{item.text}</span>
                  </motion.div>
                ))}
              </div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                  onClick={() => navigate("/auth/role-selection?mode=signup")}
                >
                  Get Started
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Goal Detail Modal */}
      <AnimatePresence>
        {isModalOpen && selectedGoal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              className="bg-slate-800 rounded-2xl p-8 max-w-md w-full mx-auto border border-slate-600 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="text-blue-400 font-mono text-sm mb-2">
                    {selectedGoal.number}
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    {selectedGoal.title}
                  </h3>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsModalOpen(false)}
                  className="text-slate-400 hover:text-white hover:bg-slate-700"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <p className="text-slate-300 mb-8 leading-relaxed">
                {selectedGoal.description}
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm text-slate-400">
                  <TargetIcon className="w-4 h-4" />
                  <span>Aligned with UN Sustainable Development Goals</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-400">
                  <Users className="w-4 h-4" />
                  <span>Join 50K+ volunteers making impact</span>
                </div>
              </div>

              <div className="flex gap-3 mt-8">
                <Button
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-6 font-semibold"
                  onClick={handleRegister}
                >
                  Register Now
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 border-slate-600 text-slate-300 hover:bg-slate-700 py-6"
                  onClick={() => setIsModalOpen(false)}
                >
                  Learn More
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

// Updated Testimonials Section to include the new Sustainable Goals section
const TestimonialsWithGoals = () => {
  const navigate = useNavigate();
  
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Regular Volunteer",
      content: "This platform transformed how I contribute to my community. The badge system keeps me motivated!",
      rating: 5
    },
    {
      name: "Mike Rodriguez",
      role: "NGO Director",
      content: "We've doubled our volunteer engagement since joining. The management tools are incredible.",
      rating: 5
    },
    {
      name: "Emily Watson",
      role: "Corporate Donor",
      content: "Transparent impact tracking made our corporate social responsibility program so much more effective.",
      rating: 4
    }
  ];

  return (
    <>
      {/* Sustainable Goals Section */}
      <SustainableGoalsSection />

      {/* Original Testimonials Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">What People Say</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Hear from our community of volunteers, donors, and partners
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="p-6 rounded-xl bg-card shadow-lg hover:shadow-xl transition-all duration-300 border"
              >
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < testimonial.rating
                          ? "text-yellow-400 fill-current"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic">"{testimonial.content}"</p>
                <div>
                  <div className="font-bold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

// Update your main LandingPage component to use the new section
// Replace the existing Testimonials section with:
// <TestimonialsWithGoals />
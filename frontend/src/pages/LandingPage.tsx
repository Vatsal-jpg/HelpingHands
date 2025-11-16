import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useScroll, useTransform, useSpring, useInView } from "framer-motion";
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
  Mail, 
  Home 
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import communityImg from "@/assets/community.jpg";
import volunteerImg from "@/assets/volunteer.jpg";
import donateImg from "@/assets/donate.jpg";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// GSAP What We Do Section - FIXED VERSION
const GSAPWhatWeDoSection = () => {
  const sectionRef = useRef(null);
  const servicesRef = useRef([]);

  const services = [
    {
      title: "Volunteer Matching",
      description: "Connect volunteers with organizations that need their specific skills and availability.",
      features: ["Skill-based matching", "Flexible scheduling", "Local & remote opportunities"]
    },
    {
      title: "Donation Platform",
      description: "Secure and transparent donation system with real-time impact tracking.",
      features: ["100% transparency", "Tax receipts", "Impact reports"]
    },
    {
      title: "NGO Support",
      description: "Tools and resources for organizations to manage volunteers and campaigns effectively.",
      features: ["Campaign management", "Volunteer coordination", "Analytics dashboard"]
    },
    {
      title: "Impact Analytics",
      description: "Comprehensive tracking and reporting of social impact metrics.",
      features: ["Real-time metrics", "Impact visualization", "Progress tracking"]
    },
    {
      title: "Community Building",
      description: "Foster connections and collaborations between like-minded changemakers.",
      features: ["Networking events", "Collaborative projects", "Knowledge sharing"]
    },
    {
      title: "Impact Certification",
      description: "Recognize and certify the social impact created by volunteers and organizations.",
      features: ["Digital badges", "Verified impact", "Professional recognition"]
    }
  ];

  useEffect(() => {
    if (!sectionRef.current) return;

    // Register ScrollTrigger
    if (typeof window !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
    }

    const ctx = gsap.context(() => {
      // Make sure content is visible immediately
      gsap.set(".service-card, .section-header h2, .section-header p", {
        opacity: 1,
        y: 0
      });

      // Section header animation
      gsap.from(".section-header h2", {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".section-header",
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });

      gsap.from(".section-header p", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".section-header",
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });

      // Service cards animation
      servicesRef.current.forEach((serviceEl, index) => {
        if (!serviceEl) return;

        // Make card visible immediately
        gsap.set(serviceEl, { opacity: 1, y: 0 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: serviceEl,
            start: "top 85%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        });

        tl.from(serviceEl, {
          y: 100,
          opacity: 0,
          duration: 1,
          ease: "power3.out"
        })
        .from(serviceEl.querySelector('.service-title'), {
          y: 50,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out"
        }, "-=0.5")
        .from(serviceEl.querySelector('.service-description'), {
          y: 30,
          opacity: 0,
          duration: 0.6,
          ease: "power2.out"
        }, "-=0.3")
        .from(serviceEl.querySelectorAll('.feature-tag'), {
          scale: 0,
          opacity: 0,
          duration: 0.4,
          stagger: 0.1,
          ease: "back.out(1.7)"
        }, "-=0.2");

        // Hover animations
        serviceEl.addEventListener('mouseenter', () => {
          gsap.to(serviceEl, {
            y: -10,
            duration: 0.3,
            ease: "power2.out"
          });
          gsap.to(serviceEl.querySelector('.service-icon'), {
            rotation: 360,
            scale: 1.2,
            duration: 0.6,
            ease: "back.out(1.7)"
          });
        });

        serviceEl.addEventListener('mouseleave', () => {
          gsap.to(serviceEl, {
            y: 0,
            duration: 0.3,
            ease: "power2.out"
          });
          gsap.to(serviceEl.querySelector('.service-icon'), {
            rotation: 0,
            scale: 1,
            duration: 0.4,
            ease: "power2.out"
          });
        });
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const addToRefs = (el) => {
    if (el && !servicesRef.current.includes(el)) {
      servicesRef.current.push(el);
    }
  };

  const getServiceIcon = (index) => {
    const icons = ["👥", "💰", "🏢", "📊", "🌐", "🏅"];
    return icons[index] || "✨";
  };

  return (
    <section 
      ref={sectionRef}
      id="what-we-do" 
      className="relative py-20 bg-gradient-to-br from-gray-50 to-white overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-green-200/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/2 w-80 h-80 bg-purple-200/20 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header - Make sure it's visible */}
        <div className="section-header text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 opacity-100">
            What We Do
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto opacity-100">
            Our comprehensive platform connects all stakeholders in the social impact ecosystem
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <div
              key={service.title}
              ref={addToRefs}
              className="service-card bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl border border-gray-100 transition-all duration-300 group cursor-pointer opacity-100"
            >
              {/* Service Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="service-icon text-4xl mb-4 transition-transform duration-300">
                  {getServiceIcon(index)}
                </div>
                <div className="service-number text-sm font-bold text-gray-400 bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center">
                  {String(index + 1).padStart(2, '0')}
                </div>
              </div>

              {/* Service Content */}
              <h3 className="service-title text-xl font-bold mb-3 text-gray-900 group-hover:text-green-600 transition-colors duration-300 opacity-100">
                {service.title}
              </h3>
              
              <p className="service-description text-gray-600 mb-4 leading-relaxed opacity-100">
                {service.description}
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-2">
                {service.features.map((feature, featureIndex) => (
                  <span
                    key={feature}
                    className="feature-tag px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm font-medium border border-green-100 opacity-100"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              {/* Hover Indicator */}
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex items-center text-green-600 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Learn more
                  <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Section Footer */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4 text-gray-900">
              Ready to Get Started?
            </h3>
            <p className="text-gray-600 mb-6">
              Join our platform and start making a difference today
            </p>
            <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300 transform hover:scale-105 active:scale-95">
              Explore All Features
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

// Main Landing Page Component
const LandingPage = () => {
  const navigate = useNavigate();
  const [displayText, setDisplayText] = useState("");
  const fullText = "Together We Make a Difference";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const stats = [
  { icon: Users, value: "50K+", label: "Active Volunteers", color: "from-green-500 to-emerald-500" },
  { icon: Heart, value: "1M+", label: "Lives Impacted", color: "from-green-500 to-emerald-500" },
  { icon: TrendingUp, value: "$5M+", label: "Funds Raised", color: "from-green-500 to-emerald-500" },
  { icon: Building2, value: "500+", label: "Partner NGOs", color: "from-green-500 to-emerald-500" },
];

  const categories = [
    {
      title: "Volunteer",
      description: "Join events, make an impact, earn badges and recognition",
      image: volunteerImg,
      path: "/auth/role-selection?mode=signup&role=volunteer",
      icon: HandHeart,
    },
    {
      title: "Donate",
      description: "Support causes you care about and track your impact",
      image: donateImg,
      path: "/donate",
      icon: Coins,
    },
    {
      title: "Create Impact",
      description: "NGOs and companies can create campaigns and programs",
      image: communityImg,
      path: "/auth/role-selection?mode=signup&role=ngo",
      icon: Building2,
    },
  ];

  const aboutFeatures = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To create a world where everyone has the opportunity to make a positive impact through accessible volunteering and donation platforms.",
      color: "text-blue-500"
    },
    {
      icon: Shield,
      title: "Trust & Transparency",
      description: "Every donation and volunteer hour is tracked and verified, ensuring complete transparency in our impact measurement.",
      color: "text-green-500"
    },
    {
      icon: Globe,
      title: "Global Community",
      description: "Connecting people across borders to create meaningful change in communities worldwide.",
      color: "text-purple-500"
    },
    {
      icon: Lightbulb,
      title: "Innovation Driven",
      description: "Leveraging technology to make social impact more accessible, measurable, and rewarding for everyone involved.",
      color: "text-yellow-500"
    }
  ];

  const guideSteps = [
    {
      step: "01",
      icon: BookOpen,
      title: "Sign Up & Choose Role",
      description: "Create your account as a volunteer, donor, or organization. Tell us about your interests and skills.",
      duration: "2 min"
    },
    {
      step: "02",
      icon: Target,
      title: "Explore Opportunities",
      description: "Browse through verified volunteering events, donation campaigns, and impact projects that match your interests.",
      duration: "5 min"
    },
    {
      step: "03",
      icon: PlayCircle,
      title: "Take Action",
      description: "Join events, make donations, or create campaigns. Every action counts towards making a difference.",
      duration: "Varies"
    },
    {
      step: "04",
      icon: Award,
      title: "Track Your Impact",
      description: "Monitor your progress, earn badges, and see the real-world impact of your contributions.",
      duration: "Ongoing"
    }
  ];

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
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section - Normal static section with video */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Video Background with Overlay */}
        <div className="absolute inset-0 w-full h-full">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="/hero-video.mp4" type="video/mp4" />
            {/* Fallback if video doesn't load */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600"></div>
          </video>
          {/* Overlay for better text readability */}
          <div className="absolute inset-0 bg-black/10"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              {displayText}
              <span className="animate-pulse">|</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto backdrop-blur-sm bg-black/20 rounded-lg p-4">
              Empowering communities through meaningful connections between volunteers, donors, and organizations
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-black hover:bg-white/90 px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                onClick={() => navigate("/auth/role-selection?mode=signup")}
              >
                Get Started
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
             <Button
  size="lg"
  variant="outline"
  className="bg-white text-gray-800 border-2 border-gray-200 hover:bg-green-500 hover:text-white hover:border-green-500 active:bg-green-600 active:border-green-600 active:scale-95 transform transition-all duration-200 shadow-sm hover:shadow-lg font-bold px-8 py-6 text-lg"
  onClick={() => navigate("/auth/role-selection?mode=login")}
>
  Donate Now
</Button>
           <Button
  size="lg"
  variant="outline"
  className="bg-white text-gray-700 border-2 border-gray-200 hover:bg-green-500 hover:text-white hover:border-green-500 active:bg-green-600 active:scale-95 transition-all duration-200 px-8 py-6 text-lg font-semibold"
  onClick={() => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  }}
>
  Learn More
</Button>

            </div>
          </motion.div>
        </div>

        {/* Wave Animation at Bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-24 overflow-hidden">
          <svg
            className="w-full h-full"
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
          >
            <motion.path
              animate={{
                d: [
                  "M0,50 Q360,0 720,50 T1440,50 L1440,100 L0,100 Z",
                  "M0,50 Q360,100 720,50 T1440,50 L1440,100 L0,100 Z",
                  "M0,50 Q360,0 720,50 T1440,50 L1440,100 L0,100 Z",
                ],
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              fill="white"
              opacity="0.3"
            />
          </svg>
        </div>
      </section>

     <section className="py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
  {/* Animated background elements */}
  <div className="absolute inset-0 opacity-5">
    <div className="absolute top-10 left-10 w-72 h-72 bg-green-400 rounded-full blur-3xl animate-pulse"></div>
    <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-400 rounded-full blur-3xl animate-pulse delay-1000"></div>
  </div>

  <div className="container mx-auto px-4 relative z-10">
    {/* Section header */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="text-center mb-16"
    >
      <h2 className="text-5xl font-bold text-gray-900 mb-4">
        Making a <span className="text-green-600">Real Difference</span>
      </h2>
      <p className="text-xl text-gray-600 max-w-2xl mx-auto">
        Together, we're creating lasting change in communities around the world
      </p>
    </motion.div>

    {/* Animated stats grid */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ 
            delay: index * 0.2,
            type: "spring",
            stiffness: 100,
            damping: 12
          }}
          viewport={{ once: true, margin: "-50px" }}
          whileHover={{ 
            scale: 1.02,
            y: -5,
            transition: { type: "spring", stiffness: 300 }
          }}
          className="relative group"
        >
          {/* Main card */}
          <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100 relative overflow-hidden">
            {/* Gradient accent */}
            <div className={`absolute top-0 left-0 w-2 h-full bg-gradient-to-b ${stat.color}`}></div>
            
            {/* Hover effect overlay */}
            <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
            
            <div className="flex items-center space-x-6">
              {/* Icon with gradient background */}
              <div className={`p-4 rounded-2xl bg-gradient-to-br ${stat.color} shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              
              {/* Content */}
              <div className="flex-1">
                <div className="text-4xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600 font-semibold text-lg">{stat.label}</div>
              </div>
            </div>

            {/* Progress bar animation */}
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              transition={{ delay: index * 0.2 + 0.5, duration: 1.5, ease: "easeOut" }}
              viewport={{ once: true }}
              className={`h-1 bg-gradient-to-r ${stat.color} rounded-full mt-4`}
            />
          </div>
        </motion.div>
      ))}
    </div>

    {/* Floating elements */}
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.6 }}
      viewport={{ once: true }}
      className="text-center mt-12"
    >
      <div className="inline-flex items-center space-x-2 bg-green-50 rounded-full px-6 py-3 border border-green-200">
        <Heart className="w-5 h-5 text-green-600" />
        <span className="text-green-700 font-semibold">Join us in making a difference today!</span>
      </div>
    </motion.div>
  </div>
</section>

   {/* About Section - Modern Layout with Auto-Sliding Carousel */}
<section id="about" className="py-20 bg-gray-50">
  <div className="container mx-auto px-4">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="text-center mb-16"
    >
      <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
        About Our Mission
      </h2>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto">
        We believe in the power of collective action to create lasting change in communities around the world.
      </p>
    </motion.div>

    <div className="grid lg:grid-cols-2 gap-12 items-center">
      {/* Left Side - Auto-Sliding Image Carousel */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="relative"
      >
        {/* Window Frame */}
        <div className="relative rounded-2xl overflow-hidden shadow-2xl border-8 border-white bg-white">
          {/* Image Carousel Container */}
          <div className="relative h-96 md:h-[500px] overflow-hidden">
            {/* Auto-sliding Images */}
            <motion.div
              className="flex h-full"
              animate={{ x: ["0%", "-100%", "-200%", "0%"] }}
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {/* Image 1 */}
              <div className="w-full h-full flex-shrink-0">
                <img 
                  src="about1.png" 
                  alt="Community volunteering" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                  <p className="text-white font-semibold text-lg">Community Volunteering</p>
                </div>
              </div>
              
              {/* Image 2 */}
              <div className="w-full h-full flex-shrink-0">
                <img 
                  src="about2.png" 
                  alt="Team collaboration" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                  <p className="text-white font-semibold text-lg"></p>
                </div>
              </div>
              
              {/* Image 3 */}
              <div className="w-full h-full flex-shrink-0">
                <img 
                  src="about3.png" 
                  alt="Impact measurement" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                  <p className="text-white font-semibold text-lg"></p>
                </div>
              </div>
            </motion.div>
          </div>
          
          {/* Window Controls */}
          <div className="absolute top-4 left-4 flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>

          {/* Carousel Indicators */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {[0, 1, 2].map((index) => (
              <motion.div
                key={index}
                className="w-2 h-2 bg-white/80 rounded-full cursor-pointer"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 1, 0.5]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  delay: index * 4
                }}
              />
            ))}
          </div>
        </div>

        {/* Floating Elements */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          viewport={{ once: true }}
          className="absolute -top-4 -right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-10"
        >
          <span className="font-semibold">Making Impact</span>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          viewport={{ once: true }}
          className="absolute -bottom-4 -left-4 bg-blue-500 text-white px-4 py-2 rounded-lg shadow-lg z-10"
        >
          <span className="font-semibold">Since 2015</span>
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-green-500"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          viewport={{ once: true }}
        />
      </motion.div>

      {/* Right Side - Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {aboutFeatures.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            viewport={{ once: true }}
            whileHover={{ 
              y: -8,
              scale: 1.02,
              transition: { type: "spring", stiffness: 300 }
            }}
            className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl border border-gray-100 transition-all duration-300 group"
          >
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
              <feature.icon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-green-600 transition-colors duration-300">
              {feature.title}
            </h3>
            <p className="text-gray-600 leading-relaxed">
              {feature.description}
            </p>
            
            {/* Hover line effect */}
            <motion.div
              initial={{ width: 0 }}
              whileHover={{ width: "100%" }}
              className="h-1 bg-gradient-to-r from-blue-500 to-green-500 rounded-full mt-4"
            />
          </motion.div>
        ))}
      </div>
    </div>

    {/* Stats Bar */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      viewport={{ once: true }}
      className="mt-16 bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { number: "50K+", label: "Volunteers" },
          { number: "100+", label: "Countries" },
          { number: "$10M+", label: "Funds Raised" },
          { number: "1M+", label: "Lives Impacted" }
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 + index * 0.1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <motion.div
              className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent mb-2"
              animate={{ 
                scale: [1, 1.1, 1],
                transition: { duration: 2, repeat: Infinity, delay: index * 0.5 }
              }}
            >
              {stat.number}
            </motion.div>
            <div className="text-gray-600 font-semibold">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  </div>
</section>
    {/* Guide Section - Modern & Attractive */}
<section id="guide" className="py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
  {/* Animated Background */}
  <div className="absolute inset-0">
    <div className="absolute top-0 left-0 w-72 h-72 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
    <div className="absolute top-0 right-0 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
    <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-500"></div>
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
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring" }}
        viewport={{ once: true }}
        className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full mb-4"
      >
        <PlayCircle className="w-5 h-5" />
        <span className="font-semibold">Simple Process</span>
      </motion.div>
      <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
        How It Works
      </h2>
      <p className="text-xl text-gray-600 max-w-2xl mx-auto">
        Start making a difference in just 4 simple steps
      </p>
    </motion.div>

    {/* Steps Grid */}
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
      {guideSteps.map((step, index) => (
        <motion.div
          key={step.step}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ 
            delay: index * 0.2,
            type: "spring",
            stiffness: 100
          }}
          viewport={{ once: true }}
          whileHover={{ 
            y: -10,
            scale: 1.02,
            transition: { type: "spring", stiffness: 400 }
          }}
          className="relative group"
        >
          {/* Card */}
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl border border-gray-100 transition-all duration-500 h-full flex flex-col relative overflow-hidden">
            {/* Gradient Overlay on Hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            {/* Step Indicator */}
            <div className="flex items-center justify-between mb-6">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: index * 0.2 + 0.1, type: "spring" }}
                viewport={{ once: true }}
                className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:scale-110 transition-transform duration-300"
              >
                {step.step}
              </motion.div>
              
              {/* Animated Icon */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                transition={{ delay: index * 0.2 + 0.2, type: "spring" }}
                viewport={{ once: true }}
                className="p-3 bg-gradient-to-br from-green-50 to-blue-50 rounded-xl group-hover:from-green-100 group-hover:to-blue-100 transition-colors duration-300"
              >
                <motion.div
                  whileHover={{ 
                    scale: 1.2,
                    rotate: 360,
                    transition: { duration: 0.5 }
                  }}
                >
                  <step.icon className="w-6 h-6 text-green-600" />
                </motion.div>
              </motion.div>
            </div>

            {/* Content */}
            <motion.h3
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: index * 0.2 + 0.3 }}
              viewport={{ once: true }}
              className="text-xl font-bold mb-3 text-gray-900 group-hover:text-green-600 transition-colors duration-300"
            >
              {step.title}
            </motion.h3>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: index * 0.2 + 0.4 }}
              viewport={{ once: true }}
              className="text-gray-600 mb-4 flex-grow leading-relaxed"
            >
              {step.description}
            </motion.p>

            {/* Duration & Progress */}
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              whileInView={{ opacity: 1, width: "100%" }}
              transition={{ delay: index * 0.2 + 0.5, duration: 0.8 }}
              viewport={{ once: true }}
              className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100"
            >
              <div className="flex items-center text-green-600 font-semibold text-sm">
                <Clock className="w-4 h-4 mr-2" />
                {step.duration}
              </div>
              
              {/* Progress Dot */}
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.7, 1, 0.7]
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  delay: index * 0.5
                }}
                className="w-3 h-3 bg-green-500 rounded-full"
              />
            </motion.div>

            {/* Shine Effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          </div>

          {/* Connection Line (for desktop) */}
          {index < guideSteps.length - 1 && (
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ delay: index * 0.2 + 0.6, duration: 0.5 }}
              viewport={{ once: true }}
              className="hidden lg:block absolute -right-3 top-1/2 w-6 h-0.5 bg-gradient-to-r from-green-500 to-blue-500 transform -translate-y-1/2 z-20"
              style={{ originX: 0 }}
            >
              <motion.div
                animate={{ 
                  x: [-10, 10, -10] 
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity 
                }}
                className="w-2 h-2 bg-green-500 rounded-full absolute -right-1 -top-1"
              />
            </motion.div>
          )}
        </motion.div>
      ))}
    </div>

    {/* CTA Section */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
      viewport={{ once: true }}
      className="text-center mt-16"
    >
      <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 max-w-2xl mx-auto">
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          viewport={{ once: true }}
          className="text-2xl font-bold mb-4 text-gray-900"
        >
          Ready to Begin Your Journey?
        </motion.h3>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          viewport={{ once: true }}
          className="text-gray-600 mb-6"
        >
          Join thousands of volunteers making a difference every day
        </motion.p>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button
            size="lg"
            className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 group"
          >
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-flex items-center"
            >
              Get Started Now
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </motion.span>
          </Button>
        </motion.div>
      </div>
    </motion.div>
  </div>
</section>
{/* Sports Section - Athlete Spotlight */}
<section id="sports" className="py-20 bg-white relative overflow-hidden">
  {/* Background Elements */}
  <div className="absolute inset-0 opacity-5">
    <div className="absolute top-10 left-10 w-72 h-72 bg-green-200 rounded-full blur-3xl"></div>
    <div className="absolute bottom-10 right-10 w-96 h-96 bg-green-100 rounded-full blur-3xl"></div>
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
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring" }}
        viewport={{ once: true }}
        className="inline-flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-full mb-4"
      >
        <Award className="w-5 h-5" />
        <span className="font-semibold">Indian Athlete Spotlight</span>
      </motion.div>
      <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
        Supporting Indian Champions
      </h2>
      <p className="text-xl text-gray-600 max-w-2xl mx-auto">
        Meet the inspiring Indian athletes making a difference both on and off the field
      </p>
    </motion.div>

    {/* Athletes Grid */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
      {/* Athlete 1 - Swimmer */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: "spring" }}
        viewport={{ once: true }}
        className="h-[550px] [perspective:1000px]"
      >
        <div 
          className="relative w-full h-full transition-all duration-500 [transform-style:preserve-3d] cursor-pointer"
          onClick={(e) => {
            const card = e.currentTarget;
            card.style.transform = card.style.transform === 'rotateY(180deg)' 
              ? 'rotateY(0deg)' 
              : 'rotateY(180deg)';
          }}
        >
          {/* Front of Card */}
          <div className="absolute inset-0 [backface-visibility:hidden] bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
            {/* Square Photo Section */}
            <div className="h-64 bg-gray-100 relative overflow-hidden">
              <img 
                src="/sports-swimmer.jpg" 
                alt="Priya Sharma - Swimmer"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                <span className="text-white text-sm font-semibold">Swimming</span>
              </div>
            </div>
            
            <div className="p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Priya Sharma</h3>
              <p className="text-green-600 font-semibold mb-4">Asian Games Gold Medalist</p>
              
              <div className="space-y-3 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <Award className="w-4 h-4 mr-2 text-yellow-500" />
                  2x Asian Games Gold
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Target className="w-4 h-4 mr-2 text-green-500" />
                  8 National Records
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Globe className="w-4 h-4 mr-2 text-blue-500" />
                  Commonwealth Games Medalist
                </div>
              </div>

              {/* Donate Button on Front */}
              <div className="mb-4">
                <Button 
                  className="w-full bg-green-600 hover:bg-green-700 text-white h-12 text-base font-semibold"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate("/donate?athlete=priya-sharma");
                  }}
                >
                  <Heart className="w-5 h-5 mr-2" />
                  Donate Now
                  <span className="ml-2 bg-white/20 px-2 py-1 rounded text-sm">247</span>
                </Button>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="text-sm text-gray-500 flex items-center">
                  <span className="animate-pulse">👆</span>
                  <span className="ml-2">Click for story</span>
                </div>
                <div className="text-xs text-gray-400">
                  View story →
                </div>
              </div>
            </div>
          </div>

          {/* Back of Card */}
          <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl shadow-xl border border-green-100 p-6 overflow-y-auto">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Priya's Story</h3>
              <div className="w-12 h-1 bg-green-500 rounded-full mx-auto"></div>
            </div>
            
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              From learning to swim in a local pond in Kerala to winning gold at the Asian Games, 
              Priya's journey is truly inspirational. She now trains young swimmers from rural areas 
              and aims to build proper swimming facilities in villages.
            </p>

            <div className="space-y-3 mb-6">
              <div className="flex items-center text-sm text-gray-700 bg-white rounded-lg p-3 border border-green-100">
                <Heart className="w-4 h-4 mr-3 text-red-500" />
                <div>
                  <div className="font-semibold">Mission</div>
                  <div className="text-gray-600">Swimming training for 5,000 rural kids</div>
                </div>
              </div>
              <div className="flex items-center text-sm text-gray-700 bg-white rounded-lg p-3 border border-green-100">
                <Target className="w-4 h-4 mr-3 text-green-500" />
                <div>
                  <div className="font-semibold">Goal</div>
                  <div className="text-gray-600">₹25 lakhs for village pools</div>
                </div>
              </div>
              <div className="flex items-center text-sm text-gray-700 bg-white rounded-lg p-3 border border-green-100">
                <Mail className="w-4 h-4 mr-3 text-blue-500" />
                <div>
                  <div className="font-semibold">Contact</div>
                  <div className="text-gray-600">priya.sharma@example.com</div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Button 
                className="w-full bg-green-600 hover:bg-green-700 text-white h-12 text-base font-semibold"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate("/donate?athlete=priya-sharma");
                }}
              >
                <Heart className="w-5 h-5 mr-2" />
                Support Priya's Mission
              </Button>
              <Button 
                variant="outline" 
                className="w-full border-green-300 text-green-600 hover:bg-green-50 h-10"
                onClick={(e) => e.stopPropagation()}
              >
                Contact Priya
              </Button>
              <div className="text-center">
                <button 
                  className="text-green-600 text-sm hover:underline"
                  onClick={(e) => {
                    e.stopPropagation();
                    const card = e.currentTarget.closest('[style*="transform"]');
                    if (card) {
                      card.style.transform = 'rotateY(0deg)';
                    }
                  }}
                >
                  ← Back to profile
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Athlete 2 - Badminton Player */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, type: "spring" }}
        viewport={{ once: true }}
        className="h-[550px] [perspective:1000px]"
      >
        <div 
          className="relative w-full h-full transition-all duration-500 [transform-style:preserve-3d] cursor-pointer"
          onClick={(e) => {
            const card = e.currentTarget;
            card.style.transform = card.style.transform === 'rotateY(180deg)' 
              ? 'rotateY(0deg)' 
              : 'rotateY(180deg)';
          }}
        >
          {/* Front of Card */}
          <div className="absolute inset-0 [backface-visibility:hidden] bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
            {/* Square Photo Section */}
            <div className="h-64 bg-gray-100 relative overflow-hidden">
              <img 
                src="/sports-badminton.jpg" 
                alt="Rajesh Kumar - Badminton"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                <span className="text-white text-sm font-semibold">Badminton</span>
              </div>
            </div>
            
            <div className="p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Rajesh Kumar</h3>
              <p className="text-green-600 font-semibold mb-4">Commonwealth Games Champion</p>
              
              <div className="space-y-3 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <Award className="w-4 h-4 mr-2 text-yellow-500" />
                  CWG Gold Medalist
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Target className="w-4 h-4 mr-2 text-green-500" />
                  World No. 8 Ranking
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Users className="w-4 h-4 mr-2 text-purple-500" />
                  Arjuna Award Winner
                </div>
              </div>

              {/* Donate Button on Front */}
              <div className="mb-4">
                <Button 
                  className="w-full bg-green-600 hover:bg-green-700 text-white h-12 text-base font-semibold"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate("/donate?athlete=rajesh-kumar");
                  }}
                >
                  <Heart className="w-5 h-5 mr-2" />
                  Donate Now
                  <span className="ml-2 bg-white/20 px-2 py-1 rounded text-sm">189</span>
                </Button>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="text-sm text-gray-500 flex items-center">
                  <span className="animate-pulse">👆</span>
                  <span className="ml-2">Click for story</span>
                </div>
                <div className="text-xs text-gray-400">
                  View story →
                </div>
              </div>
            </div>
          </div>

          {/* Back of Card */}
          <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl shadow-xl border border-green-100 p-6 overflow-y-auto">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
                <Home className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Rajesh's Mission</h3>
              <div className="w-12 h-1 bg-green-500 rounded-full mx-auto"></div>
            </div>
            
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              Hailing from a small town in Hyderabad, Rajesh started playing badminton with borrowed rackets. 
              He now runs "Shuttle Dreams" academy to provide free coaching and equipment to underprivileged children.
            </p>

            <div className="space-y-3 mb-6">
              <div className="flex items-center text-sm text-gray-700 bg-white rounded-lg p-3 border border-green-100">
                <Heart className="w-4 h-4 mr-3 text-red-500" />
                <div>
                  <div className="font-semibold">Mission</div>
                  <div className="text-gray-600">Free badminton coaching for 3,000 kids</div>
                </div>
              </div>
              <div className="flex items-center text-sm text-gray-700 bg-white rounded-lg p-3 border border-green-100">
                <Target className="w-4 h-4 mr-3 text-green-500" />
                <div>
                  <div className="font-semibold">Goal</div>
                  <div className="text-gray-600">₹30 lakhs for equipment & courts</div>
                </div>
              </div>
              <div className="flex items-center text-sm text-gray-700 bg-white rounded-lg p-3 border border-green-100">
                <Mail className="w-4 h-4 mr-3 text-blue-500" />
                <div>
                  <div className="font-semibold">Contact</div>
                  <div className="text-gray-600">rajesh.kumar@example.com</div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Button 
                className="w-full bg-green-600 hover:bg-green-700 text-white h-12 text-base font-semibold"
                onClick={(e) => {
                  e.stopPropagation();
                    navigate("/donate?athlete=rajesh-kumar");
                }}
              >
                <Heart className="w-5 h-5 mr-2" />
                Support Rajesh's Mission
              </Button>
              <Button 
                variant="outline" 
                className="w-full border-green-300 text-green-600 hover:bg-green-50 h-10"
                onClick={(e) => e.stopPropagation()}
              >
                Contact Rajesh
              </Button>
              <div className="text-center">
                <button 
                  className="text-green-600 text-sm hover:underline"
                  onClick={(e) => {
                    e.stopPropagation();
                    const card = e.currentTarget.closest('[style*="transform"]');
                    if (card) {
                      card.style.transform = 'rotateY(0deg)';
                    }
                  }}
                >
                  ← Back to profile
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Athlete 3 - Archer */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, type: "spring" }}
        viewport={{ once: true }}
        className="h-[550px] [perspective:1000px]"
      >
        <div 
          className="relative w-full h-full transition-all duration-500 [transform-style:preserve-3d] cursor-pointer"
          onClick={(e) => {
            const card = e.currentTarget;
            card.style.transform = card.style.transform === 'rotateY(180deg)' 
              ? 'rotateY(0deg)' 
              : 'rotateY(180deg)';
          }}
        >
          {/* Front of Card */}
          <div className="absolute inset-0 [backface-visibility:hidden] bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
            {/* Square Photo Section */}
            <div className="h-64 bg-gray-100 relative overflow-hidden">
              <img 
                src="/sports-archery.jpg" 
                alt="Ananya Patel - Archery"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                <span className="text-white text-sm font-semibold">Archery</span>
              </div>
            </div>
            
            <div className="p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Ananya Patel</h3>
              <p className="text-green-600 font-semibold mb-4">World Cup Gold Medalist</p>
              
              <div className="space-y-3 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <Award className="w-4 h-4 mr-2 text-yellow-500" />
                  3x World Cup Gold
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Target className="w-4 h-4 mr-2 text-green-500" />
                  Asian Championship Record
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Star className="w-4 h-4 mr-2 text-blue-500" />
                  Khel Ratna Awardee
                </div>
              </div>

              {/* Donate Button on Front */}
              <div className="mb-4">
                <Button 
                  className="w-full bg-green-600 hover:bg-green-700 text-white h-12 text-base font-semibold"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate("/donate?athlete=ananya-patel");
                  }}
                >
                  <Heart className="w-5 h-5 mr-2" />
                  Donate Now
                  <span className="ml-2 bg-white/20 px-2 py-1 rounded text-sm">312</span>
                </Button>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="text-sm text-gray-500 flex items-center">
                  <span className="animate-pulse">👆</span>
                  <span className="ml-2">Click for story</span>
                </div>
                <div className="text-xs text-gray-400">
                  View story →
                </div>
              </div>
            </div>
          </div>

          {/* Back of Card */}
          <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl shadow-xl border border-green-100 p-6 overflow-y-auto">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Ananya's Vision</h3>
              <div className="w-12 h-1 bg-green-500 rounded-full mx-auto"></div>
            </div>
            
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              From a remote village in Gujarat to world championships, Ananya's precision and dedication 
              have made her a role model. She focuses on training young girls in archery and promoting 
              sports as a career for women in rural India.
            </p>

            <div className="space-y-3 mb-6">
              <div className="flex items-center text-sm text-gray-700 bg-white rounded-lg p-3 border border-green-100">
                <Heart className="w-4 h-4 mr-3 text-red-500" />
                <div>
                  <div className="font-semibold">Mission</div>
                  <div className="text-gray-600">Archery training for 2,000 rural girls</div>
                </div>
              </div>
              <div className="flex items-center text-sm text-gray-700 bg-white rounded-lg p-3 border border-green-100">
                <Target className="w-4 h-4 mr-3 text-green-500" />
                <div>
                  <div className="font-semibold">Goal</div>
                  <div className="text-gray-600">₹20 lakhs for equipment & coaching</div>
                </div>
              </div>
              <div className="flex items-center text-sm text-gray-700 bg-white rounded-lg p-3 border border-green-100">
                <Mail className="w-4 h-4 mr-3 text-blue-500" />
                <div>
                  <div className="font-semibold">Contact</div>
                  <div className="text-gray-600">ananya.patel@example.com</div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Button 
                className="w-full bg-green-600 hover:bg-green-700 text-white h-12 text-base font-semibold"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate("/donate?athlete=ananya-patel");
                }}
              >
                <Heart className="w-5 h-5 mr-2" />
                Support Ananya's Mission
              </Button>
              <Button 
                variant="outline" 
                className="w-full border-green-300 text-green-600 hover:bg-green-50 h-10"
                onClick={(e) => e.stopPropagation()}
              >
                Contact Ananya
              </Button>
              <div className="text-center">
                <button 
                  className="text-green-600 text-sm hover:underline"
                  onClick={(e) => {
                    e.stopPropagation();
                    const card = e.currentTarget.closest('[style*="transform"]');
                    if (card) {
                      card.style.transform = 'rotateY(0deg)';
                    }
                  }}
                >
                  ← Back to profile
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>

    {/* CTA Section */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
      viewport={{ once: true }}
      className="text-center mt-16"
    >
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-200 max-w-2xl mx-auto">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Support Indian Athletes</h3>
        <p className="text-gray-600 mb-6">
          Your donation helps Indian athletes continue their inspiring work in communities across the country
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Button 
            size="lg" 
            className="bg-green-600 hover:bg-green-700 text-white px-8"
            onClick={() => navigate("/donate")}
          >
            <Heart className="w-5 h-5 mr-2" />
            Donate to All Campaigns
          </Button>
          <Button size="lg" variant="outline" className="border-green-600 text-green-600 hover:bg-green-50">
            Become a Sponsor
          </Button>
        </div>
        
        {/* Athlete Enrollment CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-8 pt-8 border-t border-green-200"
        >
          <h4 className="text-lg font-semibold text-gray-700 mb-4">Are you an athlete with a mission?</h4>
          <Button 
            size="lg" 
            className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white px-8 shadow-lg hover:shadow-xl transition-all duration-300"
            onClick={() => navigate("/auth/signup?role=athlete")}
          >
            <Star className="w-5 h-5 mr-2" />
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-flex items-center"
            >
            Enlist as an Athlete
            <ArrowRight className="ml-2 w-5 h-5" />
            </motion.span>
          </Button>
          <p className="text-sm text-gray-600 mt-3">
            Join our platform and start raising funds for your community initiatives
          </p>
        </motion.div>
      </div>
    </motion.div>
  </div>
</section>

      {/* GSAP What We Do Section */}
      <GSAPWhatWeDoSection />

      {/* Categories Section - Normal static section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4 text-gray-900">How You Can Help</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Choose your path to making a difference in the world
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ 
                  delay: index * 0.2,
                  type: "spring",
                  stiffness: 100
                }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="cursor-pointer group"
                onClick={() => navigate(category.path)}
              >
                <Card className="overflow-hidden border-2 hover:border-green-600 transition-all h-full group-hover:shadow-xl">
                  <div className="h-48 overflow-hidden">
                    <motion.img
                      src={category.image}
                      alt={category.title}
                      className="w-full h-full object-cover transition-transform group-hover:scale-110"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                  <CardContent className="p-6">
                    <category.icon className="w-12 h-12 text-green-600 mb-4" />
                    <h3 className="text-2xl font-bold mb-2 text-gray-900">{category.title}</h3>
                    <p className="text-gray-600 mb-4">{category.description}</p>
                    <motion.div
                      className="flex items-center text-green-600 font-semibold"
                      whileHover={{ x: 5 }}
                    >
                      Get Started <ArrowRight className="ml-2 w-4 h-4" />
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section - Normal static section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">What People Say</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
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
                className="p-6 rounded-xl bg-gray-50 shadow-lg hover:shadow-xl transition-all duration-300 border"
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
                <p className="text-gray-600 mb-6 italic">"{testimonial.content}"</p>
                <div>
                  <div className="font-bold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Normal static section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Make an Impact?</h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Join thousands of volunteers and donors creating positive change every day
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                size="lg"
                className="bg-white text-black hover:bg-white/90 px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                onClick={() => navigate("/auth/role-selection?mode=signup")}
              >
                Join Us Today
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage
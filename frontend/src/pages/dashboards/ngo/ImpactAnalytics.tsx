import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  TrendingUp, Users, Clock, Target, Globe, Heart, Calendar, MapPin, 
  Download, Filter, Award, Star, PieChart, BarChart3, Map, 
  Eye, ArrowUpRight, ArrowDownRight, BarChart, LineChart, PieChart as PieChartIcon
} from "lucide-react";
import DashboardSidebar from "@/components/DashboardSidebar";
import { format } from "date-fns";

// Simple chart components
const BarGraph = ({ data, color = "bg-green-500", height = "h-3" }) => (
  <div className="w-full bg-gray-200 rounded-full">
    <div 
      className={`${color} ${height} rounded-full transition-all duration-500`}
      style={{ width: `${data}%` }}
    />
  </div>
);

const ProgressBar = ({ percentage, color = "bg-green-500" }) => (
  <div className="w-full bg-gray-200 rounded-full h-2">
    <div 
      className={`${color} h-2 rounded-full transition-all duration-500`}
      style={{ width: `${percentage}%` }}
    />
  </div>
);

const SimpleBarChart = ({ data, labels, color = "bg-green-500", title }) => (
  <div className="space-y-4">
    {title && <h4 className="font-semibold text-gray-900">{title}</h4>}
    <div className="flex items-end justify-between gap-2 h-32">
      {data.map((value, index) => (
        <div key={index} className="flex flex-col items-center flex-1">
          <div 
            className={`${color} rounded-t transition-all duration-500 w-full max-w-12`}
            style={{ height: `${(value / Math.max(...data)) * 80}px` }}
          />
          <div className="text-xs text-gray-600 mt-2 text-center">{labels[index]}</div>
          <div className="text-sm font-medium mt-1">{value}</div>
        </div>
      ))}
    </div>
  </div>
);

const SimpleLineChart = ({ data, labels, color = "text-green-500", title }) => (
  <div className="space-y-4">
    {title && <h4 className="font-semibold text-gray-900">{title}</h4>}
    <div className="h-32 relative">
      <svg viewBox={`0 0 ${data.length * 30} 40`} className="w-full h-full">
        <polyline
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={color}
          points={data.map((value, index) => 
            `${index * 30},${40 - (value / Math.max(...data)) * 40}`
          ).join(' ')}
        />
      </svg>
      <div className="flex justify-between text-xs text-gray-600 mt-2">
        {labels.map((label, index) => (
          <div key={index} className="text-center">{label}</div>
        ))}
      </div>
    </div>
  </div>
);

const ImpactAnalytics = () => {
  const [timeRange, setTimeRange] = useState("all");
  const [campaignFilter, setCampaignFilter] = useState("all");
  const [loading, setLoading] = useState(false);
  const [impactData, setImpactData] = useState(null);
  const [activeSection, setActiveSection] = useState("overview");

  // Refs for section navigation
  const sectionRefs = {
    overview: useRef(null),
    campaigns: useRef(null),
    volunteers: useRef(null),
    sdg: useRef(null),
    beneficiaries: useRef(null),
    geography: useRef(null),
    progress: useRef(null)
  };

  // Sidebar links for NGO
  const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/ngo", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "Create Campaign", path: "/dashboard/ngo/create-campaign", icon: <Target className="w-5 h-5" /> },
    { name: "Manage Campaigns", path: "/dashboard/ngo/campaigns", icon: <Calendar className="w-5 h-5" /> },
    { name: "Volunteer Management", path: "/dashboard/ngo/volunteers", icon: <Users className="w-5 h-5" /> },
    { name: "Impact Analytics", path: "/dashboard/ngo/analytics", icon: <BarChart3 className="w-5 h-5" /> },
    { name: "Profile", path: "/dashboard/ngo/profile", icon: <Users className="w-5 h-5" /> },
  ];

  // Navigation sections
  const navigationSections = [
    { id: "overview", label: "Overview", icon: "📊" },
    { id: "campaigns", label: "Campaign Impact", icon: "🎯" },
    { id: "volunteers", label: "Volunteer Analysis", icon: "👥" },
    { id: "sdg", label: "SDG & ESG", icon: "🌍" },
    { id: "beneficiaries", label: "Beneficiary Impact", icon: "❤️" },
    { id: "geography", label: "Geographical Impact", icon: "🗺️" },
    { id: "progress", label: "Progress Over Time", icon: "📈" }
  ];

  // Mock impact data
  useEffect(() => {
    const fetchImpactData = async () => {
      setLoading(true);
      try {
        const mockData = {
          summary: {
            totalCampaigns: 24,
            totalVolunteers: 342,
            totalVolunteerHours: 5280,
            totalFundsRaised: 125001,
            totalBeneficiaries: 8500,
            sdgGoalsAddressed: 8,
            esgDistribution: {
              environment: 35,
              social: 50,
              governance: 15
            }
          },
          campaigns: [
            {
              _id: "1",
              name: "Rural Education Drive",
              startDate: new Date("2024-01-15"),
              endDate: new Date("2024-03-15"),
              mode: "Physical",
              location: "Rural Maharashtra",
              city: "Nashik",
              country: "India",
              volunteersRegistered: 45,
              volunteersAttended: 42,
              beneficiaries: "Students",
              beneficiaryCount: 1200,
              expectedImpact: "Educate 500+ children in remote areas",
              sdgGoals: [4],
              esgPillars: ["Social"],
              feedback: 4.8
            },
            {
              _id: "2",
              name: "Health Awareness Camp",
              startDate: new Date("2024-02-01"),
              endDate: new Date("2024-02-28"),
              mode: "Physical",
              location: "Urban Slums",
              city: "Mumbai",
              country: "India",
              volunteersRegistered: 32,
              volunteersAttended: 30,
              beneficiaries: "Local Community",
              beneficiaryCount: 2500,
              expectedImpact: "Serve 1000+ families with healthcare services",
              sdgGoals: [3],
              esgPillars: ["Social"],
              feedback: 4.6
            },
            {
              _id: "3",
              name: "Digital Literacy Program",
              startDate: new Date("2024-01-20"),
              endDate: new Date("2024-04-20"),
              mode: "Hybrid",
              location: "Community Centers",
              city: "Bangalore",
              country: "India",
              volunteersRegistered: 28,
              volunteersAttended: 25,
              beneficiaries: "Students & Senior Citizens",
              beneficiaryCount: 1800,
              expectedImpact: "Train 2000+ individuals in digital skills",
              sdgGoals: [4, 8],
              esgPillars: ["Social"],
              feedback: 4.9
            }
          ],
          volunteerAnalysis: {
            totalVolunteers: 342,
            averageCampaignsPerVolunteer: 2.3,
            geographicSpread: {
              "Mumbai": 120,
              "Delhi": 85,
              "Bangalore": 78,
              "Chennai": 45,
              "Kolkata": 14
            },
            skillDistribution: {
              "Teaching": 45,
              "Medical": 32,
              "Technical": 67,
              "Construction": 23,
              "Counseling": 28,
              "Art & Culture": 19,
              "Sports": 15,
              "Administrative": 42,
              "Fundraising": 38,
              "Event Management": 33
            },
            topVolunteers: [
              {
                _id: "v1",
                name: "Priya Sharma",
                totalHours: 320,
                campaignsParticipated: 8,
                skills: ["Teaching", "Counseling"],
                joinDate: new Date("2023-06-15")
              },
              {
                _id: "v2",
                name: "Rahul Kumar",
                totalHours: 285,
                campaignsParticipated: 7,
                skills: ["Technical", "Teaching"],
                joinDate: new Date("2023-08-10")
              },
              {
                _id: "v3",
                name: "Ananya Patel",
                totalHours: 420,
                campaignsParticipated: 12,
                skills: ["Medical", "Counseling"],
                joinDate: new Date("2023-03-20")
              }
            ]
          },
          // Add chart data
          charts: {
            volunteerGrowth: [45, 78, 112, 156, 203, 280, 342],
            volunteerGrowthLabels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
            campaignPerformance: [42, 30, 25, 60, 35, 28],
            campaignPerformanceLabels: ["Education", "Health", "Digital", "Environment", "Women", "Children"],
            beneficiaryTrend: [1200, 1800, 2200, 1500, 1800, 2500, 3000],
            beneficiaryTrendLabels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
            sdgCoverage: [60, 45, 50, 25, 30, 15, 40, 55, 20, 35, 50, 20, 55, 25, 40, 30, 15]
          }
        };
        setImpactData(mockData);
      } catch (error) {
        console.error("Error fetching impact data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchImpactData();
  }, []);

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    sectionRefs[sectionId]?.current?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  };

  const handleExportReport = () => {
    const csvContent = [
      ["Impact Analytics Report", "", "", "", `Generated: ${new Date().toLocaleDateString()}`],
      [],
      ["SUMMARY METRICS", "", "", "", ""],
      ["Total Campaigns", impactData?.summary.totalCampaigns],
      ["Total Volunteers", impactData?.summary.totalVolunteers],
      ["Total Volunteer Hours", impactData?.summary.totalVolunteerHours],
      ["Total Funds Raised", `₹${impactData?.summary.totalFundsRaised}`],
      ["Total Beneficiaries", impactData?.summary.totalBeneficiaries],
      ["SDG Goals Addressed", impactData?.summary.sdgGoalsAddressed],
      [],
      ["CAMPAIGN PERFORMANCE", "", "", "", ""],
      ["Campaign Name", "Volunteers", "Beneficiaries", "Location", "Feedback"],
      ...(impactData?.campaigns.map(campaign => [
        campaign.name,
        campaign.volunteersAttended,
        campaign.beneficiaryCount,
        campaign.city,
        campaign.feedback
      ]) || [])
    ].map(row => row.join(",")).join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `impact-analytics-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleExportPDF = () => {
    alert("PDF export functionality would be implemented with a proper PDF generation library");
  };

  if (loading || !impactData) {
    return (
      <div className="flex min-h-screen bg-gradient-to-br from-green-50/50 to-emerald-50/30">
        <DashboardSidebar links={sidebarLinks} role="NGO Manager" />
        <div className="flex-1 p-8 flex items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-green-200 border-t-green-600 rounded-full"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-green-50/50 to-emerald-50/30">
      <DashboardSidebar links={sidebarLinks} role="NGO Manager" />
      
      <div className="flex-1 p-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6"
          >
            <div className="space-y-3">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-3"
              >
                <div className="p-3 bg-green-500 rounded-2xl shadow-lg">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  Impact Analytics
                </h1>
              </motion.div>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-lg text-gray-600 max-w-2xl"
              >
                Comprehensive insights into your social impact and campaign effectiveness
              </motion.p>
            </div>
            
            <div className="flex gap-4">
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="bg-white border-green-200 focus:border-green-400 w-32">
                  <Filter className="w-4 h-4 mr-2 text-green-600" />
                  <SelectValue placeholder="Time Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Time</SelectItem>
                  <SelectItem value="3m">Last 3 Months</SelectItem>
                  <SelectItem value="6m">Last 6 Months</SelectItem>
                  <SelectItem value="1y">Last Year</SelectItem>
                </SelectContent>
              </Select>
              
              <div className="flex gap-2">
                <Button 
                  onClick={handleExportReport}
                  className="bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export CSV
                </Button>
                <Button 
                  onClick={handleExportPDF}
                  variant="outline"
                  className="border-green-600 text-green-600 hover:bg-green-50"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export PDF
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Navigation Shortcuts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap gap-2"
          >
            {navigationSections.map((section) => (
              <Button
                key={section.id}
                variant={activeSection === section.id ? "default" : "outline"}
                className={`${
                  activeSection === section.id 
                    ? "bg-green-600 text-white" 
                    : "border-green-200 text-green-700 hover:bg-green-50"
                } transition-all duration-300`}
                onClick={() => scrollToSection(section.id)}
              >
                <span className="mr-2">{section.icon}</span>
                {section.label}
              </Button>
            ))}
          </motion.div>

          {/* 1. Overview / Summary Metrics */}
          <section ref={sectionRefs.overview} className="scroll-mt-8">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <Card className="border-green-200/50 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-gray-900 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-green-600" />
                    Overview Metrics
                  </CardTitle>
                  <CardDescription>Key performance indicators and impact metrics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { icon: <Target className="w-5 h-5" />, label: "Campaigns", value: impactData.summary.totalCampaigns, change: "+12%" },
                      { icon: <Users className="w-5 h-5" />, label: "Volunteers", value: impactData.summary.totalVolunteers, change: "+8%" },
                      { icon: <Clock className="w-5 h-5" />, label: "Volunteer Hours", value: impactData.summary.totalVolunteerHours, change: "+15%" },
                      { icon: <Heart className="w-5 h-5" />, label: "Funds Raised", value: `₹${(impactData.summary.totalFundsRaised / 1000).toFixed(0)}K`, change: "+22%" },
                      { icon: <Globe className="w-5 h-5" />, label: "Beneficiaries", value: impactData.summary.totalBeneficiaries, change: "+18%" },
                      { icon: <Award className="w-5 h-5" />, label: "SDG Goals", value: impactData.summary.sdgGoalsAddressed, change: "+2" },
                      { icon: <PieChart className="w-5 h-5" />, label: "ESG Coverage", value: "100%", change: "Complete" },
                    ].map((metric, index) => (
                      <motion.div key={metric.label} variants={itemVariants}>
                        <div className="text-center p-4 border border-green-200/50 rounded-lg hover:bg-green-50/50 transition-all duration-300">
                          <div className="flex justify-center mb-2">
                            <div className={`p-2 rounded-lg bg-green-100 text-green-600`}>
                              {metric.icon}
                            </div>
                          </div>
                          <p className="text-2xl font-bold text-gray-900 mb-1">{metric.value}</p>
                          <p className="text-sm text-gray-600 mb-2">{metric.label}</p>
                          <Badge className={`text-xs ${
                            metric.change.includes('+') ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                          }`}>
                            {metric.change.includes('+') ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
                            {metric.change}
                          </Badge>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          {/* 2. Campaign Impact Breakdown */}
          <section ref={sectionRefs.campaigns} className="scroll-mt-8">
            <motion.div variants={itemVariants}>
              <Card className="border-green-200/50 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-gray-900 flex items-center gap-2">
                    <BarChart className="w-5 h-5 text-green-600" />
                    Campaign Impact Breakdown
                  </CardTitle>
                  <CardDescription>Detailed analysis of each campaign's performance and impact</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Campaign Performance Chart */}
                  <SimpleBarChart 
                    data={impactData.charts.campaignPerformance}
                    labels={impactData.charts.campaignPerformanceLabels}
                    color="bg-green-500"
                    title="Campaign Performance by Type"
                  />

                  {/* Campaign Details */}
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-900">Campaign Details</h4>
                    {impactData.campaigns.map((campaign) => (
                      <motion.div
                        key={campaign._id}
                        whileHover={{ scale: 1.01 }}
                        className="p-4 border border-green-200/50 rounded-lg hover:bg-green-50/50 transition-all duration-300"
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="font-semibold text-gray-900">{campaign.name}</h3>
                            <p className="text-sm text-gray-600">
                              {format(campaign.startDate, "MMM d")} - {format(campaign.endDate, "MMM d, yyyy")}
                            </p>
                          </div>
                          <Badge className="bg-green-100 text-green-700">
                            {campaign.mode}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Volunteers:</span>
                              <span className="font-medium">{campaign.volunteersAttended}/{campaign.volunteersRegistered}</span>
                            </div>
                            <ProgressBar percentage={(campaign.volunteersAttended / campaign.volunteersRegistered) * 100} />
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Feedback:</span>
                              <span className="font-medium">{campaign.feedback}/5</span>
                            </div>
                            <ProgressBar percentage={campaign.feedback * 20} color="bg-blue-500" />
                          </div>
                        </div>

                        <div className="flex justify-between items-center text-sm">
                          <span className="text-gray-600">{campaign.beneficiaries}:</span>
                          <span className="font-bold text-green-700">{campaign.beneficiaryCount}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          {/* 3. Volunteer Participation Analysis */}
          <section ref={sectionRefs.volunteers} className="scroll-mt-8">
            <motion.div variants={itemVariants}>
              <Card className="border-green-200/50 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-gray-900 flex items-center gap-2">
                    <Users className="w-5 h-5 text-green-600" />
                    Volunteer Participation Analysis
                  </CardTitle>
                  <CardDescription>Analysis of volunteer engagement and contributions</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Volunteer Growth Chart */}
                  <SimpleLineChart 
                    data={impactData.charts.volunteerGrowth}
                    labels={impactData.charts.volunteerGrowthLabels}
                    color="text-green-500"
                    title="Volunteer Growth Over Time"
                  />

                  {/* Top Volunteers */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Top 5 Most Active Volunteers</h4>
                    <div className="space-y-3">
                      {impactData.volunteerAnalysis.topVolunteers.map((volunteer, index) => (
                        <motion.div
                          key={volunteer._id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center justify-between p-3 border border-green-200/50 rounded-lg hover:bg-green-50/50 transition-all duration-300"
                        >
                          <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10">
                              <AvatarFallback className="bg-green-100 text-green-700">
                                {volunteer.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium text-gray-900">{volunteer.name}</p>
                              <p className="text-sm text-gray-600">{volunteer.campaignsParticipated} campaigns</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-gray-900">{volunteer.totalHours}h</p>
                            <Badge className="bg-green-100 text-green-700 text-xs">
                              {volunteer.totalHours >= 300 ? "Expert" : 
                               volunteer.totalHours >= 200 ? "Advanced" : 
                               volunteer.totalHours >= 100 ? "Intermediate" : "Beginner"}
                            </Badge>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Skill Distribution */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Volunteer Skills Distribution</h4>
                    <div className="space-y-2">
                      {Object.entries(impactData.volunteerAnalysis.skillDistribution)
                        .sort(([,a], [,b]) => b - a)
                        .slice(0, 5)
                        .map(([skill, count]) => (
                          <div key={skill} className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">{skill}</span>
                            <div className="flex items-center gap-2">
                              <BarGraph 
                                data={(count / Math.max(...Object.values(impactData.volunteerAnalysis.skillDistribution))) * 100}
                                color="bg-blue-500"
                              />
                              <span className="text-sm font-medium w-8">{count}</span>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          {/* 4. SDG & ESG Alignment Analysis */}
          <section ref={sectionRefs.sdg} className="scroll-mt-8">
            <motion.div variants={itemVariants}>
              <Card className="border-green-200/50 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-gray-900 flex items-center gap-2">
                    <Globe className="w-5 h-5 text-green-600" />
                    SDG & ESG Alignment Analysis
                  </CardTitle>
                  <CardDescription>Alignment with UN Sustainable Development Goals and ESG pillars</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* SDG Coverage Chart */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">SDG Goal Coverage</h4>
                    <div className="grid grid-cols-6 gap-3">
                      {impactData.charts.sdgCoverage.map((coverage, index) => (
                        <div key={index} className="text-center">
                          <div className="text-xl mb-2">{getSdgIcon(index + 1)}</div>
                          <div className="text-xs font-medium mb-1">{coverage}%</div>
                          <BarGraph data={coverage} height="h-1" color="bg-green-500" />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* ESG Distribution */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">ESG Pillar Distribution</h4>
                    <div className="space-y-3">
                      {Object.entries(impactData.summary.esgDistribution).map(([pillar, percentage]) => (
                        <div key={pillar} className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">{pillar}</span>
                            <span className="font-medium">{percentage}%</span>
                          </div>
                          <ProgressBar 
                            percentage={percentage} 
                            color={
                              pillar === "Environment" ? "bg-green-500" :
                              pillar === "Social" ? "bg-blue-500" : "bg-purple-500"
                            }
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          {/* 5. Beneficiary Impact */}
          <section ref={sectionRefs.beneficiaries} className="scroll-mt-8">
            <motion.div variants={itemVariants}>
              <Card className="border-green-200/50 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-gray-900 flex items-center gap-2">
                    <Heart className="w-5 h-5 text-green-600" />
                    Beneficiary Impact
                  </CardTitle>
                  <CardDescription>Analysis of who benefits from your campaigns</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Beneficiary Trend Chart */}
                  <SimpleLineChart 
                    data={impactData.charts.beneficiaryTrend}
                    labels={impactData.charts.beneficiaryTrendLabels}
                    color="text-green-500"
                    title="Monthly Beneficiary Impact Trend"
                  />

                  {/* Beneficiary Types */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Beneficiary Type Distribution</h4>
                    <div className="space-y-3">
                      {Object.entries({
                        "Students": 3200,
                        "Local Community": 2800,
                        "Public": 1500,
                        "Senior Citizens": 800,
                        "Women & Children": 200
                      }).map(([type, count]) => (
                        <div key={type} className="flex items-center justify-between p-3 border border-green-200/50 rounded-lg">
                          <Badge className="bg-green-100 text-green-700">
                            {type}
                          </Badge>
                          <div className="text-right">
                            <p className="font-bold text-gray-900">{count}</p>
                            <p className="text-sm text-gray-600">
                              {((count / 8500) * 100).toFixed(1)}%
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          {/* 6. Geographical Impact */}
          <section ref={sectionRefs.geography} className="scroll-mt-8">
            <motion.div variants={itemVariants}>
              <Card className="border-green-200/50 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-gray-900 flex items-center gap-2">
                    <Map className="w-5 h-5 text-green-600" />
                    Geographical Impact
                  </CardTitle>
                  <CardDescription>Impact spread across different locations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { city: "Mumbai", campaigns: 8, volunteers: 120, beneficiaries: 2800 },
                      { city: "Delhi", campaigns: 6, volunteers: 85, beneficiaries: 1900 },
                      { city: "Bangalore", campaigns: 5, volunteers: 78, beneficiaries: 1600 },
                      { city: "Chennai", campaigns: 3, volunteers: 45, beneficiaries: 1200 },
                      { city: "Kolkata", campaigns: 2, volunteers: 14, beneficiaries: 1000 }
                    ].map((location, index) => (
                      <motion.div
                        key={location.city}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center justify-between p-4 border border-green-200/50 rounded-lg hover:bg-green-50/50 transition-all duration-300"
                      >
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-green-100 rounded-lg">
                            <MapPin className="w-4 h-4 text-green-600" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{location.city}</p>
                            <p className="text-sm text-gray-600">{location.campaigns} campaigns</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-gray-900">{location.beneficiaries}</p>
                          <p className="text-sm text-gray-600">{location.volunteers} volunteers</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          {/* 7. Progress Over Time */}
          <section ref={sectionRefs.progress} className="scroll-mt-8">
            <motion.div variants={itemVariants}>
              <Card className="border-green-200/50 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-gray-900 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    Progress Over Time
                  </CardTitle>
                  <CardDescription>Growth trends in campaigns and volunteer participation</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Campaign Growth */}
                  <SimpleBarChart 
                    data={[4, 6, 8, 10, 12]}
                    labels={["Q1 2023", "Q2 2023", "Q3 2023", "Q4 2023", "Q1 2024"]}
                    color="bg-blue-500"
                    title="Campaigns by Quarter"
                  />

                  {/* Cumulative Impact */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Cumulative Impact</h4>
                    <div className="space-y-3">
                      {[
                        { label: "Total Beneficiaries", value: 8500, percentage: 100 },
                        { label: "Campaigns Completed", value: 24, percentage: 100 },
                        { label: "Volunteer Hours", value: 5280, percentage: 100 },
                        { label: "Funds Utilized", value: "₹1.25L", percentage: 100 }
                      ].map((item, index) => (
                        <div key={item.label} className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">{item.label}</span>
                            <span className="font-medium">{item.value}</span>
                          </div>
                          <ProgressBar percentage={item.percentage} color="bg-green-500" />
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>
        </div>
      </div>
    </div>
  );
};

// Helper functions
const getSdgIcon = (goal) => {
  const sdgIcons = {
    1: "🚫", 2: "🌱", 3: "❤️", 4: "📚", 5: "⚖️", 6: "💧", 7: "⚡", 8: "💼",
    9: "🏭", 10: "📉", 11: "🏙️", 12: "🔄", 13: "🌍", 14: "🐠", 15: "🌳", 16: "🕊️", 17: "🤝"
  };
  return sdgIcons[goal] || "🎯";
};

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

export default ImpactAnalytics;
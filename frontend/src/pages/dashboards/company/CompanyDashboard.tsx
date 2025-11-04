import DashboardSidebar from "@/components/DashboardSidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building2, Users, DollarSign, TrendingUp, Plus, LogOut, Award } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const CompanyDashboard = () => {
  const navigate = useNavigate();

  const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/company", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "Create ESG Program", path: "/dashboard/company/create-program", icon: <Plus className="w-5 h-5" /> },
    { name: "Manage Programs", path: "/dashboard/company/programs", icon: <Building2 className="w-5 h-5" /> },
    { name: "Employee Participation", path: "/dashboard/company/employees", icon: <Users className="w-5 h-5" /> },
    { name: "Sponsorships", path: "/dashboard/company/sponsorships", icon: <DollarSign className="w-5 h-5" /> },
  ];

  const stats = [
    { label: "Active Programs", value: "5", icon: Building2, color: "text-blue-500" },
    { label: "Employee Volunteers", value: "127", icon: Users, color: "text-green-500" },
    { label: "CSR Investment", value: "$125K", icon: DollarSign, color: "text-purple-500" },
    { label: "Impact Score", value: "8.5/10", icon: Award, color: "text-orange-500" },
  ];

  const activePrograms = [
    { id: 1, title: "Green Office Initiative", employees: 45, budget: 25000, impact: "50% carbon reduction", status: "Active" },
    { id: 2, title: "Skills Training Workshop", employees: 32, budget: 18000, impact: "80 students trained", status: "Active" },
    { id: 3, title: "Community Garden Project", employees: 28, budget: 12000, impact: "5 gardens created", status: "Active" },
  ];

  return (
    <div className="flex min-h-screen bg-muted/30">
      <DashboardSidebar links={sidebarLinks} role="Company CSR" />
      
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Company CSR Dashboard</h1>
            <p className="text-muted-foreground">Track your corporate social responsibility initiatives</p>
          </div>
          <Button variant="outline" onClick={() => navigate("/")}>
            <LogOut className="w-4 h-4 mr-2" />
            Logout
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
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className="text-3xl font-bold mt-1">{stat.value}</p>
                    </div>
                    <stat.icon className={`w-10 h-10 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* ESG Performance */}
        <Card className="mb-8 bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
          <CardHeader>
            <CardTitle className="text-2xl">ESG Performance Score</CardTitle>
            <CardDescription>Your company's environmental, social, and governance rating</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-accent mb-2">8.5</div>
                <div className="text-sm text-muted-foreground">Environmental</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent mb-2">9.0</div>
                <div className="text-sm text-muted-foreground">Social</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent mb-2">8.2</div>
                <div className="text-sm text-muted-foreground">Governance</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Active Programs */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Active CSR Programs</CardTitle>
                <CardDescription>Your ongoing initiatives</CardDescription>
              </div>
              <Button 
                className="bg-accent hover:bg-accent/90" 
                onClick={() => navigate("/dashboard/company/create-program")}
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Program
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activePrograms.map((program) => (
                <div key={program.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">{program.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {program.employees} employees
                      </span>
                      <span className="flex items-center gap-1">
                        <DollarSign className="w-4 h-4" />
                        ${program.budget.toLocaleString()} budget
                      </span>
                      <span className="text-accent">{program.impact}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                      {program.status}
                    </span>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => navigate("/dashboard/company/programs")}
                    >
                      Manage
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card 
            className="cursor-pointer hover:shadow-lg transition-shadow" 
            onClick={() => navigate("/dashboard/company/employees")}
          >
            <CardHeader>
              <Users className="w-12 h-12 text-accent mb-2" />
              <CardTitle>Employee Engagement</CardTitle>
              <CardDescription>Track volunteer participation</CardDescription>
            </CardHeader>
          </Card>
          <Card 
            className="cursor-pointer hover:shadow-lg transition-shadow" 
            onClick={() => navigate("/dashboard/company/sponsorships")}
          >
            <CardHeader>
              <DollarSign className="w-12 h-12 text-accent mb-2" />
              <CardTitle>Sponsorship Management</CardTitle>
              <CardDescription>View and manage sponsorships</CardDescription>
            </CardHeader>
          </Card>
          <Card className="cursor-pointer hover:shadow-lg transition-shadow">
            <CardHeader>
              <Award className="w-12 h-12 text-accent mb-2" />
              <CardTitle>ESG Reporting</CardTitle>
              <CardDescription>Generate compliance reports</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default CompanyDashboard;
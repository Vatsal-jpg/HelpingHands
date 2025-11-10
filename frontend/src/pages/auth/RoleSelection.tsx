import { useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { HandHeart, Heart, Building2, Briefcase, Dumbbell } from "lucide-react";

const RoleSelection = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const mode = searchParams.get("mode") || "signup";

  const roles = [
    {
      id: "volunteer",
      title: "Volunteer",
      description: "Join events, make impact, earn badges",
      icon: HandHeart,
      color: "text-blue-500",
      path: `/auth/${mode}?role=volunteer`,
    },
    {
      id: "donor",
      title: "Donor",
      description: "Support causes and track your impact",
      icon: Heart,
      color: "text-red-500",
      path: `/auth/${mode}?role=donor`,
    },
    {
      id: "ngo",
      title: "NGO",
      description: "Create campaigns and manage volunteers",
      icon: Building2,
      color: "text-green-500",
      path: `/auth/${mode}?role=ngo`,
    },
    {
      id: "company",
      title: "Company / CSR",
      description: "Corporate social responsibility programs",
      icon: Briefcase,
      color: "text-purple-500",
      path: `/auth/${mode}?role=company`,
    },
    {
      id: "athlete",
      title: "Athlete",
      description: "Join athletic programs and request sponsorships",
      icon: Dumbbell,
      color: "text-orange-500",
      path: `/auth/${mode}?role=athlete`,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl"
      >
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">Choose Your Role</h1>
          <p className="text-muted-foreground">
            Select how you'd like to contribute to the community
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {roles.map((role, index) => (
            <motion.div
              key={role.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="cursor-pointer"
              onClick={() => navigate(role.path)}
            >
              <Card className="h-full border-2 hover:border-accent transition-all hover:shadow-lg">
                <CardHeader>
                  <role.icon className={`w-16 h-16 ${role.color} mb-4`} />
                  <CardTitle className="text-2xl">{role.title}</CardTitle>
                  <CardDescription className="text-base">
                    {role.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Click to {mode === "login" ? "login" : "sign up"} as{" "}
                    {role.title.toLowerCase()}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-8">
          <button
            onClick={() => navigate("/")}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            ← Back to Home
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default RoleSelection;

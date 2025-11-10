import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Heart } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import validator from "validator";
import Onboarding from "@/components/Onboarding";

const Signup = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { register } = useAuth();
  const role = searchParams.get("role") || "volunteer";

  const [showOnboarding, setShowOnboarding] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phoneNumber: "",
    sport: "",
    requiredFunds: "",
  });

  const handleSignup = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords don't match");
      return;
    }

    if (!formData.name || !formData.email || !formData.password) {
      toast.error("Please fill in all fields");
      return;
    }

    // ✅ Password validation
    if (
      !validator.isStrongPassword(formData.password, {
        minLength: 8,
        minLowercase: 1,
        minUppercase: 1,
        minNumbers: 1,
        minSymbols: 1,
      })
    ) {
      toast.error(
        "Password must be at least 8 characters long and include uppercase, lowercase, number, and symbol"
      );
      return;
    }

    // ✅ Additional checks for athlete
    if (role === "athlete") {
      if (!formData.sport || !formData.requiredFunds) {
        toast.error("Please fill in your sport and required funds");
        return;
      }
    }

    try {
      const payload =
        role === "athlete"
          ? {
              name: formData.name,
              email: formData.email,
              password: formData.password,
              phone: formData.phoneNumber,
              sport: formData.sport,
              requiredFunds: formData.requiredFunds,
            }
          : {
              name: formData.name,
              email: formData.email,
              password: formData.password,
              phone: formData.phoneNumber,
            };

      const res = await register(payload, role);

      if (res.success) {
        toast.success(`Account created successfully! Welcome, ${formData.name}!`);
        setShowOnboarding(true);
      } else {
        toast.error(res.message || "Signup failed. Please try again.");
      }
    } catch (error) {
      toast.error("An unexpected error occurred.");
      console.error(error);
    }
  };

  const handleOnboardingComplete = () => {
    const dashboardMap = {
      volunteer: "/dashboard/volunteer",
      donor: "/dashboard/donor",
      ngo: "/dashboard/ngo",
      company: "/dashboard/company",
      athlete: "/dashboard/athlete",
    };

    navigate(dashboardMap[role] || "/dashboard/volunteer");
  };

  if (showOnboarding) {
    return <Onboarding role={role} onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <Card>
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Heart className="w-12 h-12 text-accent" />
            </div>
            <CardTitle className="text-3xl">Create Account</CardTitle>
            <CardDescription>Sign up as {role}</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSignup} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="9876543210"
                  value={formData.phoneNumber}
                  onChange={(e) =>
                    setFormData({ ...formData, phoneNumber: e.target.value })
                  }
                  required
                />
              </div>

              {/* ✅ Conditional Athlete Fields */}
              {role === "athlete" && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="sport">Sport</Label>
                    <Input
                      id="sport"
                      type="text"
                      placeholder="e.g. Boxing, Running, Swimming"
                      value={formData.sport}
                      onChange={(e) =>
                        setFormData({ ...formData, sport: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="requiredFunds">Required Funds (₹)</Label>
                    <Input
                      id="requiredFunds"
                      type="number"
                      placeholder="Enter amount needed"
                      value={formData.requiredFunds}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          requiredFunds: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                </>
              )}

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      confirmPassword: e.target.value,
                    })
                  }
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-accent hover:bg-accent/90"
              >
                Create Account
              </Button>
            </form>

            <div className="mt-6 text-center space-y-2">
              <button
                onClick={() => navigate(`/auth/login?role=${role}`)}
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                Already have an account?{" "}
                <span className="text-accent">Login</span>
              </button>
              <div>
                <button
                  onClick={() => navigate("/auth/role-selection?mode=signup")}
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  ← Choose different role
                </button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default Signup;

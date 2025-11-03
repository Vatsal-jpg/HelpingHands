"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Upload, User, ArrowRight, ArrowLeft, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import { useCloudinaryUpload } from "@/hooks/useCloudinaryUpload";
import axios from "axios";

const Onboarding = ({ role, onComplete }) => {
  const [step, setStep] = useState(1);
  const [profileImage, setProfileImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [cloudinaryUrl, setCloudinaryUrl] = useState<string | null>(null);
  const { uploadImage, uploading } = useCloudinaryUpload();

  const [formData, setFormData] = useState({
    location: "",
    bio: "",
    interests: [] as string[],
    availability: "",
    organizationName: "",
    organizationType: "",
    companySize: "",
    industry: "",
    experience: "",
    skills: [] as string[],
  });

  const eventTypes = [
    "Food Distribution",
    "Educational Workshops",
    "Healthcare Camps",
    "Environmental Conservation",
    "Community Building",
    "Disaster Relief",
    "Animal Welfare",
    "Arts & Culture",
    "Sports & Recreation",
    "Technology & Innovation",
  ];

  const skillOptions = [
    "Event Management",
    "Marketing & Outreach",
    "Fundraising",
    "Teaching & Training",
    "Medical Services",
    "Counseling",
    "Technical Skills",
    "Logistics & Planning",
    "Photography/Videography",
    "Social Media Management",
  ];

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size should be less than 5MB");
      return;
    }

    setProfileImage(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);

    console.log("Uploading to Cloudinary...");
    const url = await uploadImage(file);
    if (url) {
      console.log("✅ Cloudinary upload success:", url);
      setCloudinaryUrl(url);
      toast.success("Profile picture uploaded!");
    } else {
      console.error("❌ Cloudinary upload failed");
      toast.error("Failed to upload image");
    }
  };

  const handleInterestToggle = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const handleSkillToggle = (skill: string) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill],
    }));
  };

  const handleNext = () => {
    if (step === 2 && !formData.location) {
      toast.error("Please enter your location");
      return;
    }
    if (step === 3 && formData.interests.length === 0) {
      toast.error("Please select at least one interest");
      return;
    }
    setStep((prev) => prev + 1);
  };

  const handleBack = () => setStep((prev) => prev - 1);

  // const handleSubmit = async () => {
  //   const onboardingData = {
  //     profileImage: cloudinaryUrl || imagePreview,
  //     location: formData.location,
  //     bio: formData.bio,
  //     interests: formData.interests,
  //     skills: formData.skills,
  //     experience: formData.experience,
  //     availability: formData.availability,
  //     organizationName: formData.organizationName,
  //     organizationType: formData.organizationType,
  //     companySize: formData.companySize,
  //     industry: formData.industry,
  //   };

  //   console.log("📤 Sending onboarding data:", onboardingData);

  //   try {
  //     const token = localStorage.getItem("token");
  //     if (!token) {
  //       toast.error("Authentication error — please log in again");
  //       return;
  //     }

  //     let endpoint = "";
  //     if (role === "volunteer") endpoint = "/api/volunteers/onboarding";
  //     else if (role === "ngo") endpoint = "/api/ngos/onboarding";
  //     else if (role === "company") endpoint = "/api/companies/onboarding";
  //     else if (role === "donor") endpoint = "/api/donors/onboarding";
  //     else {
  //       toast.error("Invalid role specified");
  //       return;
  //     }

  //     console.log(`🔗 POST ${endpoint}`);

  //     const response = await axios.post(
  //       endpoint,
  //       onboardingData,
  //       {
  //         headers: {
  //           "Content-Type": "application/json",
  //           Authorization: `Bearer ${token}`,
  //         },
  //       }
  //     );

  //     console.log("✅ Onboarding response:", response.data);
  //     toast.success("Profile setup complete!");
  //     onComplete();
  //   } catch (error: any) {
  //     console.error("❌ Onboarding API error:", error.response?.data || error.message);
  //     toast.error(error.response?.data?.message || "Onboarding failed");
  //   }
  // };

  const handleSubmit = async () => {
  let onboardingData: Record<string, any> = {
    profileImage: cloudinaryUrl || imagePreview,
    location: formData.location,
    bio: formData.bio,
    interests: formData.interests,
  };

  switch (role) {
    case "volunteer":
      onboardingData = {
        ...onboardingData,
        availability: formData.availability,
        skills: formData.skills,
        experience: formData.experience,
      };
      break;

    case "ngo":
      onboardingData = {
        ...onboardingData,
        organizationName: formData.organizationName,
        organizationType: formData.organizationType,
        skills: formData.skills,
        experience: formData.experience,
      };
      break;

    case "company":
      onboardingData = {
        ...onboardingData,
        companySize: formData.companySize,
        industry: formData.industry,
        experience: formData.experience,
      };
      break;

    case "donor":
      onboardingData = {
        ...onboardingData,
        donationInterest: formData.interests,
        bio: formData.bio,
      };
      break;

    default:
      toast.error("Invalid role specified");
      return;
  }

  console.log(`📤 Final ${role} onboarding data:`, onboardingData);

  try {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Authentication error — please log in again");
      return;
    }

    let endpoint = "";
    if (role === "volunteer") endpoint = "http://localhost:5000/api/volunteers/onboarding";
    else if (role === "ngo") endpoint = "http://localhost:5000/api/ngos/onboarding";
    else if (role === "company") endpoint = "http://localhost:5000/api/companies/onboarding";
    else if (role === "donor") endpoint = "http://localhost:5000/api/donors/onboarding";

    console.log(`🔗 POST ${endpoint}`);

    const response = await axios.post(endpoint, onboardingData, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    console.log("✅ Onboarding response:", response.data);
    toast.success("Profile setup complete!");
    onComplete();
  } catch (error: any) {
    console.error("❌ Onboarding API error:", error.response?.data || error.message);
    toast.error(error.response?.data?.message || "Onboarding failed");
  }
};


  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2">Profile Picture</h2>
              <p className="text-muted-foreground">
                Upload a photo to personalize your profile
              </p>
            </div>

            <div className="flex flex-col items-center space-y-4">
              <div className="relative w-40 h-40">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Profile preview"
                    className="w-full h-full rounded-full object-cover border-4 border-accent/20"
                  />
                ) : (
                  <div className="w-full h-full rounded-full bg-accent/10 border-4 border-dashed border-accent/30 flex items-center justify-center">
                    <User className="w-16 h-16 text-accent/40" />
                  </div>
                )}
              </div>

              <Label
                htmlFor="profile-upload"
                className="cursor-pointer inline-flex items-center gap-2 px-6 py-3 bg-accent hover:bg-accent/90 text-white rounded-lg transition-colors"
              >
                <Upload className="w-4 h-4" />
                {uploading ? "Uploading..." : imagePreview ? "Change Photo" : "Upload Photo"}
              </Label>
              <Input
                id="profile-upload"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                disabled={uploading}
              />
              {cloudinaryUrl && (
                <p className="text-xs text-green-600">✓ Uploaded to cloud</p>
              )}
              <p className="text-xs text-muted-foreground">Optional - you can skip this step</p>
            </div>
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2">Basic Information</h2>
              <p className="text-muted-foreground">Tell us a bit about yourself</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="location">Location *</Label>
                <Input
                  id="location"
                  placeholder="e.g., Mumbai, Maharashtra"
                  value={formData.location}
                  onChange={(e) =>
                    setFormData({ ...formData, location: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  placeholder={`Tell us about yourself as a ${role}...`}
                  value={formData.bio}
                  onChange={(e) =>
                    setFormData({ ...formData, bio: e.target.value })
                  }
                  rows={4}
                />
              </div>

              {role === "volunteer" && (
                <div className="space-y-2">
                  <Label htmlFor="availability">Availability</Label>
                  <Input
                    id="availability"
                    placeholder="e.g., Weekends, Evenings"
                    value={formData.availability}
                    onChange={(e) =>
                      setFormData({ ...formData, availability: e.target.value })
                    }
                  />
                </div>
              )}

              {role === "ngo" && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="orgName">Organization Name</Label>
                    <Input
                      id="orgName"
                      placeholder="Your NGO name"
                      value={formData.organizationName}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          organizationName: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="orgType">Organization Type</Label>
                    <Input
                      id="orgType"
                      placeholder="e.g., Charity, Foundation, Trust"
                      value={formData.organizationType}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          organizationType: e.target.value,
                        })
                      }
                    />
                  </div>
                </>
              )}

              {role === "company" && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="companySize">Company Size</Label>
                    <Input
                      id="companySize"
                      placeholder="e.g., 50-200 employees"
                      value={formData.companySize}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          companySize: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="industry">Industry</Label>
                    <Input
                      id="industry"
                      placeholder="e.g., Technology, Finance, Healthcare"
                      value={formData.industry}
                      onChange={(e) =>
                        setFormData({ ...formData, industry: e.target.value })
                      }
                    />
                  </div>
                </>
              )}
            </div>
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2">
                {role === "volunteer" || role === "donor"
                  ? "Event Interests"
                  : "Event Types You Organize"}
              </h2>
              <p className="text-muted-foreground">
                Select the types of events you're interested in *
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {eventTypes.map((interest) => (
                <div
                  key={interest}
                  onClick={() => handleInterestToggle(interest)}
                  className={`flex items-center space-x-2 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                    formData.interests.includes(interest)
                      ? "border-accent bg-accent/10"
                      : "border-gray-200 hover:border-accent/50"
                  }`}
                >
                  <Checkbox
                    checked={formData.interests.includes(interest)}
                    onCheckedChange={() => handleInterestToggle(interest)}
                  />
                  <label className="text-sm cursor-pointer flex-1">{interest}</label>
                </div>
              ))}
            </div>
          </motion.div>
        );

      case 4:
        return (
          <motion.div
            key="step4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2">Skills & Experience</h2>
              <p className="text-muted-foreground">Help us understand your expertise</p>
            </div>

            <div className="space-y-4">
              {(role === "volunteer" || role === "ngo") && (
                <div className="space-y-2">
                  <Label>Skills</Label>
                  <div className="grid grid-cols-2 gap-3">
                    {skillOptions.map((skill) => (
                      <div
                        key={skill}
                        onClick={() => handleSkillToggle(skill)}
                        className={`flex items-center space-x-2 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                          formData.skills.includes(skill)
                            ? "border-accent bg-accent/10"
                            : "border-gray-200 hover:border-accent/50"
                        }`}
                      >
                        <Checkbox
                          checked={formData.skills.includes(skill)}
                          onCheckedChange={() => handleSkillToggle(skill)}
                        />
                        <label className="text-sm cursor-pointer flex-1">{skill}</label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="experience">
                  {role === "volunteer"
                    ? "Previous Volunteering Experience"
                    : "Years of Experience"}
                </Label>
                <Textarea
                  id="experience"
                  placeholder="Share your relevant experience..."
                  value={formData.experience}
                  onChange={(e) =>
                    setFormData({ ...formData, experience: e.target.value })
                  }
                  rows={4}
                />
              </div>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  const totalSteps = 4;

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="text-center">Complete Your Profile</CardTitle>
          <div className="flex items-center justify-center space-x-2 mt-4">
            {[...Array(totalSteps)].map((_, i) => (
              <div
                key={i}
                className={`h-2 rounded-full transition-all ${
                  i + 1 <= step ? "w-12 bg-accent" : "w-8 bg-gray-200"
                }`}
              />
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground mt-2">
            Step {step} of {totalSteps}
          </p>
        </CardHeader>

        <CardContent>
          <AnimatePresence mode="wait">{renderStep()}</AnimatePresence>

          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={step === 1}
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>

            {step < totalSteps ? (
              <Button
                onClick={handleNext}
                className="gap-2 bg-accent hover:bg-accent/90"
              >
                Next
                <ArrowRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                className="gap-2 bg-green-600 hover:bg-green-700"
              >
                Complete
                <CheckCircle className="w-4 h-4" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Onboarding;

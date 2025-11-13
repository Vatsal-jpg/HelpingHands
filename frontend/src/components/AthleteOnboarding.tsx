"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Upload, User, ArrowRight, ArrowLeft, CheckCircle, Trophy, Target, Medal } from "lucide-react";
import { toast } from "sonner";
import { useCloudinaryUpload } from "@/hooks/useCloudinaryUpload";
import axios from "axios";

const AthleteOnboarding = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [profileImage, setProfileImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [cloudinaryUrl, setCloudinaryUrl] = useState(null);
  const { uploadImage, uploading } = useCloudinaryUpload();

  const [formData, setFormData] = useState({
    // Profile
    profileImage: "",
    dateOfBirth: "",
    gender: "",
    city: "",
    state: "",
    bio: "",
    
    // Athletic Info
    primarySport: "",
    secondarySports: [],
    specialization: "",
    currentLevel: "",
    careerStartYear: "",
    
    // Training
    coachName: "",
    trainingCenter: "",
    
    // Cause & Impact
    causeInterests: [],
    numberOfBeneficiaries: "",
    targetAgeGroup: "",
    targetRegion: "",
    impactDescription: "",
    
    // Social Media
    instagram: "",
    twitter: "",
    facebook: "",
    youtube: "",
    website: "",
  });

  const sportsList = [
    "Cricket", "Football", "Badminton", "Tennis", "Table Tennis",
    "Swimming", "Athletics", "Hockey", "Basketball", "Volleyball",
    "Kabaddi", "Wrestling", "Boxing", "Shooting", "Archery",
    "Weightlifting", "Gymnastics", "Cycling", "Rowing", "Other"
  ];

  const athleticLevels = [
    "Beginner",
    "Amateur",
    "State Level",
    "National Level",
    "International Level",
    "Olympic Level"
  ];

  const causeOptions = [
    "Youth Sports Development",
    "Rural Sports Infrastructure",
    "Women in Sports",
    "Disability Sports",
    "Sports Education",
    "Fitness & Wellness",
    "Community Sports",
    "Sports Equipment Distribution",
    "Coaching & Mentorship",
    "Sports Healthcare"
  ];

  const genderOptions = ["Male", "Female", "Other", "Prefer not to say"];

  const handleImageUpload = async (e) => {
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
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);

    const url = await uploadImage(file);
    if (url) {
      setCloudinaryUrl(url);
      setFormData(prev => ({ ...prev, profileImage: url }));
      toast.success("Profile picture uploaded!");
    } else {
      toast.error("Failed to upload image");
    }
  };

  const handleCauseToggle = (cause) => {
    setFormData((prev) => ({
      ...prev,
      causeInterests: prev.causeInterests.includes(cause)
        ? prev.causeInterests.filter((c) => c !== cause)
        : [...prev.causeInterests, cause],
    }));
  };

  const handleSecondarySportToggle = (sport) => {
    setFormData((prev) => ({
      ...prev,
      secondarySports: prev.secondarySports.includes(sport)
        ? prev.secondarySports.filter((s) => s !== sport)
        : [...prev.secondarySports, sport],
    }));
  };

  const handleNext = () => {
    // Validation
    if (step === 2) {
      if (!formData.city || !formData.state) {
        toast.error("Please enter your location");
        return;
      }
    }
    if (step === 3) {
      if (!formData.primarySport || !formData.currentLevel) {
        toast.error("Please fill in your athletic information");
        return;
      }
    }
    if (step === 4) {
      if (formData.causeInterests.length === 0) {
        toast.error("Please select at least one cause interest");
        return;
      }
    }
    setStep((prev) => prev + 1);
  };

  const handleBack = () => setStep((prev) => prev - 1);

  const handleSubmit = async () => {
    const onboardingData = {
      profileImage: cloudinaryUrl || imagePreview,
      dateOfBirth: formData.dateOfBirth || undefined,
      gender: formData.gender || undefined,
      location: {
        city: formData.city,
        state: formData.state,
        country: "India"
      },
      bio: formData.bio || undefined,
      
      primarySport: formData.primarySport,
      secondarySports: formData.secondarySports,
      specialization: formData.specialization || undefined,
      currentLevel: formData.currentLevel,
      careerStartYear: formData.careerStartYear ? parseInt(formData.careerStartYear) : undefined,
      
      coachName: formData.coachName || undefined,
      trainingCenter: formData.trainingCenter || undefined,
      
      causeInterests: formData.causeInterests,
      targetImpact: {
        numberOfBeneficiaries: formData.numberOfBeneficiaries ? parseInt(formData.numberOfBeneficiaries) : undefined,
        targetAgeGroup: formData.targetAgeGroup || undefined,
        targetRegion: formData.targetRegion || undefined,
        impactDescription: formData.impactDescription || undefined,
      },
      
      socialMedia: {
        instagram: formData.instagram || undefined,
        twitter: formData.twitter || undefined,
        facebook: formData.facebook || undefined,
        youtube: formData.youtube || undefined,
        website: formData.website || undefined,
      }
    };

    console.log("📤 Athlete onboarding data:", onboardingData);

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("Authentication error — please log in again");
        return;
      }

      const response = await axios.patch(
        "http://localhost:5000/api/athletes/onboarding",
        onboardingData,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("✅ Onboarding response:", response.data);
      toast.success("Athlete profile setup complete!");
      onComplete();
    } catch (error) {
      console.error("❌ Onboarding error:", error.response?.data || error.message);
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
              <Trophy className="w-16 h-16 mx-auto mb-4 text-green-600" />
              <h2 className="text-2xl font-bold mb-2">Profile Picture</h2>
              <p className="text-muted-foreground">
                Show your supporters who you are
              </p>
            </div>

            <div className="flex flex-col items-center space-y-4">
              <div className="relative w-40 h-40">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Profile preview"
                    className="w-full h-full rounded-full object-cover border-4 border-green-200"
                  />
                ) : (
                  <div className="w-full h-full rounded-full bg-green-50 border-4 border-dashed border-green-300 flex items-center justify-center">
                    <User className="w-16 h-16 text-green-400" />
                  </div>
                )}
              </div>

              <Label
                htmlFor="profile-upload"
                className="cursor-pointer inline-flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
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
                <p className="text-xs text-green-600">✓ Uploaded successfully</p>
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
              <h2 className="text-2xl font-bold mb-2">Personal Information</h2>
              <p className="text-muted-foreground">Tell us about yourself</p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city">City *</Label>
                  <Input
                    id="city"
                    placeholder="e.g., Mumbai"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="state">State *</Label>
                  <Input
                    id="state"
                    placeholder="e.g., Maharashtra"
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="dob">Date of Birth</Label>
                  <Input
                    id="dob"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  <select
                    id="gender"
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg"
                  >
                    <option value="">Select Gender</option>
                    {genderOptions.map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Your Story</Label>
                <Textarea
                  id="bio"
                  placeholder="Share your journey as an athlete and what drives you..."
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  rows={4}
                />
              </div>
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
              <Medal className="w-16 h-16 mx-auto mb-4 text-yellow-600" />
              <h2 className="text-2xl font-bold mb-2">Athletic Background</h2>
              <p className="text-muted-foreground">Your sporting credentials</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="primarySport">Primary Sport *</Label>
                <select
                  id="primarySport"
                  value={formData.primarySport}
                  onChange={(e) => setFormData({ ...formData, primarySport: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg"
                >
                  <option value="">Select Your Sport</option>
                  {sportsList.map(sport => (
                    <option key={sport} value={sport}>{sport}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label>Secondary Sports (Optional)</Label>
                <div className="grid grid-cols-3 gap-2 max-h-40 overflow-y-auto">
                  {sportsList.filter(s => s !== formData.primarySport).map((sport) => (
                    <div
                      key={sport}
                      onClick={() => handleSecondarySportToggle(sport)}
                      className={`flex items-center space-x-2 p-2 rounded-lg border cursor-pointer transition-all text-sm ${
                        formData.secondarySports.includes(sport)
                          ? "border-green-600 bg-green-50"
                          : "border-gray-200 hover:border-green-300"
                      }`}
                    >
                      <Checkbox
                        checked={formData.secondarySports.includes(sport)}
                        onCheckedChange={() => handleSecondarySportToggle(sport)}
                      />
                      <label className="cursor-pointer flex-1 text-xs">{sport}</label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="specialization">Specialization</Label>
                <Input
                  id="specialization"
                  placeholder="e.g., 100m Sprint, Freestyle Swimming"
                  value={formData.specialization}
                  onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="currentLevel">Current Level *</Label>
                  <select
                    id="currentLevel"
                    value={formData.currentLevel}
                    onChange={(e) => setFormData({ ...formData, currentLevel: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg"
                  >
                    <option value="">Select Level</option>
                    {athleticLevels.map(level => (
                      <option key={level} value={level}>{level}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="careerStart">Career Start Year</Label>
                  <Input
                    id="careerStart"
                    type="number"
                    placeholder="e.g., 2015"
                    min="1980"
                    max={new Date().getFullYear()}
                    value={formData.careerStartYear}
                    onChange={(e) => setFormData({ ...formData, careerStartYear: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="coachName">Coach Name</Label>
                  <Input
                    id="coachName"
                    placeholder="Your coach's name"
                    value={formData.coachName}
                    onChange={(e) => setFormData({ ...formData, coachName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="trainingCenter">Training Center</Label>
                  <Input
                    id="trainingCenter"
                    placeholder="Where you train"
                    value={formData.trainingCenter}
                    onChange={(e) => setFormData({ ...formData, trainingCenter: e.target.value })}
                  />
                </div>
              </div>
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
              <Target className="w-16 h-16 mx-auto mb-4 text-blue-600" />
              <h2 className="text-2xl font-bold mb-2">Your Cause & Impact</h2>
              <p className="text-muted-foreground">
                What do you want to achieve? *
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Select Cause Areas (at least one) *</Label>
                <div className="grid grid-cols-2 gap-3">
                  {causeOptions.map((cause) => (
                    <div
                      key={cause}
                      onClick={() => handleCauseToggle(cause)}
                      className={`flex items-center space-x-2 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                        formData.causeInterests.includes(cause)
                          ? "border-green-600 bg-green-50"
                          : "border-gray-200 hover:border-green-300"
                      }`}
                    >
                      <Checkbox
                        checked={formData.causeInterests.includes(cause)}
                        onCheckedChange={() => handleCauseToggle(cause)}
                      />
                      <label className="text-sm cursor-pointer flex-1">{cause}</label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="impactDesc">Impact Description</Label>
                <Textarea
                  id="impactDesc"
                  placeholder="Describe what you want to achieve and who you want to help..."
                  value={formData.impactDescription}
                  onChange={(e) => setFormData({ ...formData, impactDescription: e.target.value })}
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="beneficiaries">Number of Beneficiaries</Label>
                  <Input
                    id="beneficiaries"
                    type="number"
                    placeholder="e.g., 500"
                    value={formData.numberOfBeneficiaries}
                    onChange={(e) => setFormData({ ...formData, numberOfBeneficiaries: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ageGroup">Target Age Group</Label>
                  <Input
                    id="ageGroup"
                    placeholder="e.g., 8-15 years"
                    value={formData.targetAgeGroup}
                    onChange={(e) => setFormData({ ...formData, targetAgeGroup: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="targetRegion">Target Region</Label>
                <Input
                  id="targetRegion"
                  placeholder="e.g., Rural Maharashtra"
                  value={formData.targetRegion}
                  onChange={(e) => setFormData({ ...formData, targetRegion: e.target.value })}
                />
              </div>
            </div>
          </motion.div>
        );

      case 5:
        return (
          <motion.div
            key="step5"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2">Social Media (Optional)</h2>
              <p className="text-muted-foreground">Connect with your supporters</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="instagram">Instagram</Label>
                <Input
                  id="instagram"
                  placeholder="@username"
                  value={formData.instagram}
                  onChange={(e) => setFormData({ ...formData, instagram: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="twitter">Twitter/X</Label>
                <Input
                  id="twitter"
                  placeholder="@username"
                  value={formData.twitter}
                  onChange={(e) => setFormData({ ...formData, twitter: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="facebook">Facebook</Label>
                <Input
                  id="facebook"
                  placeholder="username or page"
                  value={formData.facebook}
                  onChange={(e) => setFormData({ ...formData, facebook: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="youtube">YouTube</Label>
                <Input
                  id="youtube"
                  placeholder="Channel name"
                  value={formData.youtube}
                  onChange={(e) => setFormData({ ...formData, youtube: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="website">Personal Website</Label>
                <Input
                  id="website"
                  placeholder="www.yourwebsite.com"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                />
              </div>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  const totalSteps = 5;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-background to-blue-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="text-center">Complete Your Athlete Profile</CardTitle>
          <div className="flex items-center justify-center space-x-2 mt-4">
            {[...Array(totalSteps)].map((_, i) => (
              <div
                key={i}
                className={`h-2 rounded-full transition-all ${
                  i + 1 <= step ? "w-12 bg-green-600" : "w-8 bg-gray-200"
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
                className="gap-2 bg-green-600 hover:bg-green-700"
              >
                Next
                <ArrowRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                className="gap-2 bg-green-600 hover:bg-green-700"
              >
                Complete Profile
                <CheckCircle className="w-4 h-4" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AthleteOnboarding;
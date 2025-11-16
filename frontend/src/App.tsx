import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import NotFound from "./pages/NotFound";
import Donate from "./pages/Donate";
import Success from "./Success";
import Failure from "./Failure";

// Auth
import RoleSelection from "./pages/auth/RoleSelection";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import { AuthProvider } from "./context/AuthContext";

// Volunteer Dashboard
import VolunteerDashboard from "./pages/dashboards/volunteer/VolunteerDashboard";
import BrowseEvents from "./pages/dashboards/volunteer/BrowseEvents";
import MyEvents from "./pages/dashboards/volunteer/MyEvents";
import Impact from "./pages/dashboards/volunteer/Impact";
import EventDetail from "./pages/dashboards/volunteer/EventDetail";
import Communities from "./pages/dashboards/volunteer/Communities";
import VolunteerProfile from "./pages/dashboards/volunteer/Profile";

// Donor Dashboard
import DonorDashboard from "./pages/dashboards/donor/DonorDashboard";
import BrowseCauses from "./pages/dashboards/donor/BrowseCauses";
import DonationHistory from "./pages/dashboards/donor/DonationHistory";
import DonorImpact from "./pages/dashboards/donor/DonorImpact";
import DonorProfile from "./pages/dashboards/donor/Profile";

// NGO Dashboard
import NGODashboard from "./pages/dashboards/ngo/NGODashboard";
import CreateNGOCampaign from "./pages/dashboards/ngo/CreateNGOCampaign"; // Fixed import name
import NGOProfile from "./pages/dashboards/ngo/Profile";
import ManageCampaign from "./pages/dashboards/ngo/ManageCampaign";
import ViewCampaign from "./pages/dashboards/ngo/ViewCampagin";
import EditCampaign from "./pages/dashboards/ngo/EditCampagin";


// Company Dashboard
import CompanyDashboard from "./pages/dashboards/company/CompanyDashboard";
import CreateESGProgram from "./pages/dashboards/company/CreateESGProgram";
import ManageEvents from "./pages/dashboards/company/ManageEvent";
import EmployeeParticipation from "./pages/dashboards/company/EmployeeParticipation";
import CompanyProfile from "./pages/dashboards/company/Profile";
import ManageCampaigns from "./pages/dashboards/ngo/ManageCampaign";
import VolunteerManagement from "./pages/dashboards/ngo/VolunteerManagement";
import ImpactAnalytics from "./pages/dashboards/ngo/ImpactAnalytics";
import EditEvent from "./pages/dashboards/company/EditEvent";
import ViewEvent from "./pages/dashboards/company/ViewEvent";

//Athlete Dashboard
import AthleteDashboard from "./pages/dashboards/athlete/AthleteDashboard";
import AthleteCampaign from "./pages/dashboards/athlete/AthleteCampaign";
import AthleteDonations from "./pages/dashboards/athlete/AthleteDonations";
import AthleteAchievements from "./pages/dashboards/athlete/AthleteAchievements";
import AthleteProfile from "./pages/dashboards/athlete/Profile";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            {/* Landing & Public Pages */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/donate" element={<Donate />} />
            <Route path="/success" element={<Success />} />
            <Route path="/failure" element={<Failure />} />
            
            {/* Auth Routes */}
            <Route path="/auth/role-selection" element={<RoleSelection />} />
            <Route path="/auth/login" element={<Login />} />
            <Route path="/auth/signup" element={<Signup />} />
            
            {/* Volunteer Dashboard */}
            <Route path="/dashboard/volunteer" element={<VolunteerDashboard />} />
            <Route path="/dashboard/volunteer/events" element={<BrowseEvents />} />
            <Route path="/dashboard/volunteer/my-events" element={<MyEvents />} />
            <Route path="/dashboard/volunteer/impact" element={<Impact />} />
            <Route path="/dashboard/volunteer/communities" element={<Communities />} />
            <Route path="/dashboard/volunteer/my-events/:id" element={<EventDetail />} />
            <Route path="/dashboard/volunteer/profile" element={<VolunteerProfile />} />
            
            {/* Donor Dashboard */}
            <Route path="/dashboard/donor" element={<DonorDashboard />} />
            <Route path="/dashboard/donor/causes" element={<BrowseCauses />} />
            <Route path="/dashboard/donor/history" element={<DonationHistory />} />
            <Route path="/dashboard/donor/impact" element={<DonorImpact />} />
            <Route path = "/dashboard/donor/profile" element={<DonorProfile />} />
            
            {/* NGO Dashboard */}
            <Route path="/dashboard/ngo" element={<NGODashboard />} />
            <Route path="/dashboard/ngo/create-campaign" element={<CreateNGOCampaign />} /> {/* Fixed component name */}
            <Route path="/dashboard/ngo/manage-campaign/:id" element={<ManageCampaign />} />
            <Route path="/dashboard/ngo/campaign/:id" element={<ViewCampaign />} />
            <Route path="/dashboard/ngo/edit-campaign/:id" element={<EditCampaign />} />           
            <Route path="/dashboard/ngo/campaigns" element={<ManageCampaigns />} />
            <Route path="/dashboard/ngo/volunteers" element={<VolunteerManagement />} />
            <Route path="/dashboard/ngo/analytics" element={<ImpactAnalytics />} />
            <Route path="/dashboard/ngo/profile" element={<NGOProfile />} />
            
            {/* Company Dashboard */}
            <Route path="/dashboard/company" element={<CompanyDashboard />} />
            <Route path="/dashboard/company/create-program" element={<CreateESGProgram />} />
            <Route path="/dashboard/company/programs" element={<ManageEvents />} />
            <Route path="/dashboard/company/edit-program/:id" element={<EditEvent />} />
           <Route path="/dashboard/company/program/:id" element={<ViewEvent />} />
            <Route path="/dashboard/company/employees" element={<EmployeeParticipation />} />
            <Route path="/dashboard/company/profile" element={<CompanyProfile />} />

            {/* Athlete Dashboard */}
            <Route path="/dashboard/athlete" element={<AthleteDashboard />} />
            <Route path="/dashboard/athlete/campaign" element={<AthleteCampaign />} />
            <Route path="/dashboard/athlete/donations" element={<AthleteDonations />} />
            <Route path="/dashboard/athlete/achievements" element={<AthleteAchievements />} />
            <Route path="/dashboard/athlete/profile" element={<AthleteProfile />} />

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import NotFound from "./pages/NotFound";
import Donate from "./pages/Donate";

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
import Communities from "./pages/dashboards/volunteer/Communities";
import Profile from "./pages/dashboards/volunteer/Profile";

// Donor Dashboard
import DonorDashboard from "./pages/dashboards/donor/DonorDashboard";
import BrowseCauses from "./pages/dashboards/donor/BrowseCauses";
import DonationHistory from "./pages/dashboards/donor/DonationHistory";
import DonorImpact from "./pages/dashboards/donor/DonorImpact";

// NGO Dashboard
import NGODashboard from "./pages/dashboards/ngo/NGODashboard";
import CreateNGOCampaign from "./pages/dashboards/ngo/CreateNGOCampaign"; // Fixed import name

// Company Dashboard
import CompanyDashboard from "./pages/dashboards/company/CompanyDashboard";
import CreateESGProgram from "./pages/dashboards/company/CreateESGProgram";
import ManageEvents from "./pages/dashboards/company/ManageEvent";
import EmployeeParticipation from "./pages/dashboards/company/EmployeeParticipation";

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
            <Route path="/dashboard/volunteer/profile" element={<Profile />} />
            
            {/* Donor Dashboard */}
            <Route path="/dashboard/donor" element={<DonorDashboard />} />
            <Route path="/dashboard/donor/causes" element={<BrowseCauses />} />
            <Route path="/dashboard/donor/history" element={<DonationHistory />} />
            <Route path="/dashboard/donor/impact" element={<DonorImpact />} />
            
            {/* NGO Dashboard */}
            <Route path="/dashboard/ngo" element={<NGODashboard />} />
            <Route path="/dashboard/ngo/create-campaign" element={<CreateNGOCampaign />} /> {/* Fixed component name */}
            
            {/* Company Dashboard */}
            <Route path="/dashboard/company" element={<CompanyDashboard />} />
            <Route path="/dashboard/company/create-program" element={<CreateESGProgram />} />
            <Route path="/dashboard/company/programs" element={<ManageEvents />} />
            <Route path="/dashboard/company/employees" element={<EmployeeParticipation />} />

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
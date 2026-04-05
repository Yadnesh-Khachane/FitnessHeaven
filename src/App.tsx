import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Login from "./pages/Login.tsx";
import Signup from "./pages/Signup.tsx";
import DashboardLayout from "./components/DashboardLayout.tsx";
import WorkoutSession from "./pages/WorkoutSession.tsx";
import VideoCall from "./pages/VideoCall.tsx";
import TrainerDashboard from "./pages/TrainerDashboard.tsx";
import AdminDashboard from "./pages/AdminDashboard.tsx";
import Pricing from "./pages/Pricing.tsx";
import Checkout from "./pages/Checkout.tsx";
import Community from "./pages/Community.tsx";
import Progress from "./pages/Progress.tsx";
import Nutrition from "./pages/Nutrition.tsx";
import Shop from "./pages/Shop.tsx";
import NotFound from "./pages/NotFound.tsx";
import { AppProvider } from "./context/AppContext.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AppProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/dashboard" element={<DashboardLayout />} />
            <Route path="/trainer-dashboard" element={<TrainerDashboard />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            <Route path="/workout/:id" element={<WorkoutSession />} />
            <Route path="/video-call/:id" element={<VideoCall />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/community" element={<Community />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="/nutrition" element={<Nutrition />} />
            <Route path="/shop" element={<Shop />} />
            {/* CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

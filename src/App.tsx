import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import IODashboard from "./pages/dashboards/IODashboard";
import CLODashboard from "./pages/dashboards/CLODashboard";
import SDPODashboard from "./pages/dashboards/SDPODashboard";
import SPDashboard from "./pages/dashboards/SPDashboard";
import PPDashboard from "./pages/dashboards/PPDashboard";
import AdminPanel from "./pages/dashboards/AdminPanel";
import JudgeDashboard from "./pages/dashboards/JudgeDashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/io-dashboard" element={<IODashboard />} />
          <Route path="/clo-dashboard" element={<CLODashboard />} />
          <Route path="/sdpo-dashboard" element={<SDPODashboard />} />
          <Route path="/sp-dashboard" element={<SPDashboard />} />
          <Route path="/pp-dashboard" element={<PPDashboard />} />
          <Route path="/admin-panel" element={<AdminPanel />} />
          <Route path="/judge-dashboard" element={<JudgeDashboard />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

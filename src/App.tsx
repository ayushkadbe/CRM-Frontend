import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { trackPageView } from "@/lib/analytics";
const NotFound = lazy(() => import("./pages/NotFound"));
const Index = lazy(() => import("./pages/Index"));
const Auth = lazy(() => import("./pages/Auth"));
const AboutUs = lazy(() => import("./pages/AboutUs"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const PrivacyPolicyCommitment = lazy(() => import("./pages/PrivacyPolicyCommitment"));
const TermsAndConditions = lazy(() => import("./pages/TermsAndConditions"));
const CookiePolicy = lazy(() => import("./pages/CookiePolicy"));
const Disclaimer = lazy(() => import("./pages/Disclaimer"));
const ContactUs = lazy(() => import("./pages/ContactUs"));
const Support = lazy(() => import("./pages/Support"));
const Changelog = lazy(() => import("./pages/Changelog"));
const Feedback = lazy(() => import("./pages/Feedback"));
const DebugTracking = lazy(() => import("./pages/DebugTracking"));
const Policies = lazy(() => import("./pages/Policies"));
const Install = lazy(() => import("./pages/Install"));
const Dashboard = lazy(() => import("./pages/Dashboard"));

const pageTitles: Record<string, string> = {
  "/": "Login - AzuWhat",
  "/landing": "AzuWhat - Smart Whatsapp Automation",
  "/policies": "Policies - AzuWhat",
  "/about-us": "About Us - AzuWhat",
  "/privacy-policy": "Privacy Policy - AzuWhat",
  "/privacy-policy-commitment": "Privacy Policy Commitment - AzuWhat",
  "/terms-and-conditions": "Terms & Conditions - AzuWhat",
  "/cookie-policy": "Cookie Policy - AzuWhat",
  "/disclaimer": "Disclaimer - AzuWhat",
  "/contact-us": "Contact Us - AzuWhat",
  "/support": "Support - AzuWhat",
  "/changelog": "Changelog - AzuWhat",
  "/feedback": "Feedback - AzuWhat",
  "/debug-tracking": "Debug Tracking - AzuWhat",
  "/install": "AzuWhat Installation - AzuWhat",
  "/app": "Dashboard - AzuWhat",
};

const RouteAnalytics = () => {
  const location = useLocation();

  useEffect(() => {
    trackPageView(location.pathname + location.search);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const title =
      pageTitles[location.pathname] ??
      "AzuWhat - Smart Whatsapp Automation";
    document.title = title;
  }, [location.pathname]);

  return null;
};

const App = () => (
  <TooltipProvider>
    <Toaster />
    <Sonner />
    <BrowserRouter>
      <RouteAnalytics />
      <Suspense fallback={<div className="min-h-screen bg-background" />}>
        <Routes>
          <Route path="/" element={<Auth />} />
          <Route path="/landing" element={<Index />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/privacy-policy-commitment" element={<PrivacyPolicyCommitment />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
          <Route path="/cookie-policy" element={<CookiePolicy />} />
          <Route path="/disclaimer" element={<Disclaimer />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/support" element={<Support />} />
          <Route path="/changelog" element={<Changelog />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/debug-tracking" element={<DebugTracking />} />
          <Route path="/policies" element={<Policies />} />
          <Route path="/install" element={<Install />} />
          <Route path="/app" element={<Dashboard />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  </TooltipProvider>
);

export default App;

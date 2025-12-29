import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Layout from "@/components/layout/Layout";
import HomePage from "@/pages/HomePage";
import AboutPage from "@/pages/AboutPage";
import ServicesPage from "@/pages/ServicesPage";
import ProjectsPage from "@/pages/ProjectsPage";
import TestimonialsPage from "@/pages/TestimonialsPage";
import ContactPage from "@/pages/ContactPage";
import QuotePage from "@/pages/QuotePage";
import NotFound from "@/pages/NotFound";
import AdminAuth from "@/pages/admin/AdminAuth";
import AdminProjects from "@/pages/admin/AdminProjects";
import AdminRoute from "@/components/admin/AdminRoute";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <LanguageProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Redirect root to Hebrew */}
            <Route path="/" element={<Navigate to="/he" replace />} />
            
            {/* Hebrew Routes */}
            <Route path="/he" element={<Layout><HomePage /></Layout>} />
            <Route path="/he/about" element={<Layout><AboutPage /></Layout>} />
            <Route path="/he/services" element={<Layout><ServicesPage /></Layout>} />
            <Route path="/he/projects" element={<Layout><ProjectsPage /></Layout>} />
            <Route path="/he/testimonials" element={<Layout><TestimonialsPage /></Layout>} />
            <Route path="/he/contact" element={<Layout><ContactPage /></Layout>} />
            <Route path="/he/quote" element={<Layout><QuotePage /></Layout>} />
            
            {/* Arabic Routes */}
            <Route path="/ar" element={<Layout><HomePage /></Layout>} />
            <Route path="/ar/about" element={<Layout><AboutPage /></Layout>} />
            <Route path="/ar/services" element={<Layout><ServicesPage /></Layout>} />
            <Route path="/ar/projects" element={<Layout><ProjectsPage /></Layout>} />
            <Route path="/ar/testimonials" element={<Layout><TestimonialsPage /></Layout>} />
            <Route path="/ar/contact" element={<Layout><ContactPage /></Layout>} />
            <Route path="/ar/quote" element={<Layout><QuotePage /></Layout>} />

            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminAuth />} />
            <Route
              path="/admin/projects"
              element={
                <AdminRoute>
                  <AdminProjects />
                </AdminRoute>
              }
            />
            
            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

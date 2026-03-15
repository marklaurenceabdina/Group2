import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { MainLayout } from "./components/layout/MainLayout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Reservations from "./pages/Reservations";
import Customers from "./pages/Customers";
import Accommodations from "./pages/Accommodations";
import Services from "./pages/Services";
import Inventory from "./pages/Inventory";
import Payments from "./pages/Payments";
import Analytics from "./pages/Analytics";
import UserLogs from "./pages/UserLogs";
import NotFound from "./pages/NotFound";
import { useAuth } from "./contexts/AuthContext";

const queryClient = new QueryClient();

// Protected Route wrapper for Manager-only pages
function ManagerRoute({ children }: { children: React.ReactNode }) {
  const { isManager, isAuthenticated, isLoading } = useAuth();

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-ocean border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!isManager) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      {/* Staff & Manager accessible routes */}
      <Route path="/dashboard" element={<MainLayout><Dashboard /></MainLayout>} />
      <Route path="/reservations" element={<MainLayout><Reservations /></MainLayout>} />
      <Route path="/customers" element={<MainLayout><Customers /></MainLayout>} />
      <Route path="/accommodations" element={<MainLayout><Accommodations /></MainLayout>} />
      <Route path="/services" element={<MainLayout><Services /></MainLayout>} />
      <Route path="/inventory" element={<MainLayout><Inventory /></MainLayout>} />
      <Route path="/payments" element={<MainLayout><Payments /></MainLayout>} />

      {/* Manager-only routes */}
      <Route
        path="/analytics"
        element={
          <ManagerRoute>
            <MainLayout><Analytics /></MainLayout>
          </ManagerRoute>
        }
      />
      <Route
        path="/logs"
        element={
          <ManagerRoute>
            <MainLayout><UserLogs /></MainLayout>
          </ManagerRoute>
        }
      />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

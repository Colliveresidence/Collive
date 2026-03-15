import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

import Home from "@/pages/Home";
import Search from "@/pages/Search";
import PropertyDetails from "@/pages/PropertyDetails";
import StudentDashboard from "@/pages/StudentDashboard";
import OwnerDashboard from "@/pages/OwnerDashboard";
import AdminPanel from "@/pages/AdminPanel";
import NotFound from "@/pages/not-found";
import Help from "@/pages/help";
import HowToBook from "@/pages/how-to-book";
import StudentGuides from "@/pages/student-guides";
import OwnerPolicies from "@/pages/owner-policies";
import Pricing from "@/pages/pricing";
import OwnerSupport from "@/pages/owner-support";
import Privacy from "@/pages/privacy";
import About from "@/pages/about";
import Careers from "@/pages/careers";
import Terms from "@/pages/terms";
import ListProperty from "@/pages/list-property";

import Cities from "./pages/Cities";
function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/search" component={Search} />
      <Route path="/property/:id" component={PropertyDetails} />
      <Route path="/dashboard" component={StudentDashboard} />
      <Route path="/dashboard/student" component={StudentDashboard} />
      <Route path="/dashboard/owner" component={OwnerDashboard} />
      <Route path="/admin" component={AdminPanel} />
      <Route path="/cities" component={Cities} />

      <Route path="/help" component={Help} />
      <Route path="/how-to-book" component={HowToBook} />
      <Route path="/student-guides" component={StudentGuides} />
      <Route path="/owner-policies" component={OwnerPolicies} />
      <Route path="/pricing" component={Pricing} />
      <Route path="/owner-support" component={OwnerSupport} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/about" component={About} />
      <Route path="/careers" component={Careers} />
      <Route path="/terms" component={Terms} />
      <Route path="/list-property" component={ListProperty} />

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen flex flex-col font-sans">
          <Navbar />
          <main className="flex-1">
            <Router />
          </main>
          <Footer />
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { LanguageProvider } from "./contexts/LanguageContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Recruitment from "@/pages/Recruitment";
import RecruitmentProfile from "@/pages/RecruitmentProfile";
import Team from "@/pages/Team";
import Projects from "@/pages/Projects";
import Legal from "@/pages/Legal";
import Admin from "@/pages/Admin";
import { ContactPage, FaqPage, PrivacyPage } from "@/pages/UtilityPages";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/team" component={Team} />
      <Route path="/projects" component={Projects} />
      <Route path="/recruitment" component={Recruitment} />
      <Route path="/recruitment/:profile" component={RecruitmentProfile} />
      <Route path="/faq" component={FaqPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/privacy" component={PrivacyPage} />
      <Route path="/legal" component={Legal} />
      <Route path="/admin" component={Admin} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <LanguageProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

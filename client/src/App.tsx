import { useState } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import AuthForm from "@/components/AuthForm";
import EventRegistrationForm from "@/components/EventRegistrationForm";
import TicketCard from "@/components/TicketCard";
import ProfileForm from "@/components/ProfileForm";

function Router() {
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showTicket, setShowTicket] = useState(false);
  const [ticketData, setTicketData] = useState<any>(null);

  const handleAuthSuccess = () => {
    console.log("Authentication successful");
    setIsAuthenticated(true);
  };

  const handleRegistrationSubmit = (data: any) => {
    console.log("Registration data:", data);
    const generatedTicket = {
      ticketId: `TF2025-${Math.random().toString(36).substr(2, 8).toUpperCase()}`,
      attendeeName: data.fullName,
      email: data.email,
      attendeeType: data.attendeeType,
      eventName: "Tech Fresh 2025",
      eventDate: "March 15-17, 2025 • 9:00 AM - 6:00 PM PST",
      eventLocation: "Silicon Valley Convention Center, CA"
    };
    setTicketData(generatedTicket);
    setShowTicket(true);
  };

  const handleDownloadTicket = () => {
    console.log("Downloading ticket...");
  };

  const mockUser = {
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    organization: "Stanford University"
  };

  return (
    <Switch>
      <Route path="/">
        {!isAuthenticated ? (
          <AuthForm 
            mode={authMode}
            onToggleMode={() => setAuthMode(authMode === "login" ? "signup" : "login")}
            onSuccess={handleAuthSuccess}
          />
        ) : showTicket && ticketData ? (
          <TicketCard ticket={ticketData} onDownload={handleDownloadTicket} />
        ) : (
          <EventRegistrationForm onSubmit={handleRegistrationSubmit} />
        )}
      </Route>
      <Route path="/profile">
        <ProfileForm user={mockUser} />
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Plus, Ticket } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { registrationApi, ticketApi } from "@/lib/api";
import type { Registration, Ticket as TicketType } from "@/types";

export default function Dashboard() {
  const { user } = useAuth();

  const { data: registrations, isLoading: registrationsLoading } = useQuery<Registration[]>({
    queryKey: ["/api/registrations"],
    queryFn: () => registrationApi.getAll(),
  });

  const { data: tickets, isLoading: ticketsLoading } = useQuery<TicketType[]>({
    queryKey: ["/api/tickets"],
    queryFn: () => ticketApi.getAll(),
  });

  const handleNewRegistration = () => {
    window.location.href = "/register";
  };

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">
          Welcome back, {user?.fullName?.split(" ")[0] || "there"}!
        </h1>
        <p className="text-muted-foreground">
          Manage your event registrations and tickets
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Registrations</CardTitle>
            <Ticket className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="stat-registrations">
              {registrationsLoading ? "..." : registrations?.length || 0}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Tickets</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="stat-tickets">
              {ticketsLoading ? "..." : tickets?.length || 0}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Events</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Registrations */}
        <Card>
          <CardHeader>
            <CardTitle>Your Registrations</CardTitle>
            <CardDescription>View and manage your event registrations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {registrationsLoading ? (
              <p className="text-muted-foreground text-center py-8">Loading...</p>
            ) : registrations && registrations.length > 0 ? (
              registrations.map((reg) => (
                <div
                  key={reg.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover-elevate"
                  data-testid={`registration-${reg.id}`}
                >
                  <div>
                    <p className="font-semibold">Tech Fresh 2025</p>
                    <p className="text-sm text-muted-foreground">{reg.attendeeType}</p>
                    <Badge
                      variant={reg.paymentStatus === "completed" ? "default" : "secondary"}
                      className="mt-2"
                    >
                      {reg.paymentStatus === "completed" ? "Paid" : "Pending Payment"}
                    </Badge>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground mb-4">No registrations yet</p>
                <Button onClick={handleNewRegistration} data-testid="button-new-registration">
                  <Plus className="h-4 w-4 mr-2" />
                  New Registration
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Upcoming Event */}
        <Card>
          <CardHeader>
            <CardTitle>Tech Fresh 2025</CardTitle>
            <CardDescription>Next Event</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Calendar className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium">March 15-17, 2025</p>
                  <p className="text-sm text-muted-foreground">9:00 AM - 6:00 PM PST</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium">Silicon Valley Convention Center</p>
                  <p className="text-sm text-muted-foreground">California, USA</p>
                </div>
              </div>
            </div>

            {(!registrations || registrations.length === 0) && (
              <Button
                className="w-full mt-4"
                onClick={handleNewRegistration}
                data-testid="button-register-now"
              >
                Register Now
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

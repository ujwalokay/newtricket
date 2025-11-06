import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Calendar, MapPin, User, Hash } from "lucide-react";
import { ticketApi, registrationApi } from "@/lib/api";
import type { Ticket, Registration } from "@/types";

export default function TicketsPage() {
  const { data: tickets, isLoading } = useQuery<Ticket[]>({
    queryKey: ["/api/tickets"],
    queryFn: () => ticketApi.getAll(),
  });

  const { data: registrations } = useQuery<Registration[]>({
    queryKey: ["/api/registrations"],
    queryFn: () => registrationApi.getAll(),
  });

  const handleDownload = (ticketId: string) => {
    console.log("Downloading ticket:", ticketId);
    // In production, generate PDF here
  };

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">My Tickets</h1>
        <p className="text-muted-foreground">
          View and download your event tickets
        </p>
      </div>

      {isLoading ? (
        <p className="text-center py-12 text-muted-foreground">Loading tickets...</p>
      ) : tickets && tickets.length > 0 ? (
        <div className="grid gap-6">
          {tickets.map((ticket) => {
            const registration = registrations?.find((r) => r.id === ticket.registrationId);
            
            return (
              <Card key={ticket.id} data-testid={`ticket-${ticket.id}`}>
                <div className="bg-gradient-to-r from-primary to-primary/80 p-6">
                  <div className="flex items-center justify-between text-primary-foreground">
                    <div>
                      <p className="text-lg font-semibold">{ticket.eventName}</p>
                      <p className="text-sm opacity-90">Official Event Ticket</p>
                    </div>
                    <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                      {registration?.attendeeType || "Standard"}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <User className="h-5 w-5 text-muted-foreground mt-0.5" />
                        <div>
                          <p className="text-sm text-muted-foreground">Attendee</p>
                          <p className="font-medium">{registration?.fullName || "N/A"}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Hash className="h-5 w-5 text-muted-foreground mt-0.5" />
                        <div>
                          <p className="text-sm text-muted-foreground">Ticket Number</p>
                          <p className="font-mono text-sm">{ticket.ticketNumber}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                        <div>
                          <p className="text-sm text-muted-foreground">Event Date</p>
                          <p className="font-medium">{ticket.eventDate}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                        <div>
                          <p className="text-sm text-muted-foreground">Location</p>
                          <p className="font-medium">{ticket.eventLocation}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-center bg-muted rounded-lg p-6">
                      <div className="text-center">
                        <div className="w-32 h-32 bg-white border-4 border-border rounded-lg flex items-center justify-center mb-2">
                          <div className="text-xs text-muted-foreground">QR Code</div>
                        </div>
                        <p className="text-xs text-muted-foreground">Scan at venue</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex gap-4">
                    <Button
                      className="flex-1"
                      onClick={() => handleDownload(ticket.id)}
                      data-testid={`button-download-${ticket.id}`}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download PDF
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <Calendar className="h-4 w-4 mr-2" />
                      Add to Calendar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>No Tickets Yet</CardTitle>
            <CardDescription>Complete your registration to receive your ticket</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => window.location.href = "/register"}>
              Register for Event
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

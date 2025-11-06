import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Download, Calendar, MapPin, User, Hash } from "lucide-react";
import logoImage from "@assets/generated_images/Tech_Fresh_event_logo_3d5231c8.png";

interface TicketData {
  ticketId: string;
  attendeeName: string;
  email: string;
  attendeeType: string;
  eventName: string;
  eventDate: string;
  eventLocation: string;
}

interface TicketCardProps {
  ticket: TicketData;
  onDownload: () => void;
}

export default function TicketCard({ ticket, onDownload }: TicketCardProps) {
  return (
    <div className="min-h-screen bg-background p-4 py-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
            <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold">Registration Successful!</h1>
          <p className="text-muted-foreground">Your ticket for Tech Fresh 2025 is ready</p>
        </div>

        <Card className="overflow-hidden">
          <div className="bg-gradient-to-r from-primary to-primary/80 p-6">
            <div className="flex items-center justify-between text-primary-foreground">
              <div>
                <img src={logoImage} alt="Tech Fresh" className="h-12 object-contain mb-2 brightness-0 invert" />
                <p className="text-sm opacity-90">Official Event Ticket</p>
              </div>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                {ticket.attendeeType}
              </Badge>
            </div>
          </div>

          <CardContent className="p-6 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <User className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Attendee Name</p>
                      <p className="font-medium" data-testid="text-attendee-name">{ticket.attendeeName}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Hash className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Ticket ID</p>
                      <p className="font-mono text-sm" data-testid="text-ticket-id">{ticket.ticketId}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center bg-muted rounded-lg p-6">
                <div className="text-center">
                  <div className="w-32 h-32 bg-white border-4 border-border rounded-lg flex items-center justify-center mb-2">
                    <div className="text-xs text-muted-foreground">QR Code</div>
                  </div>
                  <p className="text-xs text-muted-foreground">Scan at venue entrance</p>
                </div>
              </div>
            </div>

            <div className="border-t pt-6 space-y-3">
              <h3 className="font-semibold mb-4">Event Details</h3>
              
              <div className="flex items-start gap-3">
                <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Date & Time</p>
                  <p className="font-medium" data-testid="text-event-date">{ticket.eventDate}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-medium" data-testid="text-event-location">{ticket.eventLocation}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button 
            className="flex-1"
            onClick={onDownload}
            data-testid="button-download"
          >
            <Download className="h-4 w-4 mr-2" />
            Download Ticket (PDF)
          </Button>
          <Button 
            variant="outline"
            className="flex-1"
            onClick={() => console.log("Add to calendar clicked")}
            data-testid="button-add-calendar"
          >
            <Calendar className="h-4 w-4 mr-2" />
            Add to Calendar
          </Button>
        </div>

        <Card className="bg-muted/50">
          <CardHeader>
            <CardTitle className="text-lg">What's Next?</CardTitle>
            <CardDescription>Prepare for an amazing experience</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>✓ Check your email for confirmation and additional details</p>
            <p>✓ Download your ticket and save it on your device</p>
            <p>✓ Arrive 30 minutes early for check-in on event day</p>
            <p>✓ Bring a valid ID for verification</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

import TicketCard from "../TicketCard";

export default function TicketCardExample() {
  const mockTicket = {
    ticketId: "TF2025-A7B3C9D1",
    attendeeName: "John Doe",
    email: "john.doe@example.com",
    attendeeType: "Professional",
    eventName: "Tech Fresh 2025",
    eventDate: "March 15-17, 2025 • 9:00 AM - 6:00 PM PST",
    eventLocation: "Silicon Valley Convention Center, CA"
  };

  return (
    <TicketCard 
      ticket={mockTicket}
      onDownload={() => console.log("Download ticket clicked")}
    />
  );
}

import { Ticket } from "@/components/ui/tickets/ticket"
import { Ticket as TicketType } from "@/lib/types";

const tickets: TicketType =
  {
    id: "144ffnrncjxisoejsnxkwjriwhfnd",
    url: "https://www.google.com",
    title: "Ticket 1",
    type: "ticket",
    status: "active",
  }

export default function TicketsPage() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <Ticket ticket={tickets} />
      </div>
    </div>
  )
}
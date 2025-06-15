"use client"

import { Ticket as TicketType } from "@/lib/types";
import { useQRCode } from "next-qrcode";
import { Card, CardContent, CardDescription } from "../card";

export function Ticket({ ticket }: { ticket: TicketType }) {
  const { SVG } = useQRCode();

    return (
    <div className="relative overflow-hidden rounded-3xl h-96 w-96 bg-neutral-950">
      {/* side dents */}
      <span className="absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-background rounded-full pointer-events-none" />
      <span className="absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-background rounded-full pointer-events-none" />
      
      <div className="flex flex-col items-center justify-center h-full">
        <div className="overflow-hidden rounded-lg">
          <SVG
            text={ticket.url}
            options={{
              margin: 2,
              width: 200,
            }}
          />
        </div>
      </div>
    </div>
  );
}
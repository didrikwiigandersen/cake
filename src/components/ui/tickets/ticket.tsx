"use client"

import { Ticket as TicketType } from "@/lib/types";
import { useQRCode } from 'next-qrcode';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../card";

export function Ticket({
  ticket,
}: {
  ticket: TicketType
}) {
    const { SVG } = useQRCode();
    return (
        <Card>
            {/* <CardHeader>
                <CardTitle>{ticket.title}</CardTitle>
            </CardHeader> */}
            <CardContent>
                <div className="flex flex-col justify-center items-center gap-2">
                <SVG
                    text={ticket.url}
                    options={{
                        margin: 2,
                        width: 300,
                        color: {
                            dark: '#000000',
                            light: '#ffffff',
                        },
                    }}
                    />
                <CardDescription>
                    {ticket.id}
                </CardDescription>
                </div>
            </CardContent>
        </Card>
    )
}




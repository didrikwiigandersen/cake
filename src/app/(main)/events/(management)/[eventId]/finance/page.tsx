/* The finance page. */

import { Label } from "@/components/ui/label";
import { ChartAreaInteractive } from "@/components/ui/events/finance/chart-area-interactive";
import TotalRevenueCard from "@/components/ui/events/finance/total-revenue-card";
import TotalTicketsSoldCard from "@/components/ui/events/finance/total-tickets-sold-card";

export default function FinancePage() {
    return (
        <div className="h-full w-full bg-red-500">
            <div className="m-6 flex flex-col gap-6 bg-blue-500">
                {/* Total revenue and total profit */}
                <div className="flex flex-row gap-6">
                    <TotalRevenueCard />
                    <TotalTicketsSoldCard />
                </div>

                {/* Revenue by ticket type over time */}
                <div className="w-full">
                <ChartAreaInteractive/>
                </div>
            </div>
        </div>
    )
}


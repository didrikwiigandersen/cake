/* The finance page. */

import { RevenueByTicketChart } from "@/components/ui/events/finance/revenue-by-ticket-chart";
import BarChartCard from "@/components/ui/events/finance/bar-chart-card";
import FinanceMetricCard from "@/components/ui/events/finance/finance-metric-card";

export default function FinancePage() {
    return (
        <div className="h-full w-full">
            <div className="m-6 flex flex-col gap-6 ">

                {/* Total revenue, profit, and tickets sold */}
                <div className="flex flex-row gap-6">
                    <FinanceMetricCard
                        title="Total Revenue"
                        value="$15,231.89"
                        trendPercentage="+20.1%"
                    />
                    
                    <FinanceMetricCard
                        title="Net Profit"
                        value="$3,847.52"
                        trendPercentage="+15.3%"
                    />
                    
                    <FinanceMetricCard
                        title="Tickets Sold"
                        value="1,247"
                        trendPercentage="-5.2%"
                    />

                    <FinanceMetricCard
                        title="Tickets Sold"
                        value="1,247"
                        trendPercentage="-5.2%"
                    />
                </div>
                {/* Revenue by ticket type over time */}
                <div className="w-full">
                    <RevenueByTicketChart />
                </div>

                <div className="flex gap-6">


                </div>
            </div>
        </div>
    )
}


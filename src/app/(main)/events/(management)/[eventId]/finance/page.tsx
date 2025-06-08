/* The finance page. */

import { RevenueByTicketChart } from "@/components/ui/events/finance/revenue-by-ticket-chart";
import FinanceMetricCard from "@/components/ui/events/finance/finance-metric-card";
import { RevenueByTypePieChart } from "@/components/ui/events/finance/revenue-by-type-pie-chart";
import { ProfitFeesTable } from "@/components/ui/events/finance/profit-fees-table";

export default function FinancePage() {
    return (
        <div className="h-full w-full p-6">
            <div className="flex w-full h-full justify-center">
                <div className="flex flex-col gap-6 w-full max-w-300 h-full">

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
                            title="Refunds"
                            value="$1,231.89"
                            trendPercentage="+10.2%"
                        />
                    </div>

                    {/* Revenue by ticket type over time */}
                    <div className="w-full flex gap-6">
                        <div className="basis-7/10">
                            <RevenueByTicketChart />
                        </div>
                        <div className="basis-3/10 h-full">
                            <RevenueByTypePieChart />
                        </div>
                    </div>
                    {/* Profit and fees breakdown */}
                    <div className="w-full">
                        <ProfitFeesTable />
                    </div>
                </div>
            </div>
        </div>
    )
}


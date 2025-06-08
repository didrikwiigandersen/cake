import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, Info } from "lucide-react"
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@/components/ui/tooltip"
import Link from "next/link"

// Mock data for ticket types - this would come from your event data
const ticketTypes = [
  {
    name: "General Admission",
    price: 25.00,
    quantitySold: 450,
  },
  {
    name: "VIP",
    price: 75.00,
    quantitySold: 120,
  },
  {
    name: "Student",
    price: 15.00,
    quantitySold: 200,
  },
  {
    name: "Early Bird",
    price: 20.00,
    quantitySold: 300,
  },
]

// Calculate totals
const calculateRevenue = (price: number, quantity: number) => price * quantity
const totalRevenue = ticketTypes.reduce((sum, ticket) => sum + calculateRevenue(ticket.price, ticket.quantitySold), 0)
const cakeFees = totalRevenue * 0.029 + 0.30 * ticketTypes.reduce((sum, ticket) => sum + ticket.quantitySold, 0) // 2.9% + $0.30 per ticket
const netProfit = totalRevenue - cakeFees

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}

export function ProfitFeesTable() {
  return (
    <div className="mb-6">
      <Card>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="font-bold">Ticket Type</TableHead>
                <TableHead className="text-right font-bold">Price</TableHead>
                <TableHead className="text-right font-bold">Quantity Sold</TableHead>
                <TableHead className="text-right font-bold">Revenue</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ticketTypes.map((ticket) => (
                <TableRow key={ticket.name}>
                  <TableCell className="font-medium">{ticket.name}</TableCell>
                  <TableCell className="text-right">{formatCurrency(ticket.price)}</TableCell>
                  <TableCell className="text-right">{ticket.quantitySold}</TableCell>
                  <TableCell className="text-right font-medium">
                    {formatCurrency(calculateRevenue(ticket.price, ticket.quantitySold))}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell colSpan={3} className="font-semibold">Total Revenue</TableCell>
                <TableCell className="text-right font-semibold">{formatCurrency(totalRevenue)}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell colSpan={3} className="text-muted-foreground">
                  <div className="flex flex-row gap-2 items-center">
                      Cake Fees
                      <TooltipProvider>
                          <Tooltip>
                              <TooltipTrigger asChild>
                                  <Info className="w-4 h-4" />
                              </TooltipTrigger>
                                                            <TooltipContent>
                                  <div className="flex items-center gap-2">
                                      <p>Cake takes $0.30 per ticket + 2.9% of the ticket price.</p>
                                      <Link 
                                        href="/"
                                        className="font-bold inline-flex items-center gap-1 text-sm">
                                          Learn more
                                          <ArrowRight className="w-4 h-4" />
                                      </Link>
                                  </div>
                                </TooltipContent>
                          </Tooltip>
                      </TooltipProvider>
                  </div>
                </TableCell>
                <TableCell className="text-right text-muted-foreground">
                  ({formatCurrency(cakeFees)})
                </TableCell>
              </TableRow>
              <TableRow className="border-t-2">
                <TableCell colSpan={3} className="font-semibold">Net Profit</TableCell>
                <TableCell className="text-right font-bold">
                  {formatCurrency(netProfit)}
                </TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
} 

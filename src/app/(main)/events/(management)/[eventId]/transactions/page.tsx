/*
 * The transactions page.
 * 
 * Used shadcn ui and AI.
 */

import { columns, Payment } from "@/components/ui/events/transactions/columns"
import { DataTable } from "@/components/ui/events/transactions/data-table"

async function getData(): Promise<Payment[]> {
    // Fetch data from your API here.
    return [
      {
        id: "728ed52f",
        name: "John Doe",
        email: "m@example.com",
        paymentMethod: "credit_card",
        ticketType: "VIP",
        amount: 100,
        currency: "USD",
        status: "paid",
        purchaseTime: "2024-01-15T10:30:00Z",
      },
      {
        id: "489e1d42",
        name: "Didrik Wiig-Andersen",
        email: "didrik@gmail.com",
        paymentMethod: "paypal",
        ticketType: "General Admission",
        amount: 75,
        currency: "USD",
        status: "paid",
        purchaseTime: "2024-01-14T14:22:00Z",
      },
      {
        id: "728ed53g",
        name: "Jane Smith",
        email: "jane@example.com",
        paymentMethod: "apple_pay",
        ticketType: "Early Bird",
        amount: 60,
        currency: "USD",
        status: "paid",
        purchaseTime: "2024-01-13T09:15:00Z",
      },
      {
        id: "928ed54h",
        name: "Mike Johnson",
        email: "mike@example.com",
        paymentMethod: "google_pay",
        ticketType: "VIP",
        amount: 100,
        currency: "USD",
        status: "refunded",
        purchaseTime: "2024-01-12T16:45:00Z",
      },
      {
        id: "128ed55i",
        name: "Sarah Wilson",
        email: "sarah@example.com",
        paymentMethod: "debit_card",
        ticketType: "General Admission",
        amount: 75,
        currency: "USD",
        status: "paid",
        purchaseTime: "2024-01-11T11:20:00Z",
      },
      {
        id: "328ed56j",
        name: "Chris Brown",
        email: "chris@example.com",
        paymentMethod: "bank_transfer",
        ticketType: "Student",
        amount: 40,
        currency: "USD",
        status: "paid",
        purchaseTime: "2024-01-10T13:30:00Z",
      },
      {
        id: "528ed57k",
        name: "Lisa Garcia",
        email: "lisa@example.com",
        paymentMethod: "credit_card",
        ticketType: "VIP",
        amount: 100,
        currency: "USD",
        status: "paid",
        purchaseTime: "2024-01-09T15:10:00Z",
      },
      {
        id: "728ed58l",
        name: "David Lee",
        email: "david@example.com",
        paymentMethod: "paypal",
        ticketType: "General Admission",
        amount: 75,
        currency: "USD",
        status: "paid",
        purchaseTime: "2024-01-08T08:45:00Z",
      },
      {
        id: "928ed59m",
        name: "Emma Taylor",
        email: "emma@example.com",
        paymentMethod: "apple_pay",
        ticketType: "Early Bird",
        amount: 60,
        currency: "USD",
        status: "paid",
        purchaseTime: "2024-01-07T12:20:00Z",
      },
      {
        id: "128ed60n",
        name: "Alex Martinez",
        email: "alex@example.com",
        paymentMethod: "credit_card",
        ticketType: "VIP",
        amount: 100,
        currency: "USD",
        status: "paid",
        purchaseTime: "2024-01-06T17:30:00Z",
      },
      {
        id: "328ed61o",
        name: "Ryan Thompson",
        email: "ryan@example.com",
        paymentMethod: "google_pay",
        ticketType: "Student",
        amount: 40,
        currency: "USD",
        status: "refunded",
        purchaseTime: "2024-01-05T14:15:00Z",
      },
    ]
  }

  export default async function TransactionsPage() {
    const data = await getData()
    return (
        <div className="w-full m-6">
            <div className="container mx-auto">
                <DataTable columns={columns} data={data} />
            </div>
        </div>
    )
  }
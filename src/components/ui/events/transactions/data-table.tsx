/*
 * The table for the transactions page.
 * 
 * Used shadcn ui and AI.
*/

"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Download } from "lucide-react"

import {
    ColumnDef,
    ColumnFiltersState,
    SortingState,
    VisibilityState,
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    useReactTable,
  } from "@tanstack/react-table"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { DataTablePagination } from "./data-table-pagination"
import { DataTableViewOptions } from "./data-table-column-toggle"
import { Payment } from "./columns"

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
}

export function DataTable<TData, TValue>({
  columns,
  data,
}: DataTableProps<TData, TValue>) {
    const [sorting, setSorting] = React.useState<SortingState>([])
    const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
    const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})
    const [globalFilter, setGlobalFilter] = React.useState("")

    const table = useReactTable({
        data,
        columns,
        onSortingChange: setSorting,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        onColumnFiltersChange: setColumnFilters,
        getFilteredRowModel: getFilteredRowModel(),
        onColumnVisibilityChange: setColumnVisibility,
        globalFilterFn: (row, columnId, filterValue) => {
          const payment = row.original as Payment
          const searchValue = filterValue.toLowerCase()
          
          return (
            payment.name.toLowerCase().includes(searchValue) ||
            payment.email.toLowerCase().includes(searchValue) ||
            payment.id.toLowerCase().includes(searchValue)
          )
        },
        state: {
          sorting,
          columnFilters,
          columnVisibility,
          globalFilter,
        },
    })

    const downloadCSV = () => {
      const csvData = table.getFilteredRowModel().rows.map(row => {
        const payment = row.original as Payment
        return {
          Name: payment.name,
          Email: payment.email,
          "Payment Method": payment.paymentMethod,
          "Ticket Type": payment.ticketType,
          Amount: payment.amount,
          Currency: payment.currency,
          Status: payment.status,
          "Purchase Time": payment.purchaseTime,
          "Payment ID": payment.id,
        }
      })

      const csvContent = [
        Object.keys(csvData[0] || {}).join(","),
        ...csvData.map(row => Object.values(row).join(","))
      ].join("\n")

      const blob = new Blob([csvContent], { type: "text/csv" })
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `payments-${new Date().toISOString().split('T')[0]}.csv`
      a.click()
      window.URL.revokeObjectURL(url)
    }

    // Get unique values for filters
    const uniqueStatuses = Array.from(new Set((data as Payment[]).map(item => item.status)))
    const uniqueTicketTypes = Array.from(new Set((data as Payment[]).map(item => item.ticketType)))

  return (
    <div className="space-y-4">
      {/* Search and Filters Row */}
      <div className="flex items-center space-x-2">
        <Input
          placeholder="Search by name, email, or order ID..."
          value={globalFilter ?? ""}
          onChange={(event) => setGlobalFilter(String(event.target.value))}
          className="max-w-sm"
        />
        
        <Select
          value={(table.getColumn("status")?.getFilterValue() as string) ?? ""}
          onValueChange={(value) =>
            table.getColumn("status")?.setFilterValue(value === "all" ? "" : value)
          }
        >
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            {uniqueStatuses.map((status) => (
              <SelectItem key={status} value={status}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={(table.getColumn("ticketType")?.getFilterValue() as string) ?? ""}
          onValueChange={(value) =>
            table.getColumn("ticketType")?.setFilterValue(value === "all" ? "" : value)
          }
        >
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Ticket Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            {uniqueTicketTypes.map((type) => (
              <SelectItem key={type} value={type}>
                {type}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Clear Filters */}
        {(globalFilter || table.getState().columnFilters.length > 0) && (
          <Button
            variant="ghost"
            onClick={() => {
              setGlobalFilter("")
              table.resetColumnFilters()
            }}
            className="h-8 px-2 lg:px-3"
          >
            Clear
          </Button>
        )}

        <div className="flex-1" />
        
        <Button
          variant="outline"
          size="sm"
          onClick={downloadCSV}
        >
          <Download className="mr-2 h-4 w-4" />
          Download CSV
        </Button>
        
        <DataTableViewOptions table={table} />
      </div>

      {/* Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <DataTablePagination table={table} />
    </div>
  )
}

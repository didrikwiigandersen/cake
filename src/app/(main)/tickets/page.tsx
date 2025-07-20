export default function TicketsPage() {
    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-semibold text-zinc-900 mb-8">My Tickets</h1>
            
            {/* Centered no tickets message */}
            <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
                <h2 className="text-2xl font-semibold text-zinc-900 mb-4">You have no tickets</h2>
                <p className="text-zinc-600 max-w-md">
                    When you purchase a ticket they will be displayed here.
                </p>
            </div>
        </div>
    )
}
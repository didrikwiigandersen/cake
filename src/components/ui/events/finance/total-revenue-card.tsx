import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@radix-ui/react-label";

export default function TotalRevenueCard() {
    return (
        <Card className="w-72 h-40 flex flex-col justify-center">
            <CardHeader>
                <Label className="text-sm font-medium">Total Revenue</Label>
                <CardTitle className="text-4xl font-bold">$15,231.89</CardTitle>
                <CardDescription>+20.1% from yesterday</CardDescription>
            </CardHeader>
        </Card>
    );
}
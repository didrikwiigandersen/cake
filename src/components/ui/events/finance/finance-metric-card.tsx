import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../card";
import { Info, TrendingUp, TrendingDown } from "lucide-react";
import { Badge } from "../../badge";

interface FinanceMetricCardProps {
    title: string;
    value: string;
    trendPercentage: string;
}

export default function FinanceMetricCard({
    title,
    value,
    trendPercentage
}: FinanceMetricCardProps) {
    // Parse the trend percentage to determine direction
    const numericValue = parseFloat(trendPercentage.replace(/[^\d.-]/g, ''));
    const isUpTrend = numericValue > 0;
    const TrendIcon = isUpTrend ? TrendingUp : TrendingDown;
    const trendDescription = isUpTrend ? "Trending up this week" : "Trending down this week";
    const detailedDescription = `${title} ${isUpTrend ? 'grew' : 'declined'} ${trendPercentage} compared to last week`;

    return (
        <Card className="w-72 h-58 w-max-72 h-max-58 flex flex-col">
            <CardHeader>
                <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                        <CardDescription className="text-sm font-medium">{title}</CardDescription>
                        <Info className="w-4 h-4 text-muted-foreground" />
                    </div>
                    <Badge variant="outline">
                        <TrendIcon className="w-4 h-4" /> 
                        <p className="font-medium font-mono">{trendPercentage}</p>
                    </Badge>
                </div>
                <CardTitle className="text-3xl font-bold font-mono">{value}</CardTitle>
            </CardHeader>

            <CardContent>
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                        <CardTitle className="text-sm font-bold">{trendDescription}</CardTitle>
                        <TrendIcon className="w-4 h-4" />
                    </div>
                    <CardDescription className="text-sm font-medium">{detailedDescription}</CardDescription>
                </div>
            </CardContent>
        </Card>
    );
}
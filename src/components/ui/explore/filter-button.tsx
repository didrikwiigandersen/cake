import { Button } from "@/components/ui/button";
import { Music, Drama, Trophy, Palette } from "lucide-react";


export default function FilterButton() {
    return (
       
        <div className="flex flex-row gap-6">
            <Button variant="outline" className="flex flex-col h-18 w-18">
                <Music />
                <span>Music</span>
            </Button>

            <Button variant="outline" className="flex flex-col h-18 w-18">
                <Drama />
                <span>Shows</span>
            </Button>

            <Button variant="outline" className="flex flex-col h-18 w-18">
                <Trophy />
                <span>Sports</span>
            </Button>

            <Button variant="outline" className="flex flex-col h-18 w-18">
                <Palette />
                <span>Arts</span>
            </Button>
        </div>
    )
}

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-full flex flex-col">
      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Column - Text Content */}
            <div className="flex flex-col justify-center">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-6xl font-bold text-zinc-900 leading-tight">
                  Discover where it's happening
                </h1>
                <p className="text-lg text-zinc-600 max-w-md">
                  Social experiences based on your network.
                </p>
              </div>
              
              <div className="flex gap-4 mt-6">
                <Button asChild size="lg" className="px-8">
                  <Link href="/signup">Sign up</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="px-8">
                  <Link href="/explore">Explore events</Link>
                </Button>
              </div>
            </div>

            {/* Right Column - Large Box */}
            <div className="flex justify-center lg:justify-end">
              <div className="bg-black rounded-xl w-full max-w-lg h-[28rem] lg:h-[36rem]" />
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
    </div>
  );
}

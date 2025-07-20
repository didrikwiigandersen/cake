/* Renders the left navigation bar used in the events pane */

'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, History, UserPlus, Coins, Info, ChevronDown, ChevronRight, Plus, FileText } from "lucide-react";
import { useState, useEffect } from "react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ActiveEventCard } from "@/lib/types";

interface MainVerticalNavProps {
    className?: string;
}

export default function MainVerticalNav({ className }: MainVerticalNavProps) {
    const pathname = usePathname();
    const [expandedSections, setExpandedSections] = useState<{
      active: boolean;
      past: boolean;
    }>({
      active: false,
      past: false,
    });

    const [activeEvents, setActiveEvents] = useState<ActiveEventCard[]>([]);
    const [pastEvents, setPastEvents] = useState<ActiveEventCard[]>([]);
    const [loading, setLoading] = useState(true);

    // Fetch events when component mounts
    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const [activeResponse, pastResponse] = await Promise.all([
                    fetch('/api/events/active'),
                    fetch('/api/events/past')
                ]);
                
                if (activeResponse.ok) {
                    const activeData = await activeResponse.json();
                    setActiveEvents(activeData);
                }
                
                if (pastResponse.ok) {
                    const pastData = await pastResponse.json();
                    setPastEvents(pastData);
                }
            } catch (error) {
                console.error('Error fetching events:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchEvents();
    }, []);

    const toggleSection = (section: keyof typeof expandedSections) => {
        // Don't toggle if there are no events for that section
        if (section === 'active' && activeEvents.length === 0) return;
        if (section === 'past' && pastEvents.length === 0) return;
        
        setExpandedSections(prev => ({
            ...prev,
            [section]: !prev[section]
        }));
    };

    const isCurrentPage = (path: string) => pathname === path;

    return (
        <div className={cn("flex flex-col h-full bg-muted/40 border-r border-border", className)}>
          {/* Scrollable content area */}
          <div className="flex-1 overflow-y-auto">
            <div className="my-6 mx-4">
              <p className="text-xs text-muted-foreground px-3">Events</p>

              {/* Active events */}
              <div className="flex flex-col gap-1 mt-3">
                <div className="flex flex-col">
                  <div className={`flex items-center rounded-lg hover:bg-muted/90 transition-colors ${
                    isCurrentPage('/events/active') ? 'bg-muted/90' : ''
                  }`}>
                    <Link 
                      href="/events/active"
                      className="flex-1 px-3 py-2"
                    >
                      <div className="flex items-center gap-2">
                        <CalendarCheck className="w-4 h-4" />
                        <p className="text-sm text-foreground">Active</p>
                        {activeEvents.length > 0 && (
                          <span className="text-xs text-muted-foreground">({activeEvents.length})</span>
                        )}
                      </div>
                    </Link>
                    {/* Only show dropdown arrow if there are active events */}
                    {activeEvents.length > 0 && (
                      <button
                        onClick={() => toggleSection('active')}
                        className="p-2 hover:bg-muted/50 rounded-r-lg transition-colors"
                      >
                        {expandedSections.active ? 
                          <ChevronDown className="w-4 h-4" /> : 
                          <ChevronRight className="w-4 h-4" />
                        }
                      </button>
                    )}
                  </div>
                  
                  {/* Active events dropdown */}
                  {expandedSections.active && activeEvents.length > 0 && (
                    <div className="ml-6 mt-1 space-y-1">
                      {activeEvents.map((event) => (
                        <Link
                          key={event.id}
                          href={`/events/${event.id}/finance`}
                          className="block px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded transition-colors"
                        >
                          {event.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* Past events */}
                <div className="flex flex-col">
                  <div className={`flex items-center rounded-lg hover:bg-muted/90 transition-colors ${
                    isCurrentPage('/events/past') ? 'bg-muted/90' : ''
                  }`}>
                    <Link 
                      href="/events/past"
                      className="flex-1 px-3 py-2"
                    >
                      <div className="flex items-center gap-2">
                        <History className="w-4 h-4" />
                        <p className="text-sm text-foreground">Past</p>
                        {pastEvents.length > 0 && (
                          <span className="text-xs text-muted-foreground">({pastEvents.length})</span>
                        )}
                      </div>
                    </Link>
                    {/* Only show dropdown arrow if there are past events */}
                    {pastEvents.length > 0 && (
                      <button
                        onClick={() => toggleSection('past')}
                        className="p-2 hover:bg-muted/50 rounded-r-lg transition-colors"
                      >
                        {expandedSections.past ? 
                          <ChevronDown className="w-4 h-4" /> : 
                          <ChevronRight className="w-4 h-4" />
                        }
                      </button>
                    )}
                  </div>
                  
                  {/* Past events dropdown */}
                  {expandedSections.past && pastEvents.length > 0 && (
                    <div className="ml-6 mt-1 space-y-1">
                      {pastEvents.map((event) => (
                        <Link
                          key={event.id}
                          href={`/events/${event.id}/finance`}
                          className="block px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded transition-colors"
                        >
                          {event.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* Invites - Simple link without dropdown */}
                <Link 
                  href="/events/invites"
                  className={`rounded-lg px-3 py-2 hover:bg-muted/90 transition-colors ${
                    isCurrentPage('/events/invites') ? 'bg-muted/90' : ''
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <UserPlus className="w-4 h-4" />
                    <p className="text-sm text-foreground">Invites</p>
                  </div>
                </Link>

                {/* Payouts - Simple link without dropdown */}
                <Link 
                  href="/events/payouts"
                  className={`rounded-lg px-3 py-2 hover:bg-muted/90 transition-colors ${
                    isCurrentPage('/events/payouts') ? 'bg-muted/90' : ''
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Coins className="w-4 h-4" />
                    <p className="text-sm text-foreground">Payouts</p>
                  </div>
                </Link>

                {/* Divider */}
                <div className="h-px w-full bg-muted my-4" />
                
                {/* Create Event Button */}
                <Link 
                  href="/events/create"
                  className="w-full"
                >
                <Button 
                  className="w-full justify-start gap-2 px-3 mb-2 cursor-pointer" 
                  variant="default"
                  size="sm"
                >
                  <Plus className="w-4 h-4" />
                  Create Event
                </Button>
                </Link>


                {/* See Drafts Link */}
                <Link 
                  href="/events/drafts"
                  className={`rounded-lg px-3 py-2 hover:bg-muted/90 transition-colors ${
                    isCurrentPage('/events/drafts') ? 'bg-muted/90' : ''
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    <p className="text-sm text-foreground">See Drafts</p>
                  </div>
                </Link>

                <div className="h-px w-full bg-muted my-4" />
                
              </div>
            </div>
          </div>

          {/* Sticky Help/Support Button */}
          <div className="border-t border-border/50 m-6 pt-4">
            <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2 px-3 hover:opacity-70 transition-opacity cursor-pointer">
                  <Info className="w-4 h-4" />
                  <p className="text-sm text-foreground">Help</p>
               </div>
            </div>
          </div>
        </div>
    )
}

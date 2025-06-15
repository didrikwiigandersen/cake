/* Renders the left navigation bar used in the events pane */

'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, History, UserPlus, Coins, Info, ChevronDown, ChevronRight, Plus, FileText } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface MainVerticalNavProps {
    className?: string;
}

// Dummy event data
const dummyEvents = {
  active: [
    { id: 1, title: "Tech Conference 2024", slug: "tech-conference-2024" },
    { id: 2, title: "Product Launch Event", slug: "product-launch-event" },
    { id: 3, title: "Team Building Retreat", slug: "team-building-retreat" },
    { id: 4, title: "AI Summit San Francisco", slug: "ai-summit-san-francisco" },
    { id: 5, title: "DevOps Workshop Series", slug: "devops-workshop-series" },
    { id: 6, title: "Startup Pitch Competition", slug: "startup-pitch-competition" },
    { id: 7, title: "Blockchain Developer Meetup", slug: "blockchain-developer-meetup" },
    { id: 8, title: "UX/UI Design Bootcamp", slug: "ux-ui-design-bootcamp" },
    { id: 9, title: "Cloud Security Conference", slug: "cloud-security-conference" },
    { id: 10, title: "Mobile App Development Workshop", slug: "mobile-app-development-workshop" },
    { id: 11, title: "Data Science Symposium", slug: "data-science-symposium" },
    { id: 12, title: "Machine Learning Expo", slug: "machine-learning-expo" },
    { id: 13, title: "Cybersecurity Awareness Training", slug: "cybersecurity-awareness-training" },
    { id: 14, title: "React Advanced Patterns Workshop", slug: "react-advanced-patterns-workshop" },
    { id: 15, title: "Python for Data Analytics", slug: "python-for-data-analytics" },
  ],
  past: [
    { id: 16, title: "Annual Company Meeting 2023", slug: "annual-company-meeting-2023" },
    { id: 17, title: "Holiday Party 2023", slug: "holiday-party-2023" },
    { id: 18, title: "Q3 Review Session", slug: "q3-review-session" },
    { id: 19, title: "Summer Team Outing", slug: "summer-team-outing" },
    { id: 20, title: "Client Appreciation Dinner", slug: "client-appreciation-dinner" },
    { id: 21, title: "Q2 Sales Conference", slug: "q2-sales-conference" },
    { id: 22, title: "Employee Recognition Awards", slug: "employee-recognition-awards" },
    { id: 23, title: "Spring Training Workshop", slug: "spring-training-workshop" },
    { id: 24, title: "Innovation Hackathon", slug: "innovation-hackathon" },
    { id: 25, title: "Leadership Development Program", slug: "leadership-development-program" },
    { id: 26, title: "Q1 Financial Review", slug: "q1-financial-review" },
    { id: 27, title: "New Employee Orientation", slug: "new-employee-orientation" },
    { id: 28, title: "Product Roadmap Discussion", slug: "product-roadmap-discussion" },
    { id: 29, title: "Customer Feedback Session", slug: "customer-feedback-session" },
    { id: 30, title: "Technology Stack Review", slug: "technology-stack-review" },
    { id: 31, title: "Marketing Campaign Launch", slug: "marketing-campaign-launch" },
    { id: 32, title: "Budget Planning Meeting", slug: "budget-planning-meeting" },
    { id: 33, title: "Vendor Partnership Summit", slug: "vendor-partnership-summit" },
    { id: 34, title: "Code Review Best Practices", slug: "code-review-best-practices" },
    { id: 35, title: "Agile Methodology Training", slug: "agile-methodology-training" },
    { id: 36, title: "Database Optimization Workshop", slug: "database-optimization-workshop" },
    { id: 37, title: "API Design Guidelines Meeting", slug: "api-design-guidelines-meeting" },
    { id: 38, title: "Performance Testing Session", slug: "performance-testing-session" },
    { id: 39, title: "Security Audit Review", slug: "security-audit-review" },
    { id: 40, title: "User Experience Research", slug: "user-experience-research" },
    { id: 41, title: "Competitive Analysis Meeting", slug: "competitive-analysis-meeting" },
    { id: 42, title: "Infrastructure Planning", slug: "infrastructure-planning" },
    { id: 43, title: "Quality Assurance Training", slug: "quality-assurance-training" },
    { id: 44, title: "Cross-team Collaboration Workshop", slug: "cross-team-collaboration-workshop" },
    { id: 45, title: "Documentation Standards Review", slug: "documentation-standards-review" },
  ],
};

export default function MainVerticalNav({ className }: MainVerticalNavProps) {
    const pathname = usePathname();
    const [expandedSections, setExpandedSections] = useState<{
      active: boolean;
      past: boolean;
    }>({
      active: false,
      past: false,
    });

    const toggleSection = (section: keyof typeof expandedSections) => {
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
                      </div>
                    </Link>
                    <button
                      onClick={() => toggleSection('active')}
                      className="p-2 hover:bg-muted/50 rounded-r-lg transition-colors"
                    >
                      {expandedSections.active ? 
                        <ChevronDown className="w-4 h-4" /> : 
                        <ChevronRight className="w-4 h-4" />
                      }
                    </button>
                  </div>
                  
                  {/* Active events dropdown */}
                  {expandedSections.active && (
                    <div className="ml-6 mt-1 space-y-1">
                      {dummyEvents.active.map((event) => (
                        <Link
                          key={event.id}
                          href={`/events/active/${event.slug}`}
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
                      </div>
                    </Link>
                    <button
                      onClick={() => toggleSection('past')}
                      className="p-2 hover:bg-muted/50 rounded-r-lg transition-colors"
                    >
                      {expandedSections.past ? 
                        <ChevronDown className="w-4 h-4" /> : 
                        <ChevronRight className="w-4 h-4" />
                      }
                    </button>
                  </div>
                  
                  {/* Past events dropdown */}
                  {expandedSections.past && (
                    <div className="ml-6 mt-1 space-y-1">
                      {dummyEvents.past.map((event) => (
                        <Link
                          key={event.id}
                          href={`/events/past/${event.slug}`}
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

'use client'

import { cn } from '@/lib/utils'

interface RichTextDisplayProps {
    content: string
    className?: string
}

/**
 * Component to safely display rich HTML content from Tiptap editor
 * Uses custom styling instead of typography plugin for Tailwind v4 compatibility
 */
export default function RichTextDisplay({ content, className }: RichTextDisplayProps) {
    // If content is empty or just contains empty HTML tags, don't render anything
    const textContent = content.replace(/<[^>]*>/g, '').trim()
    if (!textContent) {
        return null
    }

    return (
        <div 
            className={cn(
                // Base typography styles
                "text-foreground leading-relaxed max-w-none",
                // Paragraphs
                "[&_p]:mb-3 [&_p]:leading-relaxed [&_p]:text-foreground",
                // Text formatting
                "[&_strong]:font-semibold [&_strong]:text-foreground",
                "[&_em]:italic [&_em]:text-foreground",
                "[&_u]:underline [&_u]:text-foreground",
                // Links
                "[&_a]:text-blue-600 [&_a]:underline [&_a]:cursor-pointer",
                "[&_a:hover]:text-blue-800 [&_a]:transition-colors",
                // Dark mode support
                "dark:[&_p]:text-foreground dark:[&_strong]:text-foreground dark:[&_em]:text-foreground",
                "dark:[&_a]:text-blue-400 dark:[&_a:hover]:text-blue-300",
                className
            )}
            dangerouslySetInnerHTML={{ __html: content }}
        />
    )
} 
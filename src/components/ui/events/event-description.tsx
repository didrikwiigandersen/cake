'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import RichTextDisplay from './rich-text-display'

interface EventDescriptionProps {
    description: string
    title?: string
    className?: string
}

/**
 * Component to display event description with rich text content
 * Usage example for the RichTextDisplay component
 */
export default function EventDescription({ 
    description, 
    title = "About This Event",
    className 
}: EventDescriptionProps) {
    return (
        <Card className={className}>
            <CardHeader>
                <CardTitle>{title}</CardTitle>
            </CardHeader>
            <CardContent>
                <RichTextDisplay content={description} />
            </CardContent>
        </Card>
    )
} 
import { NextResponse } from 'next/server';
import { getUserPastEvents } from '@/lib/data';

export async function GET() {
    try {
        const pastEvents = await getUserPastEvents();
        return NextResponse.json(pastEvents);
    } catch (error) {
        console.error('Error in past events API:', error);
        return NextResponse.json([], { status: 500 });
    }
} 
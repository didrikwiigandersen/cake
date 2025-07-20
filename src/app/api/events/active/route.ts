import { NextResponse } from 'next/server';
import { getUserActiveEvents } from '@/lib/data';

export async function GET() {
    try {
        const activeEvents = await getUserActiveEvents();
        return NextResponse.json(activeEvents);
    } catch (error) {
        console.error('Error in active events API:', error);
        return NextResponse.json([], { status: 500 });
    }
} 
import { NextResponse } from 'next/server';

import { prisma } from '@/shared/lib/prisma';

export async function GET() {
    try {
        await prisma.$queryRaw`SELECT 1`;
        return NextResponse.json({ status: 'ok', database: 'connected' }, { status: 200 });
    } catch (error) {
        console.error('Database healthcheck failed:', error);
        return NextResponse.json({ status: 'error', database: 'disconnected' }, { status: 503 });
    }
}

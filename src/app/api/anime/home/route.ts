import { NextResponse } from 'next/server';
import { scraperManager } from '@/lib/scraper/ScraperManager';
import { getOrSetCache } from '@/lib/cache';

export async function GET() {
    try {
        const scraper = scraperManager.getScraper();
        const data = await getOrSetCache('home-latest', () => scraper.getLatest());

        return NextResponse.json({ success: true, data });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}

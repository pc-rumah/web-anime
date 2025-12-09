import { NextRequest, NextResponse } from 'next/server';
import { scraperManager } from '@/lib/scraper/ScraperManager';
import { getOrSetCache } from '@/lib/cache';

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const url = searchParams.get('url');

    if (!url) {
        return NextResponse.json({ success: false, error: 'URL is required' }, { status: 400 });
    }

    try {
        const scraper = scraperManager.getScraper();
        const cacheKey = `stream-${url}`;
        const data = await getOrSetCache(cacheKey, () => scraper.getStream(url));

        return NextResponse.json({ success: true, data });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}

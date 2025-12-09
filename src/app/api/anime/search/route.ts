import { NextRequest, NextResponse } from 'next/server';
import { scraperManager } from '@/lib/scraper/ScraperManager';
import { getOrSetCache } from '@/lib/cache';

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get('q');

    if (!query) {
        return NextResponse.json({ success: false, error: 'Query is required' }, { status: 400 });
    }

    try {
        const scraper = scraperManager.getScraper();
        const cacheKey = `search-${query}`;
        const data = await getOrSetCache(cacheKey, () => scraper.getSearch(query));

        return NextResponse.json({ success: true, data });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}

import { IScraper } from './types';
import { OtakudesuScraper } from './OtakudesuScraper';

export class ScraperManager {
    private scrapers: Record<string, IScraper> = {};
    private defaultScraper: string = 'Otakudesu';

    constructor() {
        this.registerScraper(new OtakudesuScraper());
        // Register others later
    }

    registerScraper(scraper: IScraper) {
        this.scrapers[scraper.name] = scraper;
    }

    getScraper(name?: string): IScraper {
        const scraperName = name || this.defaultScraper;
        const scraper = this.scrapers[scraperName];
        if (!scraper) {
            throw new Error(`Scraper ${scraperName} not found`);
        }
        return scraper;
    }

    getAllScraperNames(): string[] {
        return Object.keys(this.scrapers);
    }
}

export const scraperManager = new ScraperManager();

import * as cheerio from 'cheerio';
import { BaseScraper } from './BaseScraper';
import { Anime, AnimeDetail, StreamLink } from './types';

export class OtakudesuScraper extends BaseScraper {
    name = 'Otakudesu';
    baseUrl = 'https://otakudesu.best';

    async getLatest(): Promise<Anime[]> {
        const html = await this.fetchHtml(this.baseUrl);
        const $ = cheerio.load(html);
        const animes: Anime[] = [];

        $('.venz').first().find('ul li').each((i: number, el: any) => {
            const $el = $(el);
            const title = $el.find('.jdlflm').text().trim();
            const url = $el.find('a').attr('href') || '';
            const image = $el.find('img').attr('src') || '';
            const episode = $el.find('.epz').text().trim();

            if (title && url) {
                animes.push({
                    title,
                    id: url,
                    url,
                    image,
                    episode,
                });
            }
        });

        return animes;
    }

    async getSearch(query: string): Promise<Anime[]> {
        const searchUrl = `${this.baseUrl}/?s=${encodeURIComponent(query)}&post_type=anime`;
        const html = await this.fetchHtml(searchUrl);
        const $ = cheerio.load(html);
        const animes: Anime[] = [];

        $('.chivsrc li').each((i: number, el: any) => {
            const $el = $(el);
            const title = $el.find('h2 a').text().trim();
            const url = $el.find('h2 a').attr('href') || '';
            const image = $el.find('img').attr('src') || '';

            if (title && url) {
                animes.push({
                    title,
                    id: url,
                    url,
                    image,
                });
            }
        });

        return animes;
    }

    async getDetail(url: string): Promise<AnimeDetail | null> {
        const html = await this.fetchHtml(url);
        const $ = cheerio.load(html);

        // Find title
        // Try multiple selectors
        const title = $('.jdlrx h1').text().trim() || $('.fotoanime .infozin .jdlil').text().trim() || 'Unknown Title';
        if (!title) return null;

        const image = $('.fotoanime img').attr('src') || '';
        const synopsis = $('.sinopc').text().trim();
        const score = $('.vote .skor').text().trim();

        // Parse infoz for status/genres if needed, for now keep it simple
        const status = $('.infoz').text().match(/Status: (.*?)\n/)?.[1] || 'Unknown';
        const genres: string[] = [];
        $('.infoz a').each((i: number, el: any) => {
            // Simple heuristic to grab genres from links in info box
            if ($(el).attr('href')?.includes('genres')) {
                genres.push($(el).text().trim());
            }
        });

        const episodes: any[] = [];
        $('.episodelist ul li').each((i: number, el: any) => {
            const link = $(el).find('a');
            episodes.push({
                title: link.text().trim(),
                url: link.attr('href') || '',
                id: link.attr('href') || '',
            });
        });

        return {
            title,
            id: url,
            url,
            image,
            synopsis,
            score,
            status,
            genres,
            episodes
        };
    }

    async getStream(url: string): Promise<StreamLink[]> {
        const html = await this.fetchHtml(url);
        const $ = cheerio.load(html);
        const streams: StreamLink[] = [];

        // Parse mirrors
        $('.mirrorstream ul li').each((i: number, el: any) => {
            const $el = $(el);
            const serverName = $el.find('a').text().trim();
            const content = $el.find('a').attr('data-content');

            if (content) {
                try {
                    const decoded = JSON.parse(Buffer.from(content, 'base64').toString('utf-8'));
                    streams.push({
                        server: serverName,
                        url: JSON.stringify(decoded),
                        quality: decoded.q || 'SD'
                    });
                } catch (e) {
                    // ignore
                }
            }
        });

        // Also try to find the default iframe
        const iframeSrc = $('#embed_holder iframe').attr('src') || $('.responsive-embed-iframe').attr('src');
        if (iframeSrc) {
            streams.unshift({
                server: 'Default',
                url: iframeSrc,
                quality: 'Default'
            });
        }

        return streams;
    }
}

import axios, { AxiosInstance } from 'axios';
import { IScraper } from './types';

export abstract class BaseScraper implements IScraper {
    public abstract name: string;
    public abstract baseUrl: string;
    protected client: AxiosInstance;

    constructor() {
        this.client = axios.create({
            timeout: 10000, // Default timeout
            headers: {
                'User-Agent':
                    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
            },
        });
    }

    // Abstract methods required by IScraper interface
    abstract getLatest(): Promise<any[]>;
    abstract getSearch(query: string): Promise<any[]>;
    abstract getDetail(url: string): Promise<any | null>;
    abstract getStream(url: string): Promise<any[]>;

    protected async fetchHtml(url: string): Promise<string> {
        try {
            const { data } = await this.client.get(url);
            return data;
        } catch (error) {
            console.error(`Error fetching ${url} in ${this.name}:`, error);
            throw error;
        }
    }
}

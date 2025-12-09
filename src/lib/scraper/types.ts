export interface Anime {
    title: string;
    id: string; // url slug or unique id
    url: string;
    image: string;
    uploadDate?: string;
    episode?: string; // For latest updates
}

export interface Episode {
    title: string;
    id: string; // url slug or key
    url: string;
    date?: string;
}

export interface AnimeDetail extends Anime {
    synopsis: string;
    genres: string[];
    status: string;
    totalEpisodes?: string;
    score?: string;
    episodes: Episode[];
    otherInfo?: Record<string, string>;
}

export interface StreamLink {
    server: string;
    url: string;
    quality?: string; // 360p, 480p, 720p, 1080p
    isM3U8?: boolean;
}

export interface IScraper {
    name: string;
    baseUrl: string;

    getLatest(): Promise<Anime[]>;
    getSearch(query: string): Promise<Anime[]>;
    getDetail(url: string): Promise<AnimeDetail | null>;
    getStream(url: string): Promise<StreamLink[]>;
}

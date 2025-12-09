import NodeCache from 'node-cache';

const cache = new NodeCache({ stdTTL: 300 }); // Default 5 minutes

export const getOrSetCache = async <T>(key: string, fetchFn: () => Promise<T>, ttl: number = 300): Promise<T> => {
    const cached = cache.get<T>(key);
    if (cached) {
        return cached;
    }

    const data = await fetchFn();
    cache.set(key, data, ttl);
    return data;
};

export default cache;

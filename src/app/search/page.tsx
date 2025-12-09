"use client";
import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import AnimeCard from '@/components/AnimeCard';
import { Loader2 } from 'lucide-react';
import { Anime } from '@/lib/scraper/types';

function SearchContent() {
    const searchParams = useSearchParams();
    const query = searchParams.get('q');

    const [animes, setAnimes] = useState<Anime[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (query) {
            setLoading(true);
            fetch(`/api/anime/search?q=${encodeURIComponent(query)}`)
                .then(res => res.json())
                .then(data => {
                    if (data.success) {
                        setAnimes(data.data);
                    }
                    setLoading(false);
                })
                .catch(err => {
                    console.error(err);
                    setLoading(false);
                });
        }
    }, [query]);

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">
                    Search Results for <span className="text-purple-500">"{query}"</span>
                </h1>
            </div>

            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <Loader2 className="w-10 h-10 text-purple-500 animate-spin" />
                </div>
            ) : animes.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                    {animes.map((anime, index) => (
                        <AnimeCard
                            key={index}
                            {...anime}
                        />
                    ))}
                </div>
            ) : (
                <div className="text-center text-gray-400 mt-20">
                    <p className="text-xl">No results found.</p>
                </div>
            )}
        </div>
    );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div className="flex justify-center p-10"><Loader2 className="animate-spin text-purple-500" /></div>}>
            <SearchContent />
        </Suspense>
    );
}

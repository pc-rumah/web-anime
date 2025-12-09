"use client";
import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Loader2, Play, Calendar, Star, Info } from 'lucide-react';
import { AnimeDetail } from '@/lib/scraper/types';
import Link from 'next/link';

function DetailContent() {
    const searchParams = useSearchParams();
    const url = searchParams.get('url');

    const [anime, setAnime] = useState<AnimeDetail | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (url) {
            setLoading(true);
            fetch(`/api/anime/detail?url=${encodeURIComponent(url)}`)
                .then(res => res.json())
                .then(data => {
                    if (data.success) {
                        setAnime(data.data);
                    }
                    setLoading(false);
                })
                .catch(err => {
                    console.error(err);
                    setLoading(false);
                });
        }
    }, [url]);

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[60vh]">
                <Loader2 className="w-10 h-10 text-purple-500 animate-spin" />
            </div>
        );
    }

    if (!anime) {
        return <div className="text-center text-white mt-20">Anime not found</div>;
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            {/* Hero Section */}
            <div className="relative rounded-2xl overflow-hidden bg-[#1e1e2e] shadow-2xl mb-12">
                <div
                    className="absolute inset-0 bg-cover bg-center blur-xl opacity-20"
                    style={{ backgroundImage: `url(${anime.image})` }}
                />
                <div className="relative z-10 p-6 md:p-10 flex flex-col md:flex-row gap-8">
                    <div className="w-full md:w-64 flex-shrink-0">
                        <img
                            src={anime.image}
                            alt={anime.title}
                            className="w-full rounded-xl shadow-lg border border-white/10"
                        />
                    </div>

                    <div className="flex-1 space-y-4">
                        <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                            {anime.title}
                        </h1>

                        <div className="flex flex-wrap gap-3 items-center text-sm md:text-base text-gray-300">
                            {anime.score && (
                                <span className="flex items-center text-yellow-400 font-bold bg-yellow-400/10 px-3 py-1 rounded-full">
                                    <Star className="w-4 h-4 mr-1 text-yellow-400 fill-yellow-400" /> {anime.score}
                                </span>
                            )}
                            <span className="flex items-center bg-purple-500/10 text-purple-400 px-3 py-1 rounded-full border border-purple-500/20">
                                {anime.status}
                            </span>
                            {anime.genres.map(g => (
                                <span key={g} className="bg-gray-700/50 px-3 py-1 rounded-full text-gray-300 hover:text-white transition-colors cursor-default">
                                    {g}
                                </span>
                            ))}
                        </div>

                        <div className="bg-[#0f0f1a]/50 p-6 rounded-xl border border-white/5 mt-6">
                            <h3 className="text-lg font-semibold text-white mb-2 flex items-center">
                                <Info className="w-5 h-5 mr-2 text-blue-400" /> Synopsis
                            </h3>
                            <p className="text-gray-300 leading-relaxed">
                                {anime.synopsis}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Episodes Section */}
            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-white flex items-center">
                    <Play className="w-6 h-6 mr-2 text-purple-500" /> Episodes
                </h2>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                    {anime.episodes.map((ep, i) => (
                        <Link
                            key={i}
                            href={`/watch?url=${encodeURIComponent(ep.url)}`}
                            className="group bg-[#1e1e2e] hover:bg-purple-600 p-4 rounded-lg transition-all duration-300 border border-white/5 hover:border-purple-500/50 flex flex-col justify-between h-full"
                        >
                            <span className="block text-gray-300 group-hover:text-white font-medium text-sm line-clamp-2 mb-2">
                                {ep.title}
                            </span>
                            <div className="flex items-center text-xs text-gray-500 group-hover:text-purple-200 mt-2">
                                <Play className="w-3 h-3 mr-1 fill-current" /> Watch Now
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default function DetailPage() {
    return (
        <Suspense fallback={<div className="flex justify-center p-10"><Loader2 className="animate-spin text-purple-500" /></div>}>
            <DetailContent />
        </Suspense>
    );
}

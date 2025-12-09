"use client";
import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

interface AnimeCardProps {
    title: string;
    image: string;
    url: string;
    episode?: string;
    score?: string;
}

export default function AnimeCard({ title, image, url, episode, score }: AnimeCardProps) {
    return (
        <Link href={`/anime?url=${encodeURIComponent(url)}`}>
            <motion.div
                className="group relative rounded-xl overflow-hidden bg-[#1e1e2e] shadow-lg hover:shadow-purple-500/20 transition-all duration-300"
                whileHover={{ y: -5 }}
            >
                <div className="relative aspect-[3/4] overflow-hidden">
                    <img
                        src={image}
                        alt={title}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f1a] via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                    {episode && (
                        <div className="absolute top-2 right-2 bg-purple-600/90 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-md font-medium">
                            {episode}
                        </div>
                    )}

                    {score && (
                        <div className="absolute top-2 left-2 bg-yellow-500/90 backdrop-blur-sm text-black text-xs px-2 py-1 rounded-md font-bold">
                            ★ {score}
                        </div>
                    )}

                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="bg-white/10 backdrop-blur-md p-3 rounded-full border border-white/20">
                            <Play className="fill-white text-white w-6 h-6 ml-1" />
                        </div>
                    </div>
                </div>

                <div className="p-4">
                    <h3 className="text-white font-semibold text-sm line-clamp-2 group-hover:text-purple-400 transition-colors">
                        {title}
                    </h3>
                </div>
            </motion.div>
        </Link>
    );
}

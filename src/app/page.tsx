"use client";
import { useEffect, useState } from 'react';
import AnimeCard from '@/components/AnimeCard';
import { Loader2 } from 'lucide-react';
import { Anime } from '@/lib/scraper/types';

export default function Home() {
  const [animes, setAnimes] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/anime/home')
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
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600 mb-2">
          Latest Updates
        </h1>
        <p className="text-gray-400">Freshly updated anime episodes just for you.</p>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="w-10 h-10 text-purple-500 animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {animes.map((anime, index) => (
            <AnimeCard
              key={index}
              {...anime}
            />
          ))}
        </div>
      )}
    </div>
  );
}

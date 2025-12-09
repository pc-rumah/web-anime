"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { Search, Menu, X, PlayCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState('');
    const router = useRouter();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            router.push(`/search?q=${encodeURIComponent(query)}`);
            setIsOpen(false);
        }
    };

    return (
        <nav className="fixed top-0 w-full z-50 bg-[#0f0f1a]/80 backdrop-blur-md border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <Link href="/" className="flex items-center space-x-2 text-white font-bold text-xl">
                        <PlayCircle className="text-purple-500 w-8 h-8" />
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
                            ScrapAnime
                        </span>
                    </Link>

                    <div className="hidden md:block w-full max-w-md mx-8">
                        <form onSubmit={handleSearch} className="relative group">
                            <input
                                type="text"
                                placeholder="Search anime..."
                                className="w-full bg-[#1e1e2e] text-gray-200 rounded-full py-2 px-4 pl-10 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all border border-transparent group-hover:border-purple-500/50"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                            />
                            <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
                        </form>
                    </div>

                    <div className="hidden md:flex items-center space-x-6">
                        <Link href="/" className="text-gray-300 hover:text-white transition-colors">Home</Link>
                        <Link href="/latest" className="text-gray-300 hover:text-white transition-colors">Latest</Link>
                        <Link href="/genres" className="text-gray-300 hover:text-white transition-colors">Genres</Link>
                    </div>

                    <div className="md:hidden flex items-center">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300 hover:text-white">
                            {isOpen ? <X /> : <Menu />}
                        </button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <div className="md:hidden bg-[#0f0f1a] border-b border-white/10 px-4 pt-2 pb-4 space-y-2">
                    <form onSubmit={handleSearch} className="relative mb-4">
                        <input
                            type="text"
                            placeholder="Search..."
                            className="w-full bg-[#1e1e2e] text-white rounded-md py-2 px-4 focus:outline-none"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                    </form>
                    <Link href="/" className="block text-gray-300 hover:text-white py-2">Home</Link>
                    <Link href="/latest" className="block text-gray-300 hover:text-white py-2">Latest</Link>
                    <Link href="/genres" className="block text-gray-300 hover:text-white py-2">Genres</Link>
                </div>
            )}
        </nav>
    );
}

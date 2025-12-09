"use client";
import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Loader2, Server, PlayCircle, AlertCircle } from 'lucide-react';
import { StreamLink } from '@/lib/scraper/types';

function WatchContent() {
    const searchParams = useSearchParams();
    const url = searchParams.get('url');

    const [streams, setStreams] = useState<StreamLink[]>([]);
    const [selectedStream, setSelectedStream] = useState<StreamLink | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (url) {
            setLoading(true);
            fetch(`/api/anime/stream?url=${encodeURIComponent(url)}`)
                .then(res => res.json())
                .then(data => {
                    if (data.success && data.data.length > 0) {
                        setStreams(data.data);
                        const defaultStream = data.data.find((s: StreamLink) => s.server === 'Default') || data.data[0];
                        setSelectedStream(defaultStream);
                    } else {
                        setError('No streams available.');
                    }
                    setLoading(false);
                })
                .catch(err => {
                    console.error(err);
                    setError('Failed to load streams.');
                    setLoading(false);
                });
        }
    }, [url]);

    const isPlayable = selectedStream?.url.startsWith('http');

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex flex-col lg:flex-row gap-8">

                {/* Player Section */}
                <div className="flex-1">
                    <div className="aspect-video bg-black rounded-xl overflow-hidden shadow-2xl border border-white/10 relative">
                        {loading ? (
                            <div className="absolute inset-0 flex items-center justify-center">
                                <Loader2 className="w-12 h-12 text-purple-500 animate-spin" />
                            </div>
                        ) : error ? (
                            <div className="absolute inset-0 flex items-center justify-center text-red-400">
                                <AlertCircle className="w-6 h-6 mr-2" /> {error}
                            </div>
                        ) : selectedStream && isPlayable ? (
                            <iframe
                                src={selectedStream.url}
                                className="w-full h-full"
                                allowFullScreen
                                scrolling="no"
                                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                            />
                        ) : (
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 p-6 text-center">
                                <AlertCircle className="w-12 h-12 mb-4 text-yellow-500" />
                                <h3 className="text-xl font-semibold text-white mb-2">Stream Source Not Supported Directly</h3>
                                <p className="max-w-md">
                                    The selected server ({selectedStream?.server}) requires complex handshake which is not yet fully proxied.
                                    Please try the "Default" server or another option.
                                </p>
                            </div>
                        )}
                    </div>
                    <div className="mt-4">
                        <h1 className="text-xl font-bold text-white">Now Playing via {selectedStream?.server}</h1>
                    </div>
                </div>

                {/* Server List */}
                <div className="w-full lg:w-80 space-y-4">
                    <h3 className="text-lg font-semibold text-white flex items-center">
                        <Server className="w-5 h-5 mr-2 text-purple-500" /> Select Server
                    </h3>
                    <div className="bg-[#1e1e2e] rounded-xl p-4 space-y-2 max-h-[500px] overflow-y-auto">
                        {streams.map((stream, idx) => (
                            <button
                                key={idx}
                                onClick={() => setSelectedStream(stream)}
                                className={`w-full flex items-center justify-between p-3 rounded-lg transition-all ${selectedStream === stream
                                        ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20'
                                        : 'bg-[#2a2a3a] text-gray-300 hover:bg-[#323242] hover:text-white'
                                    }`}
                            >
                                <span className="font-medium truncate mr-2">{stream.server}</span>
                                <span className="text-xs px-2 py-1 bg-black/20 rounded font-mono">
                                    {stream.quality || 'SD'}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}

export default function WatchPage() {
    return (
        <Suspense fallback={<div className="flex justify-center p-10"><Loader2 className="animate-spin text-purple-500" /></div>}>
            <WatchContent />
        </Suspense>
    );
}

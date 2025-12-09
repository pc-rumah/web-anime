import React from 'react';

export default function Footer() {
    return (
        <footer className="bg-[#0f0f1a] border-t border-white/5 py-8 mt-12">
            <div className="max-w-7xl mx-auto px-4 text-center">
                <p className="text-gray-500">
                    &copy; {new Date().getFullYear()} ScrapAnime. This site does not store any files on its server. All contents are provided by non-affiliated third parties.
                </p>
            </div>
        </footer>
    );
}

import React, { useState } from 'react';
import { Twitter, Instagram, ExternalLink } from 'lucide-react';
import { SocialPost } from '../types';

interface SocialMediaGridProps {
    posts: SocialPost[];
}

const SocialMediaGrid: React.FC<SocialMediaGridProps> = ({ posts }) => {
    const [filter, setFilter] = useState<'all' | 'twitter' | 'instagram'>('all');

    const filteredPosts = posts.filter(post => {
        if (filter === 'all') return true;
        return post.platform === filter;
    });

    const formatTimestamp = (timestamp: string) => {
        const date = new Date(timestamp);
        const now = new Date();
        const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));

        if (diffInHours < 24) return `${diffInHours}h ago`;
        if (diffInHours < 168) return `${Math.floor(diffInHours / 24)}d ago`;
        return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
    };

    return (
        <div className="py-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Header with Filter Tabs */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
                <h2 className="text-3xl font-bold text-white tracking-tight drop-shadow-lg">Latest Updates</h2>

                {/* Filter Tabs */}
                <div className="flex gap-2 p-1 bg-white/5 backdrop-blur-md rounded-full border border-white/10">
                    <button
                        onClick={() => setFilter('all')}
                        className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${filter === 'all'
                                ? 'text-white bg-white/10 shadow-inner-light ring-1 ring-white/10'
                                : 'text-gray-400 hover:text-white hover:bg-white/5'
                            }`}
                    >
                        All
                    </button>
                    <button
                        onClick={() => setFilter('twitter')}
                        className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${filter === 'twitter'
                                ? 'text-white bg-white/10 shadow-inner-light ring-1 ring-white/10'
                                : 'text-gray-400 hover:text-white hover:bg-white/5'
                            }`}
                    >
                        <Twitter className="w-4 h-4" />
                        X
                    </button>
                    <button
                        onClick={() => setFilter('instagram')}
                        className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${filter === 'instagram'
                                ? 'text-white bg-white/10 shadow-inner-light ring-1 ring-white/10'
                                : 'text-gray-400 hover:text-white hover:bg-white/5'
                            }`}
                    >
                        <Instagram className="w-4 h-4" />
                        Instagram
                    </button>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPosts.map((post) => (
                    <a
                        key={post.id}
                        href={post.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group"
                    >
                        <div className="relative bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden hover:bg-white/10 transition-all duration-300 hover:shadow-glass hover:-translate-y-1 h-full flex flex-col">
                            {/* Decorative Glow */}
                            <div className="absolute -top-24 -right-24 w-48 h-48 bg-white/10 blur-[60px] rounded-full pointer-events-none group-hover:bg-white/20 transition-all duration-700"></div>

                            {/* Header */}
                            <div className="p-4 flex items-center gap-3 border-b border-white/5 relative z-10">
                                <div className={`p-2 rounded-full ${post.platform === 'twitter' ? 'bg-blue-500/20' : 'bg-pink-500/20'}`}>
                                    {post.platform === 'twitter' ? (
                                        <Twitter className="w-4 h-4 text-blue-400" />
                                    ) : (
                                        <Instagram className="w-4 h-4 text-pink-400" />
                                    )}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-white font-bold text-sm truncate">{post.username}</p>
                                    <p className="text-gray-400 text-xs truncate">{post.handle}</p>
                                </div>
                                <ExternalLink className="w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>

                            {/* Image */}
                            {post.image && (
                                <div className="relative aspect-video overflow-hidden bg-black/40">
                                    <img
                                        src={post.image}
                                        alt="Post content"
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                </div>
                            )}

                            {/* Content */}
                            <div className="p-4 flex-1 flex flex-col relative z-10">
                                <p className="text-gray-300 text-sm leading-relaxed mb-4 flex-1">
                                    {post.content}
                                </p>
                                <div className="flex items-center justify-between text-xs text-gray-500 pt-3 border-t border-white/5">
                                    <span>{formatTimestamp(post.timestamp)}</span>
                                    <span className="flex items-center gap-1">
                                        ❤️ {post.likes}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </a>
                ))}
            </div>

            {/* Empty State */}
            {filteredPosts.length === 0 && (
                <div className="text-center py-12 text-gray-400">
                    <p>No posts to display</p>
                </div>
            )}
        </div>
    );
};

export default SocialMediaGrid;

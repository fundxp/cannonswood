import React, { useRef } from 'react';
import { Twitter, Instagram, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { SocialPost } from '../types';

interface SocialMediaCarouselProps {
    posts: SocialPost[];
}

const SocialMediaCarousel: React.FC<SocialMediaCarouselProps> = ({ posts }) => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollContainerRef.current) {
            const scrollAmount = 400;
            scrollContainerRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    const formatTimestamp = (timestamp: string) => {
        const date = new Date(timestamp);
        const now = new Date();
        const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));

        if (diffInHours < 24) return `${diffInHours}h ago`;
        if (diffInHours < 168) return `${Math.floor(diffInHours / 24)}d ago`;
        return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
    };

    return (
        <div className="relative group">
            {/* Navigation Buttons */}
            <button
                onClick={() => scroll('left')}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/60 backdrop-blur-md text-white p-3 rounded-full border border-white/10 hover:bg-cw-red hover:border-cw-red transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110 shadow-glass"
                aria-label="Scroll left"
            >
                <ChevronLeft className="w-5 h-5" />
            </button>
            <button
                onClick={() => scroll('right')}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/60 backdrop-blur-md text-white p-3 rounded-full border border-white/10 hover:bg-cw-red hover:border-cw-red transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110 shadow-glass"
                aria-label="Scroll right"
            >
                <ChevronRight className="w-5 h-5" />
            </button>

            {/* Scrollable Container */}
            <div
                ref={scrollContainerRef}
                className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth pb-2"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                {posts.map((post) => (
                    <a
                        key={post.id}
                        href={post.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-shrink-0 w-[340px] group/card"
                    >
                        <div className="relative bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden hover:bg-white/10 transition-all duration-300 hover:shadow-glass hover:-translate-y-1 h-full">
                            {/* Decorative Glow */}
                            <div className="absolute -top-24 -right-24 w-48 h-48 bg-white/10 blur-[60px] rounded-full pointer-events-none group-hover/card:bg-white/20 transition-all duration-700"></div>

                            {/* Header */}
                            <div className="p-4 flex items-center gap-3 border-b border-white/5">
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
                                <ExternalLink className="w-4 h-4 text-gray-400 opacity-0 group-hover/card:opacity-100 transition-opacity" />
                            </div>

                            {/* Image */}
                            {post.image && (
                                <div className="relative aspect-video overflow-hidden bg-black/40">
                                    <img
                                        src={post.image}
                                        alt="Post content"
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-105"
                                    />
                                </div>
                            )}

                            {/* Content */}
                            <div className="p-4">
                                <p className="text-gray-300 text-sm leading-relaxed line-clamp-3 mb-3">
                                    {post.content}
                                </p>
                                <div className="flex items-center justify-between text-xs text-gray-500">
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
        </div>
    );
};

export default SocialMediaCarousel;

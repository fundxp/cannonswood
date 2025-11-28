import React from 'react';

interface RSSFeedWidgetProps {
    variant?: 'imageboard' | 'magazine';
}

const RSSFeedWidget: React.FC<RSSFeedWidgetProps> = ({ variant = 'imageboard' }) => {
    const feedUrl = variant === 'magazine'
        ? 'https://rss.app/embed/v1/magazine/q1QHlKIBdpYLuh6b'
        : 'https://rss.app/embed/v1/imageboard/q1QHlKIBdpYLuh6b';

    // Use shorter height for imageboard on home page, full height for magazine on News page
    const paddingTop = variant === 'magazine' ? '177.78%' : '40%'; // Reduced height for home page

    return (
        <div style={{ position: 'relative', width: '100%', paddingTop }}>
            <iframe
                src={feedUrl}
                frameBorder="0"
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
                title="RSS Feed"
            />
        </div>
    );
};

export default RSSFeedWidget;

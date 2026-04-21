import React from 'react';

interface FallbackVideoProps {
    src: string;
    fallbackSrc: string;
    mediaCaption?: string;
    style?: React.CSSProperties;
}

const FallbackVideo: React.FC<FallbackVideoProps> = ({ 
    src, 
    fallbackSrc, 
    mediaCaption,
    style 
}) => {
    return (
        <div className="relative">
            <video 
                src={src} 
                controls
                style={style}
                className="max-w-full h-auto rounded-lg"
            />
            {mediaCaption && (
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{mediaCaption}</p>
            )}
        </div>
    );
};

export default FallbackVideo;

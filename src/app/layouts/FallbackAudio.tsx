import React from 'react';

interface FallbackAudioProps {
    src: string;
    fallbackSrc: string;
    mediaCaption?: string;
    style?: React.CSSProperties;
}

const FallbackAudio: React.FC<FallbackAudioProps> = ({ 
    src, 
    fallbackSrc, 
    mediaCaption,
    style 
}) => {
    return (
        <div className="relative">
            <audio 
                src={src} 
                controls
                style={style}
                className="max-w-full rounded-lg"
            />
            {mediaCaption && (
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{mediaCaption}</p>
            )}
        </div>
    );
};

export default FallbackAudio;

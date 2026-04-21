import React from 'react';

interface FallbackImageProps {
    src: string;
    alt: string;
    fallbackSrc: string;
    mediaCaption?: string;
    style?: React.CSSProperties;
}

const FallbackImage: React.FC<FallbackImageProps> = ({ 
    src, 
    alt, 
    fallbackSrc, 
    mediaCaption,
    style 
}) => {
    const [imgSrc, setImgSrc] = React.useState(src);

    const handleError = () => {
        setImgSrc(fallbackSrc);
    };

    return (
        <div className="relative">
            <img 
                src={imgSrc} 
                alt={alt}
                onError={handleError}
                style={style}
                className="max-w-full h-auto"
            />
            {mediaCaption && (
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{mediaCaption}</p>
            )}
        </div>
    );
};

export default FallbackImage;

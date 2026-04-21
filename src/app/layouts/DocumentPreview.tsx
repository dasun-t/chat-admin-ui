import React from 'react';
import { FileText, File, Download, ExternalLink, FileImage, FileArchive, FileSpreadsheet, FileCode, Music, Film } from 'lucide-react';

interface DocumentPreviewProps {
    src: string;
    docName: string;
    fileSize?: string;
    style?: React.CSSProperties;
    variant?: 'chat' | 'showcase';
}

const DocumentPreview: React.FC<DocumentPreviewProps> = ({ 
    src, 
    docName, 
    fileSize,
    style,
    variant = 'chat'
}) => {
    // Get file extension
    const getFileExtension = (fileName: string) => {
        const parts = fileName.split('.');
        return parts.length > 1 ? parts[parts.length - 1].toLowerCase() : '';
    };

    // Get file icon and color based on extension
    const getFileIconAndColor = (fileName: string) => {
        const ext = getFileExtension(fileName);
        
        const iconMap: Record<string, { icon: React.ReactNode; color: string; bg: string }> = {
            // Documents
            'pdf': { icon: <FileText className="w-5 h-5" />, color: 'text-red-600', bg: 'bg-red-50' },
            'doc': { icon: <FileText className="w-5 h-5" />, color: 'text-blue-600', bg: 'bg-blue-50' },
            'docx': { icon: <FileText className="w-5 h-5" />, color: 'text-blue-600', bg: 'bg-blue-50' },
            'txt': { icon: <FileText className="w-5 h-5" />, color: 'text-gray-600', bg: 'bg-gray-50' },
            
            // Spreadsheets
            'xlsx': { icon: <FileSpreadsheet className="w-5 h-5" />, color: 'text-green-600', bg: 'bg-green-50' },
            'xls': { icon: <FileSpreadsheet className="w-5 h-5" />, color: 'text-green-600', bg: 'bg-green-50' },
            'csv': { icon: <FileSpreadsheet className="w-5 h-5" />, color: 'text-green-600', bg: 'bg-green-50' },
            
            // Images
            'jpg': { icon: <FileImage className="w-5 h-5" />, color: 'text-purple-600', bg: 'bg-purple-50' },
            'jpeg': { icon: <FileImage className="w-5 h-5" />, color: 'text-purple-600', bg: 'bg-purple-50' },
            'png': { icon: <FileImage className="w-5 h-5" />, color: 'text-purple-600', bg: 'bg-purple-50' },
            'gif': { icon: <FileImage className="w-5 h-5" />, color: 'text-purple-600', bg: 'bg-purple-50' },
            'svg': { icon: <FileImage className="w-5 h-5" />, color: 'text-purple-600', bg: 'bg-purple-50' },
            
            // Archives
            'zip': { icon: <FileArchive className="w-5 h-5" />, color: 'text-yellow-600', bg: 'bg-yellow-50' },
            'rar': { icon: <FileArchive className="w-5 h-5" />, color: 'text-yellow-600', bg: 'bg-yellow-50' },
            '7z': { icon: <FileArchive className="w-5 h-5" />, color: 'text-yellow-600', bg: 'bg-yellow-50' },
            
            // Code
            'js': { icon: <FileCode className="w-5 h-5" />, color: 'text-yellow-500', bg: 'bg-yellow-50' },
            'ts': { icon: <FileCode className="w-5 h-5" />, color: 'text-blue-500', bg: 'bg-blue-50' },
            'tsx': { icon: <FileCode className="w-5 h-5" />, color: 'text-blue-500', bg: 'bg-blue-50' },
            'jsx': { icon: <FileCode className="w-5 h-5" />, color: 'text-blue-500', bg: 'bg-blue-50' },
            'html': { icon: <FileCode className="w-5 h-5" />, color: 'text-orange-600', bg: 'bg-orange-50' },
            'css': { icon: <FileCode className="w-5 h-5" />, color: 'text-blue-400', bg: 'bg-blue-50' },
            
            // Audio
            'mp3': { icon: <Music className="w-5 h-5" />, color: 'text-pink-600', bg: 'bg-pink-50' },
            'wav': { icon: <Music className="w-5 h-5" />, color: 'text-pink-600', bg: 'bg-pink-50' },
            'ogg': { icon: <Music className="w-5 h-5" />, color: 'text-pink-600', bg: 'bg-pink-50' },
            
            // Video
            'mp4': { icon: <Film className="w-5 h-5" />, color: 'text-indigo-600', bg: 'bg-indigo-50' },
            'avi': { icon: <Film className="w-5 h-5" />, color: 'text-indigo-600', bg: 'bg-indigo-50' },
            'mov': { icon: <Film className="w-5 h-5" />, color: 'text-indigo-600', bg: 'bg-indigo-50' },
        };
        
        return iconMap[ext] || { icon: <File className="w-5 h-5" />, color: 'text-muted-foreground', bg: 'bg-muted' };
    };

    const { icon, color, bg } = getFileIconAndColor(docName);
    const extension = getFileExtension(docName);

    if (variant === 'showcase') {
        return (
            <div className="bg-card border border-border rounded-xl p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className={`w-12 h-12 rounded-lg ${bg} flex items-center justify-center flex-shrink-0`}>
                        <div className={color}>
                            {icon}
                        </div>
                    </div>

                    {/* File Info */}
                    <div className="flex-1 min-w-0">
                        <h4 className="text-sm truncate text-foreground mb-1">
                            {docName}
                        </h4>
                        <div className="flex items-center gap-2">
                            {extension && (
                                <span className="text-xs px-2 py-0.5 bg-muted rounded uppercase">
                                    {extension}
                                </span>
                            )}
                            {fileSize && (
                                <span className="text-xs text-muted-foreground">
                                    {fileSize}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                        <a
                            href={src}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 hover:bg-muted rounded-lg transition-colors"
                            title="Open in new tab"
                        >
                            <ExternalLink className="w-4 h-4 text-muted-foreground" />
                        </a>
                        <a
                            href={src}
                            download={docName}
                            className="p-2 hover:bg-brand-primary/10 rounded-lg transition-colors"
                            title="Download"
                        >
                            <Download className="w-4 h-4 text-brand-primary" />
                        </a>
                    </div>
                </div>
            </div>
        );
    }

    // Chat variant - compact design
    return (
        <a 
            href={src}
            download={docName}
            className="flex items-center gap-3 p-3 bg-muted/50 border border-border rounded-lg hover:bg-muted hover:border-brand-primary/50 transition-all group max-w-sm"
            style={style}
        >
            {/* Icon */}
            <div className={`w-10 h-10 rounded-lg ${bg} flex items-center justify-center flex-shrink-0`}>
                <div className={color}>
                    {icon}
                </div>
            </div>

            {/* File Info */}
            <div className="flex-1 min-w-0">
                <p className="text-sm truncate text-foreground group-hover:text-brand-primary transition-colors">
                    {docName}
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                    {extension && (
                        <span className="text-xs text-muted-foreground uppercase">
                            {extension}
                        </span>
                    )}
                    {fileSize && (
                        <>
                            <span className="text-xs text-muted-foreground">•</span>
                            <span className="text-xs text-muted-foreground">
                                {fileSize}
                            </span>
                        </>
                    )}
                </div>
            </div>

            {/* Download Icon */}
            <Download className="w-4 h-4 text-muted-foreground group-hover:text-brand-primary transition-colors flex-shrink-0" />
        </a>
    );
};

export default DocumentPreview;

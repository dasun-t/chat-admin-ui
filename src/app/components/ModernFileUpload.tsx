import React, { useRef, useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Upload, Image, X, FileImage } from 'lucide-react';

interface ModernFileUploadProps {
  onFileSelect: (file: File) => void;
  acceptedTypes?: string[];
  maxSize?: number; // in MB
  currentFile?: File | null;
}

export default function ModernFileUpload({ 
  onFileSelect, 
  acceptedTypes = ['image/png', 'image/jpeg', 'image/svg+xml'],
  maxSize = 5,
  currentFile 
}: ModernFileUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  React.useEffect(() => {
    if (currentFile) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target?.result as string);
      };
      reader.readAsDataURL(currentFile);
    } else {
      setPreview(null);
    }
  }, [currentFile]);

  const handleFileSelect = (file: File) => {
    // Validate file type
    if (!acceptedTypes.includes(file.type)) {
      alert(`Please select a valid file type: ${acceptedTypes.join(', ')}`);
      return;
    }

    // Validate file size
    if (file.size > maxSize * 1024 * 1024) {
      alert(`File size must be less than ${maxSize}MB`);
      return;
    }

    onFileSelect(file);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const removeFile = () => {
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const getFileTypeDisplay = () => {
    return acceptedTypes.map(type => type.split('/')[1].toUpperCase()).join(', ');
  };

  return (
    <div className="space-y-3">
      {!preview ? (
        <Card 
          className={`border-2 border-dashed transition-colors cursor-pointer ${
            isDragOver 
              ? 'border-brand-primary bg-brand-primary/5' 
              : 'border-border hover:border-brand-primary/50'
          }`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => fileInputRef.current?.click()}
        >
          <CardContent className="p-6 text-center">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Upload className="w-6 h-6 text-brand-primary" />
              </div>
              
              <div>
                <h3 className="font-medium text-brand-neutral-dark mb-1">
                  Upload Chat Bot Logo
                </h3>
                <p className="text-sm text-brand-neutral mb-3">
                  Drag and drop your logo here, or click to browse
                </p>
                
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="border-brand-primary/30 text-brand-primary hover:bg-brand-primary/10"
                >
                  <Image className="w-4 h-4 mr-2" />
                  Choose File
                </Button>
              </div>
              
              <div className="text-xs text-brand-neutral space-y-1">
                <div>Supported formats: {getFileTypeDisplay()}</div>
                <div>Maximum file size: {maxSize}MB</div>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-lg bg-brand-secondary flex items-center justify-center overflow-hidden">
                {preview ? (
                  <img
                    src={preview}
                    alt="Logo preview"
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <FileImage className="w-6 h-6 text-brand-neutral" />
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="font-medium text-brand-neutral-dark truncate">
                  {currentFile?.name || 'Logo uploaded'}
                </div>
                <div className="text-sm text-brand-neutral">
                  {currentFile && `${(currentFile.size / 1024 / 1024).toFixed(2)}MB`}
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                  className="border-brand-primary/30 text-brand-primary hover:bg-brand-primary/10"
                >
                  Change
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={removeFile}
                  className="text-red-600 hover:bg-red-50"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
      
      <input
        ref={fileInputRef}
        type="file"
        accept={acceptedTypes.join(',')}
        onChange={handleInputChange}
        className="hidden"
      />
    </div>
  );
}
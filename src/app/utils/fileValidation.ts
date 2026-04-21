// File validation utilities for Quick Replies

export interface FileValidationResult {
  valid: boolean;
  error?: string;
}

// File size limits (in bytes)
export const FILE_SIZE_LIMITS = {
  image: 5 * 1024 * 1024, // 5 MB
  video: 20 * 1024 * 1024, // 20 MB
  document: 10 * 1024 * 1024, // 10 MB
  audio: 5 * 1024 * 1024, // 5 MB
};

// Accepted MIME types
export const ACCEPTED_MIME_TYPES = {
  image: [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/gif',
    'image/webp',
  ],
  video: [
    'video/mp4',
    'video/mpeg',
    'video/quicktime',
    'video/x-msvideo',
    'video/webm',
  ],
  document: [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'text/plain',
  ],
  audio: [
    'audio/mpeg',
    'audio/mp3',
    'audio/wav',
    'audio/ogg',
    'audio/webm',
  ],
};

// Get media type from MIME type
export const getMediaTypeFromMimeType = (
  mimeType: string
): 'image' | 'video' | 'document' | 'audio' | null => {
  if (ACCEPTED_MIME_TYPES.image.includes(mimeType)) return 'image';
  if (ACCEPTED_MIME_TYPES.video.includes(mimeType)) return 'video';
  if (ACCEPTED_MIME_TYPES.document.includes(mimeType)) return 'document';
  if (ACCEPTED_MIME_TYPES.audio.includes(mimeType)) return 'audio';
  return null;
};

// Validate file
export const validateFile = (file: File): FileValidationResult => {
  // Get media type
  const mediaType = getMediaTypeFromMimeType(file.type);
  
  if (!mediaType) {
    return {
      valid: false,
      error: `File type "${file.type}" is not supported. Please upload an image, video, document, or audio file.`,
    };
  }

  // Check file size
  const sizeLimit = FILE_SIZE_LIMITS[mediaType];
  if (file.size > sizeLimit) {
    const limitMB = (sizeLimit / (1024 * 1024)).toFixed(0);
    const fileMB = (file.size / (1024 * 1024)).toFixed(2);
    return {
      valid: false,
      error: `${mediaType.charAt(0).toUpperCase() + mediaType.slice(1)} file is too large (${fileMB} MB). Maximum size is ${limitMB} MB.`,
    };
  }

  return { valid: true };
};

// Validate multiple files
export const validateFiles = (
  files: File[],
  maxFiles: number = 5
): FileValidationResult => {
  if (files.length === 0) {
    return {
      valid: false,
      error: 'No files selected.',
    };
  }

  if (files.length > maxFiles) {
    return {
      valid: false,
      error: `You can only upload up to ${maxFiles} files per quick reply.`,
    };
  }

  // Validate each file
  for (const file of files) {
    const result = validateFile(file);
    if (!result.valid) {
      return result;
    }
  }

  return { valid: true };
};

// Format file size for display
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
};

// Get file extension
export const getFileExtension = (fileName: string): string => {
  const parts = fileName.split('.');
  return parts.length > 1 ? parts[parts.length - 1].toLowerCase() : '';
};

// Validate shortcut format
export const validateShortcut = (shortcut: string): FileValidationResult => {
  // Must start with /
  if (!shortcut.startsWith('/')) {
    return {
      valid: false,
      error: 'Shortcut must start with "/"',
    };
  }

  // Remove leading /
  const value = shortcut.slice(1);

  // Length check
  if (value.length < 1) {
    return {
      valid: false,
      error: 'Shortcut must be at least 2 characters (including "/")',
    };
  }

  if (value.length > 29) {
    return {
      valid: false,
      error: 'Shortcut must be 30 characters or less',
    };
  }

  // Alphanumeric + underscore/hyphen only
  const validPattern = /^[a-zA-Z0-9_-]+$/;
  if (!validPattern.test(value)) {
    return {
      valid: false,
      error: 'Shortcut can only contain letters, numbers, underscores, and hyphens',
    };
  }

  return { valid: true };
};

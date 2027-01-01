/**
 * storageService.ts
 * Dedicated client-side storage & image optimization layer.
 * Converts local PDFs to permanent base64 Data URLs so they never expire into dead blob URLs.
 */

export interface UploadResult {
  url: string;
  name: string;
  size: string;
  type: 'image' | 'pdf' | 'link';
}

const STORAGE_PUBLIC_URL = import.meta.env.VITE_STORAGE_PUBLIC_URL || '';

class StorageService {
  async compressImage(
    file: File,
    maxWidth = 1600,
    quality = 0.82
  ): Promise<{ dataUrl: string; sizeFormatted: string; blob: Blob }> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          let { width, height } = img;
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) return reject(new Error('Canvas context unavailable'));

          ctx.drawImage(img, 0, 0, width, height);

          const format = 'image/webp';
          canvas.toBlob(
            (blob) => {
              if (!blob) return reject(new Error('Blob generation failed'));
              const kb = (blob.size / 1024).toFixed(1);
              const sizeFormatted =
                blob.size > 1024 * 1024
                  ? `${(blob.size / (1024 * 1024)).toFixed(2)} MB`
                  : `${kb} KB`;

              const dataUrl = canvas.toDataURL(format, quality);
              resolve({ dataUrl, sizeFormatted, blob });
            },
            format,
            quality
          );
        };
        img.onerror = reject;
        img.src = e.target?.result as string;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async uploadFile(file: File): Promise<UploadResult> {
    const isImage = file.type.startsWith('image/');
    const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');

    // 1. Image upload with WebP compression
    if (isImage) {
      const compressed = await this.compressImage(file);

      if (STORAGE_PUBLIC_URL) {
        try {
          const formData = new FormData();
          formData.append('file', compressed.blob, file.name);
          const res = await fetch(`${STORAGE_PUBLIC_URL}/upload`, {
            method: 'POST',
            body: formData,
          });
          if (res.ok) {
            const json = await res.json();
            return {
              url: json.url,
              name: file.name,
              size: compressed.sizeFormatted,
              type: 'image',
            };
          }
        } catch {
          // Fall through to data URL
        }
      }

      return {
        url: compressed.dataUrl,
        name: file.name,
        size: compressed.sizeFormatted,
        type: 'image',
      };
    }

    // 2. PDF Document upload
    const kb = (file.size / 1024).toFixed(1);
    const size =
      file.size > 1024 * 1024 ? `${(file.size / (1024 * 1024)).toFixed(2)} MB` : `${kb} KB`;

    // If remote storage is configured, upload the binary blob to S3/R2/Neon
    if (STORAGE_PUBLIC_URL) {
      try {
        const formData = new FormData();
        formData.append('file', file, file.name);
        const res = await fetch(`${STORAGE_PUBLIC_URL}/upload`, {
          method: 'POST',
          body: formData,
        });
        if (res.ok) {
          const json = await res.json();
          return {
            url: json.url,
            name: file.name,
            size,
            type: 'pdf',
          };
        }
      } catch {
        // Fall through to Base64
      }
    }

    // Persist as a permanent Base64 Data URL so it NEVER expires into a dead blob: URL
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

    return {
      url: dataUrl,
      name: file.name,
      size,
      type: 'pdf',
    };
  }
}

export const storageService = new StorageService();
export default storageService;
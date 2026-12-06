import { upload } from '@vercel/blob/client';

export function markMediaUpload(trigger: Element, active: boolean): void {
  const form = trigger.closest('form');
  if (!form) return;
  if (!form.dataset.mediaSubmitGuard) {
    form.dataset.mediaSubmitGuard = 'true';
    form.addEventListener('submit', (event) => {
      if (Number(form.dataset.activeUploads ?? 0) > 0) {
        event.preventDefault();
        window.alert('Wait for the media upload to finish before saving.');
      }
    });
  }
  const count = Math.max(0, Number(form.dataset.activeUploads ?? 0) + (active ? 1 : -1));
  form.dataset.activeUploads = String(count);
  form.querySelectorAll<HTMLButtonElement>('button[type="submit"]').forEach((button) => {
    button.disabled = count > 0;
  });
}

export async function uploadAdminMedia(
  file: File,
  onProgress?: (percentage: number) => void,
  expectedKind?: 'image' | 'video',
): Promise<string> {
  const imageTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];
  const videoTypes = ['video/mp4', 'video/webm'];
  const kind = imageTypes.includes(file.type) ? 'images'
    : videoTypes.includes(file.type) ? 'videos' : null;
  if (!kind) throw new Error('Use JPG, PNG, WebP, AVIF, MP4 or WebM.');
  if (expectedKind && kind !== `${expectedKind}s`) throw new Error(`Choose a ${expectedKind} file.`);
  const limit = kind === 'images' ? 100 : 1024;
  if (file.size > limit * 1024 * 1024) throw new Error(`File exceeds ${limit} MB.`);

  try {
    const blob = await upload(`portfolio/${kind}/${file.name}`, file, {
      access: 'public',
      handleUploadUrl: '/api/portfolio-upload',
      multipart: file.size > 90 * 1024 * 1024,
      onUploadProgress: ({ percentage }) => onProgress?.(percentage),
    });
    return blob.url;
  } catch (error) {
    if (error instanceof Error && error.message.includes('Cannot use public access on a private store')) {
      throw new Error('The Blob token uses a Private store. Connect a Public store to display photos and videos on the site.');
    }
    throw error;
  }
}

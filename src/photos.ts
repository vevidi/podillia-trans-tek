import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('./assets/photos/*.jpg', { eager: true });

export const photos: Record<string, ImageMetadata> = Object.fromEntries(
  Object.entries(files).map(([path, mod]) => [path.split('/').pop()!.replace('.jpg', ''), mod.default]),
);

export const gallery = Object.keys(photos).sort().map((key) => photos[key]);

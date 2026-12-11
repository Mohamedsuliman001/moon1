import type { PublicMediaManifest } from './cafeLogic';

const EMPTY_MANIFEST: PublicMediaManifest = {
  images: [],
  audio: [],
  video: [],
};

export async function fetchPublicMediaManifest(): Promise<PublicMediaManifest> {
  try {
    const response = await fetch(`/media-manifest.json?t=${Date.now()}`, {
      cache: 'no-store',
    });
    if (!response.ok) return EMPTY_MANIFEST;
    const data = (await response.json()) as Partial<PublicMediaManifest>;
    return {
      images: Array.isArray(data.images) ? data.images : [],
      audio: Array.isArray(data.audio) ? data.audio : [],
      video: Array.isArray(data.video) ? data.video : [],
    };
  } catch {
    return EMPTY_MANIFEST;
  }
}

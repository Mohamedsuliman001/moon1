import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';

interface ScannedMediaFile {
  url: string;
  fileName: string;
  ext: string;
  size: number;
}

interface MediaManifest {
  images: ScannedMediaFile[];
  audio: ScannedMediaFile[];
  video: ScannedMediaFile[];
}

const IMAGE_EXTS = new Set(['jpg', 'jpeg', 'png', 'gif', 'svg', 'webp']);
const AUDIO_EXTS = new Set(['mp3', 'wav', 'ogg', 'oga', 'm4a']);
const VIDEO_EXTS = new Set(['mp4', 'm4v', 'webm', 'ogv']);

function scanFolderCandidates(
  publicDir: string,
  folder: 'images' | 'audio' | 'video',
  allowed: Set<string>
): ScannedMediaFile[] {
  const candidates = [
    {dir: path.join(publicDir, 'media', folder), urlPrefix: `/media/${folder}`},
    {dir: path.join(publicDir, folder), urlPrefix: `/${folder}`},
  ];

  const seen = new Set<string>();
  const results: ScannedMediaFile[] = [];

  for (const candidate of candidates) {
    if (!fs.existsSync(candidate.dir)) continue;
    const entries = fs.readdirSync(candidate.dir, {withFileTypes: true});
    for (const entry of entries) {
      if (!entry.isFile()) continue;
      const ext = path.extname(entry.name).replace(/^\./, '').toLowerCase();
      if (!allowed.has(ext)) continue;
      const fullPath = path.join(candidate.dir, entry.name);
      const stat = fs.statSync(fullPath);
      if (stat.size <= 0) continue;
      const url = `${candidate.urlPrefix}/${encodeURIComponent(entry.name)}`;
      if (seen.has(url)) continue;
      seen.add(url);
      results.push({
        url,
        fileName: entry.name,
        ext,
        size: stat.size,
      });
    }
  }

  return results.sort((a, b) => a.fileName.localeCompare(b.fileName));
}

function buildPublicMediaManifest(rootDir: string): MediaManifest {
  const publicDir = path.resolve(rootDir, 'public');
  return {
    images: scanFolderCandidates(publicDir, 'images', IMAGE_EXTS),
    audio: scanFolderCandidates(publicDir, 'audio', AUDIO_EXTS),
    video: scanFolderCandidates(publicDir, 'video', VIDEO_EXTS),
  };
}

function publicMediaManifestPlugin(): Plugin {
  let rootDir = __dirname;
  return {
    name: 'public-media-manifest',
    configResolved(config) {
      rootDir = config.root;
    },
    configureServer(server) {
      server.middlewares.use('/media-manifest.json', (_req, res) => {
        const manifest = buildPublicMediaManifest(rootDir);
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.setHeader('Cache-Control', 'no-store');
        res.end(JSON.stringify(manifest));
      });
    },
    generateBundle() {
      const manifest = buildPublicMediaManifest(rootDir);
      this.emitFile({
        type: 'asset',
        fileName: 'media-manifest.json',
        source: JSON.stringify(manifest),
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      publicMediaManifestPlugin(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});

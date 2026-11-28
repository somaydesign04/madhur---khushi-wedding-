import { useEffect, useState } from 'react';

const cutoutCache = new Map<string, string>();

interface CutoutOptions {
  /** Additional normalized [x, y] interior seed points (0..1) for enclosed white pockets like between fingers */
  extraSeeds?: Array<[number, number]>;
  /** Normalized [x1, y1, x2, y2] rectangles (0..1) that BFS flood-fill must never mark as transparent */
  protectRects?: Array<[number, number, number, number]>;
  /** Softness threshold for white background detection (0..255). Higher = stricter white only. */
  whiteThreshold?: number;
}

/**
 * Removes the exterior pure-white studio background from an isolated 3D asset using
 * border-seeded BFS flood-fill + anti-aliased edge feathering.
 * Preserves interior white details (e.g., white Tripundra tilak stripes and white pearls).
 */
export function useAlphaCutout(src: string, options: CutoutOptions = {}) {
  const cacheKey = `${src}|${JSON.stringify(options.extraSeeds || [])}|${JSON.stringify(options.protectRects || [])}|${options.whiteThreshold ?? 232}`;
  const [cutoutUrl, setCutoutUrl] = useState<string>(() => cutoutCache.get(cacheKey) || '');

  useEffect(() => {
    if (!src) return;
    const cached = cutoutCache.get(cacheKey);
    if (cached) {
      setCutoutUrl(cached);
      return;
    }

    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      if (cancelled) return;
      try {
        const maxDim = 900;
        const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
        const w = Math.max(1, Math.round(img.naturalWidth * scale));
        const h = Math.max(1, Math.round(img.naturalHeight * scale));

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
          setCutoutUrl(src);
          return;
        }

        ctx.drawImage(img, 0, 0, w, h);
        const imgData = ctx.getImageData(0, 0, w, h);
        const data = imgData.data;

        const threshold = options.whiteThreshold ?? 230;
        const total = w * h;
        const visited = new Uint8Array(total);
        const bgMask = new Uint8Array(total);
        const queue = new Int32Array(total);
        let head = 0;
        let tail = 0;

        const protectedBoxes = (options.protectRects || []).map(([x1, y1, x2, y2]) => [
          Math.floor(x1 * w),
          Math.floor(y1 * h),
          Math.ceil(x2 * w),
          Math.ceil(y2 * h),
        ]);

        const isProtected = (x: number, y: number): boolean => {
          for (let i = 0; i < protectedBoxes.length; i++) {
            const box = protectedBoxes[i];
            if (x >= box[0] && x <= box[2] && y >= box[1] && y <= box[3]) {
              return true;
            }
          }
          return false;
        };

        const isNearWhite = (idx: number): boolean => {
          const off = idx * 4;
          const r = data[off];
          const g = data[off + 1];
          const b = data[off + 2];
          const min = Math.min(r, g, b);
          const max = Math.max(r, g, b);
          return min >= threshold && max - min <= 24;
        };

        const enqueue = (x: number, y: number) => {
          if (x < 0 || x >= w || y < 0 || y >= h) return;
          if (isProtected(x, y)) return;
          const idx = y * w + x;
          if (visited[idx]) return;
          if (!isNearWhite(idx)) return;
          visited[idx] = 1;
          bgMask[idx] = 1;
          queue[tail++] = idx;
        };

        // Seed all 4 outer edges
        for (let x = 0; x < w; x++) {
          enqueue(x, 0);
          enqueue(x, h - 1);
        }
        for (let y = 0; y < h; y++) {
          enqueue(0, y);
          enqueue(w - 1, y);
        }

        // Optional interior seeds (e.g., hollow gap between fingers)
        if (options.extraSeeds) {
          for (const [nx, ny] of options.extraSeeds) {
            const sx = Math.round(nx * (w - 1));
            const sy = Math.round(ny * (h - 1));
            // Check small 5x5 patch around seed to catch white pocket cleanly
            for (let dy = -3; dy <= 3; dy++) {
              for (let dx = -3; dx <= 3; dx++) {
                enqueue(sx + dx, sy + dy);
              }
            }
          }
        }

        // BFS flood-fill through connected white background
        while (head < tail) {
          const curr = queue[head++];
          const cx = curr % w;
          const cy = (curr - cx) / w;
          if (cx > 0) enqueue(cx - 1, cy);
          if (cx < w - 1) enqueue(cx + 1, cy);
          if (cy > 0) enqueue(cx, cy - 1);
          if (cy < h - 1) enqueue(cx, cy + 1);
        }

        // Apply alpha = 0 to confirmed background + soft 2px anti-aliased edge feathering
        for (let i = 0; i < total; i++) {
          if (bgMask[i]) {
            data[i * 4 + 3] = 0;
          }
        }

        // Soften immediate 1-2px perimeter pixels adjacent to background to eliminate white fringes
        for (let y = 1; y < h - 1; y++) {
          for (let x = 1; x < w - 1; x++) {
            const idx = y * w + x;
            if (bgMask[idx]) continue;

            let bgNeighbors = 0;
            if (bgMask[idx - 1]) bgNeighbors++;
            if (bgMask[idx + 1]) bgNeighbors++;
            if (bgMask[idx - w]) bgNeighbors++;
            if (bgMask[idx + w]) bgNeighbors++;
            if (bgMask[idx - w - 1]) bgNeighbors++;
            if (bgMask[idx - w + 1]) bgNeighbors++;
            if (bgMask[idx + w - 1]) bgNeighbors++;
            if (bgMask[idx + w + 1]) bgNeighbors++;

            if (bgNeighbors > 0) {
              const off = idx * 4;
              const r = data[off];
              const g = data[off + 1];
              const b = data[off + 2];
              const lum = (r + g + b) / 3;
              if (lum > 185) {
                const factor = Math.max(0, Math.min(1, (242 - lum) / 62));
                data[off + 3] = Math.round(data[off + 3] * factor);
              } else if (bgNeighbors >= 4) {
                data[off + 3] = Math.round(data[off + 3] * 0.72);
              }
            }
          }
        }

        ctx.putImageData(imgData, 0, 0);
        const url = canvas.toDataURL('image/png');
        cutoutCache.set(cacheKey, url);
        if (!cancelled) {
          setCutoutUrl(url);
        }
      } catch {
        if (!cancelled) setCutoutUrl(src);
      }
    };

    img.onerror = () => {
      if (!cancelled) setCutoutUrl(src);
    };

    img.src = src;

    return () => {
      cancelled = true;
    };
  }, [src, cacheKey, options.whiteThreshold]);

  return cutoutUrl;
}

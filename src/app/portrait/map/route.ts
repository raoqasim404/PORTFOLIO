import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { get } from '@vercel/blob';
import { buildPortraitMap } from '@/lib/portraitMap';

export const runtime = 'nodejs';

// Cinematic portrait sequence (coarse → fine):
// dithered(3) → dithered → dithered(1) → dithered(2) [photo.webp]
const STAGE_FILES = ['dithered-3.webp', 'dithered.webp', 'dithered-1.webp', 'photo.webp'];

async function loadLocalStage(file: string): Promise<Buffer | null> {
  try {
    return await readFile(path.join(process.cwd(), 'portrait', file));
  } catch {
    return null;
  }
}

async function loadBlobSource(): Promise<Buffer | null> {
  try {
    const result = await get(process.env.PORTRAIT_BLOB_PATH || 'photo.webp', {
      access: 'private',
    });
    if (result && result.statusCode === 200) {
      return Buffer.from(await new Response(result.stream).arrayBuffer());
    }
  } catch {}
  return null;
}

export async function GET() {
  try {
    const sources: Buffer[] = [];
    for (const file of STAGE_FILES) {
      const buf = await loadLocalStage(file);
      if (buf) sources.push(buf);
    }

    if (!sources.length) {
      const blob = await loadBlobSource();
      if (blob) sources.push(blob);
    }
    if (!sources.length) return new Response('Not found', { status: 404 });

    const stages = [];
    for (const source of sources) {
      const map = await buildPortraitMap(source);
      if (map.data) stages.push(map);
    }
    if (!stages.length) return new Response('Not found', { status: 404 });

    const final = stages[stages.length - 1];
    return Response.json(
      { cols: final.cols, rows: final.rows, data: final.data, stages },
      {
        headers: {
          'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
          'X-Content-Type-Options': 'nosniff',
        },
      },
    );
  } catch {
    return new Response('Not found', { status: 404 });
  }
}

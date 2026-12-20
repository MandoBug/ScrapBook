// src/config.ts
// Where photos, videos and memories.json are served from (the home lab).
// Set VITE_MEDIA_BASE in .env.local for dev and in Vercel for prod.
export const MEDIA_BASE = (import.meta.env.VITE_MEDIA_BASE ?? "").replace(/\/$/, "");

if (!MEDIA_BASE) {
  console.warn("[config] VITE_MEDIA_BASE is not set, media will not load");
}

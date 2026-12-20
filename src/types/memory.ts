// src/types/memory.ts
import { MEDIA_BASE } from "../config";

export type RawMedia =
  | {
      kind: "image";
      s3Key: string;
    }
  | {
      kind: "video";
      s3Key: string;
      posterS3Key?: string;
    };

export type NormalizedMedia = {
  kind: "image" | "video";
  url: string;
  poster?: string;
};

export type Memory = {
  id: string;
  title: string;
  date: string;
  location?: string;
  description?: string;
  photos: RawMedia[];
};


/**
 * Convert raw media entries (s3Key paths) into browser-ready URLs
 */
export function normalizeMedia(
  photos: RawMedia[] | undefined
): NormalizedMedia[] {
  if (!Array.isArray(photos)) return [];

  return photos
    .map((p) => {
      if (p.kind === "image") {
        return {
          kind: "image",
          url: `${MEDIA_BASE}/${p.s3Key}`,
        };
      }

      if (p.kind === "video") {
        return {
          kind: "video",
          url: `${MEDIA_BASE}/${p.s3Key}`,
          poster: p.posterS3Key
            ? `${MEDIA_BASE}/${p.posterS3Key}`
            : undefined,
        };
      }

      return null;
    })
    .filter(Boolean) as NormalizedMedia[];
}

/**
 * Pretty date formatter (used in cards + modal)
 */
export function formatDate(dateStr: string) {
  // Force LOCAL date parsing instead of UTC
  const [y, m, d] = dateStr.split("-").map(Number);
  const date = new Date(y, m - 1, d);

  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}


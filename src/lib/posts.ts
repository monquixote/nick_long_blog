import { getCollection, type CollectionEntry } from 'astro:content';

export interface TaxonomyTerm {
  slug: string;
  label: string;
}

export interface PostSummary {
  entry: CollectionEntry<'blog'>;
  slug: string;
  url: string;
  title: string;
  date: Date;
  year: number;
  excerpt: string;
  readingTime: number;
  category: TaxonomyTerm | null;
  tags: TaxonomyTerm[];
}

export interface TaxonomyGroup {
  slug: string;
  label: string;
  count: number;
  posts: PostSummary[];
}

const CORE_CATEGORIES = new Set([
  'technology',
  'music',
  'guitar',
  'review',
  'games',
  'news',
  'link',
]);

const ACRONYMS: Record<string, string> = {
  ps3: 'PS3',
  drm: 'DRM',
  bbc: 'BBC',
  hd: 'HD',
  pc: 'PC',
  tv: 'TV',
  htc: 'HTC',
  kde: 'KDE',
  ai: 'AI',
  rpg: 'RPG',
  fps: 'FPS',
  xp: 'XP',
};

const HTML_ENTITIES: Record<string, string> = {
  '&nbsp;': ' ',
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
  '&#039;': "'",
  '&apos;': "'",
  '&rsquo;': '’',
  '&lsquo;': '‘',
  '&rdquo;': '”',
  '&ldquo;': '“',
  '&mdash;': '—',
  '&ndash;': '–',
  '&hellip;': '…',
  '&#8220;': '“',
  '&#8221;': '”',
  '&#8216;': '‘',
  '&#8217;': '’',
  '&#8211;': '–',
  '&#8212;': '—',
  '&#8230;': '…',
  '&#038;': '&',
};

export function slugifyTaxonomy(value: string): string {
  return value
    .replace(/['’]/g, '')
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function formatTaxonomyLabel(value: string): string {
  const words = value.trim().split(/[\s_-]+/).filter(Boolean);
  return words
    .map((word) => {
      const lower = word.toLowerCase();
      if (ACRONYMS[lower]) {
        return ACRONYMS[lower];
      }
      if (/^[A-Z0-9]{2,}$/.test(word)) {
        return word;
      }
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(' ');
}

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&(?:#\d+|#x[\da-fA-F]+|[a-zA-Z]+);/g, (entity) => {
      const lower = entity.toLowerCase();
      if (HTML_ENTITIES[lower]) {
        return HTML_ENTITIES[lower];
      }
      if (lower.startsWith('&#x')) {
        const code = Number.parseInt(lower.slice(3, -1), 16);
        return Number.isFinite(code) ? String.fromCodePoint(code) : entity;
      }
      if (lower.startsWith('&#')) {
        const code = Number.parseInt(lower.slice(2, -1), 10);
        return Number.isFinite(code) ? String.fromCodePoint(code) : entity;
      }
      return entity;
    });
}

export function getExcerpt(entry: CollectionEntry<'blog'>, maxLength = 165): string {
  const explicit = entry.data.description?.trim();
  if (explicit) {
    return explicit;
  }

  const raw = entry.body ?? '';
  let plain = raw
    // Remove code fences
    .replace(/```[\s\S]*?```/g, ' ')
    // Remove markdown images
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    // Convert markdown links [label](url) -> label
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    // Remove HTML tags
    .replace(/<[^>]+>/g, ' ')
    // Remove headings, blockquotes, list markers, emphasis
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^>\s?/gm, '')
    .replace(/[*_`~]/g, '');

  plain = decodeHtmlEntities(plain).replace(/\s+/g, ' ').trim();

  if (plain.length <= maxLength) {
    return plain;
  }

  const slice = plain.slice(0, maxLength);
  const lastSpace = slice.lastIndexOf(' ');
  const trimmed = lastSpace > maxLength * 0.6 ? slice.slice(0, lastSpace) : slice;
  return `${trimmed.replace(/[,:;.\-–—]+$/, '')}…`;
}

export function getReadingTime(body: string | undefined): number {
  if (!body) return 1;
  const words = body
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function getPostCategory(entry: CollectionEntry<'blog'>): TaxonomyTerm | null {
  const { category, categories } = entry.data;
  const rawCategory = Array.isArray(category) ? category[0] : category;

  if (rawCategory && rawCategory.trim()) {
    const slug = slugifyTaxonomy(rawCategory);
    if (slug) {
      return {
        slug,
        label: formatTaxonomyLabel(rawCategory),
      };
    }
  }

  if (categories && categories.length > 0) {
    const nonUncategorized = categories.filter(
      (c) => c.trim().toLowerCase() !== 'uncategorized'
    );
    const coreMatch = nonUncategorized.find((c) =>
      CORE_CATEGORIES.has(slugifyTaxonomy(c))
    );
    const chosen = coreMatch ?? nonUncategorized[0];
    if (chosen) {
      const slug = slugifyTaxonomy(chosen);
      if (slug) {
        return {
          slug,
          label: formatTaxonomyLabel(chosen),
        };
      }
    }
  }

  return null;
}

export function getPostTags(
  entry: CollectionEntry<'blog'>,
  primaryCategorySlug: string | null
): TaxonomyTerm[] {
  const seen = new Set<string>();
  const result: TaxonomyTerm[] = [];

  for (const raw of entry.data.tags ?? []) {
    const slug = slugifyTaxonomy(raw);
    if (!slug || seen.has(slug)) {
      continue;
    }
    seen.add(slug);
    result.push({
      slug,
      label: formatTaxonomyLabel(raw),
    });
  }

  for (const raw of entry.data.categories ?? []) {
    if (raw.trim().toLowerCase() === 'uncategorized') {
      continue;
    }
    const slug = slugifyTaxonomy(raw);
    if (!slug || slug === primaryCategorySlug || seen.has(slug)) {
      continue;
    }
    seen.add(slug);
    result.push({
      slug,
      label: formatTaxonomyLabel(raw),
    });
  }

  return result;
}

export async function getPublishedPosts(): Promise<PostSummary[]> {
  const entries = await getCollection('blog', ({ data }) => !data.draft);

  return entries
    .map((entry) => {
      const category = getPostCategory(entry);
      const tags = getPostTags(entry, category?.slug ?? null);
      const date = entry.data.date;

      return {
        entry,
        slug: entry.id,
        url: `/${entry.id}/`,
        title: entry.data.title,
        date,
        year: date.getUTCFullYear(),
        excerpt: getExcerpt(entry),
        readingTime: getReadingTime(entry.body),
        category,
        tags,
      };
    })
    .sort((a, b) => b.date.getTime() - a.date.getTime());
}

export function getAllCategories(posts: PostSummary[]): TaxonomyGroup[] {
  const map = new Map<string, TaxonomyGroup>();

  for (const post of posts) {
    if (!post.category) continue;
    const existing = map.get(post.category.slug);
    if (existing) {
      existing.posts.push(post);
      existing.count += 1;
    } else {
      map.set(post.category.slug, {
        slug: post.category.slug,
        label: post.category.label,
        count: 1,
        posts: [post],
      });
    }
  }

  return Array.from(map.values()).sort(
    (a, b) => b.count - a.count || a.label.localeCompare(b.label)
  );
}

export function getAllTags(posts: PostSummary[]): TaxonomyGroup[] {
  const map = new Map<string, TaxonomyGroup>();

  for (const post of posts) {
    for (const tag of post.tags) {
      const existing = map.get(tag.slug);
      if (existing) {
        existing.posts.push(post);
        existing.count += 1;
      } else {
        map.set(tag.slug, {
          slug: tag.slug,
          label: tag.label,
          count: 1,
          posts: [post],
        });
      }
    }
  }

  return Array.from(map.values()).sort(
    (a, b) => b.count - a.count || a.label.localeCompare(b.label)
  );
}

export function formatShortDate(date: Date): string {
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatMonthDay(date: Date): string {
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  });
}

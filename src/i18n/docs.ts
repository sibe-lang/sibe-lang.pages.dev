import { getCollection } from 'astro:content';
import { docCategories, type Locale } from './ui';

export interface SidebarItem {
  slug: string;
  title: string;
  description: string;
  status?: 'stable' | 'experimental' | 'unstable' | 'planned';
}

export interface SidebarCategory {
  id: string;
  label: string;
  items: SidebarItem[];
}

export interface SearchEntry {
  slug: string;
  title: string;
  description: string;
  category: string;
  status?: string;
}

export async function getLatestVersion(locale: Locale): Promise<string> {
  const posts = await getCollection('blog');
  const localized = posts
    .filter((p) => p.id.startsWith(`${locale}/`) && p.data.version)
    .sort((a, b) => b.data.date.localeCompare(a.data.date));
  return localized[0]?.data.version ?? '0.1.1';
}

export async function docsStaticPaths(locale: Locale) {
  const all = await getCollection('docs');
  const bySlug = new Map<string, (typeof all)[number]>();

  for (const entry of all) {
    if (entry.id.startsWith(`${locale}/`)) {
      bySlug.set(entry.id.slice(locale.length + 1), entry);
    }
  }

  const categories: SidebarCategory[] = docCategories[locale].map((cat) => ({
    id: cat.id,
    label: cat.label,
    items: cat.slugs
      .map((slug) => {
        const entry = bySlug.get(slug);
        return entry
          ? {
              slug,
              title: entry.data.title,
              description: entry.data.description,
              status: entry.data.status,
            }
          : null;
      })
      .filter((item): item is SidebarItem => item !== null),
  }));

  const searchIndex: SearchEntry[] = categories.flatMap((cat) =>
    cat.items.map((item) => ({
      slug: item.slug,
      title: item.title,
      description: item.description,
      category: cat.label,
      status: item.status,
    }))
  );

  const flatItems = categories.flatMap((cat) => cat.items);
  const version = await getLatestVersion(locale);

  return Array.from(bySlug.entries()).map(([slug, entry]) => {
    const idx = flatItems.findIndex((i) => i.slug === slug);
    const prev = idx > 0 ? flatItems[idx - 1] : null;
    const next = idx >= 0 && idx < flatItems.length - 1 ? flatItems[idx + 1] : null;
    return {
      params: { slug },
      props: { entry, categories, searchIndex, prev, next, version },
    };
  });
}

export async function blogStaticPaths(locale: Locale) {
  const all = await getCollection('blog');
  const entries = all
    .filter((e) => e.id.startsWith(`${locale}/`))
    .sort((a, b) => b.data.date.localeCompare(a.data.date));

  return entries.map((entry) => ({
    params: { slug: entry.id.slice(locale.length + 1) },
    props: { entry },
  }));
}

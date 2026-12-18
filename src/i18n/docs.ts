import { getCollection } from 'astro:content';
import { docCategories, type Locale } from './ui';

export interface SidebarCategory {
  id: string;
  label: string;
  items: { slug: string; title: string }[];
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
        return entry ? { slug, title: entry.data.title } : null;
      })
      .filter((item): item is { slug: string; title: string } => item !== null),
  }));

  return Array.from(bySlug.entries()).map(([slug, entry]) => ({
    params: { slug },
    props: { entry, categories },
  }));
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

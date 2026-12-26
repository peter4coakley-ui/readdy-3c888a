import { useEffect } from 'react';

const FALLBACK_SITE_URL = 'https://pacificmobiledetailing.com';

const ENV_SITE_URL =
  typeof import.meta.env.VITE_SITE_URL === 'string' ? import.meta.env.VITE_SITE_URL : '';

export const SITE_URL = (ENV_SITE_URL.trim() || FALLBACK_SITE_URL).replace(/\/+$/, '');
export const SITE_NAME = 'Pacific Mobile Detailing';

export const DEFAULT_OG_IMAGE =
  'https://storage.readdy-site.link/project_files/fb983950-40cb-4020-9d03-1e169ac9d8df/515bc397-86ca-4064-b27b-3fcb07ac3d86_compressed_f035810c-0185-49a1-8b1f-0cfa48eb8609.webp';

export const DEFAULT_KEYWORDS =
  'mobile car detailing, car wash Honolulu, auto detailing Oahu, ceramic coating Hawaii, interior detail, paint correction, JDM detailing, truck detailing, SUV detailing';

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  const trimmed = normalized.length > 1 ? normalized.replace(/\/+$/, '') : normalized;
  return `${SITE_URL}${trimmed}`;
}

export interface UseSeoOptions {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  type?: 'website' | 'article';
  keywords?: string;
  noindex?: boolean;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let el = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function applySeoHead({
  title,
  description,
  path,
  ogImage,
  type = 'website',
  keywords,
  noindex = false,
}: UseSeoOptions) {
  const url = absoluteUrl(path);
  const image = ogImage || DEFAULT_OG_IMAGE;
  const robots = noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large';

  document.title = title;

  upsertMeta('name', 'description', description);
  upsertMeta('name', 'keywords', keywords || DEFAULT_KEYWORDS);
  upsertMeta('name', 'robots', robots);

  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:image', image);
  upsertMeta('property', 'og:url', url);
  upsertMeta('property', 'og:type', type);
  upsertMeta('property', 'og:site_name', SITE_NAME);
  upsertMeta('property', 'og:locale', 'en_US');

  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);
  upsertMeta('name', 'twitter:image', image);

  upsertCanonical(url);
}

export function useSeo(options: UseSeoOptions) {
  const { title, description, path, ogImage, type, keywords, noindex } = options;

  useEffect(() => {
    applySeoHead({ title, description, path, ogImage, type, keywords, noindex });
  }, [title, description, path, ogImage, type, keywords, noindex]);
}
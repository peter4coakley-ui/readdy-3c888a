import { useEffect } from 'react';

/**
 * Injects a single JSON-LD block into <head> for the current route and removes it
 * when the component unmounts, so structured data from one page cannot leak into
 * the next one.
 */
export function useJsonLd(id: string, data: unknown) {
  const serialized = data ? JSON.stringify(data) : '';

  useEffect(() => {
    const scriptId = `seo-jsonld-${id}`;
    const previous = document.getElementById(scriptId);
    if (previous) previous.remove();

    if (!serialized) return undefined;

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = scriptId;
    script.textContent = serialized;
    document.head.appendChild(script);

    return () => {
      const cleanup = document.getElementById(scriptId);
      if (cleanup) cleanup.remove();
    };
  }, [id, serialized]);
}
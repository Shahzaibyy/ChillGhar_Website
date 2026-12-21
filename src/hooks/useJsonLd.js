import { useEffect } from 'react';

/**
 * Injects or updates a JSON-LD <script> tag in <head> and removes it on unmount.
 */
export function useJsonLd(id, data) {
  const serialized = data ? JSON.stringify(data) : '';

  useEffect(() => {
    if (!serialized) return undefined;
    let script = document.getElementById(id);
    if (!script) {
      script = document.createElement('script');
      script.id = id;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = serialized;

    return () => {
      const existing = document.getElementById(id);
      if (existing) existing.remove();
    };
  }, [id, serialized]);
}

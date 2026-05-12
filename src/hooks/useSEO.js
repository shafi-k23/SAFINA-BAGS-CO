import { useEffect } from 'react';

/**
 * Custom hook to update document title, description, and canonical URL
 * for SEO purposes when navigating client-side in React Router.
 *
 * @param {Object} options
 * @param {string} options.title - The page title
 * @param {string} options.description - The page meta description
 * @param {string} options.path - The canonical path (e.g. '/' or '/products')
 */
export default function useSEO({ title, description, path }) {
  useEffect(() => {
    // 1. Update Title
    if (title) {
      document.title = title;
      const ogTitle = document.querySelector('meta[property="og:title"]');
      const twTitle = document.querySelector('meta[name="twitter:title"]');
      if (ogTitle) ogTitle.setAttribute('content', title);
      if (twTitle) twTitle.setAttribute('content', title);
    }

    // 2. Update Meta Description
    if (description) {
      const metaDesc = document.querySelector('meta[name="description"]');
      const ogDesc = document.querySelector('meta[property="og:description"]');
      const twDesc = document.querySelector('meta[name="twitter:description"]');
      
      if (metaDesc) metaDesc.setAttribute('content', description);
      if (ogDesc) ogDesc.setAttribute('content', description);
      if (twDesc) twDesc.setAttribute('content', description);
    }

    // 3. Update Canonical Link
    if (path !== undefined) {
      const canonical = document.querySelector('link[rel="canonical"]');
      const url = `https://safinabags.com${path}`;
      if (canonical) {
        canonical.setAttribute('href', url);
      } else {
        const link = document.createElement('link');
        link.rel = 'canonical';
        link.href = url;
        document.head.appendChild(link);
      }
      
      const ogUrl = document.querySelector('meta[property="og:url"]');
      if (ogUrl) ogUrl.setAttribute('content', url);
    }
  }, [title, description, path]);
}

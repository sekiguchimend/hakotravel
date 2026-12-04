import { shops } from '$lib/data.js';

export function load({ params }) {
  const base = params.slug.replace(/-2$/, '');
  const shop = shops.find((s) => s.slug === base) ?? shops[0];
  const others = shops.filter((s) => s.slug !== shop.slug).slice(0, 3);
  return { shop, others };
}

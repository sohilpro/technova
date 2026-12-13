import { eq } from 'drizzle-orm';
import type { RequestHandler } from './$types';
import { getDb, categories, products } from '#lib/server/db/index.js';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: RequestHandler = async ({ url }) => {
	const db = getDb();
	const [cats, prods] = await Promise.all([
		db.select({ slug: categories.slug }).from(categories),
		db.select({ slug: products.slug }).from(products).where(eq(products.isActive, true))
	]);

	const paths = [
		'/',
		'/products',
		'/about',
		...cats.map((c) => `/products?category=${encodeURIComponent(c.slug)}`),
		...prods.map((p) => `/products/${encodeURIComponent(p.slug)}`)
	];

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${esc(url.origin + p)}</loc></url>`).join('\n')}
</urlset>`;

	return new Response(body, {
		headers: {
			'content-type': 'application/xml; charset=utf-8',
			'cache-control': 'public, max-age=3600'
		}
	});
};
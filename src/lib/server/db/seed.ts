import 'dotenv/config';
import { sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';
import { seedDatabase, isEmpty, ensureAdmin } from './seed-data';

const url = process.env.DATABASE_URL;
if (!url) {
	console.error('DATABASE_URL تنظیم نشده است');
	process.exit(1);
}

const client = postgres(url, { max: 1, onnotice: () => {} });
const db = drizzle(client, { schema });

try {
	if (process.argv.includes('--reset')) {
		await db.execute(
			sql`TRUNCATE TABLE order_items, orders, products, categories RESTART IDENTITY CASCADE`
		);
		console.log('🗑️  داده‌های قبلی پاک شد');
	}

	if (await isEmpty(db)) {
		await seedDatabase(db);
		console.log('✅ داده‌های نمونه اضافه شد');
	} else {
		console.log('ℹ️  دیتابیس قبلاً داده دارد. برای ریست: npm run db:reset');
	}

    if (await ensureAdmin(db)) console.log('👤 ادمین پیش‌فرض ساخته شد');
} finally {
	await client.end();
}
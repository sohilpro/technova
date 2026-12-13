import { drizzle, type PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { DATABASE_URL } from '$app/env/private';
import * as schema from './schema';

export type Db = PostgresJsDatabase<typeof schema>;

let _db: Db | undefined;

function resolveDatabaseUrl(): string | undefined {
	if (DATABASE_URL) return DATABASE_URL;
	if (process.env.DATABASE_URL) return process.env.DATABASE_URL;
	try {
		process.loadEnvFile(); // خواندن مستقیم .env از ریشه پروژه
	} catch {
		// فایل .env وجود ندارد
	}
	return process.env.DATABASE_URL;
}

export function getDb(): Db {
	if (!_db) {
		const url = resolveDatabaseUrl();
		if (!url) {
			throw new Error(
				'DATABASE_URL پیدا نشد. فایل .env (نه .env.txt) را در ریشه پروژه بساز و dev server را ری‌استارت کن.'
			);
		}
		_db = drizzle(postgres(url, { max: 10, onnotice: () => {} }), { schema });
	}
	return _db;
}

export * from './schema';
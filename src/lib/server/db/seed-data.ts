import { sql,eq } from 'drizzle-orm';
import type { PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import * as schema from './schema';
import { hashPassword } from '../auth/password';

type AnyDb = PostgresJsDatabase<typeof schema>;

export const categoriesData = [
	{ slug: 'mobile', name: 'موبایل', icon: 'smartphone', sortOrder: 1 },
	{ slug: 'tablet', name: 'تبلت', icon: 'tablet', sortOrder: 2 },
	{ slug: 'laptop', name: 'لپ‌تاپ', icon: 'laptop', sortOrder: 3 },
	{ slug: 'smartwatch', name: 'ساعت هوشمند', icon: 'watch', sortOrder: 4 },
	{ slug: 'audio', name: 'هدفون و اسپیکر', icon: 'headphones', sortOrder: 5 },
	{ slug: 'gaming', name: 'گیمینگ', icon: 'gamepad', sortOrder: 6 }
];

type SeedProduct = Omit<typeof schema.products.$inferInsert, 'categoryId'> & { category: string };

export const productsData: SeedProduct[] = [
	{
		slug: 'galaxy-s25-ultra', category: 'mobile', brand: 'سامسونگ',
		name: 'گوشی موبایل سامسونگ Galaxy S25 Ultra ۲۵۶ گیگابایت',
		description: 'پرچم‌دار سامسونگ با پردازنده قدرتمند، دوربین ۲۰۰ مگاپیکسلی و قلم S Pen.',
		price: 72500000, oldPrice: 78900000, stock: 14, rating: 4.8, reviewsCount: 214, badge: 'پرفروش', isFeatured: true,
		specs: { 'حافظه داخلی': '۲۵۶ گیگابایت', 'رم': '۱۲ گیگابایت', 'نمایشگر': '۶.۹ اینچ AMOLED', 'باتری': '۵۰۰۰ میلی‌آمپر' }
	},
	{
		slug: 'iphone-16-pro', category: 'mobile', brand: 'اپل',
		name: 'گوشی موبایل اپل iPhone 16 Pro ۱۲۸ گیگابایت',
		description: 'آیفون ۱۶ پرو با تراشه A18 Pro، بدنه تیتانیوم و دوربین حرفه‌ای.',
		price: 89900000, stock: 9, rating: 4.9, reviewsCount: 342, isFeatured: true,
		specs: { 'حافظه داخلی': '۱۲۸ گیگابایت', 'نمایشگر': '۶.۳ اینچ OLED', 'پردازنده': 'A18 Pro', 'بدنه': 'تیتانیوم' }
	},
	{
		slug: 'xiaomi-14t', category: 'mobile', brand: 'شیائومی',
		name: 'گوشی موبایل شیائومی 14T ظرفیت ۲۵۶ گیگابایت',
		description: 'دوربین لایکا و شارژ سریع ۶۷ وات با قیمتی مناسب.',
		price: 28900000, oldPrice: 31500000, stock: 25, rating: 4.5, reviewsCount: 121,
		specs: { 'حافظه داخلی': '۲۵۶ گیگابایت', 'رم': '۱۲ گیگابایت', 'نمایشگر': '۶.۶۷ اینچ AMOLED', 'شارژ': '۶۷ وات' }
	},
	{
		slug: 'poco-x7-pro', category: 'mobile', brand: 'پوکو',
		name: 'گوشی موبایل پوکو X7 Pro ظرفیت ۲۵۶ گیگابایت',
		description: 'گوشی اقتصادی با عملکرد بالا مخصوص بازی.',
		price: 19500000, stock: 40, rating: 4.4, reviewsCount: 88, badge: 'اقتصادی',
		specs: { 'حافظه داخلی': '۲۵۶ گیگابایت', 'رم': '۸ گیگابایت', 'نمایشگر': '۶.۶۷ اینچ AMOLED' }
	},
	{
		slug: 'ipad-air-m2', category: 'tablet', brand: 'اپل',
		name: 'تبلت اپل iPad Air M2 وای‌فای ۲۵۶ گیگابایت',
		description: 'آی‌پد ایر با تراشه M2 برای کار و سرگرمی.',
		price: 41500000, stock: 12, rating: 4.7, reviewsCount: 87, isFeatured: true,
		specs: { 'حافظه داخلی': '۲۵۶ گیگابایت', 'نمایشگر': '۱۱ اینچ Liquid Retina', 'پردازنده': 'Apple M2' }
	},
	{
		slug: 'xiaomi-pad-6', category: 'tablet', brand: 'شیائومی',
		name: 'تبلت شیائومی Pad 6 ظرفیت ۱۲۸ گیگابایت',
		description: 'تبلت ۱۱ اینچی با نمایشگر ۱۴۴ هرتز و صدای چهار اسپیکره.',
		price: 17900000, oldPrice: 19500000, stock: 30, rating: 4.4, reviewsCount: 98, isFeatured: true,
		specs: { 'حافظه داخلی': '۱۲۸ گیگابایت', 'نمایشگر': '۱۱ اینچ ۱۴۴ هرتز', 'باتری': '۸۸۴۰ میلی‌آمپر' }
	},
	{
		slug: 'galaxy-tab-s9', category: 'tablet', brand: 'سامسونگ',
		name: 'تبلت سامسونگ Galaxy Tab S9 ظرفیت ۲۵۶ گیگابایت',
		description: 'تبلت پرچم‌دار اندرویدی با قلم S Pen و مقاومت در برابر آب.',
		price: 36800000, stock: 8, rating: 4.6, reviewsCount: 52,
		specs: { 'حافظه داخلی': '۲۵۶ گیگابایت', 'نمایشگر': '۱۱ اینچ Dynamic AMOLED', 'مقاومت': 'IP68' }
	},
	{
		slug: 'macbook-air-m3', category: 'laptop', brand: 'اپل',
		name: 'لپ‌تاپ اپل MacBook Air M3 ۱۳ اینچ',
		description: 'سبک، بی‌صدا و فوق‌العاده سریع با تراشه M3.',
		price: 96000000, oldPrice: 102000000, stock: 6, rating: 4.9, reviewsCount: 118, badge: 'جدید', isFeatured: true,
		specs: { 'پردازنده': 'Apple M3', 'رم': '۸ گیگابایت', 'حافظه': '۲۵۶ گیگابایت SSD', 'نمایشگر': '۱۳.۶ اینچ Liquid Retina' }
	},
	{
		slug: 'asus-rog-strix', category: 'laptop', brand: 'ایسوس',
		name: 'لپ‌تاپ ایسوس ROG Strix G16 RTX 4060',
		description: 'لپ‌تاپ گیمینگ با نمایشگر ۱۶۵ هرتز و کارت گرافیک RTX 4060.',
		price: 84000000, stock: 5, rating: 4.6, reviewsCount: 73,
		specs: { 'پردازنده': 'Core i7 13650HX', 'رم': '۱۶ گیگابایت', 'گرافیک': 'RTX 4060', 'حافظه': '۱ ترابایت SSD' }
	},
	{
		slug: 'lenovo-thinkpad-e14', category: 'laptop', brand: 'لنوو',
		name: 'لپ‌تاپ لنوو ThinkPad E14 Core i5',
		description: 'لپ‌تاپ اداری بادوام با کیبورد عالی.',
		price: 52000000, oldPrice: 55000000, stock: 11, rating: 4.3, reviewsCount: 41,
		specs: { 'پردازنده': 'Core i5 1335U', 'رم': '۱۶ گیگابایت', 'حافظه': '۵۱۲ گیگابایت SSD' }
	},
	{
		slug: 'watch-ultra-2', category: 'smartwatch', brand: 'اپل',
		name: 'ساعت هوشمند اپل Watch Ultra 2',
		description: 'ساعت ماجراجویی با بدنه تیتانیوم و باتری قوی.',
		price: 38900000, oldPrice: 41200000, stock: 7, rating: 4.8, reviewsCount: 64, isFeatured: true,
		specs: { 'بدنه': 'تیتانیوم ۴۹ میلی‌متر', 'مقاومت': 'تا عمق ۱۰۰ متر', 'باتری': 'تا ۳۶ ساعت' }
	},
	{
		slug: 'galaxy-watch-7', category: 'smartwatch', brand: 'سامسونگ',
		name: 'ساعت هوشمند سامسونگ Galaxy Watch 7',
		description: 'ساعت هوشمند با سنسورهای سلامتی پیشرفته.',
		price: 14200000, stock: 20, rating: 4.4, reviewsCount: 39,
		specs: { 'اندازه': '۴۴ میلی‌متر', 'نمایشگر': 'Super AMOLED', 'سنسورها': 'ضربان، اکسیژن، ECG' }
	},
	{
		slug: 'sony-wh1000xm5', category: 'audio', brand: 'سونی',
		name: 'هدفون بی‌سیم سونی WH-1000XM5',
		description: 'بهترین نویزکنسلینگ بازار با کیفیت صدای عالی.',
		price: 14900000, oldPrice: 16800000, stock: 18, rating: 4.7, reviewsCount: 156, badge: 'تخفیف ویژه', isFeatured: true,
		specs: { 'نوع': 'بی‌سیم روی گوش', 'نویزکنسلینگ': 'فعال', 'باتری': 'تا ۳۰ ساعت' }
	},
	{
		slug: 'airpods-pro-2', category: 'audio', brand: 'اپل',
		name: 'هدفون بی‌سیم اپل AirPods Pro 2',
		description: 'ایرپاد پرو نسل دوم با کیس شارژ USB-C.',
		price: 15900000, stock: 22, rating: 4.8, reviewsCount: 201,
		specs: { 'نوع': 'بی‌سیم داخل گوش', 'نویزکنسلینگ': 'فعال', 'شارژ': 'USB-C' }
	},
	{
		slug: 'jbl-charge-5', category: 'audio', brand: 'جی‌بی‌ال',
		name: 'اسپیکر بلوتوثی جی‌بی‌ال JBL Charge 5',
		description: 'اسپیکر ضدآب با صدای قدرتمند و قابلیت پاوربانک.',
		price: 7400000, stock: 35, rating: 4.6, reviewsCount: 133,
		specs: { 'مقاومت': 'IP67', 'باتری': 'تا ۲۰ ساعت', 'قابلیت': 'پاوربانک' }
	},
	{
		slug: 'ps5-slim', category: 'gaming', brand: 'سونی',
		name: 'کنسول بازی سونی PlayStation 5 Slim',
		description: 'پلی‌استیشن ۵ اسلیم با درایو دیسک و یک دسته.',
		price: 35000000, oldPrice: 37500000, stock: 10, rating: 4.9, reviewsCount: 176, badge: 'پرفروش',
		specs: { 'حافظه': '۱ ترابایت', 'رزولوشن': 'تا 4K', 'درایو': 'دیسک‌خوان' }
	}
];

export async function isEmpty(db: AnyDb): Promise<boolean> {
	const [row] = await db.select({ count: sql<number>`count(*)::int` }).from(schema.products);
	return row.count === 0;
}

export async function seedDatabase(db: AnyDb): Promise<void> {
	const cats = await db.insert(schema.categories).values(categoriesData).returning();
	const idBySlug = new Map(cats.map((c) => [c.slug, c.id]));

	await db.insert(schema.products).values(
		productsData.map(({ category, ...p }) => ({ ...p, categoryId: idBySlug.get(category)! }))
	);
}

export const DEMO_ADMIN = {
	name: 'مدیر سیستم',
	email: 'admin@technova.ir',
	password: 'Admin@12345'
};

/** اگر هیچ ادمینی وجود نداشت، یک ادمین پیش‌فرض می‌سازد */
export async function ensureAdmin(db: AnyDb): Promise<string | false> {
	const [existing] = await db
		.select({ id: schema.users.id })
		.from(schema.users)
		.where(eq(schema.users.role, 'admin'))
		.limit(1);
	if (existing) return false;

	const email = (process.env.ADMIN_EMAIL || DEMO_ADMIN.email).trim().toLowerCase();
	const password = process.env.ADMIN_PASSWORD || DEMO_ADMIN.password;

	await db
		.insert(schema.users)
		.values({
			name: DEMO_ADMIN.name,
			email,
			passwordHash: await hashPassword(password),
			role: 'admin'
		})
		.onConflictDoNothing();
	return email;
}
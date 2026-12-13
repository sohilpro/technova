import {
	pgTable,
	pgEnum,
	serial,
	text,
	integer,
	doublePrecision,
	boolean,
	timestamp,
	jsonb,
	index
} from 'drizzle-orm/pg-core';

export const userRole = pgEnum('user_role', ['customer', 'admin']);
export const orderStatus = pgEnum('order_status', [
	'pending',
	'paid',
	'processing',
	'shipped',
	'delivered',
	'cancelled'
]);

export const categories = pgTable('categories', {
	id: serial('id').primaryKey(),
	slug: text('slug').notNull().unique(),
	name: text('name').notNull(),
	icon: text('icon').notNull().default('smartphone'),
	sortOrder: integer('sort_order').notNull().default(0)
});

export const products = pgTable(
	'products',
	{
		id: serial('id').primaryKey(),
		slug: text('slug').notNull().unique(),
		name: text('name').notNull(),
		brand: text('brand').notNull(),
		categoryId: integer('category_id')
			.notNull()
			.references(() => categories.id, { onDelete: 'restrict' }),
		description: text('description').notNull().default(''),
		price: integer('price').notNull(), // تومان
		oldPrice: integer('old_price'),
		stock: integer('stock').notNull().default(0),
		rating: doublePrecision('rating').notNull().default(0),
		reviewsCount: integer('reviews_count').notNull().default(0),
		badge: text('badge'),
		specs: jsonb('specs').$type<Record<string, string>>().notNull().default({}),
		images: jsonb('images').$type<string[]>().notNull().default([]),
		isFeatured: boolean('is_featured').notNull().default(false),
		isActive: boolean('is_active').notNull().default(true),
		createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
	},
	(t) => [index('products_category_idx').on(t.categoryId)]
);

export const users = pgTable('users', {
	id: serial('id').primaryKey(),
	name: text('name').notNull(),
	email: text('email').notNull().unique(),
	passwordHash: text('password_hash').notNull(),
	role: userRole('role').notNull().default('customer'),
	createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
});

export const orders = pgTable('orders', {
	id: serial('id').primaryKey(),
	userId: integer('user_id').references(() => users.id, { onDelete: 'set null' }),
    trackingCode: text('tracking_code').notNull().unique(),
	status: orderStatus('status').notNull().default('pending'),
	total: integer('total').notNull(),
	shippingName: text('shipping_name').notNull(),
	phone: text('phone').notNull(),
	address: text('address').notNull(),
	createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
});

export const orderItems = pgTable('order_items', {
	id: serial('id').primaryKey(),
	orderId: integer('order_id')
		.notNull()
		.references(() => orders.id, { onDelete: 'cascade' }),
	productId: integer('product_id').references(() => products.id, { onDelete: 'set null' }),
	name: text('name').notNull(), // اسنپ‌شات نام محصول در لحظه خرید
	price: integer('price').notNull(),
	quantity: integer('quantity').notNull().default(1)
});

export const sessions = pgTable(
	'sessions',
	{
		id: text('id').primaryKey(), // هش SHA-256 توکن
		userId: integer('user_id')
			.notNull()
			.references(() => users.id, { onDelete: 'cascade' }),
		expiresAt: timestamp('expires_at', { withTimezone: true }).notNull()
	},
	(t) => [index('sessions_user_idx').on(t.userId)]
);
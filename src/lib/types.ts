export type CategoryWithCount = {
	id: number;
	slug: string;
	name: string;
	icon: string;
	productCount: number;
};

export type ProductListItem = {
	id: number;
	slug: string;
	name: string;
	brand: string;
	price: number;
	oldPrice: number | null;
	rating: number;
	reviewsCount: number;
	badge: string | null;
    stock: number;
	image: string | null;
	categorySlug: string;
	categoryIcon: string;
};
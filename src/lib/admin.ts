export const ADMIN_PAGE_SIZE = 15;
export const MAX_IMAGES = 6;

export type ProductFormValues = {
	name: string;
	slug: string;
	brand: string;
	categoryId: string;
	description: string;
	price: string;
	oldPrice: string;
	stock: string;
	badge: string;
	isFeatured: boolean;
	isActive: boolean;
	specs: [string, string][];
};

export const emptyProductValues: ProductFormValues = {
	name: '',
	slug: '',
	brand: '',
	categoryId: '',
	description: '',
	price: '',
	oldPrice: '',
	stock: '0',
	badge: '',
	isFeatured: false,
	isActive: true,
	specs: []
};
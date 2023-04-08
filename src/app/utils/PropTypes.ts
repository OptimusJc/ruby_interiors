export interface Product {
	id: number;
	productPrice: number;
	productTitle: string;
	productDescription: string;
	productFunction: string;
	productFunctionDescription: string;
    productImage: any;
}

export interface Blogs {
	title: string;
	date: string;
	excerpt: string;
	content?: string;
	id?: number;
	status?: string;
}
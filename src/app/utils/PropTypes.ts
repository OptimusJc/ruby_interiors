export interface Product {
	id: number;
	productPrice: number;
	productTitle: string;
	productDescription: string;
	productFunction: string;
	productFunctionDescription: string;
    productImage: any;
}

// export interface Title {
// 	rendered: string;
// }

export interface Blogs {
	title: any;
	// rendered: string;
	date: string;
	excerpt: any;
	content?: any;
	id?: number;
	status?: string;
}
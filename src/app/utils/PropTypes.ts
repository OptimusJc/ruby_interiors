export interface Product {
	id: number;
	price: number;
	title: string;
	productDescription: string;
	functionTitle: string;
	functionDescription: string;
    image: any;
}
export interface Blogs {
	title: any;
	// rendered: string;
	date: string;
	excerpt: any;
	content?: any;
	id?: number;
	status?: string;
}
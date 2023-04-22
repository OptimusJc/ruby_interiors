export interface Product {
	id: number;
	price: number;
	title: string;
	productDescription: string;
	functionTitle: string;
	functionDescription: string;
    image: any;
	optionalImages?: string[];
	swatches?: Swatches;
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

export interface OptionalImages {
	id: any;
	attributes: {
		name: string;
		url: string;
	}
}

export interface Swatches {
	data: any[];
}

export interface PortfolioType {
	id?: number;
	title: string;
	description: string;
	image?: any;
	name: string;
	url: string;
}

export interface Testimony {
	author_name: string;
	text: string;
	rating: number;
}
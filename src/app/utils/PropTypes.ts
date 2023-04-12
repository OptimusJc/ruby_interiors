export interface Product {
	id: number;
	price: number;
	title: string;
	productDescription: string;
	functionTitle: string;
	functionDescription: string;
    image: any;
	optionalImages?: string[];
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

export interface PortfolioType {
	id?: number;
	portfolioTitle: string;
	portfolioText: string;
	// portfolioImage: {
	// 	data: {
	// 		attributes: {
	// 			name?: string;
	// 			url?: string;
	// 		}
	// 	}
	// }

}
const fetchBlogs = async () => {
	const res = await fetch(
		"https://ruby-app-5zy29.ondigitalocean.app/api/product?populate=deep"
	);
	const data = await res.json();
	return data.data.attributes.products;
};
export default fetchBlogs;

const fetchBlogs = async () => {
  const res = await fetch("/api/strapi/product?populate=deep");
  const data = await res.json();

  return data.data.attributes.products;
};
export default fetchBlogs;

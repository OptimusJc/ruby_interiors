const fetchBlogs = async () => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/strapi/product?populate=deep`,
  );
  const data = await res.json();

  return data.data.attributes.products;
};
export default fetchBlogs;

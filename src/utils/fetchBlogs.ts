const fetchBlogs = async () => {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/strapi/product?populate=deep`,
    );
    const data = await res.json();

    if (!data?.data?.attributes?.products) {
      return [];
    }
    return data.data.attributes.products;
  } catch (error) {
    console.error("Failed to fetch blogs:", error);
    return [];
  }
};
export default fetchBlogs;

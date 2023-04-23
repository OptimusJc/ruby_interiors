const API_KEY = process.env.API_KEY;

const Requests = {
  fetchProducts: "/api/categories?populate=deep",
  fetchPortfolio: "/api/portfolio?populate=deep",
  fetchContacts: "/api/contact",
  fetchWindowFilms:
    "/api/categories?[filters][parents][subCategory][$eq]=window films&populate=deep",
};

export default Requests;

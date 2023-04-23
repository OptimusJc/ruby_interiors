const API_KEY = process.env.API_KEY;

const Requests = {
  fetchProducts: "/api/categories?populate=deep",
  fetchPortfolio: "/api/portfolio?populate=deep",
  fetchContacts: "/api/contact",
  fetchWindowFilms:
    "/api/categories?[filters][parents][subCategory][$eq]=window films&populate=deep",
  fetchCarpets:
    "/api/categories?[filters][parents][subCategory][$eq]=Carpets&populate=deep",
  fetchBlinds:
    "/api/categories?[filters][parents][subCategory][$eq]=window blinds&populate=deep",
};

export default Requests;

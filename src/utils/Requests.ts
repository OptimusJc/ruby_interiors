const API_KEY = process.env.API_KEY;

const Requests = {
  fetchProducts: "/api/categories?populate=deep",
  fetchPortfolio: "/api/portfolio?populate=deep",
  fetchBlogs: "api/product?populate=deep",
  fetchContacts: "/api/contact",
  fetchWindowFilms:
    "/api/categories?[filters][parents][subCategory][$eq]=window films&populate=deep",
  fetchCarpets:
    "/api/categories?[filters][parents][subCategory][$eq]=Carpets&populate=deep",
  fetchBlinds:
    "/api/categories?[filters][parents][subCategory][$eq]=window blinds&populate=deep",
  fetchWallpaper:
    "/api/categories?[filters][parents][subCategory][$eq]=wallpapers&populate=deep",
  fetchMurals:
    "/api/categories?[filters][parents][subCategory][$eq]=wallMurals&populate=deep",
  fetchContactPaper:
    "/api/categories?[filters][parents][subCategory][$eq]=contactPaper&populate=deep",
  fetchFlutedPanels:
    "/api/categories?[filters][parents][subCategory][$eq]=fluted panels&populate=deep",
};

export default Requests;

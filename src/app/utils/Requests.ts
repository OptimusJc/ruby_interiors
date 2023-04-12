const API_KEY = process.env.API_KEY;

const Requests = {
    fetchProducts: "/api/categories?populate=deep",
    fetchPortfolio: "/api/portfolio?populate=deep",
    fetchContacts: "/api/contact",
    
}

export default Requests;
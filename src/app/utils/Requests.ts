const API_KEY = process.env.API_KEY;

const Requests = {
    fetchProducts: "/api/categories?populate=deep",
    fetchContacts: "/api/contact",
    
}

export default Requests;
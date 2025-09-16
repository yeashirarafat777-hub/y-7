import axios from 'axios'

const API_BASE_URL = 'https://fakestoreapi.com'

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Products API calls
export const productsApi = {
  // Get all products
  getAllProducts: async () => {
    try {
      const response = await api.get('/products')
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch products')
    }
  },

  // Get single product
  getProduct: async (id) => {
    try {
      const response = await api.get(`/products/${id}`)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch product')
    }
  },

  // Get products by category
  getProductsByCategory: async (category) => {
    try {
      const response = await api.get(`/products/category/${category}`)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch products by category')
    }
  },

  // Get all categories
  getCategories: async () => {
    try {
      const response = await api.get('/products/categories')
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch categories')
    }
  },
}

export default api
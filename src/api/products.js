import api from './client'
import { products as fallbackProducts } from '../data/products'

// Once the Laravel backend exposes GET /api/products, swap the mock
// data below for the live call. Kept resilient so the storefront
// still renders if the backend isn't reachable yet.
export async function fetchProducts() {
  try {
    const { data } = await api.get('/products')
    return data
  } catch (err) {
    return fallbackProducts
  }
}

import productRepository from '../repositories/product.repository.js';
import ApiError from '../utils/ApiError.js';

/**
 * Product service - contains logic
 */
class ProductService {
  constructor(repository) {
    this.repository = repository;
  }

  /**
   * Get all products
   * @returns {Promise<Array>}
   */
  async getAllProducts() {
    return await this.repository.findAll();
  }

  /**
   * Get product by ID
   * @param {number} id
   * @returns {Promise<Object>}
   * @throws {ApiError}
   */
  async getProductById(id) {
    const product = await this.repository.findById(id);
    
    if (!product) {
      throw ApiError.notFound(`Product with ID ${id} not found`);
    }
    
    return product;
  }

  /**
   * Create new product
   * @param {Object} productData
   * @returns {Promise<Object>}
   */
  async createProduct(productData) {
    // Additionall Logic: Like check for duplicate names, calculate discounts, etc.
    return await this.repository.create(productData);
  }

  /**
   * Update product
   * @param {number} id 
   * @param {Object} productData 
   * @returns {Promise<Object>} 
   * @throws {ApiError}
   */
  async updateProduct(id, productData) {
    const existingProduct = await this.repository.findById(id);
    
    if (!existingProduct) {
      throw ApiError.notFound(`Product with ID ${id} not found`);
    }

    // Additionall Logic: Like validate price changes, check stock levels, etc.
    
    return await this.repository.update(id, productData);
  }

  /**
   * Delete product
   * @param {number} id 
   * @returns {Promise<Object>} 
   * @throws {ApiError}
   */
  async deleteProduct(id) {
    const product = await this.repository.findById(id);
    
    if (!product) {
      throw ApiError.notFound(`Product with ID ${id} not found`);
    }
    // Additionall Logic: Check if product is in orders, archive instead of delete, etc.
    
    await this.repository.delete(id);
    return product;
  }
}

export default new ProductService(productRepository);
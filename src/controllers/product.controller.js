import productService from '../services/product.service.js';
import ApiResponse from '../utils/ApiResponse.js';

/**
 * Product controller - handles HTTP requests and responses
 */
class ProductController {
  constructor(service) {
    this.service = service;
  }

  /**
   * Get all products
   * GET /products
   */
  async getAll(req, res) {
    const products = await this.service.getAllProducts();
    return ApiResponse.success(res, products, 'Products retrieved successfully');
  }

  /**
   * Get product by ID
   * GET /products?id=1
   */
  async getById(req, res) {
    const { id } = req.query;
    
    if (!id) {
      // If no ID, return all products
      return this.getAll(req, res);
    }
    
    const product = await this.service.getProductById(parseInt(id));
    return ApiResponse.success(res, product, 'Product retrieved successfully');
  }

  /**
   * Create new product
   * POST /products
   */
  async create(req, res) {
    const product = await this.service.createProduct(req.body);
    return ApiResponse.created(res, product, 'Product created successfully');
  }

  /**
   * Update product
   * PUT /products?id=1
   */
  async update(req, res) {
    const { id } = req.query;
    
    if (!id) {
      return ApiResponse.error(res, 'Product ID is required in query parameter', 400);
    }
    
    const product = await this.service.updateProduct(parseInt(id), req.body);
    return ApiResponse.success(res, product, 'Product updated successfully');
  }

  /**
   * Delete product
   * DELETE /products?id=1
   */
  async delete(req, res) {
    const { id } = req.query;
    
    if (!id) {
      return ApiResponse.error(res, 'Product ID is required in query parameter', 400);
    }
    
    const product = await this.service.deleteProduct(parseInt(id));
    return ApiResponse.success(res, product, 'Product deleted successfully');
  }
}

export default new ProductController(productService);
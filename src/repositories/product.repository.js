import sql from 'mssql';
import ApiError from '../utils/ApiError.js';

/**
 * Product repository - handling
 */
class ProductRepository {
  /**
   * Get all products from database
   * @returns {Promise<Array>} 
   */
  async findAll() {
    try {
      const result = await sql.query`
        SELECT PRODUCTID, PRODUCTNAME, PRICE, STOCK 
        FROM PRODUCTS 
        ORDER BY PRODUCTID DESC
      `;
      
      return result.recordset.map(this._mapToProduct);
    } catch (error) {
      console.error('Repository error in findAll:', error);
      throw ApiError.internal('Failed to fetch products from database');
    }
  }

  /**
   * Find product by ID
   * @param {number} id - Product ID
   * @returns {Promise<Object|null>}
   */
  async findById(id) {
    try {
      const result = await sql.query`
        SELECT PRODUCTID, PRODUCTNAME, PRICE, STOCK 
        FROM PRODUCTS 
        WHERE PRODUCTID = ${id}
      `;
      
      if (result.recordset.length === 0) {
        return null;
      }
      
      return this._mapToProduct(result.recordset[0]);
    } catch (error) {
      console.error('Repository error in findById:', error);
      throw ApiError.internal('Failed to fetch product from database');
    }
  }

  /**
   * Create new product
   * @param {Object} productData
   * @returns {Promise<Object>}
   */
  async create(productData) {
    try {
      const { productName, price, stock } = productData;
      
      const result = await sql.query`
        INSERT INTO PRODUCTS (PRODUCTNAME, PRICE, STOCK)
        VALUES (${productName}, ${price}, ${stock});
        SELECT SCOPE_IDENTITY() AS PRODUCTID;
      `;
      
      const newId = result.recordset[0].PRODUCTID;
      return await this.findById(newId);
    } catch (error) {
      console.error('Repository error in create:', error);
      throw ApiError.internal('Failed to create product in database');
    }
  }

  /**
   * Update product by ID
   * @param {number} id
   * @param {Object} productData
   * @returns {Promise<Object|null>}
   */
  async update(id, productData) {
    try {
      const fields = [];
      const request = new sql.Request();
      request.input('id', sql.Int, id);

      if (productData.productName !== undefined) {
        fields.push('PRODUCTNAME = @productName');
        request.input('productName', sql.NVarChar(100), productData.productName);
      }
      if (productData.price !== undefined) {
        fields.push('PRICE = @price');
        request.input('price', sql.Decimal(10, 2), productData.price);
      }
      if (productData.stock !== undefined) {
        fields.push('STOCK = @stock');
        request.input('stock', sql.Int, productData.stock);
      }

      if (fields.length === 0) {
        throw ApiError.badRequest('No fields to update');
      }

      const query = `UPDATE PRODUCTS SET ${fields.join(', ')} WHERE PRODUCTID = @id`;
      await request.query(query);
      
      return await this.findById(id);
    } catch (error) {
      if (error instanceof ApiError) throw error;
      console.error('Repository error in update:', error);
      throw ApiError.internal('Failed to update product in database');
    }
  }

  /**
   * Delete product by ID
   * @param {number} id - Product ID
   * @returns {Promise<Object|null>} Deleted product or null
   */
  async delete(id) {
    try {
      const product = await this.findById(id);
      
      if (!product) {
        return null;
      }
      
      await sql.query`DELETE FROM PRODUCTS WHERE PRODUCTID = ${id}`;
      
      return product;
    } catch (error) {
      console.error('Repository error in delete:', error);
      throw ApiError.internal('Failed to delete product from database');
    }
  }

  /**
   * Map database row to product object
   * @private
   */
  _mapToProduct(row) {
    return {
      productId: row.PRODUCTID,
      productName: row.PRODUCTNAME,
      price: parseFloat(row.PRICE),
      stock: row.STOCK
    };
  }
}

export default new ProductRepository();
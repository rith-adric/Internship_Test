import Joi from 'joi';

/**
 * Product validation schemas 
 */
const productValidator = {
  /**
   * Schema for creating a product
   */
  create: Joi.object({
    productName: Joi.string()
      .trim()
      .min(1)
      .max(100)
      .required()
      .messages({
        'string.empty': 'Product name is required and cannot be empty',
        'string.max': 'Product name must not exceed 100 characters',
        'any.required': 'Product name is required'
      }),
    
    price: Joi.number()
      .positive()
      .precision(2)
      .required()
      .messages({
        'number.base': 'Price must be a number',
        'number.positive': 'Price must be a positive number',
        'any.required': 'Price is required'
      }),
    
    stock: Joi.number()
      .integer()
      .min(0)
      .required()
      .messages({
        'number.base': 'Stock must be a number',
        'number.integer': 'Stock must be an integer',
        'number.min': 'Stock must be 0 or greater',
        'any.required': 'Stock is required'
      })
  }),

  /**
   * Schema for updating a product
   */
  update: Joi.object({
    productName: Joi.string().trim().min(1).max(100).optional(),
    price: Joi.number().positive().precision(2).optional(),
    stock: Joi.number().integer().min(0).optional()
  }).min(1).messages({
    'object.min': 'At least one field must be provided for update'
  })
};

export default productValidator;
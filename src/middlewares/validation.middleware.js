import ApiError from '../utils/ApiError.js';

/**
 * Validation middleware
 * @param {Object} schema - Joi validation schema
 * @returns {Function} Express middleware
 */
const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });
    
    if (error) {
      const errors = error.details.map(detail => detail.message).join('; ');
      throw ApiError.badRequest(`Validation failed: ${errors}`);
    }
    
    next();
  };
};

export default validate;
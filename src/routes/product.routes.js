import express from 'express';
import productController from '../controllers/product.controller.js';
import validate from '../middlewares/validation.middleware.js';
import productValidator from '../validators/product.validator.js';

const router = express.Router();

/**
 * Async handler wrapper to catch errors
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// Product routes (as per PDF requirements with query parameters)
router.get('/products', asyncHandler((req, res) => 
  productController.getById(req, res)
));

router.post('/products', 
  validate(productValidator.create),
  asyncHandler((req, res) => productController.create(req, res))
);

router.put('/products',
  validate(productValidator.update),
  asyncHandler((req, res) => productController.update(req, res))
);

router.delete('/products',
  asyncHandler((req, res) => productController.delete(req, res))
);

export default router;
import ApiResponse from '../utils/ApiResponse.js';

/**
 * Global error handling middleware
 */
const errorMiddleware = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';

  // Handle SQL Server specific errors
  if (err.number) {
    switch (err.number) {
      case 2627: // Unique constraint violation
        statusCode = 409;
        message = 'Duplicate entry: Product already exists';
        break;
      case 547: // Foreign key violation
        statusCode = 400;
        message = 'Foreign key constraint violation';
        break;
      case 8152: // String truncation
        statusCode = 400;
        message = 'Data too long for field';
        break;
      default:
        message = 'Database error occurred';
    }
  }

  // Handle connection errors
  if (err.code === 'ECONNREFUSED') {
    statusCode = 503;
    message = 'Database connection failed';
  }

  // Log error in development
  if (process.env.NODE_ENV !== 'production') {
    console.error('Error:', {
      message: err.message,
      statusCode,
      stack: err.stack
    });
  }

  return ApiResponse.error(res, message, statusCode);
};

export default errorMiddleware;
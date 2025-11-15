class ApiError extends Error {
  constructor(statusCode, message, isOperational = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    Error.captureStackTrace(this, this.constructor);
  }

  /**
   * Create a bad request error (400)
   */
  static badRequest(message) {
    return new ApiError(400, message);
  }

  /**
   * Create a not found error (404)
   */
  static notFound(message = 'Resource not found') {
    return new ApiError(404, message);
  }

  /**
   * Create an internal server error (500)
   */
  static internal(message = 'Internal server error') {
    return new ApiError(500, message);
  }

  /**
   * Create a conflict error (409)
   */
  static conflict(message) {
    return new ApiError(409, message);
  }
}

export default ApiError;
class ApiResponse {
  /**
   * Send success response
   */
  static success(res, data, message = 'Success', statusCode = 200) {
    return res.status(statusCode).json({
      success: true,
      message,
      data
    });
  }

  /**
   * Send created response (201)
   */
  static created(res, data, message = 'Created successfully') {
    return this.success(res, data, message, 201);
  }

  /**
   * Send error response
   */
  static error(res, message = 'Error occurred', statusCode = 500) {
    return res.status(statusCode).json({
      success: false,
      message
    });
  }
}

export default ApiResponse;
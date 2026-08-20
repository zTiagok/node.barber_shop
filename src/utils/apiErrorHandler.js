class ApiErrorHandler {
  static onRequestError(res, errorMessage, statusCode) {
    return res.status(statusCode || 500).json({ errorMessage });
  }
}

module.exports = ApiErrorHandler;

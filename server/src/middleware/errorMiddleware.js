
const errorMiddleware = (error, req, res, next) => {
  console.error(error);

  if (error.name === "ValidationError") {
    return res.status(400).json({
      message: error.message,
    });
  }

  if (error.name === "CastError") {
    return res.status(400).json({
      message: "Invalid task ID",
    });
  }

  res.status(error.statusCode || 500).json({
    message: error.message || "Internal Server Error",
  });
};

module.exports = errorMiddleware;

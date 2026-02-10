const errorHandler = (err, req, res, next) => {
  console.log(err);
  res.status(500).json({
    is_success: false,
    error: "server error"
  });
};

module.exports = errorHandler;

function errorHandler(err, req, res, next) {
  console.error(err.stack);

  let error = { ...err };
  error.message = err.message;


  let statusCode = error.statusCode || 500;

  let message = error.message || 'Internal Server Error';

  if (err.name === 'CastError') {
    message = `Resource not found with id of ${err.value}`;
    statusCode = 404;
  }

  if (err.code === 11000) {
    message = 'Duplicate field value entered';
    statusCode = 400;
  } 

    if (err.name === 'ValidationError') {

    message = Object.values(err.errors).map((val) => val.message).join(', ');
    statusCode = 400;
  }

    res.status(statusCode).json({  
        status: 'error',
        message : message,
    });
}

module.exports = errorHandler;

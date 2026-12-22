// Central error handler. Express recognises it by its four parameters.
function errorHandler(err, req, res, _next) {
  let status = err.status || err.statusCode || 500;
  let message = err.message;

  // Bad ids and invalid field values are client mistakes, not server errors.
  if (err.name === 'CastError') {
    status = 400;
    message = 'Invalid id or value';
  } else if (err.name === 'ValidationError') {
    status = 400;
  }

  if (status >= 500) {
    console.error(err);
    message = 'Internal server error';
  }

  res.status(status).json({ message });
}

module.exports = errorHandler;

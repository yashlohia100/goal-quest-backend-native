import { STATUS_CODE } from '../../constants/httpStatusCodes.js';
import { STATUS } from '../../constants/statusText.js';

export const globalErrorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || STATUS_CODE.INTERNAL_SERVER_ERROR;
  err.statusText = err.statusText || STATUS.ERROR;

  console.error('Error:', err.message);

  res.status(err.statusCode).json({
    status: err.statusText,
    message: err.message,
    error: err,
    // stack: err.stack,
  });
};

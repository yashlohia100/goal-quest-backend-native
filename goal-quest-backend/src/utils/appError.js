import { STATUS_CODE } from '../constants/httpStatusCodes.js';
import { STATUS } from '../constants/statusText.js';

export class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.statusText =
      statusCode < STATUS_CODE.INTERNAL_SERVER_ERROR
        ? STATUS.FAIL
        : STATUS.ERROR;
    this.isOperational = true;
  }
}

import { STATUS_CODE } from '../../constants/httpStatusCodes.js';
import { STATUS } from '../../constants/statusText.js';
import { catchAsync } from '../../utils/catchAsync.js';
import { User } from './userModel.js';

export const getAllUsers = catchAsync(async (req, res, next) => {
  const users = await User.find();

  res.status(STATUS_CODE.OK).json({
    status: STATUS.SUCCESS,
    numResults: users.length,
    users,
  });
});

export const createUser = catchAsync(async (req, res, next) => {
  const user = await User.create(req.body);

  res.status(STATUS_CODE.CREATED).json({
    status: STATUS.SUCCESS,
    user,
  });
});

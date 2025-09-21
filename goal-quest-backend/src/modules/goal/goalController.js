import { STATUS_CODE } from '../../constants/httpStatusCodes.js';
import { STATUS } from '../../constants/statusText.js';
import { AppError } from '../../utils/appError.js';
import { catchAsync } from '../../utils/catchAsync.js';
import { Goal } from './goalModel.js';

export const setAuthUserFilter = (req, res, next) => {
  const authUserId = req.user.id;
  req.query.user = authUserId;
  next();
};

export const getAllGoals = catchAsync(async (req, res, next) => {
  const { days } = req.query;

  if (days) {
    const fromDate = new Date();
    fromDate.setDate(fromDate.getDate() - days);
    req.query.createdAt = { $gte: fromDate };
    req.query.days = undefined;
  }

  const goals = await Goal.find(req.query);

  res.status(STATUS_CODE.OK).json({
    status: STATUS.SUCCESS,
    numResults: goals.length,
    goals,
  });
});

export const setAuthUserId = (req, res, next) => {
  const authUserId = req.user.id;
  req.body.user = authUserId;
  next();
};

export const createGoal = catchAsync(async (req, res, next) => {
  const goal = await Goal.create(req.body);

  res.status(STATUS_CODE.CREATED).json({
    status: STATUS.SUCCESS,
    goal,
  });
});

export const getGoal = catchAsync(async (req, res, next) => {
  const { goalId } = req.params;

  const goal = await Goal.findById(goalId);

  if (!goal) {
    return next(
      new AppError('No goal found with that id.', STATUS_CODE.NOT_FOUND)
    );
  }

  res.status(STATUS_CODE.OK).json({
    status: STATUS.SUCCESS,
    goal,
  });
});

export const updateGoal = catchAsync(async (req, res, next) => {
  const { goalId } = req.params;

  const goal = await Goal.findByIdAndUpdate(goalId, req.body, {
    new: true,
    runValidators: true,
  });

  if (!goal) {
    return next(
      new AppError('No goal found with that id.', STATUS_CODE.NOT_FOUND)
    );
  }

  res.status(STATUS_CODE.OK).json({
    status: STATUS.SUCCESS,
    goal,
  });
});

export const deleteGoal = catchAsync(async (req, res, next) => {
  const { goalId } = req.params;

  const goal = await Goal.findByIdAndDelete(goalId);

  if (!goal) {
    return next(
      new AppError('No goal found with that id.', STATUS_CODE.NOT_FOUND)
    );
  }

  res.status(STATUS_CODE.OK).json({
    status: STATUS.SUCCESS,
    goal,
  });
});

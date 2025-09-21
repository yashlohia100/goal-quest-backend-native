import { STATUS_CODE } from '../../constants/httpStatusCodes.js';
import { STATUS } from '../../constants/statusText.js';
import { AppError } from '../../utils/appError.js';
import { catchAsync } from '../../utils/catchAsync.js';
import { User } from '../user/userModel.js';
import { sendJwtCookie } from './cookieHelpers.js';
import { signJwtToken, verifyJwtToken } from './jwtHelpers.js';

export const signup = catchAsync(async (req, res, next) => {
  const { passwordConfirm, ...userData } = req.body;

  if (userData.password !== passwordConfirm) {
    return next(
      new AppError('Passwords do not match.', STATUS_CODE.BAD_REQUEST)
    );
  }

  const user = await User.create(userData);

  const token = await signJwtToken(user.id);

  sendJwtCookie(res, token);

  user.password = undefined;
  res.status(STATUS_CODE.CREATED).json({
    status: STATUS.SUCCESS,
    user,
  });
});

export const login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;

  // 1. Check if email and password exists
  if (!email || !password) {
    return next(
      new AppError('Email and password are required.', STATUS_CODE.BAD_REQUEST)
    );
  }

  // 2. Check if user exists and password is valid
  const user = await User.findOne({ email: email }).select('+password');
  const isPasswordCorrect = await user?.verifyPassword(password);

  if (!user || !isPasswordCorrect) {
    return next(
      new AppError('Invalid email or password.', STATUS_CODE.UNAUTHORIZED)
    );
  }

  // 3. Generate token
  const token = await signJwtToken(user.id);

  // 4. Send token via cookie
  sendJwtCookie(res, token);

  // 5. Send response
  user.password = undefined;
  res.status(STATUS_CODE.OK).json({
    status: STATUS.SUCCESS,
    token,
    user,
  });
});

export const protect = catchAsync(async (req, res, next) => {
  // 1. Extract jwt token
  let token = null;
  if (req.headers.authorization?.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  } else if (req.cookies.jwt) {
    // token = req.cookies.jwt;
  }

  if (!token) {
    return next(
      new AppError('You are not logged in.', STATUS_CODE.UNAUTHORIZED)
    );
  }

  // 2. Verify token
  const decoded = await verifyJwtToken(token);

  // 3. Get user and check if it still exists
  const currentUser = await User.findById(decoded.id);
  if (!currentUser) {
    return next(
      new AppError(
        'The user belonging to this token no longer exists.',
        STATUS_CODE.UNAUTHORIZED
      )
    );
  }

  // 4. Grant access to protected route
  console.log('Current user:', currentUser.name);
  req.user = currentUser;
  next();
});

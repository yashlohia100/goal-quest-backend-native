import cookieParser from 'cookie-parser';
import express from 'express';
import morgan from 'morgan';
import { STATUS_CODE } from './constants/httpStatusCodes.js';
import { authRouter } from './modules/auth/authRoutes.js';
import { globalErrorHandler } from './modules/error/errorController.js';
import { goalRouter } from './modules/goal/goalRoutes.js';
import { userRouter } from './modules/user/userRoutes.js';
import { AppError } from './utils/appError.js';

const app = express();

app.use(morgan('dev'));

app.use(express.json());

app.use(cookieParser());

app.get('/', (req, res) => {
  res.status(200).send('Hello from the server!');
});

// app.use((req, res, next) => {
//   setTimeout(next, 1000);
// });

app.use('/api/goals', goalRouter);
app.use('/api/users', userRouter);
app.use('/api/auth', authRouter);

app.all('*', (req, res, next) => {
  next(
    new AppError(
      `Route ${req.originalUrl} does not exist.`,
      STATUS_CODE.NOT_FOUND
    )
  );
});

app.use(globalErrorHandler);

export default app;

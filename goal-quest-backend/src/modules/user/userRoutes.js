import { Router } from 'express';
import { createUser, getAllUsers } from './userController.js';

export const userRouter = Router();

userRouter.route('/').get(getAllUsers).post(createUser);

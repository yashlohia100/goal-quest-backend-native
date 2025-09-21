import { Router } from 'express';
import { protect } from '../auth/authController.js';
import {
  createGoal,
  deleteGoal,
  getAllGoals,
  getGoal,
  setAuthUserFilter,
  setAuthUserId,
  updateGoal,
} from './goalController.js';

export const goalRouter = Router();

goalRouter.use(protect);

goalRouter
  .route('/user')
  // Get goals for a particular user (authenticated user)
  .get(setAuthUserFilter, getAllGoals)
  // Create goal for a particular user (authenticated user)
  .post(setAuthUserId, createGoal);

goalRouter.route('/').get(getAllGoals).post(createGoal);

goalRouter.route('/:goalId').get(getGoal).patch(updateGoal).delete(deleteGoal);

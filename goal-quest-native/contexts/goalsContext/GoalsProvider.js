import { useState } from 'react';
import { GoalsContext } from './GoalsContext';

function GoalsProvider({ children }) {
  const [goals, setGoals] = useState([]);

  function addGoal(newGoal) {
    setGoals((curGoals) => [...curGoals, newGoal]);
  }

  function deleteGoal(goalId) {
    setGoals((curGoals) => curGoals.filter((goal) => goal.id !== goalId));
  }

  function updateGoal(goalId, updatedGoal) {
    setGoals((curGoals) =>
      curGoals.map((goal) => (goal.id === goalId ? updatedGoal : goal))
    );
  }

  const value = { goals, setGoals, addGoal, deleteGoal, updateGoal };

  return (
    <GoalsContext.Provider value={value}>{children}</GoalsContext.Provider>
  );
}

export default GoalsProvider;

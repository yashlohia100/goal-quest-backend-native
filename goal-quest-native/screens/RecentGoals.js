import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import GoalsList from '../components/GoalsList';
import ErrorOverlay from '../components/ui/ErrorOverlay';
import LoadingOverlay from '../components/ui/LoadingOverlay';
import { useAuth } from '../contexts/authContext/useAuth';
import { useGoals } from '../contexts/goalsContext/useGoals';
import { getGoalsApi } from '../services/goalsApi';

function RecentGoals() {
  const { token } = useAuth();

  const { goals, setGoals } = useGoals();

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useFocusEffect(
    useCallback(() => {
      async function fetchGoals() {
        setIsLoading(true);
        try {
          const goals = await getGoalsApi(token, 7);
          setGoals(goals);
        } catch (error) {
          setError('Error fetching goals.');
          // Alert.alert('Error fetching goals.', error.message);
        } finally {
          setIsLoading(false);
        }
      }

      fetchGoals();
    }, [setGoals, token])
  );

  if (isLoading) {
    return <LoadingOverlay />;
  }

  if (error) {
    return <ErrorOverlay message={error} />;
  }

  return <GoalsList goals={goals} />;
}

export default RecentGoals;

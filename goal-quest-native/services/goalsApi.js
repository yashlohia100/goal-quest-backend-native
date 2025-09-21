import axios from 'axios';

const API_URL = 'http://192.168.1.105:8000/api/goals';

export async function getGoalsApi(token, numDays) {
  const response = await axios.get(`${API_URL}/user`, {
    headers: { Authorization: `Bearer ${token}` },
    params: { days: numDays },
  });

  const { goals } = response.data;
  return goals;
}

export async function createGoalApi(payload, token) {
  const response = await axios.post(`${API_URL}/user`, payload, {
    headers: { Authorization: `Bearer ${token}` },
  });

  const { goal } = response.data;
  return goal;
}

export async function updateGoalApi(goalId, payload, token) {
  const response = await axios.patch(`${API_URL}/${goalId}`, payload, {
    headers: { Authorization: `Bearer ${token}` },
  });

  const { goal } = response.data;
  return goal;
}

export async function deleteGoalApi(goalId, token) {
  const response = await axios.delete(`${API_URL}/${goalId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  const { goal } = response.data;
  return goal;
}

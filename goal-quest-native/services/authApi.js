import axios from 'axios';

const API_URL = 'http://192.168.1.105:8000/api/auth';

export async function loginApi({ email, password }) {
  const response = await axios.post(`${API_URL}/login`, { email, password });

  const { token, user } = response.data;
  return { token, user };
}

export async function signupApi({ name, email, password, passwordConfirm }) {
  const response = await axios.post(`${API_URL}/signup`, {
    name,
    email,
    password,
    passwordConfirm,
  });

  const { token, user } = response.data;
  return { token, user };
}

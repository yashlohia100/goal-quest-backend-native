import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';

function AuthProvider({ children }) {
  const [authUser, setAuthUser] = useState(null);
  const [token, setToken] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // Synchronize authUser and token state with async storage
  useEffect(function () {
    async function loadUserFromAsyncStorage() {
      await AsyncStorage.clear();
      const storedUser = await AsyncStorage.getItem('authUser');
      const storedToken = await AsyncStorage.getItem('token');

      if (storedUser && storedToken) {
        setAuthUser(JSON.parse(storedUser));
        setToken(storedToken);
      }

      setIsLoading(false);
    }

    loadUserFromAsyncStorage();
  }, []);

  function authenticateUser(user, token) {
    setAuthUser(user);
    setToken(token);
    AsyncStorage.setItem('authUser', JSON.stringify(user));
    AsyncStorage.setItem('token', token);
  }

  const value = {
    isLoading,
    authUser,
    token,
    authenticateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthProvider;

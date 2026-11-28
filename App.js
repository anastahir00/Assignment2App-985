import React, { useState } from 'react';
import { Alert, SafeAreaView } from 'react-native';
import SignUpScreen from './screens/SignUpScreen';
import LoginScreen from './screens/LoginScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('signup');
  const [users, setUsers] = useState([]);

  const handleRegister = (userData) => {
    setUsers((prev) => [...prev, userData]);
    Alert.alert('Success', 'Account created! Please log in.');
    setCurrentScreen('login');
  };

  const handleLogin = ({ email, password }) => {
    const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (found) {
      Alert.alert('User login successfully');
    } else {
      Alert.alert('User not found');
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      {currentScreen === 'signup' ? (
        <SignUpScreen onGoToLogin={() => setCurrentScreen('login')} onRegister={handleRegister} />
      ) : (
        <LoginScreen onGoToSignUp={() => setCurrentScreen('signup')} onLogin={handleLogin} />
      )}
    </SafeAreaView>
  );
}
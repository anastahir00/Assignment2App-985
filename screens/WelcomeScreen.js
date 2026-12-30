import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import CustomButton from '../components/CustomButton';

export default function WelcomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Say hello to your new app</Text>

        <CustomButton
          title="Log In"
          onPress={() => navigation.navigate('SignIn')}
          variant="primary"
        />

        <CustomButton
          title="Sign Up"
          onPress={() => navigation.navigate('SignUp')}
          variant="secondary"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#EF4444',
    textAlign: 'center',
    marginBottom: 40,
  },
});
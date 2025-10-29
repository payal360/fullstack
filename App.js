import React from 'react';
import { SafeAreaView, StyleSheet, View, Text } from 'react-native';
import HealthForm from './components/HealthForm';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Health Check</Text>
        <Text style={styles.subtitle}>Enter BP and temperature to get a quick assessment</Text>
      </View>
      <HealthForm />
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },
  header: {
    marginBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  subtitle: {
    color: '#444',
    marginTop: 4,
  },
});

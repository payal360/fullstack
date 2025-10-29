import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';

const parseNumber = (v) => {
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : null;
};

export default function HealthForm() {
  const [systolic, setSystolic] = useState('');
  const [diastolic, setDiastolic] = useState('');
  const [temperature, setTemperature] = useState('');
  const [message, setMessage] = useState(null);

  const evaluate = () => {
    const sys = parseNumber(systolic);
    const dia = parseNumber(diastolic);
    const temp = parseNumber(temperature);

    if (sys == null || dia == null || temp == null) {
      setMessage({ type: 'error', text: 'Please enter valid numbers for all fields.' });
      return;
    }

    const warnings = [];

    // Fever logic: commonly fever >= 38 C
    if (temp >= 38) warnings.push('Fever detected (>= 38°C).');
    else if (temp >= 37.5) warnings.push('Low-grade fever (37.5°C - 37.9°C).');

    // BP logic (very simple thresholds)
    if (sys >= 180 || dia >= 120) warnings.push('Hypertensive crisis — seek emergency care.');
    else if (sys >= 140 || dia >= 90) warnings.push('High blood pressure (Hypertension).');
    else if (sys < 90 || dia < 60) warnings.push('Low blood pressure (Hypotension).');

    // Combine
    if (warnings.length === 0) {
      setMessage({ type: 'ok', text: 'Vitals are within typical ranges. If you feel unwell, consult a clinician.' });
    } else {
      setMessage({ type: 'warn', text: warnings.join(' ') });
    }
  };

  const onClear = () => {
    setSystolic('');
    setDiastolic('');
    setTemperature('');
    setMessage(null);
  };

  return (
    <View style={styles.card}>
      <Text style={styles.label}>Systolic (mm Hg)</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={systolic}
        onChangeText={setSystolic}
        placeholder="e.g. 120"
      />

      <Text style={styles.label}>Diastolic (mm Hg)</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={diastolic}
        onChangeText={setDiastolic}
        placeholder="e.g. 80"
      />

      <Text style={styles.label}>Temperature (°C)</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={temperature}
        onChangeText={setTemperature}
        placeholder="e.g. 36.6"
      />

      <View style={styles.buttons}>
        <Button title="Evaluate" onPress={evaluate} />
        <View style={{ width: 12 }} />
        <Button title="Clear" onPress={onClear} color="#888" />
      </View>

      {message && (
        <View style={[styles.message, message.type === 'warn' ? styles.warn : message.type === 'error' ? styles.error : styles.ok]}>
          <Text style={styles.messageText}>{message.text}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fafafa',
    padding: 12,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  label: {
    marginTop: 8,
    marginBottom: 4,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 8,
    borderRadius: 6,
  },
  buttons: {
    flexDirection: 'row',
    marginTop: 12,
  },
  message: {
    marginTop: 12,
    padding: 10,
    borderRadius: 6,
  },
  messageText: {
    color: '#111',
  },
  warn: {
    backgroundColor: '#fff3cd',
    borderColor: '#ffeeba',
  },
  error: {
    backgroundColor: '#f8d7da',
    borderColor: '#f5c6cb',
  },
  ok: {
    backgroundColor: '#d4edda',
    borderColor: '#c3e6cb',
  },
});

import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useAttendance } from '@/hooks/use-attendance';

export default function AttendanceScreen() {
  const { currentDateTime, isRegistered, status, message, markAttendance } = useAttendance();

  const formatDateTime = (date: Date): string => {
    return date.toLocaleString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  const getMessageColor = (): string => {
    if (status === 'success') return '#4CAF50'; // Verde
    if (status === 'error') return '#F44336'; // Rojo
    return '#000000'; // Negro por defecto
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Clase: Desarrollo Móvil-ESFOT
      </ThemedText>

      <ThemedView style={styles.dateTimeContainer}>
        <ThemedText type="subtitle">Fecha y Hora Actual:</ThemedText>
        <ThemedText style={styles.dateTimeText}>
          {formatDateTime(currentDateTime)}
        </ThemedText>
      </ThemedView>

      <TouchableOpacity
        style={[styles.button, isRegistered && styles.buttonDisabled]}
        onPress={markAttendance}
        disabled={isRegistered}
        accessibilityRole="button"
        accessibilityLabel="Marcar Asistencia"
        accessibilityHint="Presiona para registrar tu asistencia a la clase"
      >
        <ThemedText style={styles.buttonText}>
          {isRegistered ? 'Asistencia Registrada' : 'Marcar Asistencia'}
        </ThemedText>
      </TouchableOpacity>

      {status !== 'idle' && (
        <ThemedView style={styles.feedbackContainer}>
          <ThemedText style={[styles.feedbackText, { color: getMessageColor() }]}>
            {message}
          </ThemedText>
        </ThemedView>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    textAlign: 'center',
    marginBottom: 30,
  },
  dateTimeContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  dateTimeText: {
    fontSize: 18,
    marginTop: 10,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    minWidth: 200,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonDisabled: {
    backgroundColor: '#CCCCCC',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  feedbackContainer: {
    alignItems: 'center',
  },
  feedbackText: {
    fontSize: 16,
    textAlign: 'center',
  },
});
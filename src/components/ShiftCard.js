import { format, isPast } from 'date-fns';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export const ShiftCard = ({ shift, onAction, actionLabel, actionColor, disabled }) => {
  const startTimeStr = format(new Date(shift.startTime), 'HH:mm');
  const endTimeStr = format(new Date(shift.endTime), 'HH:mm');
  const isStarted = isPast(new Date(shift.startTime));

  return (
    <View style={styles.card}>
      <View style={styles.info}>
        <Text style={styles.time}>{startTimeStr} - {endTimeStr}</Text>
        <Text style={styles.area}>{shift.area}</Text>
        {isStarted && !shift.booked && <Text style={styles.status}>Ended</Text>}
      </View>
      
      <TouchableOpacity 
        style={[
          styles.button, 
          { borderColor: disabled ? '#ccc' : actionColor },
          disabled && styles.disabledButton
        ]} 
        onPress={() => onAction(shift.id)}
        disabled={disabled}
      >
        <Text style={[styles.btnText, { color: disabled ? '#aaa' : actionColor }]}>
          {actionLabel}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    marginVertical: 5,
    marginHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#eee',
    elevation: 1
  },
  info: { flex: 1 },
  time: { fontSize: 16, fontWeight: '600', color: '#333' },
  area: { fontSize: 14, color: '#666', marginTop: 4 },
  status: { fontSize: 12, color: '#e74c3c', marginTop: 2, fontStyle: 'italic' },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    minWidth: 80, // Ensure consistent width
    alignItems: 'center'
  },
  disabledButton: {
    backgroundColor: '#f9f9f9',
  },
  btnText: { fontWeight: 'bold' }
});
import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useMemo } from 'react';
import { RefreshControl, SectionList, StyleSheet, Text, View } from 'react-native';
import { ShiftCard } from '../components/ShiftCard';
import { useShifts } from '../context/ShiftContext';
import { groupShiftsByDate } from '../utils/grouping';

export const MyShifts = () => {
  const { shifts, cancelShift, loading, fetchShifts } = useShifts();

  useFocusEffect(
    useCallback(() => {
      fetchShifts(); 
    }, [])
  );

  const bookedShifts = useMemo(() => shifts.filter(s => s.booked), [shifts]);
  const groupedShifts = useMemo(() => groupShiftsByDate(bookedShifts), [bookedShifts]);

  return (
    <View style={styles.container}>
      <SectionList
        sections={groupedShifts}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={fetchShifts} />}
        renderSectionHeader={({ section: { title } }) => (
          <Text style={styles.header}>{title}</Text>
        )}
        renderItem={({ item }) => (
          <ShiftCard 
            shift={item} 
            onAction={cancelShift} 
            actionLabel="Cancel" 
            actionColor="#e74c3c"
          />
        )}
        ListEmptyComponent={
          !loading && <Text style={styles.empty}>You have no booked shifts.</Text>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { fontSize: 16, fontWeight: 'bold', backgroundColor: '#f5f5f5', padding: 10, color: '#444' },
  empty: { textAlign: 'center', marginTop: 50, fontSize: 16, color: '#888' }
});
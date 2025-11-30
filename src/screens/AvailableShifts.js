import { useFocusEffect } from '@react-navigation/native';
import { isPast } from 'date-fns';
import React, { useCallback, useMemo, useState } from 'react';
import { RefreshControl, SectionList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ShiftCard } from '../components/ShiftCard';
import { useShifts } from '../context/ShiftContext';
import { groupShiftsByDate } from '../utils/grouping';

const AREAS = ['Helsinki', 'Tampere', 'Turku'];

export const AvailableShifts = () => {
  const { shifts, bookShift, loading, fetchShifts, actionLoading } = useShifts();
  const [selectedArea, setSelectedArea] = useState('Helsinki');

  useFocusEffect(
    useCallback(() => {
      fetchShifts();
    }, [fetchShifts])
  );

  const filteredShifts = useMemo(() => {
    return shifts.filter(s => s.area === selectedArea && !s.booked);
  }, [shifts, selectedArea]);

  const groupedShifts = useMemo(() => groupShiftsByDate(filteredShifts), [filteredShifts]);

  const handleBook = async (id) => {
    console.log('[AvailableShifts] handleBook start for id=', id);
    try {
      await bookShift(id);
      console.log('[AvailableShifts] bookShift resolved for id=', id);
    } catch (err) {
      console.error('[AvailableShifts] bookShift threw:', err);
    }
  };

  const checkOverlap = (currentShift) => {
    const myBooked = shifts.filter(s => s.booked);
    return myBooked.some(s =>
      Math.max(currentShift.startTime, s.startTime) < Math.min(currentShift.endTime, s.endTime)
    );
  };

  const getLabel = (actionLoading, isOverlapping, isEnded) => {
    if (isEnded) return "Unavailable";
    if (actionLoading) return "...";
    if (isOverlapping) return "Overlapping";
    return "Book";
  };

  return (
    <View style={styles.container}>
      <View style={styles.tabs}>
        {AREAS.map(area => (
          <TouchableOpacity
            key={area}
            style={[styles.tab, selectedArea === area && styles.activeTab]}
            onPress={() => setSelectedArea(area)}
          >
            <Text style={[styles.tabText, selectedArea === area && styles.activeTabText]}>{area}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <SectionList
        sections={groupedShifts}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={fetchShifts} />}
        renderSectionHeader={({ section: { title } }) => (
          <Text style={styles.header}>{title}</Text>
        )}
        renderItem={({ item }) => {
          const isOverlapping = checkOverlap(item);
          const isEnded = isPast(new Date(item.startTime));

          const isDisabled = isOverlapping || isEnded;
          const label = getLabel(actionLoading, isOverlapping, isEnded);

          return (
            <ShiftCard
              shift={item}
              onAction={handleBook}
              actionLabel={label}
              actionColor="#007AFF"
              disabled={isDisabled}
            />
          );
        }}
        ListEmptyComponent={
          !loading && <Text style={styles.empty}>No shifts available in {selectedArea}</Text>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  tabs: { flexDirection: 'row', backgroundColor: '#fff', padding: 10, justifyContent: 'space-around' },
  tab: { paddingVertical: 8, paddingHorizontal: 15, borderRadius: 20 },
  activeTab: { backgroundColor: '#eef4ff' },
  tabText: { color: '#666', fontWeight: '600' },
  activeTabText: { color: '#007AFF' },
  header: { fontSize: 16, fontWeight: 'bold', backgroundColor: '#f5f5f5', padding: 10, color: '#444' },
  empty: { textAlign: 'center', marginTop: 20, color: '#999' }
});
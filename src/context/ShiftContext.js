import React, { createContext, useCallback, useContext, useState } from 'react';
import { Alert } from 'react-native';
import { ShiftsApi } from '../api/shiftsApi';

const ShiftContext = createContext();

export const ShiftProvider = ({ children }) => {
  const [shifts, setShifts] = useState([]);
  const [loading, setLoading] = useState(false); // For initial fetch
  const [actionLoading, setActionLoading] = useState(false); // For button clicks
  const [currentActionId, setCurrentActionId] = useState(null); // Which shift is being acted on

  const fetchShifts = useCallback(async (isSilent = false) => {
    if (!isSilent) setLoading(true);
    try {
      const data = await ShiftsApi.getAllShifts();
      if (Array.isArray(data)) {
        setShifts(data);
      } else {
        console.warn('[ShiftContext] fetchShifts: unexpected response, keeping previous shifts', data);
      }
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      if (!isSilent) setLoading(false);
    }
  }, []);

   const bookShift = async (id) => { 
    if (actionLoading) return;
    setActionLoading(true);
    try {
      await ShiftsApi.bookShift(id); 
      await fetchShifts(true); 
      Alert.alert("Success", "Shift booked successfully");
    } catch (error) {
      Alert.alert("Booking Failed", error.message);
    } finally {
      setActionLoading(false);
    }
  };

  const cancelShift = async (id) => {
    if (actionLoading) return;
    setActionLoading(true);
    try {
      await ShiftsApi.cancelShift(id); 
      await fetchShifts(true);
      Alert.alert("Success", "Shift cancelled");
    } catch (error) {
      Alert.alert("Cancellation Failed", error.message);
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <ShiftContext.Provider value={{ 
      shifts, 
      loading, 
      actionLoading, 
      currentActionId,
      bookShift, 
      cancelShift, 
      fetchShifts 
    }}>
      {children}
    </ShiftContext.Provider>
  );
};

export const useShifts = () => useContext(ShiftContext);
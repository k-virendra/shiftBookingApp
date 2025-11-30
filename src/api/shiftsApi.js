import axios from 'axios';
import { API_BASE_URL } from './config';

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 20000, 
});

const handleError = (error) => {
  if (error.response && error.response.data) {
    const serverMessage = error.response.data.message;
    throw new Error(serverMessage || 'An error occurred with the request');
  } else if (error.request) {
    throw new Error('Network error. Check your server connection.');
  } else {
    throw new Error(error.message);
  }
};

export const ShiftsApi = {
  getAllShifts: async () => {
    try {
      const response = await client.get('/shifts');
      return response.data;
    } catch (error) {
      console.error("GET Error:", error);
      handleError(error);
    }
  },

  bookShift: async (id) => {
    console.log(`Booking Shift ID: ${id}`);
    try {
      const response = await client.post(`/shifts/${id}/book`, {});
      return response.data;
    } catch (error) {
      console.error("Book Error:", error);
      handleError(error);
    }
  },

  cancelShift: async (id) => {
    console.log(`Cancelling Shift ID: ${id}`);
    try {
      const response = await client.post(`/shifts/${id}/cancel`, {});
      return response.data;
    } catch (error) {
      console.error("Cancel Error:", error);
      handleError(error);
    }
  }
};
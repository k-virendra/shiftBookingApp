import { Platform } from 'react-native';

const LOCALHOST = Platform.OS === 'android' ? '10.0.2.2' : 'localhost';
const API_IP = '192.168.1.6';
const PORT = '8080';
// Use this for local testing on device
// export const API_BASE_URL = `http://${API_IP}:${PORT}`;

// endpoint for localhost testing
// export const API_BASE_URL = `http://${LOCALHOST}:8080`;

// ngrok endpoint for remote testing
export const API_BASE_URL = 'https://unmachined-unfluffy-samiyah.ngrok-free.dev';
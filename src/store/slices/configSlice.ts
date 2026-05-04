import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Session {
  id: string;
  device: string;
  location: string;
  date: string;
  current: boolean;
}

interface ConfigState {
  twoFactorEnabled: boolean;
  notifications: {
    orderAlerts: boolean;
    securityThreats: boolean;
    inventoryThreshold: boolean;
    weeklyReports: boolean;
  };
  activeSessions: Session[];
}

const savedConfig = typeof window !== 'undefined' ? localStorage.getItem('multikart_system_config') : null;
const parsedConfig = savedConfig ? JSON.parse(savedConfig) : null;

const getDeviceInfo = () => {
  if (typeof window === 'undefined') return 'Unknown Device';
  const ua = navigator.userAgent;
  let browser = "Unknown Browser";
  let os = "Unknown OS";

  if (ua.includes("Firefox")) browser = "Firefox";
  else if (ua.includes("Chrome")) browser = "Chrome";
  else if (ua.includes("Safari")) browser = "Safari";
  else if (ua.includes("Edge")) browser = "Edge";

  if (ua.includes("Win")) os = "Windows";
  else if (ua.includes("Mac")) os = "macOS";
  else if (ua.includes("Linux")) os = "Linux";
  else if (ua.includes("Android")) os = "Android";
  else if (ua.includes("iPhone")) os = "iOS";

  return `${browser} on ${os}`;
};

const getDefaultSessions = (): Session[] => [
  { id: 'S1', device: getDeviceInfo(), location: 'Dhaka, Bangladesh', date: 'Active Now', current: true },
  { id: 'S2', device: 'Safari on iPhone 15', location: 'Chittagong, Bangladesh', date: '2 hours ago', current: false },
  { id: 'S3', device: 'Edge on Windows 11', location: 'Rajshahi, Bangladesh', date: 'May 02, 2026', current: false },
];

const initialState: ConfigState = parsedConfig ? {
  ...parsedConfig,
  activeSessions: parsedConfig.activeSessions.map((s: Session) => 
    s.current ? { ...s, device: getDeviceInfo() } : s
  )
} : {
  twoFactorEnabled: false,
  notifications: {
    orderAlerts: true,
    securityThreats: true,
    inventoryThreshold: true,
    weeklyReports: false,
  },
  activeSessions: getDefaultSessions(),
};

const configSlice = createSlice({
  name: 'config',
  initialState,
  reducers: {
    toggle2FA: (state) => {
      state.twoFactorEnabled = !state.twoFactorEnabled;
      localStorage.setItem('multikart_system_config', JSON.stringify(state));
    },
    toggleNotification: (state, action: PayloadAction<keyof ConfigState['notifications']>) => {
      state.notifications[action.payload] = !state.notifications[action.payload];
      localStorage.setItem('multikart_system_config', JSON.stringify(state));
    },
    terminateSession: (state, action: PayloadAction<string>) => {
      state.activeSessions = state.activeSessions.filter(s => s.id !== action.payload || s.current);
      localStorage.setItem('multikart_system_config', JSON.stringify(state));
    },
    terminateAllOtherSessions: (state) => {
      state.activeSessions = state.activeSessions.filter(s => s.current);
      localStorage.setItem('multikart_system_config', JSON.stringify(state));
    },
    terminateAllSessions: (state) => {
      state.activeSessions = [];
      localStorage.setItem('multikart_system_config', JSON.stringify(state));
    }
  },
});

export const { toggle2FA, toggleNotification, terminateSession, terminateAllOtherSessions, terminateAllSessions } = configSlice.actions;
export default configSlice.reducer;

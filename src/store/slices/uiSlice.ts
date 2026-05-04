import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UIState {
  isRightSidebarOpen: boolean;
  isActivityModalOpen: boolean;
  isProfileModalOpen: boolean;
  theme: 'light' | 'dark';
  layout: 'default' | 'compact' | 'enterprise';
  brandColor: string;
}

const savedConfig = typeof window !== 'undefined' ? localStorage.getItem('multikart_config') : null;
const parsedConfig = savedConfig ? JSON.parse(savedConfig) : {};

const initialState: UIState = {
  isRightSidebarOpen: false,
  isActivityModalOpen: false,
  isProfileModalOpen: false,
  theme: parsedConfig.theme || 'light',
  layout: parsedConfig.layout || 'default',
  brandColor: parsedConfig.brandColor || '#FF6321',
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleRightSidebar: (state) => {
      state.isRightSidebarOpen = !state.isRightSidebarOpen;
    },
    closeRightSidebar: (state) => {
      state.isRightSidebarOpen = false;
    },
    openRightSidebar: (state) => {
      state.isRightSidebarOpen = true;
    },
    toggleActivityModal: (state) => {
      state.isActivityModalOpen = !state.isActivityModalOpen;
    },
    closeActivityModal: (state) => {
      state.isActivityModalOpen = false;
    },
    openActivityModal: (state) => {
      state.isActivityModalOpen = true;
    },
    toggleProfileModal: (state) => {
      state.isProfileModalOpen = !state.isProfileModalOpen;
    },
    closeProfileModal: (state) => {
      state.isProfileModalOpen = false;
    },
    openProfileModal: (state) => {
      state.isProfileModalOpen = true;
    },
    setTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
      state.theme = action.payload;
      localStorage.setItem('multikart_config', JSON.stringify({ theme: state.theme, layout: state.layout, brandColor: state.brandColor }));
    },
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      localStorage.setItem('multikart_config', JSON.stringify({ theme: state.theme, layout: state.layout, brandColor: state.brandColor }));
    },
    setLayout: (state, action: PayloadAction<UIState['layout']>) => {
      state.layout = action.payload;
      localStorage.setItem('multikart_config', JSON.stringify({ theme: state.theme, layout: state.layout, brandColor: state.brandColor }));
    },
    setBrandColor: (state, action: PayloadAction<string>) => {
      state.brandColor = action.payload;
      localStorage.setItem('multikart_config', JSON.stringify({ theme: state.theme, layout: state.layout, brandColor: state.brandColor }));
    },
  },
});

export const { 
  toggleRightSidebar, 
  closeRightSidebar, 
  openRightSidebar,
  toggleActivityModal,
  closeActivityModal,
  openActivityModal,
  toggleProfileModal,
  closeProfileModal,
  openProfileModal,
  setTheme,
  toggleTheme,
  setLayout,
  setBrandColor
} = uiSlice.actions;
export default uiSlice.reducer;

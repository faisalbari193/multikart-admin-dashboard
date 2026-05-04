import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'vendor';
  status: 'active' | 'inactive';
}

interface UserState {
  items: User[];
  currentUser: User | null;
}

const savedUser = typeof window !== 'undefined' ? localStorage.getItem('multikart_user') : null;
const parsedUser = savedUser ? JSON.parse(savedUser) : null;

const savedItems = typeof window !== 'undefined' ? localStorage.getItem('multikart_all_users') : null;
const parsedItems = savedItems ? JSON.parse(savedItems) : null;

const initialState: UserState = {
  items: parsedItems || [
    { id: 'U1', name: 'Admin User', email: 'admin@multikart.com', role: 'admin', status: 'active' },
    { id: 'U2', name: 'Vendor One', email: 'vendor1@shop.com', role: 'vendor', status: 'active' },
    { id: 'U3', name: 'Customer User', email: 'user@gmail.com', role: 'user', status: 'inactive' },
  ],
  currentUser: parsedUser || { id: 'U1', name: 'Admin User', email: 'admin@multikart.com', role: 'admin', status: 'active' },
};

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    updateUserStatus: (state, action: PayloadAction<{ id: string, status: User['status'] }>) => {
      const user = state.items.find(item => item.id === action.payload.id);
      if (user) {
        user.status = action.payload.status;
        localStorage.setItem('multikart_all_users', JSON.stringify(state.items));
      }
    },
    updateUser: (state, action: PayloadAction<User>) => {
      const index = state.items.findIndex(item => item.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
        if (state.currentUser?.id === action.payload.id) {
          state.currentUser = action.payload;
          localStorage.setItem('multikart_user', JSON.stringify(action.payload));
        }
        localStorage.setItem('multikart_all_users', JSON.stringify(state.items));
      }
    },
    addUser: (state, action: PayloadAction<User>) => {
      state.items.unshift(action.payload);
      localStorage.setItem('multikart_all_users', JSON.stringify(state.items));
    },
    deleteUser: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      localStorage.setItem('multikart_all_users', JSON.stringify(state.items));
    },
    updateProfile: (state, action: PayloadAction<Partial<User>>) => {
      if (state.currentUser) {
        state.currentUser = { ...state.currentUser, ...action.payload };
        localStorage.setItem('multikart_user', JSON.stringify(state.currentUser));
        const index = state.items.findIndex(u => u.id === state.currentUser?.id);
        if (index !== -1) {
          state.items[index] = { ...state.items[index], ...action.payload };
          localStorage.setItem('multikart_all_users', JSON.stringify(state.items));
        }
      }
    },
  },
});

export const { updateUserStatus, updateProfile, updateUser, deleteUser, addUser } = userSlice.actions;
export default userSlice.reducer;

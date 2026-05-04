import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  isRead: boolean;
  type: 'order' | 'user' | 'system' | 'stock';
}

interface NotificationState {
  items: Notification[];
}

const savedNotifications = typeof window !== 'undefined' ? localStorage.getItem('multikart_notifications') : null;
const parsedNotifications = savedNotifications ? JSON.parse(savedNotifications) : null;

const initialState: NotificationState = {
  items: parsedNotifications || [
    {
      id: 'n1',
      title: 'New Order Received',
      message: 'You have a new order #ORD-004 from Sarah Jenkins.',
      time: '5 mins ago',
      isRead: false,
      type: 'order'
    },
    {
      id: 'n2',
      title: 'Stock Alert',
      message: 'Leather Chelsea Boots are running low on stock (5 units left).',
      time: '2 hours ago',
      isRead: false,
      type: 'stock'
    },
    {
      id: 'n3',
      title: 'User Registration',
      message: 'A new vendor "Global Gadgets" has registered.',
      time: 'Yesterday',
      isRead: true,
      type: 'user'
    }
  ]
};

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    markAsRead: (state, action: PayloadAction<string>) => {
      const notification = state.items.find(n => n.id === action.payload);
      if (notification) {
        notification.isRead = true;
        localStorage.setItem('multikart_notifications', JSON.stringify(state.items));
      }
    },
    markAllAsRead: (state) => {
      state.items.forEach(n => {
        n.isRead = true;
      });
      localStorage.setItem('multikart_notifications', JSON.stringify(state.items));
    },
    addNotification: (state, action: PayloadAction<Omit<Notification, 'id' | 'isRead'>>) => {
      state.items.unshift({
        ...action.payload,
        id: Math.random().toString(36).substr(2, 9),
        isRead: false
      });
      localStorage.setItem('multikart_notifications', JSON.stringify(state.items));
    }
  }
});

export const { markAsRead, markAllAsRead, addNotification } = notificationSlice.actions;
export default notificationSlice.reducer;

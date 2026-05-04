import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Order {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  trackingNumber: string;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  date: string;
  currentLocation?: { 
    lat: number; 
    lng: number; 
    city: string;
    district: string;
    thana: string;
    carrierName: string;
  };
}

interface OrderState {
  items: Order[];
  loading: boolean;
}

const savedOrders = typeof window !== 'undefined' ? localStorage.getItem('multikart_orders') : null;
const parsedOrders = savedOrders ? JSON.parse(savedOrders) : null;

const initialState: OrderState = {
  items: parsedOrders || [
    { 
      id: 'ORD-001', 
      customerName: 'John Doe', 
      email: 'john@example.com',
      phone: '+880 1711-223344',
      address: 'House 12, Road 5, Dhanmondi, Dhaka',
      trackingNumber: 'TRK9928341',
      total: 125.50, 
      status: 'delivered', 
      date: new Date().toISOString(),
      currentLocation: { 
        lat: 23.8103, 
        lng: 90.4125, 
        city: 'Dhaka',
        district: 'Dhaka',
        thana: 'Dhanmondi',
        carrierName: 'DHAKA_CITY_EXPRESS'
      }
    },
    { 
      id: 'ORD-002', 
      customerName: 'Jane Smith', 
      email: 'jane@smith.net',
      phone: '+880 1822-556677',
      address: 'Plot 4, Sector 7, Uttara, Dhaka',
      trackingNumber: 'TRK5561120',
      total: 89.00, 
      status: 'processing', 
      date: new Date().toISOString(),
      currentLocation: { 
        lat: 24.3745, 
        lng: 88.6042, 
        city: 'Rajshahi',
        district: 'Rajshahi',
        thana: 'Boalia',
        carrierName: 'RAJSHAHI_DISTRICT_LOGISTICS'
      }
    },
    { 
      id: 'ORD-003', 
      customerName: 'Michael Brown', 
      email: 'mike@brown.org',
      phone: '+880 1933-889900',
      address: 'Flat 3B, Nasirabad, Chittagong',
      trackingNumber: 'TRK1122334',
      total: 210.20, 
      status: 'pending', 
      date: new Date().toISOString(),
      currentLocation: { 
        lat: 22.3569, 
        lng: 91.7832, 
        city: 'Chittagong',
        district: 'Chittagong',
        thana: 'Panchlaish',
        carrierName: 'CHITTAGONG_THANA_SERVICE'
      }
    },
    { 
      id: 'ORD-004', 
      customerName: 'Rahim Ahmed', 
      email: 'rahim@gmail.com',
      phone: '+880 1511-112233',
      address: 'Sadar Road, Barisal',
      trackingNumber: 'TRK4455667',
      total: 540.00, 
      status: 'shipped', 
      date: new Date().toISOString(),
      currentLocation: { 
        lat: 22.7010, 
        lng: 90.3535, 
        city: 'Barisal',
        district: 'Barisal',
        thana: 'Kotwali',
        carrierName: 'BARISAL_SADAR_COURIER'
      }
    },
  ],
  loading: false,
};

const orderSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    updateOrderStatus: (state, action: PayloadAction<{ id: string, status: Order['status'] }>) => {
      const order = state.items.find(item => item.id === action.payload.id);
      if (order) {
        order.status = action.payload.status;
        localStorage.setItem('multikart_orders', JSON.stringify(state.items));
      }
    },
  },
});

export const { updateOrderStatus } = orderSlice.actions;
export default orderSlice.reducer;

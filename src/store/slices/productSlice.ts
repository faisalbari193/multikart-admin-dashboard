import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Product {
  id: string;
  title: string;
  price: number;
  category: string;
  description?: string;
  image: string;
  images?: string[];
  stock: number;
  status: 'active' | 'inactive';
  createdAt: string;
}

interface ProductState {
  items: Product[];
  loading: boolean;
  error: string | null;
}

const savedProducts = typeof window !== 'undefined' ? localStorage.getItem('multikart_products') : null;
const parsedProducts = savedProducts ? JSON.parse(savedProducts) : null;

const initialState: ProductState = {
  items: parsedProducts || [
    { 
      id: '1', 
      title: 'Blue Denim Shirt', 
      price: 49.99, 
      category: 'Apparel', 
      description: 'A classic blue denim shirt crafted from high-quality Turkish cotton. Features a tailored fit, double-needle stitching, and sustainable pearl buttons. Perfect for layering or wearing on its own.',
      image: 'https://images.unsplash.com/photo-1541101767792-f9b2b1c4f127?w=800', 
      images: [
        'https://images.unsplash.com/photo-1541101767792-f9b2b1c4f127?w=800',
        'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800',
        'https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=800'
      ],
      stock: 120, 
      status: 'active', 
      createdAt: new Date().toISOString() 
    },
    { 
      id: '2', 
      title: 'Leather Chelsea Boots', 
      price: 129.99, 
      category: 'Footwear', 
      description: 'Hand-burnished Italian leather boots with a flexible elastic side panel. Features a Goodyear-welted construction for maximum durability and a cushioned cork footbed that molds to your feet over time.',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800', 
      images: [
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
        'https://images.unsplash.com/photo-1511556820780-d912e42b4980?w=800',
        'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800'
      ],
      stock: 45, 
      status: 'active', 
      createdAt: new Date().toISOString() 
    },
    { 
      id: '3', 
      title: 'Canvas Backpack', 
      price: 79.99, 
      category: 'Accessories', 
      description: 'Water-resistant heavy-duty canvas backpack with genuine leather trim. Includes a padded 15-inch laptop compartment, multiple organizational pockets, and ergonomic shoulder straps for all-day comfort.',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800', 
      images: [
        'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800',
        'https://images.unsplash.com/photo-1544816155-12df9643f363?w=800',
        'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800'
      ],
      stock: 85, 
      status: 'active', 
      createdAt: new Date().toISOString() 
    },
  ],
  loading: false,
  error: null,
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    addProduct: (state, action: PayloadAction<Product>) => {
      state.items.unshift(action.payload);
      localStorage.setItem('multikart_products', JSON.stringify(state.items));
    },
    updateProduct: (state, action: PayloadAction<Product>) => {
      const index = state.items.findIndex(item => item.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
        localStorage.setItem('multikart_products', JSON.stringify(state.items));
      }
    },
    deleteProduct: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      localStorage.setItem('multikart_products', JSON.stringify(state.items));
    },
  },
});

export const { addProduct, updateProduct, deleteProduct } = productSlice.actions;
export default productSlice.reducer;

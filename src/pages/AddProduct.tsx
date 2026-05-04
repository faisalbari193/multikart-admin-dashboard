import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addProduct } from '../store/slices/productSlice';
import { ArrowLeft, Upload, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

export function AddProduct() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    category: 'Apparel',
    image: '',
    stock: '',
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newProduct = {
      id: Math.random().toString(36).substr(2, 9),
      title: formData.title,
      price: parseFloat(formData.price),
      category: formData.category,
      description: formData.description,
      image: formData.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
      stock: parseInt(formData.stock),
      status: 'active' as const,
      createdAt: new Date().toISOString()
    };
    dispatch(addProduct(newProduct));
    navigate('/products');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <Link to="/products" className="p-2 hover:bg-white rounded-full transition-colors border border-transparent hover:border-[#E4E3E0]">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-[#141414] tracking-tight uppercase italic serif">Add New Product</h1>
          <p className="text-sm text-gray-500 mt-1 font-mono">Register a new item in your global catalog.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white p-8 border border-[#E4E3E0] space-y-6">
            <h2 className="text-sm font-bold uppercase tracking-widest text-[#141414] border-b border-gray-100 pb-4">General Information</h2>
            
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Product Title</label>
              <input 
                required
                type="text" 
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. Vintage Denim Jacket"
                className="w-full px-4 py-3 bg-gray-50 border border-transparent focus:bg-white focus:border-[#FF6321] outline-none transition-all font-medium"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Description</label>
              <textarea 
                rows={4}
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                placeholder="Detailed product specifications..."
                className="w-full px-4 py-3 bg-gray-50 border border-transparent focus:bg-white focus:border-[#FF6321] outline-none transition-all font-medium resize-none"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Price (USD)</label>
                <input 
                  required
                  type="number" 
                  step="0.01"
                  value={formData.price}
                  onChange={e => setFormData({ ...formData, price: e.target.value })}
                  placeholder="0.00"
                  className="w-full px-4 py-3 bg-gray-50 border border-transparent focus:bg-white focus:border-[#FF6321] outline-none transition-all font-mono font-bold"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Stock Units</label>
                <input 
                  required
                  type="number" 
                  value={formData.stock}
                  onChange={e => setFormData({ ...formData, stock: e.target.value })}
                  placeholder="0"
                  className="w-full px-4 py-3 bg-gray-50 border border-transparent focus:bg-white focus:border-[#FF6321] outline-none transition-all font-mono font-bold"
                />
              </div>
            </div>
          </div>

          <div className="bg-white p-8 border border-[#E4E3E0] space-y-6">
            <h2 className="text-sm font-bold uppercase tracking-widest text-[#141414] border-b border-gray-100 pb-4">Media Gallary</h2>
            <div className="border-2 border-dashed border-[#E4E3E0] rounded-lg p-12 text-center space-y-4 hover:border-[#FF6321] transition-colors group cursor-pointer">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto group-hover:bg-[#FF6321]/10 transition-colors">
                <Upload className="text-gray-400 group-hover:text-[#FF6321] transition-colors" size={24} />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-bold text-[#141414]">Click to upload or drag and drop</p>
                <p className="text-xs text-gray-400">PNG, JPG, WEBP up to 10MB</p>
              </div>
              <input 
                type="text" 
                placeholder="Or paste image URL..."
                value={formData.image}
                onChange={e => setFormData({ ...formData, image: e.target.value })}
                className="w-full px-4 py-2 text-xs bg-gray-50 border border-[#E4E3E0] outline-none text-center"
              />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-8 border border-[#E4E3E0] space-y-6">
            <h2 className="text-sm font-bold uppercase tracking-widest text-[#141414] border-b border-gray-100 pb-4">Organization</h2>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Category</label>
              <select 
                value={formData.category}
                onChange={e => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-3 bg-gray-50 border border-transparent focus:bg-white focus:border-[#FF6321] outline-none transition-all font-medium italic serif"
              >
                <option>Apparel</option>
                <option>Footwear</option>
                <option>Accessories</option>
                <option>Electronics</option>
              </select>
            </div>
          </div>

          <div className="bg-[#141414] p-6 text-white space-y-4">
               <div className="flex items-center gap-2 text-[#FF6321]">
                 <Info size={16} />
                 <span className="text-[10px] font-bold uppercase tracking-widest">Publication Notice</span>
               </div>
               <p className="text-xs text-white/60 leading-relaxed font-mono">
                 Note: Newly added products appear as "Active" by default and will be immediately visible on the storefront.
               </p>
               <button 
                type="submit"
                className="w-full py-4 bg-[#FF6321] text-white text-sm font-bold uppercase tracking-widest hover:bg-[#e0561c] transition-colors active:scale-95"
               >
                 Publish Product
               </button>
          </div>
        </div>
      </form>
    </div>
  );
}

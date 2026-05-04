import React, { useState, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { formatCurrency, cn, formatDate } from '../lib/utils';
import { Eye, Trash2, Search, Filter, Plus, Package, X, AlertTriangle } from 'lucide-react';
import { deleteProduct } from '../store/slices/productSlice';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

export function Products() {
  const products = useSelector((state: RootState) => state.products.items);
  const { theme, brandColor } = useSelector((state: RootState) => state.ui);
  const dispatch = useDispatch();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedStatus, setSelectedStatus] = useState('All Status');
  const [productToDelete, setProductToDelete] = useState<string | null>(null);

  const categories = useMemo(() => {
    const cats = new Set(products.map(p => p.category));
    return ['All Categories', ...Array.from(cats)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           product.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All Categories' || product.category === selectedCategory;
      const matchesStatus = selectedStatus === 'All Status' || product.status === selectedStatus.toLowerCase();
      
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [products, searchTerm, selectedCategory, selectedStatus]);

  const confirmDelete = () => {
    if (productToDelete) {
      dispatch(deleteProduct(productToDelete));
      setProductToDelete(null);
    }
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All Categories');
    setSelectedStatus('All Status');
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className={cn(
            "text-3xl font-bold tracking-tight uppercase italic serif transition-colors",
            theme === 'dark' ? "text-white" : "text-[#141414]"
          )}>Product Inventory</h1>
          <p className="text-sm text-gray-500 mt-1 font-mono">Manage your catalog and stock levels.</p>
        </div>
        <Link 
          to="/products/add"
          className="flex items-center gap-2 px-4 py-2 text-white text-sm font-bold uppercase transition-transform active:scale-95"
          style={{ backgroundColor: brandColor }}
        >
          <Plus size={18} />
          Add New Product
        </Link>
      </div>

      <div className={cn(
        "border transition-colors",
        theme === 'dark' ? "bg-[#1a1a1a] border-white/10" : "bg-white border-[#E4E3E0]"
      )}>
        <div className={cn("p-4 border-b flex flex-col md:flex-row md:items-center justify-between gap-4", theme === 'dark' ? "border-white/10" : "border-[#E4E3E0]")}>
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Search by title or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={cn(
                "w-full pl-10 pr-4 py-2 text-sm outline-none transition-all",
                theme === 'dark' 
                  ? "bg-white/5 border border-transparent focus:bg-white/10 focus:border-white/20 text-white" 
                  : "bg-gray-50 border border-transparent focus:bg-white focus:border-gray-200"
              )}
            />
          </div>
          <div className="flex items-center gap-2">
            {(searchTerm || selectedCategory !== 'All Categories' || selectedStatus !== 'All Status') && (
              <button 
                onClick={clearFilters}
                className="flex items-center gap-2 px-3 py-2 text-[10px] font-bold uppercase text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
              >
                <X size={14} />
                Clear
              </button>
            )}
            <select 
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className={cn(
                "text-[10px] font-bold uppercase border px-3 py-2 outline-none cursor-pointer",
                theme === 'dark' ? "bg-black border-white/10 text-white" : "bg-white border-[#E4E3E0]"
              )}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <select 
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className={cn(
                "text-[10px] font-bold uppercase border px-3 py-2 outline-none cursor-pointer",
                theme === 'dark' ? "bg-black border-white/10 text-white" : "bg-white border-[#E4E3E0]"
              )}
            >
              <option>All Status</option>
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className={cn(
                "border-b transition-colors",
                theme === 'dark' ? "bg-black/40 border-white/10" : "bg-gray-50 border-[#E4E3E0]"
              )}>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Product</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Category</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Price</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Stock</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-right"></th>
              </tr>
            </thead>
            <tbody className={cn("divide-y", theme === 'dark' ? "divide-white/5" : "divide-[#E4E3E0]")}>
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <tr key={product.id} className={cn(
                    "transition-colors group",
                    theme === 'dark' ? "hover:bg-white/5" : "hover:bg-gray-50"
                  )}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className={cn(
                          "w-12 h-12 rounded border overflow-hidden flex-shrink-0",
                          theme === 'dark' ? "bg-white/5 border-white/10" : "bg-gray-100 border-gray-200"
                        )}>
                          <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <Link to={`/products/${product.id}`} className="hover:opacity-70 transition-opacity">
                            <p className={cn("text-sm font-bold", theme === 'dark' ? "text-white" : "text-[#141414]")}>{product.title}</p>
                          </Link>
                          <p className="text-[10px] font-mono text-gray-500 uppercase tracking-tight">ID: {product.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className={cn("px-6 py-4 text-sm italic serif", theme === 'dark' ? "text-white/60" : "text-gray-600")}>{product.category}</td>
                    <td className={cn("px-6 py-4 text-sm font-bold font-mono", theme === 'dark' ? "text-white" : "text-[#141414]")}>{formatCurrency(product.price)}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Package size={14} className={cn(product.stock < 10 ? "text-red-500" : "text-gray-400")} />
                        <span className={cn("text-xs font-medium", product.stock < 10 ? "text-red-600" : "text-gray-500")}>
                          {product.stock} in stock
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "px-2 py-1 text-[10px] font-bold uppercase rounded",
                        product.status === 'active' 
                          ? (theme === 'dark' ? "bg-green-500/10 text-green-500" : "bg-green-100 text-green-700") 
                          : (theme === 'dark' ? "bg-white/10 text-white/40" : "bg-gray-100 text-gray-600")
                      )}>
                        {product.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Link 
                          to={`/products/${product.id}`}
                          className="p-2 text-gray-400 hover:opacity-100 transition-all"
                          title="View Details"
                          style={{ color: theme === 'dark' ? 'white' : undefined }}
                        >
                          <Eye size={16} />
                        </Link>
                        <button 
                          onClick={() => setProductToDelete(product.id)}
                          className="p-2 text-gray-400 hover:text-red-600 transition-all"
                          title="Delete Product"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <p className="text-sm text-gray-500 font-mono italic">No products matched your filters.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        <div className={cn("p-4 border-t flex items-center justify-between", theme === 'dark' ? "border-white/10" : "border-[#E4E3E0]")}>
          <p className="text-xs text-gray-500">Showing {filteredProducts.length} of {products.length} products</p>
          <div className="flex gap-2">
            <button 
              className={cn(
                "px-3 py-1 text-[10px] uppercase font-bold border transition-colors disabled:opacity-30",
                theme === 'dark' ? "border-white/10 text-white hover:bg-white/5" : "border-[#E4E3E0] hover:bg-gray-50"
              )} 
              disabled
            >Previous</button>
            <button 
              className="px-3 py-1 text-[10px] uppercase font-bold text-white transition-all"
              style={{ backgroundColor: brandColor }}
            >1</button>
            <button 
              className={cn(
                "px-3 py-1 text-[10px] uppercase font-bold border transition-colors",
                theme === 'dark' ? "border-white/10 text-white hover:bg-white/5" : "border-[#E4E3E0] hover:bg-gray-50"
              )}
            >Next</button>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {productToDelete && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setProductToDelete(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className={cn(
                "relative w-full max-w-sm border shadow-2xl overflow-hidden p-8 transition-colors",
                theme === 'dark' ? "bg-[#1a1a1a] border-white/10" : "bg-white border-[#E4E3E0]"
              )}
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mb-6">
                  <AlertTriangle className="text-red-600" size={32} />
                </div>
                <h3 className={cn("text-lg font-bold uppercase tracking-tight italic serif mb-2", theme === 'dark' ? "text-white" : "text-[#141414]")}>Confirm Deletion</h3>
                <p className="text-sm text-gray-500 mb-8 font-mono leading-relaxed">
                  Are you sure you want to permanently delete this product? This action cannot be undone.
                </p>
                <div className="flex w-full gap-3">
                  <button 
                    onClick={() => setProductToDelete(null)}
                    className={cn(
                      "flex-1 py-3 text-[10px] font-bold uppercase tracking-widest border transition-all",
                      theme === 'dark' ? "border-white/10 text-white hover:bg-white/5" : "border-gray-200 text-gray-500 hover:bg-gray-50"
                    )}
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={confirmDelete}
                    className="flex-1 py-3 text-[10px] font-bold uppercase tracking-widest bg-red-600 text-white hover:bg-red-700 transition-all shadow-lg shadow-red-600/20 active:scale-95"
                  >
                    Delete Now
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

import React, { useState, useRef, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { formatCurrency, formatDate, cn } from '../lib/utils';
import { ArrowLeft, Edit2, Package, Tag, Calendar, ShieldCheck, Activity, Printer, Save, X, ImageIcon, Info } from 'lucide-react';
import { updateProduct } from '../store/slices/productSlice';
import { QRCodeSVG } from 'qrcode.react';
import { useReactToPrint } from 'react-to-print';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'motion/react';

// Printable Label Component
const ProductLabel = React.forwardRef<HTMLDivElement, { product: any }>(({ product }, ref) => {
  const currentUrl = window.location.href;

  return (
    <div ref={ref} className="p-8 bg-white text-[#141414] w-[400px] border-2 border-black m-4 print:m-0 print:border-none">
      <div className="flex justify-between items-start border-b-2 border-black pb-4 mb-4">
        <div>
          <h2 className="text-xl font-bold uppercase tracking-tight italic serif mb-1">{product.title}</h2>
          <p className="text-[10px] font-mono uppercase text-gray-500">SKU/ID: {product.id}</p>
        </div>
        <div className="bg-black text-white px-2 py-1 text-[10px] font-bold uppercase">
          Multikart
        </div>
      </div>

      <div className="flex gap-6 items-center">
        <div className="flex-1 space-y-4">
          <div>
            <p className="text-[8px] font-bold uppercase text-gray-400 tracking-widest leading-none mb-1">MSRP / PRICE</p>
            <p className="text-2xl font-bold font-mono">{formatCurrency(product.price)}</p>
          </div>
          <div>
            <p className="text-[8px] font-bold uppercase text-gray-400 tracking-widest leading-none mb-1">CATEGORY</p>
            <p className="text-xs font-bold uppercase italic serif">{product.category}</p>
          </div>
        </div>
        
        <div className="flex flex-col items-center gap-2">
          <div className="p-2 border border-black bg-white">
            <QRCodeSVG value={currentUrl} size={80} level="H" />
          </div>
          <p className="text-[8px] font-mono text-center uppercase text-gray-400">Scan for Details</p>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-dashed border-gray-300 flex justify-between items-center">
        <div className="text-[8px] font-mono text-gray-400 uppercase">
          Generated: {formatDate(new Date().toISOString())}
        </div>
        <div className="flex gap-1">
          <div className="w-1 h-3 bg-black" />
          <div className="w-0.5 h-3 bg-black" />
          <div className="w-2 h-3 bg-black" />
          <div className="w-1 h-3 bg-black" />
        </div>
      </div>
    </div>
  );
});

export function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const labelRef = useRef<HTMLDivElement>(null);
  const { theme, brandColor } = useSelector((state: RootState) => state.ui);
  
  const product = useSelector((state: RootState) => 
    state.products.items.find(item => item.id === id)
  );

  const [activeImage, setActiveImage] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editFormData, setEditFormData] = useState({
    title: '',
    price: 0,
    category: '',
    description: '',
    image: '',
    stock: 0,
    status: 'active' as 'active' | 'inactive'
  });

  useEffect(() => {
    if (product) {
      setEditFormData({
        title: product.title,
        price: product.price,
        category: product.category,
        description: product.description || '',
        image: product.image,
        stock: product.stock,
        status: product.status
      });
    }
  }, [product, isEditing]);

  const handlePrint = useReactToPrint({
    contentRef: labelRef,
    documentTitle: `Label-${product?.title || 'Product'}`,
  });

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-4">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center shadow-inner">
          <Info className="text-gray-400" size={32} />
        </div>
        <h2 className="text-xl font-bold text-[#141414]">Product Not Found</h2>
        <p className="text-gray-500">The product you are looking for does not exist or has been removed.</p>
        <Link to="/products" className="text-[#FF6321] font-bold uppercase underline underline-offset-4">Back to Inventory</Link>
      </div>
    );
  }

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedProduct = {
      ...product,
      ...editFormData
    };
    dispatch(updateProduct(updatedProduct));
    setIsEditing(false);
    toast.success('Product updated successfully!', {
      style: {
        background: theme === 'dark' ? '#1a1a1a' : '#fff',
        color: theme === 'dark' ? '#fff' : '#141414',
        border: theme === 'dark' ? '1px solid rgba(255,255,255,0.1)' : '1px solid #E4E3E0',
        fontSize: '12px',
        fontWeight: 'bold',
        textTransform: 'uppercase'
      }
    });
  };

  const currentMainImage = activeImage || product.image;
  const galleryImages = product.images && product.images.length > 0 ? product.images : [product.image];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/products" className={cn(
            "p-2 rounded-full transition-all border",
            theme === 'dark' ? "bg-white/5 border-white/10 hover:bg-white/10" : "bg-white border-[#E4E3E0] hover:bg-gray-50"
          )}>
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className={cn(
              "text-3xl font-bold tracking-tight uppercase italic serif transition-colors",
              theme === 'dark' ? "text-white" : "text-[#141414]"
            )}>{product.title}</h1>
            <p className="text-sm text-gray-500 mt-1 font-mono uppercase">Reference ID: {product.id}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsEditing(true)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 border text-xs font-bold uppercase transition-all active:scale-95",
              theme === 'dark' ? "bg-white/5 border-white/10 text-white hover:bg-white/10" : "bg-white border-[#E4E3E0] text-[#141414] hover:bg-gray-50"
            )}
          >
            <Edit2 size={14} />
            Edit Product
          </button>
        </div>
      </div>

      <div className={cn(
        "grid grid-cols-1 lg:grid-cols-3 gap-8",
        isEditing && "opacity-50 pointer-events-none"
      )}>
        {/* Left Column: Visuals & Core Specs */}
        <div className="lg:col-span-2 space-y-6">
          <div className={cn(
            "border overflow-hidden transition-colors",
            theme === 'dark' ? "bg-[#1a1a1a] border-white/10" : "bg-white border-[#E4E3E0]"
          )}>
            <div className="aspect-video w-full relative group">
              <img 
                src={currentMainImage} 
                alt={product.title} 
                className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105" 
              />
              <div className="absolute top-4 left-4">
                <span className={cn(
                  "px-3 py-1 text-[10px] font-bold uppercase rounded shadow-sm",
                  product.status === 'active' ? "bg-green-500 text-white" : "bg-gray-500 text-white"
                )}>
                  {product.status}
                </span>
              </div>
            </div>
            
            {galleryImages.length > 1 && (
              <div className={cn(
                "p-4 border-t flex gap-3 overflow-x-auto scrollbar-hide py-3",
                theme === 'dark' ? "bg-black/40 border-white/10" : "bg-gray-50 border-[#E4E3E0]"
              )}>
                {galleryImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    className={cn(
                      "w-20 h-20 flex-shrink-0 border-2 transition-all duration-200 overflow-hidden bg-white",
                      currentMainImage === img ? "border-[#FF6321] scale-95 shadow-md" : "border-transparent hover:border-gray-300"
                    )}
                  >
                    <img src={img} alt={`${product.title} view ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className={cn(
            "p-8 border space-y-6 transition-colors font-mono",
            theme === 'dark' ? "bg-black border-white/5" : "bg-white border-[#E4E3E0]"
          )}>
            <h2 className={cn("text-xs font-bold uppercase tracking-widest border-b pb-4", theme === 'dark' ? "border-white/10 text-white" : "border-gray-100 text-[#141414]")}>Product Analysis</h2>
            <div className={cn("prose prose-sm max-w-none", theme === 'dark' ? "text-gray-400" : "text-gray-600")}>
              <p className="leading-relaxed">
                Detailed description and historical performance data for <span className={cn("font-bold", theme === 'dark' ? "text-white" : "text-[#141414]")}>{product.title}</span>. 
                This item belongs to the <span className="italic serif text-[#FF6321]">{product.category}</span> division and has been part of 
                the inventory since {formatDate(product.createdAt)}.
              </p>
              <p className="mt-4 uppercase text-[10px] tracking-widest">
                Current stock equilibrium stands at {product.stock} units. Market performance indicators suggest a stable 
                velocity for this category. Recommended reorder point is 15 units to ensure seamless fulfillment cycles.
              </p>
            </div>

            <div className={cn("grid grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t", theme === 'dark' ? "border-white/10" : "border-gray-100")}>
              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Price Point</p>
                <p className={cn("text-xl font-bold font-mono", theme === 'dark' ? "text-white" : "text-[#141414]")}>{formatCurrency(product.price)}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Stock Level</p>
                <p className={cn("text-xl font-bold font-mono", theme === 'dark' ? "text-white" : "text-[#141414]")}>{product.stock}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase text-gray-400 tracking-widest text-[#FF6321]">Growth</p>
                <p className={cn("text-xl font-bold font-mono", theme === 'dark' ? "text-white" : "text-[#141414]")}>+14%</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Revenue</p>
                <p className="text-xl font-bold text-[#FF6321] font-mono">{formatCurrency(product.price * 1248)}</p>
              </div>
            </div>
          </div>

          <div className={cn(
            "p-8 border border-t-0 relative overflow-hidden transition-colors",
            theme === 'dark' ? "bg-white/5 border-white/5" : "bg-[#fcf8f6] border-[#E4E3E0]"
          )}>
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <Activity size={120} />
            </div>
            <div className="relative z-10 space-y-4 font-mono">
              <div className="flex items-center gap-2">
                <div className="w-1 h-4 bg-[#FF6321]" />
                <h2 className={cn("text-xs font-bold uppercase tracking-widest", theme === 'dark' ? "text-white" : "text-[#141414]")}>Comprehensive Description</h2>
              </div>
              <div className={cn("prose prose-sm max-w-none", theme === 'dark' ? "text-gray-400" : "text-gray-600")}>
                <p className="text-[11px] leading-relaxed whitespace-pre-line uppercase">
                  {product.description || "The technical documentation for this SKU is pending final verification. Standard categorical defaults apply for metadata fulfillment."}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Metadata & Actions */}
        <div className="space-y-6">
          <div className={cn(
            "p-8 border space-y-6 transition-colors",
            theme === 'dark' ? "bg-black border-white/10 text-white" : "bg-[#141414] text-white border-[#141414]"
          )}>
            <h2 className="text-xs font-bold uppercase tracking-widest border-b border-white/10 pb-4">Administrative Summary</h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <Tag size={16} className="text-[#FF6321]" />
                  <span className="text-xs font-medium text-white/60">Category</span>
                </div>
                <span className="text-xs font-bold uppercase italic serif">{product.category}</span>
              </div>

              <div className="flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <Calendar size={16} className="text-[#FF6321]" />
                  <span className="text-xs font-medium text-white/60">Registered On</span>
                </div>
                <span className="text-xs font-bold font-mono">{formatDate(product.createdAt)}</span>
              </div>

              <div className="flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <Package size={16} className="text-[#FF6321]" />
                  <span className="text-xs font-medium text-white/60">Shipping Weight</span>
                </div>
                <span className="text-xs font-bold font-mono">1.2 kg</span>
              </div>

              <div className="flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <ShieldCheck size={16} className="text-[#FF6321]" />
                  <span className="text-xs font-medium text-white/60">Tax Category</span>
                </div>
                <span className="text-xs font-bold uppercase">Standard (15%)</span>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10">
              <div className="flex items-center gap-2 mb-4">
                <Activity size={16} className="text-[#FF6321]" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Real-time status</span>
              </div>
              <p className="text-[10px] text-white/40 leading-relaxed font-mono uppercase">
                Asset is currently synced with the global distribution network. No outstanding fulfillment flags detected.
              </p>
            </div>
          </div>

          <div className={cn(
            "p-6 border space-y-4 transition-colors font-mono",
            theme === 'dark' ? "bg-white/5 border-white/10" : "bg-white border-[#E4E3E0]"
          )}>
             <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Inventory Management</h3>
             <div className="space-y-2">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-gray-500 uppercase">Stock Capacity</span>
                  <span className={cn("font-bold", theme === 'dark' ? "text-white" : "text-[#141414]")}>{Math.round((product.stock / 500) * 100)}%</span>
                </div>
                <div className={cn("w-full h-1 rounded-full overflow-hidden", theme === 'dark' ? "bg-white/10" : "bg-gray-100")}>
                  <div 
                    className={cn(
                      "h-full transition-all duration-1000",
                      product.stock < 15 ? "bg-red-500" : "bg-[#FF6321]"
                    )}
                    style={{ width: `${Math.min(100, (product.stock / 500) * 100)}%` }}
                  />
                </div>
                <p className="text-[8px] text-gray-400 mt-2 italic uppercase">Based on maximum warehouse allotment of 500 units.</p>
             </div>
             
             <button 
               onClick={() => handlePrint()}
               className="w-full py-4 text-white text-[10px] font-bold uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all mt-4 flex items-center justify-center gap-2 shadow-lg"
               style={{ backgroundColor: brandColor }}
             >
               <Printer size={16} />
               Print Asset Label
             </button>
          </div>
        </div>
      </div>

      {/* Edit Product Modal */}
      <AnimatePresence>
        {isEditing && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsEditing(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className={cn(
                "relative w-full max-w-2xl border shadow-2xl overflow-hidden flex flex-col max-h-[90vh] transition-colors",
                theme === 'dark' ? "bg-[#1a1a1a] border-white/10" : "bg-white border-[#E4E3E0]"
              )}
            >
              <div className={cn("p-6 border-b flex items-center justify-between", theme === 'dark' ? "border-white/10" : "border-[#E4E3E0]")}>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded bg-[#FF6321]/10 text-[#FF6321]">
                    <Edit2 size={18} />
                  </div>
                  <div>
                    <h2 className={cn("text-lg font-bold uppercase italic serif", theme === 'dark' ? "text-white" : "text-[#141414]")}>Edit Product Record</h2>
                    <p className="text-[10px] text-gray-400 font-mono tracking-widest">SYNCHRONIZING WITH INVENTORY MASTER</p>
                  </div>
                </div>
                <button onClick={() => setIsEditing(false)} className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors">
                  <X size={20} />
                </button>
              </div>

              <div className="p-8 overflow-y-auto">
                <form onSubmit={handleSaveEdit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Product Title</label>
                      <input 
                        type="text"
                        value={editFormData.title}
                        onChange={(e) => setEditFormData({ ...editFormData, title: e.target.value })}
                        required
                        className={cn(
                          "w-full px-4 py-3 text-sm font-bold border outline-none transition-all",
                          theme === 'dark' ? "bg-white/5 border-white/10 focus:border-white/20 text-white" : "bg-gray-50 border-gray-200 focus:bg-white focus:border-black"
                        )}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Category</label>
                      <input 
                        type="text"
                        value={editFormData.category}
                        onChange={(e) => setEditFormData({ ...editFormData, category: e.target.value })}
                        required
                        className={cn(
                          "w-full px-4 py-3 text-sm font-bold border outline-none transition-all",
                          theme === 'dark' ? "bg-white/5 border-white/10 focus:border-white/20 text-white" : "bg-gray-50 border-gray-200 focus:bg-white focus:border-black"
                        )}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Unit Price ($)</label>
                      <input 
                        type="number"
                        step="0.01"
                        value={editFormData.price}
                        onChange={(e) => setEditFormData({ ...editFormData, price: parseFloat(e.target.value) })}
                        required
                        className={cn(
                          "w-full px-4 py-3 text-sm font-bold font-mono border outline-none transition-all",
                          theme === 'dark' ? "bg-white/5 border-white/10 focus:border-white/20 text-white" : "bg-gray-50 border-gray-200 focus:bg-white focus:border-black"
                        )}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Stock Velocity</label>
                      <input 
                        type="number"
                        value={editFormData.stock}
                        onChange={(e) => setEditFormData({ ...editFormData, stock: parseInt(e.target.value) })}
                        required
                        className={cn(
                          "w-full px-4 py-3 text-sm font-bold font-mono border outline-none transition-all",
                          theme === 'dark' ? "bg-white/5 border-white/10 focus:border-white/20 text-white" : "bg-gray-50 border-gray-200 focus:bg-white focus:border-black"
                        )}
                      />
                    </div>
                    <div className="space-y-1.5 md:col-span-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
                        Image Resource URL <ImageIcon size={10} />
                      </label>
                      <input 
                        type="url"
                        value={editFormData.image}
                        onChange={(e) => setEditFormData({ ...editFormData, image: e.target.value })}
                        required
                        className={cn(
                          "w-full px-4 py-3 text-[10px] font-mono border outline-none transition-all",
                          theme === 'dark' ? "bg-white/5 border-white/10 focus:border-white/20 text-white" : "bg-gray-50 border-gray-200 focus:bg-white focus:border-black"
                        )}
                      />
                    </div>
                    <div className="space-y-1.5 md:col-span-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Availability Status</label>
                      <div className="flex gap-4">
                        <button 
                          type="button"
                          onClick={() => setEditFormData({ ...editFormData, status: 'active' })}
                          className={cn(
                            "flex-1 py-3 text-[10px] font-bold uppercase tracking-widest border transition-all",
                            editFormData.status === 'active' 
                              ? "bg-green-500 border-green-500 text-white" 
                              : (theme === 'dark' ? "bg-white/5 border-white/10 text-white/40" : "bg-gray-50 border-gray-200 text-gray-400")
                          )}
                        >
                          Active / Listed
                        </button>
                        <button 
                          type="button"
                          onClick={() => setEditFormData({ ...editFormData, status: 'inactive' })}
                          className={cn(
                            "flex-1 py-3 text-[10px] font-bold uppercase tracking-widest border transition-all",
                            editFormData.status === 'inactive' 
                              ? "bg-red-500 border-red-500 text-white" 
                              : (theme === 'dark' ? "bg-white/5 border-white/10 text-white/40" : "bg-gray-50 border-gray-200 text-gray-400")
                          )}
                        >
                          Inactive / Hidden
                        </button>
                      </div>
                    </div>
                    <div className="space-y-1.5 md:col-span-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Technical Documentation (Description)</label>
                      <textarea 
                        value={editFormData.description}
                        onChange={(e) => setEditFormData({ ...editFormData, description: e.target.value })}
                        rows={4}
                        className={cn(
                          "w-full px-4 py-3 text-xs font-mono border outline-none transition-all resize-none",
                          theme === 'dark' ? "bg-white/5 border-white/10 focus:border-white/20 text-white" : "bg-gray-50 border-gray-200 focus:bg-white focus:border-black"
                        )}
                        placeholder="Enter detailed specifications..."
                      />
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button 
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className={cn(
                        "flex-1 py-4 text-[10px] font-bold uppercase tracking-widest border transition-all active:scale-95",
                        theme === 'dark' ? "border-white/10 text-white hover:bg-white/5" : "border-gray-200 text-gray-500 hover:bg-gray-50"
                      )}
                    >
                      Cancel Batch
                    </button>
                    <button 
                      type="submit"
                      className="flex-1 py-4 text-white text-[10px] font-bold uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all shadow-xl flex items-center justify-center gap-2"
                      style={{ backgroundColor: brandColor }}
                    >
                      <Save size={14} />
                      Commit Changes
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Hidden Label for Printing */}
      <div className="hidden">
        <ProductLabel ref={labelRef} product={product} />
      </div>
    </div>
  );
}


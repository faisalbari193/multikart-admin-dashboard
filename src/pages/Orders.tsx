import React, { useState, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { formatCurrency, cn, formatDate } from '../lib/utils';
import { 
  Package, Truck, CheckCircle, Clock, XCircle, ChevronRight, 
  Search, Eye, MapPin, X, Phone, Mail, Navigation 
} from 'lucide-react';
import { updateOrderStatus, Order } from '../store/slices/orderSlice';
import { motion, AnimatePresence } from 'motion/react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for leaflet default marker icon
// @ts-ignore
import icon from 'leaflet/dist/images/marker-icon.png';
// @ts-ignore
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

export function Orders() {
  const orders = useSelector((state: RootState) => state.orders.items);
  const { theme, brandColor } = useSelector((state: RootState) => state.ui);
  const dispatch = useDispatch();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<Order | null>(null);
  const [trackingOrder, setTrackingOrder] = useState<Order | null>(null);

  const filteredOrders = useMemo(() => {
    return orders.filter(order => {
      const search = searchTerm.toLowerCase();
      return (
        order.id.toLowerCase().includes(search) ||
        (order.trackingNumber && order.trackingNumber.toLowerCase().includes(search)) ||
        order.customerName.toLowerCase().includes(search)
      );
    });
  }, [orders, searchTerm]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered': return <CheckCircle size={14} className="text-green-500" />;
      case 'processing': return <Truck size={14} className="text-blue-500" />;
      case 'pending': return <Clock size={14} className="text-yellow-500" />;
      case 'shipped': return <Package size={14} className="text-purple-500" />;
      case 'cancelled': return <XCircle size={14} className="text-red-500" />;
      default: return null;
    }
  };

  const handleStatusChange = (id: string, status: any) => {
    dispatch(updateOrderStatus({ id, status }));
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className={cn(
            "text-3xl font-bold tracking-tight uppercase italic serif transition-colors",
            theme === 'dark' ? "text-white" : "text-[#141414]"
          )}>Order Management</h1>
          <p className="text-sm text-gray-500 mt-1 font-mono tracking-tight uppercase">Track and fulfill customer orders globally.</p>
        </div>
        
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text"
            placeholder="Search by ID, Tracking, or Name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={cn(
              "w-full pl-10 pr-4 py-2.5 text-sm outline-none transition-all border",
              theme === 'dark' 
                ? "bg-white/5 border-white/10 focus:border-white/20 text-white" 
                : "bg-white border-[#E4E3E0] focus:border-[#141414]"
            )}
          />
        </div>
      </div>

      <div className={cn(
        "border transition-colors",
        theme === 'dark' ? "bg-[#1a1a1a] border-white/10" : "bg-white border-[#E4E3E0]"
      )}>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className={cn(
                "border-b transition-colors",
                theme === 'dark' ? "bg-black/40 border-white/10" : "bg-gray-50 border-[#E4E3E0]"
              )}>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-r border-[#E4E3E0]">Order Details</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-r border-[#E4E3E0]">Customer</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-r border-[#E4E3E0]">Total</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Status / Action</th>
              </tr>
            </thead>
            <tbody className={cn("divide-y", theme === 'dark' ? "divide-white/5 font-mono" : "divide-[#E4E3E0]")}>
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order) => (
                  <tr key={order.id} className={cn(
                    "group transition-colors",
                    theme === 'dark' ? "hover:bg-white/5" : "hover:bg-gray-50"
                  )}>
                    <td className={cn("px-6 py-6 border-r", theme === 'dark' ? "border-white/5" : "border-[#E4E3E0]")}>
                      <div className="flex flex-col">
                        <span className={cn("text-sm font-bold", theme === 'dark' ? "text-white" : "text-[#141414]")}>{order.id}</span>
                        <span className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter">Tracking: {order.trackingNumber}</span>
                        <span className="text-[10px] text-gray-400 uppercase font-mono mt-1">{formatDate(order.date)}</span>
                      </div>
                    </td>
                    <td className={cn("px-6 py-6 border-r", theme === 'dark' ? "border-white/5" : "border-[#E4E3E0]")}>
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className={cn(
                            "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border",
                            theme === 'dark' ? "bg-white/5 border-white/10 text-white/60" : "bg-gray-100 border-gray-200 text-gray-500"
                          )}>
                            {order.customerName[0]}
                          </div>
                          <span className={cn("text-sm font-medium", theme === 'dark' ? "text-white/80" : "text-[#141414]")}>{order.customerName}</span>
                        </div>
                        <button 
                          onClick={() => setSelectedCustomer(order)}
                          className="p-1.5 text-gray-400 hover:text-[#FF6321] hover:bg-orange-50 dark:hover:bg-white/5 rounded transition-all"
                          title="View Customer Details"
                        >
                          <Eye size={16} />
                        </button>
                      </div>
                    </td>
                    <td className={cn("px-6 py-6 border-r", theme === 'dark' ? "border-white/5" : "border-[#E4E3E0]")}>
                      <span className={cn("text-sm font-bold font-mono", theme === 'dark' ? "text-white" : "text-[#141414]")}>{formatCurrency(order.total)}</span>
                    </td>
                    <td className="px-6 py-6">
                      <div className="flex items-center gap-4">
                        <select 
                          value={order.status}
                          onChange={(e) => handleStatusChange(order.id, e.target.value)}
                          className={cn(
                            "px-3 py-1.5 text-[10px] font-bold uppercase rounded border-none outline-none cursor-pointer shadow-sm",
                            order.status === 'delivered' ? "bg-green-100 text-green-700" : 
                            order.status === 'processing' ? "bg-blue-100 text-blue-700" : 
                            order.status === 'pending' ? "bg-yellow-100 text-yellow-700" : 
                            order.status === 'shipped' ? "bg-purple-100 text-purple-700" : 
                            "bg-red-100 text-red-700"
                          )}
                        >
                          <option value="pending">Pending</option>
                          <option value="processing">Processing</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                        <button 
                          onClick={() => setTrackingOrder(order)}
                          className={cn(
                            "p-2 rounded-full transition-all flex items-center justify-center",
                            theme === 'dark' ? "bg-white/5 text-white/40 hover:bg-white/10 hover:text-[#FF6321]" : "bg-gray-100 text-gray-400 hover:bg-orange-50 hover:text-[#FF6321]"
                          )}
                          title="Track Live Location"
                        >
                          <MapPin size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center">
                    <p className="text-sm text-gray-500 font-mono italic">No orders found matching your search.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Details Modal */}
      <AnimatePresence>
        {selectedCustomer && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCustomer(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className={cn(
                "relative w-full max-w-md border shadow-2xl overflow-hidden transition-colors",
                theme === 'dark' ? "bg-[#1a1a1a] border-white/10" : "bg-white border-[#E4E3E0]"
              )}
            >
              <div className={cn("p-6 border-b flex items-center justify-between", theme === 'dark' ? "border-white/10" : "border-[#E4E3E0]")}>
                <h3 className={cn("text-lg font-bold uppercase italic serif", theme === 'dark' ? "text-white" : "text-[#141414]")}>Customer Profile</h3>
                <button onClick={() => setSelectedCustomer(null)} className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors">
                  <X size={20} />
                </button>
              </div>
              <div className="p-8 space-y-6">
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-400 to-[#FF6321] flex items-center justify-center text-2xl font-bold text-white shadow-lg">
                    {selectedCustomer.customerName[0]}
                  </div>
                  <div>
                    <h4 className={cn("text-xl font-bold", theme === 'dark' ? "text-white" : "text-[#141414]")}>{selectedCustomer.customerName}</h4>
                    <p className="text-xs text-gray-500 font-mono tracking-widest uppercase">Member since 2024</p>
                  </div>
                </div>

                <div className="space-y-4 pt-4">
                  <div className="flex items-center gap-4 group">
                    <div className={cn("p-2.5 rounded transition-colors bg-white/5", theme === 'dark' ? "text-white/40" : "text-gray-400")}>
                      <Mail size={18} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-0.5">Email Address</p>
                      <p className={cn("text-sm font-bold", theme === 'dark' ? "text-white/80" : "text-gray-800")}>{selectedCustomer.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 group">
                    <div className={cn("p-2.5 rounded transition-colors bg-white/5", theme === 'dark' ? "text-white/40" : "text-gray-400")}>
                      <Phone size={18} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-0.5">Phone Number</p>
                      <p className={cn("text-sm font-bold", theme === 'dark' ? "text-white/80" : "text-gray-800")}>{selectedCustomer.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 group">
                    <div className={cn("p-2.5 rounded transition-colors bg-white/5", theme === 'dark' ? "text-white/40" : "text-gray-400")}>
                      <MapPin size={18} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-0.5">Delivery Address</p>
                      <p className={cn("text-sm font-bold leading-relaxed", theme === 'dark' ? "text-white/80" : "text-gray-800")}>
                        {selectedCustomer.address}
                      </p>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => setSelectedCustomer(null)}
                  className="w-full py-4 text-white text-[10px] font-bold uppercase tracking-widest hover:brightness-110 transition-all mt-4 shadow-xl"
                  style={{ backgroundColor: brandColor }}
                >
                  Close Profile
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Live Tracking Modal */}
      <AnimatePresence>
        {trackingOrder && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setTrackingOrder(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={cn(
                "relative w-full max-w-4xl h-[600px] border shadow-2xl overflow-hidden flex flex-col transition-colors",
                theme === 'dark' ? "bg-[#1a1a1a] border-white/10" : "bg-white border-[#E4E3E0]"
              )}
            >
              <div className={cn("p-6 border-b flex items-center justify-between", theme === 'dark' ? "border-white/10" : "border-[#E4E3E0]")}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded bg-[#FF6321]/10 text-[#FF6321] flex items-center justify-center">
                    <Navigation className="animate-pulse" size={20} />
                  </div>
                  <div>
                    <h3 className={cn("text-lg font-bold uppercase italic serif", theme === 'dark' ? "text-white" : "text-[#141414]")}>Live Asset Tracking</h3>
                    <p className="text-[10px] text-gray-400 font-mono tracking-widest flex items-center gap-2">
                       <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping" />
                       REAL-TIME TELEMETRY ACTIVE
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right mr-4 hidden md:block">
                    <p className="text-[8px] font-bold uppercase text-gray-400 tracking-widest">Tracking Number</p>
                    <p className={cn("text-xs font-bold font-mono", theme === 'dark' ? "text-white" : "text-black")}>{trackingOrder.trackingNumber}</p>
                  </div>
                  <button onClick={() => setTrackingOrder(null)} className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors">
                    <X size={20} />
                  </button>
                </div>
              </div>

              <div className="flex-1 relative z-0">
                <MapContainer 
                  center={[trackingOrder.currentLocation?.lat || 23.6850, trackingOrder.currentLocation?.lng || 90.3563] as [number, number]} 
                  zoom={12} 
                  style={{ height: '100%', width: '100%' }}
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url={theme === 'dark' 
                      ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                      : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"}
                  />
                  {trackingOrder.currentLocation && (
                    <Marker position={[trackingOrder.currentLocation.lat, trackingOrder.currentLocation.lng] as [number, number]}>
                      <Popup>
                        <div className="font-mono text-[10px] space-y-1">
                          <p className="font-bold text-black uppercase">Current Location</p>
                          <p className="text-gray-500 uppercase">{trackingOrder.currentLocation.thana}, {trackingOrder.currentLocation.district}</p>
                          <p className="text-gray-400 uppercase text-[8px]">{trackingOrder.currentLocation.city}, Bangladesh</p>
                          <p className="text-[#FF6321] font-bold">ETA: 45 MIN</p>
                        </div>
                      </Popup>
                    </Marker>
                  )}
                </MapContainer>

                <div className="absolute bottom-6 left-6 z-[1000] space-y-3 max-w-[280px]">
                  <div className={cn(
                    "p-4 border shadow-2xl backdrop-blur-md transition-all",
                    theme === 'dark' ? "bg-black/80 border-white/10 text-white" : "bg-white/90 border-[#E4E3E0] text-[#141414]"
                  )}>
                    <div className="flex items-center gap-3 mb-3 border-b pb-2 border-inherit opacity-80">
                      <Truck size={16} className="text-[#FF6321]" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">Active Dispatch Details</span>
                    </div>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-[9px] text-gray-400 font-bold uppercase">Destination</span>
                        <span className="text-[10px] font-bold uppercase text-right leading-tight max-w-[150px]">{trackingOrder.address}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[9px] text-gray-400 font-bold uppercase">Status</span>
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 bg-green-500/10 text-green-500 border border-green-500/20">In Transit</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[9px] text-gray-400 font-bold uppercase">Carrier</span>
                        <span className="text-[10px] font-bold font-mono">{trackingOrder.currentLocation?.carrierName || 'GLOBAL_LOGISTICS_X'}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, History, Package, Users, AlertCircle, ShoppingCart } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { closeActivityModal } from '../../store/slices/uiSlice';
import { cn } from '../../lib/utils';

export function ActivityModal() {
  const { isActivityModalOpen: isOpen, theme, brandColor } = useSelector((state: RootState) => state.ui);
  const notifications = useSelector((state: RootState) => state.notifications.items);
  const dispatch = useDispatch();

  const getIcon = (type: string) => {
    switch (type) {
      case 'order': return <ShoppingCart size={18} className="text-blue-500" />;
      case 'user': return <Users size={18} className="text-green-500" />;
      case 'stock': return <AlertCircle size={18} className="text-red-500" />;
      default: return <Package size={18} className="text-gray-500" />;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => dispatch(closeActivityModal())}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className={cn(
              "relative w-full max-w-2xl border shadow-2xl overflow-hidden flex flex-col max-h-[80vh] transition-colors duration-300",
              theme === 'dark' ? "bg-[#141414] border-white/10" : "bg-white border-[#E4E3E0]"
            )}
          >
            <div className={cn("p-8 border-b flex items-center justify-between", theme === 'dark' ? "bg-black border-white/10" : "bg-[#141414] text-white")}>
              <div className="flex items-center gap-4">
                <div 
                  className="w-10 h-10 rounded flex items-center justify-center transition-colors duration-300"
                  style={{ backgroundColor: brandColor }}
                >
                  <History size={20} className="text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold uppercase italic serif tracking-tight text-white">Global Activity Log</h2>
                  <p className="text-[10px] text-white/40 font-mono uppercase tracking-widest mt-0.5">Real-time system audit</p>
                </div>
              </div>
              <button 
                onClick={() => dispatch(closeActivityModal())}
                className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/60 hover:text-white"
              >
                <X size={24} />
              </button>
            </div>

            <div className={cn("flex-1 overflow-y-auto p-0 divide-y", theme === 'dark' ? "divide-white/5" : "divide-[#E4E3E0]")}>
              {notifications.map((activity, idx) => (
                <div key={activity.id} className={cn(
                  "p-8 transition-colors group flex items-start gap-6",
                  theme === 'dark' ? "hover:bg-white/5" : "hover:bg-gray-50"
                )}>
                  <div className="text-xs font-mono text-gray-400 w-24 pt-1 uppercase">
                    {activity.time}
                  </div>
                  
                  <div className="relative">
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center transition-colors shadow-sm border",
                      theme === 'dark' ? "bg-black border-white/10 group-hover:border-white/20" : "bg-white border-[#E4E3E0] group-hover:border-black"
                    )}
                    style={{ borderColor: theme === 'light' ? undefined : undefined }}
                    >
                      {getIcon(activity.type)}
                    </div>
                    {idx < notifications.length - 1 && (
                      <div className={cn("absolute top-10 left-1/2 -translate-x-1/2 w-px h-16", theme === 'dark' ? "bg-white/5" : "bg-gray-100")} />
                    )}
                  </div>

                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                       <span className={cn(
                         "px-2 py-0.5 text-[8px] font-bold uppercase rounded",
                         activity.type === 'order' ? "bg-blue-50/10 text-blue-400" :
                         activity.type === 'stock' ? "bg-red-50/10 text-red-400" :
                         "bg-gray-100/10 text-gray-400"
                       )}>
                         {activity.type}
                       </span>
                       <h3 className={cn("text-sm font-bold", theme === 'dark' ? "text-white" : "text-[#141414]")}>{activity.title}</h3>
                    </div>
                    <p className="text-xs text-gray-500 leading-relaxed font-mono">
                      {activity.message}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className={cn("p-6 border-t flex items-center justify-between", theme === 'dark' ? "bg-black border-white/10" : "bg-gray-50 border-[#E4E3E0]")}>
              <p className="text-[10px] text-gray-400 font-mono italic">Showing {notifications.length} recent system events</p>
              <button 
                onClick={() => dispatch(closeActivityModal())}
                className="px-6 py-2 text-white text-[10px] font-bold uppercase tracking-widest hover:brightness-110 transition-all font-mono"
                style={{ backgroundColor: brandColor }}
              >
                Close Audit
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

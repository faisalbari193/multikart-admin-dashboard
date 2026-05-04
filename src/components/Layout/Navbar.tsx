import React, { useState, useRef, useEffect } from 'react';
import { Bell, Search, User, Check, Package, Users, Settings as SettingsIcon, AlertCircle, Menu } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import { markAllAsRead, markAsRead } from '../../store/slices/notificationSlice';
import { toggleRightSidebar, openActivityModal, openProfileModal } from '../../store/slices/uiSlice';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export function Navbar() {
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const notifications = useSelector((state: RootState) => state.notifications.items);
  const { isRightSidebarOpen, theme, brandColor } = useSelector((state: RootState) => state.ui);
  const currentUser = useSelector((state: RootState) => state.users.currentUser);
  const unreadCount = notifications.filter(n => !n.isRead).length;
  const dispatch = useDispatch();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsNotificationOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getIcon = (type: string) => {
    switch (type) {
      case 'order': return <Package size={14} className="text-blue-500" />;
      case 'user': return <Users size={14} className="text-green-500" />;
      case 'stock': return <AlertCircle size={14} className="text-red-500" />;
      default: return <SettingsIcon size={14} className="text-gray-500" />;
    }
  };

  return (
    <header className={cn(
      "h-16 flex items-center justify-between px-8 relative z-50 transition-colors duration-300",
      theme === 'dark' ? "bg-black/80 backdrop-blur-md border-b border-white/5 text-white" : "bg-white border-b border-[#E4E3E0]"
    )}>
      <div className="flex items-center gap-4">
        {/* Search bar removed per user request */}
      </div>

      <div className="flex items-center gap-6">
        <div className="relative" ref={dropdownRef}>
          <button 
            onClick={() => setIsNotificationOpen(!isNotificationOpen)}
            className={cn(
              "relative text-gray-500 transition-colors p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/5",
              isNotificationOpen && "bg-gray-100 text-[#141414] dark:bg-white/10 dark:text-white"
            )}
          >
            <Bell size={20} className={cn(theme === 'dark' && "text-white/60")} />
            {unreadCount > 0 && (
              <span 
                className="absolute top-1 right-1 w-4 h-4 text-white text-[10px] flex items-center justify-center rounded-full leading-none font-bold"
                style={{ backgroundColor: brandColor }}
              >
                {unreadCount}
              </span>
            )}
          </button>

          <AnimatePresence>
            {isNotificationOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className={cn(
                  "absolute right-0 mt-2 w-80 shadow-xl overflow-hidden border",
                  theme === 'dark' ? "bg-[#141414] border-white/10" : "bg-white border-[#E4E3E0]"
                )}
              >
                <div className={cn("p-4 border-b flex items-center justify-between", theme === 'dark' ? "bg-black border-white/10" : "bg-gray-50 border-[#E4E3E0]")}>
                  <h3 className={cn("text-xs font-bold uppercase tracking-widest", theme === 'dark' ? "text-white/40" : "text-[#141414]")}>Notifications</h3>
                  <button 
                    onClick={() => dispatch(markAllAsRead())}
                    className="text-[10px] font-bold hover:underline uppercase italic serif"
                    style={{ color: brandColor }}
                  >
                    Mark all as read
                  </button>
                </div>

                <div className={cn("max-h-[400px] overflow-y-auto divide-y", theme === 'dark' ? "divide-white/5" : "divide-[#E4E3E0]")}>
                  {notifications.length > 0 ? (
                    notifications.map((notification) => (
                      <div 
                        key={notification.id}
                        onClick={() => dispatch(markAsRead(notification.id))}
                        className={cn(
                          "p-4 transition-colors cursor-pointer group flex items-start gap-3",
                          theme === 'dark' 
                            ? (notification.isRead ? "hover:bg-white/5" : "bg-white/5 hover:bg-white/10") 
                            : (notification.isRead ? "hover:bg-gray-50" : "bg-orange-50/30 hover:bg-orange-50/50")
                        )}
                      >
                        <div className={cn(
                          "p-2 rounded flex-shrink-0",
                          !notification.isRead 
                            ? (theme === 'dark' ? "bg-white/10" : "bg-white border border-orange-100 shadow-sm") 
                            : (theme === 'dark' ? "bg-black" : "bg-gray-100")
                        )}>
                          {getIcon(notification.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <p className={cn(
                              "text-xs leading-none", 
                              !notification.isRead 
                                ? (theme === 'dark' ? "font-bold text-white" : "font-bold text-[#141414]") 
                                : "text-gray-500"
                            )}>
                              {notification.title}
                            </p>
                            {!notification.isRead && (
                              <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: brandColor }} />
                            )}
                          </div>
                          <p className="text-[10px] text-gray-500 leading-relaxed mb-1 line-clamp-2">
                            {notification.message}
                          </p>
                          <span className="text-[9px] text-gray-400 font-mono uppercase italic">{notification.time}</span>
                        </div>
                        {notification.isRead && (
                          <Check size={12} className="text-gray-300 mt-1" />
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="p-8 text-center">
                      <p className="text-xs text-gray-500 font-mono italic">No notifications found.</p>
                    </div>
                  )}
                </div>

                <div className={cn("p-3 border-t text-center", theme === 'dark' ? "bg-black border-white/10" : "bg-gray-50 border-[#E4E3E0]")}>
                  <button 
                    onClick={() => {
                      setIsNotificationOpen(false);
                      dispatch(openActivityModal());
                    }}
                    className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-colors"
                  >
                    View All Activity
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className={cn("flex items-center gap-3 pl-6 border-l", theme === 'dark' ? "border-white/10" : "border-gray-200")}>
          <button 
            onClick={() => dispatch(toggleRightSidebar())}
            className={cn(
              "text-gray-500 transition-all p-2 rounded-full mr-2",
              isRightSidebarOpen 
                ? (theme === 'dark' ? "bg-white/10 text-white" : "bg-orange-100 text-[#FF6321]") 
                : "hover:bg-gray-100 dark:hover:bg-white/5"
            )}
            style={{ 
              color: isRightSidebarOpen ? brandColor : undefined,
            }}
          >
            <SettingsIcon size={20} className={cn("transition-transform duration-300", isRightSidebarOpen && "rotate-90")} />
          </button>
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => dispatch(openProfileModal())}
          >
            <div className="text-right">
              <p className={cn("text-sm font-bold group-hover:underline", theme === 'dark' ? "text-white" : "text-[#141414]")}>
                {currentUser?.name || 'Admin User'}
              </p>
              <p className="text-xs text-gray-500">{currentUser?.role === 'admin' ? 'Super Admin' : currentUser?.role || 'User'}</p>
            </div>
            <div className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center border transition-all group-hover:scale-105",
              theme === 'dark' ? "bg-white/5 border-white/10" : "bg-gray-100 border-gray-200"
            )}>
              <User size={20} className="text-gray-500" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

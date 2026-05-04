import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Settings, Moon, Sun, Palette, Layout as LayoutIcon } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { closeRightSidebar, setTheme, setLayout, setBrandColor } from '../../store/slices/uiSlice';
import { cn } from '../../lib/utils';

export function RightSidebar() {
  const { isRightSidebarOpen, theme, layout, brandColor } = useSelector((state: RootState) => state.ui);
  const dispatch = useDispatch();

  const brandColors = ['#FF6321', '#3262FF', '#22C55E', '#141414', '#9333EA', '#E11D48'];
  const layouts: Array<{ id: 'default' | 'compact' | 'enterprise'; label: string }> = [
    { id: 'default', label: 'Default Modern' },
    { id: 'compact', label: 'Compact Grid' },
    { id: 'enterprise', label: 'Enterprise List' }
  ];

  const handleSave = () => {
    const config = { theme, layout, brandColor };
    localStorage.setItem('multikart_config', JSON.stringify(config));
    dispatch(closeRightSidebar());
  };

  return (
    <AnimatePresence>
      {isRightSidebarOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleSave}
            className="fixed inset-0 bg-[#00000040] backdrop-blur-sm z-[60]"
          />

          {/* Sidebar Content */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className={cn(
              "fixed top-0 right-0 h-full w-80 shadow-2xl z-[70] border-l flex flex-col transition-colors duration-300",
              theme === 'dark' ? "bg-[#141414] border-white/10" : "bg-white border-[#E4E3E0]"
            )}
          >
            <div className={cn(
              "p-6 border-b flex items-center justify-between",
              theme === 'dark' ? "bg-black border-white/10" : "bg-black border-[#E4E3E0]"
            )}>
              <div className="flex items-center gap-3">
                <Settings size={18} style={{ color: brandColor }} />
                <h2 className="text-sm font-bold uppercase tracking-widest italic serif text-white">System Config</h2>
              </div>
              <button 
                onClick={handleSave}
                className="p-1 hover:bg-white/10 rounded-full transition-colors text-white/60 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-8">
              {/* Appearance Section */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <Palette size={16} style={{ color: brandColor }} />
                  <h3 className={cn("text-[10px] font-bold uppercase tracking-widest", theme === 'dark' ? "text-white/40" : "text-gray-400")}>Appearance Mode</h3>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={() => dispatch(setTheme('light'))}
                    className={cn(
                      "flex flex-col items-center gap-2 p-4 transition-all border-2",
                      theme === 'light' 
                        ? "bg-orange-50/50 border-[#FF6321]" 
                        : "bg-gray-50 border-transparent hover:border-gray-200"
                    )}
                    style={{ borderColor: theme === 'light' ? brandColor : undefined }}
                  >
                    <Sun size={20} style={{ color: theme === 'light' ? brandColor : '#9CA3AF' }} />
                    <span className={cn("text-[10px] font-bold uppercase tracking-widest", theme === 'light' ? "text-[#141414]" : "text-gray-400")}>Light</span>
                  </button>
                  <button 
                    onClick={() => dispatch(setTheme('dark'))}
                    className={cn(
                      "flex flex-col items-center gap-2 p-4 transition-all border-2",
                      theme === 'dark' 
                        ? "bg-white/5 border-[#FF6321]" 
                        : "bg-gray-50 border-transparent hover:border-gray-200"
                    )}
                    style={{ borderColor: theme === 'dark' ? brandColor : undefined }}
                  >
                    <Moon size={20} style={{ color: theme === 'dark' ? brandColor : '#9CA3AF' }} />
                    <span className={cn("text-[10px] font-bold uppercase tracking-widest", theme === 'dark' ? "text-white" : "text-gray-400")}>Dark</span>
                  </button>
                </div>
              </div>

              {/* Layout Presets */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <LayoutIcon size={16} style={{ color: brandColor }} />
                  <h3 className={cn("text-[10px] font-bold uppercase tracking-widest", theme === 'dark' ? "text-white/40" : "text-gray-400")}>Layout Preset</h3>
                </div>
                <div className="space-y-3">
                  {layouts.map((l) => (
                    <button 
                      key={l.id}
                      onClick={() => dispatch(setLayout(l.id))}
                      className={cn(
                        "w-full text-left p-4 border-2 transition-all text-xs font-bold uppercase tracking-widest",
                        layout === l.id 
                          ? "bg-[#141414] text-white" 
                          : theme === 'dark' ? "border-white/5 text-white/40 hover:border-white/20" : "border-gray-100 text-gray-400 hover:border-gray-200"
                      )}
                      style={{ 
                        borderColor: layout === l.id ? brandColor : undefined,
                        backgroundColor: layout === l.id ? brandColor : undefined
                      }}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Theme Colors */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                   <div className="w-4 h-4 rounded-full" style={{ backgroundColor: brandColor }} />
                   <h3 className={cn("text-[10px] font-bold uppercase tracking-widest", theme === 'dark' ? "text-white/40" : "text-gray-400")}>Brand Color</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {brandColors.map((color) => (
                    <button 
                      key={color}
                      onClick={() => dispatch(setBrandColor(color))}
                      style={{ backgroundColor: color }}
                      className={cn(
                        "w-8 h-8 rounded-full border-2 transition-transform hover:scale-110",
                        brandColor === color 
                          ? (theme === 'dark' ? "border-white" : "border-black") 
                          : "border-transparent shadow-sm"
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className={cn("p-6 border-t font-mono", theme === 'dark' ? "bg-black/50 border-white/5" : "bg-gray-50 border-[#E4E3E0]")}>
              <button 
                onClick={handleSave}
                className="w-full py-4 text-white text-xs font-bold uppercase tracking-widest hover:brightness-110 transition-all active:scale-95 shadow-lg"
                style={{ backgroundColor: brandColor }}
              >
                Save Configuration
              </button>
              <p className="text-[9px] text-gray-400 text-center mt-4 uppercase italic">Config v2.5 • {theme}/{layout}</p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

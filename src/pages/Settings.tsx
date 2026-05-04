import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { setBrandColor, toggleTheme } from '../store/slices/uiSlice';
import { toggle2FA, toggleNotification, terminateSession, terminateAllSessions } from '../store/slices/configSlice';
import { cn } from '../lib/utils';
import { 
  Settings as SettingsIcon, 
  Palette, 
  Globe, 
  Shield, 
  Bell, 
  Smartphone, 
  Save, 
  Moon, 
  Sun,
  Monitor,
  Lock,
  Mail,
  Zap,
  Layout as LayoutIcon,
  Database,
  X,
  LogOut,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'react-hot-toast';

export function Settings() {
  const { theme, brandColor } = useSelector((state: RootState) => state.ui);
  const { twoFactorEnabled, notifications, activeSessions } = useSelector((state: RootState) => state.config);
  const dispatch = useDispatch();
  
  const [activeTab, setActiveTab] = useState('general');
  const [storeName, setStoreName] = useState('Multikart Global');
  const [email, setEmail] = useState('admin@multikart.com');
  const [currency, setCurrency] = useState('USD');
  const [timezone, setTimezone] = useState('UTC+6 (Dhaka)');
  const [isSessionsModalOpen, setIsSessionsModalOpen] = useState(false);

  const handleSave = () => {
    toast.success('Configuration Synchronized', {
      style: {
        background: theme === 'dark' ? '#1a1a1a' : '#fff',
        color: theme === 'dark' ? '#fff' : '#141414',
        fontSize: '10px',
        textTransform: 'uppercase',
        fontWeight: 'bold',
        border: theme === 'dark' ? '1px solid rgba(255,255,255,0.1)' : '1px solid #E4E3E0'
      }
    });
  };

  const handleTerminateAll = () => {
    toast.error('Global Session Termination Initiated...');
    dispatch(terminateAllSessions());
    setTimeout(() => {
      window.location.href = '/login'; // Force logout by redirecting to login
    }, 1500);
  };

  const handleWipeCache = () => {
    toast.loading('Purging Cache Manifest...', { duration: 2000 });
    setTimeout(() => {
      toast.success('Cache Synchronized');
      // In a real app, you might do: localStorage.clear(); window.location.reload();
    }, 2000);
  };

  const checkMobileBridge = () => {
    toast.promise(
      new Promise((resolve) => setTimeout(resolve, 1500)),
      {
        loading: 'Pinging Mobile API Bridge...',
        success: 'Bridge Status: OPTIMAL',
        error: 'Bridge Connectivity Failed'
      }
    );
  };

  const tabs = [
    { id: 'general', label: 'General', icon: Globe },
    { id: 'branding', label: 'Branding & UI', icon: Palette },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'notifications', label: 'Alerts', icon: Bell },
    { id: 'advanced', label: 'Advanced', icon: Database },
  ];

  return (
    <div className="space-y-8 pb-20">
      <div className="flex justify-between items-center">
        <div>
          <h1 className={cn(
            "text-3xl font-bold tracking-tight uppercase italic serif",
            theme === 'dark' ? "text-white" : "text-[#141414]"
          )}>System Configuration</h1>
          <p className="text-sm text-gray-500 mt-1 font-mono uppercase tracking-tight">Modify core engine parameters and visual aesthetics</p>
        </div>
        <button 
          onClick={handleSave}
          className="flex items-center gap-2 px-6 py-3 text-white text-[10px] font-bold uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all shadow-xl"
          style={{ backgroundColor: brandColor }}
        >
          <Save size={16} />
          Commit Changes
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Navigation Sidebar */}
        <div className="w-full lg:w-64 flex flex-row lg:flex-col gap-2 overflow-x-auto pb-4 lg:pb-0 scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-3 px-5 py-4 text-[10px] font-bold uppercase tracking-widest transition-all text-left whitespace-nowrap",
                activeTab === tab.id 
                  ? (theme === 'dark' ? "bg-white/10 text-white border-l-2 border-[#FF6321]" : "bg-white border-l-2 border-[#FF6321] text-[#141414] shadow-sm")
                  : (theme === 'dark' ? "text-gray-500 hover:text-white" : "text-gray-400 hover:text-gray-600")
              )}
            >
              <tab.icon size={16} className={activeTab === tab.id ? "text-[#FF6321]" : ""} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className={cn(
              "p-8 border transition-all h-full",
              theme === 'dark' ? "bg-[#1a1a1a] border-white/10" : "bg-white border-[#E4E3E0]"
            )}
          >
            {activeTab === 'general' && (
              <div className="space-y-8">
                <div className="border-b pb-6 border-inherit">
                  <h2 className={cn("text-lg font-bold uppercase italic serif", theme === 'dark' ? "text-white" : "text-[#141414]")}>Global Settings</h2>
                  <p className="text-[10px] text-gray-400 font-mono tracking-widest mt-1">CORE IDENTITY PARAMETERS</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Store Registry Name</label>
                    <div className="relative">
                      <LayoutIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-[#FF6321]" size={16} />
                      <input 
                        type="text" 
                        value={storeName}
                        onChange={(e) => setStoreName(e.target.value)}
                        className={cn(
                          "w-full pl-12 pr-4 py-3 text-sm font-bold border outline-none transition-all",
                          theme === 'dark' ? "bg-white/5 border-white/10 text-white focus:bg-white/10" : "bg-gray-50 border-gray-100 focus:bg-white focus:border-black"
                        )}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Administrative Email</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#FF6321]" size={16} />
                      <input 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={cn(
                          "w-full pl-12 pr-4 py-3 text-sm font-bold border outline-none transition-all",
                          theme === 'dark' ? "bg-white/5 border-white/10 text-white focus:bg-white/10" : "bg-gray-50 border-gray-100 focus:bg-white focus:border-black"
                        )}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Transactional Currency</label>
                    <select 
                      value={currency}
                      onChange={(e) => setCurrency(e.target.value)}
                      className={cn(
                        "w-full px-4 py-3 text-sm font-bold border outline-none cursor-pointer transition-all",
                        theme === 'dark' ? "bg-white/5 border-white/10 text-white" : "bg-gray-50 border-gray-100"
                      )}
                    >
                      <option value="USD">USD - US Dollar</option>
                      <option value="BDT">BDT - Bangladesh Taka</option>
                      <option value="EUR">EUR - Euro</option>
                      <option value="GBP">GBP - British Pound</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Temporal Zone</label>
                    <select 
                      value={timezone}
                      onChange={(e) => setTimezone(e.target.value)}
                      className={cn(
                        "w-full px-4 py-3 text-sm font-bold border outline-none cursor-pointer transition-all",
                        theme === 'dark' ? "bg-white/5 border-white/10 text-white" : "bg-gray-50 border-gray-100"
                      )}
                    >
                      <option value="UTC+6 (Dhaka)">UTC+6 (Dhaka, Bangladesh)</option>
                      <option value="UTC+0 (London)">UTC+0 (London, UK)</option>
                      <option value="UTC-5 (New York)">UTC-5 (New York, USA)</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'branding' && (
              <div className="space-y-8">
                <div className="border-b pb-6 border-inherit">
                  <h2 className={cn("text-lg font-bold uppercase italic serif", theme === 'dark' ? "text-white" : "text-[#141414]")}>Visual Identity</h2>
                  <p className="text-[10px] text-gray-400 font-mono tracking-widest mt-1">AESTHETIC & THEME CONTROLS</p>
                </div>

                <div className="space-y-6">
                  <div className="space-y-4">
                    <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">System Interface Theme</label>
                    <div className="flex gap-4">
                      <button 
                        onClick={() => theme === 'dark' && dispatch(toggleTheme())}
                        className={cn(
                          "flex-1 p-6 border flex flex-col items-center gap-4 transition-all group",
                          theme === 'light' 
                            ? "bg-[#FF6321] border-[#FF6321] text-white shadow-xl" 
                            : "bg-white/5 border-white/10 text-gray-500 hover:border-white/20"
                        )}
                      >
                        <Sun size={32} className={cn("transition-transform group-hover:rotate-45", theme === 'light' ? "text-white" : "text-gray-600")} />
                        <span className="text-xs font-bold uppercase tracking-widest">Day Mode</span>
                      </button>
                      <button 
                        onClick={() => theme === 'light' && dispatch(toggleTheme())}
                        className={cn(
                          "flex-1 p-6 border flex flex-col items-center gap-4 transition-all group",
                          theme === 'dark' 
                            ? "bg-[#FF6321] border-[#FF6321] text-white shadow-xl" 
                            : "bg-[#141414] border-black text-gray-600 hover:text-gray-400"
                        )}
                      >
                        <Moon size={32} className={cn("transition-transform group-hover:-rotate-12", theme === 'dark' ? "text-white" : "text-gray-600")} />
                        <span className="text-xs font-bold uppercase tracking-widest">Night Mode</span>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Brand Accent Color</label>
                    <div className="flex items-center gap-6 p-6 bg-black/5 dark:bg-white/5 rounded">
                      <div 
                        className="w-16 h-16 rounded shadow-inner"
                        style={{ backgroundColor: brandColor }}
                      />
                      <div className="flex-1 space-y-2">
                        <input 
                          type="color"
                          value={brandColor}
                          onChange={(e) => dispatch(setBrandColor(e.target.value))}
                          className="w-full h-8 cursor-pointer rounded overflow-hidden border-none"
                        />
                        <div className="flex items-center justify-between">
                          <p className="text-[10px] font-mono text-gray-500 uppercase">HEX: {brandColor}</p>
                          <button 
                            onClick={() => dispatch(setBrandColor('#FF6321'))}
                            className="text-[8px] font-bold uppercase underline text-[#FF6321]"
                          >
                            Reset Default
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="space-y-8">
                <div className="border-b pb-6 border-inherit">
                  <h2 className={cn("text-lg font-bold uppercase italic serif", theme === 'dark' ? "text-white" : "text-[#141414]")}>Security Protocols</h2>
                  <p className="text-[10px] text-gray-400 font-mono tracking-widest mt-1">ACCESS CONTROL & PRIVACY</p>
                </div>

                <div className="space-y-6">
                  <div 
                    onClick={() => {
                      dispatch(toggle2FA());
                      toast.success(twoFactorEnabled ? '2FA Deactivated' : '2FA Protection Enabled');
                    }}
                    className={cn(
                      "p-6 border flex items-center justify-between group cursor-pointer transition-all",
                      theme === 'dark' ? "bg-white/5 border-white/5 hover:bg-white/10" : "bg-gray-50 border-gray-100 hover:bg-white hover:shadow-md"
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "p-2 rounded transition-colors",
                        twoFactorEnabled ? "bg-green-500/10 text-green-500" : "bg-blue-500/10 text-blue-500"
                      )}>
                        <Lock size={18} />
                      </div>
                      <div>
                        <h4 className={cn("text-xs font-bold uppercase", theme === 'dark' ? "text-white" : "text-[#141414]")}>
                          Two-Factor Authentication
                          {twoFactorEnabled && <span className="ml-2 text-[8px] bg-green-500 text-white px-1.5 py-0.5 rounded">ACTIVE</span>}
                        </h4>
                        <p className="text-[10px] text-gray-500 font-mono">ENHANCE ACCOUNT ENTROPY</p>
                      </div>
                    </div>
                    <div className={cn(
                      "w-10 h-5 rounded-full relative transition-colors",
                      twoFactorEnabled ? "bg-green-500" : "bg-gray-200 dark:bg-white/10"
                    )}>
                      <motion.div 
                        animate={{ x: twoFactorEnabled ? 20 : 0 }}
                        className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full shadow-sm" 
                      />
                    </div>
                  </div>

                  <div className={cn(
                    "p-6 border flex items-center justify-between group transition-all",
                    theme === 'dark' ? "bg-white/5 border-white/5" : "bg-gray-50 border-gray-100"
                  )}>
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-purple-500/10 text-purple-500 rounded">
                        <Monitor size={18} />
                      </div>
                      <div>
                        <h4 className={cn("text-xs font-bold uppercase", theme === 'dark' ? "text-white" : "text-[#141414]")}>Session Management</h4>
                        <p className="text-[10px] text-gray-500 font-mono italic">{activeSessions.length} Devices Currently Authenticated</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setIsSessionsModalOpen(true)}
                      className="text-[9px] font-bold uppercase text-[#FF6321] hover:underline"
                    >
                      View Active Sessions
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="space-y-8">
                <div className="border-b pb-6 border-inherit">
                  <h2 className={cn("text-lg font-bold uppercase italic serif", theme === 'dark' ? "text-white" : "text-[#141414]")}>Alert Strategy</h2>
                  <p className="text-[10px] text-gray-400 font-mono tracking-widest mt-1">TELEMETRY & MESSAGING</p>
                </div>

                <div className="space-y-4">
                  {[
                    { id: 'orderAlerts', label: 'Order Fulfillment Alerts', desc: 'Notify when new transactions are logged.' },
                    { id: 'securityThreats', label: 'Security Threat Detection', desc: 'Alert on suspicious login attempts.' },
                    { id: 'inventoryThreshold', label: 'Inventory Critical Threshold', desc: 'Warn when stock hits velocity floor.' },
                    { id: 'weeklyReports', label: 'Weekly Performance Reports', desc: 'Synthesized data analysis via email.' }
                  ].map((item) => (
                    <div 
                      key={item.id} 
                      onClick={() => dispatch(toggleNotification(item.id as any))}
                      className={cn(
                        "p-4 border flex items-center justify-between cursor-pointer group transition-all",
                        theme === 'dark' ? "border-white/5 hover:bg-white/5" : "border-gray-50 hover:bg-gray-50"
                      )}
                    >
                      <div>
                        <h5 className={cn("text-xs font-bold uppercase", theme === 'dark' ? "text-white/80" : "text-[#141414]")}>{item.label}</h5>
                        <p className="text-[10px] text-gray-500 font-mono uppercase tracking-tighter">{item.desc}</p>
                      </div>
                      <div className={cn(
                        "w-10 h-5 rounded-full relative transition-all duration-300 flex items-center",
                        notifications[item.id as keyof typeof notifications] 
                          ? "bg-[#FF6321] shadow-lg shadow-orange-500/20" 
                          : "bg-red-500/20 border border-red-500/30"
                      )}>
                        <motion.div 
                          animate={{ 
                            x: notifications[item.id as keyof typeof notifications] ? 20 : 2,
                            backgroundColor: notifications[item.id as keyof typeof notifications] ? "#fff" : "#ef4444"
                          }}
                          className="w-3 h-3 rounded-full shadow-sm flex items-center justify-center overflow-hidden"
                        >
                          {!notifications[item.id as keyof typeof notifications] && (
                            <X className="text-white bg-red-600 w-full h-full p-0.5" size={8} />
                          )}
                          {notifications[item.id as keyof typeof notifications] && (
                            <CheckCircle2 className="text-[#FF6321] w-full h-full p-0.5" size={8} />
                          )}
                        </motion.div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'advanced' && (
              <div className="space-y-8">
                <div className="border-b pb-6 border-inherit">
                  <h2 className={cn("text-lg font-bold uppercase italic serif", theme === 'dark' ? "text-white" : "text-[#141414]")}>Engine Calibration</h2>
                  <p className="text-[10px] text-gray-400 font-mono tracking-widest mt-1">DEVELOPER & DEEP SYSTEM ACCESS</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button 
                    onClick={handleWipeCache}
                    className={cn(
                    "p-6 border flex flex-col items-center gap-3 transition-all group",
                    theme === 'dark' ? "bg-red-500/5 border-red-500/20 text-red-500 hover:bg-red-500/10" : "bg-red-50 border-red-100 text-red-600 hover:bg-red-100"
                  )}>
                    <Zap size={24} className="group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-center">Wipe Cache & Refresh Manifest</span>
                  </button>
                  <button 
                    onClick={checkMobileBridge}
                    className={cn(
                    "p-6 border flex flex-col items-center gap-3 transition-all group",
                    theme === 'dark' ? "bg-white/5 border-white/10 text-white/40 hover:bg-white/10" : "bg-gray-50 border-gray-200 text-gray-400 hover:bg-white"
                  )}>
                    <Smartphone size={24} className="group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-center">Mobile API Bridge Status</span>
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Sessions Modal */}
      <AnimatePresence>
        {isSessionsModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSessionsModalOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className={cn(
                "relative w-full max-w-lg border shadow-2xl overflow-hidden flex flex-col",
                theme === 'dark' ? "bg-[#1a1a1a] border-white/10" : "bg-white border-[#E4E3E0]"
              )}
            >
              <div className={cn("p-6 border-b flex items-center justify-between", theme === 'dark' ? "border-white/10" : "border-[#E4E3E0]")}>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded bg-purple-500/10 text-purple-500">
                    <Monitor size={18} />
                  </div>
                  <div>
                    <h2 className={cn("text-lg font-bold uppercase italic serif", theme === 'dark' ? "text-white" : "text-[#141414]")}>Active Sessions</h2>
                    <p className="text-[10px] text-gray-400 font-mono uppercase tracking-widest">DEVICE FINGERPRINT REGISTRY</p>
                  </div>
                </div>
                <button onClick={() => setIsSessionsModalOpen(false)} className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full">
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto custom-scrollbar">
                {activeSessions.map((session) => (
                  <div 
                    key={session.id}
                    className={cn(
                      "p-4 border flex items-center justify-between transition-all",
                      theme === 'dark' ? "bg-white/5 border-white/5" : "bg-gray-50 border-gray-100"
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "p-2 rounded-full",
                        session.current ? "bg-green-500/10 text-green-500" : "bg-gray-400/10 text-gray-400"
                      )}>
                        <Smartphone size={16} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className={cn("text-xs font-bold uppercase", theme === 'dark' ? "text-white" : "text-[#141414]")}>
                            {session.device}
                          </h4>
                          {session.current && (
                            <span className="text-[8px] bg-green-500 text-white px-1.5 py-0.5 rounded uppercase font-bold">Current</span>
                          )}
                        </div>
                        <p className="text-[9px] text-gray-500 font-mono uppercase">{session.location} • {session.date}</p>
                      </div>
                    </div>
                    
                    {!session.current && (
                      <button 
                        onClick={() => {
                          dispatch(terminateSession(session.id));
                          toast.error('Session Terminated');
                        }}
                        className="p-2 hover:bg-red-500/10 text-red-500 rounded transition-colors group"
                        title="End Session"
                      >
                        <LogOut size={14} className="group-hover:scale-110 transition-transform" />
                      </button>
                    )}
                    {session.current && (
                       <div className="p-2 text-green-500" title="Active">
                         <CheckCircle2 size={14} />
                       </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="p-6 bg-black/5 dark:bg-white/5 border-t border-inherit flex justify-between items-center gap-4">
                <div className="flex-1">
                  <button 
                    onClick={handleTerminateAll}
                    className="w-full py-2 text-[10px] font-bold uppercase tracking-widest border border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition-all flex items-center justify-center gap-2"
                  >
                    <LogOut size={12} />
                    Terminate All Sessions
                  </button>
                </div>
                <button 
                  onClick={() => setIsSessionsModalOpen(false)}
                  className="px-6 py-2 text-[10px] font-bold uppercase tracking-widest border border-gray-200 dark:border-white/10 dark:text-white"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

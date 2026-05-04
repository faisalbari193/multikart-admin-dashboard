import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, User, Mail, Shield, Save, CheckCircle2, AlertCircle, AlertTriangle } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { RootState } from '../../store';
import { closeProfileModal } from '../../store/slices/uiSlice';
import { updateProfile } from '../../store/slices/userSlice';
import { cn } from '../../lib/utils';

export function ProfileModal() {
  const { isProfileModalOpen, theme, brandColor } = useSelector((state: RootState) => state.ui);
  const currentUser = useSelector((state: RootState) => state.users.currentUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '' as any,
  });
  const [isSaving, setIsSaving] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    if (currentUser) {
      setFormData({
        name: currentUser.name,
        email: currentUser.email,
        role: currentUser.role,
      });
    }
  }, [currentUser, isProfileModalOpen]);

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setShowConfirm(true);
  };

  const handleSave = async () => {
    setIsSaving(true);
    setShowConfirm(false);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const updatedProfile = { ...currentUser, ...formData };
    dispatch(updateProfile(formData));
    localStorage.setItem('multikart_user', JSON.stringify(updatedProfile));
    
    setIsSaving(false);
    toast.success('Profile updated successfully!', {
      style: {
        background: theme === 'dark' ? '#1a1a1a' : '#fff',
        color: theme === 'dark' ? '#fff' : '#141414',
        border: theme === 'dark' ? '1px solid rgba(255,255,255,0.1)' : '1px solid #E4E3E0',
        fontSize: '12px',
        fontWeight: 'bold',
        textTransform: 'uppercase',
        letterSpacing: '0.05em'
      }
    });
    
    dispatch(closeProfileModal());
    navigate('/');
  };

  return (
    <AnimatePresence>
      {isProfileModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => dispatch(closeProfileModal())}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className={cn(
              "relative w-full max-w-lg border shadow-2xl overflow-hidden flex flex-col transition-colors duration-300",
              theme === 'dark' ? "bg-[#141414] border-white/10" : "bg-white border-[#E4E3E0]"
            )}
          >
            <div className={cn("p-6 border-b flex items-center justify-between", theme === 'dark' ? "bg-black border-white/10" : "bg-[#141414] text-white")}>
              <div className="flex items-center gap-3">
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: brandColor }}
                >
                  <User size={20} className="text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-bold uppercase italic serif tracking-tight">User Profile</h2>
                  <p className="text-[10px] text-white/40 font-mono uppercase tracking-widest">Account Configuration</p>
                </div>
              </div>
              <button 
                onClick={() => dispatch(closeProfileModal())}
                className="p-1 hover:bg-white/10 rounded-full transition-colors"
                id="close-profile-modal-btn"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-8">
              <form onSubmit={handleConfirm} className="space-y-6">
                <div className="space-y-2">
                  <label className={cn("text-[10px] font-bold uppercase tracking-widest block", theme === 'dark' ? "text-white/40" : "text-gray-400")}>
                    Display Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input 
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={cn(
                        "w-full pl-10 pr-4 py-3 text-sm font-medium outline-none transition-all border",
                        theme === 'dark' 
                          ? "bg-white/5 border-white/10 focus:border-white/20 text-white" 
                          : "bg-gray-50 border-gray-200 focus:bg-white focus:border-black"
                      )}
                      placeholder="Enter your name"
                      required
                      id="profile-name-input"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className={cn("text-[10px] font-bold uppercase tracking-widest block", theme === 'dark' ? "text-white/40" : "text-gray-400")}>
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input 
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={cn(
                        "w-full pl-10 pr-4 py-3 text-sm font-medium outline-none transition-all border",
                        theme === 'dark' 
                          ? "bg-white/5 border-white/10 focus:border-white/20 text-white" 
                          : "bg-gray-50 border-gray-200 focus:bg-white focus:border-black"
                      )}
                      placeholder="Enter your email"
                      required
                      id="profile-email-input"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className={cn("text-[10px] font-bold uppercase tracking-widest block", theme === 'dark' ? "text-white/40" : "text-gray-400")}>
                    Access Level
                  </label>
                  <div className="relative">
                    <Shield className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <select 
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value as any })}
                      className={cn(
                        "w-full pl-10 pr-4 py-3 text-sm font-bold uppercase italic serif outline-none transition-all border appearance-none cursor-pointer",
                        theme === 'dark' 
                          ? "bg-white/5 border-white/10 focus:border-white/20 text-white" 
                          : "bg-gray-50 border-gray-200 focus:bg-white focus:border-black"
                      )}
                      id="profile-role-select"
                    >
                      <option value="admin">Admin</option>
                      <option value="moderator">Moderator</option>
                      <option value="user">User</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4">
                  <button 
                    type="submit"
                    disabled={isSaving}
                    id="update-profile-btn"
                    className="w-full py-4 text-white text-xs font-bold uppercase tracking-widest hover:brightness-110 transition-all active:scale-[0.98] shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{ backgroundColor: brandColor }}
                  >
                    {isSaving ? (
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <Save size={16} />
                    )}
                    {isSaving ? 'Processing...' : 'Update Profile'}
                  </button>
                </div>
              </form>

              {/* Confirmation Step */}
              <AnimatePresence>
                {showConfirm && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={cn(
                      "mt-6 p-6 border-2 transition-all duration-300",
                      theme === 'dark' ? "bg-orange-500/5 border-orange-500/30" : "bg-orange-50 border-orange-200"
                    )}
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center shrink-0">
                        <AlertTriangle className="text-orange-500" size={20} />
                      </div>
                      <div>
                        <h4 className={cn("text-xs font-bold uppercase tracking-widest", theme === 'dark' ? "text-white" : "text-[#141414]")}>Confirm Changes</h4>
                        <p className="text-[10px] text-gray-500 mt-1 uppercase leading-relaxed font-mono">
                          You are about to update your profile information. This will take effect immediately.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button 
                        onClick={handleSave}
                        disabled={isSaving}
                        className="flex-1 py-3 bg-black text-white text-[10px] font-bold uppercase tracking-widest hover:bg-gray-800 transition-all flex items-center justify-center gap-2"
                      >
                        {isSaving ? (
                          <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <CheckCircle2 size={14} />
                        )}
                        Confirm
                      </button>
                      <button 
                        onClick={() => setShowConfirm(false)}
                        className="flex-1 py-3 bg-white border border-gray-200 text-gray-500 text-[10px] font-bold uppercase tracking-widest hover:bg-gray-50 transition-all"
                      >
                        Cancel
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className={cn("p-6 border-t flex items-center justify-between", theme === 'dark' ? "bg-black/50 border-white/5" : "bg-gray-50 border-[#E4E3E0]")}>
              <p className={cn("text-[9px] font-mono", theme === 'dark' ? "text-white/20" : "text-gray-400")}>
                Authenticated ID: {currentUser?.id}
              </p>
              <div className="flex items-center gap-1.5">
                <AlertCircle size={10} className="text-gray-400" />
                <span className="text-[9px] text-gray-400 italic">Admin rights active</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

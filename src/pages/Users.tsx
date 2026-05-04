import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { Mail, Shield, User, MoreHorizontal, CheckCircle2, XCircle, Trash2, Edit2, X, AlertTriangle, Save } from 'lucide-react';
import { cn } from '../lib/utils';
import { updateUserStatus, updateUser, deleteUser, addUser, User as UserType } from '../store/slices/userSlice';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'react-hot-toast';

export function UsersPage() {
  const users = useSelector((state: RootState) => state.users.items);
  const { theme, brandColor } = useSelector((state: RootState) => state.ui);
  const dispatch = useDispatch();

  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [editingUser, setEditingUser] = useState<UserType | null>(null);
  const [userToDelete, setUserToDelete] = useState<UserType | null>(null);
  const [isAddingUser, setIsAddingUser] = useState(false);

  const [editFormData, setEditFormData] = useState<UserType | null>(null);
  const [newUserData, setNewUserData] = useState({
    name: '',
    email: '',
    role: 'user' as UserType['role'],
    status: 'active' as UserType['status']
  });

  const handleToggleStatus = (id: string, currentStatus: string) => {
    dispatch(updateUserStatus({ 
      id, 
      status: currentStatus === 'active' ? 'inactive' : 'active' 
    }));
    toast.success('Status updated', {
      style: {
        background: theme === 'dark' ? '#1a1a1a' : '#fff',
        color: theme === 'dark' ? '#fff' : '#141414',
        fontSize: '10px',
        textTransform: 'uppercase'
      }
    });
  };

  const handleOpenEdit = (user: UserType) => {
    setEditingUser(user);
    setEditFormData({ ...user });
    setActiveMenuId(null);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editFormData) {
      dispatch(updateUser(editFormData));
      setEditingUser(null);
      setEditFormData(null);
      toast.success('User updated successfully', {
        style: {
          background: theme === 'dark' ? '#1a1a1a' : '#fff',
          color: theme === 'dark' ? '#fff' : '#141414',
          fontSize: '10px',
          textTransform: 'uppercase'
        }
      });
    }
  };

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser: UserType = {
      id: `U${Date.now()}`,
      ...newUserData
    };
    dispatch(addUser(newUser));
    setIsAddingUser(false);
    setNewUserData({
      name: '',
      email: '',
      role: 'user',
      status: 'active'
    });
    toast.success('New member added', {
      style: {
        background: theme === 'dark' ? '#1a1a1a' : '#fff',
        color: theme === 'dark' ? '#fff' : '#141414',
        fontSize: '10px',
        textTransform: 'uppercase'
      }
    });
  };

  const confirmDelete = () => {
    if (userToDelete) {
      dispatch(deleteUser(userToDelete.id));
      setUserToDelete(null);
      toast.success('User deleted', {
        style: {
          background: theme === 'dark' ? '#1a1a1a' : '#fff',
          color: theme === 'dark' ? '#fff' : '#141414',
          fontSize: '10px',
          textTransform: 'uppercase'
        }
      });
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className={cn(
            "text-3xl font-bold tracking-tight uppercase italic serif",
            theme === 'dark' ? "text-white" : "text-[#141414]"
          )}>Team & Users</h1>
          <p className="text-sm text-gray-500 mt-1 font-mono uppercase tracking-tight">Access control and account management.</p>
        </div>
        <button 
          onClick={() => setIsAddingUser(true)}
          className="px-4 py-2 bg-[#141414] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#252525] transition-all"
        >
          Add New Member
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {users.map((user) => (
          <div key={user.id} className={cn(
            "border relative overflow-hidden group shadow-sm transition-all hover:shadow-xl",
            theme === 'dark' ? "bg-[#1a1a1a] border-white/10" : "bg-white border-[#E4E3E0]"
          )}>
            <div className={cn(
              "absolute top-0 left-0 w-1 h-full transition-all duration-300 group-hover:w-2",
              user.status === 'active' ? "bg-green-500" : "bg-gray-300"
            )} />
            
            <div className="p-6 space-y-4">
              <div className="flex items-start justify-between relative">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center border",
                    theme === 'dark' ? "bg-white/5 border-white/10" : "bg-gray-50 border-gray-100"
                  )}>
                    <User size={24} className={theme === 'dark' ? "text-gray-600" : "text-gray-400"} />
                  </div>
                  <div>
                    <h3 className={cn("text-sm font-bold", theme === 'dark' ? "text-white" : "text-[#141414]")}>{user.name}</h3>
                    <div className="flex items-center gap-2 text-[10px] font-mono text-gray-500 uppercase">
                      <Mail size={12} className="text-[#FF6321]" />
                      {user.email}
                    </div>
                  </div>
                </div>
                <div className="relative">
                  <button 
                    onClick={() => setActiveMenuId(activeMenuId === user.id ? null : user.id)}
                    className={cn(
                      "p-1 rounded-full transition-all",
                      theme === 'dark' ? "text-gray-500 hover:bg-white/5 hover:text-white" : "text-gray-400 hover:bg-gray-100 hover:text-[#141414]"
                    )}
                  >
                    <MoreHorizontal size={18} />
                  </button>
                  
                  <AnimatePresence>
                    {activeMenuId === user.id && (
                      <>
                        <div className="fixed inset-0 z-10" onClick={() => setActiveMenuId(null)} />
                        <motion.div 
                          initial={{ opacity: 0, scale: 0.95, y: -10 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95, y: -10 }}
                          className={cn(
                            "absolute right-0 top-full mt-2 w-48 shadow-2xl z-20 overflow-hidden border",
                            theme === 'dark' ? "bg-[#252525] border-white/10" : "bg-white border-[#E4E3E0]"
                          )}
                        >
                          <div className="flex flex-col">
                            <button 
                              onClick={() => handleOpenEdit(user)}
                              className={cn(
                                "flex items-center gap-3 px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-left transition-all",
                                theme === 'dark' ? "text-white hover:bg-white/5 border-b border-white/5" : "text-gray-600 hover:bg-gray-50 border-b border-gray-100"
                              )}
                            >
                              <Edit2 size={14} className="text-blue-500" />
                              Edit Profile
                            </button>
                            <button 
                              onClick={() => {
                                setUserToDelete(user);
                                setActiveMenuId(null);
                              }}
                              className={cn(
                                "flex items-center gap-3 px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-left transition-all text-red-500",
                                theme === 'dark' ? "hover:bg-red-500/10" : "hover:bg-red-50"
                              )}
                            >
                              <Trash2 size={14} />
                              Delete Account
                            </button>
                          </div>
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className={cn("grid grid-cols-2 gap-4 pt-4 border-t", theme === 'dark' ? "border-white/5" : "border-gray-100")}>
                <div className="flex items-center gap-2">
                  <Shield size={14} className="text-[#FF6321]" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">{user.role}</span>
                </div>
                <div className="flex justify-end">
                  <button 
                    onClick={() => handleToggleStatus(user.id, user.status)}
                    className={cn(
                      "flex items-center gap-2 px-3 py-1 text-[9px] font-bold uppercase transition-all tracking-widest border",
                      user.status === 'active' 
                        ? "bg-green-500/10 text-green-500 border-green-500/20" 
                        : "bg-gray-500/10 text-gray-500 border-gray-500/20"
                    )}
                  >
                    {user.status === 'active' ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                    {user.status}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Edit User Modal */}
      <AnimatePresence>
        {editingUser && editFormData && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setEditingUser(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className={cn(
                "relative w-full max-w-lg border shadow-2xl overflow-hidden flex flex-col transition-colors",
                theme === 'dark' ? "bg-[#1a1a1a] border-white/10" : "bg-white border-[#E4E3E0]"
              )}
            >
              <div className={cn("p-6 border-b flex items-center justify-between", theme === 'dark' ? "border-white/10 font-mono" : "border-[#E4E3E0]")}>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded bg-blue-500/10 text-blue-500">
                    <Edit2 size={18} />
                  </div>
                  <div>
                    <h2 className={cn("text-lg font-bold uppercase italic serif", theme === 'dark' ? "text-white" : "text-[#141414]")}>Edit Member</h2>
                    <p className="text-[10px] text-gray-400 font-mono tracking-widest uppercase">SYCNING PERMISSIONS & ROLES</p>
                  </div>
                </div>
                <button onClick={() => setEditingUser(null)} className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors">
                  <X size={20} />
                </button>
              </div>

              <div className="p-8">
                <form onSubmit={handleSaveEdit} className="space-y-6">
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Full Name</label>
                      <input 
                        type="text"
                        value={editFormData.name}
                        onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                        required
                        className={cn(
                          "w-full px-4 py-3 text-sm font-bold border outline-none transition-all",
                          theme === 'dark' ? "bg-white/5 border-white/10 focus:border-white/20 text-white" : "bg-gray-50 border-gray-200 focus:bg-white focus:border-black"
                        )}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 font-mono">Email Address</label>
                      <input 
                        type="email"
                        value={editFormData.email}
                        onChange={(e) => setEditFormData({ ...editFormData, email: e.target.value })}
                        required
                        className={cn(
                          "w-full px-4 py-3 text-sm font-bold border outline-none transition-all",
                          theme === 'dark' ? "bg-white/5 border-white/10 focus:border-white/20 text-white" : "bg-gray-50 border-gray-200 focus:bg-white focus:border-black"
                        )}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">System Role</label>
                        <select 
                          value={editFormData.role}
                          onChange={(e) => setEditFormData({ ...editFormData, role: e.target.value as any })}
                          className={cn(
                            "w-full px-4 py-3 text-[10px] font-bold uppercase border outline-none transition-all cursor-pointer",
                            theme === 'dark' ? "bg-white/5 border-white/10 text-white" : "bg-gray-50 border-gray-200"
                          )}
                        >
                          <option value="admin">Administrator</option>
                          <option value="vendor">Vendor / Partner</option>
                          <option value="user">Standard User</option>
                        </select>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Account Status</label>
                        <select 
                          value={editFormData.status}
                          onChange={(e) => setEditFormData({ ...editFormData, status: e.target.value as any })}
                          className={cn(
                            "w-full px-4 py-3 text-[10px] font-bold uppercase border outline-none transition-all cursor-pointer",
                            theme === 'dark' ? "bg-white/5 border-white/10 text-white" : "bg-gray-50 border-gray-200"
                          )}
                        >
                          <option value="active">Active</option>
                          <option value="inactive">Inactive</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button 
                      type="button"
                      onClick={() => setEditingUser(null)}
                      className={cn(
                        "flex-1 py-4 text-[10px] font-bold uppercase tracking-widest border transition-all",
                        theme === 'dark' ? "border-white/10 text-white hover:bg-white/5" : "border-gray-200 text-gray-500 hover:bg-gray-50"
                      )}
                    >
                      Cancel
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

      {/* Add User Modal */}
      <AnimatePresence>
        {isAddingUser && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddingUser(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className={cn(
                "relative w-full max-w-lg border shadow-2xl overflow-hidden flex flex-col transition-colors",
                theme === 'dark' ? "bg-[#1a1a1a] border-white/10" : "bg-white border-[#E4E3E0]"
              )}
            >
              <div className={cn("p-6 border-b flex items-center justify-between", theme === 'dark' ? "border-white/10 font-mono" : "border-[#E4E3E0]")}>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded bg-blue-500/10 text-blue-500">
                    <User size={18} />
                  </div>
                  <div>
                    <h2 className={cn("text-lg font-bold uppercase italic serif", theme === 'dark' ? "text-white" : "text-[#141414]")}>Add New Member</h2>
                    <p className="text-[10px] text-gray-400 font-mono tracking-widest uppercase">SYCNING PERMISSIONS & ROLES</p>
                  </div>
                </div>
                <button onClick={() => setIsAddingUser(false)} className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors">
                  <X size={20} />
                </button>
              </div>

              <div className="p-8">
                <form onSubmit={handleAddUser} className="space-y-6">
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Full Name</label>
                      <input 
                        type="text"
                        value={newUserData.name}
                        onChange={(e) => setNewUserData({ ...newUserData, name: e.target.value })}
                        required
                        placeholder="John Doe"
                        className={cn(
                          "w-full px-4 py-3 text-sm font-bold border outline-none transition-all",
                          theme === 'dark' ? "bg-white/5 border-white/10 focus:border-white/20 text-white" : "bg-gray-50 border-gray-200 focus:bg-white focus:border-black"
                        )}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 font-mono">Email Address</label>
                      <input 
                        type="email"
                        value={newUserData.email}
                        onChange={(e) => setNewUserData({ ...newUserData, email: e.target.value })}
                        required
                        placeholder="john@multikart.com"
                        className={cn(
                          "w-full px-4 py-3 text-sm font-bold border outline-none transition-all",
                          theme === 'dark' ? "bg-white/5 border-white/10 focus:border-white/20 text-white" : "bg-gray-50 border-gray-200 focus:bg-white focus:border-black"
                        )}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">System Role</label>
                        <select 
                          value={newUserData.role}
                          onChange={(e) => setNewUserData({ ...newUserData, role: e.target.value as any })}
                          className={cn(
                            "w-full px-4 py-3 text-[10px] font-bold uppercase border outline-none transition-all cursor-pointer",
                            theme === 'dark' ? "bg-white/5 border-white/10 text-white" : "bg-gray-50 border-gray-200"
                          )}
                        >
                          <option value="admin">Administrator</option>
                          <option value="vendor">Vendor / Partner</option>
                          <option value="user">Standard User</option>
                        </select>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Account Status</label>
                        <select 
                          value={newUserData.status}
                          onChange={(e) => setNewUserData({ ...newUserData, status: e.target.value as any })}
                          className={cn(
                            "w-full px-4 py-3 text-[10px] font-bold uppercase border outline-none transition-all cursor-pointer",
                            theme === 'dark' ? "bg-white/5 border-white/10 text-white" : "bg-gray-50 border-gray-200"
                          )}
                        >
                          <option value="active">Active</option>
                          <option value="inactive">Inactive</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button 
                      type="button"
                      onClick={() => setIsAddingUser(false)}
                      className={cn(
                        "flex-1 py-4 text-[10px] font-bold uppercase tracking-widest border transition-all",
                        theme === 'dark' ? "border-white/10 text-white hover:bg-white/5" : "border-gray-200 text-gray-500 hover:bg-gray-50"
                      )}
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit"
                      className="flex-1 py-4 text-white text-[10px] font-bold uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all shadow-xl flex items-center justify-center gap-2"
                      style={{ backgroundColor: brandColor }}
                    >
                      <Save size={14} />
                      Add Member
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete User Modal */}
      <AnimatePresence>
        {userToDelete && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setUserToDelete(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-md"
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
                <h3 className={cn("text-lg font-bold uppercase tracking-tight italic serif mb-2", theme === 'dark' ? "text-white" : "text-[#141414]")}>Terminate Account</h3>
                <p className="text-xs text-gray-500 mb-8 font-mono leading-relaxed uppercase tracking-tighter">
                  Are you sure you want to permanently delete <span className="text-red-500 font-bold">{userToDelete.name}</span>? This action is IRREVERSIBLE.
                </p>
                <div className="flex w-full gap-3">
                  <button 
                    onClick={() => setUserToDelete(null)}
                    className={cn(
                      "flex-1 py-3 text-[10px] font-bold uppercase tracking-widest border transition-all",
                      theme === 'dark' ? "border-white/10 text-white hover:bg-white/5" : "border-gray-200 text-gray-500 hover:bg-gray-50"
                    )}
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={confirmDelete}
                    className="flex-1 py-3 text-[10px] font-bold uppercase tracking-widest bg-red-600 text-white hover:bg-red-700 transition-all shadow-lg shadow-red-600/20 active:scale-95 flex items-center justify-center gap-2"
                  >
                    <Trash2 size={12} />
                    Confirm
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

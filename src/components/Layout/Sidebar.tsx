import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, ShoppingCart, Users, Layers, Settings, LogOut, Package } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: ShoppingBag, label: 'Products', path: '/products' },
  { icon: ShoppingCart, label: 'Orders', path: '/orders' },
  { icon: Users, label: 'Users', path: '/users' },
  { icon: Layers, label: 'Categories', path: '/categories' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export function Sidebar() {
  const { theme, brandColor } = useSelector((state: RootState) => state.ui);

  return (
    <aside className={cn(
      "w-64 flex flex-col transition-colors duration-300",
      theme === 'dark' ? "bg-black border-r border-white/5" : "bg-[#141414] text-white border-r border-[#141414]"
    )}>
      <div className="p-6 flex items-center gap-3 border-b border-white/10">
        <div 
          className="w-10 h-10 rounded flex items-center justify-center transition-colors duration-300"
          style={{ backgroundColor: brandColor }}
        >
          <Package className="text-white" size={24} />
        </div>
        <span className="text-xl font-bold tracking-tighter uppercase italic serif">Multikart</span>
      </div>
      
      <nav className="flex-1 py-6">
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                style={({ isActive }) => ({
                  backgroundColor: isActive ? brandColor : undefined
                })}
                className={({ isActive }) => cn(
                  "flex items-center gap-3 px-6 py-3 text-sm font-medium transition-all duration-200",
                  isActive ? "text-white" : "text-white/60 hover:text-white hover:bg-white/5"
                )}
              >
                <item.icon size={20} />
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-6 border-t border-white/10">
        <button className="flex items-center gap-3 text-white/60 hover:text-white transition-colors w-full text-left">
          <LogOut size={20} />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
}

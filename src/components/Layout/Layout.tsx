import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { RightSidebar } from './RightSidebar';
import { ActivityModal } from './ActivityModal';
import { ProfileModal } from './ProfileModal';
import { motion } from 'motion/react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { cn } from '../../lib/utils';

export function Layout() {
  const { theme, layout, brandColor } = useSelector((state: RootState) => state.ui);

  useEffect(() => {
    // Apply Theme
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    // Apply Brand Color
    document.documentElement.style.setProperty('--brand-primary', brandColor);
  }, [theme, brandColor]);

  return (
    <div className={cn(
      "flex h-screen overflow-hidden transition-colors duration-300",
      theme === 'dark' ? "bg-black" : "bg-[#E4E3E0]"
    )}>
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />
        <main className={cn(
          "flex-1 overflow-y-auto transition-all duration-300",
          layout === 'compact' ? "p-4" : layout === 'enterprise' ? "p-0" : "p-8"
        )}>
          <div className={cn(
            "mx-auto transition-all duration-500",
            layout === 'enterprise' ? "max-w-none" : "max-w-7xl"
          )}>
            <motion.div
              key={layout} // Force re-animation on layout change
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Outlet />
            </motion.div>
          </div>
        </main>
      </div>
      <RightSidebar />
      <ActivityModal />
      <ProfileModal />
    </div>
  );
}

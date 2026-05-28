import React, { useState, useEffect } from 'react';
import { useUser } from '@clerk/clerk-react';
import { User, Bell, Moon, Sun, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

const SettingsPage = () => {
  const { user, isLoaded } = useUser();
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [notifications, setNotifications] = useState(true);

  // Apply theme to document
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  if (!isLoaded) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Settings</h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400">Manage your account preferences and application settings.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Sidebar Settings Nav */}
        <div className="space-y-2">
          <div className="glass-card p-4 space-y-2">
            <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 font-medium">
              <User className="h-5 w-5" /> Profile
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-dark-700 font-medium transition-colors">
              <Shield className="h-5 w-5" /> Security
            </button>
          </div>
        </div>

        {/* Main Settings Content */}
        <div className="md:col-span-2 space-y-6">
          
          {/* Profile Section */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Profile Information</h2>
            <div className="flex items-center gap-6 mb-6">
              <img src={user?.imageUrl} alt="Profile" className="h-20 w-20 rounded-full border-2 border-brand-500 shadow-sm" />
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{user?.fullName}</h3>
                <p className="text-gray-500">{user?.primaryEmailAddress?.emailAddress}</p>
              </div>
            </div>
          </motion.div>

          {/* Preferences Section */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6 space-y-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Preferences</h2>
            
            {/* Theme Toggle */}
            <div className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-dark-700">
              <div>
                <p className="font-medium text-gray-900 dark:text-white flex items-center gap-2">
                  {theme === 'dark' ? <Moon className="h-5 w-5 text-indigo-400" /> : <Sun className="h-5 w-5 text-amber-500" />}
                  Dark Mode
                </p>
                <p className="text-sm text-gray-500">Adjust the appearance of the application.</p>
              </div>
              <button 
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 ${theme === 'dark' ? 'bg-brand-600' : 'bg-gray-200'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${theme === 'dark' ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>

            {/* Notifications Toggle */}
            <div className="flex items-center justify-between py-3">
              <div>
                <p className="font-medium text-gray-900 dark:text-white flex items-center gap-2">
                  <Bell className="h-5 w-5 text-gray-400" />
                  Email Notifications
                </p>
                <p className="text-sm text-gray-500">Receive alerts about solar anomalies and invoices.</p>
              </div>
              <button 
                onClick={() => setNotifications(!notifications)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 ${notifications ? 'bg-brand-600' : 'bg-gray-200'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${notifications ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default SettingsPage;

import React from 'react';
    import { Outlet } from 'react-router-dom';
    import Navbar from '@/components/Navbar';
    import { Toaster } from '@/components/ui/toaster';
    import { motion } from 'framer-motion';

    const Layout = () => {
      return (
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-soft-cream via-light-peach to-lavender-mist">
          <Navbar />
          <motion.main 
            className="flex-grow container mx-auto p-4 sm:p-6 md:p-8 animate-fadeIn"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
          >
            <Outlet />
          </motion.main>
          <footer className="text-center p-4 bg-blush-pink/50 text-text-dreamy font-dreamy text-sm">
            <p>Made with Love for Neha &hearts;</p>
          </footer>
          <Toaster />
        </div>
      );
    };

    export default Layout;
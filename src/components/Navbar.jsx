import React, { useState, useEffect } from 'react';
    import { Link, useLocation } from 'react-router-dom';
    import { motion, AnimatePresence } from 'framer-motion';
    import { Home, Image, ListChecks, HelpCircle, Gift, Music, Smile, Heart, Menu, X } from 'lucide-react';
    import { cn } from '@/lib/utils';
    import { Button } from '@/components/ui/button';

    const navItems = [
      { path: '/', label: 'Home', icon: Home },
      { path: '/photos', label: 'Memories', icon: Image },
      { path: '/our-story', label: 'Our Story', icon: ListChecks },
      { path: '/quiz', label: 'Love Quiz', icon: HelpCircle },
      { path: '/secret', label: 'Hidden', icon: Gift },
      { path: '/what-if', label: 'What If...', icon: Smile },
      { path: '/songs', label: 'Playlist', icon: Music },
      { path: '/thank-you', label: 'Thank You', icon: Heart },
    ];

    const Navbar = () => {
      const location = useLocation();
      const [isOpen, setIsOpen] = useState(false);

      const toggleMenu = () => setIsOpen(!isOpen);

      useEffect(() => {
        const handleResize = () => {
          if (window.innerWidth >= 768 && isOpen) {
            setIsOpen(false);
          }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
      }, [isOpen]);
      
      const closeMenu = () => {
        setIsOpen(false);
        // Ensure body scroll is restored if mobile menu was open and is now closed by navigation
        document.body.style.overflow = 'auto'; 
      }


      return (
        <nav className="bg-blush-pink/80 backdrop-blur-md shadow-lg p-4 sticky top-0 z-[90] animate-fadeIn">
          <div className="container mx-auto flex justify-between items-center">
            <Link to="/" className="flex items-center space-x-2" onClick={closeMenu}>
              <Heart className="h-8 w-8 text-dreamy-purple" />
              <span className="font-dreamy text-2xl font-bold text-dreamy-purple">
                For Neha
              </span>
            </Link>

            {/* Desktop Navigation */}
            <motion.ul 
              className="hidden md:flex flex-wrap justify-center items-center gap-x-1 lg:gap-x-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {navItems.map((item, index) => (
                <motion.li 
                  key={item.path}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 * index + 0.3 }}
                >
                  <Link
                    to={item.path}
                    onClick={closeMenu}
                    className={cn(
                      "flex items-center text-sm lg:text-base font-medium px-2 py-2 lg:px-3 rounded-md transition-all duration-300 ease-in-out hover:bg-lavender-mist/70 hover:text-dreamy-purple",
                      location.pathname === item.path ? "bg-lavender-mist text-dreamy-purple shadow-inner" : "text-text-dreamy"
                    )}
                  >
                    <item.icon className="w-4 h-4 mr-1 lg:mr-2" />
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </motion.ul>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleMenu}
                className="text-dreamy-purple hover:bg-lavender-mist/70"
              >
                {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="md:hidden overflow-hidden bg-blush-pink/95 backdrop-blur-md absolute left-0 right-0 top-full shadow-lg"
                onAnimationStart={() => { if (isOpen) document.body.style.overflow = 'hidden'; }}
                onAnimationComplete={() => { if (!isOpen) document.body.style.overflow = 'auto'; }}
              >
                <ul className="flex flex-col items-center space-y-1 p-4">
                  {navItems.map((item) => (
                    <li key={item.path} className="w-full">
                      <Link
                        to={item.path}
                        onClick={closeMenu}
                        className={cn(
                          "flex items-center justify-center text-base font-medium px-4 py-3 rounded-md transition-all duration-300 ease-in-out hover:bg-lavender-mist/70 hover:text-dreamy-purple w-full",
                          location.pathname === item.path ? "bg-lavender-mist text-dreamy-purple shadow-md" : "text-text-dreamy"
                        )}
                      >
                        <item.icon className="w-5 h-5 mr-3" />
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      );
    };

    export default Navbar;
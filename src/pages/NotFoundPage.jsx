
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { Link } from 'react-router-dom';
    import { motion } from 'framer-motion';
    import { Button } from '@/components/ui/button';
    import { Frown } from 'lucide-react';

    const NotFoundPage = () => {
      return (
        <>
          <Helmet>
            <title>Oops! Page Not Found</title>
            <meta name="description" content="Looks like this page is lost in love... or just doesn't exist!" />
          </Helmet>
          <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] text-center p-6">
            <motion.div
              initial={{ opacity: 0, rotate: -12 }}
              animate={{ opacity: 1, rotate: 0 }}
              transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
            >
              <Frown className="w-24 h-24 text-dreamy-purple mb-8" />
            </motion.div>
            <motion.h1 
              className="text-6xl font-dreamy text-dreamy-purple mb-4"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              404
            </motion.h1>
            <motion.p 
              className="text-2xl text-text-dark mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              Oh dear! This page seems to have wandered off...
            </motion.p>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <Button asChild className="bg-dreamy-purple text-white hover:bg-lavender-mist hover:text-dreamy-purple transition-colors">
                <Link to="/">Take Me Back to Safety (Home)</Link>
              </Button>
            </motion.div>
          </div>
        </>
      );
    };

    export default NotFoundPage;
  
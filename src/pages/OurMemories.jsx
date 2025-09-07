
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Clock, Heart, Star, MapPin } from 'lucide-react';

const OurMemories = () => {
  const memories = [
    {
      id: 1,
      date: "2023-03-15",
      title: "When Our Eyes First Met",
      description: "I'll add the beautiful details of how we first met and that magical moment when I knew you were special...",
      icon: <Star className="h-6 w-6" />,
      color: "rose"
    },
    {
      id: 2,
      date: "2023-04-20",
      title: "Our First Real Conversation",
      description: "The day we talked for hours and I realized I could listen to your voice forever. I'll add all the sweet details here...",
      icon: <Heart className="h-6 w-6" />,
      color: "purple"
    },
    {
      id: 3,
      date: "2023-06-05",
      title: "The Day You Made Me Laugh Until I Cried",
      description: "Your sense of humor is one of the million things I adore about you. I'll share that hilarious memory here...",
      icon: <MapPin className="h-6 w-6" />,
      color: "pink"
    },
    {
      id: 4,
      date: "2023-09-10",
      title: "When I Realized I Was Falling",
      description: "That moment when I knew my feelings for you were deeper than anything I'd ever experienced. The full story coming soon...",
      icon: <Heart className="h-6 w-6" />,
      color: "rose"
    },
    {
      id: 5,
      date: "2024-02-28",
      title: "That Perfect Day Together",
      description: "The day we spent exploring and creating memories that I'll treasure forever. I'll fill this with all our beautiful moments...",
      icon: <Star className="h-6 w-6" />,
      color: "purple"
    },
    {
      id: 6,
      date: "Present Day",
      title: "Every Day With You",
      description: "How you continue to amaze me every single day and make ordinary moments feel extraordinary. More details to come...",
      icon: <Clock className="h-6 w-6" />,
      color: "pink"
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      rose: "bg-rose-100 text-rose-600 border-rose-200",
      purple: "bg-purple-100 text-purple-600 border-purple-200",
      pink: "bg-pink-100 text-pink-600 border-pink-200"
    };
    return colors[color] || colors.rose;
  };

  return (
    <>
      <Helmet>
        <title>Our Journey Together - Timeline of Love 💕</title>
        <meta name="description" content="A timeline of our most precious memories and moments together" />
      </Helmet>

      <div className="min-h-screen py-12 px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-12">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
              className="inline-flex items-center gap-2 mb-4"
            >
              <Clock className="h-8 w-8 text-rose-500" />
              <h1 className="font-dreamy text-5xl md:text-6xl font-bold text-dreamy-purple">
                Our Journey Together
              </h1>
            </motion.div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Every moment with you has been a chapter in the most beautiful love story. 
              Here's our timeline of precious memories... 💖
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-rose-300 via-purple-300 to-pink-300"></div>

            <div className="space-y-8">
              {memories.map((memory, index) => (
                <motion.div
                  key={memory.id}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  className="relative flex items-start gap-6"
                >
                  <div className={`flex-shrink-0 w-16 h-16 rounded-full border-4 ${getColorClasses(memory.color)} flex items-center justify-center relative z-10`}>
                    {memory.icon}
                  </div>

                  <div className="flex-1 bg-white/70 backdrop-blur-sm shadow-lg rounded-lg p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-sm font-medium text-rose-600 bg-rose-100 px-3 py-1 rounded-full">
                        {new Date(memory.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </span>
                    </div>
                    <h3 className="font-dreamy text-2xl font-bold text-gray-800 mb-3">
                      {memory.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {memory.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="text-center mt-12 bg-white/70 backdrop-blur-sm shadow-lg rounded-lg p-8"
          >
            <h3 className="font-dreamy text-3xl font-bold text-dreamy-purple mb-4">
              And This Is Just The Beginning... ✨
            </h3>
            <p className="text-gray-700 leading-relaxed">
              Every day with you adds a new beautiful chapter to our story. 
              I can't wait to fill this timeline with countless more memories, 
              adventures, and moments that make my heart skip a beat. 
              Here's to our forever journey together! 💕
            </p>
          </motion.div>
        </motion.div>
      </div>
    </>
  );
};

export default OurMemories;

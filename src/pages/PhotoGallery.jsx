
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';

const PhotoGallery = () => {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const photos = [
    {
      id: 1,
      caption: "Our first adventure together 🌟",
      description: "The day we discovered that we could talk for hours and never run out of things to say"
    },
    {
      id: 2,
      caption: "That perfect sunset moment 🌅",
      description: "When you looked at the sunset, but I couldn't stop looking at you"
    },
    {
      id: 3,
      caption: "Laughing until our stomachs hurt 😂",
      description: "Your laugh is my favorite sound in the entire world"
    },
    {
      id: 4,
      caption: "Our cozy coffee date ☕",
      description: "The morning you made everything feel like home"
    },
    {
      id: 5,
      caption: "Dancing in the rain 💃",
      description: "Because with you, even storms feel like celebrations"
    },
    {
      id: 6,
      caption: "Stargazing together ⭐",
      description: "You pointed at the stars, but you were the brightest thing I saw"
    },
    {
      id: 7,
      caption: "Our silly selfie session 🤳",
      description: "When we spent an hour taking photos and laughing at ourselves"
    },
    {
      id: 8,
      caption: "That magical evening 🌙",
      description: "The night I realized I wanted to spend forever making memories with you"
    },
    {
      id: 9,
      caption: "Beach day bliss 🏖️",
      description: "Building sandcastles and dreams together"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Our Beautiful Memories - Photo Gallery 📸</title>
        <meta name="description" content="A collection of our most precious moments together" />
      </Helmet>

      <div className="min-h-screen py-12 px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          <div className="text-center mb-12">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
              className="inline-flex items-center gap-2 mb-4"
            >
              <Camera className="h-8 w-8 text-rose-500" />
              <h1 className="dancing-script text-5xl md:text-6xl font-bold text-gradient">
                Our Beautiful Memories
              </h1>
            </motion.div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Every photo tells a story, every moment captured is a treasure. 
              Here are some of my favorite memories with you... 💕
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {photos.map((photo, index) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="card-romantic overflow-hidden cursor-pointer group"
                onClick={() => setSelectedPhoto(photo)}
              >
                <div className="relative overflow-hidden">
                  <img  
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                    alt={photo.caption}
                   src="https://images.unsplash.com/photo-1687529153441-9d197aec1e6f" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="font-medium">{photo.caption}</p>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {photo.description}
                  </p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-rose-500 text-sm font-medium">
                      Click to view
                    </span>
                    <Heart className="h-4 w-4 text-rose-400" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Modal for selected photo */}
        <AnimatePresence>
          {selectedPhoto && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50"
              onClick={() => setSelectedPhoto(null)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative">
                  <img  
                    className="w-full h-80 object-cover"
                    alt={selectedPhoto.caption}
                   src="https://images.unsplash.com/photo-1687529153441-9d197aec1e6f" />
                  <Button
                    onClick={() => setSelectedPhoto(null)}
                    className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-none"
                    size="icon"
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </div>
                <div className="p-6">
                  <h3 className="dancing-script text-2xl font-bold text-gradient mb-3">
                    {selectedPhoto.caption}
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    {selectedPhoto.description}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default PhotoGallery;

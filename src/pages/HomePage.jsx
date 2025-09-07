
import React, { useState, useRef } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const Homepage = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef(null);
  const { toast } = useToast();

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => {
          toast({
            title: "🎵 Music Player",
            description: "Background music will be added soon! 🎶",
          });
        });
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <>
      <Helmet>
        <title>Happy Birthday Neha! 💕</title>
        <meta name="description" content="A special birthday surprise website created with love for Neha" />
      </Helmet>

      <div className="min-h-screen flex items-center justify-center px-4 relative z-10">
        <audio ref={audioRef} loop>
          <source src="/romantic-music.mp3" type="audio/mpeg" />
        </audio>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8, type: "spring" }}
            className="mb-8"
          >
            <img  
              className="w-32 h-32 mx-auto rounded-full shadow-2xl border-4 border-rose-300"
              alt="Beautiful birthday celebration"
             src="https://images.unsplash.com/photo-1512887808501-4a6bad2338f7" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="dancing-script text-6xl md:text-8xl font-bold text-gradient mb-6"
          >
            Happy Birthday, Neha! 🎉
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="card-romantic p-8 mb-8 mx-auto max-w-2xl"
          >
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-4">
              Today isn't just a date on the calendar—it's your day.
And honestly, the world feels a little brighter because of it. 🌸

Since the day you stepped into my life, everything's had more meaning—songs sound sweeter, sunsets feel softer, and even the silence feels full. ✨
            </p>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
              This space? It’s not just code and colors—it’s a little corner of my heart. A collection of our memories, moments, mischief, and magic... all wrapped in one.

So take a stroll here. Smile at our memories. And remember—you're the reason this entire world exists.

Happy you day. 💫
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8"
          >
            {/* <Button
              onClick={toggleMusic}
              className="btn-romantic flex items-center gap-2"
            >
              {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
              {isPlaying ? 'Pause Music' : 'Play Our Song'}
            </Button>
            
            <Button
              onClick={toggleMute}
              variant="outline"
              className="border-rose-300 text-rose-600 hover:bg-rose-50 flex items-center gap-2"
            >
              {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
              {isMuted ? 'Unmute' : 'Mute'}
            </Button> */}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 0.8 }}
            className="text-center"
          >
            <p className="dancing-script text-2xl text-rose-600 mb-4">
             "It wasn’t planned, but it became everything that feels right." 💖
            </p>
            <p className="text-gray-600">
              Navigate through the menu above to explore our journey together...
            </p>
          </motion.div>
        </motion.div>

        {/* Decorative elements */}
        <motion.div
          animate={{ 
            rotate: 360,
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            rotate: { duration: 20, repeat: Infinity, ease: "linear" },
            scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute top-20 left-10 text-4xl opacity-30"
        >
          🌸
        </motion.div>
        
        <motion.div
          animate={{ 
            rotate: -360,
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            rotate: { duration: 25, repeat: Infinity, ease: "linear" },
            scale: { duration: 3, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute bottom-20 right-10 text-3xl opacity-30"
        >
          🦋
        </motion.div>

        <motion.div
          animate={{ 
            y: [0, -10, 0],
            rotate: [0, 5, -5, 0]
          }}
          transition={{ 
            duration: 4, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="absolute top-1/3 right-20 text-2xl opacity-40"
        >
          💫
        </motion.div>
      </div>
    </>
  );
};

export default Homepage;

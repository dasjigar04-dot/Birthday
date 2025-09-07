
    import React, { useState } from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { Button } from '@/components/ui/button';
    import { Heart, Mail, Smile, Star } from 'lucide-react';
    import { useToast } from '@/components/ui/use-toast';
    import { cn } from "@/lib/utils";

    const StarRating = () => {
        const [rating, setRating] = useState(0);
        const [hover, setHover] = useState(0);
        const [submitted, setSubmitted] = useState(false);
        const { toast } = useToast();

        const handleSubmitRating = (ratingValue) => {
            setRating(ratingValue);
            setSubmitted(true);
            localStorage.setItem('nehaSurpriseSiteRating', ratingValue);
            toast({
                title: "💖 Thank you for the rating!",
                description: `You gave ${ratingValue} stars. My heart is full!`,
            });
        };

        if(submitted) {
          return (
            <div className="text-center p-4 bg-lavender-mist/50 rounded-lg">
              <p className="font-dreamy text-2xl text-dreamy-purple">Thank you for your feedback!</p>
            </div>
          )
        }

        return (
            <div className="flex flex-col items-center gap-4">
                <p className="text-xl text-text-dreamy font-semibold">How much would you rate this site and the efforts?</p>
                <div className="flex space-x-2">
                    {[...Array(5)].map((star, index) => {
                        const ratingValue = index + 1;
                        return (
                            <motion.label key={index} whileHover={{ scale: 1.2, y: -5 }} whileTap={{ scale: 0.9 }}>
                                <input
                                    type="radio"
                                    name="rating"
                                    value={ratingValue}
                                    onClick={() => handleSubmitRating(ratingValue)}
                                    className="hidden"
                                />
                                <Star
                                    className={cn("cursor-pointer transition-colors duration-200",
                                        ratingValue <= (hover || rating) ? "text-yellow-400 fill-yellow-400" : "text-gray-400"
                                    )}
                                    size={40}
                                    onMouseEnter={() => setHover(ratingValue)}
                                    onMouseLeave={() => setHover(0)}
                                />
                            </motion.label>
                        );
                    })}
                </div>
            </div>
        );
    };

    const ThankYouPage = () => {
      const instagramUsername = "siddh__143___"; // Replace this!
      const instagramLink = `https://www.instagram.com/${instagramUsername}/`;
      const { toast } = useToast();

      const handleContact = () => {
        if (instagramUsername === "YOUR_INSTAGRAM_USERNAME_HERE") {
            toast({
              title: '🚧 Awaiting Your Info!',
              description: 'Please ask your developer to add your Instagram username to make this button work!',
              variant: 'destructive',
            });
            return;
        }
        window.open(instagramLink, '_blank', 'noopener,noreferrer');
      };

      return (
        <>
          <Helmet>
            <title>With All My Love | Neha's Surprise</title>
            <meta name="description" content="A heartfelt closing message for Neha." />
          </Helmet>
          <div className="flex flex-col items-center justify-center text-center p-6 bg-blush-pink/30 rounded-xl shadow-xl animate-slideInUp py-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "circOut" }}
            >
              <Heart className="w-24 h-24 text-dreamy-purple mb-6 animate-pulse" />
            </motion.div>
            
            <motion.h1 
              className="text-5xl md:text-6xl font-dreamy text-dreamy-purple mb-6"
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            >
              Thank You, My Everything
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl text-text-dark mb-8 max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            >
Neha,
This little corner of the web is just a whisper of what my heart feels for you. Like a diary written in stardust, it holds fragments of the laughter we’ve shared, the glances we’ve stolen, and the love that grows silently between every heartbeat.

You are not just a chapter in my story — you are the ink, the pages, the plot twist I never saw coming but always needed. Every memory we make feels like a constellation forming, and with each one, the sky of my life glows a little brighter.

Thank you for being the rhythm in my silence, the warmth in my chaos, and the most beautiful reason behind my every smile. Here’s to many more memories, a thousand more dreams, and a love that never stops unfolding.            </motion.p>
            
            <motion.p 
              className="text-lg text-text-dreamy font-semibold mb-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Happy Birthday, Balak🐣! <Smile className="inline-block ml-1 h-6 w-6" />
            </motion.p>
            
            <motion.div
              className="mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <StarRating />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.0 }}
            >
              <Button 
                onClick={handleContact} 
                className="bg-dreamy-purple text-white hover:bg-lavender-mist hover:text-dreamy-purple transition-all text-lg px-8 py-4 shadow-lg"
              >
                <Mail className="mr-2 h-5 w-5" /> Message Me on Instagram
              </Button>
            </motion.div>
             <div className="mt-12">
                <img  alt="a blurry love" className="rounded-lg shadow-lg object-cover max-w-md w-full h-auto" src="/Images/blurryphoto.jpg" />
            </div>
          </div>
        </>
      );
    };

    export default ThankYouPage;
  
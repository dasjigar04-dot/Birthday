// SongsPage.jsx
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { Music, PlayCircle, PlusCircle, X } from 'lucide-react';

import { db } from '@/firebase';
import { collection, addDoc, getDocs } from 'firebase/firestore';

const initialSongsData = [
  {
    id: 1,
    title: "Perfect",
    artist: "Ed Sheeran",
    reason: "Because every moment with you feels just perfect.",
    youtubeLink: "https://www.youtube.com/watch?v=2Vv-BfVoq4g" 
  },
  {
    id: 2,
    title: "Those Eyes",
    artist: "New West",
    reason: "I've got my eye on you...",
    youtubeLink: "https://www.youtube.com/watch?v=GDND88fqt1o"
  },
  {
    id: 3,
    title: "Samjhawan",
    artist: "Arijit x Shreya",
    reason: "How can this song can't remind me of you? It was the song you 1st sang for me",
    youtubeLink: "https://www.youtube.com/watch?v=H2f7MZaw3Yo"
  },
  {
    id: 4,
    title: "At My Worst",
    artist: "Pink Sweats",
    reason: "I can be somebody who can love you at your worst...",
    youtubeLink: "https://www.youtube.com/watch?v=8CEJoCr_9UI"
  }
];

const SongsPage = () => {
  const { toast } = useToast();
  const [songs, setSongs] = useState(initialSongsData);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newSongTitle, setNewSongTitle] = useState('');
  const [newSongArtist, setNewSongArtist] = useState('');
  const [newSongReason, setNewSongReason] = useState('');
  const [newSongLink, setNewSongLink] = useState('');

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const snapshot = await getDocs(collection(db, 'songs'));
        const firestoreSongs = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        if (firestoreSongs.length > 0) {
          setSongs(firestoreSongs);
        }
      } catch (error) {
        console.error("Error fetching songs:", error);
        toast({
          title: "Oops!",
          description: "Couldn't load songs from Firestore.",
          variant: "destructive",
        });
      }
    };

    fetchSongs();
  }, []);

  const handleAddSong = async () => {
    if (!newSongTitle.trim() || !newSongArtist.trim() || !newSongLink.trim()) {
      toast({
        title: "Hold Up!",
        description: "Please fill in the title, artist, and YouTube link for the new song.",
        variant: "destructive",
      });
      return;
    }

    if (!newSongLink.includes("youtube.com/watch?v=")) {
      toast({
        title: "Invalid Link!",
        description: "Please provide a valid YouTube watch link (e.g., youtube.com/watch?v=VIDEO_ID).",
        variant: "destructive",
      });
      return;
    }

    const newSong = {
      title: newSongTitle,
      artist: newSongArtist,
      reason: newSongReason || "It just reminds me of you! ❤️",
      youtubeLink: newSongLink
    };

    try {
      const docRef = await addDoc(collection(db, 'songs'), newSong);
      const addedSong = { id: docRef.id, ...newSong };
      setSongs(prev => [...prev, addedSong]);
      toast({
        title: "Song Added! 🎶",
        description: `${newSongTitle} by ${newSongArtist} is now part of our soundtrack.`,
      });
    } catch (err) {
      console.error("Error adding song:", err);
      toast({
        title: "Firestore Error",
        description: "Could not save song to Firestore.",
        variant: "destructive",
      });
    }

    setNewSongTitle('');
    setNewSongArtist('');
    setNewSongReason('');
    setNewSongLink('');
    setShowAddModal(false);
  };

  const handlePlaySong = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
    toast({
      title: "🎶 Now Playing...",
      description: "Hope you enjoy the music! (Opened in a new tab)",
    });
  };

  return (
    <>
      <Helmet>
        <title>Our Romantic Playlist | Neha's Surprise</title>
        <meta name="description" content="A collection of romantic songs that remind me of Neha, with YouTube links." />
      </Helmet>

      <div className="py-8 animate-slideInUp">
        <motion.h1 
          className="text-4xl md:text-5xl font-dreamy text-dreamy-purple text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          The Soundtrack Which Reminds Me of You
        </motion.h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {songs.map((song, index) => (
            <motion.div
              key={song.id || index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, boxShadow: "0px 8px 15px rgba(106, 13, 173, 0.15)" }}
            >
              <Card className="bg-white/80 backdrop-blur-sm shadow-xl h-full flex flex-col">
                <CardHeader className="flex-row items-center gap-4">
                  <div className="p-3 bg-blush-pink rounded-full">
                    <Music className="w-8 h-8 text-dreamy-purple" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl text-dreamy-purple !font-dreamy">{song.title}</CardTitle>
                    <CardDescription className="text-text-dark">{song.artist}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="text-text-dark leading-relaxed flex-grow">
                  <p className="italic">"{song.reason}"</p>
                </CardContent>
                <CardFooter>
                  <Button 
                    onClick={() => handlePlaySong(song.youtubeLink)} 
                    className="w-full bg-dreamy-purple text-white hover:bg-lavender-mist hover:text-dreamy-purple transition-colors"
                  >
                    <PlayCircle className="mr-2 h-5 w-5" /> Play on YouTube
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button onClick={() => setShowAddModal(true)} className="bg-dreamy-purple text-white hover:bg-lavender-mist hover:text-dreamy-purple transition-all text-lg px-8 py-6">
            <PlusCircle className="mr-2 h-5 w-5" /> Add More Songs
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-[100]"
            onClick={() => setShowAddModal(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-soft-cream rounded-xl max-w-lg w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-dreamy text-dreamy-purple">Add a New Song</h3>
                <Button variant="ghost" size="icon" onClick={() => setShowAddModal(false)} className="text-dreamy-purple">
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="newSongTitle" className="text-text-dark">Song Title</Label>
                  <Input 
                    id="newSongTitle" 
                    value={newSongTitle} 
                    onChange={(e) => setNewSongTitle(e.target.value)} 
                    placeholder="e.g., Perfect"
                    className="border-dreamy-purple/50 focus:border-dreamy-purple"
                  />
                </div>
                <div>
                  <Label htmlFor="newSongArtist" className="text-text-dark">Artist</Label>
                  <Input 
                    id="newSongArtist" 
                    value={newSongArtist} 
                    onChange={(e) => setNewSongArtist(e.target.value)} 
                    placeholder="e.g., Ed Sheeran"
                    className="border-dreamy-purple/50 focus:border-dreamy-purple"
                  />
                </div>
                <div>
                  <Label htmlFor="newSongReason" className="text-text-dark">Why it's special (optional)</Label>
                  <Input 
                    id="newSongReason" 
                    value={newSongReason} 
                    onChange={(e) => setNewSongReason(e.target.value)} 
                    placeholder="e.g., Our first dance song!"
                    className="border-dreamy-purple/50 focus:border-dreamy-purple"
                  />
                </div>
                <div>
                  <Label htmlFor="newSongLink" className="text-text-dark">YouTube Link</Label>
                  <Input 
                    id="newSongLink" 
                    type="url"
                    value={newSongLink} 
                    onChange={(e) => setNewSongLink(e.target.value)} 
                    placeholder="https://www.youtube.com/watch?v=..."
                    className="border-dreamy-purple/50 focus:border-dreamy-purple"
                  />
                </div>
                <Button onClick={handleAddSong} className="w-full bg-dreamy-purple text-white hover:bg-lavender-mist hover:text-dreamy-purple">
                  <Music className="mr-2 h-4 w-4" /> Add Song
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SongsPage;

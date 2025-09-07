import React, { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/components/ui/use-toast';
import { Lock, Unlock, Gift, Lightbulb, Mic, Flower, Send, Heart } from 'lucide-react';
import { cn } from '@/lib/utils';

import { db } from '@/firebase';
import { collection, addDoc,} from 'firebase/firestore';

const SECRET_PASSWORD = "wing wing wing";
const PASSWORD_HINT = "Hint: Remember that bird joke at work? You asked me to say something three times... then picked up the paper telephone.";

const subtitlesData = [
  { start: 1, end: 4, text: "Hey Neha... if you're hearing this, it means you've unlocked something special." },
  { start: 5, end: 9, text: "I'm not the best with words sometimes, so I wanted to just... speak from the heart." },
  { start: 10, end: 15, text: "Every moment with you feels like a beautiful song, one I never want to end." },
  { start: 16, end: 20, text: "You've brought so much color and light into my world." },
  { start: 21, end: 25, text: "Thank you for being you. Thank you for being mine." },
  { start: 26, end: 28, text: "Happy birthday, my love." }
];

const VoiceNotePlayer = () => {
  const [showPoems, setShowPoems] = useState(false);

  return (
    <div className="my-8 p-6 bg-soft-cream/50 rounded-lg shadow-inner">
      <div className="flex items-center gap-4 mb-4">
        <Mic className="w-8 h-8 text-dreamy-purple" />
        <h3 className="text-2xl font-dreamy text-dreamy-purple">A Message For You</h3>
      </div>
      <p className="text-sm text-text-dark mb-4">I recorded something for you. Put on your headphones and press play. ❤️</p>
      <audio
        controls
        className="w-full"
        src="/audio/special-message.mp3"
      >
        Your browser does not support the audio element.
      </audio>

      <div className="text-center mt-6">
        <Button
          variant="link"
          onClick={() => setShowPoems(!showPoems)}
          className="text-dreamy-purple"
        >
          {showPoems ? 'Hide' : 'Show'} Poems
        </Button>
      </div>

      <AnimatePresence>
        {showPoems && (
          <motion.div
            className="mt-4 space-y-6 text-center"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="text-text-dark text-lg leading-relaxed space-y-4">
              <p className="font-dreamy text-xl text-dreamy-purple">🌌 “Even the Beautiful Things Fall Short…”</p>
              <p>I would honor you with the sun,<br />but it burns my skin...<br /><strong>You?</strong><br />You only bring warmth.</p>
              <p>I would honor you with the moon,<br />but it only shines for 15 days...<br /><strong>You?</strong><br />You glow every time I look at you.</p>
              <p>I would honor you with the stars,<br />but they are so far, so untouchable...<br /><strong>You?</strong><br />You stayed close — even in silence.</p>
              <p>I would honor you with the ocean,<br />but it holds storms inside...<br /><strong>You?</strong><br />You calm the chaos in me.</p>
              <p>I would honor you with the roses,<br />but even they come with thorns...<br /><strong>You?</strong><br />You healed wounds I never spoke of.</p>
              <p>I would honor you with a poem,<br />but words fail me sometimes...<br /><strong>You?</strong><br />You’re the reason I want to keep writing.</p>
            </div>

            <hr className="border-dreamy-purple/20" />

            <div className="text-text-dark text-lg leading-relaxed space-y-3">
              <p>If I’m a movie, then you are the soundtrack people remember.</p>
              <p>If I’m a diamond, then you are the worker who shaped it.</p>
              <p>If I’m a monitor, you’re my keyboard and mouse.</p>
              <p>If I’m a god, you are the hope.</p>
              <p>If I’m a relationship, then you’re the communication that keeps it alive.</p>
              <p>If I’m sharp light, then you are that sweet darkness that eyes fall in love with.</p>
              <p>If I’m a warrior, you’re my sword.</p>
              <p>If I’m a pimple, you’re my skincare routine 😂</p>
              <p>If I’m the earth, you are my sun, because I revolve around you.</p>
              <p>If I’m a question, you are my ChatGPT 😉</p>
              <p>If I’m dry skin, you are my moisturizer 😌</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};


const TulipAnimation = () => (
  <div className="my-8 p-6 flex flex-col items-center text-center">
    <div className="flex justify-center items-end h-64 w-64">
      {[-20, 20].map((rotation, i) => (
        <motion.svg
          key={i}
          viewBox="0 0 100 150"
          className="w-32 h-48"
          style={{ rotate: `${rotation}deg`, originX: '50px', originY: '150px' }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.8 }}
        >
          <motion.path
            d="M 50 150 V 50"
            stroke="#66BB6A"
            strokeWidth="4"
            variants={{
              hidden: { pathLength: 0 },
              visible: { pathLength: 1, transition: { duration: 2, delay: i * 0.3, ease: 'easeInOut' } }
            }}
          />
          <motion.path
            d="M 50 60 C 20 60, 20 20, 50 10 C 80 20, 80 60, 50 60 Z"
            fill="#F48FB1"
            variants={{
              hidden: { scale: 0, opacity: 0 },
              visible: { scale: 1, opacity: 1, transition: { duration: 1.5, delay: 1.5 + i * 0.3, ease: [0.43, 0.13, 0.23, 0.96] } }
            }}
            style={{ originY: '60px' }}
          />
        </motion.svg>
      ))}
    </div>
    <motion.p
      className="text-xl font-dreamy text-dreamy-purple mt-4"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1, delay: 2.5 }}
    >
      Growing together, blooming in love.
    </motion.p>
  </div>
);

const DesireForm = () => {
  const [desire, setDesire] = useState('');
  const { toast } = useToast();

  const handleSubmitDesire = async () => {
    if (!desire.trim()) {
      toast({
        title: "Don't be shy!",
        description: "Please share what you truly desire.",
        variant: "destructive",
      });
      return;
    }

    try {
      await addDoc(collection(db, 'desires'), {
        message: desire,
        // timestamp: Timestamp.now(),
      });

      toast({
        title: "Thank you for sharing your heart ❤️",
        description: "Your wish has been noted and cherished.",
      });

      setDesire('');
    } catch (error) {
      console.error("Error writing desire to Firestore: ", error);
      toast({
        title: "Something went wrong",
        description: "Couldn't save your wish. Try again later.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="my-8 p-6 bg-soft-cream/50 rounded-lg shadow-inner">
      <div className="flex items-center gap-4 mb-4">
        <Heart className="w-8 h-8 text-dreamy-purple" />
        <h3 className="text-2xl font-dreamy text-dreamy-purple">One Last Question...</h3>
      </div>
      <p className="text-text-dark mb-4">"What do you truly desire? I want to give you that, anything... it's not necessary that it must be physical thing."</p>
      <Textarea
        value={desire}
        onChange={(e) => setDesire(e.target.value)}
        placeholder="Tell me your heart's desire..."
        className="min-h-[100px] border-dreamy-purple/50 focus:border-dreamy-purple bg-white"
      />
      <Button onClick={handleSubmitDesire} className="w-full mt-4 bg-dreamy-purple text-white hover:bg-lavender-mist hover:text-dreamy-purple transition-colors">
        <Send className="mr-2 h-4 w-4" /> Send My Wish
      </Button>
    </div>
  );
};

const SecretPage = () => {
  const [password, setPassword] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password.toLowerCase() === SECRET_PASSWORD) {
      setIsUnlocked(true);
      toast({
        title: "✨ Unlocked! ✨",
        description: "The secret is revealed!",
      });
    } else {
      toast({
        title: "🔒 Oops!",
        description: "That's not the key. Try the hint! (Remember, it's all lowercase, same word thrice)",
        variant: "destructive",
      });
      setPassword('');
    }
  };

  return (
    <>
      <Helmet>
        <title>A Secret For You | Neha's Surprise</title>
        <meta name="description" content="A password-protected page with a heartfelt message for Neha." />
      </Helmet>
      <div className="py-8 flex flex-col items-center justify-center animate-slideInUp">
        <motion.h1
          className="text-4xl md:text-5xl font-dreamy text-dreamy-purple text-center mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          {isUnlocked ? "A Few Secrets..." : "Unlock a Secret Message"}
        </motion.h1>

        <Card className="w-full max-w-2xl bg-white/80 backdrop-blur-sm shadow-xl">
          {isUnlocked ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="p-4 sm:p-6"
            >
              <VoiceNotePlayer />
              <hr className="my-8 border-dreamy-purple/20" />
              <TulipAnimation />
              <hr className="my-8 border-dreamy-purple/20" />
              <DesireForm />
              <CardFooter className="flex justify-center mt-8">
                <Button onClick={() => { setIsUnlocked(false); setPassword(''); }} className="bg-dreamy-purple text-white hover:bg-lavender-mist hover:text-dreamy-purple transition-colors">
                  <Lock className="mr-2 h-4 w-4" /> Lock it Again
                </Button>
              </CardFooter>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit}>
              <CardHeader className="text-center">
                <Lock className="w-12 h-12 text-dreamy-purple mx-auto mb-3" />
                <CardTitle className="text-2xl font-dreamy text-dreamy-purple">Enter the Secret Code</CardTitle>
                <CardDescription className="text-text-dark mt-2 flex items-center justify-center text-center px-4">
                  <Lightbulb className="w-4 h-4 mr-2 text-yellow-500 flex-shrink-0" />
                  <span>{PASSWORD_HINT}</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 px-6">
                <div>
                  <Label htmlFor="password" className="sr-only">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="What's our special something?"
                    className="border-dreamy-purple/50 focus:border-dreamy-purple text-center"
                  />
                </div>
              </CardContent>
              <CardFooter className="px-6 pb-6">
                <Button type="submit" className="w-full bg-dreamy-purple text-white hover:bg-lavender-mist hover:text-dreamy-purple transition-colors">
                  <Unlock className="mr-2 h-4 w-4" /> Unlock
                </Button>
              </CardFooter>
            </form>
          )}
        </Card>
      </div>
    </>
  );
};

export default SecretPage;

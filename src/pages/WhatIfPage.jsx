import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';
import { Brain, Users, Ghost, PlusCircle, BookOpen, X, ChevronDown, ChevronUp } from 'lucide-react';

import { db } from '@/firebase'; // Ensure your firebase config is correctly set
import { collection, getDocs, addDoc } from 'firebase/firestore';

const initialStoriesData = [
  {
    id: 'init-1',
    title: "What if we met in a zombie apocalypse?",
    story: `You were throwing burning wood at zombies like it’s Holi, and I was yelling, “This is not how fire works!!

We hid in a treehouse made of half-broken doors and tied it with shoelaces and hope
Zombies were slow, but your attitude was faster.
You kicked one in the face and said, “Not today, bro.”

Somehow, in that mess of growls, smoke, and your madness —
we laughed. We made it.
Because even the end of the world couldn’t stop us from starting.`,
    iconName: "Users"
  },
  {
    id: 'init-2',
    title: "What if we *were* zombies?",
    story: `We weren’t like the others.

While the rest moaned 'braaainsss,'
we moaned 'boooksss'

You used to fix my rotting arm with duct tape and say,
'Still handsome... kinda.'

I’d chase you through abandoned malls not to eat you,
but to gift you a broken necklace I found in aisle 6.

We never needed hearts to fall in love —
'cause ours fell out ages ago.

But still, somehow…
you were the only one who made my dead heart skip a beat.`,
    iconName: "Ghost"
  },
  {
    id: 'init-3',
    title: "What if we were the last two humans pretending to be zombies to survive?",
    story: `We walked with limp legs, dragged our feet, and grunted like pros.
Every time a zombie passed by, we’d do a little “urghhh” and high-five behind our backs.

You even smeared ketchup on your face once and said,
“Too realistic?” I said, “Too cute.”

At night, we’d hide in abandoned houses, whispering jokes while the undead roamed outside.
We were the only two humans left... and somehow still found a way to laugh.

Survival was hard. Pretending was harder.
But falling in love while faking brain cravings?

That was effortless. 🧟‍♂️💜🧟‍♀️`,
    iconName: "Brain"
  }
];

const icons = {
  Users: <Users className="w-8 h-8 sm:w-10 sm:h-10 text-dreamy-purple" />,
  Ghost: <Ghost className="w-8 h-8 sm:w-10 sm:h-10 text-dreamy-purple" />,
  Brain: <Brain className="w-8 h-8 sm:w-10 sm:h-10 text-dreamy-purple" />,
  BookOpen: <BookOpen className="w-8 h-8 sm:w-10 sm:h-10 text-dreamy-purple" />
};

const WhatIfPage = () => {
  const { toast } = useToast();
  const [stories, setStories] = useState([]);
  const [expandedStoryId, setExpandedStoryId] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newStoryTitle, setNewStoryTitle] = useState('');
  const [newStoryContent, setNewStoryContent] = useState('');

  useEffect(() => {
     setStories(initialStoriesData);

  // Fetch Firestore stories in background and append them
  const fetchStories = async () => {
    try {
      const snapshot = await getDocs(collection(db, 'whatIfStories'));
      const firestoreStories = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      // Merge only if unique (optional)
      setStories(prev => [...prev, ...firestoreStories]);
    } catch (error) {
      console.error("Firestore error:", error);
      toast({
        title: "Error",
        description: "Couldn't load stories from server.",
        variant: "destructive",
      });
    }
  };

  fetchStories();
}, []);

  const handleToggleStory = (id) => {
    setExpandedStoryId(prev => (prev === id ? null : id));
  };

  const handleAddStory = async () => {
    if (!newStoryTitle.trim() || !newStoryContent.trim()) {
      toast({
        title: "Hold on!",
        description: "Please provide both a title and story content.",
        variant: "destructive",
      });
      return;
    }

    const newStory = {
      title: newStoryTitle,
      story: newStoryContent,
      iconName: "BookOpen"
    };

    try {
      const docRef = await addDoc(collection(db, 'whatIfStories'), newStory);
      setStories(prev => [...prev, { id: docRef.id, ...newStory }]);
      setNewStoryTitle('');
      setNewStoryContent('');
      setShowAddModal(false);
      toast({
        title: "Scenario Added! 🌠",
        description: "A new adventure has entered the 'What If' universe.",
      });
    } catch (error) {
      console.error("Add error:", error);
      toast({
        title: "Error",
        description: "Could not add your story. Please try again.",
        variant: "destructive"
      });
    }
  };

  return (
    <>
      <Helmet>
        <title>What If... Adventures | Neha's Surprise</title>
        <meta name="description" content="Creative and fun 'What If' love stories." />
      </Helmet>

      <div className="py-8 animate-slideInUp">
        <motion.h1 
          className="text-4xl md:text-5xl font-dreamy text-dreamy-purple text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          Our "What If..." Universe
        </motion.h1>

        <div className="max-w-2xl mx-auto space-y-6 sm:space-y-8 px-4">
          {stories.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              layout
            >
              <Card className="bg-white/80 backdrop-blur-sm shadow-xl w-full overflow-hidden">
                <CardHeader 
                  className="flex flex-row items-center justify-between p-4 sm:p-6 cursor-pointer hover:bg-lavender-mist/30 transition-colors"
                  onClick={() => handleToggleStory(item.id)}
                >
                  <div className="flex items-center space-x-3 sm:space-x-4">
                    <div className="p-2 sm:p-3 bg-lavender-mist rounded-full inline-block">
                      {icons[item.iconName] || icons.BookOpen}
                    </div>
                    <CardTitle className="text-lg sm:text-xl text-dreamy-purple !font-dreamy leading-tight">
                      {item.title}
                    </CardTitle>
                  </div>
                  {expandedStoryId === item.id ? (
                    <ChevronUp className="w-5 h-5 text-dreamy-purple" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-dreamy-purple" />
                  )}
                </CardHeader>

                <AnimatePresence initial={false}>
                  {expandedStoryId === item.id && (
                    <motion.section
                      key="content"
                      initial="collapsed"
                      animate="open"
                      exit="collapsed"
                      variants={{
                        open: { opacity: 1, height: "auto" },
                        collapsed: { opacity: 0, height: 0 }
                      }}
                      transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                    >
                      <CardContent className="p-4 sm:p-6 pt-0 text-text-dark leading-relaxed">
                        <p>{item.story}</p>
                      </CardContent>
                    </motion.section>
                  )}
                </AnimatePresence>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            onClick={() => setShowAddModal(true)} 
            className="bg-dreamy-purple text-white hover:bg-lavender-mist hover:text-dreamy-purple transition-all text-lg px-8 py-6"
          >
            <PlusCircle className="mr-2 h-5 w-5" /> Dream Up More Scenarios?
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-[100] backdrop-blur-sm"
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
                <h3 className="text-2xl font-dreamy text-dreamy-purple">Add New "What If..."</h3>
                <Button variant="ghost" size="icon" onClick={() => setShowAddModal(false)} className="text-dreamy-purple">
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="newStoryTitle" className="text-text-dark">Title</Label>
                  <Input 
                    id="newStoryTitle" 
                    value={newStoryTitle} 
                    onChange={(e) => setNewStoryTitle(e.target.value)} 
                    placeholder="e.g., What if we were superheroes?"
                    className="border-dreamy-purple/50 focus:border-dreamy-purple"
                  />
                </div>
                <div>
                  <Label htmlFor="newStoryContent" className="text-text-dark">Story</Label>
                  <Textarea
                    id="newStoryContent"
                    value={newStoryContent}
                    onChange={(e) => setNewStoryContent(e.target.value)}
                    placeholder="Unleash your imagination..."
                    className="border-dreamy-purple/50 focus:border-dreamy-purple min-h-[120px]"
                  />
                </div>
                <Button onClick={handleAddStory} className="w-full bg-dreamy-purple text-white hover:bg-lavender-mist hover:text-dreamy-purple">
                  <Brain className="mr-2 h-4 w-4" /> Add Scenario
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default WhatIfPage;

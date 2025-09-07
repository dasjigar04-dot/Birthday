// File: OurMemoriesPage.jsx

import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea'; 
import { useToast } from '@/components/ui/use-toast';
import { BookOpenText, Milestone, PlusCircle, CalendarDays, X } from 'lucide-react';
import { db } from '@/firebase';
import { collection, addDoc, getDocs, query, orderBy } from 'firebase/firestore';

    const initialMemoriesData = [
      {
        id: 1,
        date: "Sept-Oct,2021",
        title: "The First Glance (Masked Eyes, Unmasked Feelings)✨",
        description: "The first time I saw her… It was COVID time, we were in 11th, and everyone was wearing masks — so was she. I saw her sitting on the 3rd bench, and only her eyes were visible from the side. And honestly, I fell for her right then and there...",
        iconName: "BookOpenText"
      },
      {
        id: 2,
        date: "Dec-Jan,2022",
        title: "A Question That Changed Everything 💌",
        description: "One day after school, she suddenly came to me and asked, “Will you be my friend?” Like, seriously — that’s exactly what I wanted to ask her but didn’t. I don’t know how, but somehow she knew. Maybe it was a sign from God… and instead of waiting for me, she came. Of course, I said yes.",
        iconName: "Milestone"
      },
      {
        id: 3,
        date: "Sometime in 2022",
        title: "The Bench, The Book, and the Buzz 💖",
        description: "I don’t remember the exact month, but I was sitting on my bench and didn’t realize she was walking toward me. A few seconds later, she stood right in front of me and asked for a Statistics book. Every single classmate started shouting, “WHOA!” like they had just witnessed something unreal.",
        iconName: "PlusCircle"
      },
      {
        id: 4,
        date: "Mid-Oct, 2022",
        title: "The Unlocked Gate & the Empty School Adventure 💌",
        description: "It was Diwali time, and our school hadn’t officially announced the vacation yet. We assumed it might still be open after exams, so we went — but it looked closed. She arrived first with some friends and checked the gate. They saw a lock and thought it was shut. I came a little later, checked the gate myself, and saw that the lock was just hanging there — it wasn’t actually locked. I said, “It’s not locked,” with a bit of attitude in front of all the college students standing around. She was right there, watching, and I didn’t even realize. Later, we both entered the empty school — no one else was there. It reminded me of the series ImMature, and she instantly said the same.",
        iconName: "BookOpenText"
      },
      {
        id: 5,
        date: "27th Nov, 2022",
        title: "Mojito & Memories — Our First Time Out",
        description: "The first time we were together outside school. We went for dinner — me, her, my sister, and one of my friends. That night we shared a mojito from the same glass… and I still have that photo.",
        iconName: "Milestone"
      },
      {
        id: 6,
        date: "3rd Jan, 2023",
        title: "A Cold Night, A Warm Gesture",
        description: "It was my birthday — winter season, late at night around 10:30 PM. We were dropping her home. She said she was feeling cold… I immediately removed my jacket and gave it to her. That moment still stays with me.",
        iconName: "PlusCircle"
      },
      {
        id: 7,
        date: "23rd Jan, 2023",
        title: "The Hug That Spoke Volumes",
        description: "We hugged for the first time… It was my sister’s birthday. She had invited everyone, and during the photoshoot — it just happened.",
        iconName: "BookOpenText"
      },
      {
        id: 8,
        date: "June, 2023",
        title: "Our First Job, Our Empty Road",
        description: "We did our first job together. It felt so wholesome — just me and her going home on an empty road, spending almost 5–7 hours together every day.",
        iconName: "Milestone"
      },
      {
        id: 9,
        date: "July, 2023",
        title: "The Shirt & the Smile",
        description: "I received my first gift from her — a checked black-and-grey shirt. It looked so good, and I still cherish it.",
        iconName: "PlusCircle"
      },
      {
        id: 10,
        date: "11th October, 2024",
        title: "💑 The Balcony, the Silence, and Just Us",
        description: "Our first real date — just me and her. We stood together in the balcony of the mall, soaking in the view, the silence, and the warmth between us. Everything felt still for a moment, like the world paused just so we could remember what it felt like to simply be... together.",
        iconName: "BookOpenText"
      },
      {
        id: 11,
        date: "25th May, 2025",
        title: "🎡 The Fair That Felt Like a Dream.",
        description: "We went to the fair again — and somehow, everything just felt right. The sky looked softer, the wind carried a strange kind of peace, and every ride, every moment felt like it paused time. It wasn’t just a day out… it was one of those rare days you wish you could live in forever.",
        iconName: "PlusCircle"
      }
    ];


const icons = {
  BookOpenText: <BookOpenText className="w-6 h-6 sm:w-8 sm:h-8 text-dreamy-purple" />,
  Milestone: <Milestone className="w-6 h-6 sm:w-8 sm:h-8 text-dreamy-purple" />,
  PlusCircle: <PlusCircle className="w-6 h-6 sm:w-8 sm:h-8 text-dreamy-purple" />,
  CalendarDays: <CalendarDays className="w-6 h-6 sm:w-8 sm:h-8 text-dreamy-purple" />
};

const OurMemoriesPage = () => {
  const { toast } = useToast();
  const [memories, setMemories] = useState(initialMemoriesData);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newMemoryDate, setNewMemoryDate] = useState('');
  const [newMemoryTitle, setNewMemoryTitle] = useState('');
  const [newMemoryDescription, setNewMemoryDescription] = useState('');

  useEffect(() => {
    const fetchMemories = async () => {
      try {
        const q = query(collection(db, 'memories'), orderBy('createdAt', 'asc'));
        const querySnapshot = await getDocs(q);
        const fetchedMemories = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setMemories(prev => [...prev, ...fetchedMemories]);
      } catch (error) {
        console.error("Error fetching from Firestore:", error);
        toast({
          title: "Error loading stories",
          description: "Couldn't fetch stories from Firestore.",
          variant: "destructive"
        });
      }
    };

    fetchMemories();
  }, []);

  const handleAddMemory = async () => {
    if (!newMemoryDate || !newMemoryTitle.trim() || !newMemoryDescription.trim()) {
      toast({
        title: "Missing info!",
        description: "Fill all fields to add a memory.",
        variant: "destructive",
      });
      return;
    }

    const newMemory = {
      date: newMemoryDate,
      title: newMemoryTitle,
      description: newMemoryDescription,
      iconName: "CalendarDays",
      createdAt: new Date()
    };

    try {
      const docRef = await addDoc(collection(db, 'memories'), newMemory);
      setMemories(prev => [...prev, { id: docRef.id, ...newMemory }]);
      setNewMemoryDate('');
      setNewMemoryTitle('');
      setNewMemoryDescription('');
      setShowAddModal(false);
      toast({
        title: "Story Added! 💖",
        description: "Your memory was added successfully.",
      });
    } catch (error) {
      console.error("Add failed:", error);
      toast({
        title: "Error",
        description: "Could not save the memory.",
        variant: "destructive"
      });
    }
  };

  return (
    <>
      <Helmet>
        <title>Our Story Timeline | Neha's Surprise</title>
        <meta name="description" content="A timeline of our journey, filled with memories." />
      </Helmet>

      <div className="py-8 animate-slideInUp">
        <motion.h1 
          className="text-4xl md:text-5xl font-dreamy text-dreamy-purple text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          Our Unfolding Story
        </motion.h1>

        <div className="relative max-w-2xl md:max-w-3xl mx-auto px-4 sm:px-0">
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blush-pink via-lavender-mist to-light-peach rounded-full sm:transform sm:-translate-x-1/2"></div>

          {memories.map((memory, index) => (
            <motion.div 
              key={memory.id}
              className={`mb-10 sm:mb-12 flex items-start w-full ${index % 2 === 0 ? 'sm:flex-row-reverse sm:text-right' : 'sm:text-left'}`}
              initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className={`hidden sm:block w-1/2 ${index % 2 === 0 ? 'pr-4' : 'pl-4'}`}></div>
              <div className={`w-full sm:w-1/2 flex gap-x-4 ${index % 2 === 0 ? 'sm:pl-8 justify-end' : 'sm:pr-8 justify-start'} ${index % 2 !== 0 ? 'flex-row-reverse sm:flex-row' : 'flex-row sm:flex-row-reverse'}`}>
                <div className="relative pt-1">
                  <div className="p-3 rounded-full bg-blush-pink inline-block">
                    {icons[memory.iconName] || icons.CalendarDays}
                  </div>
                </div>
                <div className="flex-grow">
                  <Card className="bg-white/80 backdrop-blur-sm shadow-xl hover:shadow-dreamy-purple/30 transition-shadow duration-300 w-full">
                    <CardHeader className="p-4">
                      <p className="text-xs sm:text-sm text-text-dark font-semibold">{memory.date}</p>
                      <CardTitle className="text-xl sm:text-2xl text-dreamy-purple !font-dreamy">{memory.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                      <p className="text-text-dark text-sm sm:text-base leading-relaxed">{memory.description}</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button onClick={() => setShowAddModal(true)} className="bg-dreamy-purple text-white hover:bg-lavender-mist hover:text-dreamy-purple text-lg px-8 py-6">
            <PlusCircle className="mr-2 h-5 w-5" /> Add More Chapters to Our Story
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
                <h3 className="text-2xl font-dreamy text-dreamy-purple">Add a New Chapter</h3>
                <Button variant="ghost" size="icon" onClick={() => setShowAddModal(false)} className="text-dreamy-purple">
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="newMemoryDate">Date</Label>
                  <Input id="newMemoryDate" type="text" value={newMemoryDate} onChange={(e) => setNewMemoryDate(e.target.value)} />
                </div>
                <div>
                  <Label htmlFor="newMemoryTitle">Title</Label>
                  <Input id="newMemoryTitle" value={newMemoryTitle} onChange={(e) => setNewMemoryTitle(e.target.value)} />
                </div>
                <div>
                  <Label htmlFor="newMemoryDescription">Description</Label>
                  <Textarea id="newMemoryDescription" value={newMemoryDescription} onChange={(e) => setNewMemoryDescription(e.target.value)} />
                </div>
                <Button onClick={handleAddMemory} className="w-full bg-dreamy-purple text-white hover:bg-lavender-mist hover:text-dreamy-purple">
                  <BookOpenText className="mr-2 h-4 w-4" /> Add Chapter
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default OurMemoriesPage;

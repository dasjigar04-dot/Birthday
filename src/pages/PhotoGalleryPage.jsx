import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { X, PlusCircle, Image as ImageIcon } from 'lucide-react';

const initialPhotosData = [
  { id: 1, src: "/Images/eyes.jpg", description: "The spark that began it all!", alt: "Her eyes" },
  { id: 2, src: "/Images/mojito.jpg", description: "Two straws. One drink. Infinite sweetness.", alt: "Drinking Mojito" },
  { id: 3, src: "/Images/queen.jpg", description: "How do I even look at anyone else after this?", alt: "Neha the queen" },
  { id: 4, src: "/Images/looking.jpg", description: "Caught in your gaze while I was lost in mine", alt: "She looking at me" },
  { id: 5, src: "/Images/shoulder.jpg", description: "If love had a pose, this would be the sketch.", alt: "A rest that should never end" },
  { id: 6, src: "/Images/walk.jpg", description: "From behind, but never behind — always beside.", alt: "Endless walk" },
];

const PhotoGalleryPage = () => {
  const { toast } = useToast();
  const [photos, setPhotos] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newPhotoDescription, setNewPhotoDescription] = useState('');
  const [newPhotoAlt, setNewPhotoAlt] = useState('');
  const [newImageFile, setNewImageFile] = useState(null);

  useEffect(() => {
  const storedPhotos = localStorage.getItem('nehaSurprisePhotos');
  if (storedPhotos) {
    setPhotos(JSON.parse(storedPhotos));
  } else {
    setPhotos(initialPhotosData);
    localStorage.setItem('nehaSurprisePhotos', JSON.stringify(initialPhotosData)); // 👈 store them on first load
  }
}, []);


  // useEffect(() => {
  //   localStorage.setItem('nehaSurprisePhotos', JSON.stringify(photos));
  // }, [photos]);

  const handleAddPhoto = () => {
    if (!newPhotoDescription.trim() || !newPhotoAlt.trim() || !newImageFile) {
      toast({
        title: "Uh Oh!",
        description: "Please fill in all fields and upload a photo.",
        variant: "destructive",
      });
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const newPhoto = {
        id: Date.now(),
        src: reader.result,
        description: newPhotoDescription,
        alt: newPhotoAlt,
      };

      setPhotos([...photos, newPhoto]);
      setNewPhotoDescription('');
      setNewPhotoAlt('');
      setNewImageFile(null);
      setShowAddModal(false);

      toast({
        title: "Memory Added! ✨",
        description: "A new beautiful moment captured in our gallery.",
      });
    };

    reader.readAsDataURL(newImageFile);
  };

  return (
    <>
      <Helmet>
        <title>Our Cherished Memories | Neha's Surprise</title>
        <meta name="description" content="A gallery of our beautiful moments together. Full of nostalgia and love." />
      </Helmet>

      <div className="py-8 animate-slideInUp">
        <motion.h1
          className="text-4xl md:text-5xl font-dreamy text-dreamy-purple text-center mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          A Glimpse of Our Journey
        </motion.h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {photos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="group"
            >
              <Card className="overflow-hidden bg-white/70 backdrop-blur-sm shadow-lg h-full flex flex-col">
                <CardHeader className="p-0">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-64 object-cover rounded-t-lg transition-transform duration-300 ease-in-out group-hover:scale-110"
                  />
                </CardHeader>
                <CardContent className="flex-grow p-4">
                  <p className="text-text-dark text-center">{photo.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button onClick={() => setShowAddModal(true)} className="bg-dreamy-purple text-white hover:bg-lavender-mist hover:text-dreamy-purple transition-all text-lg px-8 py-6">
            <PlusCircle className="mr-2 h-5 w-5" /> Want to add more memories?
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
              className="bg-soft-cream rounded-xl max-w-md w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-dreamy text-dreamy-purple">Add a New Memory</h3>
                <Button variant="ghost" size="icon" onClick={() => setShowAddModal(false)} className="text-dreamy-purple">
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="newPhotoDescription" className="text-text-dark">Description</Label>
                  <Input
                    id="newPhotoDescription"
                    value={newPhotoDescription}
                    onChange={(e) => setNewPhotoDescription(e.target.value)}
                    placeholder="e.g., A magical moment"
                  />
                </div>
                <div>
                  <Label htmlFor="newPhotoAlt" className="text-text-dark">Image Alt Text</Label>
                  <Input
                    id="newPhotoAlt"
                    value={newPhotoAlt}
                    onChange={(e) => setNewPhotoAlt(e.target.value)}
                    placeholder="e.g., Smiling at the camera"
                  />
                </div>
                <div>
                  <Label htmlFor="newImageFile" className="text-text-dark">Upload Image</Label>
                  <Input
                    id="newImageFile"
                    type="file"
                    accept="image/*"
                    onChange={(e) => setNewImageFile(e.target.files[0])}
                  />
                  <p className="text-xs text-muted-foreground mt-1">Upload directly from your gallery (JPG, PNG, etc.).</p>
                </div>
                <Button onClick={handleAddPhoto} className="w-full bg-dreamy-purple text-white hover:bg-lavender-mist hover:text-dreamy-purple">
                  <ImageIcon className="mr-2 h-4 w-4" /> Add Memory
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default PhotoGalleryPage;

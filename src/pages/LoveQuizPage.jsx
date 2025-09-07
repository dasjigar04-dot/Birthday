import React, { useState, useEffect } from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { Button } from '@/components/ui/button';
    import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
    import { Label } from '@/components/ui/label';
    import { Input } from '@/components/ui/input';
    import { Textarea } from '@/components/ui/textarea';
    import { useToast } from '@/components/ui/use-toast';
    import { CheckCircle, Gift, Heart } from 'lucide-react';

    const quizQuestionsInitial = [
      {
        id: 1,
        question: "What's Neha's favorite comfort food after a long day?",
        options: ["Chocolate Ice Cream", "Spicy Ramen", "Cheesy Pizza", "A Warm Hug (and maybe some fries)"],
        answer: "A Warm Hug (and maybe some fries)",
        type: "mcq"
      },
      {
        id: 2,
        question: "If Neha could have any superpower, what would it be?",
        options: ["Teleportation (to visit loved ones!)", "Invisibility (for quiet moments)", "Healing (to help others)", "Mind Reading (uh oh!)"],
        answer: "Teleportation (to visit loved ones!)",
        type: "mcq"
      },
      {
        id: 3,
        question: "What's the most memorable 'inside joke' we share?",
        options: ["The 'Squirrel Incident'", "The 'Lost Keys Symphony'", "The 'Accidental Twin Outfits'", "The 'Talking Plant'"],
        answer: "The 'Squirrel Incident'",
        type: "mcq"
      },
      {
        id: 4,
        question: "Neha's dream vacation spot is likely...",
        options: ["A cozy cabin in the mountains", "A bustling city with lots of culture", "A serene beach with clear blue water", "A magical trip to Disneyland"],
        answer: "A serene beach with clear blue water",
        type: "mcq"
      },
      {
        id: 5,
        question: "In one sentence, what makes Neha the most special person in the world to you?",
        type: "long_answer",
        answer: "" 
      }
    ];

    const LoveQuizPage = () => {
      const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
      const [userAnswers, setUserAnswers] = useState({});
      const [showScore, setShowScore] = useState(false);
      const { toast } = useToast();
      const [quizQuestions, setQuizQuestions] = useState(quizQuestionsInitial);


      useEffect(() => {
        const storedAnswers = localStorage.getItem('nehaQuizAnswers');
        if (storedAnswers) {
          setUserAnswers(JSON.parse(storedAnswers));
        }
      }, []);

      const saveAnswersToLocalStorage = (answersToSave) => {
        localStorage.setItem('nehaQuizAnswers', JSON.stringify(answersToSave));
      };

      const handleAnswerOptionClick = (selectedOption) => {
        const currentQuestion = quizQuestions[currentQuestionIndex];
        const updatedAnswers = { ...userAnswers, [currentQuestion.id]: selectedOption };
        setUserAnswers(updatedAnswers);
        saveAnswersToLocalStorage(updatedAnswers);

        const nextQuestion = currentQuestionIndex + 1;
        if (nextQuestion < quizQuestions.length) {
          setCurrentQuestionIndex(nextQuestion);
        } else {
          setShowScore(true);
        }
      };
      
      const handleLongAnswerChange = (e) => {
        const currentQuestion = quizQuestions[currentQuestionIndex];
        const updatedAnswers = { ...userAnswers, [currentQuestion.id]: e.target.value };
        setUserAnswers(updatedAnswers);
        saveAnswersToLocalStorage(updatedAnswers);
      };

      const handleLongAnswerSubmit = () => {
         if (!userAnswers[quizQuestions[currentQuestionIndex].id] || userAnswers[quizQuestions[currentQuestionIndex].id].trim() === "") {
            toast({
                title: "Oops!",
                description: "Please share your heartfelt answer before submitting!",
                variant: "destructive"
            });
            return;
        }
        setShowScore(true);
        toast({
            title: "💖 Answer Received!",
            description: "Your beautiful words have been noted!",
        });
      };

      const restartQuiz = () => {
        setCurrentQuestionIndex(0);
        setUserAnswers({});
        setShowScore(false);
        localStorage.removeItem('nehaQuizAnswers');
      };
      
      const currentQuestion = quizQuestions[currentQuestionIndex];

      return (
        <>
          <Helmet>
            <title>Our Love Quiz | Neha's Surprise</title>
            <meta name="description" content="A fun quiz about our memories and Neha's favorites!" />
          </Helmet>
          <div className="py-8 flex flex-col items-center animate-slideInUp">
            <motion.h1 
              className="text-4xl md:text-5xl font-dreamy text-dreamy-purple text-center mb-10"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              How Well Do You Know Our Story?
            </motion.h1>

            <Card className="w-full max-w-xl bg-white/80 backdrop-blur-sm shadow-xl">
              {showScore ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <CardHeader className="text-center">
                    <CardTitle className="text-3xl font-dreamy text-dreamy-purple">Quiz Completed!</CardTitle>
                    <Heart className="w-16 h-16 text-dreamy-purple mx-auto my-4 animate-pulse" />
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-xl text-text-dark mb-6">
                      Doesn't matter how much you scored in the test, but my heart gives you 100/100! ❤️
                    </p>
                    <p className="text-md text-text-dark mb-6">
                      Thank you for playing, my love. Every answer, right or wrong, is a glimpse into our beautiful connection.
                    </p>
                     {userAnswers[quizQuestions.find(q => q.type === 'long_answer').id] && (
                        <div className="mt-4 p-4 bg-lavender-mist/50 rounded-lg">
                            <p className="text-sm text-text-dark font-semibold">Your beautiful words for the last question:</p>
                            <p className="text-text-dark italic">"{userAnswers[quizQuestions.find(q => q.type === 'long_answer').id]}"</p>
                        </div>
                    )}
                  </CardContent>
                  <CardFooter className="flex justify-center">
                    <Button onClick={restartQuiz} className="bg-dreamy-purple text-white hover:bg-lavender-mist hover:text-dreamy-purple transition-colors">
                      Play Again?
                    </Button>
                  </CardFooter>
                </motion.div>
              ) : (
                <motion.div
                  key={currentQuestionIndex}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.4 }}
                >
                  <CardHeader>
                    <CardTitle className="text-2xl text-dreamy-purple !font-dreamy">{`Question ${currentQuestionIndex + 1}/${quizQuestions.length}`}</CardTitle>
                    <CardDescription className="text-text-dark text-lg pt-2">{currentQuestion.question}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {currentQuestion.type === "mcq" ? (
                      <div className="space-y-3">
                        {currentQuestion.options.map((option, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            className={`w-full justify-start text-left h-auto py-3 text-text-dark hover:bg-lavender-mist hover:text-dreamy-purple transition-colors border-dreamy-purple/50 ${userAnswers[currentQuestion.id] === option ? 'bg-lavender-mist/70' : ''}`}
                            onClick={() => handleAnswerOptionClick(option)}
                          >
                            {option}
                            {userAnswers[currentQuestion.id] === option && <CheckCircle className="ml-auto h-5 w-5 text-dreamy-purple" />}
                          </Button>
                        ))}
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <Label htmlFor="longAnswer" className="text-text-dark">Your heartfelt thoughts:</Label>
                        <Textarea 
                            id="longAnswer" 
                            value={userAnswers[currentQuestion.id] || ''}
                            onChange={handleLongAnswerChange}
                            placeholder="Pour your heart out..."
                            className="border-dreamy-purple/50 focus:border-dreamy-purple min-h-[100px]"
                        />
                        <Button onClick={handleLongAnswerSubmit} className="w-full bg-dreamy-purple text-white hover:bg-lavender-mist hover:text-dreamy-purple transition-colors">
                            Submit My Answer
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </motion.div>
              )}
            </Card>
          </div>
        </>
      );
    };

    export default LoveQuizPage;
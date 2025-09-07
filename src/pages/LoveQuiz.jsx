import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, CheckCircle, ArrowRight, RotateCcw, Gift, BarChart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { db } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const LoveQuiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [showRealScore, setShowRealScore] = useState(false);
  const [longAnswer, setLongAnswer] = useState('');

  const questions = [
    {
      id: 1,
      question: "On which date would I love to go with you?",
      options: [
        "Stargazing at night",
        "Pottery or knife painting",
        "A silent evening by the seashore",
        "A cozy movie night at home"
      ],
      correctAnswerIndex: 0
    },
    {
      id: 2,
      question: "What’s my biggest insecurity?",
      options: [
        "My nose",
        "My hands",
        "My skin",
        "My eyes"
      ],
      correctAnswerIndex: 2
    },
    {
      id: 3,
      question: "Which of your looks do I love the most?",
      options: [
        "That raised eyebrow look when you're angry",
        "When you stare at me with love and innocence",
        "When you're smiling and looking away, lost in the moment",
        "That's all 3 options are enough!!!"
      ],
      correctAnswerIndex: 2
    },
    {
      id: 4,
      question: "Why do I love you?",
      options: [
        "There’s no reason",
        "There are infinite reasons",
        "I just love you",
        "What kind of question is this, Siddharth!!!"
      ],
      correctAnswerIndex: 3
    },
    {
      id: 5,
      question: "If I could steal one moment with you right now…",
      options: [
        "Whisper something in your ear that makes you blush",
        "Pull you close until the silence feels loud",
        "Run my fingers through your hair and forget the world",
        "Tell you to stop reading this and come here. NOW!!"
      ],
      correctAnswerIndex: 1
    }
  ];

  const longAnswerQuestion = {
    id: "longAnswer",
    question: "“From the first time our eyes met behind a mask to that unforgettable night at the fair, we’ve shared so many chapters... But if you could write just one more memory with me right now — something we haven't done yet — what would it be, and how would it feel?”",
    placeholder: "Pour your heart out... ❤️"
  };

  const handleAnswer = (questionId, answerIndex) => {
    setAnswers(prev => ({ ...prev, [questionId]: answerIndex }));

    if (currentQuestion < questions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(prev => prev + 1);
      }, 300);
    } else {
      setTimeout(() => {
        setCurrentQuestion(questions.length);
      }, 300);
    }
  };

  const handleLongAnswerSubmit = async () => {
    try {
      await addDoc(collection(db, "quizSubmissions"), {
        mcq: answers,
        longAnswer: longAnswer.trim(),
        createdAt: serverTimestamp()
      });
      setShowResults(true);
    } catch (err) {
      console.error("❌ Error saving quiz data:", err);
      alert("Something went wrong while saving. Try again.");
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setLongAnswer('');
    setShowResults(false);
    setShowRealScore(false);
  };

  const score = questions.reduce((acc, q) => acc + (answers[q.id] === q.correctAnswerIndex ? 1 : 0), 0);

  const getScoreMessage = () => {
    if (score === questions.length) {
      return "You got a perfect score! You know me so well, it's like you can read my mind. I love that about you!";
    }
    if (score >= questions.length / 2) {
      return "You know me so well! But honestly, every answer you pick is the right one in my heart.";
    }
    return "Haha, we can always learn more about each other! Every day is a new discovery with you, and that's my favorite part.";
  };

  // Final Result View
  if (showResults) {
    return (
      <>
        <Helmet>
          <title>Our Love Score! | Neha's Surprise</title>
          <meta name="description" content="A special message just for you, Neha!" />
        </Helmet>

        <div className="py-12 px-4 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="bg-white/80 backdrop-blur-md shadow-xl rounded-xl p-6 sm:p-10 text-center max-w-xl w-full"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 150 }}
              className="text-6xl sm:text-7xl mb-6 text-dreamy-purple mx-auto w-fit"
            >
              <Gift />
            </motion.div>

            <h1 className="font-dreamy text-3xl sm:text-5xl text-dreamy-purple mb-4">
              My Dearest Neha,
            </h1>

            <p className="text-lg sm:text-xl text-text-dreamy leading-relaxed mb-8">
              Doesn't matter how much you scored in any test, because in the quiz of my heart, you always get <strong>100/100</strong>! You're my everything. ❤️
            </p>

            {longAnswer && (
              <div className="bg-blush-pink/50 p-4 rounded-lg mb-8 text-left">
                <h3 className="font-semibold text-dreamy-purple mb-2">Your sweet thought on our most precious memory:</h3>
                <p className="text-text-dark italic">"{longAnswer}"</p>
              </div>
            )}

            <AnimatePresence>
              {showRealScore && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-lavender-mist/50 p-4 rounded-lg mb-6"
                >
                  <h3 className="font-semibold text-dreamy-purple">The "Technical" Score...</h3>
                  <p className="text-text-dark font-bold text-lg">{score} out of {questions.length}</p>
                  <p className="text-text-dark text-sm mt-1">{getScoreMessage()}</p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={resetQuiz}
                className="bg-dreamy-purple text-white hover:bg-lavender-mist hover:text-dreamy-purple text-lg px-8 py-3"
              >
                <RotateCcw className="mr-2 h-5 w-5" />
                Replay the Sweetness
              </Button>
              {!showRealScore && (
                <Button
                  onClick={() => setShowRealScore(true)}
                  variant="outline"
                  className="border-dreamy-purple text-dreamy-purple hover:bg-dreamy-purple/10 text-lg"
                >
                  <BarChart className="mr-2 h-5 w-5" />
                  Show Real Score
                </Button>
              )}
            </div>
          </motion.div>
        </div>
      </>
    );
  }

  // Main Quiz View
  return (
    <>
      <Helmet>
        <title>A Little Quiz For My Love | Neha's Surprise</title>
        <meta name="description" content="A fun and sweet quiz just for Neha!" />
      </Helmet>

      <div className="py-8 animate-slideInUp">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mx-auto"
        >
          <div className="text-center mb-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1, type: "spring" }}
              className="inline-flex items-center gap-2 mb-3"
            >
              <Heart className="h-10 w-10 text-dreamy-purple" />
              <h1 className="font-dreamy text-4xl md:text-5xl text-dreamy-purple">
                A Quiz For My Padhi Likhi
              </h1>
            </motion.div>
            <p className="text-md text-text-dreamy">
              Just a few fun questions, my dearest Neha! 💖
            </p>
          </div>

          <div className="bg-white/70 backdrop-blur-sm shadow-xl rounded-xl p-6 sm:p-8">
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2 text-sm text-dreamy-purple">
                <span>Question {currentQuestion < questions.length ? currentQuestion + 1 : questions.length + 1} of {questions.length + 1}</span>
                <span>{Math.round((currentQuestion / (questions.length + 1)) * 100)}%</span>
              </div>
              <div className="w-full bg-blush-pink/50 rounded-full h-2.5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(currentQuestion / (questions.length + 1)) * 100}%` }}
                  transition={{ duration: 0.5 }}
                  className="bg-gradient-to-r from-dreamy-purple to-light-peach h-2.5 rounded-full"
                />
              </div>
            </div>

            <AnimatePresence mode="wait">
              {currentQuestion < questions.length ? (
                <motion.div
                  key={questions[currentQuestion].id}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                >
                  <h2 className="text-xl sm:text-2xl font-semibold text-text-dark mb-6 text-center">
                    {questions[currentQuestion].question}
                  </h2>

                  <div className="space-y-3">
                    {questions[currentQuestion].options.map((option, index) => (
                      <motion.button
                        key={index}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleAnswer(questions[currentQuestion].id, index)}
                        className={`w-full p-3 sm:p-4 text-left rounded-lg border-2 transition-all duration-200
                          ${answers[questions[currentQuestion].id] === index
                            ? 'bg-lavender-mist border-dreamy-purple text-dreamy-purple shadow-md'
                            : 'bg-soft-cream border-blush-pink hover:border-dreamy-purple/50 text-text-dark'
                          }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm sm:text-base">{option}</span>
                          {answers[questions[currentQuestion].id] === index && (
                            <CheckCircle className="h-5 w-5 text-dreamy-purple" />
                          )}
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={longAnswerQuestion.id}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                >
                  <h2 className="text-xl sm:text-2xl font-semibold text-text-dark mb-6 text-center">
                    {longAnswerQuestion.question}
                  </h2>

                  <Textarea
                    value={longAnswer}
                    onChange={(e) => setLongAnswer(e.target.value)}
                    placeholder={longAnswerQuestion.placeholder}
                    className="w-full h-32 p-3 border-2 border-blush-pink rounded-lg focus:border-dreamy-purple focus:ring-dreamy-purple/50 resize-none text-sm sm:text-base"
                  />

                  <div className="text-center mt-6">
                    <Button
                      onClick={handleLongAnswerSubmit}
                      className="bg-dreamy-purple text-white hover:bg-lavender-mist hover:text-dreamy-purple transition-all text-lg px-8 py-3"
                      disabled={!longAnswer.trim()}
                    >
                      See My Special Message <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default LoveQuiz;

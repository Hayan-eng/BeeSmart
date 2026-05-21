import { useState } from 'react';

export const useGameState = (totalQuestions) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState({ correct: 0, wrong: 0 });
  const [answers, setAnswers] = useState([]);
  const [lastAnswerCorrect, setLastAnswerCorrect] = useState(null);
  const [shouldPlaySound, setShouldPlaySound] = useState(false);

  const handleAnswer = (isCorrect, questionType) => {
    setLastAnswerCorrect(isCorrect);
    setShouldPlaySound(true);
    if (isCorrect) {
      setScore(prev => ({ ...prev, correct: prev.correct + 1 }));
    } else {
      setScore(prev => ({ ...prev, wrong: prev.wrong + 1 }));
    }
    setAnswers(prev => [...prev, { correct: isCorrect, type: questionType }]);
    
    setTimeout(() => {
      setCurrentIndex(prev => prev + 1);
      setShouldPlaySound(false);  // إعادة ضبط بعد الانتقال
      setLastAnswerCorrect(null);
    }, 3000);
  };

  const resetGame = () => {
    setCurrentIndex(0);
    setScore({ correct: 0, wrong: 0 });
    setAnswers([]);
    setLastAnswerCorrect(null);
    setShouldPlaySound(false);
  };

  const isGameFinished = currentIndex >= totalQuestions;

  const getResultsByType = () => {
    const letterAnswers = answers.filter(a => a.type === 'letter');
    const colorAnswers = answers.filter(a => a.type === 'color');
    const soundAnswers = answers.filter(a => a.type === 'sound');
    
    const letterCorrect = letterAnswers.filter(a => a.correct).length;
    const colorCorrect = colorAnswers.filter(a => a.correct).length;
    const soundCorrect = soundAnswers.filter(a => a.correct).length;
    
    return {
      letters: { correct: letterCorrect, total: 3 },
      colors: { correct: colorCorrect, total: 3 },
      sounds: { correct: soundCorrect, total: 3 },
      totalCorrect: score.correct,
      totalQuestions
    };
  };

  return { 
    currentIndex, 
    score, 
    handleAnswer, 
    isGameFinished, 
    getResultsByType, 
    resetGame,
    lastAnswerCorrect,
    shouldPlaySound
  };
};
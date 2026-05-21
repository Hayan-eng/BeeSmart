import { useMemo } from 'react';
import ScoreCounter from './ScoreCounter';
import QuestionRenderer from './QuestionRenderer';
import ResultCard from './ResultCard';
import { questions } from '../data/questions';
import { useGameState } from '../hooks/useGameState';
import cloudImg from '../assets/images/cloud.png';
import starImg from '../assets/images/star.png';
import backgroundImg from '../assets/images/1.jpeg';
import './GameBoard.css';

const GameBoard = () => {
  const total = questions.length;
  // ✅ 1. يتم استدعاء useGameState في كل مرة، بغض النظر عن أي شيء.
  const {
    currentIndex,
    score,
    handleAnswer,
    isGameFinished,
    getResultsByType,
    resetGame,
    lastAnswerCorrect,
    shouldPlaySound
  } = useGameState(total);

  // ✅ 2. يتم استدعاء useMemo في كل مرة، حتى لو انتهت اللعبة.
  //    ملاحظة: `currentQuestion` قد لا يكون معرفًا عند `isGameFinished === true`.
  //    لهذا نستخدم قيمة افتراضية آمنة `|| {}`.
  const currentQuestion = questions[currentIndex] || {};

  const getSectionName = (type) => {
    switch (type) {
      case 'letter': return '📖 Letters';
      case 'color': return '🎨 Colors';
      case 'sound': return '🔊 Sounds';
      default: return '🎮 Game';
    }
  };

  const sectionName = useMemo(
    () => getSectionName(currentQuestion.type),
    [currentQuestion.type]
  );

  // ✅ 3. بعد تنفيذ جميع الـ Hooks، نقوم بتحديد المحتوى الذي سيتم عرضه.
  let content;
  if (isGameFinished) {
    const results = getResultsByType();
    content = <ResultCard results={results} onRestart={resetGame} />;
  } else {
    content = (
      <div
        className="col-12 col-md-8 col-lg-10 p-4 game-board-card"
        style={{
          backgroundColor: 'rgba(255, 248, 225, 0.85)',
          borderRadius: '30px',
          border: '13px solid #FF9F1C',
          boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
          position: 'relative'
        }}
      >
        <div className="position-absolute top-0 start-0 p-2">
          <img src={cloudImg} width="50" alt="cloud" />
        </div>
        <div className="position-absolute top-0 end-0 p-2">
          <img src={starImg} width="40" alt="star" />
        </div>

        <div className="text-center mb-4 pb-2 border-bottom border-warning">
          <h2 className="display-6 fw-bold text-primary" style={{ fontFamily: "'Comic Neue', cursive" }}>
            {sectionName}
          </h2>
        </div>

        <div className="mb-4">
          <QuestionRenderer
            key={currentQuestion.id}
            question={currentQuestion}
            onAnswer={handleAnswer}
          />
        </div>

        <ScoreCounter
          correctCount={score.correct}
          wrongCount={score.wrong}
          lastAnswerCorrect={lastAnswerCorrect}
          shouldPlaySound={shouldPlaySound}
        />
      </div>
    );
  }

  // ✅ 4. في النهاية، نقوم بعرض المحتوى الذي تم اختياره داخل الحاوية الرئيسية.
  return (
    <div
      className="container-fluid vh-100 d-flex justify-content-center align-items-center"
      style={{
        backgroundImage: `url(${backgroundImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      {content}
    </div>
  );
};

export default GameBoard;
import Bee from './Bee';

const ScoreCounter = ({ correctCount, wrongCount, lastAnswerCorrect, shouldPlaySound }) => {
  return (
    <div className="d-flex justify-content-between align-items-center mt-3 px-3">
      <Bee 
        type="wrong" 
        count={wrongCount} 
        shouldPlaySound={shouldPlaySound}
        shouldAnimate={lastAnswerCorrect === false}
      />
      <Bee 
        type="correct" 
        count={correctCount} 
        shouldPlaySound={shouldPlaySound}
        shouldAnimate={lastAnswerCorrect === true}
      />
    </div>
  );
};

export default ScoreCounter;
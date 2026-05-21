import LetterQuestion from './LetterQuestion';
import ColorQuestion from './ColorQuestion';
import SoundQuestion from './SoundQuestion';

const QuestionRenderer = ({ question, onAnswer }) => {
  switch (question.type) {
    case 'letter':
      return <LetterQuestion question={question} onAnswer={onAnswer} />;
    case 'color':
      return <ColorQuestion question={question} onAnswer={onAnswer} />;
    case 'sound':
      return <SoundQuestion question={question} onAnswer={onAnswer} />;
    default:
      return null;
  }
};

export default QuestionRenderer;
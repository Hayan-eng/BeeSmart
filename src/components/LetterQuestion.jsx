import { useState } from 'react';

const LetterQuestion = ({ question, onAnswer }) => {
  const [selected, setSelected] = useState(null);
  const imageUrl = new URL(`../assets/images/${question.image}`, import.meta.url).href;

  const handleClick = (option) => {
    if (selected !== null) return;
    setSelected(option);
    const isCorrect = option === question.correct;
    onAnswer(isCorrect, 'letter');
  };

  return (
    <div className="text-center">
      <img 
        src={imageUrl}
        alt="letter"
        className="img-fluid mb-4"
        style={{ maxHeight: '150px' }}
      />
      <h2 className="display-4 mb-4">{question.wordWithMissing}</h2>
      <div className="d-flex justify-content-center gap-3">
        {question.options.map((opt, idx) => (
          <button
            key={idx}
            className={`btn btn-lg ${selected === opt ? (opt === question.correct ? 'btn-success' : 'btn-danger') : 'btn-primary'}`}
            style={{ width: '80px', height: '80px', fontSize: '2rem' }}
            onClick={() => handleClick(opt)}
            disabled={selected !== null}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
};

export default LetterQuestion;
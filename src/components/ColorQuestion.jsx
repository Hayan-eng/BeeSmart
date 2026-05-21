import { useState } from 'react';

const ColorQuestion = ({ question, onAnswer }) => {
  const [selected, setSelected] = useState(null);
  const imageUrl = new URL(`../assets/images/${question.image}`, import.meta.url).href;

  const handleClick = (color) => {
    if (selected !== null) return;
    setSelected(color);
    const isCorrect = color === question.correct;
    onAnswer(isCorrect, 'color');
  };

  // عرض خيارات الألوان كأزرار ملونة
  const colorMap = {
    red: '#ff4d4d',
    white: '#ffffff',
    yellow: '#ffff66',
    blue: '#66b3ff',
    green: '#66cc66',
    brown: '#a0522d',
    black: '#333333'
  };

  return (
    <div className="text-center">
      <img 
        src={imageUrl}
        alt="animal"
        className="img-fluid mb-4"
        style={{ maxHeight: '150px' }}
      />
      <div className="d-flex justify-content-center gap-4 flex-wrap">
        {question.options.map((color, idx) => (
          <button
            key={idx}
            className="btn shadow"
            style={{
              backgroundColor: colorMap[color],
              width: '100px',
              height: '100px',
              borderRadius: '20px',
              border: '2px solid #ccc'
            }}
            onClick={() => handleClick(color)}
            disabled={selected !== null}
          >
            <span className="fw-bold text-dark">{color}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ColorQuestion;
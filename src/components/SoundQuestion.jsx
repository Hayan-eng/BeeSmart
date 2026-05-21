import { useState } from 'react';
import useSound from 'use-sound';

const SoundQuestion = ({ question, onAnswer }) => {
  const [selected, setSelected] = useState(null);
  const soundUrl = new URL(`../assets/sounds/${question.soundFile}`, import.meta.url).href;
  const [play] = useSound(soundUrl);

  const handleImageClick = (imageName) => {
    if (selected !== null) return;
    setSelected(imageName);
    const isCorrect = imageName === question.correctImage;
    onAnswer(isCorrect, 'sound');
  };

  return (
    <div className="text-center">
      <button 
        className="btn btn-warning p-4 mb-4"
        onClick={() => play()}
        style={{ fontSize: '3rem' }}
      >
        🔊
      </button>
      <div className="d-flex justify-content-center gap-4 flex-wrap">
        {question.imageOptions.map((img, idx) => {
          const imageSrc = new URL(`../assets/images/${img}`, import.meta.url).href;
          return (
            <img
              key={idx}
              src={imageSrc}
              alt="animal choice"
              style={{ width: '120px', cursor: 'pointer', border: selected === img ? '4px solid gold' : 'none', borderRadius: '20px' }}
              onClick={() => handleImageClick(img)}
            />
          );
        })}
      </div>
    </div>
  );
};

export default SoundQuestion;
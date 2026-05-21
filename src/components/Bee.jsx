import { useEffect, useState } from 'react';
import useSound from 'use-sound';
import happySound from '../assets/sounds/bee_happy.mp3';
import sadSound from '../assets/sounds/bee_sad.mp3';
import beeHappy from '../assets/images/bee_happy.png';
import beeSad from '../assets/images/bee_sad.png';

const Bee = ({ type, count, shouldPlaySound, shouldAnimate }) => {
  const [animate, setAnimate] = useState(false);
 const [playHappy] = useSound(happySound);
 const [playSad] = useSound(sadSound);

  // تشغيل الصوت والحركة عندما يتم تمرير shouldAnimate من الأب
  useEffect(() => {
    if (shouldPlaySound && shouldAnimate) {
      if (type === 'correct') {
        playHappy();
      } else if (type === 'wrong') {
        playSad();
      }
      // eslint-disable-next-line
      setAnimate(true);
    }
  }, [shouldPlaySound, shouldAnimate, type, playHappy, playSad]);

  useEffect(() => {
    if (animate) {
      const timer = setTimeout(() => setAnimate(false), 1500);
      return () => clearTimeout(timer);
    }
  }, [animate]);
 
  const shakeStyle = animate ? {
    animation: 'shake 0.4s ease-in-out 0s 6',
    display: 'inline-block'
  } : {};
  const imagePath = type === 'correct' ? beeHappy : beeSad;

  return (
    <div className="d-flex flex-column align-items-center">
        <img 
        src={imagePath} 
        alt="bee"
        style={{ 
          width: '50px', 
          margin: '5px',
          ...shakeStyle   // ✅ هنا تمت الإضافة
        }}
      />
      <span className="badge bg-warning text-dark fs-4 rounded-pill px-3">{count}</span>
    </div>
  );
};

export default Bee;
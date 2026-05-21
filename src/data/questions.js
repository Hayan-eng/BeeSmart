export const questions = [
  // الحروف (3 أسئلة)
  {
    id: 1,
    type: 'letter',
    image: 'apple.png',
    wordWithMissing: '_pple',
    missingLetter: 'A',
    options: ['A', 'B', 'C'],
    correct: 'A'
  },
  {
    id: 2,
    type: 'letter',
    image: 'cat.png',
    wordWithMissing: '_at',
    missingLetter: 'C',
    options: ['C', 'D', 'F'],
    correct: 'C'
  },
  {
    id: 3,
    type: 'letter',
    image: 'tree.png',
    wordWithMissing: '_ree',
    missingLetter: 'T',
    options: ['T', 'S', 'M'],
    correct: 'T'
  },
  
  // الألوان (3 أسئلة)
  {
    id: 4,
    type: 'color',
    image: 'sheep.png',
    options: ['red', 'white', 'yellow'],
    correct: 'white'
  },
  {
    id: 5,
    type: 'color',
    image: 'duck.png',
    options: ['yellow', 'blue', 'green'],
    correct: 'yellow'
  },
  {
    id: 6,
    type: 'color',
    image: 'bird.png',
    options: ['blue', 'red', 'yellow'],
    correct: 'blue'
  },
  // الأصوات (3 أسئلة)
  {
    id: 7,
    type: 'sound',
    soundFile: 'dog.mp3',
    imageOptions: ['dog.png', 'cat_sound.png', 'lion.png'],
    correctImage: 'dog.png'
  },
  {
    id: 8,
    type: 'sound',
    soundFile: 'cat.mp3',
    imageOptions: ['cat_sound.png', 'dog.png', 'lion.png'],
    correctImage: 'cat_sound.png'
  },
  {
    id: 9,
    type: 'sound',
    soundFile: 'lion.mp3',
    imageOptions: ['lion.png', 'dog.png', 'cat_sound.png'],
    correctImage: 'lion.png'
  }
];
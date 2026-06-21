export type LessonStatus = 'locked' | 'unlocked' | 'completed';

export interface Lesson {
  id: string;
  topicId: string;
  number: number;
  title: string;
  imageSrc: string; // Путь к картинке
  questions: {
    text: string;
    options: string[];
    correctAnswerIndex: number;
  }[];
}

export interface Topic {
  id: string;
  title: string;
}

// --- БАЗА ДАННЫХ УРОКОВ ---

// 1. ТЕМЫ (4 темы, как вы и просили)
export const topics: Topic[] = [
  { id: 'basics', title: 'Основы' },
  { id: 'theory', title: 'Теория' },
  { id: 'practice', title: 'Практика' },
  { id: 'improvisation', title: 'Импровизация' },
  { id: 'technic', title: 'Техника' },
];

// 2. УРОКИ (по 3 урока на каждую тему)
export const lessons: Lesson[] = [
  // --- ТЕМА "ОСНОВЫ" ---
  {
    id: 'basics-1',
    topicId: 'basics',
    number: 1,
    title: 'Введение в музыку',
    imageSrc: '/images/ocnLes1.jpg', // Путь к картинке
    questions: [
      {
        text: 'Что такое ритм?',
        options: ['Скорость игры', 'Чередование звуков и пауз', 'Громкость звука'],
        correctAnswerIndex: 1,
      }
    ],
  },
  {
    id: 'basics-2',
    topicId: 'basics',
    number: 2,
    title: 'Нотная грамота',
    imageSrc: '/images/lesbasic1.jpg',
    questions: [
      {
        text: 'Какая нота находится на нижней линии нотного стана?',
        options: ['Ми', 'Соль', 'До'],
        correctAnswerIndex: 0,
      }
    ],
  },
  {
    id: 'basics-3',
    topicId: 'basics',
    number: 3,
    title: 'Интервалы',
    imageSrc: '/images/basics-3.jpg',
    questions: [
      {
        text: 'Сколько полутонов в большой терции?',
        options: ['3', '4', '5'],
        correctAnswerIndex: 1,
      }
    ],
  },
  {
    id: 'basics-4',
    topicId: 'basics',
    number: 4,
    title: 'Нотная грамота',
    imageSrc: '/images/basics-2.jpg',
    questions: [
      {
        text: 'Какая мелодия находится на нижней линии?',
        options: ['сто', 'пять', 'шесть'],
        correctAnswerIndex: 0,
      }
    ],
  },
  {
    id: 'basics-5',
    topicId: 'basics',
    number: 5,
    title: 'Нота',
    imageSrc: '/images/lesbasic1.jpg',
    questions: [
      {
        text: 'Какая нота находится на нижней линии нотного стана?',
        options: ['Ма', 'Силь', 'Да'],
        correctAnswerIndex: 3,
      }
    ],
  },
  // --- ТЕМА "ТЕОРИЯ" ---
  {
    id: 'theory-1',
    topicId: 'theory',
    number: 1,
    title: 'Тональности',
    imageSrc: '/images/theory-1.jpg',
    questions: [
      {
        text: 'Сколько знаков в тональности Соль-мажор?',
        options: ['1', '2', '3'],
        correctAnswerIndex: 0,
      }
    ],
  },
  {
    id: 'theory-2',
    topicId: 'theory',
    number: 2,
    title: 'Тональности',
    imageSrc: '/images/theory-1.jpg',
    questions: [
      {
        text: 'Сколько знаков в тональности Соль-мажор?',
        options: ['4', '5', '6'],
        correctAnswerIndex: 0,
      }
    ],
  },
  {
    id: 'theory-3',
    topicId: 'theory',
    number: 3,
    title: 'Что-то там',
    imageSrc: '/images/theory-1.jpg',
    questions: [
      {
        text: 'Сколько знаков в тональности Соль-мажор?',
        options: ['7', '8', '9'],
        correctAnswerIndex: 0,
      }
    ],
  },
  // ... здесь будут theory-2 и theory-3

  // --- ТЕМА "ПРАКТИКА" ---
  {
    id: 'practice-1',
    topicId: 'practice',
    number: 1,
    title: 'Постановка рук',
    imageSrc: '/images/practice-1.jpg',
    questions: [
      {
        text: 'Какое положение запястья считается верным?',
        options: ['Сильно выгнутое', 'Прямое, в одну линию с рукой', 'Опущенное вниз'],
        correctAnswerIndex: 1,
      }
    ],
  },
  {
    id: 'practice-2',
    topicId: 'practice',
    number:2,
    title: 'Постановка рук',
    imageSrc: '/images/practice-1.jpg',
    questions: [
      {
        text: 'Какое положение запястья считается верным?',
        options: ['Сильно выгнутое', 'Прямое, в одну линию с рукой', 'Опущенное вниз'],
        correctAnswerIndex: 1,
      }
    ],
  },
  // ... здесь будут practice-2 и practice-3

  // --- ТЕМА "ИМПРОВИЗАЦИЯ" ---
  {
    id: 'improvisation-1',
    topicId: 'improvisation',
    number: 1,
    title: 'Основы импровизации',
    imageSrc: '/images/improvisation-1.jpg',
    questions: [
      {
        text: 'С какой гаммы часто начинают обучение импровизации?',
        options: ['Мажорная', 'Блюзовая', 'Хроматическая'],
        correctAnswerIndex: 1,
      }
    ],
  },
  // ... здесь будут improvisation-2 и improvisation-3
];
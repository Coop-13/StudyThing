const questions = [
  {
    id: 'bio-1',
    subject: 'AP Biology',
    prompt: 'What is the primary function of mitochondria?',
    options: ['Protein synthesis', 'Energy production', 'Cell division', 'Waste storage'],
    correctAnswer: 'Energy production',
    explanation: 'Mitochondria generate ATP, which cells use as a source of energy.',
  },
  {
    id: 'bio-2',
    subject: 'AP Biology',
    prompt: 'Which process produces gametes?',
    options: ['Mitosis', 'Meiosis', 'Fertilization', 'Photosynthesis'],
    correctAnswer: 'Meiosis',
    explanation: 'Meiosis reduces chromosome number and produces gametes for sexual reproduction.',
  },
  {
    id: 'ush-1',
    subject: 'AP U.S. History',
    prompt: 'Which event directly led to the U.S. entering World War I?',
    options: ['The sinking of the Lusitania', 'The Zimmerman Telegram', 'The Treaty of Versailles', 'The Battle of Gettysburg'],
    correctAnswer: 'The Zimmerman Telegram',
    explanation: 'The Zimmerman Telegram encouraged Mexico to attack the United States, prompting U.S. entry into the war.',
  },
  {
    id: 'ush-2',
    subject: 'AP U.S. History',
    prompt: 'What was the main purpose of the New Deal?',
    options: ['To expand slavery', 'To reduce unemployment and stimulate the economy', 'To establish the Electoral College', 'To end westward expansion'],
    correctAnswer: 'To reduce unemployment and stimulate the economy',
    explanation: 'The New Deal was designed to address the Great Depression through relief, recovery, and reform.',
  },
  {
    id: 'macro-1',
    subject: 'AP Macroeconomics',
    prompt: 'What does GDP measure?',
    options: ['The total value of goods and services produced within a country', 'The average income of citizens', 'The amount of money in circulation', 'The unemployment rate'],
    correctAnswer: 'The total value of goods and services produced within a country',
    explanation: 'Gross Domestic Product measures the market value of final goods and services produced in an economy.',
  },
  {
    id: 'macro-2',
    subject: 'AP Macroeconomics',
    prompt: 'What is inflation?',
    options: ['A rise in the general price level', 'An increase in real wages', 'A decline in exports', 'A decrease in interest rates'],
    correctAnswer: 'A rise in the general price level',
    explanation: 'Inflation is a sustained increase in the general price level over time.',
  },
  {
    id: 'env-1',
    subject: 'AP Environmental Science',
    prompt: 'Which energy source is considered renewable?',
    options: ['Coal', 'Natural gas', 'Solar', 'Oil'],
    correctAnswer: 'Solar',
    explanation: 'Solar energy is renewable because it is replenished by the sun over a short timescale.',
  },
  {
    id: 'env-2',
    subject: 'AP Environmental Science',
    prompt: 'What is biodiversity?',
    options: ['The number of people in a region', 'The variety of life in an ecosystem', 'The amount of water in a lake', 'The temperature of the atmosphere'],
    correctAnswer: 'The variety of life in an ecosystem',
    explanation: 'Biodiversity refers to the variety of living organisms and ecosystems around the planet.',
  },
];

export function getQuestionsForSubject(subject) {
  if (!subject) return questions;
  return questions.filter((question) => question.subject === subject);
}

export function validateSubmission(answers, questionsForQuiz) {
  const unansweredIds = questionsForQuiz
    .map((question) => question.id)
    .filter((id) => !answers[id]);

  return {
    isValid: unansweredIds.length === 0,
    unansweredIds,
  };
}

export function calculateScore(answers, questionsForQuiz) {
  const correctCount = questionsForQuiz.reduce((count, question) => {
    return count + (answers[question.id] === question.correctAnswer ? 1 : 0);
  }, 0);

  return {
    correctCount,
    totalQuestions: questionsForQuiz.length,
    percentage: questionsForQuiz.length === 0 ? 0 : Math.round((correctCount / questionsForQuiz.length) * 100),
  };
}

export function getQuestionById(id) {
  return questions.find((question) => question.id === id);
}

export function getSubjects() {
  return ['AP Biology', 'AP U.S. History', 'AP Macroeconomics', 'AP Environmental Science'];
}

import {
  calculateScore,
  getQuestionById,
  getQuestionsForSubject,
  getSubjects,
  validateSubmission,
} from './quizLogic.js';

const app = document.getElementById('app');
const STORAGE_KEY = 'studything-state';

const defaultState = {
  view: 'home',
  subject: 'AP Biology',
  questions: [],
  currentQuestionIndex: 0,
  answers: {},
  result: null,
  submissionError: '',
};

function loadStoredState() {
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return { ...defaultState };
    }
    return { ...defaultState, ...JSON.parse(stored) };
  } catch (error) {
    return { ...defaultState };
  }
}

function persistState() {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    // Ignore persistence failures and continue rendering.
  }
}

const state = loadStoredState();

function render() {
  persistState();
  const view = state.view;
  if (view === 'quiz') {
    renderQuiz();
    return;
  }
  if (view === 'results') {
    renderResults();
    return;
  }
  if (view === 'about') {
    renderAbout();
    return;
  }
  renderHome();
}

function renderHome() {
  app.innerHTML = `
    <section class="card">
      <h2>Practice for AP Exams</h2>
      <p>Choose a subject, answer timed practice questions, and review your results.</p>
      <label for="subject-select">Select a subject</label>
      <select id="subject-select">
        ${getSubjects().map((subject) => `<option value="${subject}" ${subject === state.subject ? 'selected' : ''}>${subject}</option>`).join('')}
      </select>
      <div style="margin-top: 1rem;">
        <button id="start-quiz">Start Quiz</button>
      </div>
    </section>
  `;

  document.getElementById('subject-select').addEventListener('change', (event) => {
    state.subject = event.target.value;
    render();
  });

  document.getElementById('start-quiz').addEventListener('click', () => {
    state.questions = getQuestionsForSubject(state.subject);
    state.currentQuestionIndex = 0;
    state.answers = {};
    state.result = null;
    state.submissionError = '';
    state.view = 'quiz';
    render();
  });
}

function renderQuiz() {
  const questions = state.questions;
  if (!questions.length) {
    state.view = 'home';
    render();
    return;
  }

  const currentQuestion = questions[state.currentQuestionIndex];
  const currentAnswer = state.answers[currentQuestion.id];

  app.innerHTML = `
    <section class="card">
      <div class="quiz-controls">
        <h2>${state.subject}</h2>
        <span>Question ${state.currentQuestionIndex + 1} of ${questions.length}</span>
      </div>
      <p>${currentQuestion.prompt}</p>
      <div class="option-list">
        ${currentQuestion.options.map((option) => `
          <button class="${currentAnswer === option ? 'selected' : ''}" data-option="${option}">${option}</button>
        `).join('')}
      </div>
      <div class="quiz-controls" style="margin-top: 1rem;">
        <button class="secondary" id="prev-question" ${state.currentQuestionIndex === 0 ? 'disabled' : ''}>Previous</button>
        <button class="secondary" id="next-question" ${state.currentQuestionIndex === questions.length - 1 ? 'disabled' : ''}>Next</button>
      </div>
      <div class="quiz-controls" style="margin-top: 1rem;">
        <button id="submit-quiz">Submit Quiz</button>
        <button class="secondary" id="cancel-quiz">Cancel</button>
      </div>
      ${state.submissionError ? `<p style="color: #b91c1c;">${state.submissionError}</p>` : ''}
    </section>
  `;

  document.querySelectorAll('[data-option]').forEach((button) => {
    button.addEventListener('click', () => {
      state.answers[currentQuestion.id] = button.getAttribute('data-option');
      render();
    });
  });

  document.getElementById('prev-question').addEventListener('click', () => {
    if (state.currentQuestionIndex > 0) {
      state.currentQuestionIndex -= 1;
      render();
    }
  });

  document.getElementById('next-question').addEventListener('click', () => {
    if (state.currentQuestionIndex < questions.length - 1) {
      state.currentQuestionIndex += 1;
      render();
    }
  });

  document.getElementById('submit-quiz').addEventListener('click', () => {
    const validation = validateSubmission(state.answers, questions);
    if (!validation.isValid) {
      state.submissionError = 'Please answer every question before submitting.';
      render();
      return;
    }
    state.result = calculateScore(state.answers, questions);
    state.view = 'results';
    state.submissionError = '';
    render();
  });

  document.getElementById('cancel-quiz').addEventListener('click', () => {
    state.view = 'home';
    render();
  });
}

function renderResults() {
  const questions = state.questions;
  const result = state.result;
  const hasResult = Boolean(result && questions.length);

  app.innerHTML = `
    <section class="card">
      <div class="result-summary">
        <h2>Results</h2>
        <button id="retake-quiz">Retake Quiz</button>
      </div>
      ${hasResult ? `
        <p>You scored ${result.correctCount} out of ${result.totalQuestions} (${result.percentage}%).</p>
        <div class="card">
          ${questions.map((question) => {
            const userAnswer = state.answers[question.id];
            const isCorrect = userAnswer === question.correctAnswer;
            return `
              <div style="margin-bottom: 1rem;">
                <strong>${question.prompt}</strong>
                <p>Your answer: ${userAnswer || 'No answer'}</p>
                <p>Correct answer: ${question.correctAnswer}</p>
                <p>Explanation: ${question.explanation}</p>
                <p style="color: ${isCorrect ? '#15803d' : '#b91c1c'};">${isCorrect ? 'Correct' : 'Needs review'}</p>
              </div>
            `;
          }).join('')}
        </div>
      ` : '<p>No quiz results yet. Start a quiz to see your score and explanations.</p>'}
      <button id="back-home">Back Home</button>
    </section>
  `;

  document.getElementById('retake-quiz').addEventListener('click', () => {
    state.questions = getQuestionsForSubject(state.subject);
    state.currentQuestionIndex = 0;
    state.answers = {};
    state.result = null;
    state.submissionError = '';
    state.view = 'quiz';
    render();
  });

  document.getElementById('back-home').addEventListener('click', () => {
    state.view = 'home';
    render();
  });
}

function renderAbout() {
  app.innerHTML = `
    <section class="card">
      <h2>About StudyThing</h2>
      <p>StudyThing helps students prepare for AP exams with focused practice quizzes and clear explanations.</p>
      <button id="home-link">Return Home</button>
    </section>
  `;

  document.getElementById('home-link').addEventListener('click', () => {
    state.view = 'home';
    render();
  });
}

window.addEventListener('hashchange', () => {
  const hash = window.location.hash;
  if (hash === '#quiz') {
    state.view = 'quiz';
  } else if (hash === '#results') {
    state.view = 'results';
  } else if (hash === '#about') {
    state.view = 'about';
  } else {
    state.view = 'home';
  }
  render();
});

render();

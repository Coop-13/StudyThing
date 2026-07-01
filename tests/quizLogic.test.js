import test from 'node:test';
import assert from 'node:assert/strict';
import { getQuestionsForSubject, calculateScore, validateSubmission } from '../src/quizLogic.js';

test('filters questions by subject', () => {
  const biologyQuestions = getQuestionsForSubject('AP Biology');
  assert.ok(biologyQuestions.length > 0);
  assert.ok(biologyQuestions.every((question) => question.subject === 'AP Biology'));
});

test('calculates percentage and score from answers', () => {
  const questions = getQuestionsForSubject('AP Biology').slice(0, 2);
  const result = calculateScore(
    {
      [questions[0].id]: questions[0].correctAnswer,
      [questions[1].id]: 'wrong-answer',
    },
    questions,
  );

  assert.equal(result.correctCount, 1);
  assert.equal(result.totalQuestions, 2);
  assert.equal(result.percentage, 50);
});

test('requires all questions to be answered before submission', () => {
  const questions = getQuestionsForSubject('AP Biology').slice(0, 2);
  const result = validateSubmission(
    {
      [questions[0].id]: questions[0].correctAnswer,
    },
    questions,
  );

  assert.equal(result.isValid, false);
  assert.equal(result.unansweredIds.length, 1);
});

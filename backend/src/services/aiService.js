const { GoogleGenerativeAI } = require('@google/generative-ai');
const config = require('../config/env');
const {
  getQuestionGenerationPrompt,
  getAnswerEvaluationPrompt,
  getSessionSummaryPrompt,
} = require('../utils/promptTemplates');
const {
  getMockQuestions,
  getMockAnswerEvaluation,
  getMockSessionSummary,
} = require('../utils/mockData');

// Helper to sanitize and extract JSON from LLM output
const parseJSONFromAI = (text) => {
  if (!text) return null;
  try {
    // 1. First try direct parse
    return JSON.parse(text);
  } catch (e) {
    // 2. Remove markdown code blocks if present: ```json ... ``` or ``` ... ```
    let cleaned = text.trim();
    if (cleaned.startsWith('```json')) {
      cleaned = cleaned.replace(/^```json\s*/i, '').replace(/```\s*$/i, '');
    } else if (cleaned.startsWith('```')) {
      cleaned = cleaned.replace(/^```\s*/i, '').replace(/```\s*$/i, '');
    }

    try {
      return JSON.parse(cleaned);
    } catch (e2) {
      // 3. Regex match first JSON array or object
      const jsonMatch = cleaned.match(/(\[[\s\S]*\]|\{[\s\S]*\})/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      throw new Error(`Failed to parse AI response as JSON: ${cleaned.substring(0, 100)}...`);
    }
  }
};

// Get active Gemini model instance
const getGeminiModel = (customApiKey = '') => {
  const apiKey = customApiKey || config.geminiApiKey;
  if (!apiKey) {
    return null;
  }
  const genAI = new GoogleGenerativeAI(apiKey);
  return genAI.getGenerativeModel({
    model: config.geminiModel || 'gemini-1.5-flash',
    generationConfig: {
      temperature: 0.7,
      topP: 0.95,
      responseMimeType: 'application/json',
    },
  });
};

/**
 * Generate interview questions using Gemini AI or fallback
 */
const generateInterviewQuestions = async ({
  role,
  experienceLevel,
  interviewType,
  topicFocus,
  count = 5,
  customApiKey = '',
}) => {
  const model = getGeminiModel(customApiKey);

  if (!model) {
    console.log(`[AI Engine] No Gemini API key provided. Using built-in high-fidelity question generator.`);
    return getMockQuestions(role, experienceLevel, interviewType, count);
  }

  try {
    const prompt = getQuestionGenerationPrompt({
      role,
      experienceLevel,
      interviewType,
      topicFocus,
      count,
    });

    console.log(`[AI Engine] Requesting questions from Gemini API for ${role} (${experienceLevel})...`);
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    const questions = parseJSONFromAI(text);

    if (!Array.isArray(questions) || questions.length === 0) {
      throw new Error('AI returned an empty question list');
    }

    return questions.slice(0, count);
  } catch (error) {
    console.warn(`[AI Engine] Gemini API error during question generation: ${error.message}. Falling back to simulation mode.`);
    return getMockQuestions(role, experienceLevel, interviewType, count);
  }
};

/**
 * Evaluate single user answer using Gemini AI or fallback
 */
const evaluateUserAnswer = async ({
  question,
  userAnswer,
  role,
  experienceLevel,
  category,
  customApiKey = '',
}) => {
  const model = getGeminiModel(customApiKey);

  if (!model) {
    console.log(`[AI Engine] No Gemini API key provided. Using built-in evaluation engine.`);
    return getMockAnswerEvaluation(question, userAnswer);
  }

  try {
    const prompt = getAnswerEvaluationPrompt({
      question,
      userAnswer,
      role,
      experienceLevel,
      category,
    });

    console.log(`[AI Engine] Evaluating candidate answer with Gemini API...`);
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    const evaluation = parseJSONFromAI(text);

    return {
      score: Number(evaluation.score) || 0,
      summary: evaluation.summary || 'Answer evaluated.',
      scoreBreakdown: evaluation.scoreBreakdown || {
        technicalAccuracy: 7,
        clarity: 7,
        depth: 7,
        structure: 7,
      },
      strengths: evaluation.strengths || ['Covered fundamental concepts.'],
      weaknesses: evaluation.weaknesses || ['Could provide more detail.'],
      idealAnswer: evaluation.idealAnswer || 'Comprehensive answer.',
      actionableTips: evaluation.actionableTips || ['Structure answers clearly.'],
    };
  } catch (error) {
    console.warn(`[AI Engine] Gemini API error during answer evaluation: ${error.message}. Falling back to simulation mode.`);
    return getMockAnswerEvaluation(question, userAnswer);
  }
};

/**
 * Generate final interview performance summary
 */
const generateSessionSummary = async ({
  role,
  experienceLevel,
  interviewType,
  questionResults,
  customApiKey = '',
}) => {
  const avgScore =
    questionResults.reduce((acc, q) => acc + (q.score || 0), 0) /
    (questionResults.length || 1);

  const model = getGeminiModel(customApiKey);

  if (!model) {
    console.log(`[AI Engine] Generating summary via built-in performance engine.`);
    return getMockSessionSummary(role, experienceLevel, avgScore);
  }

  try {
    const prompt = getSessionSummaryPrompt({
      role,
      experienceLevel,
      interviewType,
      questionResults,
    });

    console.log(`[AI Engine] Generating holistic performance summary with Gemini API...`);
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    const summary = parseJSONFromAI(text);

    return summary;
  } catch (error) {
    console.warn(`[AI Engine] Gemini API error during summary generation: ${error.message}. Falling back to simulation mode.`);
    return getMockSessionSummary(role, experienceLevel, avgScore);
  }
};

module.exports = {
  generateInterviewQuestions,
  evaluateUserAnswer,
  generateSessionSummary,
};

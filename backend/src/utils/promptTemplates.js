/**
 * Prompt templates for Google Gemini AI Engine
 */

const getQuestionGenerationPrompt = ({ role, experienceLevel, interviewType, topicFocus, count }) => {
  return `You are a Senior Principal Interviewer and Hiring Lead at a top tech company.
Generate an interview question set tailored specifically to the candidate's profile.

CANDIDATE PROFILE:
- Target Role: ${role}
- Experience Level: ${experienceLevel}
- Interview Type: ${interviewType} (e.g. Technical, HR/Behavioral, Mixed, System Design, DSA)
- Specific Focus Areas/Topics: ${topicFocus || 'Core industry standards for this role'}
- Number of Questions to generate: ${count}

REQUIREMENTS:
1. Questions must be realistic, rigorous, and accurately calibrated for a ${experienceLevel} candidate.
2. If interview type is "Technical", include coding logic, architectural concepts, debugging scenarios, and deep framework/language questions.
3. If interview type is "HR/Behavioral", use the STAR method principles (Situation, Task, Action, Result), conflict resolution, ownership, and culture fit.
4. If "Mixed", provide a balanced combination of technical and behavioral questions.
5. Provide expected key evaluation points for each question.

OUTPUT FORMAT:
Return ONLY a valid, raw JSON array of question objects (no markdown code blocks, no backticks, just valid JSON) matching this exact schema:
[
  {
    "questionText": "Detailed question prompt...",
    "category": "Technical" | "HR/Behavioral" | "System Design" | "DSA" | "Problem Solving" | "Situational",
    "topic": "e.g. React Reconciliation / Distributed Caching / Conflict Resolution / Async JS",
    "difficulty": "Easy" | "Medium" | "Hard",
    "expectedKeyPoints": [
      "Key concept or talking point candidate should mention",
      "Another key point",
      "Trade-off or edge case discussion"
    ]
  }
]`;
};

const getAnswerEvaluationPrompt = ({ question, userAnswer, role, experienceLevel, category }) => {
  return `You are an elite Tech Interview Evaluator and Bar Raiser. Evaluate the candidate's answer to the interview question below.

CONTEXT:
- Candidate Role: ${role}
- Experience Level: ${experienceLevel}
- Question Category: ${category}
- Question: "${question.questionText}"
- Expected Key Points: ${JSON.stringify(question.expectedKeyPoints || [])}
- Candidate's Given Answer: "${userAnswer || '[Candidate skipped this question or provided no response]'}"

EVALUATION CRITERIA:
1. Technical Accuracy & Correctness (0-10)
2. Clarity & Communication (0-10)
3. Depth & Completeness (0-10)
4. Structure & Problem-Solving Approach (0-10)
5. Overall Question Score (0 to 10 scale, float allowed e.g. 7.5)

GUIDELINES:
- If the answer is empty or "skipped", score is 0.
- Provide constructive, encouraging, but rigorous feedback.
- Highlight specific strengths where the candidate excelled.
- Highlight weaknesses or missing key points.
- Provide a high-quality "idealAnswer" that illustrates how a top 1% candidate would answer this question.
- Give 2-3 specific actionable tips to improve.

OUTPUT FORMAT:
Return ONLY a valid, raw JSON object (no markdown, no backticks) matching this exact schema:
{
  "score": 7.5,
  "summary": "Concise 2-sentence summary of the evaluation.",
  "scoreBreakdown": {
    "technicalAccuracy": 8,
    "clarity": 7,
    "depth": 7,
    "structure": 8
  },
  "strengths": [
    "Specific strength with reference to their answer",
    "Another positive aspect"
  ],
  "weaknesses": [
    "Missing concept or area of confusion",
    "Trade-off not addressed"
  ],
  "idealAnswer": "Comprehensive, structured model answer tailored to the question...",
  "actionableTips": [
    "Tip on framework or formula to use",
    "Specific topic to revise"
  ]
}`;
};

const getSessionSummaryPrompt = ({ role, experienceLevel, interviewType, questionResults }) => {
  return `You are an Executive Hiring Committee Leader. Review the candidate's complete interview session results and provide a comprehensive performance diagnosis.

INTERVIEW OVERVIEW:
- Role: ${role}
- Level: ${experienceLevel}
- Type: ${interviewType}
- Question & Answer Evaluations:
${JSON.stringify(questionResults, null, 2)}

TASK:
Synthesize all responses, identify macro patterns in their technical depth and communication, and determine a final hiring recommendation.

OUTPUT FORMAT:
Return ONLY a valid, raw JSON object (no markdown, no backticks) with this structure:
{
  "overallScore": 8.2,
  "verdict": "Strong Hire" | "Hire" | "Leaning Hire" | "Needs Improvement" | "Not Ready",
  "executiveSummary": "A 3-4 sentence comprehensive evaluation of the candidate's performance across all questions.",
  "strengths": [
    "Key macro strength identified across responses",
    "Another distinct strength"
  ],
  "areasForImprovement": [
    "Primary weak spot or pattern of missing depth",
    "Secondary area needing refinement"
  ],
  "keyRecommendations": [
    "Specific revision topic or practice area 1",
    "Specific revision topic or practice area 2",
    "Suggested preparation methodology"
  ],
  "categoryScores": {
    "technical": 8.0,
    "hr": 7.5,
    "systemDesign": 8.5,
    "problemSolving": 7.0
  }
}`;
};

module.exports = {
  getQuestionGenerationPrompt,
  getAnswerEvaluationPrompt,
  getSessionSummaryPrompt,
};

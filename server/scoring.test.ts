import { describe, expect, it } from "vitest";

/**
 * 答案检查函数
 */
function checkAnswer(userAnswer: string, correctAnswer: string | string[]): boolean {
  const normalize = (str: string) => str.trim().toLowerCase();

  if (Array.isArray(correctAnswer)) {
    return correctAnswer.some(ans => normalize(userAnswer) === normalize(ans));
  }

  return normalize(userAnswer) === normalize(correctAnswer);
}

describe("Answer Checking", () => {
  it("should correctly check single answer", () => {
    expect(checkAnswer("39002", "39002")).toBe(true);
    expect(checkAnswer(" 39002 ", "39002")).toBe(true);
    expect(checkAnswer("39003", "39002")).toBe(false);
  });

  it("should be case-insensitive", () => {
    expect(checkAnswer("ABC", "abc")).toBe(true);
    expect(checkAnswer("Yellow", "yellow")).toBe(true);
  });

  it("should handle multiple correct answers", () => {
    const correctAnswers = ["黄", "yellow"];
    expect(checkAnswer("黄", correctAnswers)).toBe(true);
    expect(checkAnswer("yellow", correctAnswers)).toBe(true);
    expect(checkAnswer("YELLOW", correctAnswers)).toBe(true);
    expect(checkAnswer("red", correctAnswers)).toBe(false);
  });

  it("should trim whitespace", () => {
    expect(checkAnswer("  1/6  ", "1/6")).toBe(true);
    expect(checkAnswer("\t3:20\n", "3:20")).toBe(true);
  });

  it("should handle numeric answers", () => {
    expect(checkAnswer("45", "45")).toBe(true);
    expect(checkAnswer("45.0", "45")).toBe(false); // 严格匹配
  });

  it("should handle complex answers", () => {
    expect(checkAnswer("1:2500000", "1:2500000")).toBe(true);
    expect(checkAnswer("81π/2", "81π/2")).toBe(true);
  });
});

/**
 * 评分计算函数
 */
function calculateScore(
  questions: Array<{ id: string; points: number; answer: string | string[] }>,
  userAnswers: Record<string, string>
): {
  totalScore: number;
  scoreDetails: Record<
    string,
    { isCorrect: boolean; score: number; userAnswer: string }
  >;
} {
  let totalScore = 0;
  const scoreDetails: Record<
    string,
    { isCorrect: boolean; score: number; userAnswer: string }
  > = {};

  questions.forEach(question => {
    const userAnswer = userAnswers[question.id] || "";
    const isCorrect = checkAnswer(userAnswer, question.answer);
    const score = isCorrect ? question.points : 0;
    totalScore += score;
    scoreDetails[question.id] = {
      isCorrect,
      score,
      userAnswer,
    };
  });

  return { totalScore, scoreDetails };
}

describe("Score Calculation", () => {
  const mockQuestions = [
    { id: "q1", points: 2, answer: "39002" },
    { id: "q2", points: 1, answer: "1:2500000" },
    { id: "q3", points: 2, answer: ["黄", "yellow"] },
  ];

  it("should calculate correct total score", () => {
    const userAnswers = {
      q1: "39002",
      q2: "1:2500000",
      q3: "黄",
    };

    const result = calculateScore(mockQuestions, userAnswers);
    expect(result.totalScore).toBe(5); // 2 + 1 + 2
  });

  it("should handle partial correct answers", () => {
    const userAnswers = {
      q1: "39002",
      q2: "wrong",
      q3: "yellow",
    };

    const result = calculateScore(mockQuestions, userAnswers);
    expect(result.totalScore).toBe(4); // 2 + 0 + 2
    expect(result.scoreDetails.q2.isCorrect).toBe(false);
  });

  it("should handle unanswered questions", () => {
    const userAnswers = {
      q1: "39002",
      // q2 not answered
      q3: "黄",
    };

    const result = calculateScore(mockQuestions, userAnswers);
    expect(result.totalScore).toBe(4); // 2 + 0 + 2
    expect(result.scoreDetails.q2.userAnswer).toBe("");
  });

  it("should track all score details", () => {
    const userAnswers = {
      q1: "39002",
      q2: "1:2500000",
      q3: "黄",
    };

    const result = calculateScore(mockQuestions, userAnswers);
    expect(Object.keys(result.scoreDetails)).toHaveLength(3);
    expect(result.scoreDetails.q1).toEqual({
      isCorrect: true,
      score: 2,
      userAnswer: "39002",
    });
  });
});

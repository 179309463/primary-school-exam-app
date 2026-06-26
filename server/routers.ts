import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  exam: router({
    // 获取所有可用的考试
    list: publicProcedure.query(async () => {
      const { getAllExams } = await import('../shared/examData');
      const exams = getAllExams();
      return exams.map(exam => ({
        id: exam.id,
        name: exam.name,
        subject: exam.subject,
        totalTime: exam.totalTime,
        totalPoints: exam.totalPoints,
        questionCount: exam.questions.length,
      }));
    }),

    // 获取单个考试的完整题目
    get: publicProcedure
      .input((val: unknown) => {
        if (typeof val === 'string') return val;
        throw new Error('Invalid input');
      })
      .query(async (opts) => {
        const { getExamPaper } = await import('../shared/examData');
        const paper = getExamPaper(opts.input);
        if (!paper) throw new Error('Exam not found');
        return paper;
      }),

    // 提交考试答卷并评分
    submit: protectedProcedure
      .input((val: unknown) => {
        if (typeof val === 'object' && val !== null) {
          const obj = val as Record<string, unknown>;
          return {
            examId: obj.examId as string,
            answers: obj.answers as Record<string, string>,
            timeSpent: obj.timeSpent as number,
          };
        }
        throw new Error('Invalid input');
      })
      .mutation(async (opts) => {
        const { getExamPaper } = await import('../shared/examData');
        const { saveExamRecord } = await import('../server/db');

        const paper = getExamPaper(opts.input.examId);
        if (!paper) throw new Error('Exam not found');

        // 计算成绩
        let totalScore = 0;
        const scoreDetails: Record<string, unknown> = {};

        paper.questions.forEach(question => {
          const userAnswer = opts.input.answers[question.id] || '';
          const isCorrect = checkAnswer(userAnswer, question.answer);
          const score = isCorrect ? question.points : 0;
          totalScore += score;
          scoreDetails[question.id] = {
            isCorrect,
            score,
            userAnswer,
            correctAnswer: question.answer,
          };
        });

        // 保存考试记录
        await saveExamRecord(
          opts.ctx.user.id,
          opts.input.examId,
          paper.name,
          totalScore,
          paper.totalPoints,
          opts.input.answers,
          scoreDetails,
          opts.input.timeSpent
        );

        return {
          totalScore,
          maxScore: paper.totalPoints,
          scoreDetails,
        };
      }),

    // 获取用户的考试记录
    records: protectedProcedure.query(async (opts) => {
      const { getUserExamRecords } = await import('../server/db');
      const records = await getUserExamRecords(opts.ctx.user.id);
      return records;
    }),
  }),
});

export type AppRouter = typeof appRouter;

// 答案检查函数
function checkAnswer(userAnswer: string, correctAnswer: string | string[]): boolean {
  const normalize = (str: string) => str.trim().toLowerCase();

  if (Array.isArray(correctAnswer)) {
    return correctAnswer.some(ans => normalize(userAnswer) === normalize(ans));
  }

  return normalize(userAnswer) === normalize(correctAnswer);
}

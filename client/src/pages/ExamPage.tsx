import { useEffect, useState } from "react";
import { useLocation, useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Loader2, Clock, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { examPapers } from "@shared/examData";
import { storage } from "@/lib/storage";

interface Question {
  id: string;
  type: string;
  title: string;
  content: string;
  options?: string[];
  points: number;
  answer: string | string[];
  explanation?: string;
}

interface ExamPaper {
  id: string;
  name: string;
  totalTime: number;
  totalPoints: number;
  questions: Question[];
}

// 评分函数
function checkAnswer(userAnswer: string, correctAnswer: string | string[]): boolean {
  const normalize = (str: string) => str.trim().toLowerCase();

  if (Array.isArray(correctAnswer)) {
    return correctAnswer.some(ans => normalize(userAnswer) === normalize(ans));
  }

  return normalize(userAnswer) === normalize(correctAnswer);
}

export default function ExamPage() {
  const params = useParams();
  const [, navigate] = useLocation();

  const examId = params.id as string;
  const exam = examPapers.find(p => p.id === examId) as ExamPaper | undefined;

  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [startTime] = useState<number>(Date.now());
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 初始化时间
  useEffect(() => {
    if (exam) {
      setTimeLeft(exam.totalTime * 60);
    }
  }, [exam]);

  // 倒计时
  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleAnswerChange = (questionId: string, value: string) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const handleSubmit = async () => {
    if (!exam) return;

    setIsSubmitting(true);
    try {
      const timeSpent = Math.floor((Date.now() - startTime) / 1000);

      // 计算得分
      let totalScore = 0;
      const scoreDetails: Record<string, any> = {};

      exam.questions.forEach(question => {
        const userAnswer = answers[question.id] || "";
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

      // 保存考试记录到localStorage
      const record = storage.saveRecord({
        examId: exam.id,
        examName: exam.name,
        totalScore,
        maxScore: exam.totalPoints,
        scoreDetails,
        timeSpent,
      });

      // 保存结果到本地存储，用于结果页面显示
      localStorage.setItem(
        "lastExamResult",
        JSON.stringify({
          exam,
          result: {
            totalScore,
            maxScore: exam.totalPoints,
            scoreDetails,
          },
          timeSpent,
        })
      );

      toast.success("答卷已提交！");
      navigate(`/result/${examId}`);
    } catch (error) {
      toast.error("提交失败，请重试");
      setIsSubmitting(false);
    }
  };

  if (!exam) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 via-pink-100 to-green-100">
        <div className="text-center">
          <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
          <p className="text-slate-600">考试不存在</p>
          <Button onClick={() => navigate("/")} className="mt-4">
            返回首页
          </Button>
        </div>
      </div>
    );
  }

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const isTimeWarning = timeLeft < 300; // 5分钟以内

  // 按题型分组
  const questionsByType = exam.questions.reduce(
    (acc, question) => {
      const type = question.type;
      if (!acc[type]) acc[type] = [];
      acc[type].push(question);
      return acc;
    },
    {} as Record<string, Question[]>
  );

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "fill":
        return "填空题";
      case "choice":
        return "选择题";
      case "calculate":
        return "计算题";
      case "solve":
        return "解答题";
      default:
        return type;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-green-100 p-4 md:p-8">
      {/* 顶部固定栏 */}
      <div className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md shadow-md z-50">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl md:text-2xl font-serif text-slate-700">
              {exam.name}
            </h1>
          </div>

          {/* 计时器 */}
          <div
            className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
              isTimeWarning
                ? "bg-red-100 text-red-600"
                : "bg-purple-100 text-purple-600"
            }`}
          >
            <Clock className="w-5 h-5" />
            <span className="font-bold text-lg">
              {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>

      {/* 主内容区 */}
      <div className="max-w-4xl mx-auto mt-24 mb-8">
        {/* 题目区域 */}
        <div className="space-y-8">
          {Object.entries(questionsByType).map(([type, questions]) => (
            <div key={type}>
              <h2 className="text-2xl font-serif text-slate-700 mb-6 pb-3 border-b-2 border-purple-200">
                {getTypeLabel(type)}
              </h2>

              <div className="space-y-6">
                {questions.map((question) => (
                  <Card
                    key={question.id}
                    className="bg-white/90 backdrop-blur-sm border-0 shadow-lg p-6"
                  >
                    {/* 题号和分值 */}
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-lg font-semibold text-slate-700">
                        {question.title}
                      </h3>
                      <span className="text-sm font-semibold text-purple-600 bg-purple-100 px-3 py-1 rounded-full">
                        {question.points}分
                      </span>
                    </div>

                    {/* 题目内容 */}
                    <p className="text-slate-700 mb-6 leading-relaxed">
                      {question.content}
                    </p>

                    {/* 答题区域 */}
                    {question.type === "fill" ? (
                      <Input
                        placeholder="请输入答案"
                        value={answers[question.id] || ""}
                        onChange={(e) =>
                          handleAnswerChange(question.id, e.target.value)
                        }
                        className="border-slate-300 focus:border-purple-500"
                      />
                    ) : question.type === "choice" ? (
                      <RadioGroup
                        value={answers[question.id] || ""}
                        onValueChange={(value) =>
                          handleAnswerChange(question.id, value)
                        }
                      >
                        <div className="space-y-3">
                          {question.options?.map((option, index) => (
                            <div
                              key={index}
                              className="flex items-center space-x-3 p-3 rounded-lg hover:bg-purple-50 transition-colors"
                            >
                              <RadioGroupItem
                                value={option}
                                id={`${question.id}-${index}`}
                              />
                              <Label
                                htmlFor={`${question.id}-${index}`}
                                className="cursor-pointer flex-1"
                              >
                                {option}
                              </Label>
                            </div>
                          ))}
                        </div>
                      </RadioGroup>
                    ) : (
                      <Input
                        placeholder="请输入答案"
                        value={answers[question.id] || ""}
                        onChange={(e) =>
                          handleAnswerChange(question.id, e.target.value)
                        }
                        className="border-slate-300 focus:border-purple-500"
                      />
                    )}
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* 提交按钮 */}
        <div className="flex gap-4 justify-center mt-12 mb-8">
          <Button
            variant="outline"
            className="border-slate-300 text-slate-600"
            onClick={() => navigate("/")}
            disabled={isSubmitting}
          >
            返回首页
          </Button>
          <Button
            className="bg-purple-500 hover:bg-purple-600 text-white px-8"
            onClick={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                提交中...
              </>
            ) : (
              "提交答卷"
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}

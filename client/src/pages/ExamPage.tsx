import { useEffect, useState } from "react";
import { useLocation, useParams } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Loader2, Clock, AlertCircle } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { toast } from "sonner";

interface Question {
  id: string;
  type: string;
  title: string;
  content: string;
  options?: string[];
  points: number;
}

interface ExamPaper {
  id: string;
  name: string;
  totalTime: number;
  totalPoints: number;
  questions: Question[];
}

export default function ExamPage() {
  const params = useParams();
  const [, navigate] = useLocation();
  const { user } = useAuth();

  const examId = params.id as string;
  const { data: exam, isLoading } = trpc.exam.get.useQuery(examId);
  const submitMutation = trpc.exam.submit.useMutation();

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
    if (timeLeft <= 0 || !exam) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        const newTime = prev - 1;
        if (newTime <= 0) {
          handleSubmit();
          return 0;
        }
        return newTime;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, exam]);

  const handleAnswerChange = (questionId: string, value: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const handleSubmit = async () => {
    if (!user || !exam) return;

    setIsSubmitting(true);
    try {
      const timeSpent = Math.floor((Date.now() - startTime) / 1000);
      const result = await submitMutation.mutateAsync({
        examId,
        answers,
        timeSpent,
      });

      // 保存结果到本地存储，用于结果页面显示
      localStorage.setItem(
        "lastExamResult",
        JSON.stringify({
          exam,
          result,
          timeSpent,
        })
      );

      navigate(`/result/${examId}`);
    } catch (error) {
      toast.error("提交失败，请重试");
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 via-pink-100 to-green-100">
        <Loader2 className="w-8 h-8 animate-spin text-purple-400" />
      </div>
    );
  }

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
            <span className="font-mono font-semibold">
              {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>

      {/* 主内容区 */}
      <div className="max-w-4xl mx-auto mt-24 mb-8">
        {/* 题目列表 */}
        <div className="space-y-6">
          {exam.questions.map((question, index) => (
            <Card
              key={question.id}
              className="bg-white/90 backdrop-blur-sm border-0 shadow-lg p-6 md:p-8"
            >
              {/* 题号和分值 */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-serif text-slate-700">
                    {question.title}
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    {question.type === "fill" && "填空题"}
                    {question.type === "choice" && "选择题"}
                    {question.type === "calculate" && "计算题"}
                    {question.type === "solve" && "解答题"}
                  </p>
                </div>
                <span className="text-sm font-semibold text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
                  {question.points}分
                </span>
              </div>

              {/* 题目内容 */}
              <p className="text-slate-700 mb-6 leading-relaxed">
                {question.content}
              </p>

              {/* 答题区域 */}
              {question.type === "choice" ? (
                <RadioGroup
                  value={answers[question.id] || ""}
                  onValueChange={(value) =>
                    handleAnswerChange(question.id, value)
                  }
                >
                  <div className="space-y-3">
                    {question.options?.map((option) => (
                      <div
                        key={option}
                        className="flex items-center space-x-3 p-3 rounded-lg hover:bg-purple-50 transition-colors"
                      >
                        <RadioGroupItem value={option} id={`${question.id}-${option}`} />
                        <Label
                          htmlFor={`${question.id}-${option}`}
                          className="cursor-pointer flex-1 text-slate-700"
                        >
                          {option}
                        </Label>
                      </div>
                    ))}
                  </div>
                </RadioGroup>
              ) : (
                <Input
                  type="text"
                  placeholder="请输入答案..."
                  value={answers[question.id] || ""}
                  onChange={(e) =>
                    handleAnswerChange(question.id, e.target.value)
                  }
                  className="border-slate-300 focus:border-purple-400 focus:ring-purple-200"
                />
              )}
            </Card>
          ))}
        </div>

        {/* 提交按钮 */}
        <div className="flex gap-4 justify-center mt-12 mb-8">
          <Button
            variant="outline"
            onClick={() => navigate("/")}
            className="border-slate-300 text-slate-600"
          >
            返回首页
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="bg-purple-500 hover:bg-purple-600 text-white px-8"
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

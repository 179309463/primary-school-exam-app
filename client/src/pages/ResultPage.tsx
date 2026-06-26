import { useEffect, useState } from "react";
import { useLocation, useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, XCircle, Home, BookOpen } from "lucide-react";

interface Question {
  id: string;
  type: string;
  title: string;
  content: string;
  points: number;
  explanation?: string;
}

interface ExamResult {
  exam: {
    id: string;
    name: string;
    totalPoints: number;
    questions: Question[];
  };
  result: {
    totalScore: number;
    maxScore: number;
    scoreDetails: Record<
      string,
      {
        isCorrect: boolean;
        score: number;
        userAnswer: string;
        correctAnswer: string | string[];
      }
    >;
  };
  timeSpent: number;
}

export default function ResultPage() {
  const params = useParams();
  const [, navigate] = useLocation();
  const [result, setResult] = useState<ExamResult | null>(null);
  const [activeTab, setActiveTab] = useState<"details" | "analysis">("details");

  useEffect(() => {
    // 从localStorage获取结果
    const savedResult = localStorage.getItem("lastExamResult");
    if (savedResult) {
      try {
        setResult(JSON.parse(savedResult));
        localStorage.removeItem("lastExamResult");
      } catch (error) {
        console.error("Failed to parse result:", error);
        navigate("/");
      }
    } else {
      navigate("/");
    }
  }, [navigate]);

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 via-pink-100 to-green-100">
        <p className="text-slate-600">加载中...</p>
      </div>
    );
  }

  const { exam, result: examResult, timeSpent } = result;
  const percentage = Math.round(
    (examResult.totalScore / examResult.maxScore) * 100
  );
  const minutes = Math.floor(timeSpent / 60);
  const seconds = timeSpent % 60;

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

  const getScoreColor = (percentage: number) => {
    if (percentage >= 90) return "text-green-600";
    if (percentage >= 80) return "text-blue-600";
    if (percentage >= 70) return "text-yellow-600";
    return "text-red-600";
  };

  const getGradeLabel = (percentage: number) => {
    if (percentage >= 90) return "优秀";
    if (percentage >= 80) return "良好";
    if (percentage >= 70) return "及格";
    return "需要加油";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-green-100 p-4 md:p-8">
      {/* 装饰元素 */}
      <div className="absolute top-10 right-10 w-20 h-20 rounded-full bg-purple-200 opacity-30 blur-2xl"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* 成绩卡片 */}
        <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg p-8 md:p-12 text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-serif text-slate-700 mb-2">
            {exam.name}
          </h1>
          <p className="text-slate-500 mb-8">考试已完成</p>

          {/* 大分数显示 */}
          <div className="flex flex-col items-center mb-8">
            <div
              className={`text-6xl md:text-7xl font-bold ${getScoreColor(
                percentage
              )} mb-4`}
            >
              {examResult.totalScore}
            </div>
            <div className="text-2xl text-slate-600 mb-4">
              / {examResult.maxScore}
            </div>
            <div
              className={`text-2xl font-semibold ${getScoreColor(
                percentage
              )}`}
            >
              {getGradeLabel(percentage)}
            </div>
          </div>

          {/* 进度条 */}
          <div className="w-full bg-slate-200 rounded-full h-3 mb-8 overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${
                percentage >= 90
                  ? "bg-green-500"
                  : percentage >= 80
                    ? "bg-blue-500"
                    : percentage >= 70
                      ? "bg-yellow-500"
                      : "bg-red-500"
              }`}
              style={{ width: `${percentage}%` }}
            ></div>
          </div>

          {/* 统计信息 */}
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-purple-50 rounded-lg p-4">
              <p className="text-sm text-slate-500 mb-1">正确题数</p>
              <p className="text-2xl font-bold text-purple-600">
                {Object.values(examResult.scoreDetails).filter(
                  (d) => d.isCorrect
                ).length}
              </p>
            </div>
            <div className="bg-red-50 rounded-lg p-4">
              <p className="text-sm text-slate-500 mb-1">错误题数</p>
              <p className="text-2xl font-bold text-red-600">
                {Object.values(examResult.scoreDetails).filter(
                  (d) => !d.isCorrect
                ).length}
              </p>
            </div>
            <div className="bg-blue-50 rounded-lg p-4">
              <p className="text-sm text-slate-500 mb-1">用时</p>
              <p className="text-2xl font-bold text-blue-600">
                {minutes}:{String(seconds).padStart(2, "0")}
              </p>
            </div>
          </div>
        </Card>

        {/* 标签页切换 */}
        <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg p-8 mb-8">
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "details" | "analysis")}>
            <TabsList className="grid w-full grid-cols-2 bg-slate-100 p-1 mb-6">
              <TabsTrigger value="details" className="text-sm">
                <CheckCircle className="w-4 h-4 mr-2" />
                答题详情
              </TabsTrigger>
              <TabsTrigger value="analysis" className="text-sm">
                <BookOpen className="w-4 h-4 mr-2" />
                题目解析
              </TabsTrigger>
            </TabsList>

            {/* 答题详情标签页 */}
            <TabsContent value="details" className="space-y-4 mt-6">
              <h2 className="text-2xl font-serif text-slate-700 mb-6">答题详情</h2>

              {Object.entries(questionsByType).map(([type, questions]) => (
                <div key={type}>
                  <h3 className="text-lg font-semibold text-slate-700 mb-4 pb-2 border-b border-slate-200">
                    {getTypeLabel(type)}
                  </h3>
                  <div className="space-y-4 mb-6">
                    {questions.map((question) => {
                      const detail = examResult.scoreDetails[question.id];
                      const isCorrect = detail?.isCorrect ?? false;

                      return (
                        <div
                          key={question.id}
                          className={`border-l-4 p-4 rounded-lg ${
                            isCorrect
                              ? "border-green-500 bg-green-50"
                              : "border-red-500 bg-red-50"
                          }`}
                        >
                          {/* 题号和结果 */}
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-3">
                              {isCorrect ? (
                                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                              ) : (
                                <XCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                              )}
                              <div>
                                <h4 className="font-semibold text-slate-700">
                                  {question.title}
                                </h4>
                                <p className="text-sm text-slate-600">
                                  {question.content}
                                </p>
                              </div>
                            </div>
                            <div className="text-right flex-shrink-0">
                              <p
                                className={`font-bold ${
                                  isCorrect ? "text-green-600" : "text-red-600"
                                }`}
                              >
                                {detail?.score || 0}/{question.points}
                              </p>
                            </div>
                          </div>

                          {/* 答案对比 */}
                          <div className="space-y-2 text-sm">
                            <div>
                              <p className="text-slate-600 font-medium">你的答案：</p>
                              <p
                                className={`p-2 rounded mt-1 ${
                                  isCorrect
                                    ? "text-green-700 bg-green-100"
                                    : "text-red-700 bg-red-100"
                                }`}
                              >
                                {detail?.userAnswer || "（未作答）"}
                              </p>
                            </div>
                            <div>
                              <p className="text-slate-600 font-medium">
                                正确答案：
                              </p>
                              <p className="text-green-700 bg-green-100 p-2 rounded mt-1">
                                {Array.isArray(detail?.correctAnswer)
                                  ? detail.correctAnswer.join(" / ")
                                  : detail?.correctAnswer}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </TabsContent>

            {/* 题目解析标签页 */}
            <TabsContent value="analysis" className="space-y-4 mt-6">
              <h2 className="text-2xl font-serif text-slate-700 mb-6">题目解析</h2>
              <div className="space-y-4">
                {exam.questions.map((question) => (
                  <div
                    key={question.id}
                    className="border-l-4 border-blue-400 bg-blue-50 p-4 rounded-lg"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-slate-700">
                          {question.title}
                        </h4>
                        <p className="text-sm text-slate-600 mt-1">
                          {question.content}
                        </p>
                      </div>
                      <span className="text-sm font-semibold text-blue-600 bg-blue-100 px-3 py-1 rounded-full flex-shrink-0">
                        {question.points}分
                      </span>
                    </div>

                    {question.explanation && (
                      <div className="bg-white/70 p-3 rounded text-sm text-slate-700 mt-3">
                        <p className="font-medium text-blue-600 mb-1">解析：</p>
                        <p className="leading-relaxed">{question.explanation}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </Card>

        {/* 操作按钮 */}
        <div className="flex gap-4 justify-center mb-8">
          <Button
            variant="outline"
            className="border-slate-300 text-slate-600"
            onClick={() => navigate("/")}
          >
            <Home className="w-4 h-4 mr-2" />
            返回首页
          </Button>
          <Button
            className="bg-purple-500 hover:bg-purple-600 text-white"
            onClick={() => navigate(`/exam/${exam.id}`)}
          >
            再做一遍
          </Button>
        </div>
      </div>
    </div>
  );
}

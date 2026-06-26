import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Loader2, BookOpen, Globe, Lightbulb } from "lucide-react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";

/**
 * 首页 - 展示三个考试科目
 */
export default function Home() {
  const [, navigate] = useLocation();
  const { user, loading: authLoading } = useAuth();
  const { data: exams, isLoading } = trpc.exam.list.useQuery();

  const subjectIcons: Record<string, React.ReactNode> = {
    thinking: <Lightbulb className="w-12 h-12" />,
    culture: <BookOpen className="w-12 h-12" />,
    vision: <Globe className="w-12 h-12" />,
  };

  const subjectColors: Record<string, string> = {
    thinking: "from-purple-200 to-pink-200",
    culture: "from-pink-200 to-green-200",
    vision: "from-green-200 to-purple-200",
  };

  const handleStartExam = (examId: string) => {
    if (!user) {
      // 需要登录
      window.location.href = `/api/oauth/login?redirect=${encodeURIComponent(`/exam/${examId}`)}`;
    } else {
      navigate(`/exam/${examId}`);
    }
  };

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 via-pink-100 to-green-100">
        <Loader2 className="w-8 h-8 animate-spin text-purple-400" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-green-100 p-4 md:p-8">
      {/* 装饰元素 */}
      <div className="absolute top-10 left-10 w-20 h-20 rounded-full bg-purple-200 opacity-30 blur-2xl"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 rounded-full bg-pink-200 opacity-20 blur-3xl"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* 头部 */}
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-4xl md:text-5xl font-serif text-slate-600 mb-3">
            阳光抹茶小学考试
          </h1>
          <p className="text-lg md:text-xl text-slate-500 font-light tracking-wide">
            让学习变得轻松有趣
          </p>
        </div>

        {/* 用户信息 */}
        {user && (
          <div className="text-center mb-8">
            <p className="text-slate-600">
              欢迎，<span className="font-semibold">{user.name || "同学"}</span>！
            </p>
          </div>
        )}

        {/* 科目卡片网格 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-12">
          {exams?.map((exam) => (
            <Card
              key={exam.id}
              className={`bg-gradient-to-br ${subjectColors[exam.id] || "from-purple-200 to-pink-200"} border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer`}
              onClick={() => handleStartExam(exam.id)}
            >
              {/* 装饰线 */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-50"></div>

              <div className="p-8 md:p-10 h-full flex flex-col items-center justify-center text-center">
                {/* 图标 */}
                <div className="mb-6 text-slate-500 group-hover:scale-110 transition-transform duration-300">
                  {subjectIcons[exam.id]}
                </div>

                {/* 标题 */}
                <h2 className="text-2xl md:text-3xl font-serif text-slate-700 mb-2">
                  {exam.name}
                </h2>

                {/* 描述 */}
                <p className="text-sm text-slate-600 mb-6 font-light">
                  {exam.questionCount} 道题目 · {exam.totalTime} 分钟
                </p>

                {/* 按钮 */}
                <Button
                  className="mt-4 bg-white text-slate-700 hover:bg-slate-50 shadow-md hover:shadow-lg transition-all duration-300 border-2 border-slate-200"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleStartExam(exam.id);
                  }}
                >
                  开始考试
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* 功能导航 */}
        <div className="flex justify-center gap-4">
          {user && (
            <Button
              variant="outline"
              className="border-slate-300 text-slate-600 hover:bg-white/50"
              onClick={() => navigate("/records")}
            >
              查看成绩记录
            </Button>
          )}
        </div>

        {/* 底部提示 */}
        <div className="mt-16 text-center">
          <p className="text-sm text-slate-500 font-light">
            {user
              ? "选择一个科目开始答题吧！"
              : "登录后即可开始答题和查看成绩"}
          </p>
        </div>
      </div>
    </div>
  );
}

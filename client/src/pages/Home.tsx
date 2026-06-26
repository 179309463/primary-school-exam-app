import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Lightbulb, BookOpen, Globe, BarChart3 } from "lucide-react";
import { examPapers } from "@shared/examData";

export default function Home() {
  const [, navigate] = useLocation();

  const exams = examPapers;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-green-100">
      {/* 装饰元素 */}
      <div className="absolute top-20 right-20 w-32 h-32 rounded-full bg-purple-200 opacity-30 blur-3xl"></div>
      <div className="absolute bottom-40 left-10 w-40 h-40 rounded-full bg-pink-200 opacity-20 blur-3xl"></div>

      {/* 主容器 */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* 头部 */}
        <div className="pt-12 md:pt-20 pb-8 md:pb-12 text-center px-4">
          <h1 className="text-4xl md:text-5xl font-serif text-slate-700 mb-3">
            阳光抹茶小学考试
          </h1>
          <p className="text-lg text-slate-600 mb-2">让学习变得轻松有趣</p>
          <p className="text-sm text-slate-500">选择一个科目开始答题吧！</p>
        </div>

        {/* 科目卡片区域 */}
        <div className="flex-1 px-4 md:px-8 pb-12">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {exams.map((exam) => {
                const icons: Record<string, React.ReactNode> = {
                  thinking: <Lightbulb className="w-12 h-12" />,
                  culture: <BookOpen className="w-12 h-12" />,
                  vision: <Globe className="w-12 h-12" />,
                };

                const colors: Record<string, string> = {
                  thinking: "from-purple-200 to-pink-200",
                  culture: "from-pink-200 to-green-200",
                  vision: "from-green-200 to-blue-200",
                };

                return (
                  <Card
                    key={exam.id}
                    className={`bg-gradient-to-br ${colors[exam.id]} backdrop-blur-sm border-0 shadow-lg p-8 hover:shadow-xl transition-all hover:scale-105 cursor-pointer`}
                    onClick={() => navigate(`/exam/${exam.id}`)}
                  >
                    <div className="flex flex-col items-center text-center h-full">
                      {/* 图标 */}
                      <div className="mb-6 text-slate-600">
                        {icons[exam.id]}
                      </div>

                      {/* 科目名称 */}
                      <h2 className="text-2xl font-serif text-slate-700 mb-3">
                        {exam.name}
                      </h2>

                      {/* 题目信息 */}
                      <p className="text-sm text-slate-600 mb-6">
                        {exam.questions.length} 道题目 · {exam.totalTime} 分钟
                      </p>

                      {/* 按钮 */}
                      <Button
                        className="bg-white/70 hover:bg-white text-slate-700 font-semibold mt-auto"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/exam/${exam.id}`);
                        }}
                      >
                        开始考试
                      </Button>
                    </div>
                  </Card>
                );
              })}
            </div>

            {/* 成绩记录按钮 */}
            <div className="flex justify-center">
              <Button
                variant="outline"
                className="border-slate-400 text-slate-700 hover:bg-white/50"
                onClick={() => navigate("/records")}
              >
                <BarChart3 className="w-4 h-4 mr-2" />
                查看成绩记录
              </Button>
            </div>
          </div>
        </div>

        {/* 底部提示 */}
        <div className="text-center pb-8 px-4">
          <p className="text-sm text-slate-600">
            选择一个科目开始答题吧！
          </p>
        </div>
      </div>
    </div>
  );
}

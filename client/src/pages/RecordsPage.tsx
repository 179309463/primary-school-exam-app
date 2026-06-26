import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Loader2, Home, TrendingUp, Trash2 } from "lucide-react";
import { storage, type ExamRecord } from "@/lib/storage";

export default function RecordsPage() {
  const [, navigate] = useLocation();
  const [records, setRecords] = useState<ExamRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 从localStorage加载记录
    const loadedRecords = storage.getRecords();
    setRecords(loadedRecords);
    setIsLoading(false);
  }, []);

  const handleDeleteRecord = (id: string) => {
    if (confirm("确定要删除这条记录吗？")) {
      storage.deleteRecord(id);
      setRecords(storage.getRecords());
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 via-pink-100 to-green-100">
        <Loader2 className="w-8 h-8 animate-spin text-purple-400" />
      </div>
    );
  }

  const getGradeColor = (percentage: number) => {
    if (percentage >= 90) return "bg-green-100 text-green-700";
    if (percentage >= 80) return "bg-blue-100 text-blue-700";
    if (percentage >= 70) return "bg-yellow-100 text-yellow-700";
    return "bg-red-100 text-red-700";
  };

  const getGradeLabel = (percentage: number) => {
    if (percentage >= 90) return "优秀";
    if (percentage >= 80) return "良好";
    if (percentage >= 70) return "及格";
    return "需加油";
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("zh-CN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-green-100 p-4 md:p-8">
      {/* 装饰元素 */}
      <div className="absolute top-10 left-10 w-20 h-20 rounded-full bg-purple-200 opacity-30 blur-2xl"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 rounded-full bg-pink-200 opacity-20 blur-3xl"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* 头部 */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-serif text-slate-700 mb-2">
            成绩记录
          </h1>
          <p className="text-slate-500">查看你的所有考试成绩</p>
        </div>

        {/* 统计卡片 */}
        {records && records.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500 mb-1">总考试次数</p>
                  <p className="text-3xl font-bold text-purple-600">
                    {records.length}
                  </p>
                </div>
                <TrendingUp className="w-8 h-8 text-purple-300" />
              </div>
            </Card>

            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg p-6">
              <div>
                <p className="text-sm text-slate-500 mb-1">平均分</p>
                <p className="text-3xl font-bold text-blue-600">
                  {Math.round(
                    records.reduce((sum, r) => sum + r.totalScore, 0) /
                      records.length
                  )}
                </p>
              </div>
            </Card>

            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg p-6">
              <div>
                <p className="text-sm text-slate-500 mb-1">最高分</p>
                <p className="text-3xl font-bold text-green-600">
                  {Math.max(...records.map((r) => r.totalScore))}
                </p>
              </div>
            </Card>
          </div>
        )}

        {/* 记录列表 */}
        <div className="space-y-4">
          {!records || records.length === 0 ? (
            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg p-12 text-center">
              <p className="text-slate-500 mb-4">还没有考试记录</p>
              <Button
                className="bg-purple-500 hover:bg-purple-600 text-white"
                onClick={() => navigate("/")}
              >
                去做题
              </Button>
            </Card>
          ) : (
            records.map((record) => {
              const percentage = Math.round(
                (record.totalScore / record.maxScore) * 100
              );

              return (
                <Card
                  key={record.id}
                  className="bg-white/90 backdrop-blur-sm border-0 shadow-lg p-6 hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-slate-700 mb-2">
                        {record.examName}
                      </h3>
                      <p className="text-sm text-slate-500">
                        {formatDate(record.createdAt)}
                      </p>
                    </div>

                    <div className="flex items-center gap-6">
                      {/* 分数 */}
                      <div className="text-right">
                        <p className="text-3xl font-bold text-slate-700">
                          {record.totalScore}
                        </p>
                        <p className="text-sm text-slate-500">
                          / {record.maxScore}
                        </p>
                      </div>

                      {/* 等级徽章 */}
                      <div
                        className={`px-4 py-2 rounded-full font-semibold text-sm ${getGradeColor(
                          percentage
                        )}`}
                      >
                        {getGradeLabel(percentage)}
                      </div>

                      {/* 删除按钮 */}
                      <button
                        onClick={() => handleDeleteRecord(record.id)}
                        className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                        title="删除记录"
                      >
                        <Trash2 className="w-5 h-5 text-red-500" />
                      </button>
                    </div>
                  </div>

                  {/* 进度条 */}
                  <div className="mt-4 w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full transition-all ${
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
                </Card>
              );
            })
          )}
        </div>

        {/* 返回按钮 */}
        <div className="flex justify-center mt-12">
          <Button
            variant="outline"
            className="border-slate-300 text-slate-600"
            onClick={() => navigate("/")}
          >
            <Home className="w-4 h-4 mr-2" />
            返回首页
          </Button>
        </div>
      </div>
    </div>
  );
}

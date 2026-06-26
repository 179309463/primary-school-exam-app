/**
 * 本地存储管理工具
 * 所有考试记录存储在localStorage中
 */

export interface ExamRecord {
  id: string;
  examId: string;
  examName: string;
  totalScore: number;
  maxScore: number;
  scoreDetails: Record<
    string,
    {
      isCorrect: boolean;
      score: number;
      userAnswer: string;
    }
  >;
  createdAt: Date;
  timeSpent: number;
}

const STORAGE_KEY = 'exam_records';

export const storage = {
  /**
   * 获取所有考试记录
   */
  getRecords(): ExamRecord[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) return [];
      const records = JSON.parse(data);
      // 转换日期字符串为Date对象
      return records.map((r: any) => ({
        ...r,
        createdAt: new Date(r.createdAt),
      }));
    } catch (error) {
      console.error('Failed to get records:', error);
      return [];
    }
  },

  /**
   * 获取特定科目的记录
   */
  getRecordsByExam(examId: string): ExamRecord[] {
    return this.getRecords().filter((r) => r.examId === examId);
  },

  /**
   * 保存考试记录
   */
  saveRecord(record: Omit<ExamRecord, 'id' | 'createdAt'>): ExamRecord {
    try {
      const records = this.getRecords();
      const newRecord: ExamRecord = {
        ...record,
        id: `exam_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        createdAt: new Date(),
      };
      records.push(newRecord);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
      return newRecord;
    } catch (error) {
      console.error('Failed to save record:', error);
      throw error;
    }
  },

  /**
   * 删除考试记录
   */
  deleteRecord(id: string): boolean {
    try {
      const records = this.getRecords();
      const filtered = records.filter((r) => r.id !== id);
      if (filtered.length === records.length) return false;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
      return true;
    } catch (error) {
      console.error('Failed to delete record:', error);
      return false;
    }
  },

  /**
   * 清空所有记录
   */
  clearAll(): void {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Failed to clear records:', error);
    }
  },

  /**
   * 导出所有记录为JSON
   */
  exportRecords(): string {
    return JSON.stringify(this.getRecords(), null, 2);
  },

  /**
   * 导入记录从JSON
   */
  importRecords(jsonData: string): boolean {
    try {
      const records = JSON.parse(jsonData);
      if (!Array.isArray(records)) return false;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
      return true;
    } catch (error) {
      console.error('Failed to import records:', error);
      return false;
    }
  },
};

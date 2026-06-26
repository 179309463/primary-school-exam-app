import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, examRecords } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

/**
 * 保存考试记录
 */
export async function saveExamRecord(
  userId: number,
  examId: string,
  examName: string,
  totalScore: number,
  maxScore: number,
  answers: Record<string, string>,
  scoreDetails: Record<string, unknown>,
  timeSpent: number
): Promise<void> {
  const db = await getDb();
  if (!db) {
    console.warn('[Database] Cannot save exam record: database not available');
    return;
  }

  try {
    await db.insert(examRecords).values({
      userId,
      examId,
      examName,
      totalScore,
      maxScore,
      answers: JSON.stringify(answers),
      scoreDetails: JSON.stringify(scoreDetails),
      timeSpent,
    });
  } catch (error) {
    console.error('[Database] Failed to save exam record:', error);
    throw error;
  }
}

/**
 * 获取用户的考试记录
 */
export async function getUserExamRecords(userId: number) {
  const db = await getDb();
  if (!db) {
    console.warn('[Database] Cannot get exam records: database not available');
    return [];
  }

  try {
    const records = await db
      .select()
      .from(examRecords)
      .where(eq(examRecords.userId, userId));

    return records.map(record => ({
      ...record,
      answers: JSON.parse(record.answers),
      scoreDetails: JSON.parse(record.scoreDetails),
    }));
  } catch (error) {
    console.error('[Database] Failed to get exam records:', error);
    return [];
  }
}

/**
 * 获取单个考试记录
 */
export async function getExamRecord(recordId: number) {
  const db = await getDb();
  if (!db) {
    console.warn('[Database] Cannot get exam record: database not available');
    return undefined;
  }

  try {
    const result = await db
      .select()
      .from(examRecords)
      .where(eq(examRecords.id, recordId));

    if (result.length === 0) return undefined;

    const record = result[0];
    return {
      ...record,
      answers: JSON.parse(record.answers),
      scoreDetails: JSON.parse(record.scoreDetails),
    };
  } catch (error) {
    console.error('[Database] Failed to get exam record:', error);
    return undefined;
  }
}

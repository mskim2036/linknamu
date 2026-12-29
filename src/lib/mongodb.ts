import "server-only";
import { MongoClient, type Db } from "mongodb";

// 개발 모드의 HMR에서도 연결을 재사용하도록 전역에 보관합니다.
const globalForMongo = globalThis as typeof globalThis & {
  mongoClientPromise?: Promise<MongoClient>;
};

/** MONGODB_URI가 없으면 null을 반환합니다. */
export async function getDb(): Promise<Db | null> {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  globalForMongo.mongoClientPromise ??= new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000,
  })
    .connect()
    .catch((error) => {
      // 실패한 연결을 캐시하지 않고 다음 요청에서 다시 시도합니다.
      globalForMongo.mongoClientPromise = undefined;
      throw error;
    });

  const client = await globalForMongo.mongoClientPromise;
  return client.db(process.env.MONGODB_DB || "linknamu");
}

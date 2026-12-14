import "server-only";
import mongoose from "mongoose";
import { getEnv } from "@/server/config/env";

type ConnectionCache = {
  promise: Promise<typeof mongoose> | null;
};

// Keep one connection across hot reloads and serverless invocations.
const globalForMongoose = globalThis as typeof globalThis & {
  mongooseCache?: ConnectionCache;
};

const cache: ConnectionCache = globalForMongoose.mongooseCache ?? { promise: null };
globalForMongoose.mongooseCache = cache;

export async function connectDB(): Promise<typeof mongoose> {
  if (!cache.promise) {
    cache.promise = mongoose.connect(getEnv().MONGODB_URI, { bufferCommands: false });
  }
  try {
    return await cache.promise;
  } catch (error) {
    cache.promise = null;
    throw error;
  }
}

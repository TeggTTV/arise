import mongoose from "mongoose";

type CachedConnection = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

declare global {
  // eslint-disable-next-line no-var
  var mongooseCache: CachedConnection | undefined;
}

const cached: CachedConnection = globalThis.mongooseCache ?? {
  conn: null,
  promise: null,
};

globalThis.mongooseCache = cached;

export async function connectToDatabase(): Promise<typeof mongoose> {
  if (cached.conn) {
    return cached.conn;
  }

  const connectionString = process.env.MONGODB_URI ?? process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("Missing MONGODB_URI or DATABASE_URL.");
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(connectionString).then((client) => client);
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

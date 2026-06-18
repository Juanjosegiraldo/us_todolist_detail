import mongoose from "mongoose";
import dns from "node:dns";

// Some local networks block the DNS SRV lookups that mongodb+srv:// needs,
// failing with "querySrv ECONNREFUSED". Forcing public DNS servers ONLY in
// development works around it; Vercel/production resolves SRV correctly.
if (process.env.NODE_ENV !== "production") {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
}

const MONGODB_URI = process.env.MONGODB_URI;

// In serverless environments (Vercel) modules can be re-evaluated on every
// invocation, so the connection is cached on the global object to avoid
// opening a new connection per request.
type MongooseCache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

const globalWithMongoose = global as typeof globalThis & {
  mongooseCache?: MongooseCache;
};

const cached: MongooseCache = globalWithMongoose.mongooseCache ?? {
  conn: null,
  promise: null,
};

globalWithMongoose.mongooseCache = cached;

/**
 * Connects to MongoDB Atlas reusing the cached connection when available.
 * Every API route must call this before touching the models.
 */
const connectDB = async () => {
  if (!MONGODB_URI) {
    throw new Error(
      "Missing MONGODB_URI environment variable. Set it in .env.local and in Vercel.",
    );
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI);
  }

  try {
    cached.conn = await cached.promise;
  } catch (err) {
    // Clear the failed promise so the next request can retry the connection.
    cached.promise = null;
    throw err;
  }

  return cached.conn;
};

export default connectDB;

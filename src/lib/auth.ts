import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error("MONGODB_URI is missing in environment variables.");
}

const globalForMongo = globalThis as typeof globalThis & {
  __studioSpaceMongoClient?: MongoClient;
  __studioSpaceMongoConnectPromise?: Promise<MongoClient>;
};

const client =
  globalForMongo.__studioSpaceMongoClient ?? new MongoClient(uri);

if (!globalForMongo.__studioSpaceMongoClient) {
  globalForMongo.__studioSpaceMongoClient = client;
}

if (!globalForMongo.__studioSpaceMongoConnectPromise) {
  globalForMongo.__studioSpaceMongoConnectPromise = client.connect();
}

// Ensure connection starts immediately on module load
void globalForMongo.__studioSpaceMongoConnectPromise;

const db = client.db("studiospace");

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL || process.env.NEXT_PUBLIC_BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  database: mongodbAdapter(db, {
    client,
  }),
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
});
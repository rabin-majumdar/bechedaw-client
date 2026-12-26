import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";
import { attachDatabasePool } from "@vercel/functions";

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("MONGODB_URI is not set");

const g = globalThis as unknown as { mongoClient?: MongoClient };
if (!g.mongoClient) {
    g.mongoClient = new MongoClient(uri, {
        maxPoolSize: 5,
        serverSelectionTimeoutMS: 15000,
        connectTimeoutMS: 15000,
    });
    attachDatabasePool(g.mongoClient);
}
const client = g.mongoClient;
const db = client.db("bechedaw");

export const auth = betterAuth({
    baseURL: process.env.BETTER_AUTH_URL,
    secret: process.env.BETTER_AUTH_SECRET,
    database: mongodbAdapter(db, { client }),
    emailAndPassword: { enabled: true, minPasswordLength: 6 },
    session: { cookieCache: { enabled: true, maxAge: 60 } },

    user: {
        modelName: "users",
        additionalFields: {
            role: { type: "string", defaultValue: "user", input: true },
            sellerStatus: { type: "string", required: false, input: false },
            phone: { type: "string", required: false },
            address: { type: "string", required: false },
            businessName: { type: "string", required: false },
            businessDescription: { type: "string", required: false },
            isBanned: { type: "boolean", defaultValue: false, input: false },
        },
    },

    databaseHooks: {
        user: {
            create: {
                before: async (user) => {
                    const wantsSeller = (user as { role?: string }).role === "seller";
                    return {
                        data: {
                            ...user,
                            role: wantsSeller ? "seller" : "user",
                            ...(wantsSeller ? { sellerStatus: "pending" } : {}),
                            isBanned: false,
                        },
                    };
                },
            },
            update: {
                before: async (data) => {
                    const safe = { ...(data as Record<string, unknown>) };
                    delete safe.role;
                    delete safe.sellerStatus;
                    delete safe.isBanned;
                    return { data: safe };
                },
            },
        },
    },

    plugins: [
        jwt({
            jwt: {
                definePayload: ({ user }) => ({
                    id: user.id,
                    email: user.email,
                    role: (user as { role?: string }).role,
                }),
            },
        }),
    ],
});
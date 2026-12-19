import { MongoClient } from "mongodb";
import { auth } from "../lib/auth";

const name = process.env.SEED_ADMIN_NAME || "Bechedaw Admin";
const email = process.env.SEED_ADMIN_EMAIL?.toLowerCase();
const password = process.env.SEED_ADMIN_PASSWORD;

async function main() {
    if (!email || !password) {
        throw new Error("Set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD in .env.local");
    }

    const client = new MongoClient(process.env.MONGODB_URI!);
    await client.connect();
    const users = client.db("bechedaw").collection("users");

    const existing = await users.findOne({ email });
    if (existing) {
        console.log("User already exists, promoting to admin...");
    } else {
        await auth.api.signUpEmail({ body: { name, email, password } });
        console.log("Admin account created");
    }

    await users.updateOne(
        { email },
        { $set: { role: "admin", isBanned: false }, $unset: { sellerStatus: "" } }
    );

    console.log(`Admin ready: ${email}`);
    await client.close();
    process.exit(0);
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
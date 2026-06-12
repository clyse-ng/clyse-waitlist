import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

export interface WaitlistUser {
  email: string;
  referralCode: string;
  referredBy?: string;
  referredCount: number;
  createdAt: number;
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LOCAL_DB_PATH = process.env.VERCEL
  ? "/tmp/waitlist-db.json"
  : path.resolve(__dirname, "..", "waitlist-db.json");

// Helper to determine if we should use Vercel KV/Redis
const isKVEnabled = () => {
  return !!(process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN);
};

// Helper for Vercel KV REST API commands
async function runKVCommand(command: any[]) {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  
  const res = await fetch(`${url}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Vercel KV/Redis command failed: ${errorText}`);
  }

  const data = await res.json();
  return data.result;
}

// Local file database helpers
async function readLocalDb(): Promise<Record<string, WaitlistUser>> {
  try {
    const data = await fs.readFile(LOCAL_DB_PATH, "utf-8");
    return JSON.parse(data);
  } catch (error: any) {
    if (error.code === "ENOENT") {
      // File doesn't exist, return empty db
      return {};
    }
    throw error;
  }
}

async function writeLocalDb(db: Record<string, WaitlistUser>): Promise<void> {
  await fs.writeFile(LOCAL_DB_PATH, JSON.stringify(db, null, 2), "utf-8");
}

// Database interface methods
export async function getUserByEmail(email: string): Promise<WaitlistUser | null> {
  const normalizedEmail = email.toLowerCase().trim();
  
  if (isKVEnabled()) {
    const data = await runKVCommand(["hget", "clyse:users", normalizedEmail]);
    if (!data) return null;
    return typeof data === "string" ? JSON.parse(data) : data;
  } else {
    const db = await readLocalDb();
    return db[normalizedEmail] || null;
  }
}

export async function getUserByReferralCode(refCode: string): Promise<WaitlistUser | null> {
  const code = refCode.trim();
  
  if (isKVEnabled()) {
    const email = await runKVCommand(["get", `clyse:ref:${code}`]);
    if (!email) return null;
    return getUserByEmail(email);
  } else {
    const db = await readLocalDb();
    const user = Object.values(db).find((u) => u.referralCode === code);
    return user || null;
  }
}

export async function saveUser(user: WaitlistUser): Promise<void> {
  const normalizedEmail = user.email.toLowerCase().trim();
  
  if (isKVEnabled()) {
    // Save user object and mapping of referral code -> email
    await Promise.all([
      runKVCommand(["hset", "clyse:users", normalizedEmail, JSON.stringify(user)]),
      runKVCommand(["set", `clyse:ref:${user.referralCode}`, normalizedEmail])
    ]);
  } else {
    const db = await readLocalDb();
    db[normalizedEmail] = user;
    await writeLocalDb(db);
  }
}

export async function getTotalCount(): Promise<number> {
  if (isKVEnabled()) {
    const count = await runKVCommand(["hlen", "clyse:users"]);
    return Number(count || 0);
  } else {
    const db = await readLocalDb();
    return Object.keys(db).length;
  }
}

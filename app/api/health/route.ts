import { db } from "@/db";
import { tasksTable } from "@/db/schema";
import { connection, NextResponse } from "next/server";

export async function GET() {
  await connection();
  try {
    await db.select().from(tasksTable).limit(1);
    return NextResponse.json({
      status: "ok",
      version: process.env.APP_VERSION ?? "dev",
    });
  } catch {
    return NextResponse.json({ status: "error" }, { status: 503 });
  }
}

"use server";

import { db } from "@/db";
import { tasksTable } from "@/db/schema";
import { eq } from "drizzle-orm";
import { cacheTag, updateTag } from "next/cache";
import { redirect } from "next/navigation";

export async function getTasks() {
  "use cache";
  cacheTag("tasks");
  const tasks = await db.select().from(tasksTable);
  return tasks;
}

export async function getTask(id: string) {
  "use cache";
  cacheTag("tasks");
  const tasks = await db.select().from(tasksTable).where(eq(tasksTable.id, id));
  return tasks[0];
}

export async function createTask(form: FormData) {
  const title = String(form.get("title") ?? "").trim();
  if (title) {
    await db.insert(tasksTable).values({ title });
    updateTag("tasks");
  }
}

export async function editTask(form: FormData) {
  const id = String(form.get("id"));
  const title = String(form.get("title") ?? "").trim();
  if (title) {
    await db.update(tasksTable).set({ title }).where(eq(tasksTable.id, id));
  }
  updateTag("tasks");
  redirect("/Todo");
}

export async function toggleTask(id: string) {
  const tasks = await db.select().from(tasksTable).where(eq(tasksTable.id, id));
  if (!tasks[0]) return;
  await db
    .update(tasksTable)
    .set({ done: !tasks[0].done })
    .where(eq(tasksTable.id, id));
  updateTag("tasks");
}

export async function deleteTask(id: string) {
  await db.delete(tasksTable).where(eq(tasksTable.id, id));
  updateTag("tasks");
}

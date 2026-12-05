"use server";

import { db } from "../db/index";
import { todo } from "../db/schema";
import { eq, count } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function getTodos() {
  return await db.select().from(todo).orderBy(todo.id);
}

export async function addTodo(formData: FormData) {
  const text = formData.get("text") as string;
  if (!text) return;
  await db.insert(todo).values({ text });
  revalidatePath("/");
}

export async function toggleTodo(id: number) {
  const current = await db.select().from(todo).where(eq(todo.id, id));
  if (current.length === 0) return;
  await db.update(todo).set({ done: !current[0].done }).where(eq(todo.id, id));
  revalidatePath("/");
}

export async function deleteTodo(id: number) {
  await db.delete(todo).where(eq(todo.id, id));
  revalidatePath("/");
}

export async function updateTodo(id: number, formData: FormData) {
  const text = formData.get("text") as string;
  if (!text) return;

  await db.update(todo).set({ text }).where(eq(todo.id, id));
  revalidatePath("/");
  revalidatePath("/done");
  redirect("/");
}

export async function getDoneCount(): Promise<number> {
  const [result] = await db
    .select({ value: count() })
    .from(todo)
    .where(eq(todo.done, true));
  return result?.value ?? 0;
}

export async function getDoneTodos() {
  return await db
    .select()
    .from(todo)
    .where(eq(todo.done, true))
    .orderBy(todo.id);
}
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "../../../db";
import { todo } from "../../../db/schema";
import { eq } from "drizzle-orm";
import { updateTodo } from "../../../app/actions";

async function EditForm({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const todoId = Number(id);
  if (Number.isNaN(todoId)) notFound();

  const [currentTodo] = await db.select().from(todo).where(eq(todo.id, todoId));

  if (!currentTodo) notFound();

  const updateTodoWithId = updateTodo.bind(null, todoId);

  return (
    <form action={updateTodoWithId} className="flex flex-col gap-4">
      <label htmlFor="text" className="text-sm font-medium text-gray-700">
        Текст задачи
      </label>

      <input
        id="text"
        name="text"
        defaultValue={currentTodo.text}
        required
        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <div className="flex items-center gap-3">
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded cursor-pointer"
        >
          Сохранить
        </button>

        <Link href="/" className="text-gray-600 hover:text-gray-900 px-4 py-2">
          Отмена
        </Link>
      </div>

      <p className="mt-6 text-xs text-gray-400">ID задачи: {currentTodo.id}</p>
    </form>
  );
}

export default function EditTodoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="p-8 max-w-xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Редактировать задачу</h1>
        <Link href="/" className="text-blue-500 hover:underline text-sm">
          ← Назад
        </Link>
      </div>

      <Suspense fallback={<p className="text-gray-500">Загрузка...</p>}>
        <EditForm params={params} />
      </Suspense>
    </main>
  );
}

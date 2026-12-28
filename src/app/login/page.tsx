"use client";

import { useActionState } from "react";
import Link from "next/link";
import { login } from "../actions";

const initialState = { error: "" };

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(login, initialState);

  return (
    <main className="p-8 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Вход</h1>

      <form action={formAction} className="flex flex-col gap-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="border p-2 rounded w-full"
            defaultValue="demo@example.com"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium mb-1">
            Пароль
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            className="border p-2 rounded w-full"
            defaultValue="password123"
          />
        </div>

        {state?.error && <p className="text-red-500 text-sm">{state.error}</p>}

        <button
          type="submit"
          disabled={pending}
          className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer disabled:opacity-50"
        >
          {pending ? "Вход..." : "Войти"}
        </button>
      </form>

      <p className="mt-4 text-sm text-gray-500">
        Демо-доступ: demo@example.com / password123
      </p>

      <Link href="/" className="block mt-4 text-blue-500 hover:underline">
        ← На главную
      </Link>
    </main>
  );
}

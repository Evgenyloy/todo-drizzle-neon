"use client";

import { useActionState } from "react";
import { login } from "../actions";

const initialState = { error: "" };

export function LoginForm() {
  const [state, formAction, pending] = useActionState(login, initialState);

  return (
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
  );
}

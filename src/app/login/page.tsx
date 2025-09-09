"use client";
import { signIn } from "next-auth/react";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const errorMap: Record<string, string> = {
  CredentialsSignin: "Невірний email або пароль.",
  OAuthSignin: "Помилка авторизації.",
  CallbackRouteError: "Помилка з'єднання з сервером.",
};

export default function LoginPage() {
  const [email, setEmail] = useState("admin@cosmetology.local");
  const [password, setPassword] = useState("Admin123!");
  const [err, setErr] = useState<string | null>(null);
  const sp = useSearchParams();
  const router = useRouter();

  // показуємо помилку, якщо NextAuth повернув /login?error=...
  useEffect(() => {
    const e = sp.get("error");
    setErr(e ? (errorMap[e] ?? "Помилка входу") : null);
  }, [sp]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);

    const res = await signIn("credentials", {
      email,
      password,
      callbackUrl: "/",   // куди йти після успіху
      redirect: true,          // хай редіректить сам
    });
  }

  return (
    <form onSubmit={submit} className="max-w-sm space-y-3">
      <h1 className="text-2xl font-semibold">Вхід</h1>
      {err && <div className="p-2 border rounded border-red-300 text-red-700 bg-red-50">{err}</div>}
      <input
        className="w-full border p-2 rounded"
        placeholder="Email"
        value={email}
        onChange={e=>setEmail(e.target.value)}
        autoComplete="username"
      />
      <input
        className="w-full border p-2 rounded"
        placeholder="Пароль"
        type="password"
        value={password}
        onChange={e=>setPassword(e.target.value)}
        autoComplete="current-password"
      />
      <button className="px-4 py-2 border rounded w-full">Увійти</button>
    </form>
  );
}

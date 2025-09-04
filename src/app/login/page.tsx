"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
export default function LoginPage() {
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const router = useRouter();
async function submit(e: React.FormEvent) {
e.preventDefault();
const res = await signIn("credentials", { redirect: false, email, password });
if (!res?.error) router.push("/"); else alert("Невірні дані");
}
return (
<form onSubmit={submit} className="max-w-sm space-y-3">
<h1 className="text-2xl font-semibold">Вхід</h1>
<input className="w-full border p-2 rounded" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
<input className="w-full border p-2 rounded" placeholder="Пароль" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
<button className="px-4 py-2 border rounded">Увійти</button>
</form>
);
}
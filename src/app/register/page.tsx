"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
export default function RegisterPage() {
const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const router = useRouter();
async function submit(e: React.FormEvent) {
e.preventDefault();
const res = await fetch("/api/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, email, password }) });
if (res.ok) router.push("/login"); else alert("Помилка реєстрації");
}
return (
<form onSubmit={submit} className="max-w-sm space-y-3">
<h1 className="text-2xl font-semibold">Реєстрація</h1>
<input className="w-full border p-2 rounded" placeholder="Ім'я" value={name} onChange={e=>setName(e.target.value)} />
<input className="w-full border p-2 rounded" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
<input className="w-full border p-2 rounded" placeholder="Пароль" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
<button className="px-4 py-2 border rounded">Зареєструватися</button>
</form>
);
}
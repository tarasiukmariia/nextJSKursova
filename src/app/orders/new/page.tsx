"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";
export default function NewOrderPage() {
const sp = useSearchParams();
const offeringId = sp.get("offeringId");
const [quantity, setQuantity] = useState(1);
const [note, setNote] = useState("");
const router = useRouter();
async function submit(e: React.FormEvent) {
e.preventDefault();
const res = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ offeringId, quantity, note }) });
if (res.ok) router.push("/profile/orders"); else alert("Помилка створення замовлення");
}
return (
<form onSubmit={submit} className="max-w-md space-y-3">
<h1 className="text-2xl font-semibold">Створити замовлення</h1>
<input type="number" min={1} value={quantity} onChange={e=>setQuantity(+e.target.value)} className="w-full border p-2 rounded" />
<textarea value={note} onChange={e=>setNote(e.target.value)} placeholder="Коментар" className="w-full border p-2 rounded" />
<button className="px-4 py-2 border rounded">Замовити</button>
</form>
);
}
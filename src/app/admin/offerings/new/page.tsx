/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

function slugify(s: string) {
  return s.toLowerCase().trim().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}

export default function NewOffering() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState<"SERVICE" | "PRODUCT">("SERVICE");
  const [price, setPrice] = useState<number>(0);
  const [imageUrl, setImageUrl] = useState("");
  const [active, setActive] = useState(true);
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const body = { title, slug: slugify(title), type, price, imageUrl, active, description };
    const res = await fetch("/api/admin/offerings", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (res.ok) router.push("/admin/offerings"); else alert("Помилка збереження");
  }

  return (
    <form onSubmit={submit} className="space-y-3 max-w-2xl">
      <h1 className="text-2xl font-semibold">Нова пропозиція</h1>
      <input className="w-full border p-2 rounded" placeholder="Назва" value={title} onChange={e=>setTitle(e.target.value)} />
      <select className="w-full border p-2 rounded" value={type} onChange={e=>setType(e.target.value as any)}>
        <option value="SERVICE">SERVICE</option>
        <option value="PRODUCT">PRODUCT</option>
      </select>
      <input className="w-full border p-2 rounded" type="number" min={0} step="0.01" placeholder="Ціна" value={price} onChange={e=>setPrice(parseFloat(e.target.value))} />
      <input className="w-full border p-2 rounded" placeholder="URL зображення (опц.)" value={imageUrl} onChange={e=>setImageUrl(e.target.value)} />
      <textarea className="w-full border p-2 rounded min-h-[150px]" placeholder="Опис" value={description} onChange={e=>setDescription(e.target.value)} />
      <label className="flex items-center gap-2"><input type="checkbox" checked={active} onChange={e=>setActive(e.target.checked)} /> Активно</label>
      <button className="px-4 py-2 border rounded">Зберегти</button>
    </form>
  );
}

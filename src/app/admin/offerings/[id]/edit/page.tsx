/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditOffering() {
  const { id } = useParams<{ id: string }>();
  const [form, setForm] = useState<any>(null);
  const router = useRouter();

  useEffect(() => { (async () => { const r = await fetch(`/api/admin/offerings/${id}`); setForm(await r.json()); })(); }, [id]);
  if (!form) return <div>Завантаження…</div>;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch(`/api/admin/offerings/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    if (res.ok) router.push("/admin/offerings"); else alert("Помилка");
  }
  async function del() {
    if (!confirm("Видалити пропозицію?")) return;
    const res = await fetch(`/api/admin/offerings/${id}`, { method: "DELETE" });
    if (res.ok) router.push("/admin/offerings");
  }

  return (
    <form onSubmit={submit} className="space-y-3 max-w-2xl">
      <h1 className="text-2xl font-semibold">Редагувати пропозицію</h1>
      <input className="w-full border p-2 rounded" value={form.title} onChange={e=>setForm({ ...form, title: e.target.value })} />
      <input className="w-full border p-2 rounded" value={form.slug} onChange={e=>setForm({ ...form, slug: e.target.value })} />
      <select className="w-full border p-2 rounded" value={form.type} onChange={e=>setForm({ ...form, type: e.target.value })}>
        <option value="SERVICE">SERVICE</option>
        <option value="PRODUCT">PRODUCT</option>
      </select>
      <input className="w-full border p-2 rounded" type="number" min={0} step="0.01" value={parseFloat(form.price)} onChange={e=>setForm({ ...form, price: e.target.value })} />
      <input className="w-full border p-2 rounded" value={form.imageUrl ?? ""} onChange={e=>setForm({ ...form, imageUrl: e.target.value })} />
      <textarea className="w-full border p-2 rounded min-h-[150px]" value={form.description} onChange={e=>setForm({ ...form, description: e.target.value })} />
      <label className="flex items-center gap-2"><input type="checkbox" checked={form.active} onChange={e=>setForm({ ...form, active: e.target.checked })} /> Активно</label>
      <div className="flex gap-2">
        <button className="px-4 py-2 border rounded">Зберегти</button>
        <button type="button" onClick={del} className="px-4 py-2 border rounded">Видалити</button>
      </div>
    </form>
  );
}

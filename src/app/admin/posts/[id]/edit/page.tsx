/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditPost() {
  const { id } = useParams<{ id: string }>();
  const [form, setForm] = useState<any>(null);
  const router = useRouter();

  useEffect(() => { (async () => { const res = await fetch(`/api/admin/posts/${id}`); setForm(await res.json()); })(); }, [id]);
  if (!form) return <div>Завантаження…</div>;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch(`/api/admin/posts/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    if (res.ok) router.push("/admin/posts"); else alert("Помилка");
  }
  async function del() {
    if (!confirm("Видалити пост?")) return;
    const res = await fetch(`/api/admin/posts/${id}`, { method: "DELETE" });
    if (res.ok) router.push("/admin/posts");
  }

  return (
    <form onSubmit={submit} className="space-y-3 max-w-2xl">
      <h1 className="text-2xl font-semibold">Редагувати пост</h1>
      <input className="w-full border p-2 rounded" value={form.title} onChange={e=>setForm({ ...form, title: e.target.value })} />
      <input className="w-full border p-2 rounded" value={form.slug} onChange={e=>setForm({ ...form, slug: e.target.value })} />
      <input className="w-full border p-2 rounded" value={form.coverUrl ?? ""} onChange={e=>setForm({ ...form, coverUrl: e.target.value })} />
      <textarea className="w-full border p-2 rounded min-h-[200px]" value={form.content} onChange={e=>setForm({ ...form, content: e.target.value })} />
      <label className="flex items-center gap-2"><input type="checkbox" checked={form.published} onChange={e=>setForm({ ...form, published: e.target.checked })} /> Опубліковано</label>
      <div className="flex gap-2">
        <button className="px-4 py-2 border rounded">Зберегти</button>
        <button type="button" onClick={del} className="px-4 py-2 border rounded">Видалити</button>
      </div>
    </form>
  );
}

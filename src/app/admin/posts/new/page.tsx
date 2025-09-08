"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

function slugify(s: string) {
  return s.toLowerCase().trim().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}

export default function NewPost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [coverUrl, setCoverUrl] = useState("");
  const [published, setPublished] = useState(true);
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const body = { title, slug: slugify(title), content, coverUrl, published };
    const res = await fetch("/api/admin/posts", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (res.ok) router.push("/admin/posts"); else alert("Помилка збереження");
  }

  return (
    <form onSubmit={submit} className="space-y-3 max-w-2xl">
      <h1 className="text-2xl font-semibold">Новий пост</h1>
      <input className="w-full border p-2 rounded" placeholder="Заголовок" value={title} onChange={e=>setTitle(e.target.value)} />
      <input className="w-full border p-2 rounded" placeholder="URL обкладинки (опц.)" value={coverUrl} onChange={e=>setCoverUrl(e.target.value)} />
      <textarea className="w-full border p-2 rounded min-h-[200px]" placeholder="HTML/текст" value={content} onChange={e=>setContent(e.target.value)} />
      <label className="flex items-center gap-2"><input type="checkbox" checked={published} onChange={e=>setPublished(e.target.checked)} /> Опубліковано</label>
      <button className="px-4 py-2 border rounded">Зберегти</button>
    </form>
  );
}

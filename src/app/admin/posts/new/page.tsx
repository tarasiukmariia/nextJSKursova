"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AdminNewPost() {
  const [title, setTitle] = useState("");
  const [coverUrl, setCoverUrl] = useState("");
  const [content, setContent] = useState("");
  const [published, setPublished] = useState(true);
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, coverUrl, content, published }),
    });

    if (res.ok) {
      const { slug } = await res.json();
      alert("Збережено");
      router.push(`/posts/${slug}`);
    } else {
      const err = await res.json().catch(() => ({}));
      console.error("Create post error:", err);
      alert("Помилка збереження");
    }
  }

  return (
    <form onSubmit={submit} className="max-w-2xl space-y-3">
      <h1 className="text-2xl font-semibold">Новий пост</h1>
      <input
        className="w-full border p-2 rounded"
        placeholder="Заголовок"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        className="w-full border p-2 rounded"
        placeholder="URL обкладинки (опц.)"
        value={coverUrl}
        onChange={(e) => setCoverUrl(e.target.value)}
      />
      <textarea
        className="w-full border p-2 rounded h-48"
        placeholder="Контент (мінімум 10 символів)"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={published}
          onChange={(e) => setPublished(e.target.checked)}
        />
        Опубліковано
      </label>
      <button className="px-4 py-2 border rounded">Зберегти</button>
    </form>
  );
}

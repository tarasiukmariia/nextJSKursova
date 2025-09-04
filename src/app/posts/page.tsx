import { prisma } from "@/lib/prisma";
import Link from "next/link";
export default async function PostsList() {
const posts = await prisma.post.findMany({ where: { published: true }, orderBy: { createdAt: "desc" } });
return (
<div className="space-y-3">
<h1 className="text-2xl font-semibold">Пости</h1>
{posts.map(p => (
<div key={p.id} className="p-4 border rounded">
<Link href={`/posts/${p.slug}`} className="font-medium text-lg">{p.title}</Link>
</div>
))}
</div>
);
}
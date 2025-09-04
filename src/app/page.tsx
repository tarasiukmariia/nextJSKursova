import { prisma } from "@/lib/prisma";
import Link from "next/link";


export default async function Home() {
const posts = await prisma.post.findMany({ where: { published: true }, orderBy: { createdAt: "desc" }, take: 3 });
const offerings = await prisma.offering.findMany({ where: { active: true }, orderBy: { createdAt: "desc" }, take: 3 });
return (
<div className="grid md:grid-cols-2 gap-6">
<section>
<h2 className="text-xl font-semibold mb-2">Останні пости</h2>
<ul className="space-y-2">
{posts.map(p => (
<li key={p.id} className="p-3 border rounded">
<Link href={`/posts/${p.slug}`} className="font-medium">{p.title}</Link>
</li>
))}
</ul>
</section>
<section>
<h2 className="text-xl font-semibold mb-2">Нові послуги/товари</h2>
<ul className="space-y-2">
{offerings.map(o => (
<li key={o.id} className="p-3 border rounded">
<div className="font-medium">{o.title}</div>
<div className="text-sm opacity-70">{o.price.toString()}₴</div>
</li>
))}
</ul>
</section>
</div>
);
}
/* eslint-disable @next/next/no-img-element */
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
export default async function PostPage({ params }: { params: { slug: string } }) {
const post = await prisma.post.findUnique({ where: { slug: params.slug } });
if (!post || !post.published) return notFound();
return (
<article className="prose max-w-none">
<h1>{post.title}</h1>
{post.coverUrl && <img src={post.coverUrl} alt="cover" className="rounded" />}
<div dangerouslySetInnerHTML={{ __html: post.content }} />
</article>
);
}
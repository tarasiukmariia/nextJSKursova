/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";
import { uniqueSlug } from "@/lib/slug";

const postCreateSchema = z.object({
  title: z.string().min(3),
  slug: z.string().min(3).regex(/^[a-z0-9-]+$/).optional(),
  content: z.string().min(10),
  coverUrl: z.string().url().optional().or(z.literal("")),
  published: z.boolean().optional().default(true),
});

export async function GET() {
  const posts = await prisma.post.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(posts);
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user || (session.user as any).role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const parsed = postCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "ValidationError", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const data = parsed.data;

  const exists = async (s: string) =>
    Boolean(await prisma.post.findUnique({ where: { slug: s } }));

  let slug = data.slug;
  if (!slug || !/^[a-z0-9-]{3,}$/.test(slug)) {
    slug = await uniqueSlug(data.title, exists);
  } else if (await exists(slug)) {
    slug = await uniqueSlug(slug, exists);
  }

  const post = await prisma.post.create({
    data: {
      title: data.title,
      slug,
      content: data.content,
      coverUrl: data.coverUrl || null,
      published: data.published ?? true,
      authorId: (session.user as any).id,
    },
    select: { id: true, slug: true },
  });

  return NextResponse.json(post, { status: 201 });
}

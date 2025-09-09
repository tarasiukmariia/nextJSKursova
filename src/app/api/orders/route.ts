import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Потрібно увійти" }, { status: 401 });
  }

  const body = await req.json().catch(() => ({}));
  const offeringId: string | undefined = body.offeringId;
  let quantity = Number.parseInt(String(body.quantity ?? 1), 10);
  const note: string | null = body.note ? String(body.note) : null;

  if (!offeringId) {
    return NextResponse.json({ error: "offeringId required" }, { status: 400 });
  }
  if (!Number.isFinite(quantity) || quantity < 1) quantity = 1;

  const [offering, user] = await Promise.all([
    prisma.offering.findUnique({ where: { id: offeringId }, select: { id: true, active: true } }),
    prisma.user.findUnique({ where: { email: session.user.email }, select: { id: true } }),
  ]);

  if (!offering || !offering.active) {
    return NextResponse.json({ error: "Invalid offering" }, { status: 400 });
  }
  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 400 });
  }

  const order = await prisma.order.create({
    data: {
      offering: { connect: { id: offering.id } },
      user: { connect: { id: user.id } },
      quantity,
      note,
    },
  });

  return NextResponse.json({ id: order.id }, { status: 200 });
}

/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { offeringId, quantity, note } = await req.json();
  if (!offeringId) {
    return NextResponse.json({ error: "offeringId required" }, { status: 400 });
  }

  const offering = await prisma.offering.findUnique({ where: { id: offeringId } });
  if (!offering || !offering.active) {
    return NextResponse.json({ error: "Invalid offering" }, { status: 400 });
  }

  const order = await prisma.order.create({
    data: {
      offeringId,
      userId: (session.user as any).id,
      quantity: quantity ?? 1,
      note: note || null,
    },
  });
  return NextResponse.json({ id: order.id });
}

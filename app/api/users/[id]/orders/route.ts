import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const orders = await prisma.order.findMany({
      where: {
        OR: [{ customerId: params.id }, { providerId: params.id }],
      },
      include: {
        request: {
          include: {
            createdBy: { select: { id: true, name: true, rating: true } },
          },
        },
        provider: { select: { id: true, name: true, rating: true, image: true } },
        customer: { select: { id: true, name: true, rating: true, image: true } },
        review: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ orders });
  } catch (error) {
    console.error("GET /api/users/[id]/orders error:", error);
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const order = await prisma.order.findUnique({
      where: { id: params.id },
      include: {
        request: {
          include: {
            createdBy: { select: { id: true, name: true, rating: true, image: true } },
          },
        },
        provider: { select: { id: true, name: true, rating: true, image: true, isOnline: true } },
        customer: { select: { id: true, name: true, rating: true, image: true } },
        messages: {
          include: {
            sender: { select: { id: true, name: true, image: true } },
          },
          orderBy: { createdAt: "asc" },
        },
        review: true,
      },
    });

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    return NextResponse.json({ order });
  } catch (error) {
    console.error("GET /api/orders/[id] error:", error);
    return NextResponse.json({ error: "Failed to fetch order" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await req.json();
    const { status } = body;

    const updateData: Record<string, unknown> = { status };
    if (status === "IN_PROGRESS") updateData.startedAt = new Date();
    if (status === "COMPLETED") updateData.completedAt = new Date();

    const order = await prisma.order.update({
      where: { id: params.id },
      data: updateData,
      include: {
        request: true,
        provider: { select: { id: true, name: true, rating: true, image: true } },
        customer: { select: { id: true, name: true, rating: true, image: true } },
      },
    });

    // Also update request status
    if (status === "COMPLETED") {
      await prisma.request.update({
        where: { id: order.requestId },
        data: { status: "COMPLETED" },
      });
    }

    return NextResponse.json({ order });
  } catch (error) {
    console.error("PATCH /api/orders/[id] error:", error);
    return NextResponse.json({ error: "Failed to update order" }, { status: 500 });
  }
}

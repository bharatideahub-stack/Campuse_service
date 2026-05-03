import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const request = await prisma.request.findUnique({
      where: { id: params.id },
      include: {
        createdBy: { select: { id: true, name: true, rating: true, image: true } },
        bids: {
          include: {
            provider: { select: { id: true, name: true, rating: true, image: true } },
          },
          orderBy: { price: "asc" },
        },
        order: {
          include: {
            provider: { select: { id: true, name: true, rating: true, image: true } },
          },
        },
      },
    });

    if (!request) {
      return NextResponse.json({ error: "Request not found" }, { status: 404 });
    }

    return NextResponse.json({ request });
  } catch (error) {
    console.error("GET /api/requests/[id] error:", error);
    return NextResponse.json({ error: "Failed to fetch request" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await req.json();
    const { status } = body;

    const request = await prisma.request.update({
      where: { id: params.id },
      data: { status },
    });

    return NextResponse.json({ request });
  } catch (error) {
    console.error("PATCH /api/requests/[id] error:", error);
    return NextResponse.json({ error: "Failed to update request" }, { status: 500 });
  }
}

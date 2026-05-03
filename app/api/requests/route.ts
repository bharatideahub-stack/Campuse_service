import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const status = searchParams.get("status");

    const requests = await prisma.request.findMany({
      where: {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ...(category && { category: category as any }),
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ...(status && { status: status as any }),
      },
      include: {
        createdBy: { select: { id: true, name: true, rating: true, image: true } },
        bids: {
          include: {
            provider: { select: { id: true, name: true, rating: true, image: true } },
          },
          orderBy: { price: "asc" },
        },
        _count: { select: { bids: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 50,
    });

    return NextResponse.json({ requests });
  } catch (error) {
    console.error("GET /api/requests error:", error);
    return NextResponse.json({ error: "Failed to fetch requests" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { title, description, category, budget, location, isBidding, userId } = body;

    if (!title || !description || !category || !budget || !userId) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const request = await prisma.request.create({
      data: {
        title,
        description,
        category,
        budget: Number(budget),
        location,
        isBidding: Boolean(isBidding),
        createdById: userId,
      },
      include: {
        createdBy: { select: { id: true, name: true, rating: true } },
      },
    });

    return NextResponse.json({ request }, { status: 201 });
  } catch (error) {
    console.error("POST /api/requests error:", error);
    return NextResponse.json({ error: "Failed to create request" }, { status: 500 });
  }
}

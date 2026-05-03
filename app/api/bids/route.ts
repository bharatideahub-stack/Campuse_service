import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { requestId, providerId, price, eta, message } = body;

    if (!requestId || !providerId || !price || !eta) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Check for existing bid from same provider
    const existing = await prisma.bid.findFirst({
      where: { requestId, providerId },
    });

    if (existing) {
      // Update existing bid
      const bid = await prisma.bid.update({
        where: { id: existing.id },
        data: { price: Number(price), eta, message },
        include: { provider: { select: { id: true, name: true, rating: true } } },
      });
      return NextResponse.json({ bid });
    }

    const bid = await prisma.bid.create({
      data: {
        requestId,
        providerId,
        price: Number(price),
        eta,
        message,
      },
      include: {
        provider: { select: { id: true, name: true, rating: true, image: true } },
      },
    });

    // Update request status to BIDDING if OPEN
    await prisma.request.updateMany({
      where: { id: requestId, status: "OPEN" },
      data: { status: "BIDDING" },
    });

    return NextResponse.json({ bid }, { status: 201 });
  } catch (error) {
    console.error("POST /api/bids error:", error);
    return NextResponse.json({ error: "Failed to place bid" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { bidId, requestId, customerId } = body;

    // Accept bid: create order, reject other bids
    const bid = await prisma.bid.update({
      where: { id: bidId },
      data: { isAccepted: true },
      include: { provider: true },
    });

    // Create order
    const order = await prisma.order.create({
      data: {
        requestId,
        providerId: bid.providerId,
        customerId,
        status: "ACCEPTED",
      },
    });

    // Update request status
    await prisma.request.update({
      where: { id: requestId },
      data: { status: "ACCEPTED" },
    });

    return NextResponse.json({ order, bid });
  } catch (error) {
    console.error("PATCH /api/bids error:", error);
    return NextResponse.json({ error: "Failed to accept bid" }, { status: 500 });
  }
}

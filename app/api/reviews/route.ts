import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const { orderId, reviewerId, revieweeId, rating, comment } = await req.json();

    if (!orderId || !reviewerId || !revieweeId || !rating) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    if (rating < 1 || rating > 5) {
      return NextResponse.json({ error: "Rating must be between 1 and 5" }, { status: 400 });
    }

    const existing = await prisma.review.findUnique({ where: { orderId } });
    if (existing) {
      return NextResponse.json({ error: "Review already submitted" }, { status: 409 });
    }

    const review = await prisma.review.create({
      data: { orderId, reviewerId, revieweeId, rating: Number(rating), comment },
    });

    // Update reviewee's average rating
    const allReviews = await prisma.review.findMany({
      where: { revieweeId },
      select: { rating: true },
    });
    const avgRating = allReviews.reduce((sum: number, r: { rating: number }) => sum + r.rating, 0) / allReviews.length;

    await prisma.user.update({
      where: { id: revieweeId },
      data: { rating: Math.round(avgRating * 10) / 10, totalRatings: allReviews.length },
    });

    return NextResponse.json({ review }, { status: 201 });
  } catch (error) {
    console.error("POST /api/reviews error:", error);
    return NextResponse.json({ error: "Failed to submit review" }, { status: 500 });
  }
}

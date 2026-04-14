import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { ZodError } from "zod";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { quoteSchema } from "@/lib/validations/quote";

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const quotes = await prisma.quote.findMany({
      orderBy: {
        createdAt: "desc"
      }
    });

    return NextResponse.json(quotes);
  } catch (error) {
    console.error("Failed to fetch quotes", error);
    return NextResponse.json(
      { error: "Unable to fetch quote requests right now." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validated = quoteSchema.parse(body);

    const quote = await prisma.quote.create({
      data: validated
    });

    return NextResponse.json(
      {
        success: true,
        message: "Quote request submitted successfully.",
        data: quote
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to create quote", error);

    if (error instanceof ZodError) {
      return NextResponse.json(
        { error: "Invalid quote request data.", details: error.flatten() },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "Unable to submit your quote request right now." },
      { status: 500 }
    );
  }
}

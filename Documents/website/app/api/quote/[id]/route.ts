import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { quoteStatusSchema } from "@/lib/validations/quote";

async function ensureAdmin() {
  const session = await getServerSession(authOptions);
  return Boolean(session?.user);
}

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  if (!(await ensureAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const validated = quoteStatusSchema.parse(body);

    const quote = await prisma.quote.update({
      where: { id: params.id },
      data: { status: validated.status }
    });

    return NextResponse.json(quote);
  } catch (error) {
    console.error("Failed to update quote", error);
    return NextResponse.json({ error: "Unable to update quote." }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: { id: string } }
) {
  if (!(await ensureAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await prisma.quote.delete({
      where: { id: params.id }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to delete quote", error);
    return NextResponse.json({ error: "Unable to delete quote." }, { status: 500 });
  }
}

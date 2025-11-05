import prismadb from "@/lib/prismadb";
import { CompanionParams } from "@/types";
import { currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const user = await currentUser();
    const {
      name,
      src,
      categoryId,
      description,
      instructions,
      seed,
    }: CompanionParams = await request.json();

    if (!user || !user.id || !user.firstName) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    if (
      !name ||
      !src ||
      !categoryId ||
      !description ||
      !instructions ||
      !seed
    ) {
      return new NextResponse("Missing required field", { status: 400 });
    }

    const companion = await prismadb.companion.create({
      data: {
        name,
        src,
        categoryId,
        description,
        instructions,
        seed,
        userId: user.id,
        userName: user.firstName,
      },
    });

    return NextResponse.json(companion);
  } catch (error) {
    console.log("[COMPANION_POST]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

import prismadb from "@/lib/prismadb";
import { CompanionParams } from "@/types";
import { currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

type Params = Promise<{
  companionId: string;
}>;

export async function PATCH(
  request: NextRequest,
  { params }: { params: Params }
) {
  try {
    const user = await currentUser();
    const { companionId } = await params;
    const {
      name,
      src,
      categoryId,
      description,
      instructions,
      seed,
    }: CompanionParams = await request.json();

    if (!companionId) {
      return new NextResponse("Companion ID is required", { status: 400 });
    }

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

    const companion = await prismadb.companion.update({
      where: {
        id: companionId,
        userId: user.id,
      },
      data: {
        name,
        src,
        categoryId,
        description,
        instructions,
        seed,
      },
    });

    return NextResponse.json(companion);
  } catch (error) {
    console.log("[COMPANION_PATCH]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Params }
) {
  try {
    const user = await currentUser();
    const { companionId } = await params;

    if (!companionId) {
      return new NextResponse("Companion ID is required", { status: 400 });
    }

    if (!user || !user.id || !user.firstName) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const companion = await prismadb.companion.delete({
      where: {
        id: companionId,
        userId: user.id,
      },
    });

    return NextResponse.json(companion);
  } catch (error) {
    console.log("[COMPANION_DELETE]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

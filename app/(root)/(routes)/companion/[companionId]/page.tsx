import { RedirectToSignIn } from "@clerk/nextjs";
import React from "react";
import { auth } from "@clerk/nextjs/server";

import prismadb from "@/lib/prismadb";
import CompanionForm from "./components/companion-form";

type CompanionIdPageProps = {
  params: Promise<{
    companionId: string;
  }>;
};

const CompanionIdPage = async ({ params }: CompanionIdPageProps) => {
  const { companionId } = await params;
  const { userId } = await auth();

  if (!userId) {
    return RedirectToSignIn({ redirectUrl: "/" });
  }

  const companion = await prismadb.companion.findUnique({
    where: {
      id: companionId,
      userId,
    },
  });

  const categories = await prismadb.category.findMany();

  return <CompanionForm initialData={companion} categories={categories} />;
};

export default CompanionIdPage;

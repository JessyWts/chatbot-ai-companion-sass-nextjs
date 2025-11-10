import React from "react";
import { redirect } from "next/navigation";
import { RedirectToSignIn } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";

import prismadb from "@/lib/prismadb";
import ChatClient from "./components/chat-client";

type ChatIdPageProps = {
  params: Promise<{ chatId: string }>;
};

const ChatIdPage = async ({ params }: ChatIdPageProps) => {
  const { userId } = await auth();
  const { chatId } = await params;

  if (!userId) {
    return RedirectToSignIn({ redirectUrl: "/" });
  }

  const companion = await prismadb.companion.findUnique({
    where: { id: chatId },
    include: {
      messages: { orderBy: { createdAt: "asc" }, where: { userId } },
      _count: { select: { messages: true } },
    },
  });

  if (!companion) {
    return redirect("/");
  }

  return <ChatClient companion={companion} />;
};

export default ChatIdPage;

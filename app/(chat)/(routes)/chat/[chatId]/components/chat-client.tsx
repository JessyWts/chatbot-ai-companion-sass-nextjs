"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useCompletion } from "@ai-sdk/react";

import ChatHeader from "@/components/chat-header";
import { Companion, Message } from "@/lib/generated/prisma";
import ChatMessagesBloc from "@/components/chat-messages-bloc";
import { ChatMessageProps } from "@/components/chat-message";
import ChatForm from "@/components/chat-form";

type ChatClientProps = {
  companion: Companion & {
    messages: Message[];
    _count: {
      messages: number;
    };
  };
};

const ChatClient = ({ companion }: ChatClientProps) => {
  const router = useRouter();
  const [messages, setMessages] = useState<ChatMessageProps[]>(
    companion.messages
  );

  const { input, isLoading, handleInputChange, handleSubmit, setInput } =
    useCompletion({
      api: `/api/chat/${companion.id}`,
      onFinish: (prompt, completion) => {
        const systemMessage: ChatMessageProps = {
          role: "system",
          content: completion,
        };

        setMessages((current) => [...current, systemMessage]);
        setInput("");

        router.refresh();
      },
    });

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const userMessage: ChatMessageProps = {
      role: "user",
      content: input,
    };

    setMessages((current) => [...current, userMessage]);
    handleSubmit(e);
  };

  return (
    <div className="flex flex-col h-full p-4 space-y-2">
      <ChatHeader companion={companion} />
      <ChatMessagesBloc
        messages={messages}
        isLoading={isLoading}
        companion={companion}
      />
      <ChatForm
        handleInputChange={handleInputChange}
        isLoading={isLoading}
        input={input}
        onSubmit={onSubmit}
      />
    </div>
  );
};

export default ChatClient;

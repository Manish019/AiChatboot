import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";

interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
}

export const ChatMessage = ({ role, content }: ChatMessageProps) => {
  return (
    <div
      className={cn(
        "flex w-full animate-in fade-in slide-in-from-bottom-4 duration-500",
        role === "user" ? "justify-end" : "justify-start"
      )}
    >
      <div
        className={cn(
          "max-w-[80%] rounded-2xl px-6 py-4 text-[15px] leading-relaxed prose *:text-inherit prose-a:no-underline prose-code:text-inherit prose-pre:text-inherit prose-blockquote:text-inherit",
          role === "user"
            ? "bg-[hsl(var(--chat-user))] text-[hsl(var(--chat-user-foreground))]"
            : "bg-[hsl(var(--chat-assistant))] text-[hsl(var(--chat-assistant-foreground))]"
        )}
      >
        <ReactMarkdown>{content}</ReactMarkdown>
      </div>
    </div>
  );
};

import { useState } from "react";
import { Send, Sparkles } from "lucide-react";
import { Button } from "./ui/button";

interface WelcomeInputProps {
  onSend: (message: string) => void;
}

export const WelcomeInput = ({ onSend }: WelcomeInputProps) => {
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      onSend(message);
      setMessage("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 pb-32">
      <div className="w-full max-w-3xl space-y-12">
        {/* Logo/Brand */}
        <div className="flex items-center justify-center gap-3">
          {/* <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary">
            <Sparkles className="h-7 w-7 text-primary-foreground" />
          </div> */}
          <h1 className="text-5xl font-semibold tracking-tight text-foreground">
            Hello Manish Aryan
          </h1>
        </div>

        {/* Large Input */}
        <form onSubmit={handleSubmit} className="w-full">
          <div className="relative">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="What do you want to know?"
              className="w-full rounded-full border-2 border-border bg-card px-8 py-5 pr-16 text-[17px] text-foreground placeholder:text-muted-foreground transition-all focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/20"
            />
            <Button
              type="submit"
              size="icon"
              disabled={!message.trim()}
              className="absolute right-2 top-1/2 h-11 w-11 -translate-y-1/2 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50"
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>
        </form>

        {/* Welcome Message */}
        <div className="text-center">
          <p className="text-lg text-muted-foreground">
            How can I help you today? I'm a smart genius assistant.
          </p>
        </div>
      </div>
    </div>
  );
};

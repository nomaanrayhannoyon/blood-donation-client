"use client";

import { Bot, Loader2, Send } from "lucide-react";
import { useState } from "react";

import { useAuth } from "@/contexts/auth-context";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ApiRequestError } from "@/lib/api";
import { chatService } from "@/services/chat.service";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export function ChatWidget() {
  const { isAuthenticated } = useAuth();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function send() {
    const text = input.trim();
    if (!text || busy) return;
    setMessages((current) => [...current, { role: "user", content: text }]);
    setInput("");
    setBusy(true);
    setError(null);
    try {
      const result = await chatService.ask(text);
      setMessages((current) => [...current, { role: "assistant", content: result.message }]);
    } catch (cause) {
      setError(cause instanceof ApiRequestError ? cause.message : "Could not reach the assistant");
    } finally {
      setBusy(false);
    }
  }

  if (!isAuthenticated) return null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="fixed bottom-5 right-5 z-40 size-12 rounded-full p-0 shadow-lg" aria-label="Open donation assistant">
          <Bot className="size-5" aria-hidden="true" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[80vh] sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Blood donation assistant</DialogTitle>
          <DialogDescription>
            Questions about eligibility, preparation, donation or aftercare?
          </DialogDescription>
        </DialogHeader>
        <div className="flex-1 space-y-3 overflow-y-auto rounded-md border bg-muted/30 p-3 text-sm">
          {messages.length === 0 ? (
            <p className="text-muted-foreground">Ask a question to get started.</p>
          ) : (
            messages.map((message, index) => (
              <div key={index} className={message.role === "user" ? "text-right" : "text-left"}>
                <span className={`inline-block max-w-[85%] rounded-lg px-3 py-2 ${message.role === "user" ? "bg-primary text-primary-foreground" : "bg-card"}`}>
                  {message.content}
                </span>
              </div>
            ))
          )}
          {busy ? <p className="flex items-center gap-2 text-muted-foreground"><Loader2 className="size-4 animate-spin" />Thinking...</p> : null}
          {error ? <p role="alert" className="text-destructive">{error}</p> : null}
        </div>
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") void send();
            }}
            placeholder="Ask about donating blood..."
          />
          <Button onClick={send} disabled={busy || !input.trim()} aria-label="Send message">
            <Send className="size-4" aria-hidden="true" />
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          General information only — not medical advice. Consult a qualified professional for personal guidance.
        </p>
      </DialogContent>
    </Dialog>
  );
}

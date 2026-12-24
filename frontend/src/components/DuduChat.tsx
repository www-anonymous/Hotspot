"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";

type ChatReply = {
  text: string;
  link?: {
    href: string;
    label: string;
  };
};

type ChatMessage = ChatReply & {
  id: number;
  role: "assistant" | "visitor";
};

const suggestedQuestions = [
  "What is Hotspot?",
  "How does verification work?",
  "What does it cost?",
];

function getReply(question: string): ChatReply {
  const normalized = question.toLowerCase();

  if (/\b(contact|talk|reach|email|team)\b/.test(normalized)) {
    return {
      text: "You can send the Hotspot team a note about early access, partnerships, or your use case.",
      link: { href: "/contact", label: "Contact the team" },
    };
  }

  if (/\b(price|pricing|cost|fee|fees|plan|subscription)\b/.test(normalized)) {
    return {
      text: "Launch pricing has not been announced yet. Candidate and employer plans are planned, and there are no paid features available on this preview.",
      link: { href: "/pricing", label: "See pricing updates" },
    };
  }

  if (/\b(verify|verification|evidence|document|proof|relieving|experience letter|lwd)\b/.test(normalized)) {
    return {
      text: "Candidates can share an LWD email, relieving letter, or experience letter for review. Hotspot records a review status; this is not a guarantee of employment-history authenticity or employer endorsement.",
      link: { href: "/how-it-works", label: "See how it works" },
    };
  }

  if (/\b(employer|recruiter|company|hiring)\b/.test(normalized)) {
    return {
      text: "Employers can discover people serving notice or already relieved, review their availability and evidence status, and reach out within candidate consent and account permissions. Hotspot is in early access.",
      link: { href: "/employers", label: "Explore employer access" },
    };
  }

  if (/\b(candidate|job seeker|looking for work|notice period)\b/.test(normalized)) {
    return {
      text: "Candidates can share whether they are serving notice or already relieved, submit relevant employment evidence, and control how employers discover them. Contact the team for current early-access availability.",
      link: { href: "/candidates", label: "Explore candidate access" },
    };
  }

  return {
    text: "Hotspot helps candidates signal their availability and lets employers discover talent with clear context and consent. I can also help with candidates, employers, verification, or pricing.",
    link: { href: "/contact", label: "Ask the Hotspot team" },
  };
}

export default function DuduChat() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 0,
      role: "assistant",
      text: "Hi, I’m Dudu! Ask me about Hotspot, candidate and employer access, verification, or pricing.",
    },
  ]);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    messagesEndRef.current?.scrollIntoView({ block: "end" });
  }, [messages, open]);

  function closeChat() {
    setOpen(false);
    launcherRef.current?.focus();
  }

  useEffect(() => {
    if (!open) return;

    inputRef.current?.focus();
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  function sendQuestion(question: string) {
    const text = question.trim();
    if (!text) return;

    setMessages((current) => [
      ...current,
      { id: current.length, role: "visitor", text },
      { id: current.length + 1, role: "assistant", ...getReply(text) },
    ]);
    setDraft("");
    inputRef.current?.focus();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sendQuestion(draft);
  }

  return (
    <div className="dudu-widget">
      {open && (
        <section
          id="dudu-chat-panel"
          className="dudu-panel lightning-edge"
          role="dialog"
          aria-labelledby="dudu-title"
        >
          <header className="dudu-header">
            <div className="dudu-avatar" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="m13.2 2.8-8 11h6.1l-.6 7.4 8.1-11h-6.2l.6-7.4Z" fill="currentColor" />
              </svg>
            </div>
            <div className="dudu-heading">
              <h2 id="dudu-title">Dudu</h2>
              <p><span className="dudu-status-dot" /> Hotspot quick answers</p>
            </div>
            <button
              type="button"
              className="dudu-close"
              onClick={closeChat}
              aria-label="Close Dudu chat"
            >
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </header>

          <div className="dudu-messages" role="log" aria-label="Conversation with Dudu">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`dudu-message dudu-message--${message.role}`}
              >
                <p>{message.text}</p>
                {message.link && (
                  <Link href={message.link.href} className="dudu-message-link">
                    {message.link.label}
                    <span aria-hidden="true"> ↗</span>
                  </Link>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} className="dudu-message-end" />
          </div>

          {messages.length === 1 && (
            <div className="dudu-suggestions" aria-label="Suggested questions">
              {suggestedQuestions.map((question) => (
                <button
                  key={question}
                  type="button"
                  onClick={() => sendQuestion(question)}
                >
                  {question}
                </button>
              ))}
            </div>
          )}

          <form className="dudu-form" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="dudu-question">
              Ask Dudu a question
            </label>
            <input
              ref={inputRef}
              id="dudu-question"
              className="dudu-input"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Ask Dudu a question..."
              maxLength={300}
              autoComplete="off"
            />
            <button
              type="submit"
              className="dudu-send"
              disabled={!draft.trim()}
              aria-label="Send question"
            >
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M3 10h13m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </form>
          <p className="dudu-disclaimer">Quick answers from Hotspot. Need more help? <Link href="/contact">Contact us</Link>.</p>
        </section>
      )}

      <button
        ref={launcherRef}
        type="button"
        className="dudu-launcher lightning-edge"
        onClick={() => setOpen((value) => !value)}
        aria-controls="dudu-chat-panel"
        aria-expanded={open}
        aria-label={open ? "Minimize Dudu chat" : "Chat with Dudu"}
      >
        <span className="dudu-launcher-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="m13.2 2.8-8 11h6.1l-.6 7.4 8.1-11h-6.2l.6-7.4Z" fill="currentColor" />
          </svg>
        </span>
        <span>Ask Dudu</span>
      </button>
    </div>
  );
}

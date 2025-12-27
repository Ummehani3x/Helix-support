"use client";

import { useState } from "react";
import { Send } from "lucide-react";

interface Message {
  id: number;
  sender: "customer" | "agent";
  text: string;
}

const suggestedMessages = [
  "I want a refund",
  "My order is delayed",
  "Where is my order?",
  "I was charged twice",
  "asdfghjkl???"
];

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: "agent",
      text: "Hi 👋 I’m here to help. Please choose a message below or type your own."
    }
  ]);

  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  function detectIntent(message: string) {
    const t = message.toLowerCase();

    if (!/[a-zA-Z]/.test(t)) {
      return "I’m having trouble understanding that. Could you rephrase it for me?";
    }
    if (t.includes("refund")) {
      return "I understand you want a refund. Let me check your order details first.";
    }
    if (t.includes("delay")) {
      return "I’m sorry about the delay. Let me look into your order’s progress.";
    }
    if (t.includes("where")) {
      return "I can help track your order. Could you please share your order ID?";
    }
    if (t.includes("charged")) {
      return "That doesn’t sound right. I’ll help you review the charges.";
    }

    return "Thanks for reaching out. I’m here to assist you.";
  }

  function sendMessage(text: string) {
    const customerMsg: Message = {
      id: Date.now(),
      sender: "customer",
      text
    };

    setMessages(prev => [...prev, customerMsg]);
    setTyping(true);

    setTimeout(() => {
      const aiMsg: Message = {
        id: Date.now() + 1,
        sender: "agent",
        text: detectIntent(text)
      };

      setMessages(prev => [...prev, aiMsg]);
      setTyping(false);
    }, 1200);
  }

  return (
    <div className="flex flex-col h-full bg-white rounded-xl shadow-md border">

      {/* CHAT AREA */}
      <div className="flex-1 p-6 space-y-4 overflow-y-auto">
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`max-w-[75%] px-4 py-3 rounded-xl text-sm font-medium
              ${
                msg.sender === "customer"
                  ? "ml-auto bg-violet-600 text-white"
                  : "mr-auto bg-gray-200 text-gray-900"
              }`}
          >
            {msg.text}
          </div>
        ))}

        {typing && (
          <div className="text-gray-700 text-sm italic">
            Agent is typing…
          </div>
        )}
      </div>

      {/* SUGGESTED CUSTOMER MESSAGES */}
      <div className="px-4 py-3 border-t bg-gray-50">
        <p className="text-xs font-semibold text-gray-700 mb-2">
          Quick customer messages
        </p>
        <div className="flex flex-wrap gap-2">
          {suggestedMessages.map((msg, i) => (
            <button
              key={i}
              onClick={() => sendMessage(msg)}
              className="px-3 py-1.5 text-xs rounded-full
                         bg-white border border-gray-300
                         text-gray-800 hover:bg-violet-100 hover:border-violet-400"
            >
              {msg}
            </button>
          ))}
        </div>
      </div>

      {/* INPUT */}
      <div className="flex gap-3 p-4 border-t bg-white">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && sendMessage(input)}
          placeholder="Type your message…"
          className="flex-1 px-4 py-2 border rounded-lg
                     text-gray-900 placeholder-gray-500
                     focus:outline-none focus:ring-2 focus:ring-violet-500"
        />
        <button
          onClick={() => sendMessage(input)}
          className="bg-violet-600 hover:bg-violet-700 text-white px-4 rounded-lg"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}

"use client";

import React from "react";

export type AISuggestion = {
  intent: "refund" | "delay" | "gibberish" | "general";
  confidence: "high" | "medium" | "low";
  suggestion: string;
};

interface AISuggestionCardProps {
  aiSuggestion: AISuggestion | null;
  onSend: (text: string) => void;
  onEdit: (text: string) => void;
  onEscalate: () => void;
}

export default function AISuggestionCard({
  aiSuggestion,
  onSend,
  onEdit,
  onEscalate,
}: AISuggestionCardProps) {
  if (!aiSuggestion) return null;

  const confidenceColor =
    aiSuggestion.confidence === "high"
      ? "bg-green-100 text-green-700"
      : aiSuggestion.confidence === "medium"
      ? "bg-yellow-100 text-yellow-700"
      : "bg-red-100 text-red-700";

  return (
    <div className="mb-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-sm font-semibold text-gray-800">
          🤖 AI Suggested Reply
        </h4>
        <span
          className={`text-xs px-2 py-1 rounded-full font-medium ${confidenceColor}`}
        >
          {aiSuggestion.confidence.toUpperCase()}
        </span>
      </div>

      <p className="text-sm text-gray-700 mb-3">
        {aiSuggestion.suggestion}
      </p>

      <div className="flex gap-2">
        <button
          onClick={() => onSend(aiSuggestion.suggestion)}
          className="px-3 py-1.5 text-xs rounded-md bg-indigo-600 text-white hover:bg-indigo-700"
        >
          Send
        </button>
        <button
          onClick={() => onEdit(aiSuggestion.suggestion)}
          className="px-3 py-1.5 text-xs rounded-md bg-gray-100 hover:bg-gray-200"
        >
          Edit
        </button>
        {aiSuggestion.confidence === "low" && (
          <button
            onClick={onEscalate}
            className="px-3 py-1.5 text-xs rounded-md bg-rose-100 text-rose-700 hover:bg-rose-200"
          >
            Escalate
          </button>
        )}
      </div>
    </div>
  );
}

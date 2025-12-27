export type Message = {
    id: string;
    sender: 'customer' | 'agent' | 'system';
    text: string;
    timestamp: Date;
};

export type AIResponse = {
    reply: string;
    confidence: 'High' | 'Medium' | 'Low';
    reasoning: string;
};

export type ConversationState = {
    conversationId: string;
    messages: Message[];
    aiSuggestion: AIResponse | null;
    isAiLoading: boolean;
    addMessage: (msg: Message) => void;
    setAiSuggestion: (suggestion: AIResponse | null) => void;
    setAiLoading: (loading: boolean) => void;
};

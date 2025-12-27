import { create } from 'zustand';
import { ConversationState, Message, AIResponse } from '../types/chat';

export const useChatStore = create<ConversationState>((set) => ({
    conversationId: '123', // Default for demo
    messages: [
        {
            id: '1',
            sender: 'customer',
            text: 'My order is delayed, and I am not happy.',
            timestamp: new Date()
        }
    ],
    aiSuggestion: null,
    isAiLoading: false,

    addMessage: (msg) => set((state) => ({
        messages: [...state.messages, msg]
    })),

    setAiSuggestion: (suggestion) => set({ aiSuggestion: suggestion }),
    setAiLoading: (loading) => set({ isAiLoading: loading }),
}));

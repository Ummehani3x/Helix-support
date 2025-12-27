const { SYSTEM_PROMPT } = require('./aiPrompt');

/**
 * Simulates the Antigravity AI service (Demo Mode).
 */
const generateDemoResponse = async (customerMessage) => {
    // Simulate network delay (1-2 seconds)
    const delay = Math.floor(Math.random() * 1000) + 1000;
    await new Promise(resolve => setTimeout(resolve, delay));

    const lowerMsg = customerMessage.toLowerCase();

    // Default / Low Confidence (e.g. "asdkjasd123")
    let response = {
        reply: "I’m not fully sure how to assist with this request. A support agent may need to review it.",
        confidence: "Low",
        reasoning: "The message is unclear and does not describe a valid issue."
    };

    if (lowerMsg.includes('order') || lowerMsg.includes('delayed') || lowerMsg.includes('shipping')) {
        response = {
            reply: "I’m sorry for the delay. Let me help check your order status and guide you on the next steps.",
            confidence: "High",
            reasoning: "The customer clearly reported an order delay."
        };
    } else if (lowerMsg.includes('refund') || lowerMsg.includes('return')) {
        response = {
            reply: "I understand your request. I can help explain the refund process and what information is needed.",
            confidence: "Medium",
            reasoning: "The refund request is clear but lacks specific order details."
        };
    } else if (lowerMsg.includes('hello') || lowerMsg.includes('hi')) {
        response = {
            reply: "Hello! How can I assist you with your support request today?",
            confidence: "High",
            reasoning: "Standard professional greeting."
        };
    }

    return response;
};

module.exports = {
    generateDemoResponse
};

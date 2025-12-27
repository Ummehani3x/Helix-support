const AIService = require('../services/aiService');

exports.handleMessage = async (req, res) => {
    try {
        const { message, conversationId } = req.body;

        if (!message) {
            return res.status(400).json({ error: 'Message is required' });
        }

        console.log(`Received message: "${message}" for conversation: ${conversationId}`);

        let aiResponse;

        // Check for DEMO_MODE
        if (process.env.DEMO_MODE === "true") {
            console.log("DEMO_MODE is active. Returning demo response.");
            aiResponse = await AIService.generateDemoResponse(message);
        } else {
            // Future Real AI Logic would go here
            // For now, we fallback to demo or return an error
            console.log("DEMO_MODE is not active. Real AI not implemented yet.");
            aiResponse = {
                reply: "Real AI service is not connected yet.",
                confidence: "Low",
                reasoning: "System is not in Demo Mode and no LLM is configured."
            };
        }

        res.json({
            success: true,
            data: aiResponse
        });

    } catch (error) {
        console.error('Error handling message:', error);
        res.status(500).json({
            error: 'Internal Server Error',
            success: false
        });
    }
};

const axios = require('axios');
const Pitch = require('../models/Pitch');

/**
 * Generate AI-powered sales pitch using Groq API
 * @route POST /api/pitch/generate
 * @access Protected
 */
const generatePitch = async (req, res) => {
    try {
        const {
            productName,
            productDescription,
            customerPersona,
            industry,
            customerType,
            budgetPreference
        } = req.body;

        // Validate required fields
        if (!productName || !productDescription || !customerPersona || !industry || !customerType || !budgetPreference) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }

        // Construct AI prompt for structured sales pitch generation
        const prompt = `You are an expert sales strategist. Generate a comprehensive sales pitch based on the following information:

Product Name: ${productName}
Product Description: ${productDescription}
Target Customer Persona: ${customerPersona}
Industry: ${industry}
Customer Type: ${customerType}
Budget Preference: ${budgetPreference}

Please provide a structured response in the following JSON format:
{
  "elevatorPitch": "A compelling 30-second elevator pitch",
  "valueProposition": "Clear value proposition statement",
  "differentiators": ["Key differentiator 1", "Key differentiator 2", "Key differentiator 3"],
  "callToAction": "Strong call-to-action statement",
  "explanation": "Detailed explanation of why this pitch is tailored for this specific customer persona"
}

Ensure the pitch is:
- Tailored specifically to the ${customerPersona} persona
- Relevant to the ${industry} industry
- Appropriate for ${customerType} (decision-making level and organizational structure)
- Aligned with the ${budgetPreference} price sensitivity
- Compelling and action-oriented`;

        // Call Groq API
        const groqResponse = await axios.post(
            'https://api.groq.com/openai/v1/chat/completions',
            {
                model: process.env.GROQ_MODEL || 'llama-3.3-70b-versatile',
                messages: [
                    {
                        role: 'system',
                        content: 'You are an expert sales strategist who creates compelling, personalized sales pitches. Always respond with valid JSON only.'
                    },
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                temperature: 0.7,
                max_tokens: 2000,
                response_format: { type: 'json_object' }
            },
            {
                headers: {
                    'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
                    'Content-Type': 'application/json'
                }
            }
        );

        // Parse AI response
        const aiContent = groqResponse.data.choices[0].message.content;
        const parsedResponse = JSON.parse(aiContent);

        // Create pitch document
        const pitch = new Pitch({
            userId: req.user.id,
            productName,
            productDescription,
            customerPersona,
            industry,
            customerType,
            budgetPreference,
            generatedPitch: parsedResponse.elevatorPitch,
            valueProposition: parsedResponse.valueProposition,
            differentiators: parsedResponse.differentiators,
            callToAction: parsedResponse.callToAction,
            explanation: parsedResponse.explanation
        });

        // Save to database
        await pitch.save();

        // Return success response
        res.status(201).json({
            success: true,
            message: 'Sales pitch generated successfully',
            data: {
                pitchId: pitch._id,
                elevatorPitch: pitch.generatedPitch,
                valueProposition: pitch.valueProposition,
                differentiators: pitch.differentiators,
                callToAction: pitch.callToAction,
                explanation: pitch.explanation,
                createdAt: pitch.createdAt
            }
        });

    } catch (error) {
        console.error('Error generating pitch:', error.message);

        // Handle specific error types
        if (error.response) {
            // Groq API error
            return res.status(error.response.status).json({
                success: false,
                message: 'AI service error',
                error: error.response.data.error?.message || 'Failed to generate pitch'
            });
        }

        // General server error
        res.status(500).json({
            success: false,
            message: 'Server error while generating pitch',
            error: error.message
        });
    }
};

/**
 * Get pitch history for authenticated user
 * @route GET /api/pitch/history
 * @access Protected
 */
const getPitchHistory = async (req, res) => {
    try {
        // Fetch all pitches for the authenticated user, sorted by most recent
        const pitches = await Pitch.find({ userId: req.user.id })
            .sort({ createdAt: -1 })
            .select('-__v');

        res.status(200).json({
            success: true,
            count: pitches.length,
            data: pitches
        });

    } catch (error) {
        console.error('Error fetching pitch history:', error.message);

        res.status(500).json({
            success: false,
            message: 'Server error while fetching pitch history',
            error: error.message
        });
    }
};

module.exports = {
    generatePitch,
    getPitchHistory
};

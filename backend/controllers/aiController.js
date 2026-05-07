const Groq = require('groq-sdk');

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

// ======================
// Summarize Note
// ======================

const summarizeNote = async (req, res) => {
    try {

        const { content } = req.body;

        if (!content || content.trim() === '') {
            return res.status(400).json({
                success: false,
                message: 'Content is required'
            });
        }

        const completion = await groq.chat.completions.create({

            messages: [
                {
                    role: "user",
                    content: `
Summarize the following text in ONLY 2-3 short sentences.

Text:
${content}
`
                }
            ],

            model: "llama-3.1-8b-instant",

            temperature: 0.3,

            max_tokens: 80
        });

        const summary =
            completion.choices[0]?.message?.content || "";

        res.json({
            success: true,
            summary: summary.trim()
        });

    } catch (error) {

        console.error("Summarize Error:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ======================
// Generate Title
// ======================

const generateTitle = async (req, res) => {

    try {

        const { content } = req.body;

        if (!content || content.trim() === '') {
            return res.status(400).json({
                success: false,
                message: 'Content is required'
            });
        }

        const completion = await groq.chat.completions.create({

            messages: [
                {
                    role: "user",
                    content: `
Generate a short and catchy title in maximum 6 words.

Text:
${content}
`
                }
            ],

            model: "llama-3.1-8b-instant",

            temperature: 0.5,

            max_tokens: 30
        });

        const title =
            completion.choices[0]?.message?.content || "";

        res.json({
            success: true,
            title: title.trim()
        });

    } catch (error) {

        console.error("Title Error:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ======================
// Generate Tags
// ======================

const generateTags = async (req, res) => {

    try {

        const { content } = req.body;

        if (!content || content.trim() === '') {
            return res.status(400).json({
                success: false,
                message: 'Content is required'
            });
        }

        const completion = await groq.chat.completions.create({

            messages: [
                {
                    role: "user",
                    content: `
Generate 3 to 5 relevant tags.

Return ONLY comma separated tags.

Text:
${content}
`
                }
            ],

            model: "llama-3.1-8b-instant",

            temperature: 0.4,

            max_tokens: 40
        });

        const tagsText =
            completion.choices[0]?.message?.content || "";

        const tags = tagsText
            .split(',')
            .map(tag => tag.trim().toLowerCase())
            .filter(tag => tag.length > 0);

        res.json({
            success: true,
            tags
        });

    } catch (error) {

        console.error("Tags Error:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ======================
// Fix Grammar
// ======================

const fixGrammar = async (req, res) => {

    try {

        const { content } = req.body;

        if (!content || content.trim() === '') {
            return res.status(400).json({
                success: false,
                message: 'Content is required'
            });
        }

        const completion = await groq.chat.completions.create({

            messages: [
                {
                    role: "user",
                    content: `
Fix grammar, spelling, and punctuation mistakes.

Return ONLY corrected text.

Text:
${content}
`
                }
            ],

            model: "llama-3.1-8b-instant",

            temperature: 0.2,

            max_tokens: 300
        });

        const corrected =
            completion.choices[0]?.message?.content || "";

        res.json({
            success: true,
            corrected: corrected.trim()
        });

    } catch (error) {

        console.error("Grammar Error:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ======================
// Suggest Content
// ======================

const suggestContent = async (req, res) => {

    try {

        const { content } = req.body;

        if (!content || content.trim() === '') {
            return res.status(400).json({
                success: false,
                message: 'Content is required'
            });
        }

        const completion = await groq.chat.completions.create({

            messages: [
                {
                    role: "user",
                    content: `
Give 2-3 short suggestions to improve this content.

Text:
${content}
`
                }
            ],

            model: "llama-3.1-8b-instant",

            temperature: 0.6,

            max_tokens: 120
        });

        const suggestions =
            completion.choices[0]?.message?.content || "";

        res.json({
            success: true,
            suggestions: suggestions.trim()
        });

    } catch (error) {

        console.error("Suggestion Error:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    summarizeNote,
    generateTitle,
    generateTags,
    fixGrammar,
    suggestContent
};
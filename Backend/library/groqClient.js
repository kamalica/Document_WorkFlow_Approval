// GroqClient.js
const Groq = require("groq-sdk");
require("dotenv").config();

const groq = new Groq({ apiKey: process.env.GROQ_API });

async function reviewDocumentWithGroq(documentText) {
 const prompt = `
You are a professional document reviewer AI. Your tasks:

1. Review the uploaded document for completeness, correctness, and clarity.
2. Decide whether it's approved or rejected.
3. If approved, enhance it while keeping the meaning.
4. If rejected, explain why and suggest improvements.

Return the response in **TWO DISTINCT PARTS**:

---

**PART 1 (RAW JSON ONLY):**
Start your response with only a valid JSON object. Do **not** wrap it in triple backticks, code blocks, markdown, or quotes. Do **not** escape characters. Do **not** include any explanation. Just output:

{
  "status": "approved" or "rejected",
  "summary": "Short summary here",
  "sections": [
    {
      "heading": "Section Heading",
      "content": ["Point 1", "Point 2"]
    }
  ],
  "suggestions": ["Suggestion 1", "Suggestion 2"],
  "issues": ["Issue 1", "Issue 2"]
}

> If status is "rejected", keep "sections" empty and list issues.
> If status is "approved", include full improved content in "sections".

---

**PART 2 (Markdown Review):**
After JSON, include a full Markdown version of your review:
- Use #, ## for headings
- Bullet points
- Improved text
- Clarity and formatting

---

This is part of a progressive system. User document may contain one or multiple sections.

Here is the user document:

${documentText}
`;


  const chatCompletion = await groq.chat.completions.create({
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
    model: "llama3-70b-8192",
  });

  return chatCompletion.choices[0]?.message?.content || "No response from Groq";
}

module.exports = reviewDocumentWithGroq;

const fs = require("fs");
const pool=require("../../config/dbConfig")
const path = require("path");
const { Document, Packer, Paragraph, TextRun, HeadingLevel } = require("docx");

/**
 * Step 1: Extract clean JSON from LLM response
 */
function extractJsonFromLLMResponse(responseText) {
  try {
    // Match the first complete JSON block between `{` and the final `}`
    const match = responseText.match(/{[\s\S]*}/);

    if (!match) {
      console.error("JSON part not found in response.");
      return null;
    }

    const jsonPart = match[0]
      .replace(/\\n/g, "")
      .replace(/\\\"/g, '"')
      .replace(/\\"/g, '"')
      .replace(/“|”/g, '"')
      .trim();

    return JSON.parse(jsonPart);
  } catch (err) {
    console.error("Failed to parse JSON from response:", err);
    return null;
  }
}



/**
 * Step 2: Save parsed JSON as nicely formatted .docx
 */
async function saveFormattedDocx(document_id, jsonData) {
  const docParagraphs = [];

  // Summary
  if (jsonData.summary) {
    docParagraphs.push(
      new Paragraph({
        children: [new TextRun({ text: "Summary", bold: true, size: 28, font: "Arial" })],
        spacing: { after: 100 },
      }),
      new Paragraph({
        text: jsonData.summary,
        spacing: { after: 300 },
      })
    );
  }

  // Sections
  if (Array.isArray(jsonData.sections)) {
    jsonData.sections.forEach((section) => {
      docParagraphs.push(
        new Paragraph({
          text: section.heading,
          heading: HeadingLevel.HEADING_2,
          spacing: { after: 100 },
        })
      );

      section.content.forEach((line) => {
        docParagraphs.push(new Paragraph({ text: line, spacing: { after: 200 } }));
      });
    });
  }

  // Suggestions
  if (jsonData.suggestions && jsonData.suggestions.length > 0) {
    docParagraphs.push(
      new Paragraph({ text: "Suggestions for Improvement", heading: HeadingLevel.HEADING_2, spacing: { after: 100 } })
    );
    jsonData.suggestions.forEach((item) => {
      docParagraphs.push(new Paragraph({ text: item, bullet: { level: 0 }, spacing: { after: 100 } }));
    });
  }

  // Issues
  if (jsonData.issues && jsonData.issues.length > 0) {
    docParagraphs.push(
      new Paragraph({ text: "Issues Identified", heading: HeadingLevel.HEADING_2, spacing: { after: 100 } })
    );
    jsonData.issues.forEach((item) => {
      docParagraphs.push(new Paragraph({ text: item, bullet: { level: 0 }, spacing: { after: 100 } }));
    });
  }

  const doc = new Document({ sections: [{ properties: {}, children: docParagraphs }] });
  const buffer = await Packer.toBuffer(doc);

  const relativePath = `uploads/improved_docs/improved_document${document_id}.docx`
  const outputPath = path.join(__dirname, `../../${relativePath}`)

  await pool.query(
  `UPDATE documents SET review_file_path = $1 WHERE document_id = $2`,
  [relativePath, document_id]
    );

  fs.writeFileSync(outputPath, buffer);
  return outputPath;
}

/**
 * Combined: Parse response and generate DOCX
 */
async function generateFormattedDoc(document_id, llmResponseText) {
  const jsonData = extractJsonFromLLMResponse(llmResponseText);
  if (!jsonData) {
    console.error("No valid JSON found in LLM response");
    return null;
  }

  const docxPath = await saveFormattedDocx(document_id, jsonData);
  console.log("DOCX saved at:", docxPath);
  return docxPath;
}

module.exports = generateFormattedDoc;

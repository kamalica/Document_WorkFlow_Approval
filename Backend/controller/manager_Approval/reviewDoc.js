const fs = require("fs");
const path = require("path");
const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");
const pool = require("../../config/dbConfig");
const llm = require('../../library/groqClient');
const saveImprovedDocx = require('../manager_Approval/parsed_docx'); // Adjust path if needed

const reviewDocById = async (req, res) => {
  const { document_id } = req.body;

  try {
    const result = await pool.query(
      'SELECT file_path FROM documents WHERE document_id=$1', [document_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "No Document Found" });
    }

    const oldRelativePath = result.rows[0].file_path;
    const fileName = path.basename(oldRelativePath); // just the filename
    const filePath = path.join(__dirname, "..", "..", "uploads", "documents", fileName);



    console.log("file path", filePath);
    const ext = path.extname(filePath).toLowerCase();
    console.log("extension", ext);

    const fileBuffer = fs.readFileSync(filePath); // sync for simplicity
    let extractedText = "";

    if (ext === '.pdf') {
      const parsed = await pdfParse(fileBuffer);
      extractedText = parsed.text;
    } else if (ext === '.docx') {
      const parsed = await mammoth.extractRawText({ buffer: fileBuffer });
      extractedText = parsed.value;
    } else if (ext === '.txt') {
      extractedText = fileBuffer.toString('utf-8');
    } else {
      return res.status(400).json({ message: "Unsupported file type" });
    }

    // Send to LLM
    const llmResponse = await llm(extractedText);

    const status = llmResponse.toLowerCase().includes("approved")
      ? "approved"
      : "rejected";

    // Save improved .docx if approved
    let improvedFilePath = null;
    if (status === "approved") {
      improvedFilePath = await saveImprovedDocx(document_id, llmResponse);

    }

    // Update DB
    await pool.query(
      "UPDATE documents SET status = $1, review_feedback = $2 , reviewed_at = NOW() WHERE document_id = $3",
      [status, llmResponse, document_id]
    );

    return res.status(200).json({
      status,
      feedback: llmResponse,
      ...(improvedFilePath && { improved_file: improvedFilePath })
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server error" });
  }
};

module.exports = reviewDocById;

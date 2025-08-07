const path = require("path");
const pool = require("../config/dbConfig");

const uploadDocument = async (req, res) => {
  const { description, version } = req.body;
  const emp_id=req.user.role_based_id
  const file = req.file;

  if (!emp_id || !file || !description || !version) {
    return res.status(400).json({ message: "Employee ID, file, description, and version are required" });
  }

  try {
    // STEP 1: Get manager_id for this employee
      console.log(emp_id)
    const result = await pool.query(
      "SELECT manager_id FROM employee_manager_mapping WHERE employee_id = $1",
      [emp_id]
    );


    if (result.rowCount === 0) {
      return res.status(404).json({ message: "No manager assigned to this employee" });
    }

    const manager_id = result.rows[0].manager_id;

    // STEP 2: Build file path
    const relativePath = path.join("uploads","documents", file.filename); // e.g., uploads/98abcd1234.pdf
    const originalName = file.originalname;

    // STEP 3: Insert document info into DB
    await pool.query(
      `INSERT INTO documents 
        (employee_id, manager_id, file_path, original_name, description, version, status, uploaded_at)
       VALUES 
        ($1, $2, $3, $4, $5, $6, 'pending', NOW())`,
      [emp_id, manager_id, relativePath, originalName, description, version]
    );

    console.log(`Document uploaded by ${emp_id}, assigned to ${manager_id}`);
    res.status(200).json({ message: "Document uploaded successfully" });

  } catch (err) {
    console.error("Upload error:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = uploadDocument;

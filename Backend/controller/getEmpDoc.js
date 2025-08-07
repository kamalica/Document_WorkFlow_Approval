// controller/employee/getEmployeeDocuments.js
const pool=require('../config/dbConfig')
const getEmployeeDocuments = async (req, res) => {
  try {
    const user_id  = req.user.role_based_id;
    const role=req.user.role

    if (role !== 'employee') {
      return res.status(403).json({ message: 'Access denied. Only employees can access this route.' });
    }

    const result = await pool.query(
      `SELECT 
         document_id,
         original_name,
         file_path,
         review_file_path,
         status,
         version,
         review_feedback,
         uploaded_at
       FROM documents
       WHERE employee_id = $1
       ORDER BY uploaded_at DESC`,
      [user_id]
    );

    console.log(user_id)

    // Group documents by status
    const grouped = {
      approved: [],
      pending: [],
      rejected: []
    };

    result.rows.forEach((doc) => {
      const status = doc.status?.toLowerCase() || 'pending'; // default fallback
      if (grouped[status]) {
        grouped[status].push(doc);
      } else {
        grouped[status] = [doc]; // for any unexpected status
      }
    });

    res.status(200).json({
      employee_id: user_id,
      documents: grouped
    });
  } catch (err) {
    console.error('Error fetching employee documents:', err);
    res.status(500).json({ message: 'Server error while fetching documents.' });
  }
};

module.exports = getEmployeeDocuments;

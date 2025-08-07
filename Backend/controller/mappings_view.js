const pool=require('../config/dbConfig')
// GET: All mappings (for admin view)
const getAllMappings = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT id, employee_id, manager_id, assigned_by, assigned_at
      FROM employee_manager_mapping
      ORDER BY assigned_at DESC
    `);

    console.log(result)
    res.status(200).json({ mappings: result.rows });
  } catch (error) {
    console.error('Error fetching mappings:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports =  getAllMappings ;

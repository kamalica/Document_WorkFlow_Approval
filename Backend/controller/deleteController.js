const express = require("express");
const pool = require('../config/dbConfig');
const router = express.Router();

// POST /users/delete
router.post('/delete', async (req, res) => {
  const { id } = req.body;
  console.log("Deleting user with role_based_id:", id);

  try {
    const result = await pool.query(
      'DELETE FROM users WHERE role_based_id = $1',
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    console.error("Error during deletion:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;

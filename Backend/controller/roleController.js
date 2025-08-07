const pool = require("../config/dbConfig");

const assignRole = async (req, res) => {
  console.log("Entered assignRole controller");

  const { email, role } = req.body;

  console.log(email)

  if (!email || !role) {
    return res.status(400).json({ message: "Email and new role are required." });
  }

  const allowedRoles = ["employee", "manager"];
  if (!allowedRoles.includes(role)) {
    return res.status(400).json({ message: "Invalid role specified." });
  }

  try {
    // Prevent admin from modifying themselves
    if (req.user.email === email) {
      return res.status(403).json({ message: "You cannot change your own role." });
    }

    // Fetch user details
    const userResult = await pool.query(
      "SELECT id, role, role_based_id FROM users WHERE email = $1",
      [email]
    );

    if (userResult.rowCount === 0) {
      return res.status(404).json({ message: "User not found." });
    }

    const userId = userResult.rows[0].id;
    const oldRoleBasedId = userResult.rows[0].role_based_id;

    // Generate new role-based ID
    let prefix;
    if (role === "employee") prefix = "e";
    else if (role === "manager") prefix = "m";
    else prefix = "u";

    const newRoleBasedId = `${prefix}${userId}`;

    // Update role and role_based_id
    const updateResult = await pool.query(
      "UPDATE users SET role = $1, role_based_id = $2 WHERE id = $3 RETURNING id, name, email, role, role_based_id",
      [role, newRoleBasedId, userId]
    );

    // Clean up old mappings using old role_based_id
    if (role !== "employee") {
      await pool.query(
        "DELETE FROM employee_manager_mapping WHERE employee_id = $1",
        [oldRoleBasedId]
      );
    }

    if (role !== "manager") {
      await pool.query(
        "DELETE FROM employee_manager_mapping WHERE manager_id = $1",
        [oldRoleBasedId]
      );
    }

    return res.status(200).json({
      message: "Role updated successfully and mappings cleaned.",
      user: updateResult.rows[0],
    });
  } catch (err) {
    console.error("Error updating user role:", err);
    return res.status(500).json({ message: "Internal server error." });
  }
};

module.exports = { assignRole };

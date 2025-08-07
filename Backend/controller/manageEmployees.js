    const pool = require('../config/dbConfig') // PostgreSQL pool

    const getManagerTeam = async (req, res) => {
        const user_id  = req.user.role_based_id;
        const role=req.user.role
        console.log(user_id)

    if (role !== 'manager') {
        return res.status(403).json({ message: 'Access denied. Only managers can access this route.' });
    }

    try {
        // Step 1: Get all employee IDs mapped to this manager
        const mappingResult = await pool.query(
        'SELECT employee_id FROM employee_manager_mapping WHERE manager_id = $1',
        [user_id]
        );

        if (mappingResult.rows.length === 0) {
        return res.status(200).json({ employees: [] });
        }

        const employeeIds = mappingResult.rows.map(row => row.employee_id);

        // Step 2: Get employee details
        const usersResult = await pool.query(
        `SELECT id, name, email, role, role_based_id 
        FROM users 
        WHERE role_based_id = ANY($1)`,    // ✅ No ::uuid[]
        [employeeIds]
        );



        return res.status(200).json({ employees: usersResult.rows });
    } catch (error) {
        console.error('Error fetching team:', error);
        return res.status(500).json({ message: 'Server error' });
    }
    };

    module.exports = getManagerTeam;

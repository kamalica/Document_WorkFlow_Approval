const express = require('express');
const bcrypt = require('bcrypt');
const pool = require('../config/dbConfig'); // your PostgreSQL connection pool setup
const router = express.Router();

// Register new user
const register=async(req,res)=>{
    const { name, email, password } = req.body;
  try {
    // Check if user exists
    const userCheck = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    console.log(userCheck)
    if (userCheck.rows.length > 0) {
      return res.status(400).json({ 'message': 'User already exists' });
    }
    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Insert user into db
    // Insert user with default role = 'user'
  const newUser = await pool.query(
  `INSERT INTO users (name, email, password_hash, role)
   VALUES ($1, $2, $3, $4)
   RETURNING id, name, email, role`,
  [name, email, hashedPassword, 'user']
  );

  const user = newUser.rows[0];
  const roleBasedId = 'u' + user.id; // 

  // Assign role_based_id
  await pool.query(
  'UPDATE users SET role_based_id = $1 WHERE id = $2',
  [roleBasedId, user.id]
  );
  res.status(201).json({
  message: "User registered successfully",
  user: newUser.rows[0]
});

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}


module.exports = register;

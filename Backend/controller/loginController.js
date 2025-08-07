const express = require('express');
const bcrypt = require('bcrypt');
const pool = require('../config/dbConfig');
const jwt = require('jsonwebtoken');

// Login controller
const loginHandler = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Check if user exists
    const userQuery = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    if (userQuery.rows.length === 0) {
      return res.status(400).json({ error: 'Invalid email or password' });
    }

    const user = userQuery.rows[0];
    console.log(user)

    // Check password
    const validPass = await bcrypt.compare(password, user.password_hash);
    if (!validPass) {
      return res.status(400).json({ error: 'Invalid email or password' });
    }

    // Generate tokens
    const accessToken = jwt.sign(
      { userId: user.id, email: user.email,role:user.role , role_based_id: user.role_based_id},
      process.env.ACCESS_TOKEN,
      { expiresIn: '1m' }
    );

    const refreshToken = jwt.sign(
      { userId: user.id, email: user.email,role:user.role,role_based_id:user.role_based_id },
      process.env.REFRESH_TOKEN,
      { expiresIn: '7d' }
    );

    //Storing refresh token in db
    await pool.query(
      'UPDATE users SET refresh_token =$1 WHERE email=$2',
      [refreshToken,user.email]
    )

    // Set cookie
    res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: false, // set to true in production with HTTPS
    sameSite: 'Lax',
    path: '/token/refresh',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });


    // Send response
    return res.status(200).json({
      message: 'Logged in successfully',
      accessToken,
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    });

  } catch (err) {
    console.error('Login Error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
};

// Get all users
const getUsers = async (req, res) => {
  try {
    const result = await pool.query('SELECT id, name, email,role,role_based_id FROM users');
    return res.status(200).json(result.rows);
  } catch (err) {
    console.error('Get Users Error:', err);
    return res.status(500).json({ error: 'Failed to fetch users' });
  }
};

module.exports = {
  loginHandler,
  getUsers
};

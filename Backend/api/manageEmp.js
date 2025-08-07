const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/jwtVerify')
const role=require('../middleware/roleVerify')
const getManagerTeam = require('../controller/manageEmployees')

router.get('/emp', verifyToken,role('manager'), getManagerTeam);

module.exports = router;

// routes/employeeRoutes.js
const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/jwtVerify');
const verifyRole=require("../middleware/roleVerify")
const getEmployeeDocuments = require('../controller/getEmpDoc');

router.get('/my-documents', verifyToken,verifyRole("employee"), getEmployeeDocuments);

module.exports = router;

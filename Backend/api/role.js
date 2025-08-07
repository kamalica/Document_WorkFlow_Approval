const express = require("express");
const router = express.Router();
const { assignRole } = require("../controller/roleController");
const verifyJWT = require("../middleware/jwtVerify");
const verifyRole = require("../middleware/roleVerify");

router.patch('/assign-role', verifyJWT, verifyRole("admin"), assignRole);

module.exports = router;

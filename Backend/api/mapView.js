const express = require('express');
const router = express.Router();
const getAllMappings  = require('../controller/mappings_view');

// Only accessible by admin (optional: add JWT auth middleware here)
router.get('/mappings', getAllMappings);

module.exports = router;

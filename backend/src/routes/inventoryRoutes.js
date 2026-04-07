const express = require('express');
const { searchInventory } = require('../controllers/inventoryController');

const router = express.Router();

// GET /api/search
// Aliasing to /search on standard mount
router.get('/', searchInventory);

module.exports = router;

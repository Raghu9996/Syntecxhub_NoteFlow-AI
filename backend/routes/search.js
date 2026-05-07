// routes/search.js
const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { searchNotes, getSearchSuggestions } = require('../controllers/searchController');

router.use(protect);
router.get('/', searchNotes);
router.get('/suggestions', getSearchSuggestions);

module.exports = router;

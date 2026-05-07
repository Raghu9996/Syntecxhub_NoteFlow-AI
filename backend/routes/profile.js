const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
    getProfile,
    updateProfile,
    updatePassword,
    deleteAccount
} = require('../controllers/profileController');

const {
    summarizeNote,
    generateTitle,
    generateTags,
    fixGrammar,
    suggestContent
} = require('../controllers/aiController');

// All routes are protected
router.use(protect);

// Profile routes
router.get('/', getProfile);
router.put('/', updateProfile);
router.put('/password', updatePassword);
router.delete('/', deleteAccount);

// AI routes
router.post('/summarize', summarizeNote);
router.post('/title', generateTitle);
router.post('/tags', generateTags);
router.post('/grammar', fixGrammar);
router.post('/suggest', suggestContent);

module.exports = router;
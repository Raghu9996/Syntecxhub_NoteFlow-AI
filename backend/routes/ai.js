const express = require('express');

const router = express.Router();

const {
    summarizeNote,
    generateTitle,
    generateTags,
    fixGrammar,
    suggestContent
} = require('../controllers/aiController');

router.post('/summarize', summarizeNote);

router.post('/title', generateTitle);

router.post('/tags', generateTags);

router.post('/grammar', fixGrammar);

router.post('/suggest', suggestContent);

module.exports = router;
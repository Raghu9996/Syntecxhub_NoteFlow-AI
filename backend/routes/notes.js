const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  getNotes, getNote, createNote, updateNote, deleteNote,
  permanentDeleteNote, restoreNote, archiveNote, togglePin,
  toggleFavorite, getArchivedNotes, getTrashedNotes, getFavoriteNotes,
} = require('../controllers/noteController');

router.use(protect);

router.route('/').get(getNotes).post(createNote);
router.get('/archived', getArchivedNotes);
router.get('/trash', getTrashedNotes);
router.get('/favorites', getFavoriteNotes);

router.route('/:id').get(getNote).put(updateNote).delete(deleteNote);
router.delete('/:id/permanent', permanentDeleteNote);
router.put('/:id/restore', restoreNote);
router.put('/:id/archive', archiveNote);
router.put('/:id/pin', togglePin);
router.put('/:id/favorite', toggleFavorite);

module.exports = router;

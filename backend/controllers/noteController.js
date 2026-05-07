const asyncHandler = require('express-async-handler');
const Note = require('../models/Note');
const User = require('../models/User');

// Build query filter
const buildFilter = (userId, extra = {}) => ({
  user: userId,
  isDeleted: false,
  isArchived: false,
  ...extra,
});

// @desc    Get all notes (paginated)
// @route   GET /api/notes
const getNotes = asyncHandler(async (req, res) => {
  const { page = 1, limit = 12, category, tag, sort = '-isPinned -createdAt' } = req.query;

  const filter = buildFilter(req.user.id);
  if (category) filter.category = category;
  if (tag) filter.tags = { $in: [tag] };

  const total = await Note.countDocuments(filter);
  const notes = await Note.find(filter)
    .sort(sort)
    .skip((page - 1) * limit)
    .limit(Number(limit))
    .lean();

  res.status(200).json({
    success: true,
    count: notes.length,
    total,
    totalPages: Math.ceil(total / limit),
    currentPage: Number(page),
    data: notes,
  });
});

// @desc    Get single note
// @route   GET /api/notes/:id
const getNote = asyncHandler(async (req, res) => {
  const note = await Note.findOne({ _id: req.params.id, user: req.user.id });

  if (!note) {
    res.status(404);
    throw new Error('Note not found');
  }

  note.viewCount += 1;
  await note.save({ validateBeforeSave: false });

  res.status(200).json({ success: true, data: note });
});

// @desc    Create note
// @route   POST /api/notes
const createNote = asyncHandler(async (req, res) => {
  const { title, content, category, tags, color, isPinned, isFavorite, coverImage } = req.body;

  const note = await Note.create({
    title,
    content,
    category,
    tags: tags || [],
    color,
    isPinned,
    isFavorite,
    coverImage,
    user: req.user.id,
  });

  // Increment user note count
  await User.findByIdAndUpdate(req.user.id, { $inc: { notesCount: 1 } });

  res.status(201).json({ success: true, message: 'Note created successfully', data: note });
});

// @desc    Update note
// @route   PUT /api/notes/:id
const updateNote = asyncHandler(async (req, res) => {
  let note = await Note.findOne({ _id: req.params.id, user: req.user.id });

  if (!note) {
    res.status(404);
    throw new Error('Note not found');
  }

  const allowed = ['title', 'content', 'category', 'tags', 'color', 'isPinned', 'isFavorite', 'coverImage', 'aiSummary', 'aiTags'];
  allowed.forEach((field) => {
    if (req.body[field] !== undefined) note[field] = req.body[field];
  });

  await note.save();

  res.status(200).json({ success: true, message: 'Note updated', data: note });
});

// @desc    Delete note (soft delete)
// @route   DELETE /api/notes/:id
const deleteNote = asyncHandler(async (req, res) => {
  const note = await Note.findOne({ _id: req.params.id, user: req.user.id });

  if (!note) {
    res.status(404);
    throw new Error('Note not found');
  }

  note.isDeleted = true;
  note.deletedAt = new Date();
  await note.save({ validateBeforeSave: false });

  res.status(200).json({ success: true, message: 'Note moved to trash' });
});

// @desc    Permanently delete note
// @route   DELETE /api/notes/:id/permanent
const permanentDeleteNote = asyncHandler(async (req, res) => {
  const note = await Note.findOneAndDelete({ _id: req.params.id, user: req.user.id });

  if (!note) {
    res.status(404);
    throw new Error('Note not found');
  }

  await User.findByIdAndUpdate(req.user.id, { $inc: { notesCount: -1 } });

  res.status(200).json({ success: true, message: 'Note permanently deleted' });
});

// @desc    Restore note from trash
// @route   PUT /api/notes/:id/restore
const restoreNote = asyncHandler(async (req, res) => {
  const note = await Note.findOne({ _id: req.params.id, user: req.user.id, isDeleted: true });

  if (!note) {
    res.status(404);
    throw new Error('Note not found in trash');
  }

  note.isDeleted = false;
  note.deletedAt = null;
  await note.save({ validateBeforeSave: false });

  res.status(200).json({ success: true, message: 'Note restored', data: note });
});

// @desc    Archive note
// @route   PUT /api/notes/:id/archive
const archiveNote = asyncHandler(async (req, res) => {
  const note = await Note.findOne({ _id: req.params.id, user: req.user.id });

  if (!note) {
    res.status(404);
    throw new Error('Note not found');
  }

  note.isArchived = !note.isArchived;
  await note.save({ validateBeforeSave: false });

  res.status(200).json({
    success: true,
    message: note.isArchived ? 'Note archived' : 'Note unarchived',
    data: note,
  });
});

// @desc    Toggle pin
// @route   PUT /api/notes/:id/pin
const togglePin = asyncHandler(async (req, res) => {
  const note = await Note.findOne({ _id: req.params.id, user: req.user.id });

  if (!note) {
    res.status(404);
    throw new Error('Note not found');
  }

  note.isPinned = !note.isPinned;
  await note.save({ validateBeforeSave: false });

  res.status(200).json({ success: true, data: note });
});

// @desc    Toggle favorite
// @route   PUT /api/notes/:id/favorite
const toggleFavorite = asyncHandler(async (req, res) => {
  const note = await Note.findOne({ _id: req.params.id, user: req.user.id });

  if (!note) {
    res.status(404);
    throw new Error('Note not found');
  }

  note.isFavorite = !note.isFavorite;
  await note.save({ validateBeforeSave: false });

  res.status(200).json({ success: true, data: note });
});

// @desc    Get archived notes
// @route   GET /api/notes/archived
const getArchivedNotes = asyncHandler(async (req, res) => {
  const notes = await Note.find({ user: req.user.id, isArchived: true, isDeleted: false })
    .sort('-updatedAt')
    .lean();

  res.status(200).json({ success: true, count: notes.length, data: notes });
});

// @desc    Get trashed notes
// @route   GET /api/notes/trash
const getTrashedNotes = asyncHandler(async (req, res) => {
  const notes = await Note.find({ user: req.user.id, isDeleted: true })
    .sort('-deletedAt')
    .lean();

  res.status(200).json({ success: true, count: notes.length, data: notes });
});

// @desc    Get favorite notes
// @route   GET /api/notes/favorites
const getFavoriteNotes = asyncHandler(async (req, res) => {
  const notes = await Note.find(buildFilter(req.user.id, { isFavorite: true }))
    .sort('-updatedAt')
    .lean();

  res.status(200).json({ success: true, count: notes.length, data: notes });
});

module.exports = {
  getNotes, getNote, createNote, updateNote, deleteNote,
  permanentDeleteNote, restoreNote, archiveNote, togglePin,
  toggleFavorite, getArchivedNotes, getTrashedNotes, getFavoriteNotes,
};

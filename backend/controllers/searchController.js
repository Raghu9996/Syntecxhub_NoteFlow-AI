const asyncHandler = require('express-async-handler');
const Note = require('../models/Note');

// @desc    Full-text search notes
// @route   GET /api/search?q=query&category=Work&tag=react
const searchNotes = asyncHandler(async (req, res) => {
  const { q, category, tag, page = 1, limit = 12 } = req.query;

  if (!q || q.trim().length < 1) {
    return res.status(400).json({ success: false, message: 'Search query is required' });
  }

  const filter = {
    user: req.user.id,
    isDeleted: false,
    $text: { $search: q },
  };

  if (category) filter.category = category;
  if (tag) filter.tags = { $in: [tag] };

  const total = await Note.countDocuments(filter);

  const notes = await Note.find(filter, { score: { $meta: 'textScore' } })
    .sort({ score: { $meta: 'textScore' }, createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(Number(limit))
    .lean();

  res.status(200).json({
    success: true,
    query: q,
    count: notes.length,
    total,
    totalPages: Math.ceil(total / limit),
    currentPage: Number(page),
    data: notes,
  });
});

// @desc    Get search suggestions (quick search)
// @route   GET /api/search/suggestions?q=query
const getSearchSuggestions = asyncHandler(async (req, res) => {
  const { q } = req.query;

  if (!q || q.length < 2) {
    return res.status(200).json({ success: true, data: [] });
  }

  const notes = await Note.find(
    {
      user: req.user.id,
      isDeleted: false,
      title: { $regex: q, $options: 'i' },
    },
    'title category tags excerpt'
  )
    .limit(5)
    .lean();

  res.status(200).json({ success: true, data: notes });
});

module.exports = { searchNotes, getSearchSuggestions };

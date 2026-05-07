const asyncHandler = require('express-async-handler');
const Note = require('../models/Note');

// @desc    Get full analytics
// @route   GET /api/analytics
const getAnalytics = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  const [
    overviewStats,
    notesByCategory,
    monthlyActivity,
    topTags,
    recentActivity,
    productivityTrend,
  ] = await Promise.all([
    // Overview stats
    Note.aggregate([
      { $match: { user: userId } },
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          active: { $sum: { $cond: [{ $and: [{ $eq: ['$isDeleted', false] }, { $eq: ['$isArchived', false] }] }, 1, 0] } },
          archived: { $sum: { $cond: ['$isArchived', 1, 0] } },
          deleted: { $sum: { $cond: ['$isDeleted', 1, 0] } },
          pinned: { $sum: { $cond: ['$isPinned', 1, 0] } },
          favorites: { $sum: { $cond: ['$isFavorite', 1, 0] } },
          totalWords: { $sum: '$wordCount' },
          totalViews: { $sum: '$viewCount' },
        },
      },
    ]),

    // Notes by category
    Note.aggregate([
      { $match: { user: userId, isDeleted: false } },
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $project: { category: '$_id', count: 1, _id: 0 } },
    ]),

    // Monthly activity (last 6 months)
    Note.aggregate([
      {
        $match: {
          user: userId,
          createdAt: { $gte: new Date(Date.now() - 6 * 30 * 24 * 60 * 60 * 1000) },
        },
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
          },
          count: { $sum: 1 },
          words: { $sum: '$wordCount' },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
      {
        $project: {
          _id: 0,
          month: {
            $dateToString: {
              format: '%b %Y',
              date: {
                $dateFromParts: { year: '$_id.year', month: '$_id.month', day: 1 },
              },
            },
          },
          notes: '$count',
          words: 1,
        },
      },
    ]),

    // Top tags
    Note.aggregate([
      { $match: { user: userId, isDeleted: false } },
      { $unwind: '$tags' },
      { $group: { _id: '$tags', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
      { $project: { tag: '$_id', count: 1, _id: 0 } },
    ]),

    // Recent activity (last 7 days)
    Note.find({ user: userId, isDeleted: false })
      .sort('-updatedAt')
      .limit(5)
      .select('title category updatedAt wordCount')
      .lean(),

    // Daily productivity trend (last 14 days)
    Note.aggregate([
      {
        $match: {
          user: userId,
          createdAt: { $gte: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000) },
        },
      },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          notes: { $sum: 1 },
          words: { $sum: '$wordCount' },
        },
      },
      { $sort: { _id: 1 } },
      { $project: { date: '$_id', notes: 1, words: 1, _id: 0 } },
    ]),
  ]);

  res.status(200).json({
    success: true,
    data: {
      overview: overviewStats[0] || {
        total: 0, active: 0, archived: 0, deleted: 0,
        pinned: 0, favorites: 0, totalWords: 0, totalViews: 0,
      },
      notesByCategory,
      monthlyActivity,
      topTags,
      recentActivity,
      productivityTrend,
    },
  });
});

module.exports = { getAnalytics };

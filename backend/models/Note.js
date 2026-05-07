const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Note title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    content: {
      type: String,
      default: '',
    },
    excerpt: {
      type: String,
      default: '',
    },
    category: {
      type: String,
      enum: ['General', 'Work', 'Personal', 'Ideas', 'Research', 'Todo', 'Journal', 'Study'],
      default: 'General',
    },
    tags: {
      type: [String],
      default: [],
      validate: {
        validator: (tags) => tags.length <= 10,
        message: 'Cannot have more than 10 tags',
      },
    },
    coverImage: {
      type: String,
      default: '',
    },
    attachments: [
      {
        filename: String,
        url: String,
        size: Number,
        mimetype: String,
        uploadedAt: { type: Date, default: Date.now },
      },
    ],
    color: {
      type: String,
      default: '#1e1e2e',
    },
    isPinned: { type: Boolean, default: false },
    isFavorite: { type: Boolean, default: false },
    isArchived: { type: Boolean, default: false },
    isDeleted: { type: Boolean, default: false },
    deletedAt: { type: Date, default: null },

    // AI-generated fields
    aiSummary: { type: String, default: '' },
    aiTags: { type: [String], default: [] },
    readingTime: { type: Number, default: 0 }, // in minutes

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    lastEditedAt: {
      type: Date,
      default: Date.now,
    },

    viewCount: {
      type: Number,
      default: 0,
    },
    wordCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Text index for full-text search
noteSchema.index({
  title: 'text',
  content: 'text',
  tags: 'text',
  category: 'text',
});

// Index for query performance
noteSchema.index({ user: 1, isDeleted: 1, isArchived: 1, isPinned: -1, createdAt: -1 });
noteSchema.index({ user: 1, isFavorite: 1 });
noteSchema.index({ user: 1, category: 1 });

// Auto-generate excerpt and word count before save
noteSchema.pre('save', function (next) {
  if (this.isModified('content')) {
    // Strip markdown for excerpt
    const plainText = this.content.replace(/[#*`\[\]()>]/g, '').trim();
    this.excerpt = plainText.substring(0, 200);

    // Word count
    this.wordCount = plainText.split(/\s+/).filter(Boolean).length;

    // Reading time (average 200 wpm)
    this.readingTime = Math.max(1, Math.ceil(this.wordCount / 200));
  }
  this.lastEditedAt = new Date();
  next();
});

module.exports = mongoose.model('Note', noteSchema);

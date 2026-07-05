const Note = require('../models/Note');
const asyncHandler = require('../utils/asyncHandler');

/**
 * Shared query builder used by both GET /api/notes and
 * GET /api/notes/search so filtering/sorting/pagination logic
 * lives in exactly one place.
 */
const buildNoteQuery = (userId, queryParams) => {
  const { search, category, sort } = queryParams;

  const filter = { userId };

  if (search && search.trim()) {
    const regex = new RegExp(search.trim(), 'i');
    filter.$or = [{ title: regex }, { description: regex }, { category: regex }];
  }

  if (category && category.trim() && category.trim().toLowerCase() !== 'all') {
    filter.category = new RegExp(`^${category.trim()}$`, 'i');
  }

  let sortOption = { createdAt: -1 }; // newest first by default
  if (sort === 'oldest') sortOption = { createdAt: 1 };
  if (sort === 'updated') sortOption = { updatedAt: -1 };
  if (sort === 'title-asc') sortOption = { title: 1 };
  if (sort === 'title-desc') sortOption = { title: -1 };

  return { filter, sortOption };
};

/**
 * @route   GET /api/notes
 * @access  Private
 * Supports ?search=&category=&sort=&page=&limit=
 */
const getNotes = asyncHandler(async (req, res) => {
  const { filter, sortOption } = buildNoteQuery(req.user._id, req.query);

  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 9, 1), 50);
  const skip = (page - 1) * limit;

  const [notes, total, categories] = await Promise.all([
    Note.find(filter).sort(sortOption).skip(skip).limit(limit),
    Note.countDocuments(filter),
    Note.distinct('category', { userId: req.user._id }),
  ]);

  res.json({
    notes,
    total,
    page,
    totalPages: Math.ceil(total / limit) || 1,
    categories,
  });
});

/**
 * @route   GET /api/notes/search
 * @access  Private
 * Dedicated search endpoint, kept for API-spec compliance;
 * delegates to the same logic as GET /api/notes.
 */
const searchNotes = asyncHandler(async (req, res) => {
  const { filter, sortOption } = buildNoteQuery(req.user._id, req.query);
  const notes = await Note.find(filter).sort(sortOption);
  res.json({ notes, total: notes.length });
});

/**
 * @route   GET /api/notes/:id
 * @access  Private
 */
const getNoteById = asyncHandler(async (req, res) => {
  const note = await Note.findById(req.params.id);

  if (!note) return res.status(404).json({ message: 'Note not found' });
  if (note.userId.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'You do not have access to this note' });
  }

  res.json(note);
});

/**
 * @route   POST /api/notes
 * @access  Private
 */
const createNote = asyncHandler(async (req, res) => {
  const { title, description, category } = req.body;

  if (!title || !title.trim() || !description || !description.trim()) {
    return res.status(400).json({ message: 'Title and description cannot be empty' });
  }

  const note = await Note.create({
    title: title.trim(),
    description: description.trim(),
    category: category && category.trim() ? category.trim() : 'General',
    userId: req.user._id,
  });

  res.status(201).json(note);
});

/**
 * @route   PUT /api/notes/:id
 * @access  Private
 */
const updateNote = asyncHandler(async (req, res) => {
  const note = await Note.findById(req.params.id);

  if (!note) return res.status(404).json({ message: 'Note not found' });
  if (note.userId.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'You do not have permission to edit this note' });
  }

  const { title, description, category } = req.body;

  if (title !== undefined) {
    if (!title.trim()) return res.status(400).json({ message: 'Title cannot be empty' });
    note.title = title.trim();
  }
  if (description !== undefined) {
    if (!description.trim()) return res.status(400).json({ message: 'Description cannot be empty' });
    note.description = description.trim();
  }
  if (category !== undefined) {
    note.category = category.trim() || 'General';
  }

  const updated = await note.save();
  res.json(updated);
});

/**
 * @route   DELETE /api/notes/:id
 * @access  Private
 */
const deleteNote = asyncHandler(async (req, res) => {
  const note = await Note.findById(req.params.id);

  if (!note) return res.status(404).json({ message: 'Note not found' });
  if (note.userId.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'You do not have permission to delete this note' });
  }

  await note.deleteOne();
  res.json({ message: 'Note deleted successfully', id: req.params.id });
});

module.exports = {
  getNotes,
  searchNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
};

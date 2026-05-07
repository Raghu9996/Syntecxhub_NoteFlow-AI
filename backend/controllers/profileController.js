const asyncHandler = require('express-async-handler');
const User = require('../models/User');

// Get profile
const getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id).select('-password');
  res.status(200).json({ success: true, data: user });
});

// Update profile
const updateProfile = asyncHandler(async (req, res) => {
  const allowedFields = ['name', 'bio', 'avatar', 'preferences'];
  const updateData = {};
  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) updateData[field] = req.body[field];
  });

  const user = await User.findByIdAndUpdate(req.user.id, updateData, {
    new: true,
    runValidators: true,
  }).select('-password');

  res.status(200).json({ success: true, message: 'Profile updated', data: user });
});

// Update password
const updatePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    res.status(400);
    throw new Error('Please provide current and new password');
  }

  const user = await User.findById(req.user.id).select('+password');

  if (!(await user.comparePassword(currentPassword))) {
    res.status(400);
    throw new Error('Current password is incorrect');
  }

  user.password = newPassword;
  await user.save();

  res.status(200).json({ success: true, message: 'Password updated successfully' });
});

// Delete account
const deleteAccount = asyncHandler(async (req, res) => {
  const { password } = req.body;

  if (!password) {
    res.status(400);
    throw new Error('Password is required to delete account');
  }

  const user = await User.findById(req.user.id).select('+password');

  if (!(await user.comparePassword(password))) {
    res.status(400);
    throw new Error('Password is incorrect');
  }

  await User.findByIdAndDelete(req.user.id);

  res.cookie('token', 'none', { expires: new Date(Date.now() + 10 * 1000), httpOnly: true });

  res.status(200).json({ success: true, message: 'Account deleted successfully' });
});

module.exports = { getProfile, updateProfile, updatePassword, deleteAccount };
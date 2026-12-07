const User = require('../models/User');

exports.getProfile = async (req, res) => res.json({ user: req.user });

exports.updateProfile = async (req, res, next) => {
  try {
    const { name, phone, address } = req.body;
    const user = await User.findByIdAndUpdate(req.user._id, { name, phone, address }, { new: true, runValidators: true }).select('-password');
    res.json({ message: 'Profile updated', user });
  } catch (error) { next(error); }
};

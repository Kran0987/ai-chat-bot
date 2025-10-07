import User from '../models/User.js';

export const getProfile = async (req, res) => res.json(req.user);

export const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.name = req.body.name || user.name;
    if (req.body.password) {
      // Add validation for password strength if needed
      user.password = req.body.password;
    }

    const updatedUser = await user.save();
    // Avoid sending back the hashed password
    updatedUser.password = undefined;
    res.json(updatedUser);
  } catch (error) {
    console.error('Error in updateProfile:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

export const deleteAccount = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.user._id);
    res.json({ message: 'Account deleted' });
  } catch (error) {
    console.error('Error in deleteAccount:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

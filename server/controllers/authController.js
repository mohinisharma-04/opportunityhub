const bcrypt = require('bcrypt');
const User = require('../models/User');

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body || {};

    if ([name, email, password].some((v) => typeof v !== 'string' || !v.trim())) {
      return res.status(400).json({ message: 'Saari fields zaroori hain' });
    }

    if (password.length < 8) {
      return res.status(400).json({ message: 'Password kam se kam 8 characters ka ho' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword });

    res.status(201).json({
      message: 'Account ban gaya',
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'Ye email pehle se registered hai' });
    }
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { registerUser };
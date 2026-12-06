import bcrypt from 'bcrypt';
import User from '../models/user.js';
import generateToken from '../utils/generateToken.js';

const formatAuthUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  avatar: user.avatar,
  avatarConfig: user.avatarConfig || null,
  statusMessage: user.statusMessage || 'Available for nonsense.',
  statusIcon: user.statusIcon || 'sparkles',
  avatarBorder: user.avatarBorder || 'classic',
  nameplate: user.nameplate || 'classic',
  profileBackground: user.profileBackground || 'lavender-sky',
  badges: user.badges || ['early-user', 'convo-starter'],
  showFriendshipScore: user.showFriendshipScore !== false,
  gameStats: user.gameStats || {
    wins: 0,
    gamesPlayed: 0,
    winStreak: 0,
    bestStreak: 0,
    dailyWins: 0,
    weeklyWins: 0,
    achievements: [],
  },
  lastSeen: user.lastSeen,
  createdAt: user.createdAt,
});

export const registerUser = async (req, res) => {
  const { name, email, password, avatar, avatarConfig } = req.body;

  try {
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email,
      password: hashed,
      avatar: avatar || '',
      avatarConfig: avatarConfig || null,
    });

    user.lastSeen = new Date();
    user.save().catch((err) => console.error('Failed to update lastSeen:', err));

    const token = generateToken(user._id);

    res.json({
      user: formatAuthUser(user),
      token,
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: 'Invalid credentials' });

    user.lastSeen = new Date();
    user.save().catch((err) => console.error('Failed to update lastSeen:', err));

    const token = generateToken(user._id);

    res.json({
      user: formatAuthUser(user),
      token,
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const User = require('../models/user.model');

const createUser = async (userData) => {
  return await User.create(userData);
};

const findByEmail = async (email) => {
  return await User.findOne({
    where: { email }
  });
};

const findById = async (userId) => {
  return await User.findByPk(userId);
};

const incrementTokenVersion = async (userId) => {
  const user = await User.findByPk(userId);
  console.log("user", user);
  console.log("userId", userId);
  if (!user) {
    throw new Error('User not found');
  }
  user.token_version += 1;
  await user.save();
  return user;
};

const updatePassword = async (userId, passwordHash) => {
  const user = await User.findByPk(userId);

  if (!user) {
    throw new Error('User not found');
  }

  user.password_hash = passwordHash;

  await user.save();

  return user;
};


module.exports = {
  createUser,
  findByEmail,
  findById,
  incrementTokenVersion,
  updatePassword
};

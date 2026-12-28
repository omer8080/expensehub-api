const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userRepository =
  require('../repositories/user.repository');

const register = async ({ name, email }) => {
  const existingUser = await userRepository.findByEmail(email);

  if (existingUser) {
    throw new Error('Email already registered');
  }

  const passwordHash = await bcrypt.hash(process.env.DEFAULT_PASSWORD, 12);

  const user = await userRepository.createUser({
    name,
    email,
    password_hash: passwordHash,
    is_active: true
  });

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    is_active: user.is_active,
    created_at: user.created_at
  };
};

const login = async ({ email, password }) => {
  const user = await userRepository.findByEmail(email);

  if (!user) {
    throw new Error('Invalid email or password');
  }

  if (!user.is_active) {
    throw new Error('User account is inactive');
  }

  const passwordValid = await bcrypt.compare(
    password,
    user.password_hash
  );

  if (!passwordValid) {
    throw new Error('Invalid email or password');
  }

  const token = jwt.sign(
    {
      userId: user.id,
      email: user.email,
      tokenVersion: user.token_version
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || '6h'
    }
  );

  return {
    token: `Bearer ${token}`,
    expiresIn: '6h',
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      is_active: user.is_active
    }
  };
};

const logout = async (userId) => {
  await userRepository.incrementTokenVersion(userId);
};

const changePassword = async (
  userId,
  oldPassword,
  newPassword,
  confirmPassword
) => {

  if (!oldPassword || !newPassword || !confirmPassword) {
    return res.status(400).json({
      success: false,
      message: 'Old password, new password and confirm password are required'
    });
  }

  if (newPassword !== confirmPassword) {
    return res.status(400).json({
      success: false,
      message: 'New password and confirm password do not match'
    });
  }

  const user = await userRepository.findById(userId);

  if (!user) {
    throw new Error('User not found');
  }

  const isOldPasswordValid = await bcrypt.compare(
    oldPassword,
    user.password_hash
  );

  if (!isOldPasswordValid) {
    throw new Error('Invalid old password');
  }

  const isSamePassword = await bcrypt.compare(
    newPassword,
    user.password_hash
  );

  if (isSamePassword) {
    throw new Error(
      'New password must be different from old password'
    );
  }

  const newPasswordHash = await bcrypt.hash(
    newPassword,
    12
  );

  await userRepository.updatePassword(
    userId,
    newPasswordHash
  );

  // Invalidate existing JWTs
  await userRepository.incrementTokenVersion(userId);
};

const resetPassword = async (email) => {
  if (!email) {
    throw new Error('Email is required');
  }

  const user = await userRepository.findByEmail(email);

  if (!user) {
    throw new Error('User not found');
  }

  const defaultPassword = process.env.DEFAULT_PASSWORD;

  const passwordHash = await bcrypt.hash(
    defaultPassword,
    12
  );

  await userRepository.updatePassword(
    user.id,
    passwordHash
  );

  // Invalidate all existing JWT tokens
  await userRepository.incrementTokenVersion(user.id);
};


module.exports = {
  register,
  login,
  logout,
  changePassword,
  resetPassword
};

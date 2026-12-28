const authService = require('../services/auth.service');

const register = async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: 'Name & email are required'
      });
    }

    const user = await authService.register({
      name,
      email
    });

    return res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: user
    });
  } catch (error) {
    if (error.message === 'Email already registered') {
      return res.status(409).json({
        success: false,
        message: error.message
      });
    }

    console.error(error);

    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      });
    }
    const result = await authService.login({
      email,
      password
    });
    return res.status(200).json({
      success: true,
      message: 'Login successful',
      data: result
    });
  } catch (error) {
    if (
      error.message === 'Invalid email or password' ||
      error.message === 'User account is inactive'
    ) {
      return res.status(401).json({
        success: false,
        message: error.message
      });
    }
    console.error(error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

const logout = async (req, res) => {
  try {
    await authService.logout(req.user.id);

    return res.status(200).json({
      success: true,
      message: 'Logout successful'
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: 'Unable to logout'
    });
  }
};

const changePassword = async (req, res) => {
  try {
    const {
      oldPassword,
      newPassword,
      confirmPassword
    } = req.body;

    await authService.changePassword(
      req.user.id,
      oldPassword,
      newPassword,
      confirmPassword
    );

    return res.status(200).json({
      success: true,
      message: 'Password changed successfully'
    });
  } catch (error) {
    console.error(error);

    if (error.message === 'Invalid old password') {
      return res.status(401).json({
        success: false,
        message: error.message
      });
    }

    if (error.message === 'New password must be different from old password') {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Unable to change password'
    });
  }
};

const resetPassword = async (req, res) => {
  try {
    const { email } = req.body;

    await authService.resetPassword(email);

    return res.status(200).json({
      success: true,
      message: 'Password reset successfully'
    });
  } catch (error) {
    console.error(error);

    if (error.message === 'Email is required') {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    if (error.message === 'User not found') {
      return res.status(404).json({
        success: false,
        message: error.message
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Unable to reset password'
    });
  }
};



module.exports = {
  register,
  login,
  logout,
  changePassword,
  resetPassword
};

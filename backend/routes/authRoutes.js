const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  register,
  login,
  refreshToken,
  logout,
  getProfile,
  updateProfile,
  deleteAccount,
} = require('../controllers/authController');

// Public routes
router.post('/register', register);
router.post('/login', login);
router.post('/refresh', refreshToken);
router.post('/logout', logout);

// Protected routes
router.get('/me', protect, getProfile);
router.patch('/me', protect, updateProfile);
router.delete('/delete', protect, deleteAccount);

module.exports = router;

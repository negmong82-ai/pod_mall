const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getUserProfile, updateUserProfile, deleteUser } = require('../controllers/authController');
const auth = require('../middleware/authMiddleware');

// @route   POST /api/auth/register
// @desc    회원 가입 엔드포인트
router.post('/register', registerUser);

// @route   POST /api/auth/login
// @desc    로그인 엔드포인트
router.post('/login', loginUser);

// @route   GET /api/auth/me
// @desc    로그인한 유저 프로필 조회 (R: Read)
router.get('/me', auth, getUserProfile); 

// @route   PUT /api/auth/update
// @desc    유저 정보 수정 (U: Update)
router.put('/update', auth, updateUserProfile);

// @route   DELETE /api/auth/delete
// @desc    회원 탈퇴 (D: Delete)
router.delete('/delete', auth, deleteUser);

module.exports = router;

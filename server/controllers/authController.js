const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// @desc    유저 회원가입 (CRUD의 Create)
// @route   POST /api/auth/register
// @access  Public
exports.registerUser = async (req, res) => {
    try {
        const { email, password, name, address } = req.body;

        // 1. 이미 가입된 이메일인지 확인
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ message: '이미 존재하는 이메일입니다.' });
        }

        // 2. 비밀번호 암호화 (Bcrypt)
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 3. 새 유저 객체 생성
        user = new User({
            email,
            password: hashedPassword, // 암호화된 비밀번호 저장
            name,
            address // { street, city, zipCode, phoneNumber } 포함 가능
        });

        // 4. DB에 저장 (C: Create)
        await user.save();

        // 5. JWT 토큰 발행 (로그인 유지용)
        const token = jwt.sign(
            { id: user._id, userType: user.userType },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.status(201).json({
            success: true,
            token,
            user
        });
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ message: '서버 에러가 발생했습니다.' });
    }
};

// @desc    유저 로그인 (CRUD의 Read)
// @route   POST /api/auth/login
// @access  Public
exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. 이메일로 유저 찾기 (R: Read)
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: '이메일 또는 비밀번호가 일치하지 않습니다.' });
        }

        // 2. 비밀번호 대조 (Bcrypt.compare)
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: '이메일 또는 비밀번호가 일치하지 않습니다.' });
        }

        // 3. 로그인 성공 제어 - JWT 토큰 발행
        const token = jwt.sign(
            { id: user._id, userType: user.userType },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.json({
            success: true,
            token,
            user
        });
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ message: '서버 에러가 발생했습니다.' });
    }
};

// @desc    로그인된 유저 정보 조회 (R: Read)
// @route   GET /api/auth/me
// @access  Private (Auth Middleware 필요)
exports.getUserProfile = async (req, res) => {
    try {
        // req.user.id는 미들웨어(auth.js)에서 넣어준 정보
        const user = await User.findById(req.user.id).select('-password');
        if (!user) {
            return res.status(404).json({ message: '사용자를 찾을 수 없습니다.' });
        }
        res.json({ success: true, user });
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ message: '서버 에러가 발생했습니다.' });
    }
};

// @desc    유저 정보 수정 (U: Update)
// @route   PUT /api/auth/update
// @access  Private
exports.updateUserProfile = async (req, res) => {
    try {
        const { name, email, address } = req.body;
        
        // 유저 찾기
        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ message: '사용자를 찾을 수 없습니다.' });
        }

        // 이메일을 변경하는 경우 중복 체크
        if (email && email !== user.email) {
            const emailExists = await User.findOne({ email });
            if (emailExists) {
                return res.status(400).json({ message: '이미 사용 중인 이메일입니다.' });
            }
            user.email = email;
        }

        // 정보 업데이트
        if (name) user.name = name;
        if (address) {
            // 주소 필드 개별 업데이트
            user.address = {
                ...user.address,
                ...address
            };
        }

        const updatedUser = await user.save();
        res.json({ success: true, user: updatedUser });
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ message: '서버 에러가 발생했습니다.' });
    }
};

// @desc    회원 탈퇴 (D: Delete)
// @route   DELETE /api/auth/delete
// @access  Private
exports.deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ message: '사용자를 찾을 수 없습니다.' });
        }

        await User.findByIdAndDelete(req.user.id);
        res.json({ success: true, message: '회원 탈퇴가 완료되었습니다.' });
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ message: '서버 에러가 발생했습니다.' });
    }
};

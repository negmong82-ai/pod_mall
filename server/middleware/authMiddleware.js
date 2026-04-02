const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
    // 1. 헤더에서 토큰 가져오기 (Bearer <token>)
    const token = req.header('Authorization')?.split(' ')[1];

    // 토큰이 없는 경우
    if (!token) {
        return res.status(401).json({ message: '인증 토큰이 없습니다. 접근이 거부되었습니다.' });
    }

    try {
        // 2. 토큰 검증
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // 3. 요청 객체(req)에 유저 정보(id) 추가
        req.user = decoded;
        next(); // 검증 통과! 다음 단계(컨트롤러)로 이동
    } catch (error) {
        res.status(401).json({ message: '유효하지 않은 토큰입니다.' });
    }
};

module.exports = auth;

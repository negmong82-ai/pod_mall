const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, '이메일은 필수 항목입니다.'],
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: [true, '비밀번호는 필수 항목입니다.'],
  },
  name: {
    type: String,
    required: [true, '이름은 필수 항목입니다.'],
    trim: true,
  },
  userType: {
    type: String,
    enum: ['customer', 'admin'],
    default: 'customer', // 기본 사용자 타입: 일반 고객
  },
  address: {
    street: { type: String, trim: true },
    city: { type: String, trim: true },
    zipCode: { type: String, trim: true },
    phoneNumber: { type: String, trim: true }, // 주소와 한 세트인 연락처
  }
}, { 
  timestamps: true // 가입일, 수정일 자동 생성
});

// JSON 변환 시 민감한 정보(비밀번호) 제거
userSchema.methods.toJSON = function() {
  const user = this.toObject();
  delete user.password;
  return user;
};

module.exports = mongoose.model('User', userSchema);

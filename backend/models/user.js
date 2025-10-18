const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, 'Vui lòng nhập tên đăng nhập'],
        unique: true,
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Vui lòng nhập email'],
        unique: true,
        trim: true,
        lowercase: true,
        match: [/.+\@.+\..+/, 'Vui lòng nhập email hợp lệ']
    },
    password: {
        type: String,
        required: [true, 'Vui lòng nhập mật khẩu'],
        //select: false // Ẩn mật khẩu khi truy vấn (GET) user
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    },
    status: {
        type: String,
        enum: ['pending', 'active', 'locked', 'deleted'],
        default: 'pending'
    },
    avatarUrl: {
        type: String,
        default: 'https://default-avatar-url.com/image.png'
    },
    lastLoginAt: {
        type: Date,
        default: Date.now
    }
}, {

    timestamps: true
});

// npm install bcrypt: neu can bam thi tai ve ??
// userSchema.pre('save', async function(next) {
//     // Chỉ chạy nếu mật khẩu được thay đổi (hoặc là user mới)
//     if (!this.isModified('password')) {
//         return next();
//     }

//     try {
//         // Băm mật khẩu với 10 vòng lặp (độ phức tạp)
//         const salt = await bcrypt.genSalt(10);
//         this.password = await bcrypt.hash(this.password, salt);
//         next();
//     } catch (error) {
//         next(error);
//     }
// });

const User = mongoose.model('User', userSchema);

module.exports = User;
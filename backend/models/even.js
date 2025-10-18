const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
    name: { type: String, required: [true, 'Sự kiện phải có tên'], trim: true },
    location: { type: String, required: [true, 'Sự kiện phải có địa điểm'] },
    startTime: { type: Date, required: [true, 'Phải có thời gian bắt đầu'] },
    endTime: { type: Date, required: [true, 'Phải có thời gian kết thúc'] },
    description: { type: String, required: [true, 'Phải có mô tả'] },
    imageUrl: { type: String },
    category: { type: String },
    capacity: { type: Number, required: [true, 'Phải có sức chứa'], min: 1 },
    registerCount: { type: Number, default: 0 },
    status: {
        type: String,
        enum: ['pending', 'reject', 'public', 'ongoing', 'completed', 'cancel'],
        default: 'pending'
    },

    // Mối quan hệ 1-n: Người tổ chức (User)
    organizer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    // Mối quan hệ n-n (tham gia): Danh sách User đã đăng ký
    enrolledUsers: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        }
    ]

}, { timestamps: true });

module.exports = mongoose.model('Event', eventSchema);
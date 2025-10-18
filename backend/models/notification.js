const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
    // Người nhận thông báo
    recipient: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    message: { type: String, required: [true, 'Thông báo phải có nội dung'] },

    redirect_url: { type: String, default: '/' },

    read: { type: Boolean, default: false }, // Đã đọc hay chưa

    type: { type: String, enum: ['new_comment', 'event_update', 'report_info', 'system'] },

    // 'time' được xử lý bằng 'timestamps'

}, { timestamps: true });

module.exports = mongoose.model('Notification', notificationSchema);
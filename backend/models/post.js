const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    title: { type: String, required: [true, 'Bài đăng phải có tiêu đề'] },
    content: { type: String, required: [true, 'Bài đăng phải có nội dung'] },
    media_url: { type: String },

    // Mối quan hệ 1-n: Tác giả (User)
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    // Mối quan hệ 1-n: Bài đăng thuộc về Sự kiện nào (tùy chọn)
    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event'
    }

}, { timestamps: true });

module.exports = mongoose.model('Post', postSchema);
const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
    content: { type: String, required: [true, 'Bình luận phải có nội dung'] },

    // Mối quan hệ 1-n: Tác giả bình luận (User)
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    // Mối quan hệ 1-n: Bình luận thuộc về Bài đăng nào
    post: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Post',
        required: true
    }

}, { timestamps: true });

module.exports = mongoose.model('Comment', commentSchema);
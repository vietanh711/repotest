const mongoose = require('mongoose');

const emojiSchema = new mongoose.Schema({
    type: {
        type: String,
        enum: ['upvote', 'downvote', 'like', 'heart'], // Các loại cảm xúc
        required: [true, 'Phải có loại cảm xúc']
    },

    // Mối quan hệ 1-n: Tác giả Emoji (User)
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    // Mối quan hệ 1-n: Emoji áp dụng cho Post nào
    post: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Post',
        required: true
    }
}, { timestamps: true });

// Rất quan trọng: Đảm bảo 1 user chỉ có 1 reaction trên 1 post
emojiSchema.index({ author: 1, post: 1 }, { unique: true });

module.exports = mongoose.model('Emoji', emojiSchema);
const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
    // Người báo cáo (User)
    reporter: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    // Lý do báo cáo (category)
    category: {
        type: String,
        required: [true, 'Phải có lý do báo cáo']
    },

    // Đối tượng bị báo cáo (Post)
    post: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Post',
        required: true
    },
    
    status: {
        type: String,
        enum: ['pending', 'reviewed', 'resolved'],
        default: 'pending'
    }

}, { timestamps: true });

module.exports = mongoose.model('Report', reportSchema);
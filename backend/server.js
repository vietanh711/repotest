const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ Kết nối MongoDB thành công!');
    app.listen(port, () => {
      console.log(`Server Backend đang chạy tại http://localhost:${port}`);
    });
  })
  .catch(err => console.error('❌ Kết nối MongoDB thất bại:', err));

app.get('/api', (req, res) => {
  res.json({ message: "Chào mừng bạn đến với API!" });
});

const User = require('./models/user');

app.post('/api/users', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const newUser = new User({ username, email, password });
    await newUser.save();
    res.status(201).json({ message: 'Tạo user thành công!', user: newUser });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi khi tạo user', error: error });
  }
});
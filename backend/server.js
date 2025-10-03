require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const productRoutes = require('./Routes/ProductRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors()); 

app.use(express.json());

// Kết nối MongoDB
// Đã xóa các options lỗi thời để làm sạch terminal
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB connected successfully!"))
.catch(err => console.error("DB Connection Error:", err.message));

// Routes
// PHẢI CHẮC CHẮN MỌI THỨ CỦA PRODUCT DÙNG /api/products
app.use('/api/products', productRoutes);

app.get('/', (req, res) => {
    res.send('API is running...'); // Route kiểm tra cơ bản
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
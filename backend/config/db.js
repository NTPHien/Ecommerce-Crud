const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI, {
            // Các tùy chọn này có thể được bỏ qua trong Mongoose 6+ nhưng nên giữ để tương thích ngược
            useNewUrlParser: true, 
            useUnifiedTopology: true,
        });

        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1); // Thoát ứng dụng nếu kết nối thất bại
    }
}

module.exports = connectDB;
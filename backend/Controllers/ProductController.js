const Product = require('../Models/ProductModel');

// 1. GET /api/products (List all)
exports.getProducts = async (req, res) => {
    try {
        const products = await Product.find({});
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 2. GET /api/products/:id (Get single)
exports.getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: "Product not found" });
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 3. POST /api/products (Create new)
exports.createProduct = async (req, res) => {
    console.log("Dữ liệu nhận được:", req.body); 
    const product = new Product(req.body);
    try {
        const createdProduct = await product.save();
        res.status(201).json(createdProduct);
    } catch (error) {
        console.error("LỖI KHI LƯU SẢN PHẨM:", error); 
        res.status(400).json({ 
            message: "Đã xảy ra lỗi khi lưu sản phẩm. Vui lòng kiểm tra thông tin.",
            details: error.message
        });
    }
};

// 4. PUT /api/products/:id (Update)
exports.updateProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: "Product not found" });

        // Cập nhật các trường
        product.name = req.body.name || product.name;
        product.description = req.body.description || product.description;
        product.price = req.body.price || product.price;
        product.image = req.body.image || product.image;

        const updatedProduct = await product.save();
        res.json(updatedProduct);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// 5. DELETE /api/products/:id (Delete)
exports.deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) return res.status(404).json({ message: "Product not found" });
        res.json({ message: "Product removed" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Int32, required: true },
    image: { type: String }
}, {
    timestamps: true 
});

module.exports = mongoose.model('Product', ProductSchema, 'products'); 
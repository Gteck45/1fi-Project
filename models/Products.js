import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
    name: String,
    mrp: Number,
    price: Number,
    image: [{ color: String, url: String }],
});

export default mongoose.models.Product || mongoose.model('Product', ProductSchema);
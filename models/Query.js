import mongoose from 'mongoose';
const QuerySchema = new mongoose.Schema({
    contact: String,
    mrp: Number,
    price: Number,
    modal: [{ color: String, url: String, name: String }],
    emiDetails: [{ emi: Number, months: Number, interest: Number, total: Number }]
});
export default mongoose.models.Query || mongoose.model('Query', QuerySchema);
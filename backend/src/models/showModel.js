import mongoose from 'mongoose';

const showSchema = new mongoose.Schema({
  name: { type: String, required: true },
  tvmazeId: { type: Number, required: true, unique: true },
  genres: [String],
  premiered: String,
  rating: Number,
  summary: String,
  image: String,
}, { timestamps: true });

const Show = mongoose.model('Show', showSchema);
export default Show;
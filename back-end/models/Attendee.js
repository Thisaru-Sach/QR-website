import mongoose from 'mongoose';
import Counter from './Counter.js';

const attendeeSchema = new mongoose.Schema({
  attendeeId: { type: Number, unique: true },
  name: { type: String, unique: true },
  indexNo: { type: String, unique: true },
  email: { type: String, unique: true },
  encryptedQR: { type: String, unique: true },
  attended: { type: Boolean, default: false },
}, { timestamps: true });

attendeeSchema.pre('save', async function (next) {
  if (this.isNew) {
    try {
      const counter = await Counter.findByIdAndUpdate(
        { _id: 'attendeeId' },
        { $inc: { seq: 1 } },
        { new: true, upsert: true }
      );
      this.attendeeId = counter.seq;
    } catch (err) {
      return next(err);
    }
  }
  next();
});

export default mongoose.model('Attendee', attendeeSchema);
import mongoose from 'mongoose';

/**
 * Example Mongoose model — duplicate and customize for your project entities.
 */
const sampleSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const Sample = mongoose.model('Sample', sampleSchema);

export default Sample;

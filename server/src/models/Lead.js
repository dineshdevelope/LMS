import mongoose from 'mongoose'

/** Submissions from the "Talk to a Growth Mentor" popup and the blog consult form. */
const leadSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true },
    education: String,
    profile: String,
    yearOfPassing: String,
    language: String,
    source: { type: String, default: 'mentor-popup' },
    page: String,
  },
  { timestamps: true },
)

export default mongoose.model('Lead', leadSchema)

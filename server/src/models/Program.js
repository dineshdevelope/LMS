import mongoose from 'mongoose'

const programSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true, lowercase: true, index: true },
    eyebrow: String,
    description: String,
    weeks: { type: Number, default: 12 },
    meta: [String],
    heroImage: String,
    outcomes: [{ title: String, body: String, phase: String }],
    stats: [{ value: String, label: String }],
    comparison: {
      theirs: { title: String, points: [String] },
      ours: { title: String, points: [String] },
    },
    curriculum: [{ week: String, title: String, points: [String], output: String }],
    audience: [{ step: String, title: String, body: String }],
    admission: [{ title: String, body: String }],
    mentors: [{ name: String, role: String, initials: String }],
    testimonials: [{ quote: String, author: String, location: String }],
    faqs: [{ q: String, a: String }],
    pricing: {
      amount: Number,
      strikeAmount: Number,
      note: String,
      benefits: [String],
    },
  },
  { timestamps: true },
)

export default mongoose.model('Program', programSchema)

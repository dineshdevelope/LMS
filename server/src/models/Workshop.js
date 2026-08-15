import mongoose from 'mongoose'

const workshopSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true, lowercase: true, index: true },
    mode: { type: String, enum: ['online', 'offline'], default: 'online', index: true },
    language: { type: String, index: true },
    level: String,
    bannerTitle: String,
    bannerClass: { type: String, default: 'ws-seo' },
    priceNew: { type: Number, default: 0 },
    priceOld: Number,
    startsAt: Date,
    durationLabel: String,
    venue: String,
    host: String,
    hostInitials: String,
    capacity: { type: Number, default: 100 },
    registeredCount: { type: Number, default: 0 },
    // landing-page content for /workshops/:slug
    landing: {
      headline: String,
      subhead: String,
      bullets: [String],
      agenda: [{ time: String, title: String, body: String }],
      faqs: [{ q: String, a: String }],
      quotes: [{ quote: String, author: String }],
    },
  },
  { timestamps: true },
)

export default mongoose.model('Workshop', workshopSchema)

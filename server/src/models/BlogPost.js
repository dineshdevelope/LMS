import mongoose from 'mongoose'

const blogPostSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true, lowercase: true, index: true },
    category: { type: String, index: true },
    excerpt: String,
    // body blocks keep the original article structure (headings, paragraphs, lists, quotes)
    body: [
      {
        type: {
          type: String,
          enum: ['h2', 'h3', 'p', 'ul', 'ol', 'quote', 'callout'],
          default: 'p',
        },
        text: String,
        items: [String],
      },
    ],
    author: { name: String, avatar: String, role: String },
    publishedAt: { type: Date, default: Date.now, index: true },
    readTime: String,
    featured: { type: Boolean, default: false, index: true },
    heroClass: { type: String, default: 'feat-seo' },
    heroLabel: String,
  },
  { timestamps: true },
)

export default mongoose.model('BlogPost', blogPostSchema)

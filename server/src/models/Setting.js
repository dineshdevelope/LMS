import mongoose from 'mongoose'

/** Singleton document backing the four tabs of admin/settings. */
const settingSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'site', unique: true },
    branding: {
      brandName: { type: String, default: 'Growth Scholar' },
      productName: { type: String, default: 'Growth Scholar Learn' },
      logoUrl: String,
      faviconUrl: String,
      accentColor: { type: String, default: '#3ecf8e' },
    },
    menu: {
      showWorkshops: { type: Boolean, default: true },
      showCourses: { type: Boolean, default: true },
      showCommunity: { type: Boolean, default: true },
      showBlog: { type: Boolean, default: true },
      showPractice: { type: Boolean, default: true },
    },
    help: {
      supportEmail: { type: String, default: 'support@growthscholar.in' },
      salesEmail: { type: String, default: 'hello@growthscholar.in' },
      helpCenterUrl: String,
      hours: { type: String, default: 'Mon–Sat, 10am–7pm IST' },
    },
    domain: {
      host: { type: String, default: 'growthscholar.in' },
      verified: { type: Boolean, default: true },
    },
    gamification: {
      pointsName: { type: String, default: 'Seeds' },
      pointsIcon: { type: String, default: '🌱' },
      leaderboardEnabled: { type: Boolean, default: true },
      showOnProfile: { type: Boolean, default: true },
    },
  },
  { timestamps: true },
)

settingSchema.statics.getSingleton = async function () {
  const existing = await this.findOne({ key: 'site' })
  return existing || this.create({ key: 'site' })
}

export default mongoose.model('Setting', settingSchema)

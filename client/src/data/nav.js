/**
 * Navigation trees lifted from the original markup so every layout renders
 * from data rather than repeating the same JSX on 54 pages.
 */

/* --------------------------------- public -------------------------------- */
export const primaryNav = [
  {
    label: 'LIVE Classes',
    menu: [
      { label: 'Yoda Class', to: '/programs/complete-growth-marketing', live: true },
      { label: 'Complete Growth Marketing', to: '/programs/complete-growth-marketing' },
    ],
  },
  { label: 'Workshops', to: '/workshops' },
  {
    label: 'Courses',
    menu: [
      { label: 'Marketing', to: '/courses/category' },
      { label: 'SEO', to: '/courses/category?topic=SEO' },
      { label: 'Social Advertising', to: '/courses/category?topic=Social%20Advertising' },
      { label: 'PPC', to: '/courses/category?topic=PPC' },
      { label: 'Copywriting', to: '/courses/category?topic=Copywriting' },
      { label: 'Affiliate', to: '/courses/category?topic=Affiliate%20Marketing' },
      { label: 'Funnels', to: '/courses/category?topic=Funnel' },
      { label: 'Email', to: '/courses/category?topic=Email' },
      { label: 'Analytics', to: '/courses/category?topic=Analytics' },
    ],
  },
  {
    label: 'Practice',
    menu: [
      { label: 'Practice Hub', to: '/community' },
      { label: 'Campaign Challenges', to: '/community/challenge-submission' },
      { label: 'Interview Prep', to: '/community' },
    ],
  },
  {
    label: 'Resources',
    menu: [
      { label: 'Our Story', to: '/#story' },
      { label: 'Blog', to: '/blog' },
      { label: 'FAQs', to: '#' },
      { label: 'Free Resources', to: '#' },
    ],
  },
]

export const mobileNav = [
  { label: 'Workshops', to: '/workshops' },
  { label: 'LIVE Classes', to: '/programs/complete-growth-marketing' },
  { label: 'Courses', to: '/courses/category' },
  { label: 'Practice', to: '/community' },
  { label: 'Resources', to: '/blog' },
]

export const footerColumns = [
  {
    title: 'LIVE Programs',
    links: [
      { label: 'Workshops', to: '/workshops' },
      { label: 'Complete Growth Marketing', to: '/programs/complete-growth-marketing' },
      { label: 'Yoda Class', to: '/programs/complete-growth-marketing' },
    ],
  },
  {
    title: 'Courses',
    links: [
      { label: 'Marketing', to: '/courses/category' },
      { label: 'SEO', to: '/courses/category?topic=SEO' },
      { label: 'Social Advertising', to: '/courses/category?topic=Social%20Advertising' },
      { label: 'PPC', to: '/courses/category?topic=PPC' },
      { label: 'Copywriting', to: '/courses/category?topic=Copywriting' },
      { label: 'Affiliate', to: '/courses/category?topic=Affiliate%20Marketing' },
      { label: 'Funnels', to: '/courses/category?topic=Funnel' },
      { label: 'Email', to: '/courses/category?topic=Email' },
      { label: 'Analytics', to: '/courses/category?topic=Analytics' },
    ],
  },
  {
    title: 'Practice & Community',
    links: [
      { label: 'Practice Hub', to: '/community' },
      { label: 'Campaign Challenges', to: '/community/challenge-submission' },
      { label: 'VIP Community', to: '/community' },
      { label: 'WhatsApp Channel', to: '/community' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Our Story', to: '/#story' },
      { label: 'Blog', to: '/blog' },
      { label: 'Free Resources', to: '#' },
      { label: 'Success Stories', to: '#' },
      { label: 'FAQs', to: '#' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/#story' },
      { label: 'Contact Us', to: '/contact' },
      { label: 'Refund Policy', to: '/refund' },
      { label: 'Delivery Policy', to: '/delivery' },
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms of Use', to: '/terms' },
    ],
  },
]

/**
 * `href: null` until the owner supplies the real profile URLs — the footer then
 * renders a plain badge instead of a link. Never point these at "#": a dead
 * anchor looks like a broken site to a visitor and to a payment-gateway review.
 */
export const socialLinks = [
  { label: 'in', aria: 'LinkedIn', href: null },
  { label: 'ig', aria: 'Instagram', href: null },
  { label: 'fb', aria: 'Facebook', href: null },
  { label: 'yt', aria: 'YouTube', href: null },
]

/* -------------------------------- student -------------------------------- */
export const studentNav = [
  { icon: '🏠', label: 'Home', to: '/student', end: true },
  { icon: '📚', label: 'My Learning', to: '/student/courses', count: 6 },
  { icon: '🔴', label: 'Live & Workshops', to: '/student/live', count: 2 },
  { icon: '🎯', label: 'Practice', to: '/student/practice', count: 4 },
  { icon: '🎓', label: 'Certificates', to: '/student/certificates' },
  // Seeds, streak, badges and rank — every tile on the page is gamification,
  // so the whole entry travels with the flag. See FeatureContext.
  { icon: '🌱', label: 'Achievements', to: '/student/achievements', feature: 'gamification' },
  { icon: '👤', label: 'Profile', to: '/student/profile' },
  { icon: '💬', label: 'Community', to: '/community', count: 3 },
  { icon: '🔍', label: 'Explore catalog', to: '/courses/category' },
]

export const studentTopNav = [
  { label: 'Explore', to: '/courses/category' },
  { label: 'Community', to: '/community' },
  { label: 'Creator', to: '/admin' },
]

/* ------------------------------- community ------------------------------- */
export const communityNav = [
  { label: 'My Learning', to: '/student' },
  { label: 'Community', to: '/community' },
  { label: 'Workshops', to: '/community/workshops' },
  { label: 'Courses', to: '/courses' },
  { label: 'Creator', to: '/admin' },
  { label: 'Level Up', to: '#' },
]

/* --------------------------------- admin --------------------------------- */
/**
 * `feature: '…'` marks an entry as belonging to a flagged module: it renders
 * only while GET /api/config reports that flag on. Filter with visibleNav()
 * from context/FeatureContext.jsx — never read these arrays raw in a layout.
 */
export const adminNav = [
  { label: 'Dashboard', to: '/admin', end: true },
  { label: 'Courses', to: '/admin/courses' },
  { label: 'Marketing Funnels', to: '/admin/funnels', feature: 'funnels' },
  { label: 'Email', to: '/admin/email/broadcasts', feature: 'email' },
  { label: 'Communities', to: '/admin/community' },
  { label: 'Gamification', to: '/admin/gamification/points', feature: 'gamification' },
  { label: 'Customers', to: '/admin/customers' },
  { label: 'Sales', to: '/admin/transactions' },
  { label: 'Site', to: '/admin/settings' },
  { label: 'Live', to: '/admin/live/calendar', dot: true },
]

export const courseTabs = (id) => [
  { label: 'Information', to: `/admin/courses/${id}/information` },
  { label: 'Curriculum', to: `/admin/courses/${id}/curriculum` },
  { label: 'Pages', to: `/admin/courses/${id}/pages` },
  { label: 'Pricing', to: `/admin/courses/${id}/pricing` },
  { label: 'Drip', to: `/admin/courses/${id}/drip` },
  { label: 'Automation', to: `/admin/courses/${id}/automation` },
  { label: 'Students', to: `/admin/courses/${id}/students` },
]

export const funnelTabs = (id) => [
  { label: 'Overview', to: `/admin/funnels/${id}/overview` },
  { label: 'Funnel Details', to: `/admin/funnels/${id}/details` },
  { label: 'Funnel Steps', to: `/admin/funnels/${id}/steps` },
  { label: 'Leads', to: `/admin/funnels/${id}/leads` },
  { label: 'Automation', to: `/admin/funnels/${id}/automation` },
]

export const liveSideNav = [
  { label: 'Calendar', to: '/admin/live/calendar' },
  { label: '1-1 Bookings', to: '/admin/live/bookings' },
  { label: 'Live Class', to: '/admin/live/class' },
  { label: 'Live Stream', to: '/admin/live/stream' },
]

export const emailSideNav = [
  { label: 'All Broadcasts', to: '/admin/email/broadcasts' },
  { label: 'Email Lists', to: '/admin/email/lists' },
  { label: 'All Contacts', to: '/admin/email/contacts' },
]

export const funnelsSideNav = [
  { label: 'All Funnels', to: '/admin/funnels' },
  { label: 'Leads', to: '/admin/funnels/leads' },
]

export const gamificationSideNav = [
  { label: 'Points', to: '/admin/gamification/points' },
  { label: 'Badges', to: '/admin/gamification/badges' },
  { label: 'Leaderboard', to: '/admin/gamification/leaderboard' },
  { label: 'Settings', to: '/admin/gamification/settings' },
]

/* --------------------------- catalog filter data -------------------------- */
export const filterGroups = [
  {
    key: 'topic',
    label: 'Topic',
    options: [
      'SEO',
      'Social Advertising',
      'PPC',
      'Copywriting',
      'Affiliate Marketing',
      'Funnel',
    ].map((v) => ({ value: v, label: v })),
  },
  {
    key: 'lang',
    label: 'Language',
    options: ['Tamil', 'English', 'Hindi'].map((v) => ({ value: v, label: v })),
  },
  {
    key: 'rating',
    label: 'Rating',
    single: true,
    options: [
      { value: '4.5', label: '4.5 & up' },
      { value: '4.0', label: '4.0 & up' },
      { value: '3.5', label: '3.5 & up' },
    ],
  },
  {
    key: 'price',
    label: 'Price',
    options: [
      { value: 'paid', label: 'Paid' },
      { value: 'free', label: 'Free' },
    ],
  },
  {
    key: 'duration',
    label: 'Duration',
    options: [
      { value: 'short', label: '0–5 Hrs' },
      { value: 'mid', label: '5–12 Hrs' },
      { value: 'long', label: '12+ Hrs' },
    ],
  },
  {
    key: 'type',
    label: 'Course Type',
    options: [
      { value: 'self', label: 'Self-Paced' },
      { value: 'combo', label: 'Combo' },
      { value: 'starter', label: 'Free Starter' },
    ],
  },
]

export const sortLabels = {
  popularity: 'Popularity',
  newest: 'Newest',
  rating: 'Highest rated',
  'price-asc': 'Price: Low to High',
  'price-desc': 'Price: High to Low',
}

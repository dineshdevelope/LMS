import { Router } from 'express'
import { env } from '../config/env.js'

const router = Router()

/**
 * Runtime configuration the browser needs before it can render.
 *
 * The client builds its navigation and its route table from these flags, the
 * same way the Setting singleton's `menu` block decides which public sections
 * are visible — so they have to arrive at runtime, not at build time. Flipping
 * a flag in the server environment is therefore enough to restore a module: no
 * rebuild, no code change.
 *
 * Public and unauthenticated on purpose: it carries booleans only, never a
 * secret, and the flags have to be known before /auth/me has resolved.
 */
router.get('/', (_req, res) => {
  res.json({ features: env.features })
})

export default router

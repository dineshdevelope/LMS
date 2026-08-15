import { createContext, useContext, useEffect, useState } from 'react'
import { api } from '../api/client.js'

/**
 * Server-driven feature flags (GET /api/config).
 *
 * Modules whose UI is finished but whose behaviour is not are hidden in three
 * places at once — the navigation, the route table and the API. The first two
 * live here, which is why the flags have to arrive at runtime: flipping one in
 * the server environment brings the module back with no code change and no
 * rebuild.
 */

/** Nothing is on until the server says so, so the pre-flag render is the safe one. */
const ALL_OFF = { funnels: false, email: false, gamification: false }

const FeatureContext = createContext(ALL_OFF)

export function FeatureProvider({ children }) {
  const [features, setFeatures] = useState(ALL_OFF)

  useEffect(() => {
    let cancelled = false
    api
      .get('/config')
      // A failed request is treated exactly like "everything off": a module
      // that cannot be confirmed enabled stays hidden.
      .then((res) => !cancelled && setFeatures({ ...ALL_OFF, ...(res.data?.features || {}) }))
      .catch(() => !cancelled && setFeatures(ALL_OFF))
    return () => {
      cancelled = true
    }
  }, [])

  return <FeatureContext.Provider value={features}>{children}</FeatureContext.Provider>
}

export function useFeatures() {
  return useContext(FeatureContext)
}

/** Drops the nav entries whose module is switched off. See adminNav/studentNav. */
export function visibleNav(items, features) {
  return items.filter((item) => !item.feature || features[item.feature])
}

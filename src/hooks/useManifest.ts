import { useState, useEffect, useCallback } from 'react'
import type { MediaManifest } from '../types/media'

export function useManifest() {
  const [manifest, setManifest] = useState<MediaManifest | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchManifest = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('./media-manifest.json')
      if (!res.ok) throw new Error(`Server error: ${res.status}`)
      const data: MediaManifest = await res.json()
      setManifest(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load media')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchManifest()
  }, [fetchManifest])

  return { manifest, loading, error, refetch: fetchManifest }
}

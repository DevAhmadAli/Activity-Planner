import { useState, useEffect, useRef } from 'react'

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch {
      return initialValue
    }
  })

  const first = useRef(true)
  useEffect(() => {
    if (first.current) { first.current = false }
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // storage full or unavailable — fail silently, app still works in-memory
    }
  }, [key, value])

  return [value, setValue]
}

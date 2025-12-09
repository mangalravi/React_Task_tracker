"use client"

import { useCallback } from "react"

export const useLocalStorage = (key, initialValue) => {
  const getItem = useCallback(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.error("Error reading from localStorage:", error)
      return initialValue
    }
  }, [key, initialValue])

  const setItem = useCallback(
    (value) => {
      try {
        window.localStorage.setItem(key, JSON.stringify(value))
      } catch (error) {
        console.error("Error writing to localStorage:", error)
      }
    },
    [key],
  )

  const removeItem = useCallback(() => {
    try {
      window.localStorage.removeItem(key)
    } catch (error) {
      console.error("Error removing from localStorage:", error)
    }
  }, [key])

  return [getItem(), setItem, removeItem]
}

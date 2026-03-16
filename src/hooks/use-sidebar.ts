"use client"

import { useState, useCallback } from "react"

export function useSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false)

  const toggle = useCallback(() => setIsCollapsed((prev) => !prev), [])
  const collapse = useCallback(() => setIsCollapsed(true), [])
  const expand = useCallback(() => setIsCollapsed(false), [])

  return { isCollapsed, toggle, collapse, expand }
}

"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"
import { communities, defaultCommunityId } from "@/data/communities"
import type { Community } from "@/types/community"

interface CommunityContextType {
  currentCommunity: Community
  communities: Community[]
  switchCommunity: (id: string) => void
}

const CommunityContext = createContext<CommunityContextType | null>(null)

export function CommunityProvider({ children }: { children: ReactNode }) {
  const [currentId, setCurrentId] = useState(defaultCommunityId)

  const currentCommunity = communities.find((c) => c.id === currentId) ?? communities[0]

  const switchCommunity = useCallback((id: string) => {
    setCurrentId(id)
  }, [])

  return (
    <CommunityContext.Provider
      value={{
        currentCommunity,
        communities,
        switchCommunity,
      }}
    >
      {children}
    </CommunityContext.Provider>
  )
}

export function useCommunity() {
  const ctx = useContext(CommunityContext)
  if (!ctx) throw new Error("useCommunity must be used within CommunityProvider")
  return ctx
}

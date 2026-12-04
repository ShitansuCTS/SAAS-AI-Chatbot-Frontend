"use client"

import { create } from "zustand"

type UIThemeState = {
  theme: string
  setTheme: (theme: string) => void
}

export const useUIThemeStore = create<UIThemeState>((set) => ({

  // ✅ SAFE FOR SSR
  theme:
    typeof window !== "undefined"
      ? localStorage.getItem("ui-theme") || ""
      : "",

  setTheme: (theme) => {

    // ✅ browser only
    if (typeof window !== "undefined") {
      localStorage.setItem("ui-theme", theme)
    }

    set({ theme })
  },
}))
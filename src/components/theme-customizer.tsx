"use client"

import { useUIThemeStore } from "@/store/ui-theme.store"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

import { Settings, Check } from "lucide-react"

export default function ThemeCustomizer() {
  const { setTheme: setMode, resolvedTheme } = useTheme()
  const { theme, setTheme } = useUIThemeStore()

  const themes = [
    {
      id: "light",
      label: "Light",
      preview:
        "bg-gradient-to-br from-white via-gray-100 to-gray-200",
    },

    {
      id: "dark",
      label: "Dark",
      preview:
        "bg-gradient-to-br from-zinc-900 via-zinc-950 to-black",
    },

    {
      id: "semi-dark",
      label: "Semi Dark",
      preview:
        "bg-gradient-to-r from-gray-100 to-zinc-900",
    },
  ]

  return (
    <Sheet>
      {/* Trigger */}
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <SheetTrigger asChild>
              <Button
                size="icon"
                className="
                  fixed bottom-5 right-5 z-50
                  h-11 w-11 rounded-full shadow-xl
                "
              >
                <Settings className="size-5 animate-spin" />
              </Button>
            </SheetTrigger>
          </TooltipTrigger>

          <TooltipContent side="left">
            Theme Customizer
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>

      {/* Panel */}
      <SheetContent
        side="right"
        className="w-[320px] p-0"
      >
        {/* Header */}
        <SheetHeader className="border-b px-6 py-5">
          <SheetTitle className="text-left text-xl">
            Theme Customizer
          </SheetTitle>
        </SheetHeader>

        {/* Content */}
        <div className="p-6 space-y-8">

          {/* Theme Grid */}
          <div>
            <h3 className="text-sm font-medium mb-4 text-muted-foreground">
              Select Theme
            </h3>

            <div className="grid grid-cols-3 gap-4">

              {themes.map((t) => {

                const isActive =
                  (t.id === "semi-dark" &&
                    theme === "semi-dark") ||

                  (t.id === "dark" &&
                    theme === "" &&
                    resolvedTheme === "dark") ||

                  (t.id === "light" &&
                    theme === "" &&
                    resolvedTheme === "light")

                return (
                  <div
                    key={t.id}
                    onClick={() => {

                      // LIGHT
                      if (t.id === "light") {
                        setMode("light")
                        setTheme("")
                        return
                      }

                      // DARK
                      if (t.id === "dark") {
                        setMode("dark")
                        setTheme("")
                        return
                      }

                      // SEMI DARK
                      setMode("")
                      setTheme("semi-dark")
                    }}
                    className={`
                      relative h-24 rounded-2xl overflow-hidden
                      cursor-pointer border transition-all duration-200
                      hover:scale-[1.03]
                      ${isActive
                        ? "ring-2 ring-primary border-primary"
                        : "border-border"
                      }
                      ${t.preview}
                    `}
                  >
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/10" />

                    {/* Active Badge */}
                    {isActive && (
                      <div
                        className="
                          absolute right-2 top-2
                          flex h-5 w-5 items-center justify-center
                          rounded-full bg-primary text-primary-foreground
                        "
                      >
                        <Check className="h-3 w-3" />
                      </div>
                    )}

                    {/* Label */}
                    <div className="absolute inset-x-0 bottom-0 p-2">
                      <div
                        className="
                          rounded-md bg-black/40
                          px-2 py-1 text-center
                          text-[11px] font-medium text-white
                          backdrop-blur-sm
                        "
                      >
                        {t.label}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Reset */}
          <Button
            variant="default"
            className="w-full h-11 rounded-xl"
            onClick={() => {

              setTheme("")
              setMode("light")

              localStorage.removeItem("ui-theme")
            }}
          >
            Reset Theme
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
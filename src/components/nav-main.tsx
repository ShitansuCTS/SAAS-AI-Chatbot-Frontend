"use client"
import * as React from "react"

import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import Link from "next/link"

import { ChevronRight } from "lucide-react"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem,
  useSidebar,
} from "@/components/ui/sidebar"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import type { ComponentType, SVGProps } from "react"

// Parent menu items
const ITEM_CLASS =
  "h-8.5 min-h-8.5 px-2 gap-2 [&>svg:first-child]:size-5.5"

const SUB_ITEM_CLASS = "h-7 min-h-7 px-2"

const CHEVRON_CLASS =
  "ml-auto h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-90"

type NavIcon = ComponentType<SVGProps<SVGSVGElement>>

type NavItemType = {
  title: string
  url: string
  icon?: React.ReactNode
  isActive?: boolean
  items?: NavItemType[]
}

export function NavMain({
  items,
  peekExpanded = false,
}: {
  items: NavItemType[]
  peekExpanded?: boolean
}) {
  return (
    <SidebarMenu className="px-3 py-2">
      {items.map((item) => (
        <NavItem
          key={item.title}
          item={item}
          peekExpanded={peekExpanded}
        />
      ))}
    </SidebarMenu>
  )
}

function NavItem({
  item,
  peekExpanded,
}: {
  item: NavItemType
  peekExpanded: boolean
}) {
  const pathname = usePathname()
  const { isMobile, setOpenMobile, state } = useSidebar()

  const isIconCollapsed = state === "collapsed" && !isMobile
  const showDropdownFlyout = isIconCollapsed && !peekExpanded

  const closeOnMobile = () => {
    if (isMobile) setOpenMobile(false)
  }

  // Active route check
  const isActive = (url?: string) => {
    if (!url) return false

    return pathname === url || pathname.startsWith(url + "/")
  }

  // Parent active check, including nested children
  const isParentActive = (): boolean => {
    if (!item.items) return false

    return item.items.some((subItem) => {
      if (subItem.items) {
        return subItem.items.some((child) => isActive(child.url))
      }

      return isActive(subItem.url)
    })
  }

  const parentActive = isParentActive()
  const [open, setOpen] = useState(parentActive)

  useEffect(() => {
    if (parentActive) {
      setOpen(true)
    }
  }, [pathname, parentActive])

  // Single link without children
  if (!item.items) {
    return (
      <SidebarMenuItem>
        <SidebarMenuButton
          asChild
          isActive={isActive(item.url)}
          tooltip={item.title}
          className={ITEM_CLASS}
        >
          <Link href={item.url ?? "#"} onClick={closeOnMobile}>
            {item.icon}
            <span>{item.title}</span>
          </Link>
        </SidebarMenuButton>
      </SidebarMenuItem>
    )
  }

  // Collapsed desktop sidebar: show menu as a flyout
  if (showDropdownFlyout) {
    return (
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              isActive={parentActive}
              tooltip={item.title}
              className={ITEM_CLASS}
            >
              {item.icon}
              <span>{item.title}</span>
              <ChevronRight className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            side="right"
            align="start"
            sideOffset={8}
            className="min-w-48"
          >
            {item.items.map((subItem) => {
              if (subItem.items) {
                return (
                  <div key={subItem.title}>
                    <DropdownMenuSeparator />
                    <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground">
                      {subItem.title}
                    </div>

                    {subItem.items.map((child) => (
                      <DropdownMenuItem
                        key={child.title}
                        asChild
                        className="cursor-pointer"
                      >
                        <Link
                          href={child.url ?? "#"}
                          onClick={closeOnMobile}
                          data-active={isActive(child.url)}
                          className={
                            isActive(child.url)
                              ? "bg-accent text-accent-foreground"
                              : ""
                          }
                        >
                          {child.title}
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </div>
                )
              }

              return (
                <DropdownMenuItem
                  key={subItem.title}
                  asChild
                  className="cursor-pointer"
                >
                  <Link
                    href={subItem.url ?? "#"}
                    onClick={closeOnMobile}
                    data-active={isActive(subItem.url)}
                    className={
                      isActive(subItem.url)
                        ? "bg-accent text-accent-foreground"
                        : ""
                    }
                  >
                    {subItem.title}
                  </Link>
                </DropdownMenuItem>
              )
            })}
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    )
  }

  // Expanded sidebar: inline collapsible menus
  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      className="group"
    >
      <SidebarMenuItem>
        <CollapsibleTrigger asChild>
          <SidebarMenuButton
            className={`group ${ITEM_CLASS}`}
            isActive={parentActive}
          >
            {item.icon}
            <span>{item.title}</span>
            <ChevronRight className={CHEVRON_CLASS} />
          </SidebarMenuButton>
        </CollapsibleTrigger>

        <CollapsibleContent>
          <SidebarMenuSub>
            {item.items.map((subItem) => {
              const nestedActive = subItem.items?.some((child) =>
                isActive(child.url)
              ) ?? false

              if (subItem.items) {
                return (
                  <SidebarMenuSubItem key={subItem.title}>
                    <Collapsible
                      className="group"
                      defaultOpen={nestedActive}
                    >
                      <CollapsibleTrigger asChild>
                        <SidebarMenuButton
                          className={`group ${SUB_ITEM_CLASS}`}
                          isActive={nestedActive}
                        >
                          <span>{subItem.title}</span>
                          <ChevronRight className={CHEVRON_CLASS} />
                        </SidebarMenuButton>
                      </CollapsibleTrigger>

                      <CollapsibleContent>
                        <SidebarMenuSub>
                          {subItem.items.map((child) => (
                            <SidebarMenuSubItem key={child.title}>
                              <SidebarMenuButton
                                asChild
                                isActive={isActive(child.url)}
                                className={SUB_ITEM_CLASS}
                              >
                                <Link
                                  href={child.url ?? "#"}
                                  onClick={closeOnMobile}
                                >
                                  {child.title}
                                </Link>
                              </SidebarMenuButton>
                            </SidebarMenuSubItem>
                          ))}
                        </SidebarMenuSub>
                      </CollapsibleContent>
                    </Collapsible>
                  </SidebarMenuSubItem>
                )
              }

              return (
                <SidebarMenuSubItem key={subItem.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive(subItem.url)}
                    className={SUB_ITEM_CLASS}
                  >
                    <Link
                      href={subItem.url ?? "#"}
                      onClick={closeOnMobile}
                    >
                      {subItem.title}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuSubItem>
              )
            })}
          </SidebarMenuSub>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  )
}
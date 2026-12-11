"use client"

import * as React from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
} from "@/components/ui/sidebar"
import {
  BookOpen,
  ChartSine,
  UserCircle,
  CodeAlt,
  WaterDropHalf,
  File,
  Tachometer,
  Grid,
  BuildingHouse,
  MessageCircleQuestionMark,
  Lock,
  PieChartAlt2,
  Send,
  Cog,
  Bug,
  Frame,
  LocationBlank,
  HomeAlt,
  ShoppingBag,
  CircleThreeQuarter
} from "@boxicons/react"
import { Code, Database, Eye, MessageCircleQuestionMarkIcon, MonitorPlay, Plug, Settings, Users } from "lucide-react"

// nav menues
const data = {
  user: {
    name: "Alex Martin",
    email: "alex@example.com",
    avatar: "https://untitledui.com/images/avatars/madeleine-pitts",
  },
  navMain: [
    {
      title: "Sources",
      url: "#",
      icon: <Database />,
      isActive: true,
      items: [
        {
          title: "Websites URL",
          url: "/knowledge-sources/websites",
        },
        {
          title: "Files",
          url: "/knowledge-sources/files",
        },
        {
          title: "Q&A",
          url: "/knowledge-sources/qa",
        },
      ],
    },
    {
      title: "Chat",
      url: "#",
      icon: <MessageCircleQuestionMarkIcon />,
      isActive: false,
      items: [
        {
          title: "Chat History",
          url: "/chat/history",
        },
      ],
    },
    {
      title: "Leads",
      url: "#",
      icon: <Users />,
      isActive: false,
      items: [
        {
          title: "All Leads",
          url: "/leads",
        },
      ],
    },
      {
      title: "Preview",
      url: "#",
      icon: <MonitorPlay />,
      isActive: false,
      items: [
        {
          title: "Widget Preview",
          url: "/preview",
        },
      ],
    },
    {
      title: "Integrations",
      url: "#",
      icon: <Plug />,
      isActive: true,
      items: [
        {
          title: "Wordpress",
          url: "/integration/custom/",
        },
        {
          title: "Shopify",
          url: "/integration/custom/",
        },
        {
          title: "Custom",
          url: "/integration/custom/",
        },
      ],
    },
    {
      title: "Settings",
      url: "#",
      icon: <Settings />,
      isActive: true,
      items: [
        {
          title: "General Settings",
          url: "/settings/general",
        },
        {
          title: "Agent Appearance",
          url: "/settings/appearance",
        },
        {
          title: "Model Configuration",
          url: "#",
        },
      ],
    },
    {
      title: "Dashboard",
      url: "#",
      icon: (
        <HomeAlt
        />
      ),
      isActive: true,
      items: [
        {
          title: "eCommerce",
          url: "/dashboard/eCommerce",
        },
        {
          title: "Analytics",
          url: "/dashboard/analytics",
        }
      ],
    },
    {
      title: "eCommerce",
      url: "#",
      icon: (
        <ShoppingBag
        />
      ),
      items: [
        {
          title: "Product List",
          url: "/eCommerce/product-list",
        },
        {
          title: "Product Grid",
          url: "/eCommerce/product-grid",
        },
        {
          title: "Add Product",
          url: "/eCommerce/add-product",
        },
        {
          title: "Categories",
          url: "/eCommerce/categories",
        },
        {
          title: "Order List",
          url: "/eCommerce/order-list",
        },
        {
          title: "Order Details",
          url: "/eCommerce/order-details",
        },
        {
          title: "Customer List",
          url: "/eCommerce/customer-list",
        },
        {
          title: "Customer Details",
          url: "/eCommerce/customer-details",
        },
        {
          title: "Invoice",
          url: "/eCommerce/invoice",
        },
      ],
    },
    {
      title: "Widgets",
      url: "#",
      icon: (
        <Send
        />
      ),
      items: [
        {
          title: "Data Widgets",
          url: "/widgets/data",
        },
        {
          title: "Statistics Widgets",
          url: "/widgets/statistics",
        },
      ],
    },
    {
      title: "Applications",
      url: "#",
      icon: (
        <Grid
        />
      ),
      items: [
        {
          title: "Chatbox",
          url: "/applications/chatbox",
        },
        {
          title: "Calendar",
          url: "/applications/calendar",
        },
        {
          title: "File Manager",
          url: "/applications/file-manager",
        },
        {
          title: "Invoice Card",
          url: "/applications/invoice",
        },
      ],
    },
    {
      title: "UI Components",
      url: "#",
      icon: (
        <Cog
        />
      ),
      items: [
        {
          title: "Alerts",
          url: "/ui-components/alerts",
        },
        {
          title: "Accordion",
          url: "/ui-components/accordion",
        },
        {
          title: "Sooner",
          url: "/ui-components/sooner",
        },
        {
          title: "Badges",
          url: "/ui-components/badges",
        },
        {
          title: "Buttons",
          url: "/ui-components/buttons",
        },
        {
          title: "Cards",
          url: "/ui-components/cards",
        },
        {
          title: "List Groups",
          url: "/ui-components/list-groups",
        },
        {
          title: "Media Object",
          url: "/ui-components/media-object",
        },
        {
          title: "Navbars",
          url: "/ui-components/navbars",
        },
        {
          title: "Progress",
          url: "/ui-components/progressbars",
        },
        {
          title: "Spinners",
          url: "/ui-components/spinners",
        },
      ],
    },
    {
      title: "Forms",
      url: "#",
      icon: (
        <File
        />
      ),
      items: [
        {
          title: "Basic Inputs",
          url: "/forms/basic-inputs",
        },
        {
          title: "Input Groups",
          url: "/forms/input-groups",
        },
        {
          title: "Radio & Checkboxes",
          url: "/forms/checkboxes-radios",
        },
        {
          title: "Form Layouts",
          url: "/forms/form-layouts",
        },
        {
          title: "Form Wizard",
          url: "/forms/form-wizard",
        },
        {
          title: "Text Editor",
          url: "/forms/text-editor",
        },
        {
          title: "File Upload",
          url: "/forms/file-upload",
        },
        {
          title: "Date Pickers",
          url: "/forms/date-pickers",
        },
        {
          title: "Select",
          url: "/forms/select",
        },
        {
          title: "Form Repeat",
          url: "/forms/form-repeat",
        },
      ],
    },
    {
      title: "Tables",
      url: "#",
      icon: (<Grid />),
      items: [
        { title: "Basic Tables", url: "/tables/basic-tables" },
        { title: "Data Tables", url: "/tables/data-tables" },
        { title: "Advanced Tables", url: "/tables/advance-tables" },
      ],
    },
    {
      title: "Icons",
      url: "#",
      icon: (<WaterDropHalf />),
      items: [
        { title: "Boxicons", url: "/icons/boxicons" },
        { title: "Bootstrap", url: "/icons/bootstrap" },
        { title: "Lucide", url: "/icons/lucide" },
      ],
    },
    // {
    //   title: "Pricing",
    //   url: "/pricing-tables",
    //   icon: (< LocationBlank />),
    // },
    // {
    //   title: "Authentication",
    //   url: "#",
    //   icon: (<Lock />),
    //   items: [
    //     {
    //       title: "Basic",
    //       url: "#",
    //       items: [
    //         { title: "Login", url: "/auth/basic/login" },
    //         { title: "Register", url: "/auth/basic/register" },
    //         { title: "Verify Email", url: "/auth/basic/verify-email" },
    //         { title: "Forgot Password", url: "/auth/basic/forgot-password" },
    //         { title: "New Password", url: "/auth/basic/reset-password" },
    //         { title: "Reset Success", url: "/auth/basic/password-success" },
    //       ],
    //     },
    //     {
    //       title: "Cover",
    //       url: "#",
    //       items: [
    //         { title: "Login", url: "/auth/cover/login" },
    //         { title: "Register", url: "/auth/cover/register" },
    //         { title: "Verify Email", url: "/auth/cover/verify-email" },
    //         { title: "Forgot Password", url: "/auth/cover/forgot-password" },
    //         { title: "New Password", url: "/auth/cover/reset-password" },
    //         { title: "Reset Success", url: "/auth/cover/password-success" },
    //       ],
    //     },
    //   ],
    // },
    // {
    //   title: "Accounts",
    //   url: "#",
    //   icon: (<Bug />),
    //   items: [
    //     { title: "Profile", url: "/account/profile" },
    //     { title: "Edit Profile", url: "/account/edit-profile" },
    //     { title: "Password Setting", url: "/account/password-setting" },
    //     { title: "Noitifications", url: "/account/notifications" },
    //   ],
    // },
    // {
    //   title: "Charts",
    //   url: "#",
    //   icon: (<ChartSine />),
    //   items: [
    //     { title: "ReCharts", url: "/charts/recharts" },
    //     { title: "Apex Charts", url: "/charts/apexcharts" },
    //   ],
    // },
    // {
    //   title: "Documentation",
    //   url: "/docs",
    //   icon: (<Tachometer />),
    // },
    // {
    //   title: "FAQ",
    //   url: "/faq",
    //   icon: (<BookOpen />),
    // },
    // {
    //   title: "Error Pages",
    //   url: "#",
    //   icon: (<PieChartAlt2 />),
    //   items: [
    //     { title: "404 Not Found", url: "/error/error-404" },
    //     { title: "500 Server Error", url: "/error/error-500" },
    //     { title: "coming soon", url: "/error/coming-soon" },
    //   ],
    // },
  ],
  navSecondary: [
    {
      title: "Support",
      url: "#",
      icon: (
        <UserCircle
        />
      ),
    },
    {
      title: "Feedback",
      url: "#",
      icon: (
        <BuildingHouse
        />
      ),
    },
  ],
  projects: [
    {
      name: "Design Engineering",
      url: "#",
      icon: (
        <CodeAlt
        />
      ),
    },
    {
      name: "Sales & Marketing",
      url: "#",
      icon: (
        <MessageCircleQuestionMark
        />
      ),
    },
    {
      name: "Travel",
      url: "#",
      icon: (
        <Frame
        />
      ),
    },
  ],
}

type AppSidebarProps = React.ComponentProps<typeof Sidebar> & {
  onHoverChange?: (hovered: boolean) => void
}

export function AppSidebar({
  onHoverChange,
  ...props
}: AppSidebarProps) {
  const [hovered, setHovered] = React.useState(false)

  const handleMouseEnter = () => {
    setHovered(true)
    onHoverChange?.(true)
  }

  const handleMouseLeave = () => {
    setHovered(false)
    onHoverChange?.(false)
  }

  return (
    <Sidebar
      collapsible="icon"
      peekExpanded={hovered}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...props}
      className="z-50 overflow-hidden"
    >
      <SidebarHeader className="h-16 justify-center border-0 px-2 group-data-[collapsible=icon]:px-0 bg-card">
        <div className="flex items-center gap-2 px-2 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:gap-0 group-data-[collapsible=icon]:px-0">
          <div className="flex aspect-square size-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
            <CircleThreeQuarter className="size-4" />
          </div>

          <div className="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
            <span className="truncate font-medium">Syndron UI</span>
            <span className="truncate text-xs">Next.js Admin</span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="overflow-hidden bg-card">
        <ScrollArea className="h-full">
          <div className="flex min-h-full flex-col">
            <NavMain
              items={data.navMain}
              peekExpanded={hovered}
            />

            <NavSecondary
              items={data.navSecondary}
              className="mt-auto px-3 pb-3"
            />
          </div>
        </ScrollArea>
      </SidebarContent>
    </Sidebar>
  )
}
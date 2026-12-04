"use client"

import { Suspense, lazy } from "react"
import { DollarSign, Loader2, PackageCheck, Repeat, Target } from "lucide-react"

// Keeps the loader visible for at least `ms`. Demo only: set ms = 0 for production.
const withDelay = <T,>(promise: Promise<T>, ms = 800) =>
  Promise.all([promise, new Promise((r) => setTimeout(r, ms))]).then(([m]) => m)

const SocialStatsCard = lazy(() => withDelay(import("./SocialStatsCard")))
const WebsiteAnalytics = lazy(() => withDelay(import("./WebsiteAnalytics")))
const TicketSupport = lazy(() => withDelay(import("./TicketSupport")))
const AreaStatsCard = lazy(() => withDelay(import("./AreaStatsCard")))
const DeviceViewStatusCard = lazy(() => withDelay(import("./DeviceViewStatusCard")))
const NewCustomersCard = lazy(() => withDelay(import("./NewCustomersCard")))
const NewVsOldVisitors = lazy(() => withDelay(import("./NewVsOldVisitors")))
const ProgressStatCard = lazy(() => withDelay(import("./ProgressStatCard")))
const TotalSessionsCard = lazy(() => withDelay(import("./TotalSessionsCard")))
const TopTrafficChannelsCard = lazy(() => withDelay(import("./TopTrafficChannelsCard")))
const VisitorsSalesCard = lazy(() => withDelay(import("./VisitorsSalesCard")))
const VisitorsSalesStackedCard = lazy(() => withDelay(import("./VisitorsSalesStackedCard")))
const WebsiteVisitorsCard = lazy(() => withDelay(import("./WebsiteVisitorsCard")))
const RadialStatCard = lazy(() => withDelay(import("./RadialStatCard")))
const ConversionRateCard = lazy(() => withDelay(import("./ConversionRateCard")))
const RevenueChartCard = lazy(() => withDelay(import("./RevenueChartCard")))
const VisitorsChartCard = lazy(() => withDelay(import("./VisitorsChartCard")))
const TotalOrdersCard = lazy(() => withDelay(import("./TotalOrdersCard")))
const TotalRevenueCard = lazy(() => withDelay(import("./TotalRevenueCard")))
const VisitorsCard = lazy(() => withDelay(import("./VisitorsCard")))

function CardLoader({ height = 250 }: { height?: number }) {
  return (
    <div
      className="flex w-full items-center justify-center rounded-xl border bg-card shadow-sm"
      style={{ minHeight: height }}
    >
      <div className="flex flex-col items-center gap-3 text-sm text-muted-foreground">
        <Loader2 className="size-8 animate-spin text-primary" />
        Loading...
      </div>
    </div>
  )
}

export default function Page() {
  return (
    <div className="data-widgets-page">
      {/* Top Grid */}
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-4">
          <Suspense fallback={<CardLoader height={260} />}>
            <TopTrafficChannelsCard />
          </Suspense>
        </div>

        <div className="col-span-12 lg:col-span-6 xl:col-span-4">
          <Suspense fallback={<CardLoader height={260} />}>
            <NewVsOldVisitors />
          </Suspense>
        </div>

        <div className="col-span-12 lg:col-span-6 xl:col-span-4">
          <Suspense fallback={<CardLoader height={260} />}>
            <TicketSupport />
          </Suspense>
        </div>

        <div className="col-span-12 space-y-6 xl:col-span-4">
          <Suspense fallback={<CardLoader height={180} />}>
            <DeviceViewStatusCard />
          </Suspense>

          <Suspense fallback={<CardLoader height={140} />}>
            <ProgressStatCard
              title="Total sessions"
              value="789"
              progress={68}
              badgeText="12% remaining"
              variant="info"
            />
          </Suspense>
        </div>

        <div className="col-span-12 xl:col-span-8">
          <Suspense fallback={<CardLoader height={320} />}>
            <VisitorsSalesCard />
          </Suspense>
        </div>

        <div className="col-span-12">
          <Suspense fallback={<CardLoader height={350} />}>
            <VisitorsSalesStackedCard />
          </Suspense>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Suspense fallback={<CardLoader height={180} />}>
          <WebsiteVisitorsCard />
        </Suspense>

        <Suspense fallback={<CardLoader height={180} />}>
          <NewCustomersCard />
        </Suspense>

        <Suspense fallback={<CardLoader height={180} />}>
          <TotalSessionsCard />
        </Suspense>

        <Suspense fallback={<CardLoader height={180} />}>
          <AreaStatsCard />
        </Suspense>
      </div>

      {/* Revenue and Visitors Charts */}
      <div className="mt-6 grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-3">
          <Suspense fallback={<CardLoader height={220} />}>
            <RevenueChartCard />
          </Suspense>
        </div>

        <div className="col-span-12 xl:col-span-3">
          <Suspense fallback={<CardLoader height={220} />}>
            <VisitorsChartCard />
          </Suspense>
        </div>

        <div className="col-span-12 xl:col-span-6">
          <Suspense fallback={<CardLoader height={220} />}>
            <TotalRevenueCard />
          </Suspense>
        </div>
      </div>

      {/* Radial Stats */}
      <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <Suspense fallback={<CardLoader height={380} />}>
          <RadialStatCard
            title="Monthly Revenue"
            value={78}
            valueSuffix="%"
            label="of $60k goal"
            trend="up"
            trendValue="12.5%"
            icon={DollarSign}
            color="#3b82f6"
          />
        </Suspense>

        <Suspense fallback={<CardLoader height={380} />}>
          <RadialStatCard
            title="Orders Fulfilled"
            value={2852}
            max={3100}
            label="of 3,100 orders"
            trend="up"
            trendValue="4.3%"
            icon={PackageCheck}
            color="#10b981"
          />
        </Suspense>

        <Suspense fallback={<CardLoader height={380} />}>
          <RadialStatCard
            title="Customer Retention"
            subtitle="Last 90 days"
            value={64}
            valueSuffix="%"
            label="returning buyers"
            trend="down"
            trendValue="2.1%"
            icon={Repeat}
            color="#f43f5e"
          />
        </Suspense>

        <Suspense fallback={<CardLoader height={380} />}>
          <RadialStatCard
            title="Conversion Goal"
            value={2.6}
            max={5}
            valueSuffix="%"
            label="of 5% target"
            trend="up"
            trendValue="0.8%"
            icon={Target}
            color="#8b5cf6"
          />
        </Suspense>
      </div>

      {/* Social Stats and Website Analytics */}
      <div className="mt-6 grid grid-cols-12 gap-6">
        <div className="col-span-12 md:col-span-6 lg:col-span-4">
          <Suspense fallback={<CardLoader height={220} />}>
            <SocialStatsCard />
          </Suspense>
        </div>

        <div className="col-span-12 md:col-span-6 lg:col-span-8">
          <Suspense fallback={<CardLoader height={220} />}>
            <WebsiteAnalytics />
          </Suspense>
        </div>
      </div>

      {/* Top Stats */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        <Suspense fallback={<CardLoader height={160} />}>
          <TotalOrdersCard />
        </Suspense>

        <Suspense fallback={<CardLoader height={160} />}>
          <VisitorsCard />
        </Suspense>

        <Suspense fallback={<CardLoader height={160} />}>
          <ConversionRateCard />
        </Suspense>
      </div>
    </div>
  )
}
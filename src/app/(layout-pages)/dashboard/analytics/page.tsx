"use client"

import { Suspense, lazy } from "react"
import { Loader2 } from "lucide-react"

// Keep the loader visible for at least 800ms (demo/template only)
const withDelay = <T,>(promise: Promise<T>, ms = 800) =>
  Promise.all([
    promise,
    new Promise<void>((resolve) => setTimeout(resolve, ms)),
  ]).then(([module]) => module)

// Lazy imports with loading delay
const RevenueChartCard = lazy(() => withDelay(import("./revenue-chart-card")))
const OrderFulfillmentWidget = lazy(() => withDelay(import("./order-fulfillment-widget")))
const VisitorsChartCard = lazy(() => withDelay(import("./visitors-chart-card")))
const AnalyticsOverview = lazy(() => withDelay(import("./analytics-overview")))
const ConversionRateChart = lazy(() => withDelay(import("./conversion-rate-chart")))
const ActiveUsersChart = lazy(() => withDelay(import("./active-users-chart")))
const TrafficSourcesChart = lazy(() => withDelay(import("./TrafficSourcesChart")))
const SessionsDeviceChart = lazy(() => withDelay(import("./sessions-device-chart")))
const BrowserPerformance = lazy(() => withDelay(import("./browser-performance")))
const VisitorsAnalytics = lazy(() => withDelay(import("./VisitorsAnalytics")))
const DeviceTypeStats = lazy(() => withDelay(import("./device-type-stats")))
const TrafficTable = lazy(() => withDelay(import("./TrafficTable")))
const SocialTrafficCard = lazy(() => withDelay(import("./SocialTrafficCard")))

// Loader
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
    <div className="dashboard-analytics">
      <div className="grid grid-cols-12 gap-6">
        {/* Analytics Overview */}
        <div className="col-span-12">
          <Suspense fallback={<CardLoader height={300} />}>
            <AnalyticsOverview />
          </Suspense>
        </div>

        {/* Order Fulfillment + KPI Cards */}
        <div className="col-span-12 flex xl:col-span-5">
          <Suspense fallback={<CardLoader height={300} />}>
            <OrderFulfillmentWidget />
          </Suspense>
        </div>

        <div className="col-span-12 flex xl:col-span-7">
          <div className="grid w-full grid-cols-12 gap-6">
            <div className="col-span-12 flex lg:col-span-6">
              <Suspense fallback={<CardLoader height={220} />}>
                <div className="h-full w-full">
                  <ConversionRateChart />
                </div>
              </Suspense>
            </div>

            <div className="col-span-12 flex lg:col-span-6">
              <Suspense fallback={<CardLoader height={220} />}>
                <div className="h-full w-full">
                  <ActiveUsersChart />
                </div>
              </Suspense>
            </div>

            <div className="col-span-12 flex lg:col-span-6">
              <Suspense fallback={<CardLoader height={220} />}>
                <div className="h-full w-full">
                  <RevenueChartCard />
                </div>
              </Suspense>
            </div>

            <div className="col-span-12 flex lg:col-span-6">
              <Suspense fallback={<CardLoader height={220} />}>
                <div className="h-full w-full">
                  <VisitorsChartCard />
                </div>
              </Suspense>
            </div>
          </div>
        </div>

        {/* Traffic Sources + Device Sessions */}
        <div className="col-span-12 flex xl:col-span-8">
          <Suspense fallback={<CardLoader height={300} />}>
            <TrafficSourcesChart />
          </Suspense>
        </div>

        <div className="col-span-12 flex xl:col-span-4">
          <Suspense fallback={<CardLoader height={300} />}>
            <SessionsDeviceChart />
          </Suspense>
        </div>

        {/* Visitor, Browser and Device Analytics */}
        <div className="col-span-12 flex lg:col-span-6 xl:col-span-4">
          <Suspense fallback={<CardLoader height={250} />}>
            <VisitorsAnalytics />
          </Suspense>
        </div>

        <div className="col-span-12 flex lg:col-span-6 xl:col-span-4">
          <Suspense fallback={<CardLoader height={250} />}>
            <BrowserPerformance />
          </Suspense>
        </div>

        <div className="col-span-12 flex xl:col-span-4">
          <Suspense fallback={<CardLoader height={250} />}>
            <DeviceTypeStats />
          </Suspense>
        </div>

        {/* Traffic Table + Social Traffic */}
        <div className="col-span-12 flex xl:col-span-8">
          <Suspense fallback={<CardLoader height={380} />}>
            <TrafficTable />
          </Suspense>
        </div>

        <div className="col-span-12 flex xl:col-span-4">
          <Suspense fallback={<CardLoader height={280} />}>
            <SocialTrafficCard />
          </Suspense>
        </div>
      </div>
    </div>
  )
}
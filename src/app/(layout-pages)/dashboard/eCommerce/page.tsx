"use client"

import { Suspense, lazy } from "react"
import { Loader2 } from "lucide-react"

// Keeps the loader on screen for at least `ms` so it is actually visible.
// Demo/template only: remove (or set ms = 0) for production.
const withDelay = <T,>(promise: Promise<T>, ms = 800) =>
  Promise.all([promise, new Promise((r) => setTimeout(r, ms))]).then(([m]) => m)

const SalesOverviewCard = lazy(() => withDelay(import("./SalesOverviewCard")))
const RecentPaymentCard = lazy(() => withDelay(import("./RecentPaymentCard")))
const SalesByCountriesCard = lazy(() => withDelay(import("./SalesByCountriesCard")))
const OrderStatus = lazy(() => withDelay(import("./OrderStatus")))
const TopProductsTable = lazy(() => withDelay(import("./top-products-table")))
const TopCategoriesCard = lazy(() => withDelay(import("./TopCategoriesCard")))
const WelcomeBanner = lazy(() => withDelay(import("./welcome-banner")))
const TrafficReferralsCard = lazy(() => withDelay(import("./TrafficReferralsCard")))
const RecentOrdersTable = lazy(() => withDelay(import("./RecentOrdersTable")))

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
    <div className="ecommerce-dashboard">
      {/* Welcome banner */}
      <Suspense fallback={<CardLoader height={160} />}>
        <WelcomeBanner />
      </Suspense>

      {/* Dashboard grid */}
      <div className="mt-6 grid grid-cols-12 gap-6">
        <div className="col-span-12 flex xl:col-span-8">
          <Suspense fallback={<CardLoader height={350} />}>
            <TopProductsTable />
          </Suspense>
        </div>

        <div className="col-span-12 flex xl:col-span-4">
          <Suspense fallback={<CardLoader height={260} />}>
            <OrderStatus />
          </Suspense>
        </div>

        <div className="col-span-12 flex lg:col-span-6 xl:col-span-4">
          <Suspense fallback={<CardLoader height={260} />}>
            <RecentPaymentCard />
          </Suspense>
        </div>

        <div className="col-span-12 flex lg:col-span-6 xl:col-span-4">
          <Suspense fallback={<CardLoader height={260} />}>
            <SalesByCountriesCard />
          </Suspense>
        </div>

        <div className="col-span-12 flex lg:col-span-12 xl:col-span-4">
          <Suspense fallback={<CardLoader height={260} />}>
            <TrafficReferralsCard />
          </Suspense>
        </div>

        <div className="col-span-12 flex xl:col-span-8">
          <Suspense fallback={<CardLoader height={400} />}>
            <SalesOverviewCard />
          </Suspense>
        </div>

        <div className="col-span-12 flex xl:col-span-4">
          <Suspense fallback={<CardLoader height={300} />}>
            <TopCategoriesCard />
          </Suspense>
        </div>

        <div className="col-span-12 flex xl:col-span-12">
          <Suspense fallback={<CardLoader height={300} />}>
            <RecentOrdersTable />
          </Suspense>
        </div>
      </div>
    </div>
  )
}
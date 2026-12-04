"use client"

import { Suspense, lazy, } from "react"
import {
  CreditCard,
  ShoppingCart,
  Users,
  ShoppingBag,
  Wallet,
  Box,
  Loader2,
  DollarSign,
  Percent
} from "lucide-react"
import SalesMetricCards from "./sales-metric-cards"
import WelcomeBanner2 from "./welcome-banner-2"
import { KpiStrip } from "./kpi-strip"

// Lazy imports
const StatCardWidgets = lazy(() => import("./stat-card-widgets"))
const ProgressWidget = lazy(() => import("./progress-widget"))
const ProjectProgressCard = lazy(() => import("./ProjectProgressCard"))
const ColorStatCard = lazy(() => import("./ColorStatCard"))

const RecentOrdersCard = lazy(() =>
  import("../../dashboard/eCommerce/RecentPaymentCard")
)
const SalesByCountriesCard = lazy(() =>
  import("../../dashboard/eCommerce/SalesByCountriesCard")
)
const PopularProductsCard = lazy(() =>
  import("../../dashboard/eCommerce/TopCategoriesCard")
)
const TransactionsCard = lazy(() => import("./TransactionsCard"))
const RecentOrdersTable = lazy(() =>
  import("../../dashboard/eCommerce/RecentOrdersTable")
)

// Skeleton
function CardSkeleton({ height = 200 }: { height?: number }) {
  return (
    <div
      className="w-full animate-pulse rounded-xl bg-muted"
      style={{ height }}
    />
  )
}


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
    <div className="data-widgets-page space-y-6">

      {/* Simple Stats */}
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <StatCardWidgets
          title="Total Revenue"
          value="$48,290"
          icon={DollarSign}
          change="12.5%"
          trend="up"
          color="green"
        />
        <StatCardWidgets
          title="Total Orders"
          value="2,845"
          icon={ShoppingCart}
          change="8.2%"
          trend="up"
          color="blue"
        />
        <StatCardWidgets
          title="New Customers"
          value="1,236"
          icon={Users}
          change="3.1%"
          trend="down"
          color="purple"
        />
        <StatCardWidgets
          title="Conversion Rate"
          value="5.2%"
          icon={Percent}
          change="0.8%"
          trend="up"
          color="orange"
        />
      </div>

       <WelcomeBanner2/>
       <SalesMetricCards/>
       <KpiStrip/>
       
      {/* Icon Stats */}
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <Suspense fallback={<CardLoader height={160} />}>
          <ProgressWidget
            title="Customers"
            value="8.549k"
            icon={Users}
            color="cyan"
            progress={72}
            progressLabel="of monthly goal"
            change="12.5%"
            trend="up"
          />
        </Suspense>

        <Suspense fallback={<CardLoader height={160} />}>
          <ProgressWidget
            title="Products"
            value="1.423k"
            icon={ShoppingCart}
            color="rose"
            progress={48}
            progressLabel="of stock target"
            change="3.2%"
            trend="down"
          />
        </Suspense>

        <Suspense fallback={<CardLoader height={160} />}>
          <ProgressWidget
            title="Revenue"
            value="₹1.423k"
            icon={CreditCard}
            color="blue"
            progress={86}
            progressLabel="of revenue goal"
            change="18.4%"
            trend="up"
          />
        </Suspense>

        <Suspense fallback={<CardLoader height={160} />}>
          <ProgressWidget
            title="Orders"
            value="8,967"
            icon={ShoppingBag}
            color="green"
            progress={64}
            progressLabel="of order target"
            change="6.7%"
            trend="up"
          />
        </Suspense>
      </div>

      {/* Progress Cards */}
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        <Suspense fallback={<CardSkeleton height={200} />}>
          <ProjectProgressCard
            title="Mobile App Design"
            name="Hira R."
            role="UX/UI Designer"
            avatar="https://i.pravatar.cc/100?img=1"
            progress={75}
            progressColor="bg-green-500"
          />
        </Suspense>

        <Suspense fallback={<CardSkeleton height={200} />}>
          <ProjectProgressCard
            title="eCommerce Website"
            name="Alex M."
            role="Frontend Developer"
            avatar="https://i.pravatar.cc/100?img=2"
            progress={62}
            progressColor="bg-yellow-500"
          />
        </Suspense>

        <Suspense fallback={<CardSkeleton height={200} />}>
          <ProjectProgressCard
            title="Admin Dashboard"
            name="Sophia L."
            role="Product Manager"
            avatar="https://i.pravatar.cc/100?img=3"
            progress={38}
            progressColor="bg-red-500"
          />
        </Suspense>
      </div>

      {/* Color Stats */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
        <Suspense fallback={<CardSkeleton height={160} />}>
          <ColorStatCard
            title="Total Orders"
            subtitle="All Regions"
            value="8,542"
            trendText="+3.5% since last month"
            icon={ShoppingBag}
            iconColor="text-emerald-600"
          />
        </Suspense>

        <Suspense fallback={<CardSkeleton height={160} />}>
          <ColorStatCard
            title="Total Revenue"
            subtitle="This Quarter"
            value="$23,456"
            trendText="+8.5% since last month"
            icon={Wallet}
            cardClassName="bg-blue-600 text-white border-blue-500/30"
            iconColor="text-white"
            textClassName="text-white"
          />
        </Suspense>

        <Suspense fallback={<CardSkeleton height={160} />}>
          <ColorStatCard
            title="Total Customers"
            subtitle="Worldwide"
            value="5,678"
            trendText="-2.5% since last month"
            icon={Users}
            iconColor="text-rose-600"
          />
        </Suspense>

        <Suspense fallback={<CardSkeleton height={160} />}>
          <ColorStatCard
            title="Total Products"
            subtitle="Inventory"
            value="1,234"
            trendText="+5.0% since last month"
            icon={Box}
            cardClassName="bg-rose-500 text-white border-rose-500/30"
            iconColor="text-white"
            textClassName="text-white"
          />
        </Suspense>

        <Suspense fallback={<CardSkeleton height={160} />}>
          <ColorStatCard
            title="Active Shoppers"
            subtitle="Live Now"
            value="179"
            trendText="44% today"
            icon={Users}
            cardClassName="bg-yellow-50 border border-yellow-400 text-yellow-900"
            iconColor="text-yellow-600"
            showMenu={false}
          />
        </Suspense>
      </div>

      {/* Heavy Components */}
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-6 2xl:col-span-4">
          <Suspense fallback={<CardSkeleton height={300} />}>
            <RecentOrdersCard />
          </Suspense>
        </div>

        <div className="col-span-12 lg:col-span-6 2xl:col-span-4">
          <Suspense fallback={<CardSkeleton height={300} />}>
            <SalesByCountriesCard />
          </Suspense>
        </div>

        <div className="col-span-12 lg:col-span-6 2xl:col-span-4">
          <Suspense fallback={<CardSkeleton height={300} />}>
            <TransactionsCard />
          </Suspense>
        </div>

        <div className="col-span-12 flex lg:col-span-6 2xl:col-span-4">
          <Suspense fallback={<CardSkeleton height={300} />}>
            <PopularProductsCard />
          </Suspense>
        </div>

        <div className="col-span-12 flex 2xl:col-span-8">
          <Suspense fallback={<CardSkeleton height={400} />}>
            <RecentOrdersTable />
          </Suspense>
        </div>
      </div>
    </div>
  )
}
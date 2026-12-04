"use client"

import { ChartArea, ChartColumn, ChartLine, RotateCcw } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  CHANNELS,
  DEVICES,
  type Channel,
  type ChartType,
  type Device,
  type Granularity,
} from "./analytics-data"

type Props = {
  channel: Channel
  device: Device
  granularity: Granularity
  chartType: ChartType
  compare: boolean
  onChannelChange: (v: Channel) => void
  onDeviceChange: (v: Device) => void
  onGranularityChange: (v: Granularity) => void
  onChartTypeChange: (v: ChartType) => void
  onCompareChange: (v: boolean) => void
  onReset: () => void
}

export default function AnalyticsFilters({
  channel,
  device,
  granularity,
  chartType,
  compare,
  onChannelChange,
  onDeviceChange,
  onGranularityChange,
  onChartTypeChange,
  onCompareChange,
  onReset,
}: Props) {
  return (
    <div className="flex flex-wrap items-end gap-x-4 gap-y-3 border-b px-6 py-4">
      <div className="grid gap-1.5">
        <Label className="text-xs text-muted-foreground">Channel</Label>
        <Select value={channel} onValueChange={(v) => onChannelChange(v as Channel)}>
          <SelectTrigger size="sm" className="w-[160px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {CHANNELS.map((c) => (
              <SelectItem key={c.value} value={c.value}>
                {c.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-1.5">
        <Label className="text-xs text-muted-foreground">Device</Label>
        <Select value={device} onValueChange={(v) => onDeviceChange(v as Device)}>
          <SelectTrigger size="sm" className="w-[140px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {DEVICES.map((d) => (
              <SelectItem key={d.value} value={d.value}>
                {d.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-1.5">
        <Label className="text-xs text-muted-foreground">Group by</Label>
        <ToggleGroup
          type="single"
          variant="outline"
          size="sm"
          value={granularity}
          onValueChange={(v) => v && onGranularityChange(v as Granularity)}
        >
          <ToggleGroupItem value="day">Day</ToggleGroupItem>
          <ToggleGroupItem value="week">Week</ToggleGroupItem>
          <ToggleGroupItem value="month">Month</ToggleGroupItem>
        </ToggleGroup>
      </div>

      <div className="grid gap-1.5">
        <Label className="text-xs text-muted-foreground">Chart</Label>
        <ToggleGroup
          type="single"
          variant="outline"
          size="sm"
          value={chartType}
          onValueChange={(v) => v && onChartTypeChange(v as ChartType)}
        >
          <ToggleGroupItem value="area" aria-label="Area chart">
            <ChartArea className="size-4" />
          </ToggleGroupItem>
          <ToggleGroupItem value="bar" aria-label="Bar chart">
            <ChartColumn className="size-4" />
          </ToggleGroupItem>
          <ToggleGroupItem value="line" aria-label="Line chart">
            <ChartLine className="size-4" />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      <div className="ml-auto flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Switch id="compare" checked={compare} onCheckedChange={onCompareChange} />
          <Label htmlFor="compare" className="text-sm font-normal">
            Compare to previous period
          </Label>
        </div>
        <Button variant="ghost" size="sm" onClick={onReset} className="gap-1.5">
          <RotateCcw className="size-3.5" />
          Reset
        </Button>
      </div>
    </div>
  )
}

import * as ToggleGroupPrimitive from '@radix-ui/react-toggle-group'
import { cn } from '@/lib/utils'

function ToggleGroup({ className, ...props }) {
  return <ToggleGroupPrimitive.Root data-slot="toggle-group" className={cn('flex w-fit items-center gap-2', className)} {...props} />
}

function ToggleGroupItem({ className, ...props }) {
  return (
    <ToggleGroupPrimitive.Item data-slot="toggle-group-item"
      className={cn('inline-flex h-9 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border bg-background px-4 text-sm font-medium shadow-xs outline-none transition hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground', className)}
      {...props} />
  )
}

export { ToggleGroup, ToggleGroupItem }

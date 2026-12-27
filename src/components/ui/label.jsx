import * as LabelPrimitive from '@radix-ui/react-label'
import { cn } from '@/lib/utils'

function Label({ className, ...props }) {
  return <LabelPrimitive.Root data-slot="label" className={cn('flex select-none items-center gap-2 text-sm font-medium leading-none', className)} {...props} />
}

export { Label }

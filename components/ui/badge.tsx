import { cn } from "@/lib/utils";
export function Badge({className,...p}:React.HTMLAttributes<HTMLSpanElement>){ return <span className={cn("inline-flex items-center gap-1 rounded-full bg-forest-900/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur",className)} {...p}/>; }
export function Skeleton({className,...p}:React.HTMLAttributes<HTMLDivElement>){ return <div className={cn("animate-pulse rounded-xl bg-stone-200 dark:bg-stone-800",className)} {...p}/>; }

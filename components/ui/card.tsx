import * as React from "react"; import { cn } from "@/lib/utils";
export const Card=React.forwardRef<HTMLDivElement,React.HTMLAttributes<HTMLDivElement>>(({className,...p},r)=><div ref={r} className={cn("rounded-2xl border bg-white text-stone-900 shadow-card dark:bg-stone-900 dark:text-stone-100 dark:border-stone-800",className)} {...p}/>); Card.displayName="Card";
export const CardHeader=({className,...p}:React.HTMLAttributes<HTMLDivElement>)=><div className={cn("flex flex-col space-y-1.5 p-6",className)} {...p}/>;
export const CardTitle=({className,...p}:React.HTMLAttributes<HTMLHeadingElement>)=><h3 className={cn("font-display text-xl font-bold leading-tight",className)} {...p}/>;
export const CardContent=({className,...p}:React.HTMLAttributes<HTMLDivElement>)=><div className={cn("p-6 pt-0",className)} {...p}/>;

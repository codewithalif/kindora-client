"use client";
import * as React from "react"; import * as D from "@radix-ui/react-dialog"; import { X } from "lucide-react"; import { cn } from "@/lib/utils";
export const Dialog=D.Root; export const DialogTrigger=D.Trigger; export const DialogClose=D.Close; export const DialogTitle=D.Title; export const DialogDescription=D.Description;
export function DialogContent({className,children,...p}:React.ComponentProps<typeof D.Content>){
  return <D.Portal><D.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0"/><D.Content className={cn("fixed left-1/2 top-1/2 z-50 w-[calc(100vw-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-6 shadow-soft dark:bg-stone-900",className)} {...p}>{children}<D.Close className="absolute right-4 top-4 rounded-full p-1 hover:bg-stone-100 dark:hover:bg-stone-800"><X className="size-4"/></D.Close></D.Content></D.Portal>;
}

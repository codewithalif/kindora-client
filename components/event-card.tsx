import Image from "next/image"; import Link from "next/link"; import { CalendarDays,MapPin,Users,ArrowRight } from "lucide-react";
import type { KindoraEvent } from "@/lib/utils"; import { fmtDate } from "@/lib/utils"; import { Badge } from "./ui/badge"; import { Button } from "./ui/button";
const imgFallback="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=80";
export function EventCard({event}:{event:KindoraEvent}){
  return <article className="group overflow-hidden rounded-2xl border bg-white shadow-card transition hover:-translate-y-1 hover:shadow-soft dark:bg-stone-900 dark:border-stone-800">
    <div className="relative h-48 overflow-hidden">
      <Image src={event.thumbnail||imgFallback} alt={event.title} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition duration-500 group-hover:scale-105" unoptimized />
      <Badge className="absolute left-3 top-3">{event.type}</Badge>
    </div>
    <div className="p-5">
      <h3 className="font-display text-lg font-bold leading-snug line-clamp-2">{event.title}</h3>
      <p className="mt-2 line-clamp-2 text-sm text-stone-500 dark:text-stone-400">{event.description}</p>
      <div className="mt-4 space-y-1.5 text-sm text-stone-600 dark:text-stone-300">
        <p className="flex items-center gap-2"><CalendarDays className="size-4 text-forest-600"/>{fmtDate(event.date)}</p>
        <p className="flex items-center gap-2"><MapPin className="size-4 text-forest-600"/>{event.location}</p>
        <p className="flex items-center gap-2"><Users className="size-4 text-forest-600"/>{event.volunteerCount} volunteers joined</p>
      </div>
      <Button asChild variant="ember" className="mt-5 w-full"><Link href={`/events/${event._id}`}>View details <ArrowRight/></Link></Button>
    </div></article>;
}
export function EventCardSkeleton(){ return <div className="overflow-hidden rounded-2xl border bg-white dark:bg-stone-900 dark:border-stone-800"><div className="h-48 animate-pulse bg-stone-200 dark:bg-stone-800"/><div className="space-y-3 p-5">{[1,2,3].map(i=><div key={i} className="h-4 animate-pulse rounded bg-stone-200 dark:bg-stone-800"/>)}</div></div>; }

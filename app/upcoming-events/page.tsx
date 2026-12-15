"use client";
import { useEffect,useState } from "react"; import { Search } from "lucide-react";
import { apiGet } from "@/lib/api"; import { TYPES, type KindoraEvent } from "@/lib/utils";
import { EventCard,EventCardSkeleton } from "@/components/event-card"; import { Input,Select } from "@/components/ui/input"; import { EmptyState,ErrorState } from "@/components/empty-state";
export default function UpcomingEvents(){
  const [events,setEvents]=useState<KindoraEvent[]|null>(null); const [err,setErr]=useState(""); const [search,setSearch]=useState(""); const [type,setType]=useState("");
  const load=()=>{ setEvents(null); setErr(""); const q=new URLSearchParams({...(search&&{search}),...(type&&{type})}); apiGet<KindoraEvent[]>(`/api/events?${q}`).then(setEvents).catch(e=>{setErr(e.message);setEvents([])}); };
  useEffect(()=>{ const t=setTimeout(load,300); return ()=>clearTimeout(t); },[search,type]);
  return <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
    <h1 className="font-display text-4xl font-extrabold">Upcoming events</h1><p className="mt-2 text-stone-500">Every future community event, soonest first. Search or filter by cause.</p>
    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      <div className="relative flex-1"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-stone-400"/><Input className="pl-9" placeholder="Search title, place or description…" value={search} onChange={e=>setSearch(e.target.value)} aria-label="Search events"/></div>
      <Select className="sm:w-56" value={type} onChange={e=>setType(e.target.value)} aria-label="Filter by type"><option value="">All types</option>{TYPES.map(t=><option key={t}>{t}</option>)}</Select>
    </div>
    {err?<div className="mt-10"><ErrorState message={err} onRetry={load}/></div>
    :<div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{events===null?Array.from({length:6}).map((_,i)=><EventCardSkeleton key={i}/>):events.map(e=><EventCard key={e._id} event={e}/>)}</div>}
    {events?.length===0&&!err&&<div className="mt-10"><EmptyState title="No events match" desc="Try a different search or category — new events are added every week."/></div>}
  </div>;
}

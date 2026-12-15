"use client";
import { useEffect,useState } from "react"; import Image from "next/image"; import Link from "next/link";
import { ArrowRight,CalendarDays,ClipboardList,HandHeart,Leaf,Mail,Sparkles,ShieldCheck,Users,HeartHandshake } from "lucide-react";
import { toast } from "sonner";
import { apiGet } from "@/lib/api"; import type { KindoraEvent } from "@/lib/utils";
import { EventCard,EventCardSkeleton } from "@/components/event-card"; import { Button } from "@/components/ui/button"; import { Input } from "@/components/ui/input"; import { EmptyState } from "@/components/empty-state";
import { useSession } from "@/lib/auth-client";
type Stats={events:number;volunteers:number;types:number;upcoming:number};
const gallery=[
 "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=900&q=80",
 "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=80",
 "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=900&q=80",
 "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=900&q=80",
 "https://images.unsplash.com/photo-1618477388954-7852f32655ec?auto=format&fit=crop&w=900&q=80",
 "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80",
];
export default function Home(){
  const {data:session}=useSession(); const loggedIn=!!session?.user;
  const [events,setEvents]=useState<KindoraEvent[]|null>(null); const [stats,setStats]=useState<Stats|null>(null); const [err,setErr]=useState(""); const [email,setEmail]=useState("");
  const load=()=>{ setErr(""); apiGet<KindoraEvent[]>("/api/events/recent").then(setEvents).catch(e=>{setErr(e.message);setEvents([])}); apiGet<Stats>("/api/stats").then(setStats).catch(()=>setStats(null)); };
  useEffect(load,[]);
  const subscribe=(e:React.FormEvent)=>{ e.preventDefault(); if(!/^\S+@\S+\.\S+$/.test(email)) return toast.error("Enter a valid email"); toast.success("Subscribed! Community updates coming your way."); setEmail(""); localStorage.setItem("kindora_newsletter",email); };
  const statItems=[{icon:CalendarDays,label:"Community events",value:stats?.events},{icon:Users,label:"Volunteer joins",value:stats?.volunteers},{icon:Leaf,label:"Event categories",value:stats?.types},{icon:Sparkles,label:"Upcoming activities",value:stats?.upcoming}];
  return <div>
    <section className="relative overflow-hidden bg-forest-950 text-white">
      <div className="absolute inset-0 opacity-40"><Image src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=2000&q=80" alt="Volunteers together" fill className="object-cover" unoptimized priority/></div>
      <div className="absolute inset-0 bg-gradient-to-r from-forest-950 via-forest-950/80 to-transparent"/>
      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
        <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold tracking-widest">KINDORA · COMMUNITY IMPACT</p>
        <h1 className="mt-6 max-w-3xl font-display text-5xl font-extrabold leading-[1.05] sm:text-6xl">Small Acts.<br/><span className="text-ember">Greater Impact.</span></h1>
        <p className="mt-5 max-w-xl text-lg text-forest-100">Clean a riverbank this Saturday. Plant trees with neighbours. Donate blood, books, or an afternoon. Kindora turns good intentions into plans — and plans into streets, parks and lives made better.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Button asChild variant="ember" size="lg"><Link href="/upcoming-events">Explore upcoming events <ArrowRight/></Link></Button><Button asChild size="lg" className="bg-white text-forest-950 hover:bg-cream"><Link href={loggedIn?"/upcoming-events":"/register"}>{loggedIn?"Find events to join":"Become a volunteer"}</Link></Button></div>
      </div>
    </section>

    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6" aria-label="Impact statistics">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{statItems.map(s=><div key={s.label} className="rounded-2xl border bg-white p-6 shadow-card dark:bg-stone-900 dark:border-stone-800"><s.icon className="size-6 text-ember"/><p className="mt-3 font-display text-3xl font-extrabold">{s.value??"—"}</p><p className="text-sm text-stone-500">{s.label} (live from database)</p></div>)}</div>
    </section>

    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm font-bold tracking-widest text-ember">GET INVOLVED</p><h2 className="mt-1 font-display text-3xl font-extrabold sm:text-4xl">Recent upcoming events</h2></div><Button asChild variant="outline"><Link href="/upcoming-events">View all events <ArrowRight/></Link></Button></div>
      {err && <p className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-700 dark:bg-red-950/40">{err} — start the server and set MONGODB_URI in server/.env, then refresh.</p>}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{events===null?Array.from({length:6}).map((_,i)=><EventCardSkeleton key={i}/>):events.map(e=><EventCard key={e._id} event={e}/>)}</div>
      {events?.length===0&&!err&&<div className="mt-8"><EmptyState title="No upcoming events yet" desc="Be the first to organise one — your community is waiting." ctaHref="/create-event" ctaLabel="Create an event"/></div>}
    </section>

    <section className="bg-white py-16 dark:bg-stone-900"><div className="mx-auto max-w-7xl px-4 sm:px-6">
      <h2 className="font-display text-3xl font-extrabold sm:text-4xl">How it works</h2><p className="mt-2 text-stone-500">Three steps between you and a better neighbourhood.</p>
      <div className="mt-10 grid gap-6 md:grid-cols-3">{[
        {icon:CalendarDays,t:"1 · Discover",d:"Browse upcoming clean-ups, plantations, donations and drives near you — filter by cause, search by place."},
        {icon:HandHeart,t:"2 · Join",d:"One tap reserves your spot. We guard against duplicate sign-ups and past events, and keep a live volunteer count."},
        {icon:HeartHandshake,t:"3 · Show up & grow",d:"Meet your community, track your joined events and impact dashboard, and organise your own event next."},
      ].map(s=><div key={s.t} className="rounded-2xl border p-7 dark:border-stone-800"><span className="grid size-12 place-items-center rounded-2xl bg-forest-900 text-white"><s.icon className="size-6"/></span><h3 className="mt-4 font-display text-xl font-bold">{s.t}</h3><p className="mt-2 text-sm leading-relaxed text-stone-500">{s.d}</p></div>)}
      </div></div></section>

    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6"><h2 className="font-display text-3xl font-extrabold sm:text-4xl">From our community</h2>
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-3">{gallery.map((g,i)=><div key={i} className="relative h-52 overflow-hidden rounded-2xl"><Image src={g} alt="Community volunteering" fill sizes="33vw" className="object-cover transition hover:scale-105 duration-500" unoptimized/></div>)}</div></section>

    <section className="bg-forest-900 py-16 text-white"><div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
      <div><h2 className="font-display text-3xl font-extrabold sm:text-4xl">Why choose Kindora?</h2><ul className="mt-6 space-y-4">{[
        ["Real, verified events","Every event is created by a signed-in organiser and stored live in MongoDB — no stale listings."],
        ["Ownership you control","Organisers edit or delete only their own events; the server enforces it, not just the UI."],
        ["Your impact, visible","A personal dashboard counts events created and joined from real database records."],
        ["Secure by design","Better Auth sessions + signed JWTs protect every private API call."],
      ].map(([t,d])=><li key={t} className="flex gap-3"><ShieldCheck className="mt-0.5 size-5 shrink-0 text-ember"/><span><strong>{t}.</strong> <span className="text-forest-100">{d}</span></span></li>)}</ul></div>
      <div className="rounded-2xl bg-white p-7 text-stone-900 shadow-soft"><ClipboardList className="size-8 text-forest-700"/><h3 className="mt-3 font-display text-2xl font-bold">The Sunday Impact Letter</h3><p className="mt-2 text-sm text-stone-500">One thoughtful email a week: new events near you, volunteer shout-outs, and one small act to try. No spam.</p>
      <form onSubmit={subscribe} className="mt-5 flex flex-col gap-2 sm:flex-row"><Input type="email" placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)} aria-label="Email for newsletter"/><Button type="submit" variant="ember"><Mail/>Subscribe</Button></form>
      <p className="mt-3 text-xs text-stone-400">Stored locally in this demo UI; wire it to your mailing provider in production.</p></div>
    </div></section>
  </div>;
}

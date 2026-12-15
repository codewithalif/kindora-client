"use client";
import { use,useEffect,useState } from "react"; import Image from "next/image"; import Link from "next/link"; import { useRouter } from "next/navigation";
import { CalendarDays,Clock,MapPin,Users,UserRound,ArrowLeft,HandHeart } from "lucide-react"; import { toast } from "sonner";
import { apiGet,apiPost } from "@/lib/api"; import { useSession } from "@/lib/auth-client"; import type { KindoraEvent } from "@/lib/utils"; import { fmtDate,fmtTime } from "@/lib/utils";
import { Badge,Skeleton } from "@/components/ui/badge"; import { Button } from "@/components/ui/button"; import { ErrorState } from "@/components/empty-state";
export default function EventDetails({params}:{params:Promise<{id:string}>}){
  const {id}=use(params); const router=useRouter(); const {data:session}=useSession();
  const [ev,setEv]=useState<KindoraEvent|null>(null); const [err,setErr]=useState(""); const [joining,setJoining]=useState(false); const [joined,setJoined]=useState(false);
  const load=()=>{ apiGet<KindoraEvent>(`/api/events/${id}`).then(setEv).catch(e=>setErr(e.message)); };
  useEffect(load,[id]);
  const join=async()=>{ if(!session?.user){ toast.info("Please log in to join this event"); router.push(`/login?redirect=/events/${id}`); return; }
    setJoining(true); try{ const r=await apiPost<{volunteerCount:number}>(`/api/events/${id}/join`); setJoined(true); setEv(e=>e?{...e,volunteerCount:r.volunteerCount}:e); toast.success("You're in! See you there."); }
    catch(e:any){ toast.error(e.message||"Could not join"); if(/already joined/i.test(e.message)) setJoined(true); } finally{ setJoining(false);} };
  if(err) return <div className="mx-auto max-w-3xl px-4 py-16"><ErrorState message={err} onRetry={load}/></div>;
  if(!ev) return <div className="mx-auto max-w-4xl px-4 py-12"><Skeleton className="h-72 w-full"/><Skeleton className="mt-6 h-8 w-2/3"/><Skeleton className="mt-3 h-4 w-full"/></div>;
  const past=new Date(ev.date)<=new Date();
  return <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
    <Button asChild variant="ghost" size="sm"><Link href="/upcoming-events"><ArrowLeft/>Back to events</Link></Button>
    <div className="relative mt-4 h-80 overflow-hidden rounded-3xl sm:h-96"><Image src={ev.thumbnail} alt={ev.title} fill className="object-cover" unoptimized priority/><Badge className="absolute left-4 top-4">{ev.type}</Badge></div>
    <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
      <div><h1 className="font-display text-3xl font-extrabold sm:text-4xl">{ev.title}</h1><p className="mt-4 leading-relaxed text-stone-600 dark:text-stone-300">{ev.description}</p></div>
      <aside className="h-fit rounded-2xl border bg-white p-6 shadow-card dark:bg-stone-900 dark:border-stone-800">
        <div className="space-y-3 text-sm">
          <p className="flex gap-2"><CalendarDays className="size-4 text-forest-600"/><span><strong>{fmtDate(ev.date)}</strong><br/><span className="inline-flex items-center gap-1 text-stone-500"><Clock className="size-3.5"/>{fmtTime(ev.date)}</span></span></p>
          <p className="flex gap-2"><MapPin className="size-4 text-forest-600"/>{ev.location}</p>
          <p className="flex gap-2"><UserRound className="size-4 text-forest-600"/>Organised by {ev.creatorName||ev.organizerName||"a Kindora member"}</p>
          <p className="flex gap-2"><Users className="size-4 text-forest-600"/><strong>{ev.volunteerCount}</strong>&nbsp;volunteers joined</p>
        </div>
        <Button variant="ember" className="mt-5 w-full" onClick={join} disabled={joining||joined||past}>{past?"Event has ended":joined?"✓ You're joining this event":joining?"Joining…":"Join Event"}</Button>
        {!session?.user&&<p className="mt-2 text-center text-xs text-stone-400">Login required to join</p>}
      </aside>
    </div></div>;
}

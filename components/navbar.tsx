"use client";
import Link from "next/link"; import { usePathname,useRouter } from "next/navigation"; import { useState } from "react";
import { HeartHandshake,Menu,X,ChevronDown,User,PlusCircle,ClipboardList,CalendarCheck,LogOut } from "lucide-react";
import * as DD from "@radix-ui/react-dropdown-menu";
import { useSession,signOut } from "@/lib/auth-client"; import { clearToken } from "@/lib/api"; import { ThemeToggle } from "./theme-toggle"; import { Button } from "./ui/button"; import { cn } from "@/lib/utils"; import { toast } from "sonner";
const links=[{href:"/",label:"Home"},{href:"/upcoming-events",label:"Upcoming Events"}];
export function Navbar(){
  const {data:session}=useSession(); const user=session?.user; const path=usePathname(); const router=useRouter(); const [open,setOpen]=useState(false);
  const logout=async()=>{ clearToken(); await signOut(); toast.success("Logged out"); router.push("/login"); router.refresh(); setOpen(false); };
  const item="flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800";
  return <header className="sticky top-0 z-40 border-b bg-cream/90 backdrop-blur dark:bg-stone-950/90 dark:border-stone-800">
    <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
      <Link href="/" className="flex items-center gap-2 font-display text-xl font-extrabold tracking-tight text-forest-900 dark:text-white"><span className="grid size-9 place-items-center rounded-xl bg-forest-900 text-white"><HeartHandshake className="size-5"/></span>KINDORA</Link>
      <div className="hidden items-center gap-6 md:flex">
        {links.map(l=><Link key={l.href} href={l.href} className={cn("text-sm font-semibold hover:text-forest-600",path===l.href&&"text-forest-700 dark:text-forest-300")}>{l.label}</Link>)}
        <ThemeToggle/>
        {user? <DD.Root><DD.Trigger asChild><button className="flex items-center gap-2" title={user.name}><span className="grid size-9 place-items-center overflow-hidden rounded-full bg-forest-900 text-sm font-bold text-white">{user.image?<img src={user.image} alt="" className="size-full object-cover"/>:(user.name?.[0]||"U")}</span><span className="hidden max-w-32 truncate text-sm font-semibold lg:block">{user.name}</span><ChevronDown className="size-4"/></button></DD.Trigger>
          <DD.Portal><DD.Content className="z-50 mt-2 w-56 rounded-2xl border bg-white p-2 shadow-soft dark:bg-stone-900 dark:border-stone-800" align="end">
            <div className="px-3 py-2"><p className="text-sm font-bold">{user.name}</p><p className="truncate text-xs text-stone-500">{user.email}</p></div>
            <DD.Item asChild><Link className={item} href="/profile"><User className="size-4"/>Profile</Link></DD.Item>
            <DD.Item asChild><Link className={item} href="/create-event"><PlusCircle className="size-4"/>Create Event</Link></DD.Item>
            <DD.Item asChild><Link className={item} href="/manage-events"><ClipboardList className="size-4"/>Manage Events</Link></DD.Item>
            <DD.Item asChild><Link className={item} href="/joined-events"><CalendarCheck className="size-4"/>Joined Events</Link></DD.Item>
            <DD.Item onSelect={logout} className={cn(item,"cursor-pointer text-red-600")}><LogOut className="size-4"/>Logout</DD.Item>
          </DD.Content></DD.Portal></DD.Root>
        : <><Button asChild variant="ghost"><Link href="/login">Login</Link></Button><Button asChild variant="ember"><Link href="/register">Register</Link></Button></>}
      </div>
      <div className="flex items-center gap-1 md:hidden"><ThemeToggle/><Button variant="ghost" size="icon" aria-label="Menu" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</Button></div>
    </nav>
    {open && <div className="border-t px-4 py-3 dark:border-stone-800 md:hidden">
      {links.map(l=><Link key={l.href} onClick={()=>setOpen(false)} href={l.href} className="block rounded-lg px-3 py-2.5 font-semibold">{l.label}</Link>)}
      {user? <><p className="px-3 py-2 text-sm text-stone-500">{user.name} · {user.email}</p>
        {[["/profile","Profile"],["/create-event","Create Event"],["/manage-events","Manage Events"],["/joined-events","Joined Events"]].map(([h,l])=><Link key={h} onClick={()=>setOpen(false)} href={h} className="block rounded-lg px-3 py-2.5 font-semibold">{l}</Link>)}
        <button onClick={logout} className="block w-full rounded-lg px-3 py-2.5 text-left font-semibold text-red-600">Logout</button></>
      : <div className="flex gap-2 pt-2"><Button asChild variant="outline" className="flex-1"><Link href="/login" onClick={()=>setOpen(false)}>Login</Link></Button><Button asChild variant="ember" className="flex-1"><Link href="/register" onClick={()=>setOpen(false)}>Register</Link></Button></div>}
    </div>}
  </header>;
}

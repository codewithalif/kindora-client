import Link from "next/link"; import { HeartHandshake,Facebook,Instagram,Linkedin,Mail,Phone,MapPin } from "lucide-react";
function XLogo(){ return <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-label="X"><path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93zm-1.29 19.5h2.04L6.49 3.24H4.3z"/></svg>; }
export function Footer(){ return <footer className="bg-forest-950 text-forest-100">
  <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
    <div><p className="flex items-center gap-2 font-display text-xl font-extrabold text-white"><span className="grid size-9 place-items-center rounded-xl bg-ember text-white"><HeartHandshake className="size-5"/></span>KINDORA</p>
      <p className="mt-3 text-sm leading-relaxed text-forest-200">Small Acts. Greater Impact. We connect volunteers with neighbourhood clean-ups, plantations, food drives and blood donation camps.</p>
      <div className="mt-4 flex gap-2">{[Facebook,Instagram,Linkedin].map((I,i)=><a key={i} href="#" aria-label="Social link" className="grid size-9 place-items-center rounded-full bg-white/10 hover:bg-ember"><I className="size-4"/></a>)}<a href="#" aria-label="X" className="grid size-9 place-items-center rounded-full bg-white/10 hover:bg-ember"><XLogo/></a></div></div>
    <div><h4 className="font-bold text-white">Explore</h4><ul className="mt-3 space-y-2 text-sm">{[["/","Home"],["/upcoming-events","Upcoming Events"],["/create-event","Create an Event"],["/register","Join Kindora"]].map(([h,l])=><li key={h}><Link className="hover:text-ember" href={h}>{l}</Link></li>)}</ul></div>
    <div><h4 className="font-bold text-white">For Volunteers</h4><ul className="mt-3 space-y-2 text-sm">{[["/joined-events","My Joined Events"],["/manage-events","Manage Events"],["/profile","My Profile & Impact"]].map(([h,l])=><li key={h}><Link className="hover:text-ember" href={h}>{l}</Link></li>)}</ul></div>
    <div><h4 className="font-bold text-white">Contact</h4><ul className="mt-3 space-y-2.5 text-sm"><li className="flex gap-2"><Mail className="size-4 mt-0.5"/>hello@kindora.org</li><li className="flex gap-2"><Phone className="size-4 mt-0.5"/>+880 1000-000000</li><li className="flex gap-2"><MapPin className="size-4 mt-0.5"/>Dhaka, Bangladesh</li></ul></div>
  </div>
  <div className="border-t border-white/10 py-5 text-center text-xs text-forest-300">© {new Date().getFullYear()} KINDORA · Small Acts. Greater Impact. Made with care for communities.</div>
</footer>; }

"use client";
import { useEffect } from "react"; import { useRouter } from "next/navigation"; import { useSession } from "./auth-client"; import { Skeleton } from "@/components/ui/badge";
export function useRequireAuth(){ const {data,isPending}=useSession(); const router=useRouter();
  useEffect(()=>{ if(!isPending&&!data?.user) router.replace("/login"); },[isPending,data,router]);
  return {user:data?.user,loading:isPending}; }
export function GuardLoading(){ return <div className="mx-auto max-w-3xl px-4 py-16"><Skeleton className="h-10 w-64"/><Skeleton className="mt-6 h-64 w-full"/></div>; }

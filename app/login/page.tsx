"use client";
import { Suspense,useEffect } from "react"; import { useForm } from "react-hook-form"; import { zodResolver } from "@hookform/resolvers/zod"; import Link from "next/link"; import { useRouter,useSearchParams } from "next/navigation";
import { toast } from "sonner"; import { HeartHandshake } from "lucide-react";
import { loginSchema,type LoginInput } from "@/lib/validations"; import { signIn,useSession } from "@/lib/auth-client"; import { clearToken } from "@/lib/api";
import { Input,Label } from "@/components/ui/input"; import { Button } from "@/components/ui/button"; import { Card,CardContent,CardHeader,CardTitle } from "@/components/ui/card";
function GoogleButton(){ return <Button type="button" variant="outline" className="w-full" onClick={async()=>{ const {error}=await signIn.social({provider:"google",callbackURL:"/"}); if(error) toast.error(error.message||"Google sign-in failed — check server GOOGLE_CLIENT_ID/SECRET"); }}>Continue with Google</Button>; }
function Form(){
  const {register,handleSubmit,formState:{errors,isSubmitting}}=useForm<LoginInput>({resolver:zodResolver(loginSchema)}); const router=useRouter(); const sp=useSearchParams();
  const {data:session,isPending}=useSession();
  useEffect(()=>{ if(!isPending&&session?.user) router.replace(sp.get("redirect")||"/"); },[isPending,session,router,sp]);
  if(isPending||session?.user) return null;
  const submit=async(v:LoginInput)=>{ clearToken(); const {error}=await signIn.email({email:v.email,password:v.password}); if(error) return toast.error(error.message||"Invalid email or password");
    toast.success("Welcome back!"); router.push(sp.get("redirect")||"/"); router.refresh(); };
  return <div className="mx-auto max-w-md px-4 py-16"><Card><CardHeader className="text-center"><span className="mx-auto grid size-12 place-items-center rounded-2xl bg-forest-900 text-white"><HeartHandshake/></span><CardTitle className="mt-3">Welcome back</CardTitle><p className="text-sm text-stone-500">Login to join and organise events.</p></CardHeader>
  <CardContent><form onSubmit={handleSubmit(submit)} className="space-y-4">
    <div><Label>Email</Label><Input className="mt-1.5" type="email" placeholder="you@example.com" {...register("email")}/>{errors.email&&<p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}</div>
    <div><Label>Password</Label><Input className="mt-1.5" type="password" placeholder="••••••••" {...register("password")}/>{errors.password&&<p className="mt-1 text-xs text-red-600">{errors.password.message}</p>}</div>
    <Button type="submit" variant="ember" className="w-full" disabled={isSubmitting}>{isSubmitting?"Logging in…":"Login"}</Button>
    <GoogleButton/>
    <p className="pt-1 text-center text-sm text-stone-500">New to Kindora? <Link className="font-bold text-forest-700" href="/register">Create an account</Link></p>
  </form></CardContent></Card></div>;
}
export default function LoginPage(){ return <Suspense fallback={null}><Form/></Suspense>; }

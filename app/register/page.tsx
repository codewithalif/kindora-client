"use client";
import { useEffect } from "react"; import { useForm } from "react-hook-form"; import { zodResolver } from "@hookform/resolvers/zod"; import Link from "next/link"; import { useRouter } from "next/navigation";
import { toast } from "sonner"; import { HeartHandshake } from "lucide-react";
import { registerSchema,type RegisterInput } from "@/lib/validations"; import { signUp,signIn,useSession } from "@/lib/auth-client"; import { clearToken } from "@/lib/api";
import { Input,Label } from "@/components/ui/input"; import { Button } from "@/components/ui/button"; import { Card,CardContent,CardHeader,CardTitle } from "@/components/ui/card";
export default function RegisterPage(){
  const {register,handleSubmit,formState:{errors,isSubmitting}}=useForm<RegisterInput>({resolver:zodResolver(registerSchema)}); const router=useRouter();
  const {data:session,isPending}=useSession();
  useEffect(()=>{ if(!isPending&&session?.user) router.replace("/"); },[isPending,session,router]);
  if(isPending||session?.user) return null;
  const submit=async(v:RegisterInput)=>{ clearToken();
    const {error}=await signUp.email({email:v.email,password:v.password,name:v.name,...(v.image?{image:v.image}:{})});
    if(error) return toast.error(error.message||"Registration failed");
    // Ensure authenticated session (some Better Auth configs require explicit sign-in)
    await signIn.email({email:v.email,password:v.password});
    toast.success("Account created — welcome to Kindora!"); router.push("/"); router.refresh(); };
  const field=(label:string,key:keyof RegisterInput,props={})=> <div><Label>{label}</Label><Input className="mt-1.5" {...props} {...register(key)}/>{(errors[key] as any)?.message&&<p className="mt-1 text-xs text-red-600">{(errors[key] as any).message}</p>}</div>;
  return <div className="mx-auto max-w-md px-4 py-16"><Card><CardHeader className="text-center"><span className="mx-auto grid size-12 place-items-center rounded-2xl bg-forest-900 text-white"><HeartHandshake/></span><CardTitle className="mt-3">Join Kindora</CardTitle><p className="text-sm text-stone-500">Small acts. Greater impact.</p></CardHeader>
  <CardContent><form onSubmit={handleSubmit(submit)} className="space-y-4">
    {field("Full name","name",{placeholder:"Ayesha Rahman"})}
    {field("Email","email",{type:"email",placeholder:"you@example.com"})}
    {field("Photo URL (optional)","image",{type:"url",placeholder:"https://…your-photo"})}
    {field("Password","password",{type:"password",placeholder:"At least 6 chars, upper + lower"})}
    <p className="text-xs text-stone-400">Password must contain an uppercase letter, a lowercase letter, and be at least 6 characters.</p>
    <Button type="submit" variant="ember" className="w-full" disabled={isSubmitting}>{isSubmitting?"Creating account…":"Register"}</Button>
    <Button type="button" variant="outline" className="w-full" onClick={async()=>{ const {error}=await signIn.social({provider:"google",callbackURL:"/"}); if(error) toast.error(error.message||"Google sign-in failed — check server GOOGLE_CLIENT_ID/SECRET"); }}>Continue with Google</Button>
    <p className="pt-1 text-center text-sm text-stone-500">Already have an account? <Link className="font-bold text-forest-700" href="/login">Login</Link></p>
  </form></CardContent></Card></div>;
}

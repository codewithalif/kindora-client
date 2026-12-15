"use client";
import { useForm } from "react-hook-form"; import { zodResolver } from "@hookform/resolvers/zod"; import { toast } from "sonner";
import { eventSchema, type EventInput } from "@/lib/validations"; import { TYPES } from "@/lib/utils";
import { Input,Label,Textarea,Select } from "./ui/input"; import { Button } from "./ui/button"; import { Card,CardContent,CardHeader,CardTitle } from "./ui/card";
function Field({label,error,children}:{label:string;error?:string;children:React.ReactNode}){ return <div><Label>{label}</Label><div className="mt-1.5">{children}</div>{error&&<p className="mt-1 text-xs font-medium text-red-600">{error}</p>}</div>; }
export function EventForm({defaultValues,onSubmit,submitLabel}:{defaultValues?:Partial<EventInput>;onSubmit:(v:EventInput)=>Promise<void>;submitLabel:string}){
  const {register,handleSubmit,formState:{errors,isSubmitting}}=useForm<EventInput>({resolver:zodResolver(eventSchema),defaultValues:{title:"",description:"",type:"Cleanup",thumbnail:"",location:"",date:"",...defaultValues}});
  const submit=async(v:EventInput)=>{ try{ await onSubmit({...v,date:new Date(v.date).toISOString()}); }catch(e:any){ toast.error(e.message||"Could not save event"); } };
  return <form onSubmit={handleSubmit(submit)} className="mx-auto max-w-2xl"><Card><CardHeader><CardTitle>{submitLabel}</CardTitle><p className="text-sm text-stone-500">All fields are required. Dates must be in the future.</p></CardHeader><CardContent className="space-y-4">
    <Field label="Event title" error={errors.title?.message}><Input placeholder="Riverbank Cleanup Drive" {...register("title")}/></Field>
    <Field label="Description" error={errors.description?.message}><Textarea rows={4} placeholder="What will volunteers do, what to bring, who it's for…" {...register("description")}/></Field>
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Event type" error={errors.type?.message}><Select {...register("type")}>{TYPES.map(t=><option key={t} value={t}>{t}</option>)}</Select></Field>
      <Field label="Date & time" error={errors.date?.message}><Input type="datetime-local" {...register("date")}/></Field>
    </div>
    <Field label="Thumbnail image URL" error={errors.thumbnail?.message}><Input placeholder="https://images.unsplash.com/…" {...register("thumbnail")}/></Field>
    <Field label="Location" error={errors.location?.message}><Input placeholder="Hatirjheel, Dhaka" {...register("location")}/></Field>
    <Button type="submit" variant="ember" className="w-full" disabled={isSubmitting}>{isSubmitting?"Saving…":submitLabel}</Button>
  </CardContent></Card></form>;
}
export const toLocalInput=(iso:string)=>{ const d=new Date(iso); d.setMinutes(d.getMinutes()-d.getTimezoneOffset()); return d.toISOString().slice(0,16); };

import { clsx, type ClassValue } from "clsx"; import { twMerge } from "tailwind-merge";
export const cn=(...i:ClassValue[])=>twMerge(clsx(i));
export const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
export const TYPES = ["Cleanup","Plantation","Donation","Blood Donation","Education","Food Distribution","Other"] as const;
export type EventType = typeof TYPES[number];
export interface KindoraEvent { _id:string; id?:string; title:string; description:string; type:string; thumbnail:string; location:string; date:string; creatorName?:string; organizerName?:string; creatorEmail?:string; volunteerCount:number; participantCount?:number; }
export const fmtDate=(iso:string)=>new Date(iso).toLocaleDateString(undefined,{weekday:"short",day:"numeric",month:"long",year:"numeric"});
export const fmtTime=(iso:string)=>new Date(iso).toLocaleTimeString(undefined,{hour:"2-digit",minute:"2-digit"});

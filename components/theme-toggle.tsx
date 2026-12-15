"use client";
import { useTheme } from "next-themes"; import { useEffect,useState } from "react"; import { Moon,Sun } from "lucide-react"; import { Button } from "./ui/button";
export function ThemeToggle(){ const {theme,setTheme}=useTheme(); const [m,setM]=useState(false); useEffect(()=>setM(true),[]);
  return <Button variant="ghost" size="icon" aria-label="Toggle theme" onClick={()=>setTheme(theme==="dark"?"light":"dark")}>{!m?<Sun/>:theme==="dark"?<Sun/>:<Moon/>}</Button>; }

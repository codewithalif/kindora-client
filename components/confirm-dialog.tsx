"use client";
import { Dialog,DialogContent,DialogTitle,DialogDescription,DialogClose } from "./ui/dialog"; import { Button } from "./ui/button";
export function ConfirmDialog({open,onOpenChange,title,description,onConfirm,loading}:{open:boolean;onOpenChange:(v:boolean)=>void;title:string;description:string;onConfirm:()=>void;loading?:boolean}){
  return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent><DialogTitle>{title}</DialogTitle><DialogDescription className="mt-2 text-sm text-stone-500">{description}</DialogDescription>
  <div className="mt-6 flex justify-end gap-3"><DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose><Button variant="destructive" onClick={onConfirm} disabled={loading}>{loading?"Deleting…":"Delete"}</Button></div></DialogContent></Dialog>;
}

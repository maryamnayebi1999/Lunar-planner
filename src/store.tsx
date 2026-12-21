import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
export type Book={id:string;title:string;author:string;category:string;status:'toread'|'reading'|'done';progress:number;fav:boolean;notes:string}
export type Task={id:string;title:string;cat:string;date:string;mins:number;prio:1|2|3;done:boolean;start?:string}
export type Product={id:string;name:string;brand:string;cat:string;skin:string;actives:string;howto:string;fav:boolean;notes:string}
export type Routine={id:string;name:string;when:'am'|'pm';items:string[]}
export type Journal={id:string;date:string;mood:string;gratitude:string;wins:string;hard:string;text:string}
export type Rest={date:string;sleep:number;quality:number;mood:number;energy:number;note:string}
export type Cycle={id:string;start:string;end:string}
export type Session={id:string;date:string;mins:number}
export type Reminder={id:string;title:string;date:string;time:string;on:boolean}
export interface State{books:Book[];tasks:Task[];products:Product[];routines:Routine[];routineLog:Record<string,string[]>;journal:Journal[];rest:Rest[];cycles:Cycle[];sessions:Session[];reminders:Reminder[];stickers:Record<string,string[]>;settings:{morning:string;evening:string;lang:'fa'|'en'}}
export const empty:State={books:[],tasks:[],products:[],routines:[{id:'am',name:'روتین صبح',when:'am',items:[]},{id:'pm',name:'روتین شب',when:'pm',items:[]}],routineLog:{},journal:[],rest:[],cycles:[],sessions:[],reminders:[],stickers:{},settings:{morning:'08:00',evening:'21:00',lang:'fa'}}
const KEY='lunar-v1'
function load():State{try{const r=localStorage.getItem(KEY);if(r)return{...empty,...JSON.parse(r)}}catch(e){console.error(e)}return empty}
export const uid=()=>Math.random().toString(36).slice(2,10)
const Ctx=createContext<{s:State;set:(f:(s:State)=>State)=>void}>(null as any)
export function Provider({children}:{children:ReactNode}){
  const[s,setS]=useState<State>(load)
  useEffect(()=>{try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){alert('Storage full / ذخیره‌سازی پر است')}},[s])
  return <Ctx.Provider value={{s,set:f=>setS(f)}}>{children}</Ctx.Provider>
}
export const useS=()=>useContext(Ctx)
export function exportJson(s:State){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(s,null,2)],{type:'application/json'}));a.download='lunar-backup.json';a.click()}
export function validate(o:any):State|null{if(!o||typeof o!=='object'||!Array.isArray(o.tasks)||!Array.isArray(o.books))return null;return{...empty,...o}}

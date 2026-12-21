import { useEffect, useRef, useState } from 'react'
import { useS, uid } from '../store'
import { todayIso, faDate, fa } from '../jalali'
export const CATS=['پزشکی عمومی','پزشکی زیبایی','انگلیسی','اسپانیایی','برنامه‌نویسی و پایتون','توسعه حرفه‌ای','کارها و پروژه‌ها']
export function Timer(){
  const{set}=useS();const[sec,setSec]=useState(25*60);const[run,setRun]=useState(false);const[len,setLen]=useState(25);const done=useRef(false)
  useEffect(()=>{if(!run)return;const i=setInterval(()=>setSec(v=>v-1),1000);return()=>clearInterval(i)},[run])
  useEffect(()=>{if(sec<=0&&run&&!done.current){done.current=true;setRun(false);set(x=>({...x,sessions:[...x.sessions,{id:uid(),date:todayIso(),mins:len}]}));alert('جلسه تمام شد؛ استراحت کنید 🌙')}},[sec,run])
  const reset=(m=len)=>{setRun(false);done.current=false;setSec(m*60)}
  return <div className="card"><h3>تایمر تمرکز</h3><div className="big">{fa(String(Math.floor(sec/60)).padStart(2,'0'))}:{fa(String(sec%60).padStart(2,'0'))}</div>
    <div className="row"><button onClick={()=>setRun(!run)}>{run?'توقف':'شروع'}</button><button onClick={()=>reset()}>بازنشانی</button>
    <select value={len} onChange={e=>{setLen(+e.target.value);reset(+e.target.value)}}>{[15,25,45,50].map(m=><option key={m} value={m}>{fa(m)} دقیقه</option>)}</select></div></div>}
export default function Workspace(){
  const{s,set}=useS();const[t,setT]=useState('');const[cat,setCat]=useState(CATS[0]);const[mins,setM]=useState(30);const[date,setD]=useState(todayIso());const[prio,setP]=useState<1|2|3>(2)
  const add=()=>{if(!t.trim())return;set(x=>({...x,tasks:[...x.tasks,{id:uid(),title:t,cat,date,mins,prio,done:false}]}));setT('')}
  const total=s.sessions.reduce((a,b)=>a+b.mins,0)
  return <div>
    <div className="row"><input placeholder="کار / درس جدید" value={t} onChange={e=>setT(e.target.value)}/>
    <select value={cat} onChange={e=>setCat(e.target.value)}>{CATS.map(c=><option key={c}>{c}</option>)}</select>
    <input type="date" value={date} onChange={e=>setD(e.target.value)}/><input type="number" min={5} step={5} value={mins} onChange={e=>setM(+e.target.value)} style={{width:80}}/>
    <select value={prio} onChange={e=>setP(+e.target.value as 1|2|3)}><option value={1}>بالا</option><option value={2}>متوسط</option><option value={3}>کم</option></select>
    <button onClick={add}>افزودن</button></div>
    <Timer/><p className="muted">مجموع تمرکز ثبت‌شده: {fa(total)} دقیقه در {fa(s.sessions.length)} جلسه</p>
    <a className="card link" href="https://www.lofi.town/" target="_blank" rel="noopener noreferrer">🎧 Moon Focus World — باز شدن در تب جدید (همگام‌سازی با LUNAR وجود ندارد؛ برای بازگشت به این تب برگردید)</a>
    {CATS.map(c=>{const l=s.tasks.filter(x=>x.cat===c);return l.length?<div key={c}><h3>{c}</h3>{l.map(k=><label className="item" key={k.id}>
      <input type="checkbox" checked={k.done} onChange={()=>set(x=>({...x,tasks:x.tasks.map(y=>y.id===k.id?{...y,done:!y.done}:y)}))}/>
      <span className={k.done?'done':''}>{k.title} — {faDate(k.date)} · {fa(k.mins)}د</span>
      <button onClick={()=>set(x=>({...x,tasks:x.tasks.filter(y=>y.id!==k.id)}))}>🗑</button></label>)}</div>:null})}
  </div>}

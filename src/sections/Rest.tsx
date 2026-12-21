import { useState } from 'react'
import { useS, uid } from '../store'
import { todayIso, faDate, dnOfIso, fa } from '../jalali'
export default function Rest(){
  const{s,set}=useS();const d=todayIso()
  const r=s.rest.find(x=>x.date===d)||{date:d,sleep:7,quality:3,mood:3,energy:3,note:''}
  const save=(p:object)=>set(x=>({...x,rest:[...x.rest.filter(k=>k.date!==d),{...r,...p}]}))
  const[st,setSt]=useState(d);const[en,setEn]=useState(d)
  const cs=[...s.cycles].sort((a,b)=>a.start.localeCompare(b.start))
  const lens=cs.slice(1).map((c,i)=>dnOfIso(c.start)-dnOfIso(cs[i].start)).filter(n=>n>=15&&n<=60)
  const avg=lens.length?Math.round(lens.reduce((a,b)=>a+b,0)/lens.length):0
  const last=cs[cs.length-1];const day=last?dnOfIso(d)-dnOfIso(last.start)+1:0
  const next=last&&avg?avg-day+1:null
  const dur=cs.filter(c=>c.end).map(c=>dnOfIso(c.end)-dnOfIso(c.start)+1)
  const num=(k:'sleep'|'quality'|'mood'|'energy',l:string,max:number)=><label>{l}: {fa(r[k])}<input type="range" min={k==='sleep'?0:1} max={max} value={r[k]} onChange={e=>save({[k]:+e.target.value})}/></label>
  return <div><h3>ثبت امروز — {faDate(d)}</h3>
    {num('sleep','ساعت خواب',12)}{num('quality','کیفیت خواب',5)}{num('mood','خلق',5)}{num('energy','انرژی',5)}
    <textarea placeholder="یادداشت" value={r.note} onChange={e=>save({note:e.target.value})}/>
    <h3>چرخه</h3>
    <div className="row"><input type="date" value={st} onChange={e=>setSt(e.target.value)}/><input type="date" value={en} onChange={e=>setEn(e.target.value)}/>
    <button onClick={()=>{if(en<st)return alert('تاریخ پایان قبل از شروع است');set(x=>({...x,cycles:[...x.cycles,{id:uid(),start:st,end:en}]}))}}>ثبت دوره</button></div>
    <div className="card"><div className="big">{last?`روز ${fa(day)}`:'—'}</div>
      <p>میانگین طول چرخه: {avg?fa(avg)+' روز':'داده کافی نیست (حداقل دو دوره)'} · میانگین طول پریود: {dur.length?fa(Math.round(dur.reduce((a,b)=>a+b,0)/dur.length))+' روز':'—'}</p>
      <p>{next!==null?(next>0?`تخمین: حدود ${fa(next)} روز تا پریود بعدی`:'تخمین: پریود ممکن است دیرتر یا در حال شروع باشد'):'پیش‌بینی نیاز به سابقه ثبت‌شده دارد'}</p>
      <small className="muted">همه پیش‌بینی‌ها فقط تخمین بر پایه سابقه شما هستند؛ ابزار تشخیصی یا پیشگیری از بارداری نیست و تخمک‌گذاری را مشخص نمی‌کند.</small></div>
    {cs.map(c=><div className="item" key={c.id}>{faDate(c.start)} تا {faDate(c.end)}<button onClick={()=>set(x=>({...x,cycles:x.cycles.filter(k=>k.id!==c.id)}))}>🗑</button></div>)}
  </div>}

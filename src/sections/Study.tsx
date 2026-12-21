import { useState } from 'react'
import { useS, uid } from '../store'
import { d2j,j2d,monthLen,MONTHS,WEEKDAYS,fa,isoOf,dnOfIso,todayIso,weekdayIdx,faDate } from '../jalali'
export default function Study(){
  const{s,set}=useS();const tj=d2j(dnOfIso(todayIso()))
  const[y,setY]=useState(tj.jy);const[m,setM]=useState(tj.jm);const[sel,setSel]=useState(todayIso());const[tab,setTab]=useState<'cal'|'journal'>('cal')
  const[t,setT]=useState('');const[view,setView]=useState<'month'|'week'|'day'>('month')
  const nav=(d:number)=>{let mm=m+d,yy=y;if(mm>12){mm=1;yy++}if(mm<1){mm=12;yy--}setM(mm);setY(yy)}
  const first=j2d(y,m,1),off=weekdayIdx(first),len=monthLen(y,m)
  const cells:(number|null)[]=[...Array(off).fill(null),...Array.from({length:len},(_,i)=>first+i)]
  const selJ=dnOfIso(sel);const wkStart=selJ-weekdayIdx(selJ)
  const shown=view==='month'?cells:view==='week'?Array.from({length:7},(_,i)=>wkStart+i):[selJ]
  const tasksOn=(iso:string)=>s.tasks.filter(k=>k.date===iso)
  const add=()=>{if(!t.trim())return;set(x=>({...x,tasks:[...x.tasks,{id:uid(),title:t,cat:'کارها و پروژه‌ها',date:sel,mins:30,prio:2,done:false}]}));setT('')}
  const ST=['🌙','⭐','🦋','📚','☕','🌸','✨','💜']
  const stk=s.stickers[sel]||[]
  const je=s.journal.find(j=>j.date===sel)
  const upJ=(p:object)=>set(x=>{const e=x.journal.find(j=>j.date===sel);return e?{...x,journal:x.journal.map(j=>j.date===sel?{...j,...p}:j)}:{...x,journal:[...x.journal,{id:uid(),date:sel,mood:'',gratitude:'',wins:'',hard:'',text:'',...p}]}})
  return <div>
    <div className="row"><button onClick={()=>setTab('cal')}>تقویم</button><button onClick={()=>setTab('journal')}>ژورنال</button></div>
    {tab==='cal'&&<>
    <div className="row"><button onClick={()=>nav(-1)}>▶</button><b>{MONTHS[m-1]} {fa(y)}</b><button onClick={()=>nav(1)}>◀</button>
    <select value={view} onChange={e=>setView(e.target.value as any)}><option value="month">ماه</option><option value="week">هفته</option><option value="day">روز</option></select></div>
    <div className="grid7">{WEEKDAYS.map(d=><div key={d} className="wd">{d}</div>)}
      {shown.map((c,i)=>c===null?<div key={i}/>:<button key={c} className={'day'+(isoOf(c)===sel?' sel':'')+(isoOf(c)===todayIso()?' today':'')} onClick={()=>setSel(isoOf(c))}>
        {fa(d2j(c).jd)}<small>{tasksOn(isoOf(c)).length?'•'.repeat(Math.min(3,tasksOn(isoOf(c)).length)):''}{(s.stickers[isoOf(c)]||[]).slice(0,2).join('')}</small></button>)}</div>
    <h3>{faDate(sel)}</h3>
    <div className="row"><input placeholder="کار یا رویداد" value={t} onChange={e=>setT(e.target.value)}/><button onClick={add}>افزودن</button></div>
    {tasksOn(sel).map(k=><label className="item" key={k.id}><input type="checkbox" checked={k.done} onChange={()=>set(x=>({...x,tasks:x.tasks.map(y=>y.id===k.id?{...y,done:!y.done}:y)}))}/><span className={k.done?'done':''}>{k.title}</span><button onClick={()=>set(x=>({...x,tasks:x.tasks.filter(y=>y.id!==k.id)}))}>🗑</button></label>)}
    <div className="row">استیکر: {ST.map(e=><button key={e} onClick={()=>set(x=>({...x,stickers:{...x.stickers,[sel]:[...(x.stickers[sel]||[]),e]}}))}>{e}</button>)}
      {stk.length>0&&<button onClick={()=>set(x=>({...x,stickers:{...x.stickers,[sel]:[]}}))}>پاک‌کردن</button>}</div>
    <div className="big">{stk.join(' ')}</div></>}
    {tab==='journal'&&<div><h3>ژورنال {faDate(sel)}</h3>
      <input placeholder="حال‌وهوا (مثلاً 😊)" value={je?.mood||''} onChange={e=>upJ({mood:e.target.value})}/>
      <textarea placeholder="سپاس‌گزاری" value={je?.gratitude||''} onChange={e=>upJ({gratitude:e.target.value})}/>
      <textarea placeholder="سه دستاورد امروز" value={je?.wins||''} onChange={e=>upJ({wins:e.target.value})}/>
      <textarea placeholder="چالش‌ها" value={je?.hard||''} onChange={e=>upJ({hard:e.target.value})}/>
      <textarea rows={8} placeholder="نوشتن آزاد" value={je?.text||''} onChange={e=>upJ({text:e.target.value})}/>
      <p className="muted">ذخیره خودکار فعال است.</p>
      <h4>تاریخچه</h4>{[...s.journal].sort((a,b)=>b.date.localeCompare(a.date)).map(j=><div className="item" key={j.id}><button onClick={()=>setSel(j.date)}>{faDate(j.date)} {j.mood}</button>
      <button onClick={()=>{if(confirm('حذف شود؟'))set(x=>({...x,journal:x.journal.filter(k=>k.id!==j.id)}))}}>🗑</button></div>)}</div>}
  </div>}

import { useState } from 'react'
import { useS, uid } from '../store'
import { todayIso, faDate, fa } from '../jalali'
type Slot={time:string;label:string;id?:string}
const hm=(m:number)=>`${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`
export default function Companion(){
  const{s,set}=useS();const d=todayIso();const[plan,setPlan]=useState<Slot[]|null>(null);const[rt,setRt]=useState('');const[rd,setRd]=useState(d);const[rh,setRh]=useState('09:00')
  const pend=s.tasks.filter(t=>!t.done)
  const overdue=pend.filter(t=>t.date<d),today=pend.filter(t=>t.date===d)
  const build=()=>{
    const q=[...overdue,...today].sort((a,b)=>a.prio-b.prio||a.date.localeCompare(b.date))
    const [h,m]=s.settings.morning.split(':').map(Number);let t=h*60+m+30,run=0;const out:Slot[]=[]
    for(const k of q){if(t+k.mins>20*60)break;out.push({time:hm(t),label:k.title,id:k.id});t+=k.mins;run+=k.mins
      if(run>=90){out.push({time:hm(t),label:'استراحت ۱۵ دقیقه‌ای'});t+=15;run=0}}
    setPlan(out)}
  const apply=()=>{if(!plan)return;set(x=>({...x,tasks:x.tasks.map(k=>{const p=plan.find(z=>z.id===k.id);return p?{...k,date:d,start:p.time}:k})}));setPlan(null)}
  const w0=new Date(Date.now()-6*864e5).toISOString().slice(0,10)
  const wk=s.tasks.filter(t=>t.date>=w0&&t.date<=d),wd=wk.filter(t=>t.done).length
  const wm=s.sessions.filter(x=>x.date>=w0).reduce((a,b)=>a+b.mins,0)
  const wins=s.tasks.filter(t=>t.done&&t.date===d)
  return <div>
    <div className="card"><h3>🌅 خلاصه صبح (ساعت {s.settings.morning})</h3>
      <p>اولویت‌ها: {today.length+overdue.length?fa(today.length+overdue.length)+' کار باز':'کاری ثبت نشده'}</p>
      <button onClick={build}>برنامه‌ریزی روز من</button>
      {plan&&<div><h4>پیشنهاد (هنوز اعمال نشده)</h4>{plan.length?plan.map((p,i)=><div className="item" key={i}>{fa(p.time)} — {p.label}</div>):<p>کاری برای برنامه‌ریزی نیست.</p>}
        <div className="row"><button onClick={apply}>تأیید و اعمال</button><button onClick={build}>ساخت دوباره</button><button onClick={()=>setPlan(null)}>رد</button></div></div>}</div>
    <div className="card"><h3>کارهای عقب‌افتاده</h3>{overdue.length?overdue.map(t=><div className="item" key={t.id}>{t.title} — {faDate(t.date)}
      <button onClick={()=>set(x=>({...x,tasks:x.tasks.map(k=>k.id===t.id?{...k,date:d}:k)}))}>انتقال به امروز</button></div>):<p>موردی نیست.</p>}</div>
    <div className="card"><h3>گزارش هفتگی (۷ روز اخیر)</h3><p>کل کارها: {fa(wk.length)} · انجام‌شده: {fa(wd)} · باقی‌مانده: {fa(wk.length-wd)} · {wk.length?fa(Math.round(wd/wk.length*100))+'٪':'—'}</p>
      <p>زمان تمرکز: {fa(wm)} دقیقه · کتاب‌های در حال خواندن: {fa(s.books.filter(b=>b.status==='reading').length)}</p></div>
    <div className="card"><h3>🌙 مرور شب (ساعت {s.settings.evening})</h3>
      <p>انجام‌شده امروز: {wins.length?wins.slice(0,3).map(w=>w.title).join('، '):'ثبت نشده'}</p>
      <p>ناتمام: {fa(today.length)} · پیشرفت: {today.length+wins.length?fa(Math.round(wins.length/(today.length+wins.length)*100))+'٪':'داده‌ای ثبت نشده'}</p></div>
    <div className="card"><h3>یادآورها</h3>
      <div className="row"><input placeholder="عنوان" value={rt} onChange={e=>setRt(e.target.value)}/><input type="date" value={rd} onChange={e=>setRd(e.target.value)}/><input type="time" value={rh} onChange={e=>setRh(e.target.value)}/>
      <button onClick={()=>{if(rt.trim()){set(x=>({...x,reminders:[...x.reminders,{id:uid(),title:rt,date:rd,time:rh,on:true}]}));setRt('')}}}>افزودن</button></div>
      {s.reminders.map(r=><label className="item" key={r.id}><input type="checkbox" checked={r.on} onChange={()=>set(x=>({...x,reminders:x.reminders.map(k=>k.id===r.id?{...k,on:!k.on}:k)}))}/>{r.title} — {faDate(r.date)} {fa(r.time)}
        <button onClick={()=>set(x=>({...x,reminders:x.reminders.filter(k=>k.id!==r.id)}))}>🗑</button></label>)}
      <small className="muted">یادآورها فقط وقتی برنامه باز است بررسی می‌شوند؛ اعلان پس‌زمینه در GitHub Pages بدون سرور Push ممکن نیست.</small></div>
  </div>}

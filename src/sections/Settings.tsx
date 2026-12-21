import { useS, exportJson, validate, empty } from '../store'
export default function Settings(){
  const{s,set}=useS()
  const imp=(f?:File)=>{if(!f)return;f.text().then(t=>{try{const o=validate(JSON.parse(t));if(!o)return alert('فایل نامعتبر');if(confirm('داده‌های فعلی جایگزین شود؟'))set(()=>o)}catch{alert('فایل نامعتبر')}})}
  const st=(p:object)=>set(x=>({...x,settings:{...x.settings,...p}}))
  return <div><label>ساعت خلاصه صبح<input type="time" value={s.settings.morning} onChange={e=>st({morning:e.target.value})}/></label>
    <label>ساعت مرور شب<input type="time" value={s.settings.evening} onChange={e=>st({evening:e.target.value})}/></label>
    <div className="row"><button onClick={()=>exportJson(s)}>پشتیبان‌گیری JSON</button><label className="btn">بازیابی<input hidden type="file" accept="application/json" onChange={e=>imp(e.target.files?.[0])}/></label>
    <button onClick={()=>{if(confirm('همه داده‌ها پاک شود؟')&&confirm('مطمئن هستید؟ بازگشت ندارد.'))set(()=>empty)}}>بازنشانی کامل</button></div></div>}

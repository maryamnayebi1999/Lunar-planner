import { useState } from 'react'
import Library from './sections/Library'
import Workspace from './sections/Workspace'
import Study from './sections/Study'
import Beauty from './sections/Beauty'
import Rest from './sections/Rest'
import Companion from './sections/Companion'
import Settings from './sections/Settings'
type Zone='library'|'workspace'|'study'|'beauty'|'rest'
const ZONES:{id:Zone;label:string;x:number;y:number;w:number;h:number;zx:number;zy:number}[]=[
 {id:'library',label:'کتابخانه ماه',x:2,y:18,w:24,h:50,zx:14,zy:40},
 {id:'workspace',label:'میز کار',x:30,y:44,w:22,h:30,zx:41,zy:60},
 {id:'study',label:'میز مطالعه و برنامه‌ریز',x:56,y:50,w:20,h:26,zx:66,zy:62},
 {id:'beauty',label:'میز آرایش',x:78,y:40,w:20,h:36,zx:88,zy:58},
 {id:'rest',label:'تخت و چرخه',x:30,y:72,w:44,h:26,zx:52,zy:85}]
const TITLES:Record<string,string>={library:'📚 کتابخانه ماه',workspace:'💻 فضای کار ماه',study:'📅 مطالعه و برنامه‌ریزی',beauty:'🪞 استودیو زیبایی',rest:'🌙 استراحت و چرخه',companion:'🌙 همراه ماه',settings:'⚙️ تنظیمات'}
export default function App(){
  const[sec,setSec]=useState<string|null>(null)
  const[zone,setZone]=useState<typeof ZONES[0]|null>(null)
  const open=(id:string)=>{const z=ZONES.find(z=>z.id===id)||null;setZone(z);setTimeout(()=>setSec(id),450)}
  const back=()=>{setSec(null);setZone(null)}
  const room:any=zone?{transformOrigin:`${zone.zx}% ${zone.zy}%`,transform:'scale(2.4)'}:{}
  return <div className="app">
    <div className="stage"><div className="room" style={room}>
      <div className="window"/><div className="moon"/>
      {ZONES.map(z=><button key={z.id} className="hot" aria-label={z.label} style={{left:z.x+'%',top:z.y+'%',width:z.w+'%',height:z.h+'%'}} onClick={()=>open(z.id)}><span>{z.label}</span></button>)}
    </div></div>
    {sec&&<div className="panel"><header><button onClick={back}>↩ بازگشت به اتاق</button><h2>{TITLES[sec]}</h2></header>
      <div className="body">{sec==='library'&&<Library/>}{sec==='workspace'&&<Workspace/>}{sec==='study'&&<Study/>}{sec==='beauty'&&<Beauty/>}{sec==='rest'&&<Rest/>}{sec==='companion'&&<Companion/>}{sec==='settings'&&<Settings/>}</div></div>}
    <nav className="dock"><button onClick={back}>🏠</button><button onClick={()=>setSec('companion')}>🌙</button><button onClick={()=>setSec('settings')}>⚙️</button></nav>
  </div>
}

import { useState } from 'react'
import { useS, uid, Product } from '../store'
import { todayIso } from '../jalali'
export default function Beauty(){
  const{s,set}=useS();const[n,setN]=useState('');const[b,setB]=useState('');const[sel,setSel]=useState<string|null>(null)
  const add=()=>{if(!n.trim())return;set(x=>({...x,products:[...x.products,{id:uid(),name:n,brand:b,cat:'',skin:'',actives:'',howto:'',fav:false,notes:''}]}));setN('');setB('')}
  const up=(id:string,p:Partial<Product>)=>set(x=>({...x,products:x.products.map(k=>k.id===id?{...k,...p}:k)}))
  const P=s.products.find(p=>p.id===sel)
  const log=s.routineLog[todayIso()]||[]
  const tog=(k:string)=>set(x=>{const c=x.routineLog[todayIso()]||[];return{...x,routineLog:{...x.routineLog,[todayIso()]:c.includes(k)?c.filter(i=>i!==k):[...c,k]}}})
  return <div>
    <div className="row"><input placeholder="نام محصول" value={n} onChange={e=>setN(e.target.value)}/><input placeholder="برند" value={b} onChange={e=>setB(e.target.value)}/><button onClick={add}>افزودن</button></div>
    <div className="shelf">{s.products.map(p=><button className="card" key={p.id} onClick={()=>setSel(p.id)}>{p.fav?'💜 ':''}{p.name}<small>{p.brand}</small></button>)}</div>
    {P&&<div className="card"><h3>{P.name}</h3>
      {(['brand','cat','skin','actives','howto','notes'] as const).map(k=><input key={k} placeholder={{brand:'برند',cat:'دسته',skin:'نوع پوست',actives:'مواد فعال',howto:'طرز استفاده',notes:'یادداشت'}[k]} value={P[k]} onChange={e=>up(P.id,{[k]:e.target.value})}/>)}
      <div className="row"><button onClick={()=>up(P.id,{fav:!P.fav})}>{P.fav?'💜':'🤍'}</button><button onClick={()=>{if(confirm('حذف شود؟')){set(x=>({...x,products:x.products.filter(k=>k.id!==P.id),routines:x.routines.map(r=>({...r,items:r.items.filter(i=>i!==P.id)}))}));setSel(null)}}}>🗑</button></div></div>}
    {s.routines.map(r=><div className="card" key={r.id}><h3>{r.name}</h3>
      {r.items.map(id=>{const p=s.products.find(k=>k.id===id);return p?<label className="item" key={id}><input type="checkbox" checked={log.includes(r.id+':'+id)} onChange={()=>tog(r.id+':'+id)}/>{p.name}
        <button onClick={()=>set(x=>({...x,routines:x.routines.map(q=>q.id===r.id?{...q,items:q.items.filter(i=>i!==id)}:q)}))}>✕</button></label>:null})}
      <select value="" onChange={e=>{const v=e.target.value;if(v)set(x=>({...x,routines:x.routines.map(q=>q.id===r.id&&!q.items.includes(v)?{...q,items:[...q.items,v]}:q)}))}}><option value="">+ افزودن محصول به روتین</option>{s.products.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></div>)}
  </div>}

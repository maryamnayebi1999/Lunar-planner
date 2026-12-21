import { useState } from 'react'
import { useS, uid, Book } from '../store'
const ST={toread:'برای خواندن',reading:'در حال خواندن',done:'تمام‌شده'}
export default function Library(){
  const{s,set}=useS();const[q,setQ]=useState('');const[f,setF]=useState('all')
  const[t,setT]=useState('');const[a,setA]=useState('');const[c,setC]=useState('')
  const upd=(id:string,p:Partial<Book>)=>set(x=>({...x,books:x.books.map(b=>b.id===id?{...b,...p}:b)}))
  const add=()=>{if(!t.trim())return;set(x=>({...x,books:[...x.books,{id:uid(),title:t,author:a,category:c,status:'toread',progress:0,fav:false,notes:''}]}));setT('');setA('');setC('')}
  const list=s.books.filter(b=>(f==='all'||b.status===f||(f==='fav'&&b.fav))&&(b.title+b.author+b.category).includes(q))
  return <div>
    <div className="row"><input placeholder="عنوان" value={t} onChange={e=>setT(e.target.value)}/><input placeholder="نویسنده" value={a} onChange={e=>setA(e.target.value)}/><input placeholder="دسته" value={c} onChange={e=>setC(e.target.value)}/><button onClick={add}>افزودن کتاب</button></div>
    <div className="row"><input placeholder="جست‌وجو" value={q} onChange={e=>setQ(e.target.value)}/>
      <select value={f} onChange={e=>setF(e.target.value)}><option value="all">همه</option><option value="toread">برای خواندن</option><option value="reading">در حال خواندن</option><option value="done">تمام‌شده</option><option value="fav">علاقه‌مندی</option></select></div>
    {list.length===0&&<p className="muted">هنوز کتابی ثبت نشده است.</p>}
    <div className="shelf">{list.map(b=><div className="card" key={b.id}>
      <b>{b.title}</b><small>{b.author} {b.category&&'· '+b.category}</small>
      <select value={b.status} onChange={e=>upd(b.id,{status:e.target.value as Book['status'],progress:e.target.value==='done'?100:b.progress})}>{Object.entries(ST).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select>
      <input type="range" min={0} max={100} value={b.progress} onChange={e=>upd(b.id,{progress:+e.target.value})}/><small>{b.progress}%</small>
      <textarea placeholder="یادداشت و نقل‌قول" value={b.notes} onChange={e=>upd(b.id,{notes:e.target.value})}/>
      <div className="row"><button onClick={()=>upd(b.id,{fav:!b.fav})}>{b.fav?'💜':'🤍'}</button>
      <button onClick={()=>{if(confirm('حذف شود؟'))set(x=>({...x,books:x.books.filter(k=>k.id!==b.id)}))}}>🗑</button></div></div>)}</div></div>}

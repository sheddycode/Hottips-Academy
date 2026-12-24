import {useState} from 'react'
import {Link} from 'react-router-dom'
import {useStore} from './store'
import {LEVELS} from './data'
export default function Layout({title,items,tab,setTab,children}){
 const {me,login}=useStore(),[open,setOpen]=useState(false)
 return <div className="min-h-screen md:flex"><div className="sticky top-0 z-20 flex items-center gap-3 bg-panel px-3 py-2 md:hidden"><button aria-label="Menu" onClick={()=>setOpen(!open)}>☰</button><b>{tab}</b></div>
  <aside className={`fixed inset-y-0 left-0 z-40 flex w-60 shrink-0 flex-col gap-1 overflow-y-auto border-r border-line bg-panel p-5 transition md:visible md:static md:translate-x-0 ${open?'translate-x-0':'invisible -translate-x-full'}`}><Link to="/" className="font-display text-3xl font-extrabold text-white no-underline">Hot<b className="text-gold">tips</b></Link><small>{me.name}</small>
   {items.map(i=><button key={i} className={`border-0 text-left ${i===tab?'bg-gold text-navy':'bg-transparent'}`} onClick={()=>{setTab(i);setOpen(false)}}>{i}</button>)}
   <button className="border-0 bg-transparent text-left" onClick={()=>login(null)}>Log out</button></aside>
  {open&&<div className="fixed inset-0 z-30 bg-black/60 md:hidden" onClick={()=>setOpen(false)}/>}
  <main className="min-w-0 flex-1 p-6"><h2>{title}</h2>{children}</main></div>
}
export function Stats({rows}){
 const count=l=>new Set(rows.filter(e=>e.level===l).map(e=>e.userId)).size
 return <div className="mb-2 grid grid-cols-2 gap-4 lg:grid-cols-4"><div className="mb-5 rounded-2xl border border-line bg-panel p-6"><small>Total students</small><h2>{new Set(rows.map(e=>e.userId)).size}</h2></div>
  {LEVELS.map((l,i)=><div className="mb-5 rounded-2xl border border-line bg-panel p-6" key={l}><small>{l}</small><h2>{count(i)}</h2></div>)}</div>
}

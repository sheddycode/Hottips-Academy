import {useState} from 'react'
import {useParams,useNavigate,Navigate} from 'react-router-dom'
import {useStore} from './store'
import {TRACKS,PLANS,today} from './data'
export default function Track(){
 const {track}=useParams(),go=useNavigate(),{db,me,add}=useStore()
 const [plan,setPlan]=useState(),[split,setSplit]=useState(false),[due,setDue]=useState('')
 if(!TRACKS[track])return <main className="mx-auto max-w-6xl px-6 py-10">Course not found.</main>
 const owned=db.enrollments.some(e=>e.userId===me?.id&&e.track===track)
 const day=n=>new Date(Date.now()+n*864e5).toLocaleDateString('en-CA')
 if(plan&&!me)return <Navigate to={'/register?next=/track/'+track}/>
 function pay(ev){
  ev.preventDefault()
  if(me.role!=='student')return alert('Use a student account to enrol.')
  const full=PLANS[plan].price
  add('enrollments',{userId:me.id,track,plan,paidAt:today(),paid:split?full/2:full,due:split?due:null,level:0,done:[],score:null,feedback:'',certs:[]});go('/dashboard')
 }
 return <main className="mx-auto max-w-6xl px-6 py-10"><h2>{TRACKS[track].name}</h2>
  {owned?<button className="border-0 bg-gold text-navy" onClick={()=>go('/dashboard')}>You’re enrolled. Open dashboard</button>:
  <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-6">{Object.entries(PLANS).map(([n,p])=><article className="mb-5 rounded-2xl border border-line bg-panel p-6" key={n}><h3>{n}</h3><h2>${p.price}</h2><ul>{p.perks.map(x=><li key={x}>{x}</li>)}</ul><button className="border-0 bg-gold text-navy" onClick={()=>setPlan(n)}>Choose {n}</button></article>)}</div>}
  {plan&&!owned&&<form className="mb-5 rounded-2xl border border-line bg-panel p-6" onSubmit={pay}><h3>Demo checkout: {plan}</h3>
   <label><input type="radio" name="m" checked={!split} onChange={()=>setSplit(false)}/> Pay ${PLANS[plan].price} now</label><br/>
   <label><input type="radio" name="m" checked={split} onChange={()=>setSplit(true)}/> Two payments of ${PLANS[plan].price/2}</label>
   {split&&<label>Date of second payment (your access pauses on this date until you pay)<input type="date" required min={day(1)} max={day(60)} value={due} onChange={e=>setDue(e.target.value)}/></label>}
   <button className="border-0 bg-gold text-navy">Pay ${split?PLANS[plan].price/2:PLANS[plan].price}</button><p>No money is charged.</p></form>}</main>
}

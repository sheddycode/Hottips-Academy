import {useStore,useNow} from './store'
import {TRACKS,LEVELS,PLANS,price,paidOf,locked} from './data'
import {downloadCert} from './cert'
export default function Student(){
 const {db,me,patch}=useStore()
 const now_=useNow()
 const mine=db.enrollments.filter(e=>e.userId===me.id)
 return <main className="mx-auto max-w-6xl px-6 py-10"><h2>Welcome, {me.name}</h2>{!mine.length&&<p>You haven’t enrolled in a course yet.</p>}
 {mine.map(e=>{
  const mats=db.materials.filter(m=>m.track===e.track&&m.level<=e.level)
  const now=mats.filter(m=>m.level===e.level),pct=now.length?Math.round(100*now.filter(m=>e.done.includes(m.id)).length/now.length):0
  const live=e.plan!=='Basic',owes=price(e)-paidOf(e)
  const payBtn=<button className="border-0 bg-gold text-navy" onClick={()=>patch('enrollments',e.id,{paid:price(e),due:null})}>Pay balance ${owes} (demo)</button>
  if(locked(e))return <section className="mb-5 rounded-2xl border border-line bg-panel p-6" key={e.id}><h3>{TRACKS[e.track].name}: access paused</h3><p>Your second payment was due on {e.due}.</p>{payBtn}</section>
  return <section className="mb-5 rounded-2xl border border-line bg-panel p-6" key={e.id}><h3>{TRACKS[e.track].name} · {e.plan} (${PLANS[e.plan].price})</h3>
   <p>Level: <b>{LEVELS[e.level]}</b> · {pct}% of this level done</p><progress className="w-full" max="100" value={pct}/>
   {owes>0&&<p>Balance due on {e.due}. {payBtn}</p>}
   {e.plan==='Elite'&&<p>Score: {e.score??'not graded yet'} {e.feedback&&'· '+e.feedback}</p>}
   <h4>Course materials</h4>{mats.map(m=><div className="flex flex-wrap items-center gap-3 border-b border-line py-3" key={m.id}>
    <label><input type="checkbox" checked={e.done.includes(m.id)} onChange={()=>patch('enrollments',e.id,{done:e.done.includes(m.id)?e.done.filter(i=>i!==m.id):[...e.done,m.id]})}/> {m.title} ({m.type}, {LEVELS[m.level]})</label>
    {!m.url?<small>Sample entry, no file yet</small>:m.type==='video'?<video className="max-w-full" controls src={m.url}/>:m.type==='image'?<img src={m.url} alt={m.title}/>:<a href={m.url} target="_blank" rel="noreferrer">Open PDF</a>}</div>)}
   <h4>Video classes</h4>{!live?<p>Live classes come with Standard and Elite.</p>:db.classes.filter(c=>c.track===e.track&&c.level===e.level&&Date.parse(c.ends)>now_).map(c=><div className="flex flex-wrap items-center gap-3 border-b border-line py-3" key={c.id}>{c.title}: {Date.parse(c.when)<=now_?<><b>Live now</b> until {new Date(c.ends).toLocaleTimeString()} <a className="btn" href={c.link} target="_blank" rel="noreferrer">Join class</a></>:<span>starts {new Date(c.when).toLocaleString()}</span>}</div>)}
   <h4>Certificates</h4>{!e.certs.length&&<p>Your instructor sends these when you complete a level.</p>}
   {e.certs.map(c=><button key={c.title} onClick={()=>downloadCert(me.name,TRACKS[e.track].name,c.title,c.date)}>Download {c.title} (PNG)</button>)}
  </section>})}</main>
}

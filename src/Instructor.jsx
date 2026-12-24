import {useState} from 'react'
import {useStore,useNow} from './store'
import {TRACKS,LEVELS,locked} from './data'
import Layout,{Stats} from './Layout'
export default function Instructor(){
 const {db,me,add,patch,remove}=useStore(),t=me.track,now=useNow()
 const [tab,setTab]=useState('Overview'),[level,setLevel]=useState(0),[err,setErr]=useState('')
 const students=db.enrollments.filter(e=>e.track===t),mats=db.materials.filter(m=>m.track===t&&m.level===level)
 const tabs=<div className="flex flex-wrap">{LEVELS.map((l,i)=><button key={l} className={i===level?'border-0 bg-gold text-navy':''} onClick={()=>setLevel(i)}>{l}</button>)}</div>
 function upload(ev){
  ev.preventDefault();const {title,file}=Object.fromEntries(new FormData(ev.target))
  add('materials',{track:t,level,title,type:file.type.startsWith('video')?'video':file.type.startsWith('image')?'image':'pdf',url:URL.createObjectURL(file)});ev.target.reset()
 }
 function start(ev){
  ev.preventDefault();const f=Object.fromEntries(new FormData(ev.target))
  const when=f.when?new Date(f.when):new Date(),ends=new Date(f.ends)
  if(ends<=when||ends<=Date.now())return setErr('End time must be after the start and in the future')
  setErr('');add('classes',{track:t,level,title:f.title,link:f.link,when:when.toISOString(),ends:ends.toISOString()});ev.target.reset()
 }
 function certify(e){
  const date=new Date().toLocaleDateString(),certs=[...e.certs,{title:LEVELS[e.level]+' Certificate',date}]
  if(e.level===2)certs.push({title:'Certificate of Graduation',date})
  patch('enrollments',e.id,{certs,level:Math.min(e.level+1,2),score:null,feedback:''})
 }
 return <Layout title={TRACKS[t].name} items={['Overview','Students','Courses','Live class']} tab={tab} setTab={setTab}>
 {tab==='Overview'&&<Stats rows={students}/>}
 {tab==='Students'&&students.map(e=>{const all=db.materials.filter(m=>m.track===t&&m.level===e.level),grad=e.certs.some(c=>c.title==='Certificate of Graduation')
  return <div className="mb-5 rounded-2xl border border-line bg-panel p-6" key={e.id}><b>{db.users.find(u=>u.id===e.userId)?.name}</b> · {e.plan} · {LEVELS[e.level]} · {all.filter(m=>e.done.includes(m.id)).length}/{all.length} done {locked(e)&&<span className="text-red-400">Payment overdue</span>}
   <input type="number" min="0" max="100" placeholder="Score out of 100" value={e.score??''} onChange={v=>patch('enrollments',e.id,{score:v.target.value===''?null:+v.target.value})}/>
   <input placeholder="Feedback" value={e.feedback} onChange={v=>patch('enrollments',e.id,{feedback:v.target.value})}/>
   {grad?<p>Graduated</p>:<button className="border-0 bg-gold text-navy" disabled={locked(e)} onClick={()=>confirm('Send certificate?')&&certify(e)}>Send {LEVELS[e.level]} certificate</button>}</div>})}
 {tab==='Courses'&&<>{tabs}<form className="mb-5 rounded-2xl border border-line bg-panel p-6" onSubmit={upload}><h3>Upload to {LEVELS[level]}</h3><input name="title" required placeholder="Title"/><input name="file" type="file" required accept="video/*,image/*,.pdf"/><button>Upload</button></form>
  {mats.map(m=><div className="flex flex-wrap items-center gap-3 border-b border-line py-3" key={m.id}>{m.title} ({m.type}) <button onClick={()=>remove('materials',m.id)}>Delete</button></div>)}</>}
 {tab==='Live class'&&<>{tabs}<form className="mb-5 rounded-2xl border border-line bg-panel p-6" onSubmit={start}><h3>{LEVELS[level]} class</h3><label>Title<input name="title" required/></label><label>Zoom or Google Meet link<input name="link" type="url" required/></label>
   <label>Start time (leave empty to start now)<input name="when" type="datetime-local"/></label><label>End time<input name="ends" type="datetime-local" required/></label>{err&&<p className="text-red-400">{err}</p>}<button className="border-0 bg-gold text-navy">Start class</button></form>
  {db.classes.filter(c=>c.track===t&&Date.parse(c.ends)>now).map(c=>{const live=Date.parse(c.when)<=now;return <div className="flex flex-wrap items-center gap-3 border-b border-line py-3" key={c.id}>{live?<b>Live</b>:'Scheduled'}: {c.title} ({LEVELS[c.level]}), ends {new Date(c.ends).toLocaleString()} {live&&<a className="btn" href={c.link} target="_blank" rel="noreferrer">Enter</a>}<button onClick={()=>live?patch('classes',c.id,{ends:new Date().toISOString()}):remove('classes',c.id)}>{live?'End now':'Cancel'}</button></div>})}</>}
 </Layout>
}

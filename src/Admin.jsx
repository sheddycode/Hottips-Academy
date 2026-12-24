import {useState} from 'react'
import {useStore} from './store'
import Layout,{Stats} from './Layout'
import {TRACKS,PLANS,price,paidOf,locked} from './data'
export default function Admin(){
 const {db,add,patch,remove}=useStore()
 const [tab,setTab]=useState('Overview')
 const name=id=>db.users.find(u=>u.id===id)?.name
 const total=db.enrollments.reduce((s,e)=>s+paidOf(e),0)
 const options=Object.entries(TRACKS).map(([k,t])=><option key={k} value={k}>{t.name}</option>)
 function instructor(ev){ev.preventDefault();add('users',{...Object.fromEntries(new FormData(ev.target)),role:'instructor',password:'password123'});ev.target.reset()}
 function testimony(ev){
  ev.preventDefault();const form=ev.target,{photo,...f}=Object.fromEntries(new FormData(form))
  const save=img=>{add('testimonials',{...f,img});form.reset()}
  if(!photo.size)return save('')
  if(photo.size>500000)return alert('Use a photo under 500 KB.')
  const r=new FileReader();r.onload=()=>save(r.result);r.readAsDataURL(photo)
 }
 return <Layout title="Super admin" items={['Overview','Payments','Instructors','Testimonials']} tab={tab} setTab={setTab}>
 {tab==='Overview'&&<><Stats rows={db.enrollments}/>{Object.entries(TRACKS).map(([k,t])=><section key={k}><h3>{t.name}</h3><Stats rows={db.enrollments.filter(e=>e.track===k)}/></section>)}</>}
 {tab==='Payments'&&<>
 <h3>Payments · ${total} total (demo)</h3><div className="overflow-x-auto"><table className="w-full border-collapse [&_td]:border-b [&_td]:border-line [&_td]:p-2 [&_td]:text-left [&_th]:p-2 [&_th]:text-left"><thead><tr><th>Student</th><th>Class</th><th>Plan</th><th>Amount</th><th>Date</th><th>Status</th></tr></thead>
  <tbody>{db.enrollments.map(e=><tr key={e.id}><td>{name(e.userId)}</td><td>{TRACKS[e.track].name}</td><td>{e.plan}</td><td>${paidOf(e)} of ${price(e)}</td><td>{e.paidAt}</td><td>{paidOf(e)>=price(e)?'Paid':locked(e)?'Overdue':'Balance due '+e.due}</td></tr>)}</tbody></table></div></>}
 {tab==='Instructors'&&<>{db.users.filter(u=>u.role==='instructor').map(u=><div className="flex flex-wrap items-center gap-3 border-b border-line py-3" key={u.id}>{u.name}<select value={u.track} onChange={v=>patch('users',u.id,{track:v.target.value})}>{options}</select><button onClick={()=>confirm('Remove instructor?')&&remove('users',u.id)}>Remove</button></div>)}
 <form className="mb-5 rounded-2xl border border-line bg-panel p-6" onSubmit={instructor}><input name="name" required placeholder="Instructor name"/><input name="email" type="email" required placeholder="Email"/><select name="track">{options}</select><button>Add instructor</button></form></>}
 {tab==='Testimonials'&&<><form className="mb-5 rounded-2xl border border-line bg-panel p-6" onSubmit={testimony}><input name="name" required placeholder="Student name"/><select name="status"><option>Doing well</option><option>Graduated</option></select><textarea name="text" required placeholder="Testimony"/><input name="photo" type="file" accept="image/*"/><button>Publish testimony</button></form>
 {db.testimonials.map(t=><div className="flex flex-wrap items-center gap-3 border-b border-line py-3" key={t.id}>{t.name}: {t.text} <button onClick={()=>remove('testimonials',t.id)}>Delete</button></div>)}</>}</Layout>
}

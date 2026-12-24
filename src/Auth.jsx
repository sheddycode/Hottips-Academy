import {useState} from 'react'
import {Link,useNavigate,useSearchParams} from 'react-router-dom'
import {useStore,uid} from './store'
export const home={admin:'/admin',instructor:'/instructor',student:'/dashboard'}
const TITLES={login:'Welcome back',register:'Create your account',forgot:'Reset your password',otp:'Enter your code',newpass:'Choose a new password'}
export default function Auth({mode}){
 const {db,add,patch,login}=useStore(),go=useNavigate(),next=useSearchParams()[0].get('next')
 const [step,setStep]=useState(),[data,setData]=useState({}),[code,setCode]=useState(),[err,setErr]=useState(''),[show,setShow]=useState(false)
 const view=step||mode
 const find=email=>db.users.find(u=>u.email===email)
 const enter=u=>{login(u.id);go(u.role==='student'&&next?next:home[u.role])}
 const send=()=>{setCode(String(Math.floor(100000+Math.random()*900000)));setStep('otp')}
 function submit(ev){
  ev.preventDefault();setErr('')
  const f=Object.fromEntries(new FormData(ev.target)),email=f.email?.trim().toLowerCase()
  if(view==='login'){const u=find(email);return u&&u.password===f.password?enter(u):setErr('Wrong email or password')}
  if(view==='register'){if(find(email))return setErr('That email already has an account');if(f.password!==f.confirm)return setErr('Passwords don’t match');setData({name:f.name,email,password:f.password});return send()}
  if(view==='forgot'){if(!find(email))return setErr('No account with that email');setData({email});return send()}
  if(view==='otp'){if(f.code!==code)return setErr('Wrong code');if(mode==='forgot')return setStep('newpass');const u={id:uid(),...data,role:'student'};add('users',u);return enter(u)}
  if(f.password!==f.confirm)return setErr('Passwords don’t match')
  patch('users',find(data.email).id,{password:f.password});setStep();go('/login')
 }
 const pass=(n,label)=><label>{label}<input name={n} type={show?'text':'password'} required minLength={view==='login'?1:8}/></label>
 return <main className="mx-auto my-3 grid max-w-5xl overflow-hidden rounded-3xl border border-line bg-panel md:my-6 md:grid-cols-2 [&>form]:p-8"><div className="hidden min-h-[520px] bg-[linear-gradient(#08152Bee,#08152B55),url(/hero.svg)] bg-cover bg-[position:70%_bottom] p-8 md:block"><h2>Read the chart before you risk the money</h2></div>
  <form key={view} onSubmit={submit}><h2>{TITLES[view]}</h2>
   {view==='register'&&<label>Full name (as on your certificate)<input name="name" required/></label>}
   {['login','register','forgot'].includes(view)&&<label>Email<input name="email" type="email" required/></label>}
   {view==='otp'&&<><p>Demo mode: your code is <b>{code}</b></p><input className="w-full text-center text-3xl tracking-[10px]" name="code" inputMode="numeric" autoComplete="one-time-code" maxLength="6" required placeholder="000000"/></>}
   {['login','register','newpass'].includes(view)&&pass('password','Password')}
   {['register','newpass'].includes(view)&&pass('confirm','Confirm password')}
   {['login','register','newpass'].includes(view)&&<button type="button" className="border-0 bg-transparent p-1 text-gold" onClick={()=>setShow(!show)}>{show?'Hide':'Show'} password</button>}
   {err&&<p className="text-red-400" role="alert">{err}</p>}
   <button className="w-full border-0 bg-gold text-navy">{{login:'Log in',register:'Send verification code',forgot:'Send code',otp:'Verify',newpass:'Save password'}[view]}</button>
   {view==='otp'&&<button type="button" className="border-0 bg-transparent p-1 text-gold" onClick={send}>Resend code</button>}
   {mode==='login'?<p><Link to="/forgot">Forgot password?</Link> · <Link to="/register">Create account</Link><br/><small>Demo: admin@, forex@ or student@hottips.test, password123</small></p>:<p><Link to="/login">Back to log in</Link></p>}
  </form></main>
}

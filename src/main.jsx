import {createRoot} from 'react-dom/client'
import {HashRouter,Routes,Route,Link,Navigate,useLocation} from 'react-router-dom'
import {StoreProvider,useStore} from './store'
import Landing,{toCourses} from './Landing'
import Auth,{home} from './Auth'
import Track from './Track'
import Student from './Student'
import Instructor from './Instructor'
import Admin from './Admin'
import './styles.css'
function App(){
 const {me,login}=useStore(),path=useLocation().pathname
 const guard=(role,el)=>me?.role===role?el:<Navigate to="/login"/>
 return <>{!['/admin','/instructor'].includes(path)&&<header className="flex flex-wrap items-center justify-between gap-3 px-6 py-4"><Link to="/" className="font-display text-3xl font-extrabold text-white no-underline">Hot<b className="text-gold">tips</b></Link><nav className="flex flex-wrap items-center gap-4">
   {path==='/'&&['Forex','Synthetic indices','Crypto'].map(n=><button className="hidden border-0 bg-transparent p-1 text-white md:inline-block" key={n} onClick={toCourses}>{n}</button>)}
   {me?<><Link to={home[me.role]}>Dashboard</Link><button onClick={()=>login(null)}>Log out</button></>:<><Link to="/login">Log in</Link><Link className="btn border-0 bg-gold text-navy min-h-12 rounded-full px-7" to="/register">Join the academy</Link></>}</nav></header>}
  <Routes><Route path="/" element={<Landing/>}/><Route path="/track/:track" element={<Track/>}/>
  {['login','register','forgot'].map(m=><Route key={m} path={'/'+m} element={<Auth key={m} mode={m}/>}/>)}
  <Route path="/dashboard" element={guard('student',<Student/>)}/><Route path="/instructor" element={guard('instructor',<Instructor/>)}/>
  <Route path="/admin" element={guard('admin',<Admin/>)}/></Routes></>
}
createRoot(document.getElementById('root')).render(<StoreProvider><HashRouter><App/></HashRouter></StoreProvider>)

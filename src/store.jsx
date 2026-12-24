import {createContext,useContext,useEffect,useState} from 'react'
import {seed} from './data'
const Ctx=createContext(),KEY='hottips-v2'
export const useStore=()=>useContext(Ctx)
export const uid=()=>Math.random().toString(36).slice(2,9)
export function useNow(){const [n,set]=useState(Date.now());useEffect(()=>{const t=setInterval(()=>set(Date.now()),15000);return()=>clearInterval(t)},[]);return n}
export function StoreProvider({children}){
 const [db,setDb]=useState(()=>{try{return JSON.parse(localStorage.getItem(KEY))||seed}catch{return seed}})
 useEffect(()=>{try{localStorage.setItem(KEY,JSON.stringify(db))}catch{}},[db])
 const add=(k,v)=>setDb(d=>({...d,[k]:[...d[k],{id:uid(),...v}]}))
 const patch=(k,id,v)=>setDb(d=>({...d,[k]:d[k].map(x=>x.id===id?{...x,...v}:x)}))
 const remove=(k,id)=>setDb(d=>({...d,[k]:d[k].filter(x=>x.id!==id)}))
 const login=id=>setDb(d=>({...d,session:id}))
 const me=db.users.find(u=>u.id===db.session)
 return <Ctx.Provider value={{db,me,add,patch,remove,login}}>{children}</Ctx.Provider>
}

import {Link} from 'react-router-dom'
import {useStore} from './store'
import {TRACKS} from './data'
const ART={forex:['M5 70L45 45L75 60L120 25L160 48L205 20L245 35L295 8','Market structure and price action','Support, resistance and trendlines','Risk and position sizing'],
synthetic:['M5 50L30 15L45 75L70 30L90 68L115 10L140 80L165 35L190 60L215 18L240 70L265 28L295 45','Volatility indices','Boom and Crash indices','Lot sizes and account protection'],
crypto:['M5 82L55 70L90 74L130 52L165 60L200 30L230 40L260 12L295 18','Spot and futures basics','Reading crypto market cycles','Wallet and exchange safety']}
export const toCourses=()=>document.getElementById('courses')?.scrollIntoView({behavior:'smooth'})
export default function Landing(){
 const {db}=useStore()
 return <><section className="bg-[linear-gradient(90deg,#08152B_30%,rgba(8,21,43,.45)),url(/hero.svg)] bg-cover bg-right-bottom"><div className="mx-auto max-w-6xl px-6 py-10 min-h-[560px] pt-20"><h1 className="max-w-xl text-4xl md:text-6xl">Read the chart before you risk the money</h1>
  <p className="max-w-md text-xl">Hottips Trading Academy teaches forex, synthetic indices and crypto step by step, with live chart practice and a community that learns together.</p>
  <button className="border-0 bg-gold text-navy min-h-12 rounded-full px-7" onClick={toCourses}>Start learning</button><button className="border-2 border-[#4A5E85] bg-transparent min-h-12 rounded-full px-7" onClick={toCourses}>See the courses</button></div></section>
 <section id="courses" className="bg-[#EEF2F9] text-navy"><div className="mx-auto max-w-6xl px-6 py-10"><h2>Choose your market</h2><div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-6">
  {Object.entries(TRACKS).map(([k,t])=>{const [d,...list]=ART[k];return <article className="flex flex-col overflow-hidden rounded-3xl bg-white" key={k}>
   <div className="p-7" style={{background:t.color}}><svg className="w-full" viewBox="0 0 300 90"><path d={d} fill="none" stroke="#fff" strokeWidth="4" strokeLinejoin="round"/></svg></div>
   <section className="flex flex-1 flex-col p-7"><h3>{t.name}</h3><p>{t.text}</p><ul className="list-disc pl-5">{list.map(x=><li key={x}>{x}</li>)}</ul><Link className="btn mt-auto border-2 border-navy bg-transparent text-center text-navy min-h-12 rounded-full px-7" to={'/track/'+k}>Learn {t.name.toLowerCase()}</Link></section></article>})}</div></div></section>
 <section className="bg-gold text-center text-navy"><div className="mx-auto max-w-6xl px-6 py-10"><h2>Your next trade can start with a plan</h2><p>Join the next Hottips class and practise on a demo account first.</p><Link className="btn min-h-12 rounded-full px-7" to="/register">Reserve my seat</Link></div></section>
 <section className="mx-auto max-w-6xl px-6 py-10"><h2>Our students and graduates</h2><div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-6">
  {db.testimonials.map(t=><figure className="mb-5 rounded-2xl border border-line bg-panel p-6" key={t.id}>{t.img&&<img src={t.img} alt={t.name}/>}<blockquote>{t.text}</blockquote><figcaption><b>{t.name}</b> · {t.status}</figcaption></figure>)}</div></section>
 <footer className="mx-auto max-w-6xl px-6 py-10"><b>Hottips Trading Academy</b><br/>Risk warning: forex, synthetic indices and crypto trading carry a high risk of loss. Education only, not financial advice. Profits are never guaranteed.</footer></>
}

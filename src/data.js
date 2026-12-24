export const TRACKS={forex:{name:'Forex trading',color:'#1F5EFF',text:'Trade major currency pairs with a clear plan.'},
synthetic:{name:'Synthetic indices',color:'#7A3CF0',text:'Volatility, Boom and Crash indices, round the clock.'},
crypto:{name:'Crypto trading',color:'#D9680F',text:'Bitcoin and altcoins without chasing hype.'}}
export const PLANS={Basic:{price:30,perks:['Course videos, PDFs and images','Level certificates']},
Standard:{price:50,perks:['Everything in Basic','Live video classes']},
Elite:{price:70,perks:['Everything in Standard','Instructor feedback on your performance']}}
export const LEVELS=['Beginner','Intermediate','Advanced']
const ids=Object.keys(TRACKS)
export const seed={
 session:null,
 users:[{id:'admin',name:'Super Admin',role:'admin',email:'admin@hottips.test',password:'password123'},
  ...ids.map((t,i)=>({id:'i-'+t,name:['Ada','Tunde','Zainab'][i]+' (instructor)',email:t+'@hottips.test',role:'instructor',track:t,password:'password123'})),
  {id:'s1',name:'Demo Student',email:'student@hottips.test',role:'student',password:'password123'},{id:'s2',name:'Overdue Student',email:'overdue@hottips.test',role:'student',password:'password123'}],
 enrollments:[{id:'e1',userId:'s1',track:'forex',plan:'Standard',paidAt:'2026-12-20',level:0,done:[],score:null,feedback:'',certs:[]},
  {id:'e2',userId:'s2',track:'forex',plan:'Elite',paidAt:'2026-11-20',paid:35,due:'2026-12-01',level:1,done:[],score:null,feedback:'',certs:[]}],
 materials:ids.flatMap(t=>LEVELS.flatMap((l,i)=>['video','pdf','image'].map(type=>({id:`${t}-${i}-${type}`,track:t,level:i,type,title:`${l} ${type==='pdf'?'workbook':type==='video'?'lesson':'chart guide'}`,url:''})))),
 classes:ids.map(t=>({id:'c-'+t,track:t,level:0,title:'Live chart session',when:'2027-01-09T18:00',ends:'2027-01-09T19:00',link:'https://meet.google.com/'})),
 testimonials:[{id:'t1',name:'Sample student',status:'Graduated',text:'Placeholder: replace with a real testimony before launch.',img:''},
  {id:'t2',name:'Sample student',status:'Doing well',text:'Placeholder: replace with a real testimony before launch.',img:''}]
}
export const price=e=>PLANS[e.plan].price
export const paidOf=e=>e.paid??price(e)
export const today=()=>new Date().toLocaleDateString('en-CA')
export const locked=e=>paidOf(e)<price(e)&&today()>=e.due

export function downloadCert(name,course,title,date){
 const c=document.createElement('canvas');c.width=1600;c.height=1130
 const x=c.getContext('2d');x.fillStyle='#08152B';x.fillRect(0,0,1600,1130)
 x.strokeStyle='#F5B841';x.lineWidth=12;x.strokeRect(40,40,1520,1050);x.textAlign='center'
 const t=(s,y,size,color='#fff')=>{x.fillStyle=color;x.font=`bold ${size}px Georgia`;x.fillText(s,800,y,1400)}
 t('HOTTIPS TRADING ACADEMY',190,44,'#F5B841');t(title,340,72);t('This is awarded to',460,32,'#B9C6DE')
 t(name,590,90,'#F5B841');t('for successfully completing',700,32,'#B9C6DE');t(course,790,52);t(date,960,32,'#B9C6DE')
 const a=document.createElement('a');a.download=`hottips-${title}-${name}.png`.replace(/\s+/g,'-');a.href=c.toDataURL('image/png');a.click()
}

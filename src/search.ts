type Page={title:string,url:string,summary:string}
const aliases:Record<string,string>={
 'managed-cybersecurity':'cyber security network protection',
 'soc':'security operations centre 24/7 monitoring',
 'ai-automation':'artificial intelligence automation',
 'department-agents':'local AI assistants bots',
 'microsoft-365':'office365 office 365 m365 outlook',
 'email-security':'spam scam phishing emails',
 'disaster-recovery':'restore lost files backups',
 'web-development':'website design web apps',
 'penetration-testing':'pentest pen testing',
 'virtual-ciso':'vciso',
 'contact':'contact details email',
 'shopify-email':'ecommerce online store'
}
const normalize=(text:string)=>text.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()

// Adjacent transpositions (e.g. "securtiy") count as one edit.
function distance(a:string,b:string){
 let previous=Array.from({length:b.length+1},(_,i)=>i)
 let older=previous
 for(let i=1;i<=a.length;i++){
   const row=[i]
   for(let j=1;j<=b.length;j++){
     row[j]=Math.min(previous[j]+1,row[j-1]+1,previous[j-1]+Number(a[i-1]!==b[j-1]))
     if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])row[j]=Math.min(row[j],older[j-2]+1)
   }
   older=previous
   previous=row
 }
 return previous[b.length]
}
function match(term:string,word:string){
 if(word===term)return 10
 if(word.startsWith(term))return 8
 const limit=term.length<3?0:term.length<6?1:term.length<10?2:3
 if(!limit||Math.abs(term.length-word.length)>limit)return 0
 const edits=distance(term,word)
 return edits<=limit?8-edits:0
}
export function search(pages:Page[],query:string){
 const phrase=normalize(query)
 if(!phrase)return []
 const terms=phrase.split(' ').filter(t=>!['for','the','of','and','a','my','to','i','need','help','with'].includes(t))
 if(!terms.length)return []
 return pages.map(page=>{
   const title=normalize(page.title)
   const slug=page.url.split('/').filter(Boolean).pop()||''
   const keys=normalize(title+' '+(aliases[slug]||'')).split(' ')
   const extra=normalize(page.summary).split(' ')
   const scores=terms.map(t=>Math.max(...keys.map(w=>match(t,w)),...extra.map(w=>match(t,w)*.55)))
   const coverage=scores.filter(Boolean).length/terms.length
   const score=coverage<.6?0:scores.reduce((sum,n)=>sum+n,0)/terms.length*coverage
   const bonus=title===phrase?30:title.startsWith(phrase)?15:title.includes(' '+phrase)?8:0
   return {page,rank:score+bonus}
 }).filter(r=>r.rank>=3.5).sort((a,b)=>b.rank-a.rank).slice(0,6).map(r=>r.page)
}

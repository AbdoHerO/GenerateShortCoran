// NODE_USE_ENV_PROXY=1 node pipeline/tiktok_retry.mjs <how many>   (docs/PUBLISHING_STRATEGY.md: 8 an evening from 21:30 UTC: 15 posts per account in any 24 h)
// retries the failed TikTok posts, newest first, one after the other; stops at the first new refusal
const H={Authorization:"Bearer proxy-injected","Content-Type":"application/json"},B="https://creatives.abdocloud.com/api/agent/v1";
const api=async(m,p,b)=>{for(let i=0;i<5;i++){const r=await fetch(B+p,{method:m,headers:H,body:b});if(r.status==429||r.status>=500){await new Promise(x=>setTimeout(x,5000*(i+1)));continue}return [r.status,await r.json()]}return [0,null]};
const [,f]=await api("GET","/posts?status=FAILED&limit=100");
let L=f.posts.filter(p=>p.kind=="TIKTOK_VIDEO"&&p.status=="FAILED").sort((a,b)=>(b.scheduledFor||"").localeCompare(a.scheduledFor||""));
const MAX=+(process.argv[2]||99);console.log("failed now",L.length);let n=0;
for(const p of L.slice(0,MAX)){
  const [s,j]=await api("POST",`/posts/${p.id}/retry`,"{}");if(s!=200){console.log("REFUSED",p.id,s,JSON.stringify(j).slice(0,200));break}
  let q;for(let i=0;i<40;i++){await new Promise(x=>setTimeout(x,8000));[,q]=await api("GET","/posts/"+p.id);if(q&&["PUBLISHED","FAILED","WAITING_USER"].includes(q.status))break}
  console.log(new Date().toISOString().slice(11,19),q?.status,q?.remoteState,(p.scheduledFor||"").slice(0,16),p.title.slice(0,45),"|",(q?.error||"").slice(0,200));
  if(q?.status!="PUBLISHED"){console.log("STOP after",n);break}n++}
console.log("DONE",n);

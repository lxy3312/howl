import fs from "node:fs";const D=(process.env.OUT||".")+"/";
export default async({ev,sl,log})=>{const[ppu,N,q]=(process.env.Q||"110,3,.9").split(",").map(Number),want=(process.env.PARTS||"b0,b1,b2,e1,e2,cr,bw").split(",");
 const box=[-1.9,2.75,1.9,-2.35],T={b0:[0,0],b1:[0,1],b2:[0,2],e1:[1,0],e2:[2,0],cr:[3,0],bw:[4,0]};const t=Date.now();log("编译",await ev("init()"),Date.now()-t);
 const meta=fs.existsSync(D+"meta.json")&&process.env.PARTS?JSON.parse(fs.readFileSync(D+"meta.json")):{};
 for(const k of want){const t0=Date.now();await ev(`begin(${T[k]},${box},${ppu})`);let s="";for(let i=0;i<4000;i++){s=await ev(`step(${N},1500)`);if(!/^\d/.test(s)){log(s);break}if(+s.split(" ")[0]>=N)break}
  const o=JSON.parse(await ev(`done(${q}${k==="b1"||k==="b2"?",["+[-.92,2.75-.25,.92,2.75+.62].map((v,i)=>Math.round((i%2?v:v+1.9)*ppu))+"]":""})`));fs.writeFileSync(D+k+".webp",Buffer.from(o.url.split(",")[1],"base64"));meta[k]={x:o.x0/ppu+box[0],y:box[1]-o.y0/ppu,w:o.w/ppu,h:o.h/ppu};log(k,s,o.w+"x"+o.h,(fs.statSync(D+k+".webp").size/1024|0)+"KB",Date.now()-t0+"ms")}
 fs.writeFileSync(D+"meta.json",JSON.stringify(meta));}

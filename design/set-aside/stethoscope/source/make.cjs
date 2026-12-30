const sharp=require(process.env.HOME+"/annai-theresa-college/site/node_modules/sharp");
const DEG=+process.argv[2]||138;
(async()=>{
const {data:d,info:{width:W,height:H}}=await sharp("mask.png").ensureAlpha().raw().toBuffer({resolveWithObject:true});
const src=await sharp("part.png").removeAlpha().raw().toBuffer();
console.log(W,H);
const cx=848,cy=177,R=171;const o=Buffer.alloc(W*H*4);
const lum=(i)=>.3*src[i]+.59*src[i+1]+.11*src[i+2];
const mix=(a,b,t)=>a.map((v,k)=>v+(b[k]-v)*t);
const blue=l=>{const t=Math.min(1,Math.max(0,(l-55)/130));return t<.5?mix([10,28,92],[29,77,211],t*2):mix([29,77,211],[168,190,250],(t-.5)*2)};
for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,r=Math.hypot(x-cx,y-cy),s=i*3;
 let c=[src[s],src[s+1],src[s+2]],a=0;
 const disc=Math.max(0,Math.min(1,R-r+.5));
 const keep=x<300||(x<600&&y<600)||(y<330&&x<760);
 const teal=src[s+1]-src[s]>14&&r>140&&x<735&&y>190;
 if(disc>0&&!teal){a=disc*255;
  const th=Math.atan2(y-cy,x-cx),conn=Math.abs(Math.atan2(Math.sin(th-2.72),Math.cos(th-2.72)))<.22;
  if(r>126&&r<164&&!conn){let q=[0,0,0],n=0;for(let k=-26;k<=26;k++){const t=th+k*.014;if(Math.abs(t-2.72)<.24||Math.abs(t+2*Math.PI-2.72)<.24)continue;const X=Math.round(cx+r*Math.cos(t)),Y=Math.round(cy+r*Math.sin(t));if(X<0||Y<0||X>=W||Y>=H)continue;const j=(Y*W+X)*3;q[0]+=src[j];q[1]+=src[j+1];q[2]+=src[j+2];n++}
   const f=Math.min(1,(r-126)/4,(164-r)/4);const g=(q[0]+q[1]+q[2])/3/n;const v=Math.min(255,g*1.25+12);c=mix(c,[v,v,Math.min(255,v*1.02)],f)}
  else{const g=lum(s);const v=Math.min(250,conn&&r>126?g*1.25+12:g);c=[v,v,Math.min(255,v*1.03)]}
 }else if(keep&&(r>190||Math.abs(Math.atan2(Math.sin(Math.atan2(y-cy,x-cx)-2.72),Math.cos(Math.atan2(y-cy,x-cx)-2.72)))<.26)){a=d[i*4+3];c=blue(lum(s))}
 o.set([...c.map(Math.round),Math.round(a)],i*4)}
const face=`<svg width="${W}" height="${H}"><defs><radialGradient id="g" cx=".42" cy=".38" r=".7"><stop offset=".6" stop-color="#fff"/><stop offset="1" stop-color="#dfe4ee"/></radialGradient></defs><circle cx="842" cy="173" r="125" fill="#0c1430" opacity=".55"/><circle cx="842" cy="173" r="122" fill="url(#g)"/></svg>`;
// put the disc centre in the middle of a big square, then turn it
const S=2600;const flat=await sharp(o,{raw:{width:W,height:H,channels:4}}).composite([{input:Buffer.from(face)}]).png().toBuffer();
const sq=await sharp({create:{width:S,height:S,channels:4,background:{r:0,g:0,b:0,alpha:0}}}).composite([{input:flat,left:S/2-cx,top:S/2-cy}]).png().toBuffer();
const rot=await sharp(sq).rotate(DEG,{background:{r:0,g:0,b:0,alpha:0}}).png().toBuffer();const m=await sharp(rot).metadata();const c=m.width/2;
const w=410,h=708;const {data:q}=await sharp(rot).extract({left:Math.round(c-300+125),top:Math.round(c-900+364),width:w,height:h}).raw().toBuffer({resolveWithObject:true});
// the tube bends over the card's edge: darker and rounded at the very top
let l=w,rr=0;for(let x=0;x<w;x++)if(q[(30*w+x)*4+3]>128){l=Math.min(l,x);rr=Math.max(rr,x)}
const mx=(l+rr)/2,hw=(rr-l)/2;console.log("tube",l,rr);
for(let y=0;y<60;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;const k=.45+.55*Math.min(1,y/55);for(let j=0;j<3;j++)q[i+j]*=k;
 const top=14*(1-Math.sqrt(Math.max(0,1-((x-mx)/hw)**2)));q[i+3]*=Math.max(0,Math.min(1,y-top+.5))}
const png=await sharp(q,{raw:{width:w,height:h,channels:4}}).png().toBuffer();
await sharp(png).resize(376).webp({quality:88,alphaQuality:95}).toFile(process.env.HOME+"/annai-theresa-college/site/public/courses/stethoscope.webp");
})()

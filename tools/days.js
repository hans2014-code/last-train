/* Picks the layout for each day's "Today's floor" and writes the list into index.html (the DAYK string).
   For every day it tries layouts 0 to 35 and keeps the first one that:
     1. can be finished with all three stars by Sam with no upgrades, never passing 80% confusion (a search plays it with the real rules), and
     2. is won by a careless player who walks straight to the train and hits whatever stands in the way.
   Run it again after changing the rules, the weekday floors (WEEK) or to add more days:
     node tools/days.js 1100          show the result for 1100 days from DAY0
     node tools/days.js 1100 --write  and put it into index.html
     node tools/days.js --check       play every day already in index.html again                     */
const fs=require('fs'),path=require('path'),file=path.join(__dirname,'..','index.html'),src=fs.readFileSync(file,'utf8');
const rules=src.slice(src.indexOf('/* ---------- Enemies'),src.indexOf('/* ---------- Drawing'));
const K=new Function(`const T=100,TOUCH=false,D=[[0,-1],[1,0],[0,1],[-1,0]],LAST=20,INK='',TOK='';let bt=0,S={coins:0,open:20,stars:{},who:'sam',own:[],tips:new Proxy({},{get:()=>1,set:()=>true}),day:{k:'',s:[0,0,0],n:0,b:0,t:0},set:{speed:1},up:{calm:0,pack:0,brave:0,bonus:0}};
const WHO={sam:{n:'Sam'},may:{n:'May',free:6},anna:{n:'Anna'},tom:{n:'Tom',free:8}},$=()=>({classList:{remove(){},add(){}},getBoundingClientRect(){}}),save=()=>{},draw=()=>{},panel=()=>{},pop=()=>{},lunge=()=>{},beep=()=>{},layout=()=>{},hide=()=>{},talk=()=>{},yell=()=>{},feel=()=>{},jingle=()=>{},buzz=()=>{},appTip=()=>'',cheer=()=>'',nextUp=()=>'',body=()=>'',swirl=()=>'',star=()=>'',look1=()=>'',setTimeout=()=>0,clearTimeout=()=>{};
${rules}
const today0=today;see=()=>{};Math.random=()=>.9;
const cp=g=>({...g,it:{...g.it},box:[...g.box],fill:[...g.fill],vis:[],seen:[],foes:g.foes.map(q=>({...q}))});
const key=g=>g.at+'|'+g.foes.map(q=>[q.at,q.hp,q.rdy,q.ch,q.rest,q.s]).join(';')+'|'+Object.keys(g.it)+'|'+g.box+'|'+g.fill+'|'+(g.steps%2)+'|'+g.free+'|'+g.coins;
const begin=(m,who)=>{today=()=>m;S.who=who||'sam';S.day={k:'',s:[0,0,0],n:0,b:0,t:0};start(0,'2027-01-01')};
/* a search over the real rules for a three-star finish */
function solve(m,width,who){begin(m,who);const n=M.n,open=i=>M.g[i]!=='#';
 const dist=a=>{const d=new Int16Array(n*n).fill(999),q=[a];d[a]=0;while(q.length){const u=q.shift();for(const t of nbs(u))if(t>=0&&open(t)&&d[t]===999){d[t]=d[u]+1;q.push(t)}}return d};
 const coins=Object.entries(M.it).filter(e=>e[1]==='coin').map(e=>+e[0]),dX=dist(M.x),dC=coins.map(dist),C=coins.length,tail=[];
 for(let mask=0;mask<1<<C;mask++){tail[mask]=[];for(let j=0;j<C;j++){if(mask>>j&1){tail[mask][j]=0;continue}let b=dX[coins[j]];if(mask){b=999;for(let i=0;i<C;i++)if(mask>>i&1)b=Math.min(b,dC[i][coins[j]]+tail[mask^1<<i][i])}tail[mask][j]=b}}
 const GAIN={water:25,map:15,compass:18,berry:10},calm=Object.entries(M.it).filter(e=>GAIN[e[1]]).map(e=>[+e[0],GAIN[e[1]],dist(+e[0])]);
 const est=g=>{let mask=0;for(let j=0;j<C;j++)if(g.it[coins[j]])mask|=1<<j;if(!mask)return dX[g.at];let b=999;for(let j=0;j<C;j++)if(mask>>j&1)b=Math.min(b,dC[j][g.at]+tail[mask^1<<j][j]);return b};
 const val=g=>{const e=est(g);let c=g.conf*3+g.tick*5+Math.max(0,e-g.free)*5,left=0,near=0;for(const[i,v,d]of calm)if(g.it[i]){left+=v*3;near=Math.max(near,v*3-d[g.at]*10)}g.lo=c-left;return c-near*.6};
 let beam=[cp(G)],won=null;val(beam[0]);
 for(let step_=0;step_<170&&beam.length&&!won;step_++){const m2=new Map();for(const g of beam)for(let k=0;k<5;k++){G=cp(g);if(k<4){const t=nbs(G.at)[k];if(t<0||(!pas(t)))continue;step(k)}else{if(!M.foes.length)continue;wait()}
   if(G.done==='win'){if(G.conf<=50&&G.got>=G.all){won={conf:G.conf,steps:G.steps,via:G.in||''};break}continue}if(G.done||G.conf>=80)continue;const q=key(G),o=m2.get(q);if(!o||o.conf*3+o.tick*5>G.conf*3+G.tick*5)m2.set(q,cp(G))}
  if(won)break;const a=[];for(const g of m2.values()){g.v=val(g);if(g.lo<=150)a.push(g)}beam=a.sort((x,y)=>x.v-y.v).slice(0,width)}
 return won}
/* a careless player: straight to the train, hitting whatever is next to them */
function direct(m,who){begin(m,who);for(let n=0;n<300&&!G.done;n++){const a=G.foes.find(q=>q.hp>0&&nbs(G.at).includes(q.at));let t;if(a)t=a.at;else{const b=G.foes.find(q=>q.k==='B'&&q.hp>0),goal=locked()?b.at:M.x,c={[G.at]:-1},q=[G.at];while(q.length){const u=q.shift();for(const v of nbs(u))if(v>=0&&pas(v)&&!(v in c)&&(!dit(v)||G.box.includes(u))&&(v!==M.x||goal===M.x)){c[v]=u;q.push(v)}}if(!(goal in c))return{done:'stuck',conf:G.conf};let r=[goal];while(c[r[0]]!==G.at)r.unshift(c[r[0]]);t=r[0]}const k=nbs(G.at).indexOf(t),s0=G.steps;step(k);if(G.steps===s0&&!G.done)wait()}return{done:G.done||'slow',conf:G.conf}}
/* a first-time player: sees only what the mist allows, remembers where they have been, heads for the train's door, picks up what they pass */
function blind(m,who){begin(m,who);const n=M.n,open=new Set([G.at]),wall=new Set,been=new Set([G.at]),goods={};
 const eye=()=>{const X=G.at%n,Y=Math.floor(G.at/n),r=G.lit>0?3:S.who==='may'?2:1,dim=!(G.lit>0)&&G.conf>=50;for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){const x=X+a,y=Y+b,far=Math.max(Math.abs(a),Math.abs(b));if(x<0||y<0||x>=n||y>=n||(dim&&far===r&&a&&b))continue;const i=y*n+x;if(pas(i)||dit(i)){open.add(i);wall.delete(i)}else wall.add(i);if(G.it[i])goods[i]=1;else delete goods[i]}};
 const md=(a,b)=>Math.abs(a%n-b%n)+Math.abs(Math.floor(a/n)-Math.floor(b/n));
 for(let k=0;k<400&&!G.done;k++){eye();const foe=G.foes.find(q=>q.hp>0&&nbs(G.at).includes(q.at));let t;
  if(foe)t=foe.at;else{const c={[G.at]:-1},d={[G.at]:0},q=[G.at];while(q.length){const u=q.shift();for(const v of nbs(u))if(v>=0&&open.has(v)&&!(v in c)&&(!dit(v)||G.box.includes(u)||G.fill.includes(v))&&(v!==M.x||!locked())){c[v]=u;d[v]=d[u]+1;q.push(v)}}
   const boss=G.foes.find(q=>q.k==='B'&&q.hp>0),goal=locked()?(open.has(boss.at)?boss.at:-1):M.x;let to=-1;
   const near=Object.keys(goods).map(Number).filter(i=>i in c&&d[i]<=3).sort((a,b)=>d[a]-d[b])[0];
   if(near!=null)to=near;else if(goal in c&&goal>=0)to=goal;else{let best=1e9;for(const i of Object.keys(c).map(Number)){if(been.has(i)&&!nbs(i).some(v=>v>=0&&!open.has(v)&&!wall.has(v)))continue;if(been.has(i))continue;const s=d[i]+md(i,M.x)*1.2;if(s<best){best=s;to=i}}
    if(to<0)for(const i of Object.keys(c).map(Number)){if(!nbs(i).some(v=>v>=0&&!open.has(v)&&!wall.has(v)))continue;const s=d[i]+md(i,M.x)*1.2;if(s<best){best=s;to=i}}}
   if(to<0||to===G.at){const v=nbs(G.at).find(v=>v>=0&&pas(v)&&v!==M.x);if(v==null)return{done:'stuck',conf:G.conf,steps:G.steps};t=v}else{let r=to;while(c[r]!==G.at)r=c[r];t=r}}
  const s0=G.steps;step(nbs(G.at).indexOf(t));been.add(G.at);if(G.steps===s0&&!G.done)wait()}
 return{done:G.done||'slow',conf:G.conf,steps:G.steps}}
return{build,make,WEEK,DAY0,DAYK,today0,solve,direct,blind}`)();
const iso=n=>new Date(n*864e5).toISOString().slice(0,10),arg=k=>+(process.argv.find(a=>a.startsWith('--'+k+'='))||'').slice(k.length+3)||0;
if(require.main===module&&process.argv.includes('--check')){const from=arg('from'),to=arg('to')||K.DAYK.length,bad=[],conf=[];
 for(let i=from;i<to;i++){const n=K.DAY0+i,f=K.WEEK[(n+4)%7],m=K.today0(iso(n)),c=parseInt(K.DAYK[i],36),same=m&&m.f===f&&m.g===(K.build(f,n*97+c)||{}).g,d=K.direct(m),w=K.solve(m,120)||K.solve(m,600)||K.solve(m,4000);conf.push(d.conf);if(!same||d.done!=='win'||!w)bad.push(iso(n)+(same?'':' other layout')+(d.done==='win'?'':' careless player '+d.done)+(w?'':' no three-star route'))}
 conf.sort((a,b)=>a-b);console.log(`days ${from} to ${to-1} (${iso(K.DAY0+from)} to ${iso(K.DAY0+to-1)}): ${bad.length} problems${bad.length?': '+bad.join('; '):''}. A careless player finishes at ${conf[0]}% to ${conf[conf.length-1]}%, middle ${conf[conf.length>>1]}%.`)}
else if(require.main===module){const N=+process.argv[2]||30,from=+(process.argv.find(a=>a.startsWith('--from='))||'').slice(7)||0,out=[],st={tries:0,none:0};const t0=Date.now();
 for(let i=from;i<from+N;i++){const n=K.DAY0+i,f=K.WEEK[(n+4)%7];let pick='.';for(let c=0;c<36;c++){const m=K.build(f,n*97+c);if(!m)continue;st.tries++;if(K.direct(m).done!=='win')continue;const w=K.solve(m,120)||K.solve(m,600);if(w){pick=c.toString(36);break}}if(pick==='.')st.none++;out.push(pick)}
 const s=out.join('');console.error(`${N} days from ${from}: ${st.none} without a checked layout, ${st.tries} layouts tried, ${((Date.now()-t0)/1000).toFixed(0)}s`);console.log(s);
 if(process.argv.includes('--write')){const a=src.replace(/DAYK='[^']*'/,`DAYK='${s}'`);if(a===src&&!src.includes(`DAYK='${s}'`))throw new Error('DAYK not found');fs.writeFileSync(file,a);console.error('written to index.html')}}
module.exports=K;

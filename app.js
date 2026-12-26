(()=>{var zt={x0:-11.4,x1:10.15,z0:-6.1,z1:6.1,h:3};var yi=.75,Df=.45,ai=1.12,Se=1.08,ar=Math.PI/2,On=0,xi=Math.PI,ol=-Math.PI/2,mn=-3.2,gn=3.2,ro=[-7.875,-6.375,-4.875],ao=[-1.875,-.375,1.125,2.625],oi={x:18,y:24,w:814,h:290,mid:361.5},on=[];function es(i,t,e,n,s,r,a={}){on.push({id:i,x:t,z:e,yaw:n,block:s,chart:r,sx:t-Math.sin(n)*(yi/2+Df),sz:e-Math.cos(n)*(yi/2+Df),...a})}var ns=(i,t,e,n,s,r,a,o,c)=>i.forEach((l,h)=>{let u=l[0]==="*";es(u?l.slice(1):l,t[h],e,n,s,[r+a*h,o,a,c],{vacant:u})});es("boss",-9,mn,ar,"A",[18,41,62,124],{boss:!0});ns(["111","113","116"],ro,mn-yi/2,On,"A",90,89,41,62);ns(["112","*115","117"],ro,mn+yi/2,xi,"A",90,89,103,62);ns(["301","305","602","603"],ao,mn-yi/2,On,"B",366,84.2,41,62);ns(["303","302","*-","601"],ao,mn+yi/2,xi,"B",366,84.2,103,62);es("101",-9,gn,ar,"C",[19,185,63,123]);ns(["503","203","202"],ro,gn-yi/2,On,"C",82,91.6,185,61.5);ns(["501","502","201"],ro,gn+yi/2,xi,"C",82,91.6,246.5,61.5);ns(["808","807","809","802"],ao,gn-yi/2,On,"D",366,84.2,185,61.5);ns(["806","801","803","805"],ao,gn+yi/2,xi,"D",366,84.2,246.5,61.5);es("102",7.35,-3.575,On,"E",[713,24,118,61]);es("105",6.975,-2.45,ar,"E",[713,85,59,115],{tall:!0});es("103",7.725,-2.45,ol,"E",[772,85,59,115],{tall:!0});es("107",6.975,-.95,ar,"E",[713,200,59,114],{tall:!0});es("106",7.725,-.95,ol,"E",[772,200,59,114],{tall:!0});var Qr=Object.fromEntries(on.map(i=>[i.id,i])),ee=(i,t,e,n,s,r)=>({x0:i,x1:t,z0:e,z1:n,h:s,name:r}),Uf=[ee(-9.375,-4.125,mn-.75,mn+.75,.74,"desk"),ee(-2.625,3.375,mn-.75,mn+.75,.74,"desk"),ee(-9.375,-4.125,gn-.75,gn+.75,.74,"desk"),ee(-2.625,3.375,gn-.75,gn+.75,.74,"desk"),ee(6.6,8.1,-3.95,-.2,.74,"desk")],an=.02,cl=[ee(-8.625,-4.125,mn-an,mn+an,ai),ee(-2.625,3.375,mn-an,mn+an,ai),ee(-8.625,-4.125,gn-an,gn+an,ai),ee(-2.625,3.375,gn-an,gn+an,ai),ee(-8.625-an,-8.625+an,mn-.75,mn+.75,ai),ee(-8.625-an,-8.625+an,gn-.75,gn+.75,ai),ee(7.35-an,7.35+an,-3.2,-.2,ai),ee(6.6,8.1,-3.2-an,-3.2+an,ai)],qn=.62,_i=[ee(-9.2,-5,qn-.28,qn+.28,Se,"cab"),ee(-1.7,3.2,qn-.28,qn+.28,Se,"cab"),ee(4.35,4.91,-6.1,-1,Se,"cab")],vi=ee(-3.725,-3.025,qn-.35,qn+.35,3,"pillar"),ll=[ee(-10.05,-9.67,-6.05,-5.72,.62,"bin"),ee(-9.6,-9.22,-6.05,-5.72,.62,"bin")],ta=ee(-9.12,-8.74,-6.1,-5.74,1.25,"cooler"),Oi=ee(-8.65,-5.7,-6.1,-5.5,.92,"pantry"),ea=ee(-5.64,-4.8,-6.1,-5.6,1.6,"appliance"),na=ee(-4.76,-3.96,-6.1,-5.48,1.75,"fridge"),oo=[{...ee(-2.65,3.4,-6.1,-5.65,1.5,"locker"),face:On,n:6},{...ee(-11.4,-10.95,-4.15,-2.25,1.75,"locker"),face:ar,n:2},{...ee(-11.4,-10.95,2.25,4.15,1.5,"locker"),face:ar,n:2},{...ee(4.95,8.75,-6.1,-5.65,1.75,"locker"),face:On,n:4}],Es=ee(-11.32,-10.62,-6.1,-5.42,1.05,"printer"),co={x:(_i[2].x0+_i[2].x1)/2,z:-4.2},bi=ee(9.77,10.15,-2.1,1.2,1.95,"shelf"),hl=[ee(-11.3,-10.85,.1,.55,.9,"plant"),ee(9.55,10,-5.95,-5.5,.9,"plant"),ee(9.6,10.05,1.85,2.3,.9,"plant"),ee(4.45,4.9,5.55,6,.9,"plant")],or=ee(9.45,10.01,5.42,5.98,.5,"tree"),Be={z:-1.2,w:1.7,h:2.15},je={x0:4.3,z0:1.7,gate:[2.05,3.15]},rr={w:ee(je.x0-.06,je.x0+.06,je.z0,zt.z1,zt.h),n:ee(je.x0,zt.x1,je.z0-.06,je.z0+.06,zt.h)},Nf=[...Uf,..._i,vi,...ll,ta,Oi,ea,na,...oo,Es,bi,...hl,or,rr.n,{...rr.w,z1:je.gate[0]},{...rr.w,z0:je.gate[1]}],_m=[...Uf,...cl,..._i,vi,ta,Oi,ea,na,...oo,Es,bi],lo=[{kind:"dessert",x:1.1,z:qn+.69,yaw:xi},{kind:"dessert",x:1.9,z:qn+.69,yaw:xi},{kind:"dessert",x:2.6,z:qn+.69,yaw:xi},{kind:"dessert",x:1.1,z:qn-.72,yaw:On},{kind:"dessert",x:1.9,z:qn-.72,yaw:On},{kind:"dessert",x:2.6,z:qn-.72,yaw:On},{kind:"coffee",x:-7.125,z:-5.15,yaw:xi},{kind:"coffee",x:-8.65,z:-5.15,yaw:xi},{kind:"gaze",x:7.6,z:5.65,yaw:On},{kind:"gaze",x:5.4,z:5.65,yaw:On},{kind:"gaze",x:-10.6,z:5.65,yaw:On}],kf=[{kind:"print",x:-10.97,z:-4.98,yaw:xi},{kind:"print",x:5.27,z:co.z,yaw:ol}],ul=[[-7.9,-5.1],[-3.4,-5.2],[-.6,-5.15],[2.6,-5.15],[7.35,-5.17],[9.35,-3.6],[9.05,.7],[7.2,4.2],[4.2,.4],[5.4,-1.7],[3.82,3.6],[-7.4,-.7],[-3.4,-.7],[.4,-.7],[2.8,-.7],[-7.4,1.28],[-3.4,1.5],[.4,1.28],[2.8,1.28],[-7.4,5.4],[-3.4,5.4],[.4,5.4],[3,5.4],[-10.5,3.4],[-10.5,-3.6],[-3.4,-3.2],[-3.4,3.2],[-10.2,0]].map(([i,t])=>({x:i,z:t})),Of=.3,le=(i,t,e)=>i<t?t:i>e?e:i,ke=i=>(i=(i+Math.PI)%(Math.PI*2),i<0&&(i+=Math.PI*2),i-Math.PI),Vt=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z);function Ff(i,t,e){for(let n=0;n<2;n++){for(let s of Nf){let r=le(i.x,s.x0,s.x1),a=le(i.z,s.z0,s.z1),o=i.x-r,c=i.z-a,l=Math.hypot(o,c);if(!(l>=t))if(l>1e-6)i.x=r+o/l*t,i.z=a+c/l*t;else{let h=[[i.x-s.x0,-1,0],[s.x1-i.x,1,0],[i.z-s.z0,0,-1],[s.z1-i.z,0,1]].sort((u,f)=>u[0]-f[0])[0];i.x+=h[1]*(h[0]+t),i.z+=h[2]*(h[0]+t)}}for(let s of on){if(s.id===e)continue;let r=i.x-s.sx,a=i.z-s.sz,o=Math.hypot(r,a),c=t+Of;o<c&&o>1e-6&&(i.x=s.sx+r/o*c,i.z=s.sz+a/o*c)}i.x=le(i.x,zt.x0+t,zt.x1-t),i.z=le(i.z,zt.z0+t,zt.z1-t)}return i}function ho(i,t,e,n,s,r,a){let o=s-t,c=r-e,l=0,h=1;if(Math.abs(o)<1e-6){if(t<i.x0||t>i.x1)return!1}else{let u=(i.x0-t)/o,f=(i.x1-t)/o;if(u>f&&([u,f]=[f,u]),l=Math.max(l,u),h=Math.min(h,f),l>h)return!1}if(Math.abs(c)<1e-6){if(e<i.z0||e>i.z1)return!1}else{let u=(i.z0-e)/c,f=(i.z1-e)/c;if(u>f&&([u,f]=[f,u]),l=Math.max(l,u),h=Math.min(h,f),l>h)return!1}return Math.min(n+(a-n)*l,n+(a-n)*h)<i.h}function ia(i,t,e,n,s,r){for(let a of _m)if(ho(a,i,t,e,n,s,r))return!1;return!0}var ws=.25,Ye=Math.ceil((zt.x1-zt.x0)/ws),Ss=Math.ceil((zt.z1-zt.z0)/ws),jr=new Uint8Array(Ye*Ss),sa=i=>zt.x0+(i+.5)*ws,ra=i=>zt.z0+(i+.5)*ws,zf=(i,t,e=.27)=>{if(i<zt.x0+e||i>zt.x1-e||t<zt.z0+e||t>zt.z1-e)return!1;let n=e*e,s=(e+Of)**2;for(let r of Nf){let a=i-le(i,r.x0,r.x1),o=t-le(t,r.z0,r.z1);if(a*a+o*o<n)return!1}for(let r of on){let a=i-r.sx,o=t-r.sz;if(a*a+o*o<s)return!1}return!0};for(let i=0;i<Ss;i++)for(let t=0;t<Ye;t++)jr[i*Ye+t]=zf(sa(t),ra(i))?1:0;function so(i,t){let e=Math.floor((i-zt.x0)/ws),n=Math.floor((t-zt.z0)/ws),s=null,r=1e9;for(let a=0;a<12;a++){for(let o=n-a;o<=n+a;o++)for(let c=e-a;c<=e+a;c++){if(c<0||o<0||c>=Ye||o>=Ss||Math.max(Math.abs(c-e),Math.abs(o-n))!==a||!jr[o*Ye+c])continue;let l=Math.hypot(sa(c)-i,ra(o)-t);l<r&&(r=l,s=[c,o])}if(s&&a*ws>r)break}return s}var Bf=(i,t)=>{let e=Vt(i,t),n=Math.ceil(e/.12);for(let s=0;s<=n;s++)if(!zf(i.x+(t.x-i.x)*s/n,i.z+(t.z-i.z)*s/n,.24))return!1;return!0};function Ts(i,t){let e=so(i.x,i.z),n=so(t.x,t.z);if(!e||!n)return[{x:t.x,z:t.z}];let s=e[1]*Ye+e[0],r=n[1]*Ye+n[0],a=new Float32Array(Ye*Ss).fill(1e9),o=new Int32Array(Ye*Ss).fill(-1),c=new Uint8Array(Ye*Ss),l=[[0,s]];a[s]=0;let h=x=>{l.push(x);let g=l.length-1;for(;g;){let p=g-1>>1;if(l[p][0]<=l[g][0])break;[l[p],l[g]]=[l[g],l[p]],g=p}},u=()=>{let x=l[0],g=l.pop();if(l.length){l[0]=g;let p=0;for(;;){let v=p,M=p*2+1;if(M<l.length&&l[M][0]<l[v][0]&&(v=M),M+1<l.length&&l[M+1][0]<l[v][0]&&(v=M+1),v===p)break;[l[v],l[p]]=[l[p],l[v]],p=v}}return x};for(;l.length;){let[,x]=u();if(c[x])continue;if(c[x]=1,x===r)break;let g=x%Ye,p=x/Ye|0;for(let v=-1;v<=1;v++)for(let M=-1;M<=1;M++){if(!M&&!v)continue;let _=g+M,I=p+v;if(_<0||I<0||_>=Ye||I>=Ss)continue;let T=I*Ye+_;if(!jr[T]||c[T]||M&&v&&(!jr[p*Ye+_]||!jr[I*Ye+g]))continue;let A=a[x]+(M&&v?1.414:1);A<a[T]&&(a[T]=A,o[T]=x,h([A+Math.hypot(_-n[0],I-n[1]),T]))}}let f=[];for(let x=r;x>=0;x=o[x])f.push({x:sa(x%Ye),z:ra(x/Ye|0)});f.reverse();let d=[],m=0;for(;m<f.length-1;){let x=f.length-1;for(;x>m+1&&!Bf(f[m],f[x]);)x--;d.push(f[x]),m=x}return d.length||d.push(f[f.length-1]),d}var Hf=(i,t)=>{let e=Ts(i,t),n=so(i.x,i.z);return n&&!Bf(i,e[0])&&e.unshift({x:sa(n[0]),z:ra(n[1])}),e},cn=i=>{let t=so(i.sx-Math.sin(i.yaw)*.55,i.sz-Math.cos(i.yaw)*.55);return{x:sa(t[0]),z:ra(t[1])}};var He={phone:{n:"滑手機",see:.8,hear:1,fov:70,hide:.3,h:1.02,fun:2.6,pts:100},snack:{n:"吃零食",see:1,hear:.7,fov:80,hide:.5,h:1.15,fun:3,pts:100},shop:{n:"逛網拍",see:.8,hear:.8,fov:60,hide:.4,h:1.15,back:!0,fun:3,pts:110},video:{n:"看影片",see:.55,hear:.12,fov:50,hide:.55,h:1.15,back:!0,fun:3.4,pts:120},nap:{n:"打瞌睡",see:0,hear:1.1,fov:0,hide:.95,h:1,fun:3.9,pts:150},chat:{n:"聊天",see:.8,hear:.45,fov:95,hide:.5,h:1.2,fun:6.5,pts:120},dessert:{n:"吃點心",see:.9,hear:.5,fov:80,hide:.45,h:1.45,fun:8.8,pts:120,stand:!0},coffee:{n:"泡咖啡",see:.8,hear:.6,fov:70,hide:.45,h:1.45,fun:8.3,pts:120,stand:!0},gaze:{n:"看風景",see:.5,hear:.9,fov:60,hide:.35,h:1.45,fun:8,pts:120,stand:!0}},Tn=["phone","snack","shop","video","nap"],ci=[{n:"週一",goal:10,want:6,see:.75,hear:.65,note:"大家都還沒醒"},{n:"週二",goal:14,want:5,see:.95,hear:.8,cough:.7,note:"會咳嗽打暗號"},{n:"週三",goal:16,want:5,see:1.05,hear:.95,cough:.5,glance:.5,events:[["tea",.42,20]],note:"下午茶時間"},{n:"週四",goal:18,want:4,see:1.15,hear:1.05,cough:.6,glance:.8,events:[["dark",.45,18]],note:"好像會停電"},{n:"週五",goal:20,want:4,see:1.25,hear:1.15,cough:.7,glance:1,events:[["tea",.25,20],["dark",.62,16]],note:"心都飛走了"},{n:"加班",over:!0,goal:0,want:5,see:1,hear:1,cough:.5,glance:.6,note:"抓到一個多幾秒"}],Fi=4.3,Vf=110,Gf=40,Wf=7,Mi=[{n:"佛系老闆",goal:70,r:.42,walk:1.35,rest:[6,10],turn:0,visit:28,first:[6,9],fov:48,cone:!0,events:[["tea",.14,20]],note:"走得慢，常坐著"},{n:"精明老闆",goal:90,r:.72,walk:1.6,rest:[3,6],turn:.25,visit:20,first:[4,7],fov:55,cone:!0,events:[["dark",.2,16]],note:"偶爾突然回頭"},{n:"神出鬼沒",goal:105,r:1,walk:1.8,rest:[2,4],turn:.45,visit:15,first:[2,6],fov:58,events:[["tea",.14,18],["dark",.42,14]],note:"看不到視線範圍"}],Xf=120,uo={start:80,up:10,down:3},An={stale:.6,tire:.04,away:{stale:.15,tire:.1},rest:.08,hide:.6,desk:.3,calm:.32,calmSeen:.18,glare:2.2,soft:.6},fo=i=>Tn[2*((i/100|0)+i%100)%Tn.length],po={roam:.24,out:2,print:[7,13]},Ue={len:120,quota:50,wait:.2,mercy:.55,sorry:2.4,scold:2,calm:1,crowd:.12,fewer:.6,days:[0,2,4]},li={day:1e3,cut:100},aa={phone:["客戶傳來的","我在看時間","家裡有急事","在回公司群組","鬧鐘響了啦"],snack:["早餐還沒吃","血糖有點低","幫大家試吃","丟掉太浪費","這是藥"],shop:["幫公司比價","在找文具","廣告自己跳的","只是看運費"],video:["這是線上課程","廣告關不掉","在學剪片","它自己播的"],nap:["我在想事情","眼睛休息一下","剛滴眼藥水","我在聽電話"],chat:["我們在開會","在交接工作","討論公事啦","對方先開口的"],dessert:["快過期了","我才吃一口","幫忙收拾啦","不吃會壞掉"],coffee:["提神才能加班","幫主管泡的","等水滾而已","順便洗杯子"],gaze:["看會不會下雨","眼睛要看遠方","在找靈感","窗戶沒關好"],away:["我去廁所","去拿影印","剛剛去開會"]},$f=["冤枉啊","我在上班耶","我在趕報表","這是正事"],qf=["抱歉抱歉","是我看錯了","你忙你忙","當我沒來過"],fl=["在忙什麼","很閒嗎","我看到了","收起來","扣你薪水"],Yf={phone:"叮咚",snack:"喀滋喀滋",shop:"嘿嘿",video:"噗哧",nap:"呼嚕呼嚕",chat:"嘻嘻",dessert:"好吃",coffee:"咕嚕咕嚕",gaze:"哈啊"};var dl=Math.PI/180,oa=1.2,is=1.6,Zf=.92,vm=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Jf=(i,t)=>ke(Math.atan2(t.x-i.x,t.z-i.z)-i.yaw-(i.head||0)),ss=(i,t,e)=>{let n=ke(t-i.yaw);return i.yaw=ke(i.yaw+le(n,-e,e)),Math.abs(n)},Si=class{constructor({mode:t,level:e=0,seat:n=null,seed:s=Date.now(),favs:r={},hunt:a=t==="boss",cfg:o=a?ci[e]:Mi[e]}){this.hunt=a,this.players=[],this.mode=t,this.level=e,this.rng=vm(s),this.t=0,this.events=[],this.over=null,this.cfg=o,this.len=a?o.over?Gf:Vf:Xf,this.left=this.len;let c=Qr.boss;this.boss={x:c.sx,z:c.sz,yaw:c.yaw,head:0,crouch:!1,v:0,noise:0,st:"sit",timer:3,path:null,act:0,say:"",sayT:0,sayMax:0},this.staff=on.filter(l=>!l.vacant&&!l.boss).map(l=>({id:l.id,seat:l,x:l.sx,z:l.sz,yaw:l.yaw,head:0,sit:!0,state:"work",kind:null,last:null,timer:0,aware:0,cool:1+this.rng()*6,v:0,caught:0,glance:2+this.rng()*4,path:null,partner:null,fresh:0,fav:r[l.id]||fo(l.id),say:"",sayT:0,sayMax:0,cue:0,paper:!1})),this.byId=Object.fromEntries(this.staff.map(l=>[l.id,l])),this.score=0,this.hearts=3,this.combo=0,this.comboT=0,this.caught=0,this.wrong=0,this.log=[],this.target=null,this.aimT=-9,this.ev=null,this.evI=0,this.dark=!1,this.errT=5,a&&Object.assign(this.boss,cn(c),{st:"play"}),this.me=t==="boss"?this.boss:this.enroll(this.byId[n]||this.staff[0])}enroll(t){return t.me=!0,t.cool=1e9,this.players.includes(t)||this.players.push(t),Object.assign(t,{sus:0,fun:0,work:uo.start,tired:{},strikes:0,awayT:0,lock:0,standT:0,home:!1,held:!1,sinceVisit:this.cfg.visit?this.cfg.visit-this.rand(...this.cfg.first):0,call:!1,seen:!1,rise:!1,ctx:null,ctxOn:!1,funBy:{},coughCd:0})}emit(t,e={}){this.events.push({t,...e})}rand(t,e){return t+(e-t)*this.rng()}pick(t){return t[this.rng()*t.length|0]}get vis(){return this.dark?.45:1}talk(t,e,n=2.2,s=0){t.say=this.pick(e),t.sayMax=n,t.sayT=n+s}sees(t,e,n,s,r,a){let o=Vt(t,n);return o>a*this.vis||o>.5&&Math.abs(Jf(t,n))>r*dl?!1:ia(t.x,t.z,e,n.x,n.z,s)}bossEye(){return this.boss.crouch?Zf:this.boss.st==="sit"?oa:is}exposed(t){let e=this.boss,n=He[t.kind];return!(!n||!ia(e.x,e.z,this.bossEye(),t.x,t.z,n.h)||n.back&&t.sit&&Math.abs(ke(Math.atan2(e.x-t.x,e.z-t.z)-t.yaw))<80*dl)}staffSeesBoss(t,e=8){let n=He[t.kind];return this.sees(t,t.sit?oa:is,this.boss,this.boss.crouch?Zf:this.boss.st==="sit"?oa:is,n?n.fov:85,e)}step(t,e={}){this.over||(this.t+=t,this.left=Math.max(0,this.left-t),this.stepEvent(t),this.hunt?this.stepBossPlayer(t,e):(this.stepBossAI(t),this.stepMe(t,e)),this.stepStaff(t),!this.over&&(this.mode==="boss"?(this.findTarget(),this.left<=0&&this.finish(this.cfg.over||this.caught>=this.cfg.goal)):this.fun>=this.cfg.goal?this.finish(!0):this.left<=0&&this.finish(!1,"time")))}finish(t,e=""){let n=0;this.mode==="boss"?t&&!this.cfg.over&&(n=1+(this.caught>=this.cfg.goal+3?1:0)+(this.wrong===0?1:0)):t&&(n=3-this.strikes),this.over={win:t,why:e,stars:n},this.emit("end",this.over)}payroll(){var e;let t={};for(let n of this.staff)(t[e=Math.max(0,li.day-li.cut*n.caught)]||(t[e]=[])).push(n.id);return Object.entries(t).map(([n,s])=>({pay:+n,ids:s.sort()})).sort((n,s)=>s.pay-n.pay)}stepEvent(t){let e=(this.cfg.events||[])[this.evI];if(this.dark=!1,!e)return;if(!this.ev){if(this.t<e[1]*this.len)return;this.ev={type:e[0],left:e[2]},this.emit("event",{type:e[0],on:!0}),e[0]==="tea"&&this.startTea()}let n=this.ev;if(n.left-=t,this.dark=n.type==="dark",n.left<=0){if(n.type==="tea")for(let s of this.staff)s.tea&&!s.me&&(s.tea=!1,s.state!=="scold"&&this.goBack(s,1.5));this.dark=!1,this.ev=null,this.evI++,this.emit("event",{type:n.type,on:!1})}}startTea(){let t=lo.filter(s=>s.kind==="dessert"),e=this.players.length?2:0;this.staff.filter(s=>!s.me&&s.state==="work").sort(()=>this.rng()-.5).slice(0,t.length-e).forEach((s,r)=>{s.tea=!0,this.send(s,t[e&&r>1?r+1:r],1.3)})}move(t,e,n,s,r){let a=e.mx||0,o=e.mz||0,c=Math.hypot(a,o);c>1&&(a/=c,o/=c);let l=Math.min(1,n*12);t.vx=(t.vx||0)+(a*s-(t.vx||0))*l,t.vz=(t.vz||0)+(o*s-(t.vz||0))*l;let h=t.x,u=t.z;t.x+=t.vx*n,t.z+=t.vz*n,Ff(t,.24,r),t.v=Math.hypot(t.x-h,t.z-u)/n,c>.08&&ss(t,Math.atan2(a,o),11*n)}stepBossPlayer(t,e){let n=this.boss;n.act=Math.max(0,n.act-t),this.comboT-=t,this.comboT<=0&&(this.combo=0),n.crouch=!!e.sneak,n.act>.4?(n.v=0,n.vx=n.vz=0):this.move(n,e,t,n.crouch?1.45:2.75),n.noise=n.crouch?n.v>.3?.8:0:n.v/2.75*4.3,e.grab&&n.act<=0&&this.grab()}inReach(t){let e=this.boss,n=Vt(e,t);return n<=Fi&&(n<1.9||ia(e.x,e.z,is,t.x,t.z,is))}findTarget(){let t=this.boss,e=null,n=1e9;if(t.act<=.3)for(let s of this.staff){if(s.state==="scold")continue;let r=Vt(t,s),a=Math.abs(Jf(t,s)),o=s.state==="slack"||s.state==="hide";if(o?!this.inReach(s):r>1.75||a>85*dl&&r>.9||!ia(t.x,t.z,t.crouch?1.15:is,s.x,s.z,oa))continue;let c=r+a*.75-(o?20:0)-(s===this.target?.4:0);c<n&&(n=c,e=s)}n<0?this.aimT=this.t:this.t-this.aimT<.45&&(e=null),this.target=e}grab(){let t=this.boss,e=this.target;if(t.act=.6,!e){this.emit("miss");return}t.yaw=Math.atan2(e.x-t.x,e.z-t.z),t.act=1.25,this.judge(e)}judge(t){if(t.state==="slack"||t.state==="hide"){this.combo=this.comboT>0?this.combo+1:1,this.comboT=11;let e=Math.round(He[t.kind].pts*(1+.25*(Math.min(this.combo,5)-1))+(t.state==="hide"?50:0));this.caught++,t.caught++,this.score+=e,this.log.push({id:t.id,kind:t.kind,t:this.t}),this.cfg.over&&(this.left=Math.min(60,this.left+Math.max(1.5,Wf-this.caught*.3))),this.emit("catch",{id:t.id,pts:e,combo:this.combo,kind:t.kind,late:t.state==="hide"}),this.talk(t,aa[t.kind],2.4,.45);let n=t.partner;this.scold(t,1.6,22),n&&n.state==="slack"&&(n.aware+=.35);for(let s of this.staff)s===t||Vt(s,t)>3.2||(s.state==="slack"?s.aware+=.3:s.cool=Math.max(s.cool,6))}else this.wrong++,this.hearts--,this.combo=0,t.huff=2.2,this.talk(t,$f),t.cool=Math.max(t.cool,5),this.emit("wrong",{id:t.id,out:!t.sit}),this.hearts<=0&&this.finish(!1,"hearts")}scold(t,e,n){t.partner&&(t.partner.partner=null,t.partner=null),t.state="scold",t.timer=e,t.cool=n,t.aware=0,t.v=0,t.path=null,t.head=0}standUp(t){t.sit&&(t.sit=!1,Object.assign(t,cn(t.seat)))}sitDown(t){let e=t.seat;t.sit=!0,t.x=e.sx,t.z=e.sz,t.yaw=e.yaw,t.v=0,t.path=null}send(t,e,n){this.standUp(t),t.goal=e,t.path=Ts(t,e),t.state="walk",t.speed=n,t.kind=null}taken(t){return this.staff.some(e=>!e.sit&&Vt(e,t)<.6||e.state==="walk"&&e.goal===t)}outing(){let t=0;for(let e of this.staff)!e.me&&!e.tea&&!e.sit&&(e.state==="walk"||e.state==="slack")&&e.goal?.kind!=="print"&&t++;return t}goBack(t,e){t.state="back",t.kind=null,t.aware=0,t.speed=e,t.path=Ts(t,cn(t.seat))}follow(t,e,n){if(!t.path||!t.path.length)return t.v=0,!0;let s=t.path[0],r=Vt(t,s);if(r<.08)return t.path.shift(),!t.path.length;ss(t,Math.atan2(s.x-t.x,s.z-t.z),9*e);let a=Math.min(r,n*e);return t.x+=(s.x-t.x)/r*a,t.z+=(s.z-t.z)/r*a,t.v=n,!1}startSlack(t){if(this.rng()<po.roam&&this.outing()<po.out){let s=lo.filter(r=>r.kind!=="dessert"&&!this.taken(r));if(s.length){this.send(t,this.pick(s),1.25);return}}let e=this.staff.find(s=>s!==t&&!s.me&&s.sit&&s.state==="work"&&s.cool<=2&&Math.abs(s.yaw-t.yaw)<.01&&Vt(s,t)<1.6);if(e&&this.rng()<.3){for(let[s,r]of[[t,e],[e,t]])s.state="slack",s.kind="chat",s.partner=r,s.timer=13,s.aware=0,s.fresh=0,s.cue=this.rand(.8,3);return}let n=t.fav;if(this.rng()>.5)do n=this.pick(Tn);while(n===t.last&&this.rng()<.7);this.dark&&He[n].back&&(n="phone"),t.state="slack",t.kind=t.last=n,t.timer=this.rand(9,17),t.aware=0,t.fresh=0,t.cue=this.rand(.8,3)}spook(t){t.state="hide",t.timer=He[t.kind].hide,t.aware=1,this.emit("alert",{id:t.id});let e=t.partner;e&&e.state==="slack"&&(e.aware+=.5)}alarm(t,e,n,s,r){let a=this.boss,o=0;e.see&&this.staffSeesBoss(t)&&(o+=e.see*s*(.14+2.3*Math.max(0,1-n/8)**1.7)*(a.st==="sit"?.2:1));let c=a.noise*e.hear*r;return n<c&&(o+=(1.7*(1-n/c)+.5)*r),o}stepStaff(t){let e=this.boss,n=this.cfg,s=this.hunt,r=s?n.see:.9,a=s?n.hear:.8,o=0;for(let l of this.staff)!l.me&&l.state==="slack"&&!l.tea&&o++;let c=(s?n.want:6)+(this.dark?4:0);if(o<c&&this.rng()<t*.9){let l=this.staff.filter(h=>!h.me&&h.state==="work"&&h.cool<=0&&!this.staffSeesBoss(h,5.5)&&Vt(h,e)>(s?4:2.4));l.length&&this.startSlack(this.pick(l))}if((this.errT-=t)<=0){this.errT=this.rand(...po.print);let l=this.staff.filter(u=>!u.me&&u.state==="work"&&!(u.huff>0)),h=kf.filter(u=>!this.taken(u));if(!this.dark&&l.length&&h.length){let u=this.pick(l);this.send(u,h.sort((f,d)=>Vt(u,f)-Vt(u,d))[0],1.35)}}for(let l of this.staff)if(l.huff>0&&(l.huff-=t),l.sayT>0&&(l.sayT-=t),!l.me){switch(l.cool-=t,l.state){case"work":l.head*=1-Math.min(1,t*6),n.cough&&this.maybeCough(l,t);break;case"slack":{let h=He[l.kind];l.timer-=t,l.fresh+=t;let u=0;l.partner?u=le(ke(Math.atan2(l.partner.x-l.x,l.partner.z-l.z)-l.yaw),-1.35,1.35):n.glance&&l.kind!=="nap"&&(l.glance-=t,l.glance<0&&(l.glance<-.75?(l.glance=this.rand(4,9)/n.glance,l.side=0):(l.side||(l.side=this.rng()<.5?-1:1),u=l.side*1.75))),l.head+=(u-l.head)*Math.min(1,t*9);let f=Vt(l,e),d=this.alarm(l,h,f,r,a);l.aware=d?l.aware+d*t:Math.max(0,l.aware-.22*t),l.fresh<.8&&(l.aware=Math.min(l.aware,.6)),s&&(l.cue-=t)<=0&&(l.cue=this.rand(2.6,4.2),f<9.5&&this.emit("cue",{id:l.id,kind:l.kind})),l.aware>=1?this.spook(l):l.timer<=0&&!l.tea&&(l.partner&&(l.partner.partner=null),l.partner=null,l.cool=this.rand(4,10),l.sit?(l.state="work",l.kind=null):this.goBack(l,1.3));break}case"hide":l.timer-=t,l.timer<=0&&(l.partner=null,l.cool=this.rand(6,11),l.aware=0,l.sit?(l.state="work",l.kind=null,l.smug=1.4):(l.tea=!1,this.goBack(l,2.3)));break;case"scold":l.timer-=t,l.sit||ss(l,Math.atan2(e.x-l.x,e.z-l.z),6*t),l.timer<=0&&(l.kind=null,l.tea=!1,l.sit?(l.state="work",l.sweat=6):this.goBack(l,1.9));break;case"walk":if(l.huff>0){l.v=0;break}if(this.follow(l,t,l.speed)){let h=l.goal;if(this.players.some(u=>!u.sit&&Vt(u,h)<.5)){this.goBack(l,1.3);break}Object.assign(l,{x:h.x,z:h.z,yaw:h.yaw,v:0,aware:0,fresh:0,cue:this.rand(.8,3)}),h.kind==="print"?(l.state="print",l.timer=this.rand(3.5,5.5)):(l.state="slack",l.kind=h.kind,l.timer=l.tea?99:this.rand(9,15))}break;case"print":if(l.huff>0)break;l.timer-=t,l.timer<=0&&(this.goBack(l,1.35),l.paper=!0);break;case"back":if(l.huff>0){l.v=0;break}this.follow(l,t,l.speed)&&(this.sitDown(l),l.state="work",l.paper=!1);break}l.sweat>0&&(l.sweat-=t),l.smug>0&&(l.smug-=t)}}maybeCough(t,e){if(t.cough=(t.cough||0)-e,!(t.cough>0||Vt(t,this.boss)>3.6)&&!(this.rng()>e*1.5)&&this.staffSeesBoss(t,3.6)&&(t.cough=12,!(this.rng()>this.cfg.cough))){this.emit("cough",{id:t.id}),t.coughT=1.2;for(let n of this.staff)n.state==="slack"&&!n.me&&Vt(n,t)<3.4&&(n.aware+=n.kind==="nap"?.25:n.kind==="video"?.05:.32)}}go(t,e){let n=this.boss;n.st==="sit"&&Object.assign(n,cn(Qr.boss)),n.path=Ts(n,t),n.st=e,n.goal=t,n.head=0,n.soft=n.due=!1}nextPatrol(){let t=this.boss,e=this.cfg,n=this.players.reduce((r,a)=>a.sinceVisit>(r?r.sinceVisit:e.visit)?a:r,null);if(n){this.go(n.sit?cn(n.seat):n,"go"),t.due=!0,n.sinceVisit=0;return}if(this.trips--<=0){this.trips=2+(this.rng()*4|0),this.go(cn(Qr.boss),"home");return}let s=ul.filter(r=>Vt(r,t)>3&&Vt(r,t)<11);this.go(this.pick(s.length?s:ul),"go")}answer(){let t=this.players.find(e=>e.call);return t?(t.call=!1,this.go(cn(t.seat),"call"),this.boss.who=t,!0):!1}stepBossAI(t){let e=this.boss,n=this.cfg,s=e.who||(e.who=this.players[0]);e.noise=e.v/2.75*3.1;for(let r of this.players)r.sinceVisit+=t,Vt(e,r)<2.6&&(r.sinceVisit=0);if(e.act=Math.max(0,e.act-t),e.sayT>0&&(e.sayT-=t),this.trips===void 0&&(this.trips=3),e.st==="go"||e.st==="look"||e.st==="home"){if(!e.due){for(let a of this.staff)if(!a.me&&a.state==="slack"&&a.fresh>1.2&&Vt(a,e)<5&&this.sees(e,is,a,He[a.kind].h,n.fov*.7,5)&&this.exposed(a)&&this.rng()<t*1.4){e.prey=a,this.go(a.sit?cn(a.seat):a,"chase");break}}this.answer();let r=this.players.reduce((a,o)=>o.seen&&o.sus>(a?a.sus:.4)?o:a,null);r&&(e.who=r,e.st="stare",e.timer=2.4,e.v=0)}switch(e.st){case"sit":e.v=0,e.timer-=t,e.head=Math.sin(this.t*.9)*.6,!this.answer()&&e.timer<=0&&this.nextPatrol();break;case"go":if(e.head=Math.sin(this.t*1.7)*.45,n.turn&&!e.spun&&e.path&&e.path.length&&this.rng()<t*n.turn*.22){e.st="spin",e.timer=1.1,e.back=ke(e.yaw+Math.PI),e.v=0,e.head=0,e.spun=!0;break}this.follow(e,t,n.walk)&&(e.st="look",e.timer=this.rand(.9,2),e.spun=!1);break;case"spin":e.v=0,ss(e,e.back,9*t),e.timer-=t,e.timer<=0&&(e.st="go");break;case"look":e.v=0,e.head=Math.sin(this.t*2.6)*1.1,e.timer-=t,e.timer<=0&&this.nextPatrol();break;case"home":if(e.head=Math.sin(this.t*1.7)*.4,this.follow(e,t,n.walk)){let r=Qr.boss;Object.assign(e,{x:r.sx,z:r.sz,yaw:r.yaw,st:"sit",v:0,timer:this.rand(...n.rest)})}break;case"chase":{let r=e.prey;if(e.head=0,r.state!=="slack"&&r.state!=="hide"){e.st="look",e.timer=1;break}let a=this.follow(e,t,2.35);(Vt(e,r)<1.35||a)&&(e.v=0,Vt(e,r)<2?(e.yaw=Math.atan2(r.x-e.x,r.z-e.z),r.caught++,this.emit("npc",{id:r.id,kind:r.kind}),this.talk(e,fl,1.5),this.talk(r,aa[r.kind],1.9,1.3),this.scold(r,3.4,20),e.st="scold",e.timer=3.4,e.act=3.4):(e.st="look",e.timer=1));break}case"scold":e.v=0,e.timer-=t,ss(e,Math.atan2(e.prey.x-e.x,e.prey.z-e.z),8*t),e.timer<=0&&(e.st="look",e.timer=.6);break;case"stare":e.v=0,e.head=0,ss(e,Math.atan2(s.x-e.x,s.z-e.z),6*t),e.timer-=t,e.timer<=0&&(!s||s.sus<.4&&!s.rise)&&this.nextPatrol();break;case"call":e.head=0,this.follow(e,t,2.3)&&(e.yaw=Math.atan2(s.seat.sx-e.x,s.seat.sz-e.z),s.sit&&s.state==="work"?(s.work=Math.max(s.work,38),this.emit("lecture",{who:s.id}),e.st="lecture",e.timer=2.6,e.act=2.6):this.strike(s.sit?"":"away",s));break;case"lecture":e.v=0,e.timer-=t,e.timer<=0&&this.nextPatrol();break;case"caught":e.v=0,e.timer-=t,ss(e,Math.atan2(s.x-e.x,s.z-e.z),9*t),e.timer<=0&&(this.trips=0,e.st="stare",e.timer=An.glare,e.soft=!0);break}}strike(t,e){let n=this.boss;n.who=e,this.talk(n,fl,1.6),this.talk(e,aa[t==="away"?"away":e.kind]||aa.away,2,.7),e.strikes++,e.caught++,e.sus=0,e.lock=2.4,e.state="scold",e.kind=null,n.st="caught",n.timer=2.4,n.act=2.4,n.v=0,e.work=Math.max(e.work,40),e.call=!1,e.sinceVisit=-6,this.log.push({id:e.id,t:this.t}),this.emit("strike",{why:t,n:e.strikes,who:e.id}),e.strikes>=3&&this.out(e)}out(){this.finish(!1,"strikes")}findCtx(t){if(t.sit)return null;let e=null,n=1e9,s=(a,o)=>{o<n&&(n=o,e=a)},r=Math.hypot(t.x-t.seat.sx,t.z-t.seat.sz);r<1.15&&s({kind:"sit",n:"坐下"},r-.4);for(let a of lo){let o=Vt(t,a);o<.75&&!this.staff.some(c=>c!==t&&!c.sit&&Vt(c,a)<.5)&&s({kind:a.kind,n:He[a.kind].n,x:a.x,z:a.z,yaw:a.yaw},o)}for(let a of on)if(a.vacant){let o=Math.hypot(t.x-a.sx,t.z-a.sz);o<1&&!this.staff.some(c=>c!==t&&c.sit&&c.x===a.sx&&c.z===a.sz)&&s({kind:"nap",n:"躲起來睡",x:a.sx,z:a.sz,yaw:a.yaw,sit:!0},o)}for(let a of this.staff)if(!a.me&&a.sit&&a.state!=="scold"){let o=Vt(t,a);o<1.15&&s({kind:"chat",n:"聊天",look:a,who:a.id},o+.1)}return e}stepMe(t,e,n=this.me){n.head*=1-Math.min(1,t*6),e.home&&this.homeward(n,e),this.free(t,n)&&(this.control(t,e,n),this.feel(t,n))}free(t,e){return e.lock<=0?!0:(e.lock-=t,e.v=0,e.lock<=0&&(e.state="work"),e.seen=!1,!1)}homeward(t,e){t.sit&&!t.ctxOn||(t.home=!t.home,t.path=null,t.held=t.home&&Math.hypot(e.mx||0,e.mz||0)>.2)}stroll(t,e){e.path||(e.path=Hf(e,cn(e.seat))),e.vx=e.vz=0,this.follow(e,t,2.35)&&(this.sitDown(e),e.home=!1,e.ctx=null,this.emit("sit",{home:!0}))}control(t,e,n){let s=Math.hypot(e.mx||0,e.mz||0),r=null,a=null;n.held&&(s>.2?s=0:n.held=!1),n.home&&s>.45&&(n.home=!1,n.path=null),n.sit&&!n.ctxOn?(n.standT=s>.45?n.standT+t:0,n.standT>.22?(n.standT=0,n.sit=!1,Object.assign(n,cn(n.seat)),n.state="work",n.kind=null,this.emit("stand")):e.hold&&Tn.includes(e.hold)&&(r=e.hold)):n.ctxOn||(a=n.ctx=this.findCtx(n),e.ctx&&a&&(n.home=!1,n.path=null,a.kind==="sit"?(this.sitDown(n),n.state="work",this.emit("sit"),e.ctx=!1,n.ctx=null):(n.ctxOn=a,n.from={x:n.x,z:n.z}))),n.ctxOn&&(a=n.ctxOn,e.ctx?(r=a.kind,a.x!==void 0&&(n.x=a.x,n.z=a.z,n.yaw=a.yaw),a.look&&ss(n,Math.atan2(a.look.x-n.x,a.look.z-n.z),9*t),n.sit=!!a.sit,n.v=0):(a.sit&&(n.sit=!1,Object.assign(n,n.from)),n.ctxOn=null)),r?(n.kind!==r||n.state!=="slack")&&(n.state="slack",n.kind=r,this.emit("slack",{kind:r})):n.state==="slack"&&(n.state="hide",n.timer=He[n.kind].hide*An.hide),n.state==="hide"&&(n.timer-=t,n.timer<=0&&(n.state="work",n.kind=null)),!n.sit&&!n.ctxOn&&n.state!=="hide"?n.home?this.stroll(t,n):this.move(n,e,t,2.35,n.seat.id):n.sit&&!n.ctxOn&&(n.v=0)}feel(t,e){let n=this.boss,s=this.cfg,r=e.state==="slack"||e.state==="hide",a=e.sit&&!e.ctxOn,o=e.tired;e.awayT=a?0:e.awayT+t;for(let d in o)d!==e.kind&&(o[d]=Math.min(1,o[d]+An.rest*t));if(e.state==="slack"){let d=e.kind,m=o[d]??1,x=He[d].fun*m*t;e.fun+=x,e.funBy[d]=(e.funBy[d]||0)+x;let g=Tn.includes(d)?An:An.away;o[d]=Math.max(g.stale,m-g.tire*t)}e.work=le(e.work+(a&&!r?uo.up:-uo.down)*t,0,100),e.work<=0&&!e.call&&!["call","lecture","caught"].includes(n.st)&&this.idle(e);let c=n.st==="scold"||n.st==="caught"||n.st==="lecture",l=r?He[e.kind].h:e.sit?oa:is;e.seen=!c&&this.sees(n,this.bossEye(),e,l,s.fov||62,9);let h=Vt(n,e),u=s.r||.8,f=0;if(e.seen&&(r&&this.exposed(e)?f=u*(.35+1.9*(1-h/9)**1.5)*(n.st==="sit"?An.desk:n.soft?An.soft:1):!a&&e.awayT>9&&(f=.13*u)),e.rise=f>0,e.sus=f?e.sus+f*t:Math.max(0,e.sus-(e.seen?An.calmSeen:An.calm)*t),e.sus>=1&&this.busted(e),e.coughCd-=t,r&&h<5&&n.v>.4&&e.coughCd<=0){let d=this.staff.find(m=>!m.me&&m.sit&&m.state==="work"&&Vt(m,e)<3.2&&this.staffSeesBoss(m,5));d&&(e.coughCd=9,d.coughT=1.2,this.rng()<.65&&this.emit("cough",{id:d.id,warn:!0,who:e.id}))}}idle(t){t.call=!0,t.work=12,this.emit("call",{who:t.id})}busted(t){this.strike("seen",t)}};for(let[i,t]of Object.entries({sus:"sus",fun:"fun",work:"work",fresh:"tired",strikes:"strikes",awayT:"awayT",seen:"seen",ctx:"ctx",ctxOn:"ctxOn",funBy:"funBy",rise:"rise"}))Object.defineProperty(Si.prototype,i,{get(){return this.me[t]},set(e){this.me[t]=e}});var ca=class{constructor(t,e=1){this.s=t,this.k=e,this.t=null,this.re=0,this.wait=0}input(t){let e=this.s,n=e.boss,s={};if(this.re-=t,this.wait-=t,this.wait>0)return s;if(!this.t||this.t.state!=="slack"||this.re<=0){let l=e.staff.filter(h=>h.state==="slack").map(h=>[Vt(h,n)+e.rng()*6*(1.4-this.k),h]).sort((h,u)=>h[0]-u[0])[0];if(!l)return this.t=null,s;l[1]!==this.t&&this.t&&(this.wait=.9*(1.3-this.k)),this.t=l[1],this.re=2.5,this.path=Ts(n,this.t.sit?cn(this.t.seat):this.t)}let r=this.t,a=Vt(n,r);if(e.target&&(e.target.state==="slack"||e.target.state==="hide")&&e.rng()<t*(3+9*this.k))return s.grab=!0,this.t=null,this.wait=.5*(1.4-this.k),s;for(;this.path.length&&Vt(n,this.path[0])<.25;)this.path.shift();let o=this.path[0]||r,c=Vt(n,o)||1;return s.mx=(o.x-n.x)/c,s.mz=(o.z-n.z)/c,s.sneak=this.k>.6&&a<4.6,s}};var bm=0,Kf=1,Mm=2;var i0=1,xu=2,Wi=3,ps=0,In=1,Bn=2,fs=0,wr=1,jf=2,Qf=3,td=4,Sm=5,Us=100,wm=101,Em=102,Tm=103,Am=104,Rm=200,Cm=201,Im=202,Pm=203,Yl=204,Zl=205,Lm=206,Dm=207,Um=208,Nm=209,km=210,Om=211,Fm=212,zm=213,Bm=214,Jl=0,Kl=1,jl=2,Rr=3,Ql=4,th=5,eh=6,nh=7,s0=0,Hm=1,Vm=2,ds=0,Gm=1,Wm=2,Xm=3,$m=4,qm=5,Ym=6,yu=7;var r0=300,Cr=301,Ir=302,ih=303,sh=304,mc=306,zs=1e3,Os=1001,rh=1002,Hn=1003,Zm=1004;var mo=1005;var Ei=1006,pl=1007;var Fs=1008;var Yi=1009,a0=1010,o0=1011,ba=1012,_u=1013,Bs=1014,Ti=1015,Ia=1016,vu=1017,bu=1018,Pr=1020,c0=35902,l0=1021,h0=1022,di=1023,u0=1024,f0=1025,Er=1026,Lr=1027,Mu=1028,Su=1029,d0=1030,wu=1031;var Eu=1033,zo=33776,Bo=33777,Ho=33778,Vo=33779,ah=35840,oh=35841,ch=35842,lh=35843,hh=36196,uh=37492,fh=37496,dh=37808,ph=37809,mh=37810,gh=37811,xh=37812,yh=37813,_h=37814,vh=37815,bh=37816,Mh=37817,Sh=37818,wh=37819,Eh=37820,Th=37821,Go=36492,Ah=36494,Rh=36495,p0=36283,Ch=36284,Ih=36285,Ph=36286;var Wo=2300,Lh=2301,ml=2302,ed=2400,nd=2401,id=2402;var Jm=3200,Km=3201;var m0=0,jm=1,us="",Cn="srgb",Or="srgb-linear",gc="linear",ye="srgb";var cr=7680;var sd=519,Qm=512,tg=513,eg=514,g0=515,ng=516,ig=517,sg=518,rg=519,rd=35044;var ad="300 es",$i=2e3,Xo=2001,ms=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gl=Math.PI/180,$o=180/Math.PI;function Pa(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function Qe(i,t,e){return Math.max(t,Math.min(e,i))}function ag(i,t){return(i%t+t)%t}function xl(i,t,e){return(1-e)*i+e*t}function la(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Rn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ct=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],v=s[1],M=s[4],_=s[7],I=s[2],T=s[5],A=s[8];return r[0]=a*x+o*v+c*I,r[3]=a*g+o*M+c*T,r[6]=a*p+o*_+c*A,r[1]=l*x+h*v+u*I,r[4]=l*g+h*M+u*T,r[7]=l*p+h*_+u*A,r[2]=f*x+d*v+m*I,r[5]=f*g+d*M+m*T,r[8]=f*p+d*_+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(yl.makeScale(t,e)),this}rotate(t){return this.premultiply(yl.makeRotation(-t)),this}translate(t,e){return this.premultiply(yl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yl=new Zt;function x0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function qo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function og(){let i=qo("canvas");return i.style.display="block",i}var od={};function ga(i){i in od||(od[i]=!0,console.warn(i))}function cg(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function lg(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function hg(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var oe={enabled:!0,workingColorSpace:Or,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ye&&(i.r=qi(i.r),i.g=qi(i.g),i.b=qi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ye&&(i.r=Tr(i.r),i.g=Tr(i.g),i.b=Tr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===us?gc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cd=[.64,.33,.3,.6,.15,.06],ld=[.2126,.7152,.0722],hd=[.3127,.329],ud=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fd=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);oe.define({[Or]:{primaries:cd,whitePoint:hd,transfer:gc,toXYZ:ud,fromXYZ:fd,luminanceCoefficients:ld,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:cd,whitePoint:hd,transfer:ye,toXYZ:ud,fromXYZ:fd,luminanceCoefficients:ld,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}});var lr,Dh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{lr===void 0&&(lr=qo("canvas")),lr.width=t.width,lr.height=t.height;let n=lr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=lr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qi(e[n]/255)*255):e[n]=qi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ug=0,Yo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=Pa(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(_l(s[a].image)):r.push(_l(s[a]))}else r=_l(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function _l(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Dh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fg=0,Pn=class i extends ms{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Os,s=Os,r=Ei,a=Fs,o=di,c=Yi,l=i.DEFAULT_ANISOTROPY,h=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=Pa(),this.name="",this.source=new Yo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==r0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zs:t.x=t.x-Math.floor(t.x);break;case Os:t.x=t.x<0?0:1;break;case rh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zs:t.y=t.y-Math.floor(t.y);break;case Os:t.y=t.y<0?0:1;break;case rh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=r0;Pn.DEFAULT_ANISOTROPY=1;var Oe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,_=(d+1)/2,I=(p+1)/2,T=(h+f)/4,A=(u+x)/4,P=(m+g)/4;return M>_&&M>I?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=A/n):_>I?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=P/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=A/r,s=P/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uh=class extends ms{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Pn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Yo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zi=class extends Uh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Zo=class extends Pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nh=class extends Pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==m){let g=1-o,p=c*f+l*d+h*m+u*x,v=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let I=Math.sqrt(M),T=Math.atan2(I,p*v);g=Math.sin(g*T)/I,o=Math.sin(o*T)/I}let _=o*v;if(c=c*g+f*_,l=l*g+d*_,h=h*g+m*_,u=u*g+x*_,g===1-o){let I=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=I,l*=I,h*=I,u*=I}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*u+c*d-l*f,t[e+1]=c*m+h*f+l*u-o*d,t[e+2]=l*m+h*d+o*f-c*u,t[e+3]=h*m-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vl.copy(this).projectOnVector(t),this.sub(vl)}reflect(t){return this.sub(vl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vl=new L,dd=new Zn,Ji=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hi):hi.fromBufferAttribute(r,a),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),go.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),go.copy(n.boundingBox)),go.applyMatrix4(t.matrixWorld),this.union(go)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ha),xo.subVectors(this.max,ha),hr.subVectors(t.a,ha),ur.subVectors(t.b,ha),fr.subVectors(t.c,ha),rs.subVectors(ur,hr),as.subVectors(fr,ur),As.subVectors(hr,fr);let e=[0,-rs.z,rs.y,0,-as.z,as.y,0,-As.z,As.y,rs.z,0,-rs.x,as.z,0,-as.x,As.z,0,-As.x,-rs.y,rs.x,0,-as.y,as.x,0,-As.y,As.x,0];return!bl(e,hr,ur,fr,xo)||(e=[1,0,0,0,1,0,0,0,1],!bl(e,hr,ur,fr,xo))?!1:(yo.crossVectors(rs,as),e=[yo.x,yo.y,yo.z],bl(e,hr,ur,fr,xo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},zi=[new L,new L,new L,new L,new L,new L,new L,new L],hi=new L,go=new Ji,hr=new L,ur=new L,fr=new L,rs=new L,as=new L,As=new L,ha=new L,xo=new L,yo=new L,Rs=new L;function bl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Rs.fromArray(i,r);let o=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),c=t.dot(Rs),l=e.dot(Rs),h=n.dot(Rs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var dg=new Ji,ua=new L,Ml=new L,Hs=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):dg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ua.subVectors(t,this.center);let e=ua.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ua,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ml.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ua.copy(t.center).add(Ml)),this.expandByPoint(ua.copy(t.center).sub(Ml))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bi=new L,Sl=new L,_o=new L,os=new L,wl=new L,vo=new L,El=new L,kh=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Sl.copy(t).add(e).multiplyScalar(.5),_o.copy(e).sub(t).normalize(),os.copy(this.origin).sub(Sl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(_o),o=os.dot(this.direction),c=-os.dot(_o),l=os.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*c-o,f=a*o-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Sl).addScaledVector(_o,f),d}intersectSphere(t,e){Bi.subVectors(t.center,this.origin);let n=Bi.dot(this.direction),s=Bi.dot(Bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,n,s,r){wl.subVectors(e,t),vo.subVectors(n,t),El.crossVectors(wl,vo);let a=this.direction.dot(El),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;os.subVectors(this.origin,t);let c=o*this.direction.dot(vo.crossVectors(os,vo));if(c<0)return null;let l=o*this.direction.dot(wl.cross(os));if(l<0||c+l>a)return null;let h=-o*os.dot(El);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class i{constructor(t,e,n,s,r,a,o,c,l,h,u,f,d,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,f,d,m,x,g)}set(t,e,n,s,r,a,o,c,l,h,u,f,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/dr.setFromMatrixColumn(t,0).length(),r=1/dr.setFromMatrixColumn(t,1).length(),a=1/dr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,m=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+m*l,e[5]=f-x*l,e[9]=-o*c,e[2]=x-f*l,e[6]=m+d*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,m=l*h,x=l*u;e[0]=f+x*o,e[4]=m*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=x+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,m=l*h,x=l*u;e[0]=f-x*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,d=a*u,m=o*h,x=o*u;e[0]=c*h,e[4]=m*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,d=a*l,m=o*c,x=o*l;e[0]=c*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*c,d=a*l,m=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pg,t,mg)}lookAt(t,e,n){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),cs.crossVectors(n,Fn),cs.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),cs.crossVectors(n,Fn)),cs.normalize(),bo.crossVectors(Fn,cs),s[0]=cs.x,s[4]=bo.x,s[8]=Fn.x,s[1]=cs.y,s[5]=bo.y,s[9]=Fn.y,s[2]=cs.z,s[6]=bo.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],v=n[3],M=n[7],_=n[11],I=n[15],T=s[0],A=s[4],P=s[8],S=s[12],b=s[1],C=s[5],B=s[9],H=s[13],Z=s[2],st=s[6],J=s[10],ot=s[14],j=s[3],dt=s[7],pt=s[11],k=s[15];return r[0]=a*T+o*b+c*Z+l*j,r[4]=a*A+o*C+c*st+l*dt,r[8]=a*P+o*B+c*J+l*pt,r[12]=a*S+o*H+c*ot+l*k,r[1]=h*T+u*b+f*Z+d*j,r[5]=h*A+u*C+f*st+d*dt,r[9]=h*P+u*B+f*J+d*pt,r[13]=h*S+u*H+f*ot+d*k,r[2]=m*T+x*b+g*Z+p*j,r[6]=m*A+x*C+g*st+p*dt,r[10]=m*P+x*B+g*J+p*pt,r[14]=m*S+x*H+g*ot+p*k,r[3]=v*T+M*b+_*Z+I*j,r[7]=v*A+M*C+_*st+I*dt,r[11]=v*P+M*B+_*J+I*pt,r[15]=v*S+M*H+_*ot+I*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*c*u-s*l*u-r*o*f+n*l*f+s*o*d-n*c*d)+x*(+e*c*d-e*l*f+r*a*f-s*a*d+s*l*h-r*c*h)+g*(+e*l*u-e*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+p*(-s*o*h-e*c*u+e*o*f+s*a*u-n*a*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],v=u*g*l-x*f*l+x*c*d-o*g*d-u*c*p+o*f*p,M=m*f*l-h*g*l-m*c*d+a*g*d+h*c*p-a*f*p,_=h*x*l-m*u*l+m*o*d-a*x*d-h*o*p+a*u*p,I=m*u*c-h*x*c-m*o*f+a*x*f+h*o*g-a*u*g,T=e*v+n*M+s*_+r*I;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return t[0]=v*A,t[1]=(x*f*r-u*g*r-x*s*d+n*g*d+u*s*p-n*f*p)*A,t[2]=(o*g*r-x*c*r+x*s*l-n*g*l-o*s*p+n*c*p)*A,t[3]=(u*c*r-o*f*r-u*s*l+n*f*l+o*s*d-n*c*d)*A,t[4]=M*A,t[5]=(h*g*r-m*f*r+m*s*d-e*g*d-h*s*p+e*f*p)*A,t[6]=(m*c*r-a*g*r-m*s*l+e*g*l+a*s*p-e*c*p)*A,t[7]=(a*f*r-h*c*r+h*s*l-e*f*l-a*s*d+e*c*d)*A,t[8]=_*A,t[9]=(m*u*r-h*x*r-m*n*d+e*x*d+h*n*p-e*u*p)*A,t[10]=(a*x*r-m*o*r+m*n*l-e*x*l-a*n*p+e*o*p)*A,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*d-e*o*d)*A,t[12]=I*A,t[13]=(h*x*s-m*u*s+m*n*f-e*x*f-h*n*g+e*u*g)*A,t[14]=(m*o*s-a*x*s-m*n*c+e*x*c+a*n*g-e*o*g)*A,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*f+e*o*f)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,m=r*u,x=a*h,g=a*u,p=o*u,v=c*l,M=c*h,_=c*u,I=n.x,T=n.y,A=n.z;return s[0]=(1-(x+p))*I,s[1]=(d+_)*I,s[2]=(m-M)*I,s[3]=0,s[4]=(d-_)*T,s[5]=(1-(f+p))*T,s[6]=(g+v)*T,s[7]=0,s[8]=(m+M)*A,s[9]=(g-v)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=dr.set(s[0],s[1],s[2]).length(),a=dr.set(s[4],s[5],s[6]).length(),o=dr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ui.copy(this);let l=1/r,h=1/a,u=1/o;return ui.elements[0]*=l,ui.elements[1]*=l,ui.elements[2]*=l,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,e.setFromRotationMatrix(ui),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=$i){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,m;if(o===$i)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Xo)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=$i){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*l,d=(n+s)*h,m,x;if(o===$i)m=(a+r)*u,x=-2*u;else if(o===Xo)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},dr=new L,ui=new he,pg=new L(0,0,0),mg=new L(1,1,1),cs=new L,bo=new L,Fn=new L,pd=new he,md=new Zn,Jn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return md.setFromEuler(this),this.setFromQuaternion(md,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var Jo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gg=0,gd=new L,pr=new Zn,Hi=new he,Mo=new L,fa=new L,xg=new L,yg=new Zn,xd=new L(1,0,0),yd=new L(0,1,0),_d=new L(0,0,1),vd={type:"added"},_g={type:"removed"},mr={type:"childadded",child:null},Tl={type:"childremoved",child:null},Ge=class i extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=Pa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new Jn,n=new Zn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Zt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.multiply(pr),this}rotateOnWorldAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.premultiply(pr),this}rotateX(t){return this.rotateOnAxis(xd,t)}rotateY(t){return this.rotateOnAxis(yd,t)}rotateZ(t){return this.rotateOnAxis(_d,t)}translateOnAxis(t,e){return gd.copy(t).applyQuaternion(this.quaternion),this.position.add(gd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xd,t)}translateY(t){return this.translateOnAxis(yd,t)}translateZ(t){return this.translateOnAxis(_d,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mo.copy(t):Mo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(fa,Mo,this.up):Hi.lookAt(Mo,fa,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(Hi),this.quaternion.premultiply(pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vd),mr.child=t,this.dispatchEvent(mr),mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_g),Tl.child=t,this.dispatchEvent(Tl),Tl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vd),mr.child=t,this.dispatchEvent(mr),mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,t,xg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,yg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ge.DEFAULT_UP=new L(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi=new L,Vi=new L,Al=new L,Gi=new L,gr=new L,xr=new L,bd=new L,Rl=new L,Cl=new L,Il=new L,Pl=new Oe,Ll=new Oe,Dl=new Oe,Ns=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),fi.subVectors(t,e),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){fi.subVectors(s,e),Vi.subVectors(n,e),Al.subVectors(t,e);let a=fi.dot(fi),o=fi.dot(Vi),c=fi.dot(Al),l=Vi.dot(Vi),h=Vi.dot(Al),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,m=(a*h-o*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Gi.x),c.addScaledVector(a,Gi.y),c.addScaledVector(o,Gi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Pl.setScalar(0),Ll.setScalar(0),Dl.setScalar(0),Pl.fromBufferAttribute(t,e),Ll.fromBufferAttribute(t,n),Dl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Pl,r.x),a.addScaledVector(Ll,r.y),a.addScaledVector(Dl,r.z),a}static isFrontFacing(t,e,n,s){return fi.subVectors(n,e),Vi.subVectors(t,e),fi.cross(Vi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),fi.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;gr.subVectors(s,n),xr.subVectors(r,n),Rl.subVectors(t,n);let c=gr.dot(Rl),l=xr.dot(Rl);if(c<=0&&l<=0)return e.copy(n);Cl.subVectors(t,s);let h=gr.dot(Cl),u=xr.dot(Cl);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(gr,a);Il.subVectors(t,r);let d=gr.dot(Il),m=xr.dot(Il);if(m>=0&&d<=m)return e.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(xr,o);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return bd.subVectors(r,s),o=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(bd,o);let p=1/(g+x+f);return a=x*p,o=f*p,e.copy(n).addScaledVector(gr,a).addScaledVector(xr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},y0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},So={h:0,s:0,l:0};function Ul(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=ag(t,1),e=Qe(e,0,1),n=Qe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ul(a,r,t+1/3),this.g=Ul(a,r,t),this.b=Ul(a,r,t-1/3)}return oe.toWorkingColorSpace(this,s),this}setStyle(t,e=Cn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Cn){let n=y0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=Tr(t.r),this.g=Tr(t.g),this.b=Tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Cn){return oe.fromWorkingColorSpace(hn.copy(this),t),Math.round(Qe(hn.r*255,0,255))*65536+Math.round(Qe(hn.g*255,0,255))*256+Math.round(Qe(hn.b*255,0,255))}getHexString(t=Cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(hn.copy(this),e);let n=hn.r,s=hn.g,r=hn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=Cn){oe.fromWorkingColorSpace(hn.copy(this),t);let e=hn.r,n=hn.g,s=hn.b;return t!==Cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ls),this.setHSL(ls.h+t,ls.s+e,ls.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ls),t.getHSL(So);let n=xl(ls.h,So.h,e),s=xl(ls.s,So.s,e),r=xl(ls.l,So.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new kt;kt.NAMES=y0;var vg=0,Vs=class extends ms{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Pa(),this.name="",this.blending=wr,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yl,this.blendDst=Zl,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cr,this.stencilZFail=cr,this.stencilZPass=cr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==wr&&(n.blending=this.blending),this.side!==ps&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yl&&(n.blendSrc=this.blendSrc),this.blendDst!==Zl&&(n.blendDst=this.blendDst),this.blendEquation!==Us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==cr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==cr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},en=class extends Vs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=s0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ve=new L,wo=new Ct,tn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rd,this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)wo.fromBufferAttribute(this,e),wo.applyMatrix3(t),this.setXY(e,wo.x,wo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=la(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Rn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=la(e,this.array)),e}setX(t,e){return this.normalized&&(e=Rn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=la(e,this.array)),e}setY(t,e){return this.normalized&&(e=Rn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=la(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Rn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=la(e,this.array)),e}setW(t,e){return this.normalized&&(e=Rn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Rn(e,this.array),n=Rn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Rn(e,this.array),n=Rn(n,this.array),s=Rn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Rn(e,this.array),n=Rn(n,this.array),s=Rn(s,this.array),r=Rn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rd&&(t.usage=this.usage),t}};var Ko=class extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var jo=class extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Jt=class extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},bg=0,Yn=new he,Nl=new Ge,yr=new L,zn=new Ji,da=new Ji,Ze=new L,Le=class i extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=Pa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(x0(t)?jo:Ko)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Yn.makeRotationFromQuaternion(t),this.applyMatrix4(Yn),this}rotateX(t){return Yn.makeRotationX(t),this.applyMatrix4(Yn),this}rotateY(t){return Yn.makeRotationY(t),this.applyMatrix4(Yn),this}rotateZ(t){return Yn.makeRotationZ(t),this.applyMatrix4(Yn),this}translate(t,e,n){return Yn.makeTranslation(t,e,n),this.applyMatrix4(Yn),this}scale(t,e,n){return Yn.makeScale(t,e,n),this.applyMatrix4(Yn),this}lookAt(t){return Nl.lookAt(t),Nl.updateMatrix(),this.applyMatrix4(Nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Jt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];da.setFromBufferAttribute(o),this.morphTargetsRelative?(Ze.addVectors(zn.min,da.min),zn.expandByPoint(Ze),Ze.addVectors(zn.max,da.max),zn.expandByPoint(Ze)):(zn.expandByPoint(da.min),zn.expandByPoint(da.max))}zn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ze));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ze.fromBufferAttribute(o,l),c&&(yr.fromBufferAttribute(t,l),Ze.add(yr)),s=Math.max(s,n.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<n.count;P++)o[P]=new L,c[P]=new L;let l=new L,h=new L,u=new L,f=new Ct,d=new Ct,m=new Ct,x=new L,g=new L;function p(P,S,b){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,S),m.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(C),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(C),o[P].add(x),o[S].add(x),o[b].add(x),c[P].add(g),c[S].add(g),c[b].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let P=0,S=v.length;P<S;++P){let b=v[P],C=b.start,B=b.count;for(let H=C,Z=C+B;H<Z;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let M=new L,_=new L,I=new L,T=new L;function A(P){I.fromBufferAttribute(s,P),T.copy(I);let S=o[P];M.copy(S),M.sub(I.multiplyScalar(I.dot(S))).normalize(),_.crossVectors(T,S);let C=_.dot(c[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,C)}for(let P=0,S=v.length;P<S;++P){let b=v[P],C=b.start,B=b.count;for(let H=C,Z=C+B;H<Z;H+=3)A(t.getX(H+0)),A(t.getX(H+1)),A(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,a=new L,o=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new tn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Md=new he,Cs=new kh,Eo=new Hs,Sd=new L,To=new L,Ao=new L,Ro=new L,kl=new L,Co=new L,wd=new L,Io=new L,ae=class extends Ge{constructor(t=new Le,e=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Co.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(kl.fromBufferAttribute(u,t),a?Co.addScaledVector(kl,h):Co.addScaledVector(kl.sub(e),h))}e.add(Co)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(r),Cs.copy(t.ray).recast(t.near),!(Eo.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(Eo,Sd)===null||Cs.origin.distanceToSquared(Sd)>(t.far-t.near)**2))&&(Md.copy(r).invert(),Cs.copy(t.ray).applyMatrix4(Md),!(n.boundingBox!==null&&Cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Cs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a[g.materialIndex],v=Math.max(g.start,d.start),M=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let _=v,I=M;_<I;_+=3){let T=o.getX(_),A=o.getX(_+1),P=o.getX(_+2);s=Po(this,p,t,n,l,h,u,T,A,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let v=o.getX(g),M=o.getX(g+1),_=o.getX(g+2);s=Po(this,a,t,n,l,h,u,v,M,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a[g.materialIndex],v=Math.max(g.start,d.start),M=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=v,I=M;_<I;_+=3){let T=_,A=_+1,P=_+2;s=Po(this,p,t,n,l,h,u,T,A,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let v=g,M=g+1,_=g+2;s=Po(this,a,t,n,l,h,u,v,M,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Mg(i,t,e,n,s,r,a,o){let c;if(t.side===In?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===ps,o),c===null)return null;Io.copy(o),Io.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Io);return l<e.near||l>e.far?null:{distance:l,point:Io.clone(),object:i}}function Po(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,To),i.getVertexPosition(c,Ao),i.getVertexPosition(l,Ro);let h=Mg(i,t,e,n,To,Ao,Ro,wd);if(h){let u=new L;Ns.getBarycoord(wd,To,Ao,Ro,u),s&&(h.uv=Ns.getInterpolatedAttribute(s,o,c,l,u,new Ct)),r&&(h.uv1=Ns.getInterpolatedAttribute(r,o,c,l,u,new Ct)),a&&(h.normal=Ns.getInterpolatedAttribute(a,o,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new L,materialIndex:0};Ns.getNormal(To,Ao,Ro,f.normal),h.face=f,h.barycoord=u}return h}var pi=class i extends Le{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(u,2));function m(x,g,p,v,M,_,I,T,A,P,S){let b=_/A,C=I/P,B=_/2,H=I/2,Z=T/2,st=A+1,J=P+1,ot=0,j=0,dt=new L;for(let pt=0;pt<J;pt++){let k=pt*C-H;for(let ut=0;ut<st;ut++){let Pt=ut*b-B;dt[x]=Pt*v,dt[g]=k*M,dt[p]=Z,l.push(dt.x,dt.y,dt.z),dt[x]=0,dt[g]=0,dt[p]=T>0?1:-1,h.push(dt.x,dt.y,dt.z),u.push(ut/A),u.push(1-pt/P),ot+=1}}for(let pt=0;pt<P;pt++)for(let k=0;k<A;k++){let ut=f+k+st*pt,Pt=f+k+st*(pt+1),K=f+(k+1)+st*(pt+1),D=f+(k+1)+st*pt;c.push(ut,Pt,D),c.push(Pt,K,D),j+=6}o.addGroup(d,j,S),d+=j,f+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Dr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function xn(i){let t={};for(let e=0;e<i.length;e++){let n=Dr(i[e]);for(let s in n)t[s]=n[s]}return t}function Sg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function _0(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var wg={clone:Dr,merge:xn},Eg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ai=class extends Vs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Eg,this.fragmentShader=Tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Dr(t.uniforms),this.uniformsGroups=Sg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Qo=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=$i}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hs=new L,Ed=new Ct,Td=new Ct,Je=class extends Qo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$o*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $o*2*Math.atan(Math.tan(gl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hs.x,hs.y).multiplyScalar(-t/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-t/hs.z)}getViewSize(t,e){return this.getViewBounds(t,Ed,Td),e.subVectors(Td,Ed)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},_r=-90,vr=1,Oh=class extends Ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Je(_r,vr,t,e);s.layers=this.layers,this.add(s);let r=new Je(_r,vr,t,e);r.layers=this.layers,this.add(r);let a=new Je(_r,vr,t,e);a.layers=this.layers,this.add(a);let o=new Je(_r,vr,t,e);o.layers=this.layers,this.add(o);let c=new Je(_r,vr,t,e);c.layers=this.layers,this.add(c);let l=new Je(_r,vr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===$i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Xo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},tc=class extends Pn{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Cr,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fh=class extends Zi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new tc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ei}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new pi(5,5,5),r=new Ai({name:"CubemapFromEquirect",uniforms:Dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:In,blending:fs});r.uniforms.tEquirect.value=e;let a=new ae(s,r),o=e.minFilter;return e.minFilter===Fs&&(e.minFilter=Ei),new Oh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ol=new L,Ag=new L,Rg=new Zt,Xi=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ol.subVectors(n,e).cross(Ag.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ol),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Rg.getNormalMatrix(t),s=this.coplanarPoint(Ol).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Is=new Hs,Lo=new L,Ma=class{constructor(t=new Xi,e=new Xi,n=new Xi,s=new Xi,r=new Xi,a=new Xi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$i){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],x=s[10],g=s[11],p=s[12],v=s[13],M=s[14],_=s[15];if(n[0].setComponents(c-r,f-l,g-d,_-p).normalize(),n[1].setComponents(c+r,f+l,g+d,_+p).normalize(),n[2].setComponents(c+a,f+h,g+m,_+v).normalize(),n[3].setComponents(c-a,f-h,g-m,_-v).normalize(),n[4].setComponents(c-o,f-u,g-x,_-M).normalize(),e===$i)n[5].setComponents(c+o,f+u,g+x,_+M).normalize();else if(e===Xo)n[5].setComponents(o,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(t){return Is.center.set(0,0,0),Is.radius=.7071067811865476,Is.applyMatrix4(t.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Lo.x=s.normal.x>0?t.max.x:t.min.x,Lo.y=s.normal.y>0?t.max.y:t.min.y,Lo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Lo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function v0(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Cg(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Vn=class i extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let v=p*f-a;for(let M=0;M<l;M++){let _=M*u-r;m.push(_,-v,0),x.push(0,0,1),g.push(M/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){let M=v+l*p,_=v+l*(p+1),I=v+1+l*(p+1),T=v+1+l*p;d.push(M,_,T),d.push(_,I,T)}this.setIndex(d),this.setAttribute("position",new Jt(m,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ig=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Lg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ug=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ng=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Og=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,zg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Gg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Wg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Qg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,t1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,e1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,n1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,s1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,r1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,a1="gl_FragColor = linearToOutputTexel( gl_FragColor );",o1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,c1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,l1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,h1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,u1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,d1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,m1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,g1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,y1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,v1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,M1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,S1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,E1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,A1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,R1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,C1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,I1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,P1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,L1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,k1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,z1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,B1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,W1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,$1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Y1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,j1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Q1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ex=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ix=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ax=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ox=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ux=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,fx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,dx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,px=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,mx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,xx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,_x=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,wx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Rx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ix=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ux=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,kx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ox=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Fx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Vx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Gx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Wx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$x=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Yx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Jx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Kx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ty=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ey=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ny=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,sy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ry=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ay=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,oy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,cy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,jt={alphahash_fragment:Ig,alphahash_pars_fragment:Pg,alphamap_fragment:Lg,alphamap_pars_fragment:Dg,alphatest_fragment:Ug,alphatest_pars_fragment:Ng,aomap_fragment:kg,aomap_pars_fragment:Og,batching_pars_vertex:Fg,batching_vertex:zg,begin_vertex:Bg,beginnormal_vertex:Hg,bsdfs:Vg,iridescence_fragment:Gg,bumpmap_pars_fragment:Wg,clipping_planes_fragment:Xg,clipping_planes_pars_fragment:$g,clipping_planes_pars_vertex:qg,clipping_planes_vertex:Yg,color_fragment:Zg,color_pars_fragment:Jg,color_pars_vertex:Kg,color_vertex:jg,common:Qg,cube_uv_reflection_fragment:t1,defaultnormal_vertex:e1,displacementmap_pars_vertex:n1,displacementmap_vertex:i1,emissivemap_fragment:s1,emissivemap_pars_fragment:r1,colorspace_fragment:a1,colorspace_pars_fragment:o1,envmap_fragment:c1,envmap_common_pars_fragment:l1,envmap_pars_fragment:h1,envmap_pars_vertex:u1,envmap_physical_pars_fragment:M1,envmap_vertex:f1,fog_vertex:d1,fog_pars_vertex:p1,fog_fragment:m1,fog_pars_fragment:g1,gradientmap_pars_fragment:x1,lightmap_pars_fragment:y1,lights_lambert_fragment:_1,lights_lambert_pars_fragment:v1,lights_pars_begin:b1,lights_toon_fragment:S1,lights_toon_pars_fragment:w1,lights_phong_fragment:E1,lights_phong_pars_fragment:T1,lights_physical_fragment:A1,lights_physical_pars_fragment:R1,lights_fragment_begin:C1,lights_fragment_maps:I1,lights_fragment_end:P1,logdepthbuf_fragment:L1,logdepthbuf_pars_fragment:D1,logdepthbuf_pars_vertex:U1,logdepthbuf_vertex:N1,map_fragment:k1,map_pars_fragment:O1,map_particle_fragment:F1,map_particle_pars_fragment:z1,metalnessmap_fragment:B1,metalnessmap_pars_fragment:H1,morphinstance_vertex:V1,morphcolor_vertex:G1,morphnormal_vertex:W1,morphtarget_pars_vertex:X1,morphtarget_vertex:$1,normal_fragment_begin:q1,normal_fragment_maps:Y1,normal_pars_fragment:Z1,normal_pars_vertex:J1,normal_vertex:K1,normalmap_pars_fragment:j1,clearcoat_normal_fragment_begin:Q1,clearcoat_normal_fragment_maps:tx,clearcoat_pars_fragment:ex,iridescence_pars_fragment:nx,opaque_fragment:ix,packing:sx,premultiplied_alpha_fragment:rx,project_vertex:ax,dithering_fragment:ox,dithering_pars_fragment:cx,roughnessmap_fragment:lx,roughnessmap_pars_fragment:hx,shadowmap_pars_fragment:ux,shadowmap_pars_vertex:fx,shadowmap_vertex:dx,shadowmask_pars_fragment:px,skinbase_vertex:mx,skinning_pars_vertex:gx,skinning_vertex:xx,skinnormal_vertex:yx,specularmap_fragment:_x,specularmap_pars_fragment:vx,tonemapping_fragment:bx,tonemapping_pars_fragment:Mx,transmission_fragment:Sx,transmission_pars_fragment:wx,uv_pars_fragment:Ex,uv_pars_vertex:Tx,uv_vertex:Ax,worldpos_vertex:Rx,background_vert:Cx,background_frag:Ix,backgroundCube_vert:Px,backgroundCube_frag:Lx,cube_vert:Dx,cube_frag:Ux,depth_vert:Nx,depth_frag:kx,distanceRGBA_vert:Ox,distanceRGBA_frag:Fx,equirect_vert:zx,equirect_frag:Bx,linedashed_vert:Hx,linedashed_frag:Vx,meshbasic_vert:Gx,meshbasic_frag:Wx,meshlambert_vert:Xx,meshlambert_frag:$x,meshmatcap_vert:qx,meshmatcap_frag:Yx,meshnormal_vert:Zx,meshnormal_frag:Jx,meshphong_vert:Kx,meshphong_frag:jx,meshphysical_vert:Qx,meshphysical_frag:ty,meshtoon_vert:ey,meshtoon_frag:ny,points_vert:iy,points_frag:sy,shadow_vert:ry,shadow_frag:ay,sprite_vert:oy,sprite_frag:cy},gt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},wi={basic:{uniforms:xn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:xn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new kt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:xn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:xn([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:xn([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new kt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:xn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:xn([gt.points,gt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:xn([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:xn([gt.common,gt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:xn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:xn([gt.sprite,gt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:xn([gt.common,gt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:xn([gt.lights,gt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};wi.physical={uniforms:xn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Do={r:0,b:0,g:0},Ps=new Jn,ly=new he;function hy(i,t,e,n,s,r,a){let o=new kt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(v){let M=v.isScene===!0?v.background:null;return M&&M.isTexture&&(M=(v.backgroundBlurriness>0?e:t).get(M)),M}function x(v){let M=!1,_=m(v);_===null?p(o,c):_&&_.isColor&&(p(_,1),M=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,M){let _=m(M);_&&(_.isCubeTexture||_.mapping===mc)?(h===void 0&&(h=new ae(new pi(1,1,1),new Ai({name:"BackgroundCubeMaterial",uniforms:Dr(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ps.copy(M.backgroundRotation),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ly.makeRotationFromEuler(Ps)),h.material.toneMapped=oe.getTransfer(_.colorSpace)!==ye,(u!==_||f!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ae(new Vn(2,2),new Ai({name:"BackgroundMaterial",uniforms:Dr(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=oe.getTransfer(_.colorSpace)!==ye,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,M){v.getRGB(Do,_0(i)),n.buffers.color.setClear(Do.r,Do.g,Do.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),c=M,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(o,c)},render:x,addToRenderList:g}}function uy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(b,C,B,H,Z){let st=!1,J=u(H,B,C);r!==J&&(r=J,l(r.object)),st=d(b,H,B,Z),st&&m(b,H,B,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(st||a)&&(a=!1,_(b,C,B,H),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,C,B){let H=B.wireframe===!0,Z=n[b.id];Z===void 0&&(Z={},n[b.id]=Z);let st=Z[C.id];st===void 0&&(st={},Z[C.id]=st);let J=st[H];return J===void 0&&(J=f(c()),st[H]=J),J}function f(b){let C=[],B=[],H=[];for(let Z=0;Z<e;Z++)C[Z]=0,B[Z]=0,H[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:B,attributeDivisors:H,object:b,attributes:{},index:null}}function d(b,C,B,H){let Z=r.attributes,st=C.attributes,J=0,ot=B.getAttributes();for(let j in ot)if(ot[j].location>=0){let pt=Z[j],k=st[j];if(k===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(k=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(k=b.instanceColor)),pt===void 0||pt.attribute!==k||k&&pt.data!==k.data)return!0;J++}return r.attributesNum!==J||r.index!==H}function m(b,C,B,H){let Z={},st=C.attributes,J=0,ot=B.getAttributes();for(let j in ot)if(ot[j].location>=0){let pt=st[j];pt===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(pt=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(pt=b.instanceColor));let k={};k.attribute=pt,pt&&pt.data&&(k.data=pt.data),Z[j]=k,J++}r.attributes=Z,r.attributesNum=J,r.index=H}function x(){let b=r.newAttributes;for(let C=0,B=b.length;C<B;C++)b[C]=0}function g(b){p(b,0)}function p(b,C){let B=r.newAttributes,H=r.enabledAttributes,Z=r.attributeDivisors;B[b]=1,H[b]===0&&(i.enableVertexAttribArray(b),H[b]=1),Z[b]!==C&&(i.vertexAttribDivisor(b,C),Z[b]=C)}function v(){let b=r.newAttributes,C=r.enabledAttributes;for(let B=0,H=C.length;B<H;B++)C[B]!==b[B]&&(i.disableVertexAttribArray(B),C[B]=0)}function M(b,C,B,H,Z,st,J){J===!0?i.vertexAttribIPointer(b,C,B,Z,st):i.vertexAttribPointer(b,C,B,H,Z,st)}function _(b,C,B,H){x();let Z=H.attributes,st=B.getAttributes(),J=C.defaultAttributeValues;for(let ot in st){let j=st[ot];if(j.location>=0){let dt=Z[ot];if(dt===void 0&&(ot==="instanceMatrix"&&b.instanceMatrix&&(dt=b.instanceMatrix),ot==="instanceColor"&&b.instanceColor&&(dt=b.instanceColor)),dt!==void 0){let pt=dt.normalized,k=dt.itemSize,ut=t.get(dt);if(ut===void 0)continue;let Pt=ut.buffer,K=ut.type,D=ut.bytesPerElement,rt=K===i.INT||K===i.UNSIGNED_INT||dt.gpuType===_u;if(dt.isInterleavedBufferAttribute){let ht=dt.data,At=ht.stride,Bt=dt.offset;if(ht.isInstancedInterleavedBuffer){for(let Qt=0;Qt<j.locationSize;Qt++)p(j.location+Qt,ht.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Qt=0;Qt<j.locationSize;Qt++)g(j.location+Qt);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let Qt=0;Qt<j.locationSize;Qt++)M(j.location+Qt,k/j.locationSize,K,pt,At*D,(Bt+k/j.locationSize*Qt)*D,rt)}else{if(dt.isInstancedBufferAttribute){for(let ht=0;ht<j.locationSize;ht++)p(j.location+ht,dt.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let ht=0;ht<j.locationSize;ht++)g(j.location+ht);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let ht=0;ht<j.locationSize;ht++)M(j.location+ht,k/j.locationSize,K,pt,k*D,k/j.locationSize*ht*D,rt)}}else if(J!==void 0){let pt=J[ot];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(j.location,pt);break;case 3:i.vertexAttrib3fv(j.location,pt);break;case 4:i.vertexAttrib4fv(j.location,pt);break;default:i.vertexAttrib1fv(j.location,pt)}}}}v()}function I(){P();for(let b in n){let C=n[b];for(let B in C){let H=C[B];for(let Z in H)h(H[Z].object),delete H[Z];delete C[B]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let B in C){let H=C[B];for(let Z in H)h(H[Z].object),delete H[Z];delete C[B]}delete n[b.id]}function A(b){for(let C in n){let B=n[C];if(B[b.id]===void 0)continue;let H=B[b.id];for(let Z in H)h(H[Z].object),delete H[Z];delete B[b.id]}}function P(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:S,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function fy(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)a(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function dy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==di&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let P=A===Ia&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Yi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Ti&&!P)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:I,maxSamples:T}}function py(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Xi,o=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let v=r?0:n,M=v*4,_=p.clippingState||null;c.value=_,_=h(m,f,M,d);for(let I=0;I!==M;++I)_[I]=e[I];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,_=d;M!==x;++M,_+=4)a.copy(u[M]).applyMatrix4(v,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function my(i){let t=new WeakMap;function e(a,o){return o===ih?a.mapping=Cr:o===sh&&(a.mapping=Ir),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ih||o===sh)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Fh(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ec=class extends Qo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Sr=4,Ad=[.125,.215,.35,.446,.526,.582],ks=20,Fl=new ec,Rd=new kt,zl=null,Bl=0,Hl=0,Vl=!1,Ds=(1+Math.sqrt(5))/2,br=1/Ds,Cd=[new L(-Ds,br,0),new L(Ds,br,0),new L(-br,0,Ds),new L(br,0,Ds),new L(0,Ds,-br),new L(0,Ds,br),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],nc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){zl=this._renderer.getRenderTarget(),Bl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(zl,Bl,Hl),this._renderer.xr.enabled=Vl,t.scissorTest=!1,Uo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cr||t.mapping===Ir?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),zl=this._renderer.getRenderTarget(),Bl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ei,minFilter:Ei,generateMipmaps:!1,type:Ia,format:di,colorSpace:Or,depthBuffer:!1},s=Id(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Id(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gy(r)),this._blurMaterial=xy(r,t,e)}return s}_compileMaterial(t){let e=new ae(this._lodPlanes[0],t);this._renderer.compile(e,Fl)}_sceneToCubeUV(t,e,n,s){let o=new Je(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Rd),h.toneMapping=ds,h.autoClear=!1;let d=new en({name:"PMREM.Background",side:In,depthWrite:!1,depthTest:!1}),m=new ae(new pi,d),x=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(Rd),x=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):v===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let M=this._cubeSize;Uo(s,v*M,p>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Cr||t.mapping===Ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ld()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ae(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Uo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Fl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Cd[(s-r-1)%Cd.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ae(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ks-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):ks;g>ks&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ks}`);let p=[],v=0;for(let A=0;A<ks;++A){let P=A/x,S=Math.exp(-P*P/2);p.push(S),A===0?v+=S:A<g&&(v+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/v;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:M}=this;f.dTheta.value=m,f.mipInt.value=M-n;let _=this._sizeLods[s],I=3*_*(s>M-Sr?s-M+Sr:0),T=4*(this._cubeSize-_);Uo(e,I,T,3*_,2*_),c.setRenderTarget(e),c.render(u,Fl)}};function gy(i){let t=[],e=[],n=[],s=i,r=i-Sr+1+Ad.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Sr?c=Ad[a-i+Sr-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,v=new Float32Array(x*m*d),M=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let T=0;T<d;T++){let A=T%3*2/3-1,P=T>2?0:-1,S=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];v.set(S,x*m*T),M.set(f,g*m*T);let b=[T,T,T,T,T,T];_.set(b,p*m*T)}let I=new Le;I.setAttribute("position",new tn(v,x)),I.setAttribute("uv",new tn(M,g)),I.setAttribute("faceIndex",new tn(_,p)),t.push(I),s>Sr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Id(i,t,e){let n=new Zi(i,t,e);return n.texture.mapping=mc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Uo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function xy(i,t,e){let n=new Float32Array(ks),s=new L(0,1,0);return new Ai({name:"SphericalGaussianBlur",defines:{n:ks,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:fs,depthTest:!1,depthWrite:!1})}function Pd(){return new Ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:fs,depthTest:!1,depthWrite:!1})}function Ld(){return new Ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fs,depthTest:!1,depthWrite:!1})}function Tu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function yy(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===ih||c===sh,h=c===Cr||c===Ir;if(l||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new nc(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new nc(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function _y(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ga("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function vy(i,t,e,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);for(let m in f.morphAttributes){let x=f.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let m in f)t.update(f[m],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let x=d[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],i.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let M=0,_=v.length;M<_;M+=3){let I=v[M+0],T=v[M+1],A=v[M+2];f.push(I,T,T,A,A,I)}}else if(m!==void 0){let v=m.array;x=m.version;for(let M=0,_=v.length/3-1;M<_;M+=3){let I=M+0,T=M+1,A=M+2;f.push(I,T,T,A,A,I)}}else return;let g=new(x0(f)?jo:Ko)(f,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function by(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*a,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let v=0;v<m;v++)p+=d[v]*x[v];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function My(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Sy(i,t,e){let n=new WeakMap,s=new Oe;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let S=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;d===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let _=o.attributes.position.count*M,I=1;_>t.maxTextureSize&&(I=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*I*4*u),A=new Zo(T,_,I,u);A.type=Ti,A.needsUpdate=!0;let P=M*4;for(let b=0;b<u;b++){let C=g[b],B=p[b],H=v[b],Z=_*I*4*b;for(let st=0;st<C.count;st++){let J=st*P;d===!0&&(s.fromBufferAttribute(C,st),T[Z+J+0]=s.x,T[Z+J+1]=s.y,T[Z+J+2]=s.z,T[Z+J+3]=0),m===!0&&(s.fromBufferAttribute(B,st),T[Z+J+4]=s.x,T[Z+J+5]=s.y,T[Z+J+6]=s.z,T[Z+J+7]=0),x===!0&&(s.fromBufferAttribute(H,st),T[Z+J+8]=s.x,T[Z+J+9]=s.y,T[Z+J+10]=s.z,T[Z+J+11]=H.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new Ct(_,I)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function wy(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var ic=class extends Pn{constructor(t,e,n,s,r,a,o,c,l,h=Er){if(h!==Er&&h!==Lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Er&&(n=Bs),n===void 0&&h===Lr&&(n=Pr),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Hn,this.minFilter=c!==void 0?c:Hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},b0=new Pn,Dd=new ic(1,1),M0=new Zo,S0=new Nh,w0=new tc,Ud=[],Nd=[],kd=new Float32Array(16),Od=new Float32Array(9),Fd=new Float32Array(4);function Fr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ud[s];if(r===void 0&&(r=new Float32Array(s),Ud[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function We(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xc(i,t){let e=Nd[t];e===void 0&&(e=new Int32Array(t),Nd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ey(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ty(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function Ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function Ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function Cy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Fd.set(n),i.uniformMatrix2fv(this.addr,!1,Fd),Xe(e,n)}}function Iy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Od.set(n),i.uniformMatrix3fv(this.addr,!1,Od),Xe(e,n)}}function Py(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;kd.set(n),i.uniformMatrix4fv(this.addr,!1,kd),Xe(e,n)}}function Ly(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Dy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function Uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function Ny(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function ky(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function Fy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function zy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function By(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Dd.compareFunction=g0,r=Dd):r=b0,e.setTexture2D(t||r,s)}function Hy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||S0,s)}function Vy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||w0,s)}function Gy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||M0,s)}function Wy(i){switch(i){case 5126:return Ey;case 35664:return Ty;case 35665:return Ay;case 35666:return Ry;case 35674:return Cy;case 35675:return Iy;case 35676:return Py;case 5124:case 35670:return Ly;case 35667:case 35671:return Dy;case 35668:case 35672:return Uy;case 35669:case 35673:return Ny;case 5125:return ky;case 36294:return Oy;case 36295:return Fy;case 36296:return zy;case 35678:case 36198:case 36298:case 36306:case 35682:return By;case 35679:case 36299:case 36307:return Hy;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return Gy}}function Xy(i,t){i.uniform1fv(this.addr,t)}function $y(i,t){let e=Fr(t,this.size,2);i.uniform2fv(this.addr,e)}function qy(i,t){let e=Fr(t,this.size,3);i.uniform3fv(this.addr,e)}function Yy(i,t){let e=Fr(t,this.size,4);i.uniform4fv(this.addr,e)}function Zy(i,t){let e=Fr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Jy(i,t){let e=Fr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ky(i,t){let e=Fr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function jy(i,t){i.uniform1iv(this.addr,t)}function Qy(i,t){i.uniform2iv(this.addr,t)}function t_(i,t){i.uniform3iv(this.addr,t)}function e_(i,t){i.uniform4iv(this.addr,t)}function n_(i,t){i.uniform1uiv(this.addr,t)}function i_(i,t){i.uniform2uiv(this.addr,t)}function s_(i,t){i.uniform3uiv(this.addr,t)}function r_(i,t){i.uniform4uiv(this.addr,t)}function a_(i,t,e){let n=this.cache,s=t.length,r=xc(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||b0,r[a])}function o_(i,t,e){let n=this.cache,s=t.length,r=xc(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||S0,r[a])}function c_(i,t,e){let n=this.cache,s=t.length,r=xc(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||w0,r[a])}function l_(i,t,e){let n=this.cache,s=t.length,r=xc(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||M0,r[a])}function h_(i){switch(i){case 5126:return Xy;case 35664:return $y;case 35665:return qy;case 35666:return Yy;case 35674:return Zy;case 35675:return Jy;case 35676:return Ky;case 5124:case 35670:return jy;case 35667:case 35671:return Qy;case 35668:case 35672:return t_;case 35669:case 35673:return e_;case 5125:return n_;case 36294:return i_;case 36295:return s_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return l_}}var zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Wy(e.type)}},Bh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=h_(e.type)}},Hh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Gl=/(\w+)(\])?(\[|\.)?/g;function zd(i,t){i.seq.push(t),i.map[t.id]=t}function u_(i,t,e){let n=i.name,s=n.length;for(Gl.lastIndex=0;;){let r=Gl.exec(n),a=Gl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){zd(e,l===void 0?new zh(o,i,t):new Bh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Hh(o),zd(e,u)),e=u}}}var Ar=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);u_(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Bd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var f_=37297,d_=0;function p_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Hd=new Zt;function m_(i){oe._getMatrix(Hd,oe.workingColorSpace,i);let t=`mat3( ${Hd.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case gc:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Vd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+p_(i.getShaderSource(t),a)}else return s}function g_(i,t){let e=m_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function x_(i,t){let e;switch(t){case Gm:e="Linear";break;case Wm:e="Reinhard";break;case Xm:e="Cineon";break;case $m:e="ACESFilmic";break;case Ym:e="AgX";break;case yu:e="Neutral";break;case qm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var No=new L;function y_(){oe.getLuminanceCoefficients(No);let i=No.x.toFixed(4),t=No.y.toFixed(4),e=No.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function __(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function v_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function b_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function xa(i){return i!==""}function Gd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var M_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vh(i){return i.replace(M_,w_)}var S_=new Map;function w_(i,t){let e=jt[t];if(e===void 0){let n=S_.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Vh(e)}var E_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xd(i){return i.replace(E_,T_)}function T_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $d(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function A_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===i0?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===xu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Wi&&(t="SHADOWMAP_TYPE_VSM"),t}function R_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Cr:case Ir:t="ENVMAP_TYPE_CUBE";break;case mc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function C_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ir&&(t="ENVMAP_MODE_REFRACTION"),t}function I_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case s0:t="ENVMAP_BLENDING_MULTIPLY";break;case Hm:t="ENVMAP_BLENDING_MIX";break;case Vm:t="ENVMAP_BLENDING_ADD";break}return t}function P_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function L_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=A_(e),l=R_(e),h=C_(e),u=I_(e),f=P_(e),d=__(e),m=v_(r),x=s.createProgram(),g,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(xa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(xa).join(`
`),p.length>0&&(p+=`
`)):(g=[$d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),p=[$d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ds?"#define TONE_MAPPING":"",e.toneMapping!==ds?jt.tonemapping_pars_fragment:"",e.toneMapping!==ds?x_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,g_("linearToOutputTexel",e.outputColorSpace),y_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xa).join(`
`)),a=Vh(a),a=Gd(a,e),a=Wd(a,e),o=Vh(o),o=Gd(o,e),o=Wd(o,e),a=Xd(a),o=Xd(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===ad?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ad?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=v+g+a,_=v+p+o,I=Bd(s,s.VERTEX_SHADER,M),T=Bd(s,s.FRAGMENT_SHADER,_);s.attachShader(x,I),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(C){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(x).trim(),H=s.getShaderInfoLog(I).trim(),Z=s.getShaderInfoLog(T).trim(),st=!0,J=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(st=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,I,T);else{let ot=Vd(s,I,"vertex"),j=Vd(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+ot+`
`+j)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(H===""||Z==="")&&(J=!1);J&&(C.diagnostics={runnable:st,programLog:B,vertexShader:{log:H,prefix:g},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(I),s.deleteShader(T),P=new Ar(s,x),S=b_(s,x)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,f_)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=d_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=T,this}var D_=0,Gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wh(t),e.set(t,n)),n}},Wh=class{constructor(t){this.id=D_++,this.code=t,this.usedTimes=0}};function U_(i,t,e,n,s,r,a){let o=new Jo,c=new Gh,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,b,C,B,H){let Z=B.fog,st=H.geometry,J=S.isMeshStandardMaterial?B.environment:null,ot=(S.isMeshStandardMaterial?e:t).get(S.envMap||J),j=ot&&ot.mapping===mc?ot.image.height:null,dt=m[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let pt=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,k=pt!==void 0?pt.length:0,ut=0;st.morphAttributes.position!==void 0&&(ut=1),st.morphAttributes.normal!==void 0&&(ut=2),st.morphAttributes.color!==void 0&&(ut=3);let Pt,K,D,rt;if(dt){let ge=wi[dt];Pt=ge.vertexShader,K=ge.fragmentShader}else Pt=S.vertexShader,K=S.fragmentShader,c.update(S),D=c.getVertexShaderID(S),rt=c.getFragmentShaderID(S);let ht=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),Bt=H.isInstancedMesh===!0,Qt=H.isBatchedMesh===!0,Ee=!!S.map,te=!!S.matcap,Ie=!!ot,F=!!S.aoMap,R=!!S.lightMap,V=!!S.bumpMap,G=!!S.normalMap,W=!!S.displacementMap,q=!!S.emissiveMap,tt=!!S.metalnessMap,w=!!S.roughnessMap,y=S.anisotropy>0,N=S.clearcoat>0,Y=S.dispersion>0,nt=S.iridescence>0,it=S.sheen>0,St=S.transmission>0,mt=y&&!!S.anisotropyMap,wt=N&&!!S.clearcoatMap,Ft=N&&!!S.clearcoatNormalMap,ct=N&&!!S.clearcoatRoughnessMap,xt=nt&&!!S.iridescenceMap,Ht=nt&&!!S.iridescenceThicknessMap,Wt=it&&!!S.sheenColorMap,It=it&&!!S.sheenRoughnessMap,re=!!S.specularMap,Kt=!!S.specularColorMap,be=!!S.specularIntensityMap,U=St&&!!S.transmissionMap,yt=St&&!!S.thicknessMap,et=!!S.gradientMap,at=!!S.alphaMap,bt=S.alphaTest>0,_t=!!S.alphaHash,qt=!!S.extensions,Ne=ds;S.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Ne=i.toneMapping);let rn={shaderID:dt,shaderType:S.type,shaderName:S.name,vertexShader:Pt,fragmentShader:K,defines:S.defines,customVertexShaderID:D,customFragmentShaderID:rt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Qt,batchingColor:Qt&&H._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&H.instanceColor!==null,instancingMorph:Bt&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Or,alphaToCoverage:!!S.alphaToCoverage,map:Ee,matcap:te,envMap:Ie,envMapMode:Ie&&ot.mapping,envMapCubeUVHeight:j,aoMap:F,lightMap:R,bumpMap:V,normalMap:G,displacementMap:f&&W,emissiveMap:q,normalMapObjectSpace:G&&S.normalMapType===jm,normalMapTangentSpace:G&&S.normalMapType===m0,metalnessMap:tt,roughnessMap:w,anisotropy:y,anisotropyMap:mt,clearcoat:N,clearcoatMap:wt,clearcoatNormalMap:Ft,clearcoatRoughnessMap:ct,dispersion:Y,iridescence:nt,iridescenceMap:xt,iridescenceThicknessMap:Ht,sheen:it,sheenColorMap:Wt,sheenRoughnessMap:It,specularMap:re,specularColorMap:Kt,specularIntensityMap:be,transmission:St,transmissionMap:U,thicknessMap:yt,gradientMap:et,opaque:S.transparent===!1&&S.blending===wr&&S.alphaToCoverage===!1,alphaMap:at,alphaTest:bt,alphaHash:_t,combine:S.combine,mapUv:Ee&&x(S.map.channel),aoMapUv:F&&x(S.aoMap.channel),lightMapUv:R&&x(S.lightMap.channel),bumpMapUv:V&&x(S.bumpMap.channel),normalMapUv:G&&x(S.normalMap.channel),displacementMapUv:W&&x(S.displacementMap.channel),emissiveMapUv:q&&x(S.emissiveMap.channel),metalnessMapUv:tt&&x(S.metalnessMap.channel),roughnessMapUv:w&&x(S.roughnessMap.channel),anisotropyMapUv:mt&&x(S.anisotropyMap.channel),clearcoatMapUv:wt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Ft&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:It&&x(S.sheenRoughnessMap.channel),specularMapUv:re&&x(S.specularMap.channel),specularColorMapUv:Kt&&x(S.specularColorMap.channel),specularIntensityMapUv:be&&x(S.specularIntensityMap.channel),transmissionMapUv:U&&x(S.transmissionMap.channel),thicknessMapUv:yt&&x(S.thicknessMap.channel),alphaMapUv:at&&x(S.alphaMap.channel),vertexTangents:!!st.attributes.tangent&&(G||y),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!st.attributes.uv&&(Ee||at),fog:!!Z,useFog:S.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:At,skinning:H.isSkinnedMesh===!0,morphTargets:st.morphAttributes.position!==void 0,morphNormals:st.morphAttributes.normal!==void 0,morphColors:st.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:ut,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ne,decodeVideoTexture:Ee&&S.map.isVideoTexture===!0&&oe.getTransfer(S.map.colorSpace)===ye,decodeVideoTextureEmissive:q&&S.emissiveMap.isVideoTexture===!0&&oe.getTransfer(S.emissiveMap.colorSpace)===ye,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Bn,flipSided:S.side===In,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:qt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&S.extensions.multiDraw===!0||Qt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return rn.vertexUv1s=l.has(1),rn.vertexUv2s=l.has(2),rn.vertexUv3s=l.has(3),l.clear(),rn}function p(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)b.push(C),b.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(v(b,S),M(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function v(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function M(S,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){let b=m[S.type],C;if(b){let B=wi[b];C=wg.clone(B.uniforms)}else C=S.uniforms;return C}function I(S,b){let C;for(let B=0,H=h.length;B<H;B++){let Z=h[B];if(Z.cacheKey===b){C=Z,++C.usedTimes;break}}return C===void 0&&(C=new L_(i,b,S,r),h.push(C)),C}function T(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function A(S){c.remove(S)}function P(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:I,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:P}}function N_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function k_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function qd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Yd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,m,x,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function o(u,f,d,m,x,g){let p=a(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,m,x,g){let p=a(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||k_),n.length>1&&n.sort(f||qd),s.length>1&&s.sort(f||qd)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function O_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Yd,i.set(n,[a])):s>=r.length?(a=new Yd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function F_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new kt};break;case"SpotLight":e={position:new L,direction:new L,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function z_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var B_=0;function H_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function V_(i){let t=new F_,e=z_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let s=new L,r=new he,a=new he;function o(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,v=0,M=0,_=0,I=0,T=0,A=0;l.sort(H_);for(let S=0,b=l.length;S<b;S++){let C=l[S],B=C.color,H=C.intensity,Z=C.distance,st=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=B.r*H,u+=B.g*H,f+=B.b*H;else if(C.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(C.sh.coefficients[J],H);A++}else if(C.isDirectionalLight){let J=t.get(C);if(J.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ot=C.shadow,j=e.get(C);j.shadowIntensity=ot.intensity,j.shadowBias=ot.bias,j.shadowNormalBias=ot.normalBias,j.shadowRadius=ot.radius,j.shadowMapSize=ot.mapSize,n.directionalShadow[d]=j,n.directionalShadowMap[d]=st,n.directionalShadowMatrix[d]=C.shadow.matrix,v++}n.directional[d]=J,d++}else if(C.isSpotLight){let J=t.get(C);J.position.setFromMatrixPosition(C.matrixWorld),J.color.copy(B).multiplyScalar(H),J.distance=Z,J.coneCos=Math.cos(C.angle),J.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),J.decay=C.decay,n.spot[x]=J;let ot=C.shadow;if(C.map&&(n.spotLightMap[I]=C.map,I++,ot.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[x]=ot.matrix,C.castShadow){let j=e.get(C);j.shadowIntensity=ot.intensity,j.shadowBias=ot.bias,j.shadowNormalBias=ot.normalBias,j.shadowRadius=ot.radius,j.shadowMapSize=ot.mapSize,n.spotShadow[x]=j,n.spotShadowMap[x]=st,_++}x++}else if(C.isRectAreaLight){let J=t.get(C);J.color.copy(B).multiplyScalar(H),J.halfWidth.set(C.width*.5,0,0),J.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=J,g++}else if(C.isPointLight){let J=t.get(C);if(J.color.copy(C.color).multiplyScalar(C.intensity),J.distance=C.distance,J.decay=C.decay,C.castShadow){let ot=C.shadow,j=e.get(C);j.shadowIntensity=ot.intensity,j.shadowBias=ot.bias,j.shadowNormalBias=ot.normalBias,j.shadowRadius=ot.radius,j.shadowMapSize=ot.mapSize,j.shadowCameraNear=ot.camera.near,j.shadowCameraFar=ot.camera.far,n.pointShadow[m]=j,n.pointShadowMap[m]=st,n.pointShadowMatrix[m]=C.shadow.matrix,M++}n.point[m]=J,m++}else if(C.isHemisphereLight){let J=t.get(C);J.skyColor.copy(C.color).multiplyScalar(H),J.groundColor.copy(C.groundColor).multiplyScalar(H),n.hemi[p]=J,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==d||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==v||P.numPointShadows!==M||P.numSpotShadows!==_||P.numSpotMaps!==I||P.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+I-T,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,P.directionalLength=d,P.pointLength=m,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=v,P.numPointShadows=M,P.numSpotShadows=_,P.numSpotMaps=I,P.numLightProbes=A,n.version=B_++)}function c(l,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let M=l[p];if(M.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(M.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(M.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:n}}function Zd(i){let t=new V_(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function G_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Zd(i),t.set(s,[o])):r>=a.length?(o=new Zd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Xh=class extends Vs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Jm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$h=class extends Vs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},W_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function $_(i,t,e){let n=new Ma,s=new Ct,r=new Ct,a=new Oe,o=new Xh({depthPacking:Km}),c=new $h,l={},h=e.maxTextureSize,u={[ps]:In,[In]:ps,[Bn]:Bn},f=new Ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:W_,fragmentShader:X_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Le;m.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ae(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=i0;let p=this.type;this.render=function(T,A,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),B=i.state;B.setBlending(fs),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let H=p!==Wi&&this.type===Wi,Z=p===Wi&&this.type!==Wi;for(let st=0,J=T.length;st<J;st++){let ot=T[st],j=ot.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let dt=j.getFrameExtents();if(s.multiply(dt),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/dt.x),s.x=r.x*dt.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/dt.y),s.y=r.y*dt.y,j.mapSize.y=r.y)),j.map===null||H===!0||Z===!0){let k=this.type!==Wi?{minFilter:Hn,magFilter:Hn}:{};j.map!==null&&j.map.dispose(),j.map=new Zi(s.x,s.y,k),j.map.texture.name=ot.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();let pt=j.getViewportCount();for(let k=0;k<pt;k++){let ut=j.getViewport(k);a.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),B.viewport(a),j.updateMatrices(ot,k),n=j.getFrustum(),_(A,P,j.camera,ot,this.type)}j.isPointLightShadow!==!0&&this.type===Wi&&v(j,P),j.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,b,C)};function v(T,A){let P=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Zi(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,P,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,P,d,x,null)}function M(T,A,P,S){let b=null,C=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)b=C;else if(b=P.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let B=b.uuid,H=A.uuid,Z=l[B];Z===void 0&&(Z={},l[B]=Z);let st=Z[H];st===void 0&&(st=b.clone(),Z[H]=st,A.addEventListener("dispose",I)),b=st}if(b.visible=A.visible,b.wireframe=A.wireframe,S===Wi?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:u[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let B=i.properties.get(b);B.light=P}return b}function _(T,A,P,S,b){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===Wi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let H=t.update(T),Z=T.material;if(Array.isArray(Z)){let st=H.groups;for(let J=0,ot=st.length;J<ot;J++){let j=st[J],dt=Z[j.materialIndex];if(dt&&dt.visible){let pt=M(T,dt,S,b);T.onBeforeShadow(i,T,A,P,H,pt,j),i.renderBufferDirect(P,null,H,pt,T,j),T.onAfterShadow(i,T,A,P,H,pt,j)}}}else if(Z.visible){let st=M(T,Z,S,b);T.onBeforeShadow(i,T,A,P,H,st,null),i.renderBufferDirect(P,null,H,st,T,null),T.onAfterShadow(i,T,A,P,H,st,null)}}let B=T.children;for(let H=0,Z=B.length;H<Z;H++)_(B[H],A,P,S,b)}function I(T){T.target.removeEventListener("dispose",I);for(let P in l){let S=l[P],b=T.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var q_={[Jl]:Kl,[jl]:eh,[Ql]:nh,[Rr]:th,[Kl]:Jl,[eh]:jl,[nh]:Ql,[th]:Rr};function Y_(i,t){function e(){let U=!1,yt=new Oe,et=null,at=new Oe(0,0,0,0);return{setMask:function(bt){et!==bt&&!U&&(i.colorMask(bt,bt,bt,bt),et=bt)},setLocked:function(bt){U=bt},setClear:function(bt,_t,qt,Ne,rn){rn===!0&&(bt*=Ne,_t*=Ne,qt*=Ne),yt.set(bt,_t,qt,Ne),at.equals(yt)===!1&&(i.clearColor(bt,_t,qt,Ne),at.copy(yt))},reset:function(){U=!1,et=null,at.set(-1,0,0,0)}}}function n(){let U=!1,yt=!1,et=null,at=null,bt=null;return{setReversed:function(_t){if(yt!==_t){let qt=t.get("EXT_clip_control");yt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);let Ne=bt;bt=null,this.setClear(Ne)}yt=_t},getReversed:function(){return yt},setTest:function(_t){_t?ht(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(_t){et!==_t&&!U&&(i.depthMask(_t),et=_t)},setFunc:function(_t){if(yt&&(_t=q_[_t]),at!==_t){switch(_t){case Jl:i.depthFunc(i.NEVER);break;case Kl:i.depthFunc(i.ALWAYS);break;case jl:i.depthFunc(i.LESS);break;case Rr:i.depthFunc(i.LEQUAL);break;case Ql:i.depthFunc(i.EQUAL);break;case th:i.depthFunc(i.GEQUAL);break;case eh:i.depthFunc(i.GREATER);break;case nh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=_t}},setLocked:function(_t){U=_t},setClear:function(_t){bt!==_t&&(yt&&(_t=1-_t),i.clearDepth(_t),bt=_t)},reset:function(){U=!1,et=null,at=null,bt=null,yt=!1}}}function s(){let U=!1,yt=null,et=null,at=null,bt=null,_t=null,qt=null,Ne=null,rn=null;return{setTest:function(ge){U||(ge?ht(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(ge){yt!==ge&&!U&&(i.stencilMask(ge),yt=ge)},setFunc:function(ge,si,Ni){(et!==ge||at!==si||bt!==Ni)&&(i.stencilFunc(ge,si,Ni),et=ge,at=si,bt=Ni)},setOp:function(ge,si,Ni){(_t!==ge||qt!==si||Ne!==Ni)&&(i.stencilOp(ge,si,Ni),_t=ge,qt=si,Ne=Ni)},setLocked:function(ge){U=ge},setClear:function(ge){rn!==ge&&(i.clearStencil(ge),rn=ge)},reset:function(){U=!1,yt=null,et=null,at=null,bt=null,_t=null,qt=null,Ne=null,rn=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,v=null,M=null,_=null,I=null,T=null,A=new kt(0,0,0),P=0,S=!1,b=null,C=null,B=null,H=null,Z=null,st=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ot=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(j)[1]),J=ot>=1):j.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),J=ot>=2);let dt=null,pt={},k=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),Pt=new Oe().fromArray(k),K=new Oe().fromArray(ut);function D(U,yt,et,at){let bt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(U,_t),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<et;qt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(yt+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return _t}let rt={};rt[i.TEXTURE_2D]=D(i.TEXTURE_2D,i.TEXTURE_2D,1),rt[i.TEXTURE_CUBE_MAP]=D(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[i.TEXTURE_2D_ARRAY]=D(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),rt[i.TEXTURE_3D]=D(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(i.DEPTH_TEST),a.setFunc(Rr),V(!1),G(Kf),ht(i.CULL_FACE),F(fs);function ht(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function At(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Bt(U,yt){return u[U]!==yt?(i.bindFramebuffer(U,yt),u[U]=yt,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=yt),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=yt),!0):!1}function Qt(U,yt){let et=d,at=!1;if(U){et=f.get(yt),et===void 0&&(et=[],f.set(yt,et));let bt=U.textures;if(et.length!==bt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,qt=bt.length;_t<qt;_t++)et[_t]=i.COLOR_ATTACHMENT0+_t;et.length=bt.length,at=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,at=!0);at&&i.drawBuffers(et)}function Ee(U){return m!==U?(i.useProgram(U),m=U,!0):!1}let te={[Us]:i.FUNC_ADD,[wm]:i.FUNC_SUBTRACT,[Em]:i.FUNC_REVERSE_SUBTRACT};te[Tm]=i.MIN,te[Am]=i.MAX;let Ie={[Rm]:i.ZERO,[Cm]:i.ONE,[Im]:i.SRC_COLOR,[Yl]:i.SRC_ALPHA,[km]:i.SRC_ALPHA_SATURATE,[Um]:i.DST_COLOR,[Lm]:i.DST_ALPHA,[Pm]:i.ONE_MINUS_SRC_COLOR,[Zl]:i.ONE_MINUS_SRC_ALPHA,[Nm]:i.ONE_MINUS_DST_COLOR,[Dm]:i.ONE_MINUS_DST_ALPHA,[Om]:i.CONSTANT_COLOR,[Fm]:i.ONE_MINUS_CONSTANT_COLOR,[zm]:i.CONSTANT_ALPHA,[Bm]:i.ONE_MINUS_CONSTANT_ALPHA};function F(U,yt,et,at,bt,_t,qt,Ne,rn,ge){if(U===fs){x===!0&&(At(i.BLEND),x=!1);return}if(x===!1&&(ht(i.BLEND),x=!0),U!==Sm){if(U!==g||ge!==S){if((p!==Us||_!==Us)&&(i.blendEquation(i.FUNC_ADD),p=Us,_=Us),ge)switch(U){case wr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jf:i.blendFunc(i.ONE,i.ONE);break;case Qf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case td:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jf:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Qf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case td:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,M=null,I=null,T=null,A.set(0,0,0),P=0,g=U,S=ge}return}bt=bt||yt,_t=_t||et,qt=qt||at,(yt!==p||bt!==_)&&(i.blendEquationSeparate(te[yt],te[bt]),p=yt,_=bt),(et!==v||at!==M||_t!==I||qt!==T)&&(i.blendFuncSeparate(Ie[et],Ie[at],Ie[_t],Ie[qt]),v=et,M=at,I=_t,T=qt),(Ne.equals(A)===!1||rn!==P)&&(i.blendColor(Ne.r,Ne.g,Ne.b,rn),A.copy(Ne),P=rn),g=U,S=!1}function R(U,yt){U.side===Bn?At(i.CULL_FACE):ht(i.CULL_FACE);let et=U.side===In;yt&&(et=!et),V(et),U.blending===wr&&U.transparent===!1?F(fs):F(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let at=U.stencilWrite;o.setTest(at),at&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),q(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function V(U){b!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),b=U)}function G(U){U!==bm?(ht(i.CULL_FACE),U!==C&&(U===Kf?i.cullFace(i.BACK):U===Mm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),C=U}function W(U){U!==B&&(J&&i.lineWidth(U),B=U)}function q(U,yt,et){U?(ht(i.POLYGON_OFFSET_FILL),(H!==yt||Z!==et)&&(i.polygonOffset(yt,et),H=yt,Z=et)):At(i.POLYGON_OFFSET_FILL)}function tt(U){U?ht(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function w(U){U===void 0&&(U=i.TEXTURE0+st-1),dt!==U&&(i.activeTexture(U),dt=U)}function y(U,yt,et){et===void 0&&(dt===null?et=i.TEXTURE0+st-1:et=dt);let at=pt[et];at===void 0&&(at={type:void 0,texture:void 0},pt[et]=at),(at.type!==U||at.texture!==yt)&&(dt!==et&&(i.activeTexture(et),dt=et),i.bindTexture(U,yt||rt[U]),at.type=U,at.texture=yt)}function N(){let U=pt[dt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ft(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ct(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xt(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ht(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Wt(U){Pt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Pt.copy(U))}function It(U){K.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),K.copy(U))}function re(U,yt){let et=l.get(yt);et===void 0&&(et=new WeakMap,l.set(yt,et));let at=et.get(U);at===void 0&&(at=i.getUniformBlockIndex(yt,U.name),et.set(U,at))}function Kt(U,yt){let at=l.get(yt).get(U);c.get(yt)!==at&&(i.uniformBlockBinding(yt,at,U.__bindingPointIndex),c.set(yt,at))}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},dt=null,pt={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,v=null,M=null,_=null,I=null,T=null,A=new kt(0,0,0),P=0,S=!1,b=null,C=null,B=null,H=null,Z=null,Pt.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:At,bindFramebuffer:Bt,drawBuffers:Qt,useProgram:Ee,setBlending:F,setMaterial:R,setFlipSided:V,setCullFace:G,setLineWidth:W,setPolygonOffset:q,setScissorTest:tt,activeTexture:w,bindTexture:y,unbindTexture:N,compressedTexImage2D:Y,compressedTexImage3D:nt,texImage2D:xt,texImage3D:Ht,updateUBOMapping:re,uniformBlockBinding:Kt,texStorage2D:Ft,texStorage3D:ct,texSubImage2D:it,texSubImage3D:St,compressedTexSubImage2D:mt,compressedTexSubImage3D:wt,scissor:Wt,viewport:It,reset:be}}function Jd(i,t,e,n){let s=Z_(n);switch(e){case l0:return i*t;case u0:return i*t;case f0:return i*t*2;case Mu:return i*t/s.components*s.byteLength;case Su:return i*t/s.components*s.byteLength;case d0:return i*t*2/s.components*s.byteLength;case wu:return i*t*2/s.components*s.byteLength;case h0:return i*t*3/s.components*s.byteLength;case di:return i*t*4/s.components*s.byteLength;case Eu:return i*t*4/s.components*s.byteLength;case zo:case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ho:case Vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oh:case lh:return Math.max(i,16)*Math.max(t,8)/4;case ah:case ch:return Math.max(i,8)*Math.max(t,8)/2;case hh:case uh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ph:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case mh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case gh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case yh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _h:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case vh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case bh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Mh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Sh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Eh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Th:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Go:case Ah:case Rh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case p0:case Ch:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ih:case Ph:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Z_(i){switch(i){case Yi:case a0:return{byteLength:1,components:1};case ba:case o0:case Ia:return{byteLength:2,components:1};case vu:case bu:return{byteLength:2,components:4};case Bs:case _u:case Ti:return{byteLength:4,components:1};case c0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function J_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ct,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,y){return d?new OffscreenCanvas(w,y):qo("canvas")}function x(w,y,N){let Y=1,nt=tt(w);if((nt.width>N||nt.height>N)&&(Y=N/Math.max(nt.width,nt.height)),Y<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let it=Math.floor(Y*nt.width),St=Math.floor(Y*nt.height);u===void 0&&(u=m(it,St));let mt=y?m(it,St):u;return mt.width=it,mt.height=St,mt.getContext("2d").drawImage(w,0,0,it,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+it+"x"+St+")."),mt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),w;return w}function g(w){return w.generateMipmaps}function p(w){i.generateMipmap(w)}function v(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(w,y,N,Y,nt=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let it=y;if(y===i.RED&&(N===i.FLOAT&&(it=i.R32F),N===i.HALF_FLOAT&&(it=i.R16F),N===i.UNSIGNED_BYTE&&(it=i.R8)),y===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(it=i.R8UI),N===i.UNSIGNED_SHORT&&(it=i.R16UI),N===i.UNSIGNED_INT&&(it=i.R32UI),N===i.BYTE&&(it=i.R8I),N===i.SHORT&&(it=i.R16I),N===i.INT&&(it=i.R32I)),y===i.RG&&(N===i.FLOAT&&(it=i.RG32F),N===i.HALF_FLOAT&&(it=i.RG16F),N===i.UNSIGNED_BYTE&&(it=i.RG8)),y===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(it=i.RG8UI),N===i.UNSIGNED_SHORT&&(it=i.RG16UI),N===i.UNSIGNED_INT&&(it=i.RG32UI),N===i.BYTE&&(it=i.RG8I),N===i.SHORT&&(it=i.RG16I),N===i.INT&&(it=i.RG32I)),y===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(it=i.RGB8UI),N===i.UNSIGNED_SHORT&&(it=i.RGB16UI),N===i.UNSIGNED_INT&&(it=i.RGB32UI),N===i.BYTE&&(it=i.RGB8I),N===i.SHORT&&(it=i.RGB16I),N===i.INT&&(it=i.RGB32I)),y===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),N===i.UNSIGNED_INT&&(it=i.RGBA32UI),N===i.BYTE&&(it=i.RGBA8I),N===i.SHORT&&(it=i.RGBA16I),N===i.INT&&(it=i.RGBA32I)),y===i.RGB&&N===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),y===i.RGBA){let St=nt?gc:oe.getTransfer(Y);N===i.FLOAT&&(it=i.RGBA32F),N===i.HALF_FLOAT&&(it=i.RGBA16F),N===i.UNSIGNED_BYTE&&(it=St===ye?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function _(w,y){let N;return w?y===null||y===Bs||y===Pr?N=i.DEPTH24_STENCIL8:y===Ti?N=i.DEPTH32F_STENCIL8:y===ba&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Bs||y===Pr?N=i.DEPTH_COMPONENT24:y===Ti?N=i.DEPTH_COMPONENT32F:y===ba&&(N=i.DEPTH_COMPONENT16),N}function I(w,y){return g(w)===!0||w.isFramebufferTexture&&w.minFilter!==Hn&&w.minFilter!==Ei?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function T(w){let y=w.target;y.removeEventListener("dispose",T),P(y),y.isVideoTexture&&h.delete(y)}function A(w){let y=w.target;y.removeEventListener("dispose",A),b(y)}function P(w){let y=n.get(w);if(y.__webglInit===void 0)return;let N=w.source,Y=f.get(N);if(Y){let nt=Y[y.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&S(w),Object.keys(Y).length===0&&f.delete(N)}n.remove(w)}function S(w){let y=n.get(w);i.deleteTexture(y.__webglTexture);let N=w.source,Y=f.get(N);delete Y[y.__cacheKey],a.memory.textures--}function b(w){let y=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(y.__webglFramebuffer[Y]))for(let nt=0;nt<y.__webglFramebuffer[Y].length;nt++)i.deleteFramebuffer(y.__webglFramebuffer[Y][nt]);else i.deleteFramebuffer(y.__webglFramebuffer[Y]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Y])}else{if(Array.isArray(y.__webglFramebuffer))for(let Y=0;Y<y.__webglFramebuffer.length;Y++)i.deleteFramebuffer(y.__webglFramebuffer[Y]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Y=0;Y<y.__webglColorRenderbuffer.length;Y++)y.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Y]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let N=w.textures;for(let Y=0,nt=N.length;Y<nt;Y++){let it=n.get(N[Y]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),a.memory.textures--),n.remove(N[Y])}n.remove(w)}let C=0;function B(){C=0}function H(){let w=C;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),C+=1,w}function Z(w){let y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function st(w,y){let N=n.get(w);if(w.isVideoTexture&&W(w),w.isRenderTargetTexture===!1&&w.version>0&&N.__version!==w.version){let Y=w.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(N,w,y);return}}e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+y)}function J(w,y){let N=n.get(w);if(w.version>0&&N.__version!==w.version){K(N,w,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+y)}function ot(w,y){let N=n.get(w);if(w.version>0&&N.__version!==w.version){K(N,w,y);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+y)}function j(w,y){let N=n.get(w);if(w.version>0&&N.__version!==w.version){D(N,w,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+y)}let dt={[zs]:i.REPEAT,[Os]:i.CLAMP_TO_EDGE,[rh]:i.MIRRORED_REPEAT},pt={[Hn]:i.NEAREST,[Zm]:i.NEAREST_MIPMAP_NEAREST,[mo]:i.NEAREST_MIPMAP_LINEAR,[Ei]:i.LINEAR,[pl]:i.LINEAR_MIPMAP_NEAREST,[Fs]:i.LINEAR_MIPMAP_LINEAR},k={[Qm]:i.NEVER,[rg]:i.ALWAYS,[tg]:i.LESS,[g0]:i.LEQUAL,[eg]:i.EQUAL,[sg]:i.GEQUAL,[ng]:i.GREATER,[ig]:i.NOTEQUAL};function ut(w,y){if(y.type===Ti&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Ei||y.magFilter===pl||y.magFilter===mo||y.magFilter===Fs||y.minFilter===Ei||y.minFilter===pl||y.minFilter===mo||y.minFilter===Fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,dt[y.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,dt[y.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,dt[y.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,pt[y.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,pt[y.minFilter]),y.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,k[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Hn||y.minFilter!==mo&&y.minFilter!==Fs||y.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Pt(w,y){let N=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",T));let Y=y.source,nt=f.get(Y);nt===void 0&&(nt={},f.set(Y,nt));let it=Z(y);if(it!==w.__cacheKey){nt[it]===void 0&&(nt[it]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),nt[it].usedTimes++;let St=nt[w.__cacheKey];St!==void 0&&(nt[w.__cacheKey].usedTimes--,St.usedTimes===0&&S(y)),w.__cacheKey=it,w.__webglTexture=nt[it].texture}return N}function K(w,y,N){let Y=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Y=i.TEXTURE_3D);let nt=Pt(w,y),it=y.source;e.bindTexture(Y,w.__webglTexture,i.TEXTURE0+N);let St=n.get(it);if(it.version!==St.__version||nt===!0){e.activeTexture(i.TEXTURE0+N);let mt=oe.getPrimaries(oe.workingColorSpace),wt=y.colorSpace===us?null:oe.getPrimaries(y.colorSpace),Ft=y.colorSpace===us||mt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let ct=x(y.image,!1,s.maxTextureSize);ct=q(y,ct);let xt=r.convert(y.format,y.colorSpace),Ht=r.convert(y.type),Wt=M(y.internalFormat,xt,Ht,y.colorSpace,y.isVideoTexture);ut(Y,y);let It,re=y.mipmaps,Kt=y.isVideoTexture!==!0,be=St.__version===void 0||nt===!0,U=it.dataReady,yt=I(y,ct);if(y.isDepthTexture)Wt=_(y.format===Lr,y.type),be&&(Kt?e.texStorage2D(i.TEXTURE_2D,1,Wt,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,Wt,ct.width,ct.height,0,xt,Ht,null));else if(y.isDataTexture)if(re.length>0){Kt&&be&&e.texStorage2D(i.TEXTURE_2D,yt,Wt,re[0].width,re[0].height);for(let et=0,at=re.length;et<at;et++)It=re[et],Kt?U&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,It.width,It.height,xt,Ht,It.data):e.texImage2D(i.TEXTURE_2D,et,Wt,It.width,It.height,0,xt,Ht,It.data);y.generateMipmaps=!1}else Kt?(be&&e.texStorage2D(i.TEXTURE_2D,yt,Wt,ct.width,ct.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct.width,ct.height,xt,Ht,ct.data)):e.texImage2D(i.TEXTURE_2D,0,Wt,ct.width,ct.height,0,xt,Ht,ct.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Kt&&be&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Wt,re[0].width,re[0].height,ct.depth);for(let et=0,at=re.length;et<at;et++)if(It=re[et],y.format!==di)if(xt!==null)if(Kt){if(U)if(y.layerUpdates.size>0){let bt=Jd(It.width,It.height,y.format,y.type);for(let _t of y.layerUpdates){let qt=It.data.subarray(_t*bt/It.data.BYTES_PER_ELEMENT,(_t+1)*bt/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,_t,It.width,It.height,1,xt,qt)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,It.width,It.height,ct.depth,xt,It.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,Wt,It.width,It.height,ct.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,It.width,It.height,ct.depth,xt,Ht,It.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,Wt,It.width,It.height,ct.depth,0,xt,Ht,It.data)}else{Kt&&be&&e.texStorage2D(i.TEXTURE_2D,yt,Wt,re[0].width,re[0].height);for(let et=0,at=re.length;et<at;et++)It=re[et],y.format!==di?xt!==null?Kt?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,It.width,It.height,xt,It.data):e.compressedTexImage2D(i.TEXTURE_2D,et,Wt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?U&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,It.width,It.height,xt,Ht,It.data):e.texImage2D(i.TEXTURE_2D,et,Wt,It.width,It.height,0,xt,Ht,It.data)}else if(y.isDataArrayTexture)if(Kt){if(be&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Wt,ct.width,ct.height,ct.depth),U)if(y.layerUpdates.size>0){let et=Jd(ct.width,ct.height,y.format,y.type);for(let at of y.layerUpdates){let bt=ct.data.subarray(at*et/ct.data.BYTES_PER_ELEMENT,(at+1)*et/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,ct.width,ct.height,1,xt,Ht,bt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,xt,Ht,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,ct.width,ct.height,ct.depth,0,xt,Ht,ct.data);else if(y.isData3DTexture)Kt?(be&&e.texStorage3D(i.TEXTURE_3D,yt,Wt,ct.width,ct.height,ct.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,xt,Ht,ct.data)):e.texImage3D(i.TEXTURE_3D,0,Wt,ct.width,ct.height,ct.depth,0,xt,Ht,ct.data);else if(y.isFramebufferTexture){if(be)if(Kt)e.texStorage2D(i.TEXTURE_2D,yt,Wt,ct.width,ct.height);else{let et=ct.width,at=ct.height;for(let bt=0;bt<yt;bt++)e.texImage2D(i.TEXTURE_2D,bt,Wt,et,at,0,xt,Ht,null),et>>=1,at>>=1}}else if(re.length>0){if(Kt&&be){let et=tt(re[0]);e.texStorage2D(i.TEXTURE_2D,yt,Wt,et.width,et.height)}for(let et=0,at=re.length;et<at;et++)It=re[et],Kt?U&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,xt,Ht,It):e.texImage2D(i.TEXTURE_2D,et,Wt,xt,Ht,It);y.generateMipmaps=!1}else if(Kt){if(be){let et=tt(ct);e.texStorage2D(i.TEXTURE_2D,yt,Wt,et.width,et.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Ht,ct)}else e.texImage2D(i.TEXTURE_2D,0,Wt,xt,Ht,ct);g(y)&&p(Y),St.__version=it.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function D(w,y,N){if(y.image.length!==6)return;let Y=Pt(w,y),nt=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+N);let it=n.get(nt);if(nt.version!==it.__version||Y===!0){e.activeTexture(i.TEXTURE0+N);let St=oe.getPrimaries(oe.workingColorSpace),mt=y.colorSpace===us?null:oe.getPrimaries(y.colorSpace),wt=y.colorSpace===us||St===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let Ft=y.isCompressedTexture||y.image[0].isCompressedTexture,ct=y.image[0]&&y.image[0].isDataTexture,xt=[];for(let at=0;at<6;at++)!Ft&&!ct?xt[at]=x(y.image[at],!0,s.maxCubemapSize):xt[at]=ct?y.image[at].image:y.image[at],xt[at]=q(y,xt[at]);let Ht=xt[0],Wt=r.convert(y.format,y.colorSpace),It=r.convert(y.type),re=M(y.internalFormat,Wt,It,y.colorSpace),Kt=y.isVideoTexture!==!0,be=it.__version===void 0||Y===!0,U=nt.dataReady,yt=I(y,Ht);ut(i.TEXTURE_CUBE_MAP,y);let et;if(Ft){Kt&&be&&e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,re,Ht.width,Ht.height);for(let at=0;at<6;at++){et=xt[at].mipmaps;for(let bt=0;bt<et.length;bt++){let _t=et[bt];y.format!==di?Wt!==null?Kt?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,bt,0,0,_t.width,_t.height,Wt,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,bt,re,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,bt,0,0,_t.width,_t.height,Wt,It,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,bt,re,_t.width,_t.height,0,Wt,It,_t.data)}}}else{if(et=y.mipmaps,Kt&&be){et.length>0&&yt++;let at=tt(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,re,at.width,at.height)}for(let at=0;at<6;at++)if(ct){Kt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,xt[at].width,xt[at].height,Wt,It,xt[at].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,re,xt[at].width,xt[at].height,0,Wt,It,xt[at].data);for(let bt=0;bt<et.length;bt++){let qt=et[bt].image[at].image;Kt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,bt+1,0,0,qt.width,qt.height,Wt,It,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,bt+1,re,qt.width,qt.height,0,Wt,It,qt.data)}}else{Kt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Wt,It,xt[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,re,Wt,It,xt[at]);for(let bt=0;bt<et.length;bt++){let _t=et[bt];Kt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,bt+1,0,0,Wt,It,_t.image[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,bt+1,re,Wt,It,_t.image[at])}}}g(y)&&p(i.TEXTURE_CUBE_MAP),it.__version=nt.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function rt(w,y,N,Y,nt,it){let St=r.convert(N.format,N.colorSpace),mt=r.convert(N.type),wt=M(N.internalFormat,St,mt,N.colorSpace),Ft=n.get(y),ct=n.get(N);if(ct.__renderTarget=y,!Ft.__hasExternalTextures){let xt=Math.max(1,y.width>>it),Ht=Math.max(1,y.height>>it);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,it,wt,xt,Ht,y.depth,0,St,mt,null):e.texImage2D(nt,it,wt,xt,Ht,0,St,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),G(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,nt,ct.__webglTexture,0,V(y)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,nt,ct.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(w,y,N){if(i.bindRenderbuffer(i.RENDERBUFFER,w),y.depthBuffer){let Y=y.depthTexture,nt=Y&&Y.isDepthTexture?Y.type:null,it=_(y.stencilBuffer,nt),St=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=V(y);G(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,it,y.width,y.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,it,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,it,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,w)}else{let Y=y.textures;for(let nt=0;nt<Y.length;nt++){let it=Y[nt],St=r.convert(it.format,it.colorSpace),mt=r.convert(it.type),wt=M(it.internalFormat,St,mt,it.colorSpace),Ft=V(y);N&&G(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,wt,y.width,y.height):G(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft,wt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,wt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(w,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(y.depthTexture);Y.__renderTarget=y,(!Y.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),st(y.depthTexture,0);let nt=Y.__webglTexture,it=V(y);if(y.depthTexture.format===Er)G(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(y.depthTexture.format===Lr)G(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Bt(w){let y=n.get(w),N=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){let Y=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Y){let nt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Y.removeEventListener("dispose",nt)};Y.addEventListener("dispose",nt),y.__depthDisposeCallback=nt}y.__boundDepthTexture=Y}if(w.depthTexture&&!y.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");At(y.__webglFramebuffer,w)}else if(N){y.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Y]),y.__webglDepthbuffer[Y]===void 0)y.__webglDepthbuffer[Y]=i.createRenderbuffer(),ht(y.__webglDepthbuffer[Y],w,!1);else{let nt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=y.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,it)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ht(y.__webglDepthbuffer,w,!1);else{let Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(w,y,N){let Y=n.get(w);y!==void 0&&rt(Y.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Bt(w)}function Ee(w){let y=w.texture,N=n.get(w),Y=n.get(y);w.addEventListener("dispose",A);let nt=w.textures,it=w.isWebGLCubeRenderTarget===!0,St=nt.length>1;if(St||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=y.version,a.memory.textures++),it){N.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(y.mipmaps&&y.mipmaps.length>0){N.__webglFramebuffer[mt]=[];for(let wt=0;wt<y.mipmaps.length;wt++)N.__webglFramebuffer[mt][wt]=i.createFramebuffer()}else N.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){N.__webglFramebuffer=[];for(let mt=0;mt<y.mipmaps.length;mt++)N.__webglFramebuffer[mt]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(St)for(let mt=0,wt=nt.length;mt<wt;mt++){let Ft=n.get(nt[mt]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&G(w)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let mt=0;mt<nt.length;mt++){let wt=nt[mt];N.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[mt]);let Ft=r.convert(wt.format,wt.colorSpace),ct=r.convert(wt.type),xt=M(wt.internalFormat,Ft,ct,wt.colorSpace,w.isXRRenderTarget===!0),Ht=V(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,xt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,N.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(N.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),ut(i.TEXTURE_CUBE_MAP,y);for(let mt=0;mt<6;mt++)if(y.mipmaps&&y.mipmaps.length>0)for(let wt=0;wt<y.mipmaps.length;wt++)rt(N.__webglFramebuffer[mt][wt],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,wt);else rt(N.__webglFramebuffer[mt],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);g(y)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let mt=0,wt=nt.length;mt<wt;mt++){let Ft=nt[mt],ct=n.get(Ft);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture),ut(i.TEXTURE_2D,Ft),rt(N.__webglFramebuffer,w,Ft,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,0),g(Ft)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(mt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,Y.__webglTexture),ut(mt,y),y.mipmaps&&y.mipmaps.length>0)for(let wt=0;wt<y.mipmaps.length;wt++)rt(N.__webglFramebuffer[wt],w,y,i.COLOR_ATTACHMENT0,mt,wt);else rt(N.__webglFramebuffer,w,y,i.COLOR_ATTACHMENT0,mt,0);g(y)&&p(mt),e.unbindTexture()}w.depthBuffer&&Bt(w)}function te(w){let y=w.textures;for(let N=0,Y=y.length;N<Y;N++){let nt=y[N];if(g(nt)){let it=v(w),St=n.get(nt).__webglTexture;e.bindTexture(it,St),p(it),e.unbindTexture()}}}let Ie=[],F=[];function R(w){if(w.samples>0){if(G(w)===!1){let y=w.textures,N=w.width,Y=w.height,nt=i.COLOR_BUFFER_BIT,it=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(w),mt=y.length>1;if(mt)for(let wt=0;wt<y.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let wt=0;wt<y.length;wt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[wt]);let Ft=n.get(y[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ft,0)}i.blitFramebuffer(0,0,N,Y,0,0,N,Y,nt,i.NEAREST),c===!0&&(Ie.length=0,F.length=0,Ie.push(i.COLOR_ATTACHMENT0+wt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Ie.push(it),F.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ie))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let wt=0;wt<y.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,St.__webglColorRenderbuffer[wt]);let Ft=n.get(y[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,Ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){let y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function V(w){return Math.min(s.maxSamples,w.samples)}function G(w){let y=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function W(w){let y=a.render.frame;h.get(w)!==y&&(h.set(w,y),w.update())}function q(w,y){let N=w.colorSpace,Y=w.format,nt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||N!==Or&&N!==us&&(oe.getTransfer(N)===ye?(Y!==di||nt!==Yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),y}function tt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=B,this.setTexture2D=st,this.setTexture2DArray=J,this.setTexture3D=ot,this.setTextureCube=j,this.rebindTextures=Qt,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=R,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=G}function K_(i,t){function e(n,s=us){let r,a=oe.getTransfer(s);if(n===Yi)return i.UNSIGNED_BYTE;if(n===vu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===c0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===a0)return i.BYTE;if(n===o0)return i.SHORT;if(n===ba)return i.UNSIGNED_SHORT;if(n===_u)return i.INT;if(n===Bs)return i.UNSIGNED_INT;if(n===Ti)return i.FLOAT;if(n===Ia)return i.HALF_FLOAT;if(n===l0)return i.ALPHA;if(n===h0)return i.RGB;if(n===di)return i.RGBA;if(n===u0)return i.LUMINANCE;if(n===f0)return i.LUMINANCE_ALPHA;if(n===Er)return i.DEPTH_COMPONENT;if(n===Lr)return i.DEPTH_STENCIL;if(n===Mu)return i.RED;if(n===Su)return i.RED_INTEGER;if(n===d0)return i.RG;if(n===wu)return i.RG_INTEGER;if(n===Eu)return i.RGBA_INTEGER;if(n===zo||n===Bo||n===Ho||n===Vo)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ah||n===oh||n===ch||n===lh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ah)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ch)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hh||n===uh||n===fh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hh||n===uh)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fh)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===dh||n===ph||n===mh||n===gh||n===xh||n===yh||n===_h||n===vh||n===bh||n===Mh||n===Sh||n===wh||n===Eh||n===Th)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dh)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ph)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mh)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gh)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xh)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yh)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_h)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vh)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bh)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mh)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sh)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wh)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Eh)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Th)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Go||n===Ah||n===Rh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Go)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ah)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===p0||n===Ch||n===Ih||n===Ph)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Go)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ch)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ih)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ph)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var qh=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},un=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},j_={type:"move"},ya=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(j_)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new un;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Q_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Pn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ai({vertexShader:Q_,fragmentShader:tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new Vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zh=class extends ms{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,x=new Yh,g=e.getContextAttributes(),p=null,v=null,M=[],_=[],I=new Ct,T=null,A=new Je;A.viewport=new Oe;let P=new Je;P.viewport=new Oe;let S=[A,P],b=new qh,C=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let D=M[K];return D===void 0&&(D=new ya,M[K]=D),D.getTargetRaySpace()},this.getControllerGrip=function(K){let D=M[K];return D===void 0&&(D=new ya,M[K]=D),D.getGripSpace()},this.getHand=function(K){let D=M[K];return D===void 0&&(D=new ya,M[K]=D),D.getHandSpace()};function H(K){let D=_.indexOf(K.inputSource);if(D===-1)return;let rt=M[D];rt!==void 0&&(rt.update(K.inputSource,K.frame,l||a),rt.dispatchEvent({type:K.type,data:K.inputSource}))}function Z(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",st);for(let K=0;K<M.length;K++){let D=_[K];D!==null&&(_[K]=null,M[K].disconnect(D))}C=null,B=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,v=null,Pt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",st),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let D={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,D),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Zi(d.framebufferWidth,d.framebufferHeight,{format:di,type:Yi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let D=null,rt=null,ht=null;g.depth&&(ht=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,D=g.stencil?Lr:Er,rt=g.stencil?Pr:Bs);let At={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(At),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Zi(f.textureWidth,f.textureHeight,{format:di,type:Yi,depthTexture:new ic(f.textureWidth,f.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,D),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Pt.setContext(s),Pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function st(K){for(let D=0;D<K.removed.length;D++){let rt=K.removed[D],ht=_.indexOf(rt);ht>=0&&(_[ht]=null,M[ht].disconnect(rt))}for(let D=0;D<K.added.length;D++){let rt=K.added[D],ht=_.indexOf(rt);if(ht===-1){for(let Bt=0;Bt<M.length;Bt++)if(Bt>=_.length){_.push(rt),ht=Bt;break}else if(_[Bt]===null){_[Bt]=rt,ht=Bt;break}if(ht===-1)break}let At=M[ht];At&&At.connect(rt)}}let J=new L,ot=new L;function j(K,D,rt){J.setFromMatrixPosition(D.matrixWorld),ot.setFromMatrixPosition(rt.matrixWorld);let ht=J.distanceTo(ot),At=D.projectionMatrix.elements,Bt=rt.projectionMatrix.elements,Qt=At[14]/(At[10]-1),Ee=At[14]/(At[10]+1),te=(At[9]+1)/At[5],Ie=(At[9]-1)/At[5],F=(At[8]-1)/At[0],R=(Bt[8]+1)/Bt[0],V=Qt*F,G=Qt*R,W=ht/(-F+R),q=W*-F;if(D.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(q),K.translateZ(W),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),At[10]===-1)K.projectionMatrix.copy(D.projectionMatrix),K.projectionMatrixInverse.copy(D.projectionMatrixInverse);else{let tt=Qt+W,w=Ee+W,y=V-q,N=G+(ht-q),Y=te*Ee/w*tt,nt=Ie*Ee/w*tt;K.projectionMatrix.makePerspective(y,N,Y,nt,tt,w),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function dt(K,D){D===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(D.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let D=K.near,rt=K.far;x.texture!==null&&(x.depthNear>0&&(D=x.depthNear),x.depthFar>0&&(rt=x.depthFar)),b.near=P.near=A.near=D,b.far=P.far=A.far=rt,(C!==b.near||B!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),C=b.near,B=b.far),A.layers.mask=K.layers.mask|2,P.layers.mask=K.layers.mask|4,b.layers.mask=A.layers.mask|P.layers.mask;let ht=K.parent,At=b.cameras;dt(b,ht);for(let Bt=0;Bt<At.length;Bt++)dt(At[Bt],ht);At.length===2?j(b,A,P):b.projectionMatrix.copy(A.projectionMatrix),pt(K,b,ht)};function pt(K,D,rt){rt===null?K.matrix.copy(D.matrixWorld):(K.matrix.copy(rt.matrixWorld),K.matrix.invert(),K.matrix.multiply(D.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(D.projectionMatrix),K.projectionMatrixInverse.copy(D.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=$o*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let k=null;function ut(K,D){if(h=D.getViewerPose(l||a),m=D,h!==null){let rt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let ht=!1;rt.length!==b.cameras.length&&(b.cameras.length=0,ht=!0);for(let Bt=0;Bt<rt.length;Bt++){let Qt=rt[Bt],Ee=null;if(d!==null)Ee=d.getViewport(Qt);else{let Ie=u.getViewSubImage(f,Qt);Ee=Ie.viewport,Bt===0&&(t.setRenderTargetTextures(v,Ie.colorTexture,f.ignoreDepthValues?void 0:Ie.depthStencilTexture),t.setRenderTarget(v))}let te=S[Bt];te===void 0&&(te=new Je,te.layers.enable(Bt),te.viewport=new Oe,S[Bt]=te),te.matrix.fromArray(Qt.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Qt.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),Bt===0&&(b.matrix.copy(te.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ht===!0&&b.cameras.push(te)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")){let Bt=u.getDepthInformation(rt[0]);Bt&&Bt.isValid&&Bt.texture&&x.init(t,Bt,s.renderState)}}for(let rt=0;rt<M.length;rt++){let ht=_[rt],At=M[rt];ht!==null&&At!==void 0&&At.update(ht,D,l||a)}k&&k(K,D),D.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:D}),m=null}let Pt=new v0;Pt.setAnimationLoop(ut),this.setAnimationLoop=function(K){k=K},this.dispose=function(){}}},Ls=new Jn,ev=new he;function nv(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,_0(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,v,M):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===In&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===In&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=t.get(p),M=v.envMap,_=v.envMapRotation;M&&(g.envMap.value=M,Ls.copy(_),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),g.envMapRotation.value.setFromMatrix4(ev.makeRotationFromEuler(Ls)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,v,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===In&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function iv(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,M){let _=M.program;n.uniformBlockBinding(v,_)}function l(v,M){let _=s[v.id];_===void 0&&(m(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",g));let I=M.program;n.updateUBOMapping(v,I);let T=t.render.frame;r[v.id]!==T&&(f(v),r[v.id]=T)}function h(v){let M=u();v.__bindingPointIndex=M;let _=i.createBuffer(),I=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,I,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let M=s[v.id],_=v.uniforms,I=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,A=_.length;T<A;T++){let P=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,b=P.length;S<b;S++){let C=P[S];if(d(C,T,S,I)===!0){let B=C.__offset,H=Array.isArray(C.value)?C.value:[C.value],Z=0;for(let st=0;st<H.length;st++){let J=H[st],ot=x(J);typeof J=="number"||typeof J=="boolean"?(C.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,B+Z,C.__data)):J.isMatrix3?(C.__data[0]=J.elements[0],C.__data[1]=J.elements[1],C.__data[2]=J.elements[2],C.__data[3]=0,C.__data[4]=J.elements[3],C.__data[5]=J.elements[4],C.__data[6]=J.elements[5],C.__data[7]=0,C.__data[8]=J.elements[6],C.__data[9]=J.elements[7],C.__data[10]=J.elements[8],C.__data[11]=0):(J.toArray(C.__data,Z),Z+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,M,_,I){let T=v.value,A=M+"_"+_;if(I[A]===void 0)return typeof T=="number"||typeof T=="boolean"?I[A]=T:I[A]=T.clone(),!0;{let P=I[A];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return I[A]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function m(v){let M=v.uniforms,_=0,I=16;for(let A=0,P=M.length;A<P;A++){let S=Array.isArray(M[A])?M[A]:[M[A]];for(let b=0,C=S.length;b<C;b++){let B=S[b],H=Array.isArray(B.value)?B.value:[B.value];for(let Z=0,st=H.length;Z<st;Z++){let J=H[Z],ot=x(J),j=_%I,dt=j%ot.boundary,pt=j+dt;_+=dt,pt!==0&&I-pt<ot.storage&&(_+=I-pt),B.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=_,_+=ot.storage}}}let T=_%I;return T>0&&(_+=I-T),v.__size=_,v.__cache={},this}function x(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function g(v){let M=v.target;M.removeEventListener("dispose",g);let _=a.indexOf(M.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var sc=class{constructor(t={}){let{canvas:e=og(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,v=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Cn,this.toneMapping=ds,this.toneMappingExposure=1;let _=this,I=!1,T=0,A=0,P=null,S=-1,b=null,C=new Oe,B=new Oe,H=null,Z=new kt(0),st=0,J=e.width,ot=e.height,j=1,dt=null,pt=null,k=new Oe(0,0,J,ot),ut=new Oe(0,0,J,ot),Pt=!1,K=new Ma,D=!1,rt=!1,ht=new he,At=new he,Bt=new L,Qt=new Oe,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function Ie(){return P===null?j:1}let F=n;function R(E,O){return e.getContext(E,O)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),F===null){let O="webgl2";if(F=R(O,E),F===null)throw R(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let V,G,W,q,tt,w,y,N,Y,nt,it,St,mt,wt,Ft,ct,xt,Ht,Wt,It,re,Kt,be,U;function yt(){V=new _y(F),V.init(),Kt=new K_(F,V),G=new dy(F,V,t,Kt),W=new Y_(F,V),G.reverseDepthBuffer&&f&&W.buffers.depth.setReversed(!0),q=new My(F),tt=new N_,w=new J_(F,V,W,tt,G,Kt,q),y=new my(_),N=new yy(_),Y=new Cg(F),be=new uy(F,Y),nt=new vy(F,Y,q,be),it=new wy(F,nt,Y,q),Wt=new Sy(F,G,w),ct=new py(tt),St=new U_(_,y,N,V,G,be,ct),mt=new nv(_,tt),wt=new O_,Ft=new G_(V),Ht=new hy(_,y,N,W,it,d,c),xt=new $_(_,it,G),U=new iv(F,q,G,W),It=new fy(F,V,q),re=new by(F,V,q),q.programs=St.programs,_.capabilities=G,_.extensions=V,_.properties=tt,_.renderLists=wt,_.shadowMap=xt,_.state=W,_.info=q}yt();let et=new Zh(_,F);this.xr=et,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=V.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=V.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(E){E!==void 0&&(j=E,this.setSize(J,ot,!1))},this.getSize=function(E){return E.set(J,ot)},this.setSize=function(E,O,X=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=E,ot=O,e.width=Math.floor(E*j),e.height=Math.floor(O*j),X===!0&&(e.style.width=E+"px",e.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(J*j,ot*j).floor()},this.setDrawingBufferSize=function(E,O,X){J=E,ot=O,j=X,e.width=Math.floor(E*X),e.height=Math.floor(O*X),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(k)},this.setViewport=function(E,O,X,$){E.isVector4?k.set(E.x,E.y,E.z,E.w):k.set(E,O,X,$),W.viewport(C.copy(k).multiplyScalar(j).round())},this.getScissor=function(E){return E.copy(ut)},this.setScissor=function(E,O,X,$){E.isVector4?ut.set(E.x,E.y,E.z,E.w):ut.set(E,O,X,$),W.scissor(B.copy(ut).multiplyScalar(j).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(E){W.setScissorTest(Pt=E)},this.setOpaqueSort=function(E){dt=E},this.setTransparentSort=function(E){pt=E},this.getClearColor=function(E){return E.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor.apply(Ht,arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha.apply(Ht,arguments)},this.clear=function(E=!0,O=!0,X=!0){let $=0;if(E){let z=!1;if(P!==null){let ft=P.texture.format;z=ft===Eu||ft===wu||ft===Su}if(z){let ft=P.texture.type,vt=ft===Yi||ft===Bs||ft===ba||ft===Pr||ft===vu||ft===bu,Dt=Ht.getClearColor(),Ut=Ht.getClearAlpha(),$t=Dt.r,Yt=Dt.g,Nt=Dt.b;vt?(m[0]=$t,m[1]=Yt,m[2]=Nt,m[3]=Ut,F.clearBufferuiv(F.COLOR,0,m)):(x[0]=$t,x[1]=Yt,x[2]=Nt,x[3]=Ut,F.clearBufferiv(F.COLOR,0,x))}else $|=F.COLOR_BUFFER_BIT}O&&($|=F.DEPTH_BUFFER_BIT),X&&($|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),wt.dispose(),Ft.dispose(),tt.dispose(),y.dispose(),N.dispose(),it.dispose(),be.dispose(),U.dispose(),St.dispose(),et.dispose(),et.removeEventListener("sessionstart",Ef),et.removeEventListener("sessionend",Tf),Ms.stop()};function at(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let E=q.autoReset,O=xt.enabled,X=xt.autoUpdate,$=xt.needsUpdate,z=xt.type;yt(),q.autoReset=E,xt.enabled=O,xt.autoUpdate=X,xt.needsUpdate=$,xt.type=z}function _t(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function qt(E){let O=E.target;O.removeEventListener("dispose",qt),Ne(O)}function Ne(E){rn(E),tt.remove(E)}function rn(E){let O=tt.get(E).programs;O!==void 0&&(O.forEach(function(X){St.releaseProgram(X)}),E.isShaderMaterial&&St.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,X,$,z,ft){O===null&&(O=Ee);let vt=z.isMesh&&z.matrixWorld.determinant()<0,Dt=gm(E,O,X,$,z);W.setMaterial($,vt);let Ut=X.index,$t=1;if($.wireframe===!0){if(Ut=nt.getWireframeAttribute(X),Ut===void 0)return;$t=2}let Yt=X.drawRange,Nt=X.attributes.position,ce=Yt.start*$t,Me=(Yt.start+Yt.count)*$t;ft!==null&&(ce=Math.max(ce,ft.start*$t),Me=Math.min(Me,(ft.start+ft.count)*$t)),Ut!==null?(ce=Math.max(ce,0),Me=Math.min(Me,Ut.count)):Nt!=null&&(ce=Math.max(ce,0),Me=Math.min(Me,Nt.count));let Te=Me-ce;if(Te<0||Te===1/0)return;be.setup(z,$,Dt,X,Ut);let En,fe=It;if(Ut!==null&&(En=Y.get(Ut),fe=re,fe.setIndex(En)),z.isMesh)$.wireframe===!0?(W.setLineWidth($.wireframeLinewidth*Ie()),fe.setMode(F.LINES)):fe.setMode(F.TRIANGLES);else if(z.isLine){let Ot=$.linewidth;Ot===void 0&&(Ot=1),W.setLineWidth(Ot*Ie()),z.isLineSegments?fe.setMode(F.LINES):z.isLineLoop?fe.setMode(F.LINE_LOOP):fe.setMode(F.LINE_STRIP)}else z.isPoints?fe.setMode(F.POINTS):z.isSprite&&fe.setMode(F.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)fe.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(V.get("WEBGL_multi_draw"))fe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ot=z._multiDrawStarts,ki=z._multiDrawCounts,de=z._multiDrawCount,ri=Ut?Y.get(Ut).bytesPerElement:1,sr=tt.get($).currentProgram.getUniforms();for(let kn=0;kn<de;kn++)sr.setValue(F,"_gl_DrawID",kn),fe.render(Ot[kn]/ri,ki[kn])}else if(z.isInstancedMesh)fe.renderInstances(ce,Te,z.count);else if(X.isInstancedBufferGeometry){let Ot=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ki=Math.min(X.instanceCount,Ot);fe.renderInstances(ce,Te,ki)}else fe.render(ce,Te)};function ge(E,O,X){E.transparent===!0&&E.side===Bn&&E.forceSinglePass===!1?(E.side=In,E.needsUpdate=!0,io(E,O,X),E.side=ps,E.needsUpdate=!0,io(E,O,X),E.side=Bn):io(E,O,X)}this.compile=function(E,O,X=null){X===null&&(X=E),p=Ft.get(X),p.init(O),M.push(p),X.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),E!==X&&E.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let $=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ft=z.material;if(ft)if(Array.isArray(ft))for(let vt=0;vt<ft.length;vt++){let Dt=ft[vt];ge(Dt,X,z),$.add(Dt)}else ge(ft,X,z),$.add(ft)}),M.pop(),p=null,$},this.compileAsync=function(E,O,X=null){let $=this.compile(E,O,X);return new Promise(z=>{function ft(){if($.forEach(function(vt){tt.get(vt).currentProgram.isReady()&&$.delete(vt)}),$.size===0){z(E);return}setTimeout(ft,10)}V.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let si=null;function Ni(E){si&&si(E)}function Ef(){Ms.stop()}function Tf(){Ms.start()}let Ms=new v0;Ms.setAnimationLoop(Ni),typeof self<"u"&&Ms.setContext(self),this.setAnimationLoop=function(E){si=E,et.setAnimationLoop(E),E===null?Ms.stop():Ms.start()},et.addEventListener("sessionstart",Ef),et.addEventListener("sessionend",Tf),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(O),O=et.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,O,P),p=Ft.get(E,M.length),p.init(O),M.push(p),At.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),K.setFromProjectionMatrix(At),rt=this.localClippingEnabled,D=ct.init(this.clippingPlanes,rt),g=wt.get(E,v.length),g.init(),v.push(g),et.enabled===!0&&et.isPresenting===!0){let ft=_.xr.getDepthSensingMesh();ft!==null&&al(ft,O,-1/0,_.sortObjects)}al(E,O,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(dt,pt),te=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,te&&Ht.addToRenderList(g,E),this.info.render.frame++,D===!0&&ct.beginShadows();let X=p.state.shadowsArray;xt.render(X,E,O),D===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=g.opaque,z=g.transmissive;if(p.setupLights(),O.isArrayCamera){let ft=O.cameras;if(z.length>0)for(let vt=0,Dt=ft.length;vt<Dt;vt++){let Ut=ft[vt];Rf($,z,E,Ut)}te&&Ht.render(E);for(let vt=0,Dt=ft.length;vt<Dt;vt++){let Ut=ft[vt];Af(g,E,Ut,Ut.viewport)}}else z.length>0&&Rf($,z,E,O),te&&Ht.render(E),Af(g,E,O);P!==null&&(w.updateMultisampleRenderTarget(P),w.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(_,E,O),be.resetDefaultState(),S=-1,b=null,M.pop(),M.length>0?(p=M[M.length-1],D===!0&&ct.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function al(E,O,X,$){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||K.intersectsSprite(E)){$&&Qt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(At);let vt=it.update(E),Dt=E.material;Dt.visible&&g.push(E,vt,Dt,X,Qt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||K.intersectsObject(E))){let vt=it.update(E),Dt=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Qt.copy(E.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Qt.copy(vt.boundingSphere.center)),Qt.applyMatrix4(E.matrixWorld).applyMatrix4(At)),Array.isArray(Dt)){let Ut=vt.groups;for(let $t=0,Yt=Ut.length;$t<Yt;$t++){let Nt=Ut[$t],ce=Dt[Nt.materialIndex];ce&&ce.visible&&g.push(E,vt,ce,X,Qt.z,Nt)}}else Dt.visible&&g.push(E,vt,Dt,X,Qt.z,null)}}let ft=E.children;for(let vt=0,Dt=ft.length;vt<Dt;vt++)al(ft[vt],O,X,$)}function Af(E,O,X,$){let z=E.opaque,ft=E.transmissive,vt=E.transparent;p.setupLightsView(X),D===!0&&ct.setGlobalState(_.clippingPlanes,X),$&&W.viewport(C.copy($)),z.length>0&&no(z,O,X),ft.length>0&&no(ft,O,X),vt.length>0&&no(vt,O,X),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function Rf(E,O,X,$){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new Zi(1,1,{generateMipmaps:!0,type:V.has("EXT_color_buffer_half_float")||V.has("EXT_color_buffer_float")?Ia:Yi,minFilter:Fs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));let ft=p.state.transmissionRenderTarget[$.id],vt=$.viewport||C;ft.setSize(vt.z,vt.w);let Dt=_.getRenderTarget();_.setRenderTarget(ft),_.getClearColor(Z),st=_.getClearAlpha(),st<1&&_.setClearColor(16777215,.5),_.clear(),te&&Ht.render(X);let Ut=_.toneMapping;_.toneMapping=ds;let $t=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),D===!0&&ct.setGlobalState(_.clippingPlanes,$),no(E,X,$),w.updateMultisampleRenderTarget(ft),w.updateRenderTargetMipmap(ft),V.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Nt=0,ce=O.length;Nt<ce;Nt++){let Me=O[Nt],Te=Me.object,En=Me.geometry,fe=Me.material,Ot=Me.group;if(fe.side===Bn&&Te.layers.test($.layers)){let ki=fe.side;fe.side=In,fe.needsUpdate=!0,Cf(Te,X,$,En,fe,Ot),fe.side=ki,fe.needsUpdate=!0,Yt=!0}}Yt===!0&&(w.updateMultisampleRenderTarget(ft),w.updateRenderTargetMipmap(ft))}_.setRenderTarget(Dt),_.setClearColor(Z,st),$t!==void 0&&($.viewport=$t),_.toneMapping=Ut}function no(E,O,X){let $=O.isScene===!0?O.overrideMaterial:null;for(let z=0,ft=E.length;z<ft;z++){let vt=E[z],Dt=vt.object,Ut=vt.geometry,$t=$===null?vt.material:$,Yt=vt.group;Dt.layers.test(X.layers)&&Cf(Dt,O,X,Ut,$t,Yt)}}function Cf(E,O,X,$,z,ft){E.onBeforeRender(_,O,X,$,z,ft),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(_,O,X,$,E,ft),z.transparent===!0&&z.side===Bn&&z.forceSinglePass===!1?(z.side=In,z.needsUpdate=!0,_.renderBufferDirect(X,O,$,z,E,ft),z.side=ps,z.needsUpdate=!0,_.renderBufferDirect(X,O,$,z,E,ft),z.side=Bn):_.renderBufferDirect(X,O,$,z,E,ft),E.onAfterRender(_,O,X,$,z,ft)}function io(E,O,X){O.isScene!==!0&&(O=Ee);let $=tt.get(E),z=p.state.lights,ft=p.state.shadowsArray,vt=z.state.version,Dt=St.getParameters(E,z.state,ft,O,X),Ut=St.getProgramCacheKey(Dt),$t=$.programs;$.environment=E.isMeshStandardMaterial?O.environment:null,$.fog=O.fog,$.envMap=(E.isMeshStandardMaterial?N:y).get(E.envMap||$.environment),$.envMapRotation=$.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,$t===void 0&&(E.addEventListener("dispose",qt),$t=new Map,$.programs=$t);let Yt=$t.get(Ut);if(Yt!==void 0){if($.currentProgram===Yt&&$.lightsStateVersion===vt)return Pf(E,Dt),Yt}else Dt.uniforms=St.getUniforms(E),E.onBeforeCompile(Dt,_),Yt=St.acquireProgram(Dt,Ut),$t.set(Ut,Yt),$.uniforms=Dt.uniforms;let Nt=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Nt.clippingPlanes=ct.uniform),Pf(E,Dt),$.needsLights=ym(E),$.lightsStateVersion=vt,$.needsLights&&(Nt.ambientLightColor.value=z.state.ambient,Nt.lightProbe.value=z.state.probe,Nt.directionalLights.value=z.state.directional,Nt.directionalLightShadows.value=z.state.directionalShadow,Nt.spotLights.value=z.state.spot,Nt.spotLightShadows.value=z.state.spotShadow,Nt.rectAreaLights.value=z.state.rectArea,Nt.ltc_1.value=z.state.rectAreaLTC1,Nt.ltc_2.value=z.state.rectAreaLTC2,Nt.pointLights.value=z.state.point,Nt.pointLightShadows.value=z.state.pointShadow,Nt.hemisphereLights.value=z.state.hemi,Nt.directionalShadowMap.value=z.state.directionalShadowMap,Nt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Nt.spotShadowMap.value=z.state.spotShadowMap,Nt.spotLightMatrix.value=z.state.spotLightMatrix,Nt.spotLightMap.value=z.state.spotLightMap,Nt.pointShadowMap.value=z.state.pointShadowMap,Nt.pointShadowMatrix.value=z.state.pointShadowMatrix),$.currentProgram=Yt,$.uniformsList=null,Yt}function If(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=Ar.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function Pf(E,O){let X=tt.get(E);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function gm(E,O,X,$,z){O.isScene!==!0&&(O=Ee),w.resetTextureUnits();let ft=O.fog,vt=$.isMeshStandardMaterial?O.environment:null,Dt=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Or,Ut=($.isMeshStandardMaterial?N:y).get($.envMap||vt),$t=$.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Yt=!!X.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Nt=!!X.morphAttributes.position,ce=!!X.morphAttributes.normal,Me=!!X.morphAttributes.color,Te=ds;$.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Te=_.toneMapping);let En=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,fe=En!==void 0?En.length:0,Ot=tt.get($),ki=p.state.lights;if(D===!0&&(rt===!0||E!==b)){let $n=E===b&&$.id===S;ct.setState($,E,$n)}let de=!1;$.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==ki.state.version||Ot.outputColorSpace!==Dt||z.isBatchedMesh&&Ot.batching===!1||!z.isBatchedMesh&&Ot.batching===!0||z.isBatchedMesh&&Ot.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ot.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ot.instancing===!1||!z.isInstancedMesh&&Ot.instancing===!0||z.isSkinnedMesh&&Ot.skinning===!1||!z.isSkinnedMesh&&Ot.skinning===!0||z.isInstancedMesh&&Ot.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ot.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ot.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ot.instancingMorph===!1&&z.morphTexture!==null||Ot.envMap!==Ut||$.fog===!0&&Ot.fog!==ft||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ct.numPlanes||Ot.numIntersection!==ct.numIntersection)||Ot.vertexAlphas!==$t||Ot.vertexTangents!==Yt||Ot.morphTargets!==Nt||Ot.morphNormals!==ce||Ot.morphColors!==Me||Ot.toneMapping!==Te||Ot.morphTargetsCount!==fe)&&(de=!0):(de=!0,Ot.__version=$.version);let ri=Ot.currentProgram;de===!0&&(ri=io($,O,z));let sr=!1,kn=!1,Jr=!1,Ae=ri.getUniforms(),gi=Ot.uniforms;if(W.useProgram(ri.program)&&(sr=!0,kn=!0,Jr=!0),$.id!==S&&(S=$.id,kn=!0),sr||b!==E){W.buffers.depth.getReversed()?(ht.copy(E.projectionMatrix),lg(ht),hg(ht),Ae.setValue(F,"projectionMatrix",ht)):Ae.setValue(F,"projectionMatrix",E.projectionMatrix),Ae.setValue(F,"viewMatrix",E.matrixWorldInverse);let Qi=Ae.map.cameraPosition;Qi!==void 0&&Qi.setValue(F,Bt.setFromMatrixPosition(E.matrixWorld)),G.logarithmicDepthBuffer&&Ae.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ae.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,kn=!0,Jr=!0)}if(z.isSkinnedMesh){Ae.setOptional(F,z,"bindMatrix"),Ae.setOptional(F,z,"bindMatrixInverse");let $n=z.skeleton;$n&&($n.boneTexture===null&&$n.computeBoneTexture(),Ae.setValue(F,"boneTexture",$n.boneTexture,w))}z.isBatchedMesh&&(Ae.setOptional(F,z,"batchingTexture"),Ae.setValue(F,"batchingTexture",z._matricesTexture,w),Ae.setOptional(F,z,"batchingIdTexture"),Ae.setValue(F,"batchingIdTexture",z._indirectTexture,w),Ae.setOptional(F,z,"batchingColorTexture"),z._colorsTexture!==null&&Ae.setValue(F,"batchingColorTexture",z._colorsTexture,w));let Kr=X.morphAttributes;if((Kr.position!==void 0||Kr.normal!==void 0||Kr.color!==void 0)&&Wt.update(z,X,ri),(kn||Ot.receiveShadow!==z.receiveShadow)&&(Ot.receiveShadow=z.receiveShadow,Ae.setValue(F,"receiveShadow",z.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(gi.envMap.value=Ut,gi.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&O.environment!==null&&(gi.envMapIntensity.value=O.environmentIntensity),kn&&(Ae.setValue(F,"toneMappingExposure",_.toneMappingExposure),Ot.needsLights&&xm(gi,Jr),ft&&$.fog===!0&&mt.refreshFogUniforms(gi,ft),mt.refreshMaterialUniforms(gi,$,j,ot,p.state.transmissionRenderTarget[E.id]),Ar.upload(F,If(Ot),gi,w)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ar.upload(F,If(Ot),gi,w),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ae.setValue(F,"center",z.center),Ae.setValue(F,"modelViewMatrix",z.modelViewMatrix),Ae.setValue(F,"normalMatrix",z.normalMatrix),Ae.setValue(F,"modelMatrix",z.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let $n=$.uniformsGroups;for(let Qi=0,ts=$n.length;Qi<ts;Qi++){let Lf=$n[Qi];U.update(Lf,ri),U.bind(Lf,ri)}}return ri}function xm(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function ym(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,O,X){tt.get(E.texture).__webglTexture=O,tt.get(E.depthTexture).__webglTexture=X;let $=tt.get(E);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=X===void 0,$.__autoAllocateDepthBuffer||V.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,O){let X=tt.get(E);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,X=0){P=E,T=O,A=X;let $=!0,z=null,ft=!1,vt=!1;if(E){let Ut=tt.get(E);if(Ut.__useDefaultFramebuffer!==void 0)W.bindFramebuffer(F.FRAMEBUFFER,null),$=!1;else if(Ut.__webglFramebuffer===void 0)w.setupRenderTarget(E);else if(Ut.__hasExternalTextures)w.rebindTextures(E,tt.get(E.texture).__webglTexture,tt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Nt=E.depthTexture;if(Ut.__boundDepthTexture!==Nt){if(Nt!==null&&tt.has(Nt)&&(E.width!==Nt.image.width||E.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(E)}}let $t=E.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(vt=!0);let Yt=tt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Yt[O])?z=Yt[O][X]:z=Yt[O],ft=!0):E.samples>0&&w.useMultisampledRTT(E)===!1?z=tt.get(E).__webglMultisampledFramebuffer:Array.isArray(Yt)?z=Yt[X]:z=Yt,C.copy(E.viewport),B.copy(E.scissor),H=E.scissorTest}else C.copy(k).multiplyScalar(j).floor(),B.copy(ut).multiplyScalar(j).floor(),H=Pt;if(W.bindFramebuffer(F.FRAMEBUFFER,z)&&$&&W.drawBuffers(E,z),W.viewport(C),W.scissor(B),W.setScissorTest(H),ft){let Ut=tt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ut.__webglTexture,X)}else if(vt){let Ut=tt.get(E.texture),$t=O||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ut.__webglTexture,X||0,$t)}S=-1},this.readRenderTargetPixels=function(E,O,X,$,z,ft,vt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=tt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&vt!==void 0&&(Dt=Dt[vt]),Dt){W.bindFramebuffer(F.FRAMEBUFFER,Dt);try{let Ut=E.texture,$t=Ut.format,Yt=Ut.type;if(!G.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!G.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-$&&X>=0&&X<=E.height-z&&F.readPixels(O,X,$,z,Kt.convert($t),Kt.convert(Yt),ft)}finally{let Ut=P!==null?tt.get(P).__webglFramebuffer:null;W.bindFramebuffer(F.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(E,O,X,$,z,ft,vt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=tt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&vt!==void 0&&(Dt=Dt[vt]),Dt){let Ut=E.texture,$t=Ut.format,Yt=Ut.type;if(!G.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!G.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=E.width-$&&X>=0&&X<=E.height-z){W.bindFramebuffer(F.FRAMEBUFFER,Dt);let Nt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Nt),F.bufferData(F.PIXEL_PACK_BUFFER,ft.byteLength,F.STREAM_READ),F.readPixels(O,X,$,z,Kt.convert($t),Kt.convert(Yt),0);let ce=P!==null?tt.get(P).__webglFramebuffer:null;W.bindFramebuffer(F.FRAMEBUFFER,ce);let Me=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await cg(F,Me,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Nt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ft),F.deleteBuffer(Nt),F.deleteSync(Me),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,O=null,X=0){E.isTexture!==!0&&(ga("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,E=arguments[1]);let $=Math.pow(2,-X),z=Math.floor(E.image.width*$),ft=Math.floor(E.image.height*$),vt=O!==null?O.x:0,Dt=O!==null?O.y:0;w.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,vt,Dt,z,ft),W.unbindTexture()},this.copyTextureToTexture=function(E,O,X=null,$=null,z=0){E.isTexture!==!0&&(ga("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,E=arguments[1],O=arguments[2],z=arguments[3]||0,X=null);let ft,vt,Dt,Ut,$t,Yt,Nt,ce,Me,Te=E.isCompressedTexture?E.mipmaps[z]:E.image;X!==null?(ft=X.max.x-X.min.x,vt=X.max.y-X.min.y,Dt=X.isBox3?X.max.z-X.min.z:1,Ut=X.min.x,$t=X.min.y,Yt=X.isBox3?X.min.z:0):(ft=Te.width,vt=Te.height,Dt=Te.depth||1,Ut=0,$t=0,Yt=0),$!==null?(Nt=$.x,ce=$.y,Me=$.z):(Nt=0,ce=0,Me=0);let En=Kt.convert(O.format),fe=Kt.convert(O.type),Ot;O.isData3DTexture?(w.setTexture3D(O,0),Ot=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(w.setTexture2DArray(O,0),Ot=F.TEXTURE_2D_ARRAY):(w.setTexture2D(O,0),Ot=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);let ki=F.getParameter(F.UNPACK_ROW_LENGTH),de=F.getParameter(F.UNPACK_IMAGE_HEIGHT),ri=F.getParameter(F.UNPACK_SKIP_PIXELS),sr=F.getParameter(F.UNPACK_SKIP_ROWS),kn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Te.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Te.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ut),F.pixelStorei(F.UNPACK_SKIP_ROWS,$t),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Yt);let Jr=E.isDataArrayTexture||E.isData3DTexture,Ae=O.isDataArrayTexture||O.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let gi=tt.get(E),Kr=tt.get(O),$n=tt.get(gi.__renderTarget),Qi=tt.get(Kr.__renderTarget);W.bindFramebuffer(F.READ_FRAMEBUFFER,$n.__webglFramebuffer),W.bindFramebuffer(F.DRAW_FRAMEBUFFER,Qi.__webglFramebuffer);for(let ts=0;ts<Dt;ts++)Jr&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,tt.get(E).__webglTexture,z,Yt+ts),E.isDepthTexture?(Ae&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,tt.get(O).__webglTexture,z,Me+ts),F.blitFramebuffer(Ut,$t,ft,vt,Nt,ce,ft,vt,F.DEPTH_BUFFER_BIT,F.NEAREST)):Ae?F.copyTexSubImage3D(Ot,z,Nt,ce,Me+ts,Ut,$t,ft,vt):F.copyTexSubImage2D(Ot,z,Nt,ce,Me+ts,Ut,$t,ft,vt);W.bindFramebuffer(F.READ_FRAMEBUFFER,null),W.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ae?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Ot,z,Nt,ce,Me,ft,vt,Dt,En,fe,Te.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(Ot,z,Nt,ce,Me,ft,vt,Dt,En,Te.data):F.texSubImage3D(Ot,z,Nt,ce,Me,ft,vt,Dt,En,fe,Te):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,z,Nt,ce,ft,vt,En,fe,Te.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,z,Nt,ce,Te.width,Te.height,En,Te.data):F.texSubImage2D(F.TEXTURE_2D,z,Nt,ce,ft,vt,En,fe,Te);F.pixelStorei(F.UNPACK_ROW_LENGTH,ki),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,de),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ri),F.pixelStorei(F.UNPACK_SKIP_ROWS,sr),F.pixelStorei(F.UNPACK_SKIP_IMAGES,kn),z===0&&O.generateMipmaps&&F.generateMipmap(Ot),W.unbindTexture()},this.copyTextureToTexture3D=function(E,O,X=null,$=null,z=0){return E.isTexture!==!0&&(ga("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,$=arguments[1]||null,E=arguments[2],O=arguments[3],z=arguments[4]||0),ga('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,O,X,$,z)},this.initRenderTarget=function(E){tt.get(E).__webglFramebuffer===void 0&&w.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?w.setTextureCube(E,0):E.isData3DTexture?w.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?w.setTexture2DArray(E,0):w.setTexture2D(E,0),W.unbindTexture()},this.resetState=function(){T=0,A=0,P=null,W.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var Sa=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Jh=class extends Pn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Hn,h=Hn,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wa=class extends tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Mr=new he,Kd=new he,ko=[],jd=new Ji,sv=new he,pa=new ae,ma=new Hs,Ur=class extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,sv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ji),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mr),jd.copy(t.boundingBox).applyMatrix4(Mr),this.boundingBox.union(jd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mr),ma.copy(t.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(ma)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(pa.geometry=this.geometry,pa.material=this.material,pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ma.copy(this.boundingSphere),ma.applyMatrix4(n),t.ray.intersectsSphere(ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Mr),Kd.multiplyMatrices(n,Mr),pa.matrixWorld=Kd,pa.raycast(t,ko);for(let a=0,o=ko.length;a<o;a++){let c=ko[a];c.instanceId=r,c.object=this,e.push(c)}ko.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new wa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jh(new Float32Array(s*this.count),s,this.count,Mu,Ti));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var rc=class extends Pn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Ct:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new L,s=[],r=[],a=[],o=new L,c=new he;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new L)}r[0]=new L,a[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Qe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Qe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ea=class extends Kn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Ct){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Kh=class extends Ea{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Au(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Oo=new L,Wl=new Au,Xl=new Au,$l=new Au,Ta=class extends Kn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Oo.subVectors(s[0],s[1]).add(s[0]),l=Oo);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Oo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Oo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Wl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,g),Xl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,g),$l.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Wl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Xl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),$l.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Wl.calc(c),Xl.calc(c),$l.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Qd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function rv(i,t){let e=1-i;return e*e*t}function av(i,t){return 2*(1-i)*i*t}function ov(i,t){return i*i*t}function _a(i,t,e,n){return rv(i,t)+av(i,e)+ov(i,n)}function cv(i,t){let e=1-i;return e*e*e*t}function lv(i,t){let e=1-i;return 3*e*e*i*t}function hv(i,t){return 3*(1-i)*i*i*t}function uv(i,t){return i*i*i*t}function va(i,t,e,n,s){return cv(i,t)+lv(i,e)+hv(i,n)+uv(i,s)}var ac=class extends Kn{constructor(t=new Ct,e=new Ct,n=new Ct,s=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ct){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(va(t,s.x,r.x,a.x,o.x),va(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jh=class extends Kn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(va(t,s.x,r.x,a.x,o.x),va(t,s.y,r.y,a.y,o.y),va(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oc=class extends Kn{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qh=class extends Kn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cc=class extends Kn{constructor(t=new Ct,e=new Ct,n=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ct){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(_a(t,s.x,r.x,a.x),_a(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tu=class extends Kn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(_a(t,s.x,r.x,a.x),_a(t,s.y,r.y,a.y),_a(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lc=class extends Kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Qd(o,c.x,l.x,h.x,u.x),Qd(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ct().fromArray(s))}return this}},t0=Object.freeze({__proto__:null,ArcCurve:Kh,CatmullRomCurve3:Ta,CubicBezierCurve:ac,CubicBezierCurve3:jh,EllipseCurve:Ea,LineCurve:oc,LineCurve3:Qh,QuadraticBezierCurve:cc,QuadraticBezierCurve3:tu,SplineCurve:lc}),eu=class extends Kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new t0[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new t0[s.type]().fromJSON(s))}return this}},nu=class extends eu{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new oc(this.currentPoint.clone(),new Ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new cc(this.currentPoint.clone(),new Ct(t,e),new Ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ac(this.currentPoint.clone(),new Ct(t,e),new Ct(n,s),new Ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new lc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new Ea(t,e,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},iu=class i extends Le{constructor(t=[new Ct(0,-.5),new Ct(.5,0),new Ct(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Qe(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,u=new L,f=new Ct,d=new L,m=new L,x=new L,g=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(m)}for(let v=0;v<=e;v++){let M=n+v*h*s,_=Math.sin(M),I=Math.cos(M);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*_,u.y=t[T].y,u.z=t[T].x*I,a.push(u.x,u.y,u.z),f.x=v/e,f.y=T/(t.length-1),o.push(f.x,f.y);let A=c[3*T+0]*_,P=c[3*T+1],S=c[3*T+0]*I;l.push(A,P,S)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){let _=M+v*t.length,I=_,T=_+t.length,A=_+t.length+1,P=_+1;r.push(I,T,P),r.push(A,P,T)}this.setIndex(r),this.setAttribute("position",new Jt(a,3)),this.setAttribute("uv",new Jt(o,2)),this.setAttribute("normal",new Jt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},yn=class i extends iu{constructor(t=1,e=1,n=4,s=8){let r=new nu;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},Aa=class i extends Le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new L,h=new Ct;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(o,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_n=class i extends Le{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(d,2));function v(){let _=new L,I=new L,T=0,A=(e-t)/n;for(let P=0;P<=r;P++){let S=[],b=P/r,C=b*(e-t)+t;for(let B=0;B<=s;B++){let H=B/s,Z=H*c+o,st=Math.sin(Z),J=Math.cos(Z);I.x=C*st,I.y=-b*n+g,I.z=C*J,u.push(I.x,I.y,I.z),_.set(st,A,J).normalize(),f.push(_.x,_.y,_.z),d.push(H,1-b),S.push(m++)}x.push(S)}for(let P=0;P<s;P++)for(let S=0;S<r;S++){let b=x[S][P],C=x[S+1][P],B=x[S+1][P+1],H=x[S][P+1];(t>0||S!==0)&&(h.push(b,C,H),T+=3),(e>0||S!==r-1)&&(h.push(C,B,H),T+=3)}l.addGroup(p,T,0),p+=T}function M(_){let I=m,T=new Ct,A=new L,P=0,S=_===!0?t:e,b=_===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),m++;let C=m;for(let B=0;B<=s;B++){let Z=B/s*c+o,st=Math.cos(Z),J=Math.sin(Z);A.x=S*J,A.y=g*b,A.z=S*st,u.push(A.x,A.y,A.z),f.push(0,b,0),T.x=st*.5+.5,T.y=J*.5*b+.5,d.push(T.x,T.y),m++}for(let B=0;B<s;B++){let H=I+B,Z=C+B;_===!0?h.push(Z,Z+1,H):h.push(Z+1,Z,H),P+=3}l.addGroup(p,P,_===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ri=class i extends _n{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},su=class i extends Le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let M=new L,_=new L,I=new L;for(let T=0;T<e.length;T+=3)d(e[T+0],M),d(e[T+1],_),d(e[T+2],I),c(M,_,I,v)}function c(v,M,_,I){let T=I+1,A=[];for(let P=0;P<=T;P++){A[P]=[];let S=v.clone().lerp(_,P/T),b=M.clone().lerp(_,P/T),C=T-P;for(let B=0;B<=C;B++)B===0&&P===T?A[P][B]=S:A[P][B]=S.clone().lerp(b,B/C)}for(let P=0;P<T;P++)for(let S=0;S<2*(T-P)-1;S++){let b=Math.floor(S/2);S%2===0?(f(A[P][b+1]),f(A[P+1][b]),f(A[P][b])):(f(A[P][b+1]),f(A[P+1][b+1]),f(A[P+1][b]))}}function l(v){let M=new L;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(v),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let v=new L;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let _=g(v)/2/Math.PI+.5,I=p(v)/Math.PI+.5;a.push(_,1-I)}m(),u()}function u(){for(let v=0;v<a.length;v+=6){let M=a[v+0],_=a[v+2],I=a[v+4],T=Math.max(M,_,I),A=Math.min(M,_,I);T>.9&&A<.1&&(M<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),I<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,M){let _=v*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function m(){let v=new L,M=new L,_=new L,I=new L,T=new Ct,A=new Ct,P=new Ct;for(let S=0,b=0;S<r.length;S+=9,b+=6){v.set(r[S+0],r[S+1],r[S+2]),M.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),T.set(a[b+0],a[b+1]),A.set(a[b+2],a[b+3]),P.set(a[b+4],a[b+5]),I.copy(v).add(M).add(_).divideScalar(3);let C=g(I);x(T,b+0,v,C),x(A,b+2,M,C),x(P,b+4,_,C)}}function x(v,M,_,I){I<0&&v.x===1&&(a[M]=v.x-1),_.x===0&&_.z===0&&(a[M]=I/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var hc=class i extends su{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var uc=class i extends Le{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=t,f=(e-t)/s,d=new L,m=new Ct;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let v=p+g,M=v,_=v+n+1,I=v+n+2,T=v+1;o.push(M,_,T),o.push(_,I,T)}}this.setIndex(o),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var fn=class i extends Le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new L,f=new L,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let v=[],M=p/n,_=0;p===0&&a===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let I=0;I<=e;I++){let T=I/e;u.x=-t*Math.cos(s+T*r)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(s+T*r)*Math.sin(a+M*o),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(T+_,1-M),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let M=h[p][v+1],_=h[p][v],I=h[p+1][v],T=h[p+1][v+1];(p!==0||a>0)&&d.push(M,_,T),(p!==n-1||c<Math.PI)&&d.push(_,I,T)}this.setIndex(d),this.setAttribute("position",new Jt(m,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var vn=class i extends Le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new L,u=new L,f=new L;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let x=m/s*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let x=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,v=(s+1)*d+m;a.push(x,g,v),a.push(g,p,v)}this.setIndex(a),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Gn=class extends Vs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=m0,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Fo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function fv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Nr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ru=class extends Nr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ed,endingEnd:ed}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case nd:r=t,o=2*e-n;break;case id:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case nd:a=t,c=2*n-e;break;case id:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,M=(-1-d)*g+(1.5+d)*x+.5*m,_=d*g-d*x;for(let I=0;I!==o;++I)r[I]=p*a[h+I]+v*a[l+I]+M*a[c+I]+_*a[u+I];return r}},au=class extends Nr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},ou=class extends Nr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},mi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fo(e,this.TimeBufferType),this.values=Fo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fo(t.times,Array),values:Fo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ou(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new au(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ru(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Wo:e=this.InterpolantFactoryMethodDiscrete;break;case Lh:e=this.InterpolantFactoryMethodLinear;break;case ml:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wo;case this.InterpolantFactoryMethodLinear:return Lh;case this.InterpolantFactoryMethodSmooth:return ml}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&fv(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ml,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=Lh;var Gs=class extends mi{constructor(t,e,n){super(t,e,n)}};Gs.prototype.ValueTypeName="bool";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Wo;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var cu=class extends mi{};cu.prototype.ValueTypeName="color";var lu=class extends mi{};lu.prototype.ValueTypeName="number";var hu=class extends Nr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Zn.slerpFlat(r,0,a,l-o,a,l,c);return r}},fc=class extends mi{InterpolantFactoryMethodLinear(t){return new hu(this.times,this.values,this.getValueSize(),t)}};fc.prototype.ValueTypeName="quaternion";fc.prototype.InterpolantFactoryMethodSmooth=void 0;var Ws=class extends mi{constructor(t,e,n){super(t,e,n)}};Ws.prototype.ValueTypeName="string";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=Wo;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var uu=class extends mi{};uu.prototype.ValueTypeName="vector";var fu=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},dv=new fu,du=class{constructor(t){this.manager=t!==void 0?t:dv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};du.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ra=class extends Ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ca=class extends Ra{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ql=new he,e0=new L,n0=new L,dc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ma,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;e0.setFromMatrixPosition(t.matrixWorld),e.position.copy(e0),n0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(n0),e.updateMatrixWorld(),ql.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ql),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ql)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},pu=class extends dc{constructor(){super(new Je(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=$o*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},pc=class extends Ra{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new pu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var mu=class extends dc{constructor(){super(new ec(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},kr=class extends Ra{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new mu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ru="\\[\\]\\.:\\/",pv=new RegExp("["+Ru+"]","g"),Cu="[^"+Ru+"]",mv="[^"+Ru.replace("\\.","")+"]",gv=/((?:WC+[\/:])*)/.source.replace("WC",Cu),xv=/(WCOD+)?/.source.replace("WCOD",mv),yv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cu),_v=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cu),vv=new RegExp("^"+gv+xv+yv+_v+"$"),bv=["material","materials","bones","map"],gu=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pv,"")}static parseTrackName(t){let e=vv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);bv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=gu;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var V2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function T0(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Le,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=E0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);let m=E0(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function E0(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new tn(a,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){let x=h.getComponent(f,m);o.setComponent(f+u,m,x)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var La=new L;function jn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;La.copy(t),La[n]=0,La.normalize();let l=.5*a/(a+o),h=1-La.angleTo(i)/c;return Math.sign(La[e])===1?h*l:o/(a+o)+l+l*(1-h)}var yc=class extends pi{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new L,c=new L,l=new L(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,m=new L,x=.5/s;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(o.fromArray(h,g),c.copy(o),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[g+0]=l.x*Math.sign(o.x)+c.x*r,h[g+1]=l.y*Math.sign(o.y)+c.y*r,h[g+2]=l.z*Math.sign(o.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/d)){case 0:m.set(1,0,0),f[p+0]=jn(m,c,"z","y",r,n),f[p+1]=1-jn(m,c,"y","z",r,e);break;case 1:m.set(-1,0,0),f[p+0]=1-jn(m,c,"z","y",r,n),f[p+1]=1-jn(m,c,"y","z",r,e);break;case 2:m.set(0,1,0),f[p+0]=1-jn(m,c,"x","z",r,t),f[p+1]=jn(m,c,"z","x",r,n);break;case 3:m.set(0,-1,0),f[p+0]=1-jn(m,c,"x","z",r,t),f[p+1]=1-jn(m,c,"z","x",r,n);break;case 4:m.set(0,0,1),f[p+0]=1-jn(m,c,"x","y",r,t),f[p+1]=1-jn(m,c,"y","x",r,e);break;case 5:m.set(0,0,-1),f[p+0]=jn(m,c,"x","y",r,t),f[p+1]=1-jn(m,c,"y","x",r,e);break}}};var _c=new kt,A0=new he,Mv=new Zn,Sv=new Jn,wv=new L,Iu=new L,Fe=class{constructor(){this.list=[],this.stack=[new he]}at(t,e,n,s,r){let a=new he().makeRotationY(s||0).setPosition(t,e,n);return this.stack.push(this.stack[this.stack.length-1].clone().multiply(a)),r(this),this.stack.pop(),this}add(t,e,n=0,s=0,r=0,a=0,o=0,c=0,l=1){let h=t.index?t.toNonIndexed():t.clone();for(let d of Object.keys(h.attributes))d!=="position"&&d!=="normal"&&h.deleteAttribute(d);Array.isArray(l)?Iu.set(...l):Iu.setScalar(l),A0.compose(wv.set(n,s,r),Mv.setFromEuler(Sv.set(a,o,c)),Iu).premultiply(this.stack[this.stack.length-1]),h.applyMatrix4(A0),_c.set(e);let u=h.attributes.position.count,f=new Float32Array(u*3);for(let d=0;d<u;d++)f[d*3]=_c.r,f[d*3+1]=_c.g,f[d*3+2]=_c.b;return h.setAttribute("color",new tn(f,3)),this.list.push(h),this}box(t,e,n,s,r,a,o,c=0,l=0,h=0){return this.add(new pi(t,e,n),s,r,a,o,l,c,h)}rbox(t,e,n,s,r,a,o,c,l=0,h=0,u=0){return this.add(new yc(t,e,n,2,Math.min(s,t/2.01,e/2.01,n/2.01)),r,a,o,c,h,l,u)}cyl(t,e,n,s,r,a,o,c=14,l=0,h=0,u=0){return this.add(new _n(t,e,n,c),s,r,a,o,l,h,u)}ball(t,e,n,s,r,a=1,o=1){return this.add(new hc(t,o),e,n,s,r,0,0,0,a)}sph(t,e,n,s,r,a=1,o=18,c=12){return this.add(new fn(t,o,c),e,n,s,r,0,0,0,a)}geo(){let t=T0(this.list);return this.list.forEach(e=>e.dispose()),this.list=[],t}mesh(t,e=!0,n=!0){let s=new ae(this.geo(),t);return s.castShadow=e,s.receiveShadow=n,s}},Wn=new Gn({vertexColors:!0,roughness:.88}),R0=new Gn({vertexColors:!0,roughness:.5});function Ci(i,t,e,n){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new rc(s);return r.colorSpace=Cn,r.anisotropy=4,n&&(r.wrapS=r.wrapT=zs,r.repeat.set(...n)),r}var vc=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};var gs=Math.PI,we=-3.4,nn={z0:9.3,z1:16.1,near:10.95,far:14.45},bn={x0:12.4,x1:17.2},C0=72,Du={uBg:{value:new kt},uTint:{value:new kt("#ffffff")}};function I0(i){let t=new en({toneMapped:!1,...i});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,Du),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vAt;`).replace("#include <project_vertex>",`#include <project_vertex>
vAt = (modelMatrix * vec4(transformed, 1.)).xz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uBg, uTint; varying vec2 vAt;`).replace("#include <opaque_fragment>",`outgoingLight = mix(outgoingLight * uTint, uBg, smoothstep(.55, .97, length((vAt - vec2(-1., 4.)) / vec2(34., 28.))));
#include <opaque_fragment>`)},t}function bc(i,t){let e=i.geo(),n=e.attributes.normal,s=e.attributes.color;for(let r=0;r<n.count;r++){let a=.7+.32*Math.max(0,n.getX(r)*.3+n.getY(r)*.82+n.getZ(r)*.48);s.setXYZ(r,s.getX(r)*a,s.getY(r)*a,s.getZ(r)*a)}return e.deleteAttribute("normal"),new ae(e,t)}var Mc="#8fa3aa",Sc="#5a5659",Pu="#fff3d2",Lu="#c9786a",Ev="#a19b96";function wc(i,t){let e=new Fe,n=[-1,1],s=(a,o,c=.32,l=.2)=>{e.cyl(c,c,l,Sc,a,c,o,16,0,0,gs/2),e.cyl(c*.5,c*.5,l+.015,"#d8d3c9",a,c,o,12,0,0,gs/2)},r=(a,o)=>e.add(new _n(1,1,.01,28),Ev,0,.03,0,0,0,0,[a,1,o]);if(i==="scooter"||i==="rider"){r(.34,.86);for(let a of[-.52,.55])s(0,a,.21,.1);if(e.rbox(.3,.3,.8,.11,t,0,.47,-.32),e.rbox(.26,.07,.5,.03,t,0,.3,.16),e.rbox(.36,.56,.1,.05,t,0,.6,.47,0,-.24),e.rbox(.25,.1,.66,.05,Sc,0,.66,-.3),e.box(.52,.045,.045,Sc,0,.95,.4),e.ball(.07,Pu,0,.8,.5,[1,1,.6]),e.rbox(.18,.06,.04,.02,Lu,0,.55,-.73),i==="rider"){e.add(new yn(.17,.3,4,12),"#a9b7a2",0,1,-.22,.12),e.ball(.17,"#f0cbaa",0,1.42,-.14,1,2),e.sph(.2,"#e2b8a8",0,1.46,-.16,[1,.95,1.05],18,12),e.rbox(.3,.1,.05,.03,Mc,0,1.44,.03);for(let a of n)e.add(new yn(.055,.42,4,8),"#a9b7a2",a*.2,1.02,.1,1.25),e.add(new yn(.075,.34,4,8),"#6f7480",a*.12,.7,.02,1.45),e.add(new yn(.065,.24,4,8),"#6f7480",a*.12,.5,.24)}}else if(i==="truck"){r(.95,2.35);for(let a of n)for(let o of[-1.3,1.25])s(a*.72,o);e.box(1.2,.16,3.9,Sc,0,.42,-.1),e.rbox(1.56,1.24,1.25,.17,t,0,1,1.35),e.rbox(1.34,.46,.06,.03,Mc,0,1.3,1.965);for(let a of n)e.rbox(.05,.4,.72,.02,Mc,a*.77,1.3,1.38),e.rbox(.26,.14,.05,.02,Pu,a*.54,.76,1.98),e.box(.06,.34,2.7,t,a*.77,.83,-.72),e.rbox(.2,.12,.05,.02,Lu,a*.62,.5,-2.07);e.box(1.56,.08,2.74,"#cfc8ba",0,.63,-.72);for(let a of[.62,-2.05])e.box(1.58,.34,.06,t,0,.83,a);for(let[a,o,c,l,h,u]of[[-.34,-.1,.72,.5,.8,"#d8bd96"],[.4,-.2,.6,.38,.9,"#e3cda8"],[-.3,-1.2,.8,.62,1,"#cbb08a"],[.42,-1.35,.56,.44,.7,"#b9c7b0"]])e.rbox(c,l,h,.03,u,a,.67+l/2,o)}else{let a=i==="hatch"?3.3:3.95,o=i==="hatch"?-.36:-.22,c=i==="hatch"?2.15:2.05;r(.98,a/2+.16);for(let l of n)for(let h of[-1,1])s(l*.72,h*a*.31);e.rbox(1.62,.5,a,.18,t,0,.58,0),e.rbox(1.42,.52,c,.2,Mc,0,1,o),e.rbox(1.34,.12,c-.42,.055,t,0,1.25,o),e.box(1.435,.4,.08,t,0,1.02,o-.05),e.rbox(1.5,.12,a+.05,.05,"#d5cec2",0,.37,0);for(let l of n)e.rbox(.32,.14,.08,.03,Pu,l*.55,.65,a/2-.01),e.rbox(.3,.13,.08,.03,Lu,l*.57,.67,-a/2+.01),e.ball(.07,t,l*.83,.92,o+c/2-.25,[1,.8,.7],1);i==="taxi"&&e.rbox(.4,.13,.17,.04,"#fffaf0",0,1.36,o)}return e}var L0=["#9db58f","#8aa57e","#aabf9a","#93ad8a"];function Ec(i,t,e,n,s=1,r=we){i.cyl(.07*s,.1*s,1.7*s,"#a08a74",e,r+.85*s,n,8);for(let a=0;a<9;a++){let o=a*2.4,c=a?.55*s:0;i.ball((.62+t()*.22)*s,L0[t()*4|0],e+Math.sin(o)*c,r+(2.25+a%3*.32)*s,n+Math.cos(o)*c,[1,.82,1],1)}}function P0(i,t,e,n,s,r,a){let o=Math.max(3,Math.round(s/.42));for(let c=0;c<o;c++){let l=e+((c+.5)/o-.5)*s,h=.3+t()*.14;i.ball(h,L0[t()*4|0],l,r+h*.6,n+(t()-.5)*.2,[1,.85,.9],1);for(let u=0;u<5;u++){let f=t()*7;i.ball(.055+t()*.03,a[t()*a.length|0],l+Math.sin(f)*h*.75,r+h*(.75+t()*.5),n+Math.cos(f)*h*.7,1,0)}}}function D0(i,t){let e=i.out=new un,n=new Fe,s=(k,ut,Pt,K,D,rt)=>n.box(ut-k,.04,K-Pt,rt,(k+ut)/2,we+D-.02,(Pt+K)/2),r="#e6dccb",a="#f4eee2",o="#b7b1ab",c="#fbf8f0",l="#ecd08c",h=40,{x0:u,x1:f,z0:d,z1:m}=zt;s(-h,h,-h,h,0,r),s(-h,h,nn.z0,nn.z1,.012,o),s(bn.x0,bn.x1,-h,nn.z0,.012,o);for(let[k,ut,Pt]of[[-h,bn.x0,nn.z0],[bn.x1,h,nn.z0],[-h,h,nn.z1]])n.box(ut-k,.14,.2,a,(k+ut)/2,we+.05,Pt+(Pt===nn.z1?.1:-.1));for(let k of[bn.x0-.1,bn.x1+.1])n.box(.2,.14,h+nn.z0,a,k,we+.05,(nn.z0-h)/2);let x=(nn.z0+nn.z1)/2;for(let k of[-.12,.12])s(-h,h,x+k-.05,x+k+.05,.03,l);for(let k of[nn.z0+.35,nn.z1-.35])for(let ut=-h;ut<h;ut+=.01+40)s(ut,ut+40,k-.05,k+.05,.03,c);let g=(bn.x0+bn.x1)/2;for(let k=-38;k<5;k+=3)s(g-.06,g+.06,k,k+1.6,.03,c);for(let k=bn.x0+.35;k<bn.x1-.3;k+=.82)s(k,k+.44,6.3,8.6,.03,c);for(let k=nn.z0+.55;k<nn.z1-.5;k+=.82)s(-14.6,-12.2,k,k+.44,.03,c);for(let k=-h;k<bn.x0;k+=1.4)s(k,k+.03,m+.4,nn.z0-.2,.004,"#d9cdb9");for(let k of[7.3,8.3])s(-h,bn.x0-.2,k,k+.03,.004,"#d9cdb9");let p=-.36,v=p-we,M=.2,_=m+M;n.box(f-u+M*2,v,m-d+M*2,"#efe5d3",(u+f)/2,we+v/2,(d+m)/2);let T=[["#a9bfa2","#f7f1e4"],["#d9a897","#f9f1e6"],["#b7bfcf","#f6f2ea"],["#dcc08f","#fbf4e4"],["#a9bfa2","#f7f1e4"]],A=(f-u+M*2)/5,P=k=>{let[ut,Pt]=T[k];n.box(A-.5,2.1,.06,"#8f8577",0,we+1.13,0);for(let K of[-1,1])n.box((A-.7)/2,1.9,.08,K>0?"#c6d6d4":"#d3dfdb",K*(A-.56)/4,we+1.15,.01);n.box(A-.4,.4,.12,ut,0,we+2.7,.04);for(let K=0;K<9;K++)n.box((A-.4)/9,.05,1.05,K%2?Pt:ut,-(A-.4)/2+(K+.5)*(A-.4)/9,we+2.3,.5,0,.32)};for(let k=0;k<5;k++)n.at(u-M+(k+.5)*A,0,_,0,()=>P(k));for(let k=0;k<3;k++)n.at(f+M,0,d+2+k*4.1,gs/2,()=>{n.box(2.6,1.6,.06,"#8f8577",0,we+1.7,0),n.box(2.4,1.4,.08,"#c6d6d4",0,we+1.7,.01),n.box(.06,1.4,.1,"#f7f1e4",0,we+1.7,.02)}),n.at(u-M,0,d+2+k*4.1,-gs/2,()=>n.box(2,1.4,.08,"#c6d6d4",0,we+1.7,0));for(let k=0;k<4;k++)P0(n,t,-8.9+k*4.3,_+.5,.9,we,["#f3cdd2","#f9ead0"]);for(let k of[-22,-16.6,-10.6,-6.4,-1.7])Ec(n,t,k,8.4,.7+t()*.08);for(let k of[3.4,-3.4,-9,-15])Ec(n,t,11.4,k,.7+t()*.08);for(let k of[-19,-10.2,4.3,11.8])Ec(n,t,k,17.3,.86+t()*.12);for(let[k,ut]of[[-15,1],[-16.5,-6],[-9,-11],[-1,-12.5],[6,-10.6],[-21,4]])Ec(n,t,k,ut,.85+t()*.25);for(let[k,ut,Pt]of[[2.2,8.9,1],[-14.9,8.9,1],[8.3,16.5,-1],[-7.6,16.5,-1]])n.cyl(.045,.06,4.1,"#c5beb2",k,we+2.05,ut,10),n.box(.06,.06,1.1,"#c5beb2",k,we+4.08,ut+Pt*.5),n.rbox(.2,.08,.5,.03,"#fff6dd",k,we+4.04,ut+Pt*1.05);let S=(k,ut,Pt,K,D)=>n.at(Pt,we,K,D,()=>{let rt=wc(k,ut);for(let ht of rt.list){let At=ht.clone();At.applyMatrix4(n.stack[n.stack.length-1]),n.list.push(At)}});S("sedan","#cfd3cf",bn.x1-1,1.4,gs),S("hatch","#c99a8c",bn.x1-1,-4.2,gs),S("sedan","#e9dfcc",bn.x1-1,-9.4,gs),["#e6d2b0","#b9c7b0","#d9a897","#f1ece0","#a9b4c4"].forEach((k,ut)=>S("scooter",k,4.6+ut*.86,8.35,.12)),["#f1ece0","#c9b6cf"].forEach((k,ut)=>S("scooter",k,-4.3+ut*.86,8.45,-.1)),n.box(h*2,1.1,.18,"#e9dcc6",0,we+.55,18.3),n.box(h*2,.07,.26,"#f6eedf",0,we+1.12,18.3);for(let[k,ut]of[[-13.5,3],[-9.6,2.2],[-3.2,3.4],[3.6,2.6],[9.8,4],[15,2.4],[-20,4]])P0(n,t,k,18.35,ut,we+1.05,["#e5a3b4","#efbfca","#f6dfe3","#d98ea6"]);n.box(3.2,3,3,"#ded3bf",11.9,we+1.5,20.6);for(let k=0;k<9;k++)n.box(.39,.07,3.6,k%2?"#9dbdb0":"#8fb0a3",10.3+k*.4,we+3.12-Math.abs(k-4)*.06,20.5);let b=bc(n,I0({vertexColors:!0}));e.add(b);let C=(k,ut,Pt,K)=>Ci(256,256,D=>{D.fillStyle=k,D.fillRect(0,0,256,256),D.strokeStyle=ut,D.lineWidth=1;for(let rt=0;rt<256;rt+=8)D.beginPath(),D.moveTo(0,rt),D.lineTo(256,rt),D.stroke();for(let rt=0;rt<256;rt+=16)D.beginPath(),D.moveTo(rt,0),D.lineTo(rt,256),D.stroke();for(let[rt,ht]of[[34,40],[150,40],[34,168],[150,168]]){D.fillStyle=Pt,D.fillRect(rt,ht,70,58),D.fillStyle="rgba(255,255,255,.35)",D.fillRect(rt+5,ht+5,26,48),D.strokeStyle="#f5f2ec",D.lineWidth=3,D.strokeRect(rt,ht,70,58),D.lineWidth=1.6;for(let At=1;At<7;At++)D.beginPath(),D.moveTo(rt+At*10,ht),D.lineTo(rt+At*10,ht+58),D.stroke();D.beginPath(),D.moveTo(rt,ht+29),D.lineTo(rt+70,ht+29),D.stroke(),K&&(D.fillStyle=K,D.fillRect(rt-5,ht-9,80,9))}}),B=(k,ut,Pt,K,D,rt,ht,At)=>{k=k.clone(),k.wrapS=k.wrapT=zs,k.repeat.set(ht,At);let Bt=new ae(new pi(K,D,rt),I0({map:k}));Bt.position.set(ut,we+D/2,Pt),e.add(Bt)},H=C("#ecd0d2","#e3c1c5","#a9bac1","#9dc0ae"),Z=C("#c9bfd5","#bdb2cc","#aab6c1","#94bcab"),st=C("#e8dac0","#ddcbad","#a8b2b6","#8db3a0");B(H,-5.6,21,7,12.6,4.4,2,4),B(Z,1.2,20.7,6,13.6,4,2,4),B(H,7.2,21.4,5.4,11.4,4,2,4),B(st,18,22.3,8.6,10,6,3,3),B(st,-14.8,22,9,9.4,6,3,3),B(Z,-23.5,21.4,7,12,5,2,4),B(H,21.6,-1.6,6,12,10,3,4),B(st,21.9,-13,6.4,9.4,9,3,3),B(Z,27,21.6,7,12,5,2,4);let J=b.material,ot=[["taxi","#e8c36c","near",0,5.4],["sedan","#dcd2bf","near",27,5.4],["hatch","#a9b9c6","near",45,5.4],["truck","#93adc4","far",6,6],["sedan","#f5f2ea","far",25,6],["hatch","#cf9f90","far",51,6]].map(([k,ut,Pt,K,D])=>({m:bc(wc(k,ut),J),s:Pt==="near"?-1:1,z:nn[Pt],at:K,v:D}));ot.push({m:bc(wc("rider","#b9c7b0"),J),s:-1,z:9.95,at:14,v:4.6},{m:bc(wc("rider","#e6d2b0"),J),s:1,z:15.5,at:40,v:5});for(let k of ot)k.m.rotation.y=k.s*gs/2,e.add(k.m);let j=new kt("#ffffff"),dt=new kt("#f6e0cb"),pt=new kt("#7f8498");i.street=(k,ut,Pt,K)=>{Du.uBg.value.copy(ut),Du.uTint.value.copy(j).lerp(dt,Pt).lerp(pt,K*.8);for(let D of ot)D.at=(D.at+D.v*k)%C0,D.m.position.set(D.s*(D.at-C0/2)-1,we,D.z)},i.street(0,j,0,0),e.traverse(k=>{k.isMesh&&(k.matrixAutoUpdate=ot.some(ut=>ut.m===k),k.updateMatrix())})}var ne={oak:"#dcc6a2",oakD:"#c4a87e",cream:"#f1e9da",white:"#faf7f0",wall:"#f3ecdf",black:"#2b2927",steel:"#b9b3a7",ink:"#4b423b",green:"#7f9a72",greenD:"#5f7f5c",pink:"#e79aae",gold:"#c9a24e"},sn=(i,t)=>t[i()*t.length|0],Da=(i,t)=>new en({map:Ci(160,96,(e,n,s)=>{e.fillStyle=i,e.fillRect(0,0,n,s),t(e,n,s)}),toneMapped:!1}),Tc=(i,t)=>{i.fillStyle=t,i.fillRect(0,0,160,11)},Na={sheet:Da("#fbfbf7",i=>{Tc(i,"#6f9a7c"),i.strokeStyle="#cdd6cc";for(let t=22;t<96;t+=9)i.beginPath(),i.moveTo(0,t),i.lineTo(160,t),i.stroke();for(let t=24;t<160;t+=27)i.beginPath(),i.moveTo(t,13),i.lineTo(t,96),i.stroke();i.fillStyle="#7d8780";for(let t=0;t<34;t++)i.fillRect(28+t%5*27,25+(t/5|0)*9,8+t*7%13,3);i.fillStyle="#e9d9a8",i.fillRect(105,40,26,9)}),doc:Da("#d9d6cd",i=>{Tc(i,"#6d86a8"),i.fillStyle="#fff",i.fillRect(36,16,88,80),i.fillStyle="#8b8b88";for(let t=0;t<9;t++)i.fillRect(46,26+t*8,t%4===3?36:68,3)}),erp:Da("#eef0ef",i=>{Tc(i,"#8a7f74"),i.fillStyle="#d5dcd8",i.fillRect(0,11,34,85);for(let t=0;t<7;t++)i.fillStyle=t%2?"#fff":"#e4e9e5",i.fillRect(40,18+t*11,114,10),i.fillStyle="#7f8b85",i.fillRect(44,22+t*11,20+t*13%24,3),i.fillRect(112,22+t*11,30,3)}),shop:Da("#fff4ee",i=>{Tc(i,"#e8825f");let t=["#f2b8a4","#b9cfe0","#f3d58f","#c8dab8","#e4b7cf","#c9bfe2","#f0c1a0","#a9d3c9"];for(let e=0;e<8;e++){let n=8+e%4*37,s=17+(e/4|0)*40;i.fillStyle="#fff",i.fillRect(n,s,33,36),i.fillStyle=t[e],i.fillRect(n+3,s+3,27,21),i.fillStyle="#d95f43",i.fillRect(n+3,s+28,16,4)}}),video:Da("#1d1b22",i=>{let t=i.createLinearGradient(0,0,160,96);t.addColorStop(0,"#7fb6d9"),t.addColorStop(1,"#f2c0a8"),i.fillStyle=t,i.fillRect(6,5,148,76),i.fillStyle="#f6efe2",i.beginPath(),i.ellipse(80,62,30,24,0,0,7),i.fill(),i.beginPath(),i.arc(80,38,19,0,7),i.fill(),i.beginPath(),i.moveTo(63,30),i.lineTo(64,10),i.lineTo(77,22),i.moveTo(97,30),i.lineTo(96,10),i.lineTo(83,22),i.fill(),i.fillStyle="#40352f",i.beginPath(),i.arc(73,37,2.6,0,7),i.arc(87,37,2.6,0,7),i.fill(),i.fillStyle="#777",i.fillRect(6,86,148,4),i.fillStyle="#e25b4a",i.fillRect(6,86,62,4)}),off:new Gn({color:"#1c1b1d",roughness:.35})},N0=["sheet","doc","erp"];function Ua(i,t,e,n,s=1){i.cyl(.055*s,.045*s,.11*s,ne.gold,t,e+.055*s,n,16);for(let r=0;r<8;r++){let a=r*2.4,o=(.16+r%3*.05)*s;i.add(new Ri(.018*s,o,4),r%2?ne.greenD:"#8fa562",t+Math.sin(a)*.022*s,e+.1*s+o/2,n+Math.cos(a)*.022*s,Math.cos(a)*.22,a,-Math.sin(a)*.22,[1,1,.45])}}function k0(i,t,e,n,s,r,a,o="#efe8da"){i.cyl(.15*r,.11*r,.2*r,o,e,n+.1*r,s,18);for(let c=0;c<14;c++){let l=t()*7,h=t();i.add(new Ri(.035*r,.24*r,4),sn(t,[ne.greenD,ne.green,"#6b8f6e"]),e+Math.sin(l)*.2*r,n+(.24+h*.14)*r,s+Math.cos(l)*.2*r,Math.cos(l)*1.1,0,-Math.sin(l)*1.1)}for(let c=0;c<40;c++){let l=c/40,h=c*2.4,u=Math.sqrt(1-(l*.95)**2)*.23*r;i.ball((.038+t()*.026)*r,sn(t,a),e+Math.sin(h)*u,n+(.23+l*.24)*r,s+Math.cos(h)*u,[1,.8,1],1)}}var Ac=[["#c0304a","#b79ad6","#f4ecdf","#8d6cc0","#d9435a"],["#5b45a8","#7a5cc4","#f0a9bd","#c63a56","#fbeef0","#e2718f"],["#6a4bb5","#f3b9c6","#c34d9b","#e07ab8","#cfd98f","#8f6ccf"]],Uu=["#8fa58c","#d9b48f","#e8dcc4","#a9a3b8","#c98b7b","#f7f2e6","#7d8ea3"],Tv=[zt.x0+.55,Be.z],Av=["#f2a7b8","#fdfaf2","#f3c53c","#8cc0a5","#f0935d","#6b5b95"];function Rv(i,t,e,n){let s=vc(n*77+13),r=.74;if(i.at(e.x,0,e.z,e.yaw,()=>{i.rbox(1.495,.035,.745,.012,ne.oak,0,r-.018,0),i.box(1.46,.5,.02,ne.white,0,.47,.34);for(let u of[-.72,.72])i.box(.035,.7,.62,"#e6dfd0",u,.36,0);i.rbox(.38,.56,.52,.02,ne.white,.5,.32,.03);for(let u=0;u<3;u++)i.box(.36,.006,.01,"#cfc6b4",.5,.24+u*.17,-.232),i.box(.1,.014,.012,"#8d8578",.5,.2+u*.17,-.233);if(e.id==="-")return;let o=e.boss?0:(s()-.5)*.16,c=s()<.4?.09:0;if(e.mon={x:o,y:r+.29+c,z:.2},c){i.rbox(.62,.02,.24,.006,"#c08a55",o,r+.08,.2);for(let u of[-.29,.29])i.box(.02,.075,.22,"#c08a55",o+u,r+.038,.2)}i.cyl(.1,.11,.014,ne.black,o,r+.01+c,.23,20),i.box(.045,.16,.03,ne.black,o,r+.09+c,.25),i.rbox(.56,.345,.032,.01,ne.black,o,e.mon.y,.222),i.rbox(.4,.018,.13,.006,"#353231",o,r+.01,-.13);for(let u=0;u<3;u++)i.box(.37,.004,.026,"#55504d",o,r+.02,-.165+u*.034);let l=sn(s,["#f0b9ac","#bfcfb8","#d8c7e2","#e9d7b4"]);if(i.rbox(.2,.006,.18,.003,l,o+.34,r+.004,-.13,.15),i.rbox(.055,.03,.09,.014,sn(s,["#f3b4c3","#3a3735","#fbf7ef"]),o+.34,r+.02,-.13),i.at(-.58,r,.12,.25,()=>{i.rbox(.19,.05,.2,.015,"#ece3cf",0,.025,0),i.rbox(.055,.04,.21,.018,"#e2d7bf",-.062,.07,0);for(let u=0;u<12;u++)i.box(.016,.006,.016,"#a99f8c",.018+u%3*.026,.053,-.05+(u/3|0)*.026)}),e.vacant)return;if(s()<.55&&Ua(i,.6,r,.24,.9+s()*.4),s()<.6){let u=sn(s,["#fbf7ee","#e8b8a8","#a9bfa2","#c9d6e2"]);i.cyl(.038,.034,.085,u,.62,r+.043,-.08,16),i.add(new vn(.024,.007,6,12),u,.662,r+.045,-.08),i.cyl(.032,.032,.004,"#8b5e3c",.62,r+.08,-.08,14)}if(s()<.6)for(let u=0;u<4;u++)i.box(.03,.27,.2,sn(s,["#f2dfa0","#f0a6b8","#fdfbf4","#a7c7a0","#d9d2c4"]),.42+u*.034+(s()<.5?.02:0),r+.135,.24,0,0,(s()-.5)*.1);if(s()<.65)for(let u=0;u<3;u++)i.box(.19,.003,.26,"#fdfcf7",-.42+s()*.03,r+.003+u*.004,-.15,(s()-.5)*.7);if(s()<.35&&(i.rbox(.05,.06,.13,.014,"#e0457b",.5,r+.03,-.24),i.cyl(.036,.036,.022,"#f7f0df",.5,r+.065,-.25,16,0,0,Math.PI/2)),s()<.4){i.cyl(.036,.034,.1,sn(s,["#8fb0a4","#d7a08f","#38342f"]),-.36,r+.05,.22,14);for(let u=0;u<4;u++)i.cyl(.005,.005,.15,sn(s,["#d9534f","#3b6ea5","#e2b13c","#3a3a3a"]),-.36+(s()-.5)*.03,r+.11,.22+(s()-.5)*.03,6,(s()-.5)*.4,0,(s()-.5)*.4)}let h=s()*4|0;for(let u=0;u<h;u++){let f=sn(s,Av),d=o-.22+u*.14+s()*.04,m=e.mon.y+.173;i.ball(.022,f,d,m+.018,.222),i.ball(.018,f,d,m+.046,.222),i.ball(.007,f,d-.01,m+.064,.222,1,0),i.ball(.007,f,d+.01,m+.064,.222,1,0)}}),(e.id==="112"||e.id==="806")&&i.at(e.x,0,e.z,e.yaw,()=>k0(i,s,-.6,r,-.12,.72,Ac[0])),e.id==="-")return;let a=new ae(t,e.vacant?Na.off:Na.sheet);return a.position.set(e.x+Math.cos(e.yaw)*e.mon.x+Math.sin(e.yaw)*.204,e.mon.y,e.z-Math.sin(e.yaw)*e.mon.x+Math.cos(e.yaw)*.204),a.rotation.y=e.yaw+Math.PI,a}function U0(i,t,e,n){let s=e/2,r=.04+n*.135,a=n>1?.22:.09,o=r+a,c=t*.15,l="#ece8df",h="#d9d4c9";i.box(t-.05,.04,e-.05,"#57534f",0,.02,0),i.rbox(t,r-.03,e,.018,l,0,(r+.03)/2,0);for(let u=0;u<n;u++)i.box(t-.05,.115,.014,"#f8f5ee",0,.105+u*.135,s),i.box(.16,.018,.02,"#8d8881",0,.135+u*.135,s+.004);i.box(t-.02,a+.02,.1,h,0,r+a/2,-s+.06),i.box(.12,a+.02,e-.03,h,t/2-.07,r+a/2,0),i.box(t-.15,.012,e-.12,"#b7b1a5",-.05,r+.004,.03),i.box(.23,.025,.3,"#fffdf7",-.07,r+.022,.05,.07),i.rbox(t,.09,e,.018,l,0,o+.045,0),i.rbox(t-.03,.085,e-.05,.03,"#66625f",0,o+.13,-.02),i.box(t*.42,.01,e*.5,"#fdfcf8",-t*.12,o+.19,-.03,0,0,.16),i.rbox(.27,.035,.14,.012,"#57534f",c,o+.075,s+.05,0,.45),i.box(.14,.008,.085,"#a9cbd4",c-.04,o+.096,s+.056,0,.45),i.ball(.014,"#9dbb8c",c+.085,o+.092,s+.06,1,1)}function Cv(i,t,e,n){let s=(u,f,d)=>new L(e+u,f,n+d),r=(u,f,d,m)=>{let x=f.clone().sub(u),g=new _n(m,d,x.length(),9);g.applyQuaternion(new Zn().setFromUnitVectors(new L(0,1,0),x.normalize())),g.translate((u.x+f.x)/2,(u.y+f.y)/2,(u.z+f.z)/2),i.add(g,"#94775e")};i.cyl(.27,.2,.42,"#c79579",e,.21,n,26),i.cyl(.29,.29,.07,"#d1a48a",e,.42,n,26),i.cyl(.25,.25,.02,"#6f5a4a",e,.452,n,22);let a=s(0,.44,0),o=s(-.03,.86,.02),c=s(.02,1.16,0);r(a,o,.045,.037),r(o,c,.037,.03);for(let[u,f]of[[o,s(-.26,1.35,.1)],[c,s(.25,1.52,.07)],[c,s(-.06,1.72,-.14)],[c,s(.05,1.5,.22)]])r(u,f,.026,.014);let l=[ne.green,"#8ba57d",ne.greenD,"#98ae86"];[[0,1.72,0,.3],[-.27,1.5,.1,.24],[.27,1.6,.06,.24],[.06,1.52,.25,.22],[-.07,1.6,-.24,.24],[.2,1.8,-.14,.22],[-.2,1.82,.06,.22],[.03,2,.02,.2]].forEach(([u,f,d,m],x)=>{i.ball(m*.92,l[x%3],e+u,f,n+d,[1,.88,1],2);for(let g=0;g<13;g++){let p=1-(g+.5)/13*1.7,v=Math.sqrt(1-p*p),M=g*2.4+x;i.add(new fn(.075,7,5),l[t()*4|0],e+u+Math.sin(M)*v*m*.95,f+p*m*.85,n+d+Math.cos(M)*v*m*.95,.5+t()*.5,M,0,[.62,.2,1.15])}})}function Iv(i,t,e){let n=vc(e*31+5),s=n()<.65,r=s?"#38342f":"#a9a7a6",a=s?"#2c2926":"#77757a";i.at(t.sx,0,t.sz,t.yaw,()=>{for(let o=0;o<5;o++){let c=o*1.2566;i.box(.035,.025,.24,a,Math.sin(c)*.12,.06,Math.cos(c)*.12,c),i.ball(.026,"#1e1c1a",Math.sin(c)*.235,.028,Math.cos(c)*.235,1,0)}if(i.cyl(.026,.026,.32,a,0,.22,0,10),i.rbox(.44,.07,.42,.03,r,0,.42,.02),i.rbox(.4,.42,.05,.024,r,0,.73,-.2,0,-.08),i.box(.05,.3,.03,a,0,.52,-.22),n()<.45&&!t.vacant){let o=sn(n,["#5d718c","#8c6f63","#d6c7ad","#4b4a4f","#a7857f","#7c8c78"]);i.rbox(.45,.32,.085,.035,o,0,.81,-.205,0,-.08)}})}function O0(i){let t={walls:{},fps:new un,screens:{},fade:[]},e=vc(20261224),n=(R,V=i)=>(V.add(R),R),s=(R,V,G=.22)=>{let W=new Fe,q=Wn.clone();q.transparent=!0,V(W),n(W.mesh(q)),t.fade.push({box:R,mat:q,min:G})},r=Ci(256,256,R=>{R.fillStyle="#d8d0c3",R.fillRect(0,0,256,256);for(let V=0;V<2600;V++)R.fillStyle=e()<.5?"rgba(255,250,240,.16)":"rgba(120,104,88,.09)",R.fillRect(e()*256,e()*256,2,2);R.fillStyle="rgba(120,104,88,.05)",R.fillRect(0,0,128,128),R.fillRect(128,128,128,128),R.strokeStyle="rgba(120,104,88,.22)",R.lineWidth=1.5,R.strokeRect(0,0,128,128),R.strokeRect(128,128,128,128)},[(zt.x1-zt.x0)/1.4,(zt.z1-zt.z0)/1.4]),a=n(new ae(new Vn(zt.x1-zt.x0,zt.z1-zt.z0),new Gn({map:r,roughness:.92})));a.rotation.x=-Math.PI/2,a.position.set((zt.x0+zt.x1)/2,0,(zt.z0+zt.z1)/2),a.receiveShadow=!0;let o=new Fe;o.box(zt.x1-zt.x0+.5,.35,zt.z1-zt.z0+.5,"#cbbda6",(zt.x0+zt.x1)/2,-.18,(zt.z0+zt.z1)/2),n(o.mesh(Wn,!1,!1));let c=new Fe,l=new Vn(.52,.305);on.forEach((R,V)=>{let G=Rv(c,l,R,V+1);G&&(t.screens[R.id]=G,n(G)),Iv(c,R,V+1)});for(let R of _i){let V=R.z1-R.z0>R.x1-R.x0,G=V?R.z1-R.z0:R.x1-R.x0,W=Math.round(G/1.02),q=G/W;c.at((R.x0+R.x1)/2,0,(R.z0+R.z1)/2,V?Math.PI/2:0,()=>{c.box(G,Se-.09,.52,"#ece3d0",0,.06+(Se-.09)/2-.02,0),c.box(G-.06,.06,.46,"#8c8374",0,.03,0),c.rbox(G+.04,.045,.58,.012,"#fbf8f1",0,Se-.022,0);for(let tt=0;tt<W;tt++)for(let w of[.262,-.262]){let y=-G/2+(tt+.5)*q;if((tt+(w>0?0:1))%3===0)for(let Y=0;Y<3;Y++)c.box(q-.03,.29,.012,"#f3ebda",y,.21+Y*.305,w),c.box(.13,.026,.016,ne.black,y,.28+Y*.305,w);else for(let Y of[-1,1])c.box(q/2-.02,.9,.012,"#f3ebda",y+Y*q/4,.515,w),c.box(.024,.12,.016,ne.black,y+Y*.045,.62,w)}})}{let R=(_i[2].x0+_i[2].x1)/2;Ua(c,R,Se,-1.4,1.6),c.rbox(.3,.2,.36,.02,"#c9a77c",R,Se+.1,-4.9,.08);for(let V=0;V<6;V++)c.box(.24,.3,.05,sn(e,Uu),R,Se+.15,-3.5+V*.056);c.rbox(.24,.03,.32,.006,"#fdfcf7",R,Se+.02,-2.4,.2)}let h=[],u=(R,V,G,W,q)=>{k0(c,e,R,Se,V,G,W,"#cfc4ae"),c.box(.008,.42*G,.008,"#8aa06d",R,Se+.6*G,V-.05),h.push([R,Se+.86*G,V-.05,q]);for(let tt=0;tt<9;tt++)c.ball(.026*G,"#eab53a",R+.2*G+Math.sin(tt)*.03,Se+(.3-tt*.026)*G,V+.13*G+tt%3*.03,[1,.7,1],0)},f=(_i[0].z0+_i[0].z1)/2;u(-1.15,f,1.25,Ac[1],0),u(-.15,f,1.15,Ac[2],1),u(-5.7,f,1.2,Ac[1],1),c.at(0,0,f,0,()=>{c.rbox(1.95,.02,.62,.006,"#cdb294",1.85,Se+.012,0);for(let R of[-.31,.31])c.box(1.95,.34,.012,"#c5a987",1.85,Se-.16,R);for(let R=0;R<4;R++){let V=1.12+R*.48;c.cyl(.17,.15,.014,"#fffdf7",V,Se+.03,0,22);for(let G=0;G<6;G++){let W=G*1.047;R%2?c.rbox(.055,.045,.055,.016,G%2?"#f3c7d0":"#fdf3e2",V+Math.sin(W)*.09,Se+.06,Math.cos(W)*.09,W):(c.cyl(.03,.022,.07,"#eef3ef",V+Math.sin(W)*.09,Se+.07,Math.cos(W)*.09,12),c.ball(.024,G%2?"#f0a63a":"#d9574a",V+Math.sin(W)*.09,Se+.11,Math.cos(W)*.09,1,0))}}c.rbox(.5,.02,.3,.01,"#e8dcc6",-7.6,Se+.012,0);for(let R=0;R<5;R++)c.box(.05,.3,.24,sn(e,["#8fa58c","#c98b6b","#e4d3b0","#a7a2b5"]),-8.6+R*.056,Se+.15,0);Ua(c,-6.7,Se,0,1.6),c.rbox(.34,.2,.3,.02,"#c9a77c",-7.6,Se+.12,0)});let d=vi.x1-vi.x0,m=(vi.x0+vi.x1)/2;s(vi,R=>{R.box(d,1.8,.7,"#efe7d8",m,.9,f),R.box(d,.012,.7,"#c9b99f",m,1.806,f),R.box(d+.03,.09,.73,"#cfc3ad",m,.045,f),R.rbox(.09,.14,.02,.01,"#fdfbf5",m+.1,1.3,f+.36)});let x=new Fe;x.box(d,1.2,.7,"#efe7d8",m,2.41,f),n(x.mesh(Wn,!1),t.fps);let g=(R,V,G)=>V.at((R.x0+R.x1)/2,0,(R.z0+R.z1)/2,0,()=>G(R.x1-R.x0,R.z1-R.z0,R.h));ll.forEach((R,V)=>g(R,c,(G,W,q)=>{let[tt,w]=[["#a9b99f","#8fa286"],["#dcc7a6","#c4a987"]][V];c.rbox(G-.02,q-.12,W-.02,.03,tt,0,(q-.12)/2,0),c.rbox(G,.13,W,.035,w,0,q-.065,0),c.rbox(G-.14,.06,.012,.005,"#5f5a52",0,q-.07,W/2)})),s(ta,R=>g(ta,R,(V,G,W)=>{R.rbox(V,W,G-.03,.025,"#eef0ea",0,W/2,-.01);let q=G/2-.025;R.box(V-.07,.32,.012,"#6a665f",0,.9,q),R.box(V-.07,.02,.07,ne.steel,0,.75,q+.03);for(let[tt,w]of[[-.07,"#c4573a"],[.07,"#8fb8c9"]])R.box(.03,.05,.05,"#dcdad2",tt,1.01,q+.025),R.box(.034,.018,.02,w,tt,1.045,q+.04);R.cyl(.032,.028,.075,"#fbf7ee",-.07,.8,q+.03,12),R.box(.2,.05,.008,"#a9bfa2",0,1.13,q+.002),R.box(V-.05,.008,.006,"#c6cac0",0,.66,q+.002)}),.05);let p=Oi.x1-Oi.x0,v=(Oi.x0+Oi.x1)/2,M=(Oi.z0+Oi.z1)/2;c.at(v,0,M,Math.PI,()=>{c.box(p,.86,.58,"#b9c4ae",0,.45,0),c.rbox(p+.02,.045,.62,.01,"#fbf7ee",0,.9,0);for(let R=0;R<4;R++){let V=(R-1.5)*p/4;c.box(p/4-.03,.72,.012,"#c5cfba",V,.46,-.295),c.box(.12,.014,.016,"#8a7f6d",V,.76,-.3)}c.rbox(.3,.38,.34,.03,"#46403b",-.05,1.11,.02),c.box(.22,.14,.03,"#d8d0c2",-.05,1.14,-.15),c.cyl(.035,.03,.07,"#fdfaf2",-.05,.97,-.17,14),c.cyl(.075,.09,.2,"#e9e2d4",.42,1.02,0,18),c.ball(.02,"#5c534a",.42,1.13,0);for(let R=0;R<5;R++)c.cyl(.036,.032,.08,sn(e,["#e8b8a8","#a9bfa2","#fbf7ee","#c9d6e2"]),.75+R*.1,.965,R%2*.09,14);c.rbox(.56,.016,.4,.006,"#cfd3cd",-.85,.927,0),c.box(.46,.006,.3,"#8d948f",-.85,.935,0),c.cyl(.014,.014,.24,"#a9aeaa",-.85,1.05,.23,10),c.cyl(.012,.012,.17,"#a9aeaa",-.85,1.165,.15,10,Math.PI/2)}),s(ea,R=>g(ea,R,(V,G,W)=>{let q=G/2;for(let tt of[-1,1])R.box(.03,W,G,"#ece3d0",tt*(V/2-.015),W/2,0);R.box(V,W,.015,"#e0d6c0",0,W/2,-q+.008);for(let tt of[.06,.52,.96,W-.015])R.box(V,.03,G,"#fbf8f1",0,tt,0);for(let tt of[-1,1])R.box(V/2-.03,.4,.014,"#f3ebda",tt*(V/4-.005),.29,q-.004),R.box(.024,.11,.016,ne.black,tt*.05,.36,q+.006);R.rbox(.54,.3,.36,.015,"#f7f3ea",-.06,.69,.02),R.box(.35,.2,.01,"#3f3b3a",-.12,.69,.202),R.box(.09,.2,.01,"#d8d0c2",.13,.69,.202),R.cyl(.15,.14,.19,"#8fb39a",-.19,1.07,.03,24),R.cyl(.157,.157,.02,"#e6e6df",-.19,1.175,.03,24),R.ball(.022,ne.ink,-.19,1.2,.03);for(let tt of[-1,1])R.box(.03,.02,.07,ne.ink,-.19+tt*.16,1.1,.03);R.cyl(.075,.095,.24,"#f3efe6",.2,1.095,.03,18),R.ball(.018,ne.ink,.2,1.225,.03),R.box(.03,.17,.03,ne.ink,.31,1.11,.03);for(let tt=0;tt<4;tt++)R.cyl(.05,.05,.13,["#c98b7b","#dcc7a6","#8fa58c","#a9a3b8"][tt],-.26+tt*.13,1.45,.02-tt%2*.05,14);R.box(V,.02,G-.06,"#fbf8f1",0,1.375,-.02)}),.05),s(na,R=>g(na,R,(V,G,W)=>{let q=G/2-.02;R.rbox(V-.03,W,G-.04,.04,"#dfe5dc",0,W/2,0),R.box(V-.05,.012,.01,"#aeb8aa",0,1.15,q);for(let tt of[1.38,.9])R.box(.02,.3,.03,"#98a294",-.28,tt,q+.02);for(let[tt,w,y]of[[.1,1.5,"#c98b7b"],[.2,1.42,"#d9b48f"],[.02,1.38,"#8fa58c"]])R.box(.05,.05,.012,y,tt,w,q);R.box(.13,.17,.006,"#fdfbf4",.18,.93,q+.001)}),.05);let _=(R,V,G,W)=>{R.rbox(G,.22,.28,.012,"#d3b78f",V,.11,-.01,W),R.rbox(G+.012,.05,.292,.01,"#c4a87e",V,.2,-.01,W)},I=[R=>{_(R,-2.45,.42,.06),_(R,-1.97,.34,-.1),_(R,2.5,.46,-.04),Ua(R,.5,0,0,1.5)},R=>_(R,.5,.36,.08),R=>Ua(R,-.45,0,0,1.5),R=>{_(R,-1.35,.44,.05),_(R,1.1,.36,-.08)}];oo.forEach((R,V)=>s(R,G=>{let W=R.face?R.z1-R.z0:R.x1-R.x0,q=R.face?R.x1-R.x0:R.z1-R.z0,tt=W/R.n,w=R.h,y=w*.44,N=q/2,Y=(w-y-.07)/2;G.at((R.x0+R.x1)/2,0,(R.z0+R.z1)/2,R.face,()=>{G.box(W-.04,.06,q-.05,"#8c8374",0,.03,0),G.box(W,y-.06,q-.03,"#ece3d0",0,(y+.06)/2,-.015),G.box(W,w-.06,.012,"#ece3d0",0,w/2+.03,-N+.006),G.box(W,w-y,.02,"#d3dfdc",0,(w+y)/2,-N+.022),G.rbox(W+.03,.045,q+.02,.012,"#fbf8f1",0,w-.022,0),G.box(W,.025,q-.03,"#f7f2e6",0,y+.012,-.015),G.box(W,.02,q-.08,"#f7f2e6",0,y+.02+Y,-.03);for(let nt=0;nt<=R.n;nt++)G.box(.03,w-.06,q-.02,"#f7f2e6",Math.max(-W/2+.015,Math.min(W/2-.015,-W/2+nt*tt)),w/2+.02,-.01);for(let nt=0;nt<R.n;nt++){let it=-W/2+(nt+.5)*tt;for(let St of[-1,1])G.box(tt/2-.03,y-.12,.012,"#f3ebda",it+St*(tt/4-.004),y/2+.03,N-.024+(St>0?.008:0)),G.box(.024,.11,.016,ne.black,it+St*.05,y/2+.06,N-.014);G.box(.024,w-y-.05,.02,"#fbf8f1",it,(w+y)/2-.01,N-.02);for(let St=0;St<2;St++){let mt=it-tt/2+.04,wt=it+tt/2-.05-(e()<.4?e()*.3:0);for(;mt<wt;){let Ft=.045+e()*.025,ct=Y*(.76+e()*.16);G.box(Ft-.006,ct,.24,sn(e,Uu),mt+Ft/2,y+.03+St*Y+ct/2,-.03),G.box(Ft*.5,.05,.004,"#fdfbf4",mt+Ft/2,y+.03+St*Y+ct*.62,.092),mt+=Ft}}}G.at(0,w,0,0,I[V])})},.05)),c.at((Es.x0+Es.x1)/2,0,(Es.z0+Es.z1)/2,0,()=>U0(c,.66,.62,4)),c.at(co.x,Se,co.z,Math.PI/2,()=>U0(c,.52,.44,1)),s(bi,R=>R.at((bi.x0+bi.x1)/2,0,(bi.z0+bi.z1)/2,0,()=>{let V=bi.z1-bi.z0,G=Math.round(V/1.1),W=V/G;for(let q=0;q<5;q++)R.box(.36,.03,V,ne.white,0,.06+q*.46,0);for(let q=0;q<=G;q++)R.box(.36,1.9,.03,ne.white,0,.97,-V/2+q*W);for(let q=0;q<4;q++)for(let tt=0;tt<G;tt++){if(e()<.3)continue;let w=-V/2+.08+tt*W,y=3+(e()*9|0);for(let N=0;N<y;N++){let Y=.05+e()*.03,nt=.27+e()*.08;R.box(.24,nt,Y-.006,sn(e,Uu),-.02,.08+q*.46+nt/2,w+Y/2),w+=Y}}}));for(let R of hl){let V=(R.x0+R.x1)/2,G=(R.z0+R.z1)/2;c.cyl(.2,.15,.36,"#efe6d5",V,.18,G,20);for(let W=0;W<16;W++){let q=W*2.4,tt=.5+W%5*.17,w=.1+W%4*.05;c.cyl(.008,.01,tt,"#7a8f62",V+Math.sin(q)*w*.5,.34+tt/2,G+Math.cos(q)*w*.5,5,Math.cos(q)*.22,0,-Math.sin(q)*.22),c.add(new fn(.12,8,6),sn(e,[ne.green,ne.greenD,"#95ab80"]),V+Math.sin(q)*w*1.5,.36+tt,G+Math.cos(q)*w*1.5,.5,q,0,[.75,.16,1.25])}}s({x0:9.2,x1:10.25,z0:5.2,z1:6.2,h:2.2},R=>Cv(R,e,(or.x0+or.x1)/2,(or.z0+or.z1)/2),.25);for(let[R,V,G,W]of[[...Tv,.8,1.3],[je.x0+.44,(je.gate[0]+je.gate[1])/2,.56,.94]])c.rbox(G,.02,W,.01,"#a3b196",R,.012,V),c.rbox(G-.14,.022,W-.14,.01,"#b7c3aa",R,.013,V);n(c.mesh(Wn));let T=[["開幕誌慶","駿業興隆"],["開幕誌慶","大業日新"]].map(R=>new en({map:Ci(160,128,V=>{V.fillStyle="#e08a72",V.fillRect(0,0,160,128),V.strokeStyle="#f7dcb4",V.lineWidth=3,V.strokeRect(7,7,146,114),V.fillStyle="#8c2318",V.font='700 32px "LXGW WenKai TC","DFKai-SB",serif',V.textAlign="center",V.fillText(R[0],80,54),V.fillText(R[1],80,98)})}));for(let[R,V,G,W]of h)for(let q of[0,Math.PI]){let tt=n(new ae(new Vn(.34,.27),T[W]));tt.position.set(R,V,G),tt.rotation.y=q}let A=new Fe,P=new Fe;for(let R of cl){let V=R.x1-R.x0,G=R.z1-R.z0,W=(R.x0+R.x1)/2,q=(R.z0+R.z1)/2;A.rbox(Math.max(V,.018)-(V>G?.03:.02),ai-.76,Math.max(G,.018)-(G>V?.03:.02),.009,"#ffffff",W,.76+(ai-.76)/2,q),P.box(V,.03,G,"#c9c5bc",W,.755,q)}n(A.mesh(new Gn({color:"#c4dcd4",transparent:!0,opacity:.58,roughness:.35,vertexColors:!0,depthWrite:!1}),!1,!1)),n(P.mesh(R0,!1));let S=zt.x0,b=zt.x1,C=zt.z0,B=zt.z1,H=zt.h,Z=b-S,st=(S+b)/2,J=(R,V)=>{let G=new un,W=new Fe;V(W,G),G.add(W.mesh(Wn,!1)),n(G),t.walls[R]=G},ot=new Gn({color:"#dceaf0",transparent:!0,opacity:.16,roughness:.1,depthWrite:!1}),j="#cfc3ad",dt="#bdb6a8";J("n",R=>{R.box(Z,H,.16,ne.wall,st,H/2,C-.08),R.box(Z,.09,.02,j,st,.045,C+.01),R.box(p,.62,.34,"#c5cfba",v,2.05,C+.17);for(let V=0;V<4;V++)R.box(p/4-.03,.56,.012,"#d2dac8",v+(V-1.5)*p/4,2.05,C+.345);R.rbox(1.12,1.1,.05,.02,"#cdb08a",-3.3,1.7,C+.02);for(let V=0;V<6;V++)R.box(.24,.3,.006,sn(e,["#fdfbf4","#f7e6b5","#f2c7c1","#cfe0cf","#d5dcea"]),-3.63+V%3*.33,1.94-(V/3|0)*.46,C+.05,0,0,(e()-.5)*.16)});let pt=je.x0,k=je.z0,ut=pt-S,Pt=(S+pt)/2;J("s",(R,V)=>{R.box(ut,.6,.16,ne.wall,Pt,.3,B+.08),R.rbox(ut,.04,.26,.01,"#e2d8c4",Pt,.61,B+.03),R.box(ut,.32,.16,ne.wall,Pt,H-.16,B+.08),R.box(ut,.08,.1,dt,Pt,2.12,B+.06),R.box(ut,.06,.1,dt,Pt,.66,B+.06);let G=[S,(vi.x0+vi.x1)/2,pt];for(let q of G)R.box(.5,2.1,.3,ne.wall,q,1.66,B+.04);for(let q=0;q<2;q++){let tt=G[q],w=G[q+1]-tt,y=Math.round(w/1.3);for(let N=1;N<y;N++)R.box(.09,2.05,.12,dt,tt+w*N/y,1.655,B+.06);for(let N=0;N<9;N++)R.box(.075,2.02,.02,N%2?"#8b857d":"#7b756d",tt+w-.33-N*.07,1.65,B-.03,.5)}let W=new ae(new Vn(ut,2.06),ot);W.rotation.y=Math.PI,W.position.set(Pt,1.68,B+.07),V.add(W)}),J("w",(R,V)=>{let G=Be.z-Be.w/2,W=Be.z+Be.w/2,q=Be.h;R.box(.16,H,G-C,ne.wall,S-.08,H/2,(C+G)/2),R.box(.16,H,B-W,ne.wall,S-.08,H/2,(W+B)/2),R.box(.16,H-q,Be.w,ne.wall,S-.08,(H+q)/2,Be.z),R.box(.02,.09,G-C,j,S+.01,.045,(C+G)/2),R.box(.02,.09,B-W,j,S+.01,.045,(W+B)/2),R.box(.02,q,Be.w,"#f0dcb4",S-.15,q/2,Be.z);for(let y of[G,W])R.box(.2,q+.03,.07,"#8f8a80",S-.05,q/2,y);R.box(.24,.12,Be.w+.6,"#8f8a80",S-.01,q+.03,Be.z+.23),R.box(.2,.02,Be.w,"#a7a196",S-.05,.01,Be.z);let tt=(y,N)=>{let Y=Be.w/2+.05;R.box(.03,q-.05,Y,"#cfe3e2",y,q/2,N);for(let nt of[-1,1])R.box(.045,q-.04,.05,"#b9b3a7",y,q/2,N+nt*(Y/2-.02));for(let nt of[.05,q-.06])R.box(.045,.09,Y,"#b9b3a7",y,nt,N);R.box(.034,.16,Y-.1,"#f6faf7",y,1.02,N)};tt(S-.085,G+Be.w/4+.03),tt(S-.03,W-Be.w/4+.3),R.cyl(.016,.016,.62,"#6f6a62",S+.02,1.1,Be.z+.36,10);let w=new ae(new Aa(.09,28),new en({map:Ci(96,96,y=>{y.fillStyle="#c4573a",y.fillRect(0,0,96,96),y.fillStyle="#fffaf0",y.font='700 58px "LXGW WenKai TC","DFKai-SB",serif',y.textAlign="center",y.textBaseline="middle",y.fillText("拉",48,51)})}));w.rotation.y=Math.PI/2,w.position.set(S+.012,1.42,Be.z+.52),V.add(w)}),J("e",(R,V)=>{R.box(.16,H,k-C,ne.wall,b+.08,H/2,(C+k)/2),R.box(.02,.09,k-C,j,b-.01,.045,(C+k)/2),R.rbox(.05,1.1,2.1,.02,"#fdfcf8",b-.025,1.65,-3.65),R.box(.02,.04,2,"#b9b3a7",b-.06,1.1,-3.65);let G=new un;G.position.set(b-.03,2.42,-.45),G.rotation.y=-Math.PI/2;let W=new Fe;W.cyl(.3,.3,.05,"#b98e62",0,0,0,32,Math.PI/2),W.cyl(.265,.265,.056,"#fdfaf2",0,0,.001,32,Math.PI/2);for(let tt=0;tt<12;tt++){let w=tt*Math.PI/6;W.box(.012,tt%3?.03:.05,.01,ne.ink,Math.sin(w)*.225,Math.cos(w)*.225,.03,0,0,-w)}G.add(W.mesh(Wn,!1));let q=(tt,w,y)=>{let N=new Fe;N.box(w,tt,.01,y,0,tt/2-.02,.036);let Y=N.mesh(Wn,!1);return G.add(Y),Y};t.clock=[q(.14,.02,ne.ink),q(.21,.013,"#b5653c")],V.add(G)});let K=(R,V,G,W,q,tt,w)=>{let y=new Fe,N=new Fe,Y=2.22,nt=H-.16;y.at(V,0,G,W,()=>{y.box(q,.16,.16,ne.wall,q/2,H-.08,0),y.box(q,.06,.11,dt,q/2,nt-.03,0),y.box(q,.08,.12,dt,q/2,Y,0);for(let Ft of tt)y.box(.07,nt,.11,dt,Ft,nt/2,0);for(let[Ft,ct]of w?[[0,w[0]],[w[1],q]]:[[0,q]])y.box(ct-Ft,.09,.11,dt,(Ft+ct)/2,.045,0);if(w){let Ft=w[1]-w[0]+.06,ct=w[1]+Ft/2-.05;y.box(w[1]-w[0],.014,.12,"#a7a196",(w[0]+w[1])/2,.007,0);for(let xt of[-1,1])y.box(.055,Y-.06,.035,"#a7a196",ct+xt*(Ft/2-.03),Y/2,.075);for(let xt of[.05,Y-.08])y.box(Ft,.08,.035,"#a7a196",ct,xt,.075);y.cyl(.014,.014,.5,"#6f6a62",ct-Ft/2+.03,1.08,.115,10)}for(let[Ft,ct]of w?[[q-.12,-1]]:[[.12,1],[q-.3,-1]])for(let xt=0;xt<6;xt++)y.cyl(.045,.055,nt-.1,xt%2?"#f6efe2":"#ebe1cf",Ft+ct*xt*.075,nt/2,.14+xt%2*.03,8);y.cyl(.014,.014,q-.1,"#b98e62",q/2,nt-.02,.15,8,0,0,Math.PI/2)}),N.at(V,0,G,W,()=>{N.box(q,nt-Y,.012,"#ffffff",q/2,(nt+Y)/2,0);for(let[Ft,ct]of w?[[0,w[0]],[w[1],q]]:[[0,q]])N.box(ct-Ft,Y,.012,"#ffffff",(Ft+ct)/2,Y/2,0)});let it=Wn.clone(),St=ot.clone();it.transparent=!0;let mt=n(y.mesh(it,!1)),wt=n(N.mesh(St,!1,!1));t.fade.push({box:R,mat:it,min:0,pane:mt},{box:R,mat:St,min:0,max:ot.opacity,pane:wt})},D=B-k,rt=b-pt;K(rr.w,pt,k,-Math.PI/2,D,[.03,je.gate[0]-k,je.gate[1]-k,2.6,3.5],je.gate.map(R=>R-k)),K(rr.n,b,k,Math.PI,rt,[.04,rt/4,rt/2,rt*3/4]);let ht=Ci(128,128,R=>{R.fillStyle="#c8b595",R.fillRect(0,0,128,128);for(let V=0;V<900;V++)R.fillStyle=e()<.5?"rgba(255,248,232,.14)":"rgba(104,82,56,.1)",R.fillRect(e()*128,e()*128,2,2);R.strokeStyle="rgba(96,76,52,.38)",R.lineWidth=2;for(let V of[0,64,128])R.beginPath(),R.moveTo(V,0),R.lineTo(V,128),R.moveTo(0,V),R.lineTo(128,V),R.stroke()},[rt/.85,D/.85]),At=n(new ae(new Vn(rt,D),new Gn({map:ht,roughness:.95})));At.rotation.x=-Math.PI/2,At.position.set(pt+rt/2,.004,k+D/2),At.receiveShadow=!0;let Bt=(R,V,G,W,q)=>J(R,tt=>tt.at(V,0,G,W,()=>{let w=Math.round(q/.15);tt.box(q,.16,.16,"#e2d8c4",q/2,.08,0),tt.box(q,.03,.03,"#8f8a80",q/2,.26,0),tt.rbox(q,.05,.09,.015,"#b98e62",q/2,1.1,0);for(let y=0;y<=w;y++)tt.box(y%10?.016:.04,.92,y%10?.016:.04,"#8f8a80",y*q/w,.62,0)}));Bt("bs",pt,B+.06,0,rt),Bt("be",b+.06,k,-Math.PI/2,D),t.ceil=new en({color:"#f4eee3"});for(let[R,V,G]of[[S,pt,B],[pt,b,k]]){let W=new ae(new Vn(V-R,G-C),t.ceil);W.rotation.x=Math.PI/2,W.position.set((R+V)/2,H,(C+G)/2),t.fps.add(W)}let Qt=t.lamp=new en({color:"#fffaf0",toneMapped:!1}),Ee=new Aa(.1,20),te=new Ur(Ee,Qt,60),Ie=new he().makeRotationX(Math.PI/2),F=0;for(let R=0;R<10;R++)for(let V=0;V<6;V++){let G=S+1.1+R*(Z-2.35)/9,W=C+1.1+V*2.1;G>pt&&W>k||(Ie.setPosition(G,H-.01,W),te.setMatrixAt(F++,Ie))}return te.count=F,t.fps.add(te),t.fps.visible=!1,n(t.fps),D0(t,e),n(t.out),t}var Mn=.2,$s=["短髮","側分","鮑伯","長髮","丸子頭","馬尾","平頭","捲髮","油頭","刺蝟頭","中分","西裝頭","背頭","逗號瀏海","飛機頭","漸層推剪","蘑菇頭","狼尾頭","武士頭","地中海","光頭","爆炸頭","精靈短髮","鎖骨髮","齊瀏海","大波浪","羊毛捲","公主頭","高馬尾","雙馬尾","雙丸子","麻花辮","包頭","鯊魚夾"],lb=$s.length,Pv=[0,1,2,3,4,5,3,7],Lv=[6,1,8,0,9,10],F0=[11,1,10,13,8,12,14,0,6,15,9,16,7,17,18,21,19,20],z0=[3,24,25,23,2,27,5,28,4,32,33,29,30,31,26,7,22,0,1,10,16],X0=i=>{let t=i?F0:z0;return[...t,...(i?z0:F0).filter(e=>!t.includes(e))]},Oa=["#4a3d38","#3d3634","#5f4d44","#75604f","#544540","#8b7462","#9d968d","#7d463f"],Fa=["黑褐","黑色","棕色","栗色","深棕","奶茶","灰白","酒紅"],qs=i=>{let t=7;for(let e of String(i))t=t*31+e.charCodeAt(0)>>>0;return t^t>>>5},za=(i,t)=>{let e=qs(i),n=t?Lv:Pv;return{h:n[e%n.length],c:(e>>3)%(t?5:6)}},ue=Math.PI,$0=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),se=(i,t,e)=>(e=$0((e-i)/(t-i)),e*e*(3-2*e)),q0=(i,t,e)=>new L(i,t,e),Br=(i,t,e)=>`#${new kt(i).lerp(new kt(t),e).getHexString()}`,Ln=(i,t)=>Br(i,t<0?"#1c1310":"#fff3e2",Math.abs(t)),Mt=(i,t,e=1)=>q0(Math.sin(t)*Math.sin(i),Math.cos(t)*.96,Math.sin(t)*Math.cos(i)*.96).multiplyScalar(Mn*e),Ke=i=>t=>{t=Math.abs(t);let e=1;for(;e<i.length-1&&i[e][0]<t;)e++;return i[e-1][1]+(i[e][1]-i[e-1][1])*se(i[e-1][0],i[e][0],t)};function Re(i,t,e,n,{rim:s=.24,from:r=null,fall:a=null,nu:o=64,nv:c=22}={}){let l=[],h=[],f=[];for(let m=0;m<=c;m++)f.push([1-(1-m/c)**1.5,1]);if(a!==null)for(let m=c-1;m>=c>>2;m-=2)f.push([1-(1-m/c)**1.5,0]);for(let[m,x]of f)for(let g=0;g<o;g++){let p=g/o*2*ue-ue,v=r?r(p):0,M=e(p),_=v+(M-v)*m,I=Math.sqrt($0(Math.min(M-_,r?_-v:9)/s)),T=a===null?_:Math.min(_,1.52),A=Mt(p,T,1/Mn),P=n(A.x,A.y,A.z,p,_),S=x?.975+(P+.025)*I:.965,b=_-T,C=Mt(p,T,S);if(b>0){let B=a(b,p)+(x?0:-.03);C.x*=B,C.z*=B,C.y-=b*Mn}l.push(C.x,C.y,C.z)}for(let m=0;m<f.length-1;m++)for(let x=0;x<o;x++){let g=m*o+x,p=m*o+(x+1)%o;h.push(g,g+o,p,p,g+o,p+o)}let d=new Le;if(d.setAttribute("position",new Jt(l,3)),d.setIndex(h),d.computeVertexNormals(),!r){let m=d.attributes.normal;for(let x=0;x<o;x++)m.setXYZ(x,0,1,0)}i.add(d,t)}function Ce(i,t,e,n,s=.55,r=14,a=8){let o=new Ta(e.map(u=>Array.isArray(u)?q0(...u):u)),c=[],l=[];for(let u=0;u<=r;u++){let f=u/r,d=o.getPoint(f),m=o.getTangent(f),x=f*(n.length-1),g=Math.min(n.length-2,x|0),p=n[g]+(n[g+1]-n[g])*se(0,1,x-g),v=d.clone().setY(d.y*.6);v.lengthSq()<1e-6&&v.set(0,0,1),v.addScaledVector(m,-v.dot(m)).normalize();let M=m.clone().cross(v);for(let _=0;_<a;_++){let I=_/a*2*ue,T=Math.cos(I)*p,A=Math.sin(I)*p*s;c.push(d.x+M.x*T+v.x*A,d.y+M.y*T+v.y*A,d.z+M.z*T+v.z*A)}}for(let u=0;u<r;u++)for(let f=0;f<a;f++){let d=u*a+f,m=u*a+(f+1)%a;l.push(d,m,d+a,m,m+a,d+a)}for(let[u,f]of[[0,0],[r,1]]){let d=o.getPoint(u/r),m=c.length/3,x=u*a;c.push(d.x,d.y,d.z);for(let g=0;g<a;g++){let p=x+g,v=x+(g+1)%a;l.push(m,...f?[p,v]:[v,p])}}let h=new Le;h.setAttribute("position",new Jt(c,3)),h.setIndex(l),h.computeVertexNormals(),i.add(h,t)}var xs=i=>{i(1),i(-1)},Ii=(i,t)=>Math.exp(-((i/t)**2)),zr=Ke([[0,1],[.5,.98],[.92,1],[1.12,1.4],[1.24,1.8],[1.35,1.74],[1.46,1.42],[1.7,1.42],[1.9,1.95],[2.3,2.1],[ue,2.16]]),ka=Ke([[0,.98],[.6,.99],[.95,1.12],[1.14,1.5],[1.24,1.74],[1.34,1.6],[1.47,1.4],[1.72,1.42],[1.95,1.9],[ue,2.06]]),Rc=(i,t,e,n)=>(s,r,a)=>Math.sin(Math.atan2(s,r*-t+a*i)*e)*n,B0=(i,t,e,n=zr)=>Re(i,Br(t,e,.5),n,()=>.018,{rim:.1}),Nu=(i,t,e=1.17)=>xs(n=>{Ce(i,t,[Mt(n*.02,.62,1.08),Mt(n*.26,.9,e),Mt(n*.58,1.18,e),Mt(n*.8,1.52,e-.03),Mt(n*.9,1.86,e-.07)],[.02,.045,.05,.036,0],.5)}),H0={11(i,t){Re(i,t,n=>zr(n)-.05*Ii(n-.38,.12),(n,s,r)=>{let a=se(.25,.85,s),o=se(.36+.06,.36-.3,n);return .055+a*.1+o*se(.1,.75,r)*a*.1-.1*Ii(n-.36,.05)*se(-.5,0,r)*se(.4,.7,s)+Math.sin((r*1.1+n*.5)*17)*.009*a*o},{nu:84,nv:26})},12(i,t){Re(i,t,e=>zr(e)-.05+.07*Ii(e,.16),(e,n,s)=>.05+se(.15,.95,n)*.1*se(1,.35,s)+Math.sin(e*25)*.011*se(.2,.6,n),{nu:90,nv:26})},13(i,t){Re(i,t,zr,(e,n,s)=>.06+se(.25,.85,n)*.12-.05*Ii(e-.24,.05)*se(0,.3,s),{nu:72}),Ce(i,t,[Mt(.26,.55,1.1),Mt(-.02,.8,1.22),Mt(-.26,1.06,1.22),Mt(-.36,1.27,1.15),Mt(-.22,1.4,1.08)],[.03,.062,.056,.036,0],.5),Ce(i,t,[Mt(.2,.48,1.1),Mt(-.3,.72,1.22),Mt(-.62,1,1.19),Mt(-.78,1.24,1.12),Mt(-.72,1.42,1.05)],[.03,.062,.055,.036,0],.5),Ce(i,t,[Mt(.24,.55,1.1),Mt(.48,.78,1.18),Mt(.72,1.04,1.14),Mt(.86,1.3,1.05)],[.03,.055,.045,0],.5)},14(i,t){Re(i,t,zr,(e,n,s)=>.04+se(.35,.8,n)*.13,{nu:72});for(let e of[-.62,-.31,0,.31,.62])Ce(i,t,[Mt(e,1,1.02),Mt(e*.96,.86,1.3-Math.abs(e)*.12),Mt(e*.95,.58,1.45-Math.abs(e)*.12),Mt(e*1.05,.26,1.33),Mt(ue-e*.6,.18,1.14)],[.03,.05,.055,.05,0],.62)},15(i,t,e){B0(i,t,e),Re(i,t,Ke([[0,1.05],[.6,1.02],[1,.94],[1.57,.98],[2.4,1.1],[ue,1.2]]),(n,s,r,a,o)=>.15+Math.sin(a*11)*.012*se(.3,.9,o),{rim:.2,nu:72});for(let n=0;n<7;n++){let s=-.66+n*.22,r=n%2?.05:-.04;Ce(i,t,[Mt(s,.72,1.12),Mt(s,.98,1.18),Mt(s+r,1.2,1.07)],[.03,.036,0],.55,8)}},16(i,t,e,n){Re(i,n?Br(t,e,.25):t,n?zr:Ke([[0,1],[1,1.3],[1.15,1.9],[1.35,1.8],[1.48,1.45],[1.72,1.45],[1.9,2],[ue,2.16]]),()=>.03,{rim:.1}),Re(i,t,Ke([[0,1.3],[.7,1.33],[1.2,1.5],[1.7,1.6],[2.4,1.74],[ue,1.8]]),(s,r,a,o,c)=>.13+.06*se(.5,1.3,c)+Math.sin(o*24)*.005*se(.4,1,c),{rim:.13,nu:96})},17(i,t){Re(i,t,Ke([[0,1.05],[.6,1.05],[.95,1.15],[1.12,1.6],[1.26,1.9],[1.42,1.6],[1.7,1.6],[1.95,2.2],[ue,2.3]]),(e,n,s,r)=>.08+se(.2,.85,n)*.12+Math.sin(r*9)*.012);for(let[e,n]of[[-.62,-.1],[-.34,-.1],[-.06,-.08],[.24,.08],[.54,.12]])Ce(i,t,[Mt(e*.6,.55,1.14),Mt(e,.9,1.21),Mt(e+n,1.18,1.14),Mt(e+n*2,1.36,1.05)],[.03,.05,.036,0],.5,10);for(let e=-3;e<=3;e++){let n=ue+e*.36,s=Math.sin(n),r=Math.cos(n);Ce(i,t,[Mt(n,1.12,1),Mt(n,1.75,1.14),[s*.185,-.17,r*.185],[s*.21,-.27+Math.abs(e)*.018,r*.235]],[.03,.055,.042,0],.5,12)}},18(i,t,e){B0(i,t,e),Re(i,t,Ke([[0,.98],[.7,.94],[1.3,.95],[2.2,1.06],[ue,1.14]]),(n,s,r)=>.07+Rc(.9,-.44,15,.012)(n,s,r),{rim:.14,nu:90}),i.ball(.062,t,0,.226,-.1,[1,.95,1],3),i.add(new vn(.036,.013,8,18),Ln(t,-.35),0,.193,-.085,ue/2-.42),Ce(i,t,[[0,.25,-.1],[.03,.3,-.12],[.05,.3,-.16]],[.024,.016,0],.7,8)},19(i,t,e){Re(i,t,Ke([[0,1.25],[.98,1.25],[1.12,1.5],[1.24,1.8],[1.35,1.74],[1.46,1.42],[1.7,1.42],[1.9,1.95],[ue,2.14]]),(n,s,r,a)=>.1+Math.sin(a*16)*.008,{from:Ke([[0,1.25],[.98,1.25],[1.3,1.08],[ue,1]]),rim:.2,nu:80});for(let[n,s]of[[.09,0],[.045,1],[0,.4]]){let r=Math.sqrt(1-(n/Mn)**2)*Mn*1.012;Ce(i,t,[[r*.92,r*.42,n],[r*.55,r*.82,n+.01],[-.02,r*.97,n+.02],[-r*.6,r*.78,n+.015-s*.01]],[.007,.008,.007,.002],.6,16,5)}W0(i,e)},20(i,t,e){W0(i,e)},21(i,t){Re(i,t,Ke([[0,1],[.7,1.05],[1,1.55],[1.2,1.95],[ue,2.15]]),()=>.36,{rim:.5});for(let e=0;e<130;e++){let n=1-(e+.5)/130*1.62,s=e*2.39996,r=Math.sqrt(Math.max(0,1-n*n)),a=Math.cos(s)*r,o=Math.sin(s)*r;a>.3&&n<.48&&Math.abs(o)<.86||n<-.35&&a>-.1||i.ball(.05,e%3?t:Ln(t,.05),o*.272,n*.262+.012,a*.262,1,1)}},22(i,t){Re(i,t,Ke([[0,1.05],[.5,1.05],[.9,1.15],[1.12,1.62],[1.24,1.98],[1.35,1.8],[1.47,1.46],[1.72,1.46],[1.9,1.95],[2.5,2.15],[ue,2.26]]),(e,n,s)=>.075+se(.1,.9,n)*.09-.05*Ii(e-.34,.05)*se(.1,.4,s),{nu:72});for(let[e,n]of[[-.86,1.36],[-.56,1.34],[-.26,1.27],[.04,1.16]])Ce(i,t,[Mt(.34,.52,1.09),Mt(.3+e*.35,.78,1.18),Mt(e+.12,1.02,1.18),Mt(e-.1,n,1.05)],[.026,.05,.048,0],.5,12);Ce(i,t,[Mt(.36,.52,1.09),Mt(.58,.8,1.16),Mt(.8,1.08,1.12),Mt(.94,1.4,1.04)],[.026,.05,.04,0],.5,12)},23(i,t){Re(i,t,Ke([[0,1],[.36,1.02],[.66,1.3],[.9,2.86],[ue,2.95]]),(e,n,s,r)=>.09+Math.sin(r*15)*.007-.04*Ii(e,.05)*se(-.2,.3,s),{fall:e=>1-.1*se(0,.8,e)+.42*Math.max(0,e-.78)**1.5,rim:.16,nu:96,nv:30}),Nu(i,t)},24(i,t){Re(i,t,Ke([[0,1.31],[.66,1.33],[.8,1.42],[.93,3.3],[1.16,3.2],[1.42,2.74],[1.75,2.74],[2.1,3.5],[ue,3.62]]),(e,n,s,r,a)=>.09+Math.sin(r*28)*.006*se(.4,1,a),{fall:e=>1-.05*se(0,2,e),rim:.1,nu:112,nv:34})},25(i,t){Re(i,Ln(t,-.12),Ke([[0,1],[.6,1.1],[.84,2.6],[1.4,2.7],[2,3],[ue,3.05]]),()=>.05,{fall:()=>1,rim:.1}),Re(i,t,Ke([[0,1],[.46,1.04],[.7,1.4],[.86,2],[ue,2.3]]),(e,n,s)=>.1+.05*se(.2,.9,n)-.05*Ii(e-.26,.05)*se(-.1,.4,s),{nu:72});for(let e=-7;e<=7;e++){let n=ue+e*.335,s=Math.abs(e),r=Math.sign(e)||1,a=Math.sin(n),o=Math.cos(n),c=s>5?1.06:1,l=(h,u,f)=>[a*Mn*u*c+o*f*r,h,o*Mn*u*.96*c-a*f*r];Ce(i,e%2?t:Ln(t,.05),[Mt(n,s>6?.95:1.15,1.1),l(-.02,1.13,.02),l(-.13,1.08,-.026),l(-.24,1.2,.028),l(-.34+s*.004,1.04,-.03)],[.045,.062,.066,.06,.004],.62,18)}Ce(i,t,[Mt(.26,.55,1.1),Mt(-.12,.76,1.23),Mt(-.55,1.05,1.22),Mt(-.86,1.42,1.17)],[.03,.062,.055,.03],.5),Ce(i,t,[Mt(.28,.55,1.1),Mt(.55,.8,1.2),Mt(.8,1.12,1.18),Mt(.94,1.5,1.15)],[.03,.055,.05,.03],.5)},26(i,t){Re(i,t,Ke([[0,1.05],[.6,1.1],[.9,1.7],[1.05,2.4],[ue,2.75]]),()=>.13,{fall:()=>1.04,rim:.2});for(let e=0;e<150;e++){let n=1.02-e/150*2.05,s=e*2.39996,r=n>0?Math.sqrt(Math.max(0,1-n*n)):1+.12*se(0,-.8,n),a=Math.cos(s)*r,o=Math.sin(s)*r;a>.52&&n<.42||n<-.4&&a>.42||i.ball(.04,e%3?t:Ln(t,.06),o*.226,n*.226+.006,a*.22,1,1)}},27(i,t){Re(i,t,Ke([[0,.98],[.5,1],[.8,1.2],[.98,3.1],[1.16,3.04],[1.42,2.72],[1.75,2.72],[2.1,3.36],[ue,3.5]]),(e,n,s,r,a)=>.07+Math.sin(r*22)*.006*se(1,1.5,a),{fall:e=>1-.04*e,rim:.12,nu:100,nv:32}),xs(e=>{for(let[n,s]of[[.12,.72],[.5,.94]])Ce(i,t,[Mt(e*n,s,1.06),Mt(e*(n+.62),s+.04,1.15),Mt(e*(n+1.45),s+.12,1.17),Mt(e*2.55,1.12,1.15),Mt(ue,1.22,1.11)],[.024,.045,.045,.036,.02],.5,18);Ce(i,t,[Mt(e*.62,.95,1.05),Mt(e*.86,1.3,1.13),Mt(e*.92,1.75,1.1),[e*.15,-.16,.115]],[.012,.024,.02,0],.6)}),G0(i,0,.066,-.236,1,"#c98f8a")},28(i,t){Re(i,t,ka,(e,n,s)=>.06+.03*se(.3,.9,n)+Rc(.72,-.69,24,.009)(e,n,s),{nu:100,nv:28});for(let e of[-1,0,1])Ce(i,e?Ln(t,.05):t,[[e*.012,.15,-.165],[e*.03,.235,-.265],[e*.046,.15,-.352],[e*.05,-.03,-.355],[e*.03,-.2+Math.abs(e)*.04,-.3]],[.03,.055,.066,.056,0],.85,20,10);i.add(new vn(.036,.015,8,20),"#c98f8a",0,.172,-.182,.8),Dv(i,t)},29(i,t){Re(i,t,ka,(e,n,s)=>.07-.05*Ii(e,.045)*se(-1,-.6,n+s*0)+.02*se(.3,.9,n),{nu:80}),V0(i,t),xs(e=>{i.add(new vn(.03,.013,8,18),"#8fa58c",e*.196,.098,-.05,0,ue/2,0);for(let n of[-1,1])Ce(i,n>0?t:Ln(t,.05),[[e*.19,.1,-.05+n*.01],[e*.285,.1,-.05+n*.022],[e*.325,-.05,-.04+n*.03],[e*.292,-.26+n*.02,-.01+n*.02]],[.026,.05,.056,0],.8,18)})},30(i,t){Re(i,t,ka,(e,n)=>.07+.02*se(.3,.9,n),{nu:80}),V0(i,t),xs(e=>{i.ball(.07,t,e*.142,.2,-.03,[1,.95,1],3),i.add(new vn(.05,.02,8,22),Ln(t,.06),e*.15,.212,-.03,ue/2,e*-.62,0),i.add(new vn(.047,.012,8,20),"#d9a395",e*.112,.158,-.026,ue/2,e*-.62,0)})},31(i,t){Re(i,t,Ke([[0,.98],[.5,1.02],[.9,1.3],[1.1,1.72],[1.5,1.9],[2,2.05],[ue,2.05]]),(e,n,s)=>.08-.055*Ii(e,.045)+Math.sin(s*22)*.006*se(.1,.4,Math.abs(e)),{nu:88}),xs(e=>{for(let n=0;n<8;n++){let s=n/7,r=e*(.186-s*.05),a=-.06-s*.31,o=.05+Math.min(1,s*2)*.085,c=.036-s*.009;for(let l of[-1,1])i.add(new fn(c,12,9),(n+(l>0))%2?t:Ln(t,.07),r+l*c*.42,a-(l>0?.02:0),o,0,0,l*.62,[.72,1.12,.8])}i.ball(.02,"#c98f8a",e*.134,-.392,.135,[1.1,.8,1.1],2),Ce(i,t,[[e*.134,-.39,.135],[e*.132,-.425,.137],[e*.13,-.46,.133]],[.014,.024,0],.8,8)}),Nu(i,t,1.14)},32(i,t){Re(i,t,ka,(e,n,s)=>.06+.03*se(.3,.9,n)+Rc(-.02,-1,26,.008)(e,n,s)-.05*Ii(e-.3,.045)*se(.05,.4,s),{nu:100,nv:28}),i.ball(.08,t,0,-.02,-.245,[1.08,1,.8],3),i.add(new vn(.052,.026,10,26),Ln(t,.06),0,-.02,-.276,.05),i.ball(.03,Ln(t,-.12),0,-.02,-.29,[1,1,.6],2),G0(i,0,.056,-.232,.62,"#5d6b86")},33(i,t){Re(i,t,ka,(n,s,r)=>.075+.04*se(.2,.9,s)+Rc(.3,-.95,16,.012)(n,s,r),{nu:88,nv:26}),Nu(i,t),Ce(i,t,[Mt(ue,1.95,1.04),[0,-.06,-.235],[.01,.06,-.262],[0,.17,-.205]],[.03,.062,.07,.05],.7,16,12);for(let[n,s,r]of[[-.075,.27,-.15],[-.03,.31,-.17],[.025,.315,-.175],[.075,.275,-.15],[.1,.22,-.16]])Ce(i,t,[[n*.2,.14,-.215],[n*.6,(s+.17)/2+.02,-.225],[n,s,r]],[.024,.026,0],.6,10);let e="#b9835a";xs(n=>{i.at(0,0,0,0,()=>{i.rbox(.03,.15,.032,.014,e,n*.045,.05,-.31,0,0,n*.1);for(let s=0;s<5;s++)Ce(i,e,[[n*.045,.108-s*.03,-.31],[n*.088,.108-s*.03,-.282],[n*.094,.108-s*.03,-.232]],[.0085,.0085,.004],1,7,6)})}),i.cyl(.012,.012,.1,Ln(e,-.2),0,.05,-.312,10)}},V0=(i,t)=>{for(let[e,n]of[[-.62,-.05],[-.37,-.03],[-.12,0],[.13,0],[.38,.03],[.62,.05]])Ce(i,t,[Mt(e*.5,.45,1.09),Mt(e*.9,.82,1.18),Mt(e,1.12,1.16),Mt(e+n,1.34,1.05)],[.026,.05,.044,.004],.5,12)},Dv=(i,t)=>xs(e=>Ce(i,t,[Mt(e*.72,.95,1.04),Mt(e*.95,1.25,1.1),Mt(e*1.02,1.62,1.08),Mt(e*.98,1.98,1.03)],[.008,.02,.016,0],.55));function G0(i,t,e,n,s,r){xs(a=>{i.add(new Ri(.042*s,.085*s,14),r,t+a*.045*s,e,n,0,0,a*ue/2,[1,1,.5]),i.box(.022*s,.085*s,.008*s,Ln(r,-.12),t+a*.022*s,e-.05*s,n-.002,0,0,a*.32)}),i.ball(.019*s,Ln(r,-.12),t,e,n-.006*s,[.9,1.1,.9],2)}function W0(i,t){i.at(0,0,0,-.42,()=>i.add(new fn(.036,16,10),Br(t,"#ffffff",.5),0,Math.cos(.62)*Mn*.955,Math.sin(.62)*Mn*.965,.62,0,0,[1.3,.14,.75]))}function Uv(i,t,e,n){let s=Mn,r=n&&Z0(t),a=(f,d,m,x,g,p)=>{let v=new fn(1,30,16,d,m,0,x),M=v.attributes.position,_=v.attributes.uv;for(let I=0;I<M.count;I++){let T=_.getX(I),A=p?9:Math.min(T,1-T)*m/.42,P=_.getY(I)*x/.34,S=Math.sqrt(Math.max(0,Math.min(1,A,P))),b=s*(.97+(f-.97)*S);M.setXYZ(I,M.getX(I)*b,M.getY(I)*b,M.getZ(I)*b)}v.computeVertexNormals(),i.add(v,e,0,0,0,g)},o=(f,d,m,x,g,p=0)=>a(f/s,0,Math.PI*2,g,p,!0),c=(f,d,m)=>a(d,Math.PI/2+m,Math.PI*2-m*2,f,0),l=(f,d=1.08,m=.9)=>{r?(c(1.66,Math.min(d,1.065),1.16),c(2.06,1.045,1.86)):c(f,d,m)},h=(f,d=.05,m=0)=>{for(let x of[-1,1])i.ball(d,e,x*.163,.045-f*.5+m,.112,[.62,1+f*9,.85],2)},u=f=>{for(let[d,m,x,g,p,v,M]of f)i.add(new fn(g,14,10),e,d,m,x,0,d*3.2,M||0,[p,v,.5])};if(t===6){o(s*1.055,0,7,0,1.12,-.12),l(2,1.05,1.1);return}if(o(s*1.085,0,7,0,1.2,0),t===0&&(l(2.05),u([[-.09,.115,.15,.062,1.2,.75,.25],[0,.118,.172,.062,1.2,.75],[.09,.115,.15,.062,1.2,.75,-.25]])),t===1&&(l(2.05),u([[.06,.125,.155,.098,1.2,.62,-.3],[-.11,.118,.138,.066,.95,.85,.5]])),t===2&&(l(2.35,1.1,.86),h(.13,.058),u([[-.095,.1,.152,.062,1.1,.95],[0,.1,.176,.066,1.15,.95],[.095,.1,.152,.062,1.1,.95]])),t===3&&(l(2.3,1.1,.86),i.ball(.185,e,0,-.17,-.085,[1.04,1.25,.62],3),h(.19,.056),u([[.078,.122,.152,.086,1.15,.72,-.4],[-.09,.12,.148,.076,1.1,.78,.45]])),t===4&&(l(2.05),i.ball(.095,e,0,.222,-.05,1,3),i.add(new vn(.052,.016,8,18),"#d9a395",0,.172,-.04,1.35),u([[.07,.135,.15,.08,1.2,.5,-.35],[-.07,.135,.15,.08,1.2,.5,.35]])),t===5&&(l(2.05),i.ball(.05,e,0,.09,-.225,1,2),i.ball(.085,e,0,-.06,-.275,[.75,1.9,.7],3),i.ball(.024,"#8fa58c",0,.09,-.212,[1.6,1.6,1],2),u([[-.1,.112,.146,.058,1.1,.8,.2],[-.03,.115,.17,.056,1.1,.8],[.045,.115,.17,.056,1.1,.8],[.11,.112,.142,.056,1.1,.8,-.2]])),t===8&&(l(2.05),i.add(new fn(.13,22,14),e,0,.128,.052,-.4,0,0,[1.18,.62,1.12]),i.add(new fn(.075,18,12),e,.02,.176,.118,-.35,0,-.1,[1.5,.66,.85])),t===9){l(2.05);for(let[f,d,m]of[[-.3,.6,.72],[.02,.64,.78],[.34,.6,.7],[-.5,.78,.26],[-.14,.92,.36],[.2,.92,.34],[.52,.78,.24],[-.28,.92,-.16],[.08,.98,-.1],[.4,.88,-.2],[0,.82,-.55]]){let x=Math.hypot(f,d,m),g=.212/x;i.add(new Ri(.066,.092,12),e,f*g,d*g,m*g,Math.atan2(m*.8,d),0,-Math.asin(f/x))}}if(t===10&&(l(2.1),u([[.088,.122,.142,.078,1.3,.68,-.62],[-.088,.122,.142,.078,1.3,.68,.62]])),t===7){l(2.1,1.05);for(let f=0;f<40;f++){let d=f/40,m=f*2.4,x=1-d*1.4,g=Math.sqrt(Math.max(0,1-x*x)),p=Math.cos(m)*g,v=Math.sin(m)*g;p>.42&&x<.5||i.ball(.054,e,v*.198,x*.198+.01,p*.198,1,1)}}}var Y0=(i,t)=>i>10?[16,21,23,24,25,26,27,31].includes(i)&&!(t&&i===16):i!==6&&!(t&&Z0(i)),Z0=i=>i<2||i===6||i>7,J0=(i,t,e,n,s)=>H0[t]?H0[t](i,e,s,n):Uv(i,t,e,n);var Ic="#59627a",K0="#6d7690",Hr="#343b4b",Q0="#4b5367",Vr="#fdfbf5",ku="#b98a84",Pc="#c8a96c",j0="#8c4a4b",Cc=(i,t,e)=>(e=Math.max(0,Math.min(1,(e-i)/(t-i))),e*e*(3-2*e)),Ys=(i,t,e)=>i+(t-i)*e,Nv=[[-.095,.17,.143],[-.03,.167,.139],[.05,.157,.131],[.12,.153,.129],[.2,.162,.132],[.27,.172,.127],[.315,.172,.112],[.345,.145,.092],[.372,.092,.076],[.385,.062,.062]],kv=[[-.095,.166,.141],[-.03,.158,.136],[.05,.142,.126],[.12,.136,.122],[.2,.146,.13],[.27,.155,.123],[.315,.154,.108],[.345,.128,.088],[.372,.086,.073],[.385,.06,.06]],Ou=(i,t)=>{let e=new Le;return e.setAttribute("position",new Jt(i,3)),e.setIndex(t),e.computeVertexNormals(),e},Gr=(i,t)=>{let e=1;for(;e<i.length-1&&i[e][0]<t;)e++;let n=i[e-1],s=i[e],r=Math.max(0,Math.min(1,(t-n[0])/(s[0]-n[0])));return[Ys(n[1],s[1],r),Ys(n[2],s[2],r)]};function Lc(i,t=()=>1,e=36){let n=[],s=[];for(let[r,a,o,c=0]of i)for(let l=0;l<e;l++){let h=l/e*2*Math.PI,u=t(h);n.push(Math.sin(h)*a*u,r,Math.cos(h)*o*u+c)}for(let r=0;r<i.length-1;r++)for(let a=0;a<e;a++){let o=r*e+a,c=r*e+(a+1)%e;s.push(o,c,o+e,c,c+e,o+e)}return Ou(n,s)}function Qn(i,t,e,n,s,r,a,o,c=12,l=.0015){let h=[0,.1,.5,.9,1],u=[],f=[],d=h.length;for(let m=0;m<=c;m++){let x=Ys(n,s,m/c),[g,p]=Gr(e,x),v=r(x),M=a(x);h.forEach((_,I)=>{let T=Math.max(-g*.97,Math.min(g*.97,Ys(v,M,_))),A=p*Math.sqrt(1-(T/g)**2),P=Math.hypot(T/g/g,A/p/p),S=l+(I%(d-1)&&m%c?o:0);u.push(T+T/g/g/P*S,x,A+A/p/p/P*S)})}for(let m=0;m<c;m++)for(let x=0;x<d-1;x++){let g=m*d+x;f.push(g,g+1,g+d,g+1,g+d+1,g+d)}i.add(Ou(u,f),t)}function Ov(i,t,e,n,s,r,a=22){let o=[],c=[],l=[[n,0],[n+.004,r],[(n+s)/2,r],[s-.003,r*.9],[s,0]],h=a+1;for(let[u,f]of l){let[d,m]=Gr(e,u);for(let x=0;x<=a;x++){let g=Math.PI*(.44+1.12*x/a);o.push(Math.sin(g)*(d+.001+f),u,Math.cos(g)*(m+.001+f))}}for(let u=0;u<l.length-1;u++)for(let f=0;f<a;f++){let d=u*h+f;c.push(d,d+1,d+h,d+1,d+h+1,d+h)}i.add(Ou(o,c),t)}function tp(i,t){let e=t?Nv:kv,n=.16,s=.372,r=o=>(t?.05:.054)*Math.max(0,(o-n)/(.355-n))**.85;i.add(Lc(e),Ic);for(let o of[1,-1])i.sph(.0505,Ic,o*(t?.168:.15),.302,0,1,18,12);Qn(i,Vr,e,n,s,o=>-r(o)-.004,r,.002,14);let a=o=>o<.276?Ys(.005,t?.056:.05,Math.max(0,(o-n)/(.276-n))**.75):o<.286?.018:Ys(.038,.026,Cc(.29,s,o));for(let o of[1,-1]){let c=h=>o*(r(h)-.002),l=h=>o*(r(h)+a(h));Qn(i,K0,e,n-.004,s,o>0?c:l,o>0?l:c,.0095,30)}Qn(i,Hr,e,-.094,n,()=>-.001,()=>.005,.0018,10);for(let o of t?[n-.012,n-.082]:[n-.014])i.cyl(.0085,.0085,.006,Pc,.013,o,Gr(e,o)[1]+.003,12,Math.PI/2);for(let o of[1,-1])Qn(i,Hr,e,.004,.026,()=>o*.104-.026,()=>o*.104+.026,.004,3);if(t){let o=l=>Math.min(r(l)-.001,Ys(.026,.0135,Cc(.17,.33,l)));Qn(i,j0,e,n+.004,.332,l=>-o(l),o,.0065,12);for(let l of[.212,.252,.292])Qn(i,"#c79a8c",e,l,l+.007,h=>-o(h)*.94,h=>o(h)*.94,.0075,2,.004);let[,c]=Gr(e,.336);i.add(new _n(.021,.0135,.03,4,1,!1,Math.PI/4),j0,0,.342,c+.002,-.5,0,0,[1,1,.75]);for(let l of[1,-1])i.rbox(.06,.03,.014,.006,Vr,l*.041,.352,.086,l*.5,-.78,l*-.5);Qn(i,Vr,e,.226,.25,l=>.084+(l-.226)*.1,l=>.118-(l-.226)*.75,.006,3),Qn(i,Hr,e,.217,.227,()=>.08,()=>.121,.0045,2)}else{for(let d of[1,-1])i.rbox(.05,.03,.014,.006,Vr,d*.04,.36,.07,d*.55,-.85,d*-.4);let[,o]=Gr(e,.33);i.ball(.015,ku,0,.336,o+.008,[1,1.1,.8],2);for(let d of[1,-1])i.sph(.026,ku,d*.031,.342,o+.003,[1.25,.72,.5],16,10),Qn(i,ku,e,d>0?.222:.24,.33,m=>d*.009-.011+(m-.33)*d*-.12,m=>d*.009+.011+(m-.33)*d*-.12,.007,8);let c=.08,l=.252,[h,u]=Gr(e,l),f=u*Math.sqrt(1-(c/h)**2)+.012;i.ball(.0125,Pc,c,l,f,[1,1,.6],2);for(let d=0;d<5;d++)i.ball(.0075,"#f6efe2",c+Math.cos(d*1.2566)*.0145,l+Math.sin(d*1.2566)*.0145,f-.002,[1,1,.6],1)}Ov(i,K0,e,.334,.376,.007),i.at(0,0,0,Math.PI,()=>{Qn(i,Hr,e,-.095,.34,()=>-.0022,()=>.0022,.0012,22);for(let o of[1,-1]){let c=l=>o*(.062+.05*Cc(.13,.31,l)+.018*Cc(.13,-.09,l));Qn(i,Hr,e,0,.312,l=>c(l)-.0018,l=>c(l)+.0018,.001,18),Qn(i,Hr,e,-.095,.004,l=>c(l)-.0042,l=>c(l)+.0042,.0016,6)}}),i.cyl(.058,.066,.05,Vr,0,.384,0,18)}var ep=i=>{i.add(new yn(.0495,.13,5,14),Ic,0,-.08,0)};function np(i,t,e){i.add(Lc([[-.13,.0475,.0475],[-.1,.047,.047],[-.03,.045,.045],[.02,.042,.042],[.045,.024,.024]],void 0,16),Ic),i.cyl(.0445,.0445,.022,Vr,0,-.133,0,16);for(let n=0;n<3;n++)i.ball(.0055,Pc,0,-.112+n*.016,-.046,1,1);i.ball(.046,t,0,-.17,0,1,2),e&&(i.cyl(.042,.042,.012,Pc,0,-.149,0,18),i.cyl(.015,.015,.01,"#fdf8ea",.044,-.15,0,14,0,0,Math.PI/2))}var ip=i=>1+.07*Math.exp(-((Math.min(i,2*Math.PI-i)/.2)**2))+.04*Math.exp(-(((i-Math.PI)/.2)**2)),sp=i=>{i.add(Lc([[-.305,.036,.038],[-.285,.054,.056],[-.262,.0595,.0615],[-.2,.0625,.0655],[-.05,.072,.074],[.02,.066,.07],[.06,.03,.035]],ip,28),Q0)};function rp(i,t){i.add(Lc([[-.262,.055,.064,.004],[-.2,.054,.06],[-.08,.0565,.0592],[0,.0588,.0608],[.018,.0565,.0585],[.045,.034,.036]],ip,28),Q0);let e=t?"#3a251c":"#2a2430";i.rbox(.082,.05,.13,.024,e,0,-.287,.02),i.sph(.045,e,0,-.298,.088,[.92,t?.62:.5,1.15],16,10),i.rbox(.086,.016,t?.2:.12,.008,"#1d1512",0,t?-.314:-.315,t?.038:.078),t?i.rbox(.05,.006,.05,.003,"#5a3d30",0,-.262,.052,0,.32):i.rbox(.034,.03,.034,.008,"#1d1512",0,-.306,-.034)}var Fv=i=>new Gn({transparent:!0,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2,map:Ci(256,200,t=>{t.lineCap=t.lineJoin="round",i(t)})}),Va="#3d2f29",ti=(i,t,e,n=11,s=1.25)=>{i.fillStyle=Va,i.beginPath(),i.ellipse(t,e,n,n*s,0,0,7),i.fill(),i.fillStyle="#fff",i.beginPath(),i.arc(t+n*.3,e-n*.45,n*.32,0,7),i.fill()},Ki=(i,t,e,n,s,r,a=5,o=Va)=>{i.strokeStyle=o,i.lineWidth=a,i.beginPath(),i.arc(t,e,n,s,r),i.stroke()},ei=(i,t,e=5,n=Va)=>{i.strokeStyle=n,i.lineWidth=e,i.beginPath(),i.moveTo(t[0],t[1]);for(let s=2;s<t.length;s+=2)i.lineTo(t[s],t[s+1]);i.stroke()},Ba=Va,Bu=!1,ys=(i,t="rgba(232,130,120,.42)")=>{i.globalAlpha=Bu?.45:1,i.fillStyle=t;for(let e of[52,204])i.beginPath(),i.ellipse(e,122,19,12,0,0,7),i.fill();i.globalAlpha=1},zv=i=>{ei(i,[62,68,82,62,100,66],8),ei(i,[194,68,174,62,156,66],8)},Bv={work:i=>{ys(i),ti(i,82,92),ti(i,174,92),Ki(i,128,118,9,.3,2.84,4)},fun:i=>{ys(i,"rgba(236,120,120,.55)"),Ki(i,82,100,14,3.5,5.92,6),Ki(i,174,100,14,3.5,5.92,6),i.fillStyle="#a8433d",i.beginPath(),i.arc(128,118,15,0,Math.PI),i.fill()},sleep:i=>{ys(i),Ki(i,82,90,14,.4,2.74,5),Ki(i,174,90,14,.4,2.74,5),i.fillStyle="#b06a5c",i.beginPath(),i.ellipse(128,124,7,9,0,0,7),i.fill()},shock:i=>{for(let t of[80,176])i.fillStyle="#fff",i.beginPath(),i.arc(t,90,21,0,7),i.fill(),Ki(i,t,90,21,0,7,4),i.fillStyle=Va,i.beginPath(),i.arc(t,90,6,0,7),i.fill();i.fillStyle="#7d3a34",i.beginPath(),i.ellipse(128,134,11,15,0,0,7),i.fill()},sad:i=>{ys(i),ti(i,82,98,10,1),ti(i,174,98,10,1),ei(i,[60,80,96,70]),ei(i,[196,80,160,70]),Ki(i,128,140,13,3.6,5.8,5),i.fillStyle="#9fd0e6",i.beginPath(),i.ellipse(64,122,7,11,0,0,7),i.fill()},angry:i=>{ys(i,"rgba(226,90,70,.5)"),ti(i,82,96),ti(i,174,96),ei(i,[58,66,102,82],8),ei(i,[198,66,154,82],8),Ki(i,128,142,14,3.5,5.92,6)},smug:i=>{ys(i),ti(i,90,94,9,1),ti(i,182,94,9,1),ei(i,[66,74,100,72],5),ei(i,[160,72,194,74],5),i.fillStyle="#a8433d",i.beginPath(),i.ellipse(134,126,6,7,0,0,7),i.fill()},boss:i=>{ys(i,"rgba(220,130,110,.35)"),ti(i,82,94,9,1.1),ti(i,174,94,9,1.1),ei(i,[60,72,102,74],8,Ba),ei(i,[196,72,154,74],8,Ba),Ki(i,128,122,11,.4,2.74,5)},bossAngry:i=>{ys(i,"rgba(226,80,60,.55)"),ti(i,82,98,9,1.1),ti(i,174,98,9,1.1),ei(i,[56,64,104,84],10,Ba),ei(i,[200,64,152,84],10,Ba),i.fillStyle="#7d2f2a",i.beginPath(),i.ellipse(128,136,17,12,0,0,7),i.fill(),i.fillStyle="#fff",i.fillRect(115,126,26,5)}},ap,op,Fu={},Hu=new fn(Mn*1.012,22,16,Math.PI/2-.92,1.84,.92,1.42),Hv=["#f6d7bd","#f2cdb0","#eac19f","#f8dfca"],Dn={};function Vv(){let i=t=>{let e=new Fe;return t(e),e.geo()};Dn.phone=i(t=>{t.rbox(.075,.14,.012,.008,"#3a3f4a",0,0,0),t.box(.063,.12,.004,"#a8dcef",0,0,-.008)}),Dn.bag=i(t=>{t.rbox(.13,.17,.06,.028,"#e9a13f",0,0,0),t.box(.1,.05,.064,"#fdf3dc",0,.01,0),t.box(.13,.014,.03,"#d98a2d",0,.085,0)}),Dn.cup=i(t=>{t.cyl(.036,.03,.08,"#fdf8ee",0,0,0,14),t.cyl(.03,.03,.004,"#7b4f34",0,.039,0,12)}),Dn.cake=i(t=>{t.cyl(.07,.06,.01,"#fffdf7",0,0,0,16),t.rbox(.06,.05,.06,.012,"#f6c9cf",0,.03,0),t.ball(.014,"#d2453f",0,.064,0)}),Dn.paper=i(t=>{t.box(.21,.016,.29,"#fdfcf8",0,0,0),t.box(.15,.002,.012,"#a9b0ab",0,.01,-.09),t.box(.15,.002,.012,"#a9b0ab",0,.01,-.06),t.box(.11,.002,.012,"#a9b0ab",-.02,.01,-.03)}),Dn.phones=i(t=>{t.add(new vn(Mn*1.13,.016,8,24,Math.PI),"#8f7fae",0,0,0);for(let e of[-1,1])t.cyl(.062,.062,.05,"#b6a6d2",e*Mn*1.08,-.005,0,18,0,0,Math.PI/2)})}var Gv={type:{lean:.16,hp:.1,l:[-1.12,.1,-.42],r:[-1.12,-.1,-.42]},phone:{lean:.04,hp:.42,l:[-.62,.05,-1.3],r:[-.75,-.3,-1.65]},snack:{lean:-.06,hp:-.04,l:[-.75,.28,-1.2],r:[-1.15,-.2,-1.75]},shop:{lean:.34,hp:0,hr:.1,l:[-1.25,.3,-1.6],r:[-1.2,-.1,-.3]},video:{lean:-.3,hp:.16,l:[-2.7,.75,-2.1],r:[-2.7,-.75,-2.1],th:-1.25,sh:.55},nap:{lean:.98,hp:-.3,hr:.75,hy:.5,l:[-1.9,.55,-.9],r:[-1.9,-.55,-.9],z:.05},chat:{lean:0,hp:0,l:[-.5,.35,-1.2],r:[-.8,-.4,-1.3]},hide:{lean:.2,hp:-.12,l:[-1.15,.12,-.5],r:[-1.15,-.12,-.5]},scold:{lean:.22,hp:.5,l:[-.55,.05,-.75],r:[-.55,-.05,-.75]},huff:{lean:-.1,hp:-.1,l:[-.75,-.3,-1.75],r:[-.85,.3,-1.7]},stand:{lean:0,hp:0,l:[.05,.14,-.15],r:[.05,-.14,-.15]},walk:{lean:.08,hp:0,l:[0,.16,-.5],r:[0,-.16,-.5]},sneak:{lean:.62,hp:-.4,l:[-1.25,.35,-1.5],r:[-1.25,-.35,-1.5],th:-1.05,sh:1.35,y:.43},grab:{lean:.22,hp:-.06,l:[.5,.4,-.6],r:[-1.62,.05,-.05]},wag:{lean:.1,hp:.12,l:[.35,.55,-1.5],r:[-1.35,-.1,-1.1]},eat:{lean:0,hp:.05,l:[-.8,.15,-1.15],r:[-1.1,-.15,-1.7]},sip:{lean:-.05,hp:-.1,l:[.05,.14,-.2],r:[-1.2,-.1,-1.7]},proud:{lean:-.02,hp:0,l:[.68,-.03,0,-.9],r:[.68,.03,0,.9]},gaze:{lean:-.06,hp:-.14,l:[.55,.12,-.75],r:[.55,-.12,-.75]},carry:{lean:0,hp:0,l:[-.6,.1,-1.25],r:[-.6,-.1,-1.25]},cheer:{lean:-.1,hp:-.2,l:[-2.7,.35,-.3],r:[-2.7,-.35,-.3]}},Wv={phone:"phone",snack:"snack",shop:"shop",video:"video",nap:"nap",chat:"chat",dessert:"eat",coffee:"sip",gaze:"gaze"},zu=(i,t)=>Object.fromEntries(Object.entries(Bv).filter(([e])=>e.startsWith("boss")===t).map(([e,n])=>[e,Fv(s=>{Bu=i,n(s),Bu=!1,i&&["work","fun","sleep"].includes(e)&&zv(s)})]));function cp(i,t,e){var n;return i?(Ba=Br(Oa[e],"#7d736b",.35),Fu[n=`${e}${t}`]||(Fu[n]=zu(t,!0))):t?op||(op=zu(!0,!1)):ap||(ap=zu(!1,!1))}function lp(i,t,{m:e,h:n,c:s,g:r}){if(i.sph(Mn,t,0,0,0,[1,.96,.96],24,16),!Y0(n,e))for(let a of[-1,1])i.ball(.036,t,a*.196,-.02,.005,[.6,1,.8]);if(i.ball(.014,"#e2a78c",0,-.012,.198,1,1),J0(i,n,Oa[s],e,t),r){for(let a of[-.073,.073])i.add(new vn(.047,.007,6,20),"#4a4039",a,.012,.196,0,a*3);i.box(.05,.008,.008,"#4a4039",0,.018,.21)}}var hp=i=>i==="boss"?"#f0cbaa":Hv[qs(i)%4];function up(i,t){let e=new un,n=new Fe,s=cp(i==="boss",t.m,t.c);lp(n,hp(i),{...t,g:!1});let r=n.mesh(Wn,!1,!1),a=new ae(Hu,s.work||s.boss);return a.scale.set(1,.96,.96),e.add(r,a),e.dispose=()=>r.geometry.dispose(),e}var Ha=class{constructor(t,e={},n=t==="boss"){let s=!!e.m,r=e.c??za(t,s).c;this.faces=cp(n,s,r),Dn.phone||Vv(),this.id=t,this.boss=n,this.root=new un,this.t=qs(t)%100/10,this.cur=null,this.px=null;let a=qs(t),o=hp(t),c=["#b7c6d3","#eceff0","#bccabb"][a%3],l=s?c:"#3b3a40",h=s?c:"#fbf8f2",u=s?"#3f434e":"#2f2e34",f="#fdfaf4",d=s?["#5d6b86","#8a5a50","#5f7360"][a%3]:["#b98a7d","#8fa58c","#8b93ad","#c4a06a"][a%4],m=(_,I,T,A)=>{let P=new un;return P.position.set(I,T,A),_.add(P),P},x=(_,I,T=!0)=>{let A=new Fe;I(A);let P=A.mesh(Wn,T,!0);return _.add(P),P};this.hip=m(this.root,0,.6,0);let g=n?s?1.18:1.06:s?1.1:1;x(this.hip,_=>{if(n){tp(_,s),_.cyl(.05,.05,.05,o,0,.41,0,12);return}if(_.add(new yn(.135,.17,5,16),l,0,.17,0,0,0,0,[1.08*g,1,.86*g]),_.add(new _n(s?.132:.128,s?.126:.14,.1,18),u,0,.01,0,0,0,0,s?[1.13*g,1,.91*g]:[g,1,g]),s){let I=(T,A,P)=>new _n(T,A,P,4,1,!1,Math.PI/4);_.add(new _n(.134,.134,.02,18),"#3a2f29",0,.062,0,0,0,0,[1.13*g,1,.92*g]),_.box(.032,.023,.008,"#c9b98f",0,.062,.136),_.add(I(.02,.034,.12),d,0,.206,.128,0,0,0,[1,1,.3]),_.add(I(.034,.002,.026),d,0,.133,.128,0,0,0,[1,1,.3]),_.add(I(.016,.02,.07),d,0,.298,.117,-.42,0,0,[1,1,.3]),_.add(I(.024,.017,.026),d,0,.337,.098,-.5,0,0,[1,1,.6]);for(let T of[-1,1])_.rbox(.064,.034,.016,.007,f,T*.043,.345,.089,T*.5,-.72,T*-.5)}else _.add(new Ri(.075,.2,3),f,0,.29,.075*g,Math.PI-.12,0,0,[1,1,.6]);_.cyl(.06,.07,.05,f,0,.375,0,14),_.cyl(.05,.05,.08,o,0,.4,0,12),s||(_.ball(.022,d,.026,.345,.108,[1.3,.9,.6]),_.ball(.022,d,-.026,.345,.108,[1.3,.9,.6]))}),this.neck=m(this.hip,0,.42,0),this.head=m(this.neck,0,.17,.01),this.skull=x(this.head,_=>lp(_,o,{m:s,h:e.h??za(t,s).h,c:r,g:e.g})),this.face=new ae(Hu,this.faces.work),this.face.scale.set(1,.96,.96),this.head.add(this.face);let p=_=>{let I=m(this.hip,_*.155*g,.31,0);x(I,P=>n?ep(P):P.add(new yn(.047,.13,4,10),h,0,-.08,0),!1);let T=m(I,0,-.17,0);x(T,P=>{if(n){np(P,o,_>0);return}P.add(new yn(.041,.11,4,10),h,0,-.065,0),P.ball(.047,o,0,-.165,0,1,2)},!1);let A=m(T,0,-.175,0);return{u:I,e:T,hand:A}};this.L=p(1),this.R=p(-1);let v=_=>{let I=m(this.root,_*.075*g,.6,0);x(I,A=>n?sp(A):A.add(new yn(.062*g,.2,4,10),u,0,-.13,0));let T=m(I,0,-.27,0);return x(T,A=>{if(n){rp(A,s);return}A.add(new yn(.052,.18,4,10),u,0,-.12,0),A.rbox(.09,.07,.17,.034,"#1f1e22",0,-.285,.035)}),{t:I,k:T}};this.l1=v(1),this.l2=v(-1);let M=(_,I,T,A,P,S=0,b=0)=>{let C=new ae(_,Wn);return C.position.set(T,A,P),C.rotation.set(S,b,0),C.visible=!1,I.add(C),C};this.pr={phone:M(Dn.phone,this.R.hand,0,-.05,.02,-2.9),snack:M(Dn.bag,this.L.hand,-.02,-.02,.05,1.9),coffee:M(Dn.cup,this.R.hand,0,-.03,.05,2.5),dessert:M(Dn.cake,this.L.hand,0,-.05,.03,1.75),video:M(Dn.phones,this.head,0,.03,0),paper:M(Dn.paper,this.hip,0,.17,.3,.12)},n&&this.root.scale.setScalar(1.1)}dispose(){this.root.traverse(t=>{t.isMesh&&t.geometry!==Hu&&!Object.values(Dn).includes(t.geometry)&&t.geometry.dispose()}),this.root.removeFromParent()}setFace(t){this.fk!==t&&(this.fk=t,this.face.material=this.faces[t])}update(t,e,n={}){this.t+=t;let s=this.t,r,a="work",o=e.state==="slack"?e.kind:null,c=e.sit;this.boss?(c=e.st==="sit",a=["scold","caught","chase","call","stare","lecture"].includes(e.st)||e.act>.3&&!(e.sorry>0)?"bossAngry":"boss",r=e.sorry>0?"scold":e.act>0&&e.st==="play"?"grab":e.act>0?"wag":c?"type":e.crouch?"sneak":e.v>.15?"walk":"proud"):o?(r=Wv[o],a=o==="nap"?"sleep":"fun"):e.state==="hide"?(r=c?"hide":"stand",a="shock"):e.state==="scold"?(r="scold",a="sad"):e.state==="print"&&!(e.huff>0)?r="carry":e.huff>0?(r="huff",a="angry"):(r=c?"type":e.v>.15?"walk":"stand",e.smug>0&&(a="smug"),e.sweat>0&&(a="sad"),e.coughT>0&&(e.coughT-=t,a="smug")),n.pose&&(r=n.pose),n.face&&(a=n.face),this.setFace(a);for(let M in this.pr)this.pr[M].visible=o===M;this.pr.paper.visible=!!e.paper;let l=Gv[r],h={lean:l.lean,hp:l.hp,hy:l.hy||0,hr:l.hr||0,l0:l.l[0],l1:l.l[1],l2:l.l[2],l3:l.l[3]||0,r3:l.r[3]||0,r0:l.r[0],r1:l.r[1],r2:l.r[2],tL:c?l.th??-1.5:l.th??0,sL:c?l.sh??1.45:l.sh??0,tR:0,sR:0,y:c?.5:l.y??.6,z:c?.12+(l.z||0):0};h.tR=h.tL,h.sR=h.sL;let u=Math.sin;if(r==="type"&&(h.l2+=u(s*13)*.1,h.r2+=u(s*11+1)*.1,h.hp+=u(s*.8)*.04),r==="phone"&&(h.r2+=u(s*3)*.03,h.hr=u(s*.7)*.1),r==="snack"||r==="eat"){let M=u(s*3.2)*.5+.5;h.r0=-.85-M*.55,h.r2=-1.2-M*.95,h.hp+=u(s*12)*.025}if(r==="sip"){let M=Math.max(0,u(s*1.4));h.r2-=M*.5,h.hp-=M*.2}if(r==="video"&&(h.hr=u(s*4)*.09,h.lean+=u(s*2)*.02),r==="nap"&&(h.lean+=u(s*1.8)*.022),r==="shop"&&(h.r1+=u(s*2.4)*.07),r==="chat"&&(h.r2+=u(s*5)*.28,h.r0+=u(s*3.1)*.2,h.hp=u(s*4)*.08),r==="wag"&&(h.r2+=u(s*12)*.3,h.hp+=u(s*6)*.05),(r==="stand"||r==="proud")&&(h.y+=u(s*2)*.004),r==="cheer"&&(h.l1+=u(s*9)*.2,h.r1-=u(s*9)*.2,h.y+=Math.abs(u(s*7))*.05),r==="scold"&&(h.hp+=u(s*3)*.04),r==="walk"||r==="sneak"&&e.v>.1){this.ph=(this.ph||0)+t*(r==="walk"?4+e.v*2.6:6.5);let M=u(this.ph),_=r==="walk"?.62:.4;h.tL+=M*_,h.tR-=M*_,h.sL+=Math.max(0,-M)*.7+.08,h.sR+=Math.max(0,M)*.7+.08,r==="walk"&&(h.l0-=M*.55,h.r0+=M*.55),h.y+=Math.abs(Math.cos(this.ph))*.022}e.paper&&r!=="huff"&&(h.l0=h.r0=-.62,h.l1=.08,h.r1=-.08,h.l2=h.r2=-1.2),r==="hide"&&!n.still&&(h.hr=u(s*40)*.03);let f=this.cur||(this.cur={...h}),d=Math.min(1,t*(e.state==="hide"||r==="grab"?22:r==="type"||r==="walk"?14:9));for(let M in h)f[M]+=(h[M]-f[M])*d;let m=e.head||0;this.hy=(this.hy||0)+(m-(this.hy||0))*Math.min(1,t*12);let x=o==="nap"?0:this.hy;this.hip.position.set(0,f.y,f.z),this.hip.rotation.set(f.lean,x*.35,0),this.neck.rotation.set(f.hp,f.hy+x*.65,f.hr),this.L.u.rotation.set(f.l0,0,f.l1),this.L.e.rotation.set(f.l2,0,f.l3),this.R.u.rotation.set(f.r0,0,f.r1),this.R.e.rotation.set(f.r2,0,f.r3),this.l1.t.position.set(this.l1.t.position.x,f.y,f.z),this.l2.t.position.set(this.l2.t.position.x,f.y,f.z),this.l1.t.rotation.x=f.tL,this.l1.k.rotation.x=f.sL,this.l2.t.rotation.x=f.tR,this.l2.k.rotation.x=f.sR,this.px===null&&(this.px=e.x,this.pz=e.z,this.yaw=e.yaw);let g=Math.hypot(e.x-this.px,e.z-this.pz),p=g>.35?Math.min(1,t*9):1;this.px+=(e.x-this.px)*p,this.pz+=(e.z-this.pz)*p;let v=e.yaw-this.yaw;v=Math.atan2(Math.sin(v),Math.cos(v)),this.yaw+=v*Math.min(1,t*14),this.root.position.set(this.px,0,this.pz),this.root.rotation.y=this.yaw}};var Dc={n:1e6,s:"gSszz2jfgIAdb+jDE3S4Sw==",v:"sI3d4XkaDY73e1IL",d:"oMFy+UzZMxt+UBJFzB4EQ2hgM1HM4tuVmmdGoEIvRgv0e5cDsVWgbUAdQnO/nRuIz5IwETn9Cfvscc1ZoHMO/flBxY+J2eXG4xqha495ccNIle/bALmPO7Xpq7GWa6/WASHD2qtt+Zp1HSZzXAgxq4zTbjtUIg5RF9RM9EjnWgmPSE16howTS1elcEBmQ3mc6cGHUlb549HAI+3Hhse00dWUn7ilc2Wr+YskzKJxwWE5Td9yyLnYzh5mA4E99Uruku3DJxCSL5a4IRALcUaaxTAgcWI6xKicbA70LrDe01bRConb/YEeN7y8WQuP5qDL9JT3ers2AExBIbuOZOzjuNMlId8xYJS5viqAqfpQZBDIYjhqeMcg5RJYsYQ3p7L4wFp9DOMh4ksEHskWW0CsBJK/hMwTDUevDFtA2FX6/Zeb4khE6g3EcsXYyNTZktUoMlckj7YER0GxJhLQhIsfc+4IbGM4eV1eEIR5Z2kTT4CR2GP8erCzLhaiEMMWw8Rb6gYHYfx6OvEbw978CKyT/198pSCNZPrbcoMIcKtdyAjKZKjyWKYBEDpi57BQaqHCt4KOgjaHyZW/ynYkTZecW/nkUK6qGq0GkgPnEb1PR6Y2DwB0GTfMPMuZb9yzSID5NtZNtSnj8uUXAkYzFk5n6q6mETxYS6HRVAf/OocnYHVwhsspE8xGJTdmnbwGDoWQjCAplYUpuWaFOT0oYocjr9JtiEs6Lx321+9+w+gH0zD7x3oMEdO8jPA4cUJGhdM7E6YwgwMTjwA8JfZsgKEEPKj6Yc7D2JYZwMc6oiF+vd+EcXHn6dtO27cnMLf2vU1riG/Vi15+9vOe/18RnNHpufUXbRoK47qhdHIY"};var Uc=()=>globalThis.crypto.subtle,Xv=i=>btoa(String.fromCharCode(...new Uint8Array(i))),Nc=i=>Uint8Array.from(atob(i),t=>t.charCodeAt(0));var $v=i=>String(i).normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]/gu,"");async function fp(i,{n:t,s:e}){let n=await Uc().importKey("raw",new TextEncoder().encode($v(i)),"PBKDF2",!1,["deriveBits"]);return Xv(await Uc().deriveBits({name:"PBKDF2",hash:"SHA-256",salt:Nc(e),iterations:t},n,256))}var qv=(i,t)=>Uc().importKey("raw",Nc(i),"AES-GCM",!1,[t]);async function Vu(i,{v:t,d:e}){try{return JSON.parse(new TextDecoder().decode(await Uc().decrypt({name:"AES-GCM",iv:Nc(t)},await qv(i,"decrypt"),Nc(e))))}catch{return null}}var dp="moyu-office.v1",Yv=()=>{try{return JSON.parse(localStorage.getItem(dp))||{}}catch{return{}}},Xt={names:{},looks:{},days:{},bosses:{},tally:{},seat:null,sound:!0,best:0,seen:{},key:"",...Yv()},Un=()=>{try{localStorage.setItem(dp,JSON.stringify(Xt))}catch{}},Zs=on.filter(i=>!i.vacant&&!i.boss),Oc={phone:"手機",snack:"零食",shop:"網拍",video:"影片",nap:"睡覺"};function pp(i){let t={},e=[];for(let[n,s]of String(i).trim().split(/\s+/).entries()){let r=$s.indexOf(s),a=Fa.indexOf(s),o=Tn.find(c=>Oc[c]===s||He[c].n===s);/^[男女]生?$/.test(s)?t.m=s[0]==="男":n?r>=0?t.h=r:a>=0?t.c=a:s==="眼鏡"?t.g=!0:s==="沒戴眼鏡"?t.g=!1:o?t.f=o:e.push(s):e.push(s)}return t.n=e.join(" ").replace(/^[-－]\s*/,"").slice(0,8),t}var Gu=i=>Object.fromEntries(Object.entries(i&&typeof i=="object"?i:{}).map(([t,e])=>[t,pp(e)])),Fc={},Wu={},Wa=()=>!!Dc&&!!globalThis.crypto?.subtle&&!Object.keys(Fc).length&&!Object.keys(Wu).length;async function mp(i,t=Dc){let e=await fp(i,t),n=await Vu(e,t);return n&&(Fc=Gu(n),Xt.key=e,Un()),!!n}async function gp(i=Dc){if(!i||!Xt.key)return!1;let t=await Vu(Xt.key,i);return t?Fc=Gu(t):(Xt.key="",Un()),!!t}var xp=i=>{Wu=Gu(i)},Ga=i=>({...Fc[i],...Wu[i]}),yp=i=>{let t=Xt.looks[i];return typeof t=="number"?{h:t}:t||{}},_s=i=>i in Xt.names?Xt.names[i]:Ga(i).n||"",$e=i=>_s(i)||(i==="boss"?"老闆":`分機 ${i}`),ni=i=>i.replace("老闆",()=>$e("boss")),Zv={true:{h:11,c:6},false:{h:32,c:2}},kc=(i,t)=>i==="boss"?Zv[!!t]:za(i,t),_p=(i,t)=>i==="boss"?{m:!0,...kc(i,t??!0),g:!0}:{m:!1,...kc(i,t),g:!1,f:fo(i)},Js=i=>{let t={...Ga(i),...yp(i)};return{..._p(i,t.m),...t}};function Xu(i,t,e){let n=kc(i,t.m),s=kc(i,e),r={...t,m:e};for(let a of["h","c"])r[a]===n[a]&&(r[a]=s[a]);return r}function $u(i,t,e){t=t.trim().slice(0,8),t===(Ga(i).n||"")?delete Xt.names[i]:Xt.names[i]=t;let n={..._p(i,e.m),...Ga(i)},s={};for(let r of["m","h","c","g","f"])e[r]!==n[r]&&(s[r]=e[r]);Object.keys(s).length?Xt.looks[i]=s:delete Xt.looks[i],Un()}var Ks=()=>Object.fromEntries(Zs.map(i=>[i.id,Js(i.id).f])),Jv=i=>{let t=Ga(i),e={...t,...yp(i)},n=[e.m?"男":e.m===!1&&(i==="boss"||t.m)?"女":"",$s[e.h],Fa[e.c],e.g===void 0?"":e.g?"眼鏡":t.g||i==="boss"?"沒戴眼鏡":"",Oc[e.f]].filter(Boolean);return[i==="boss"?"老闆":i,_s(i)||(n.length?"-":""),...n].filter(Boolean).join(" ")},vp=()=>["boss",...Zs.map(i=>i.id)].map(Jv).join(`
`);function bp(i){let t=0,e=new Set(Zs.map(n=>n.id));for(let n of i.split(/\r?\n/)){let s=n.trim().match(/^(\d{3}|老闆)[\s,，:：]+(\S.*)$/),r=s&&(s[1]==="老闆"?"boss":s[1]);if(!s||!(r==="boss"||e.has(r)))continue;let{n:a,...o}=pp(s[2]);if(!a&&!Object.keys(o).length)continue;let c=Js(r);$u(r,a||_s(r),{..."m"in o?Xu(r,c,o.m):c,...o}),t++}return t}var Kv={phone:'<rect x="6" y="2" width="12" height="20" rx="2" ry="2" /><path d="M12 18h.01" />',snack:'<path d="M11 17h.01" /><path d="M11.496 2c.324-.016.558.292.529.615a4 4 0 0 0 4.235 4.368.713.713 0 0 1 .758.757 4 4 0 0 0 4.366 4.237c.323-.03.63.204.614.527a10 10 0 0 1-2.915 6.566A1 1 0 1 1 4.93 4.918 10 10 0 0 1 11.496 2" /><path d="M12 12h.01" /><path d="M16 16h.01" /><path d="M16 3h.01" /><path d="M21 4h.01" /><path d="M21 8h.01" /><path d="M7 14h.01" /><path d="M9 8h.01" />',shop:'<path d="M16 10a4 4 0 0 1-8 0" /><path d="M3.103 6.034h17.794" /><path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" />',video:'<path d="M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z" /><path d="M12 17v4" /><path d="M8 21h8" /><rect x="2" y="3" width="20" height="14" rx="2" />',nap:'<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />',chat:'<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />',dessert:'<path d="M16 13H3" /><path d="M16 17H3" /><path d="m7.2 7.9-3.388 2.5A2 2 0 0 0 3 12.01V20a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-8.654c0-2-2.44-6.026-6.44-8.026a1 1 0 0 0-1.082.057L10.4 5.6" /><circle cx="9" cy="7" r="2" />',coffee:'<path d="M10 2v2" /><path d="M14 2v2" /><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" /><path d="M6 2v2" />',gaze:'<path d="M12 2v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="M20 12h2" /><path d="m19.07 4.93-1.41 1.41" /><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128" /><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6" />',sit:'<path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" /><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z" /><path d="M5 18v2" /><path d="M19 18v2" />',eye:'<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /><circle cx="12" cy="12" r="3" />',eyeoff:'<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49" /><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" /><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" /><path d="m2 2 20 20" />',pause:'<rect x="14" y="3" width="5" height="18" rx="1" /><rect x="5" y="3" width="5" height="18" rx="1" />',play:'<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />',foot:'<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0" /><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0" /><path d="M16 17h4" /><path d="M4 13h4" />',heart:'<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />',sound:'<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" /><path d="M16 9a5 5 0 0 1 0 6" /><path d="M19.364 18.364a9 9 0 0 0 0-12.728" />',mute:'<path d="M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z" /><path d="m16.5 14.5 5-5" /><path d="m16.5 9.5 5 5" />',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><path d="M16 3.128a4 4 0 0 1 0 7.744" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><circle cx="9" cy="7" r="4" />',x:'<path d="M18 6 6 18" /><path d="m6 6 12 12" />',back:'<path d="m12 19-7-7 7-7" /><path d="M19 12H5" />',again:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" />',grab:'<path d="M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2" /><path d="M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2" /><path d="M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8" /><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />',view:'<path d="M21 17v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2" /><path d="M21 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2" /><circle cx="12" cy="12" r="1" /><path d="M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0" />',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />',work:'<path d="M10 8h.01" /><path d="M12 12h.01" /><path d="M14 8h.01" /><path d="M16 12h.01" /><path d="M18 8h.01" /><path d="M6 8h.01" /><path d="M7 16h10" /><path d="M8 12h.01" /><rect width="20" height="16" x="2" y="4" rx="2" />',call:'<path d="M13 2a9 9 0 0 1 9 9" /><path d="M13 6a5 5 0 0 1 5 5" /><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />',paste:'<path d="M12 14h8" /><path d="M16 4h2a2 2 0 0 1 2 2v2.37" /><path d="m17 17 3-3-3-3" /><path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.37" /><rect x="8" y="2" width="8" height="4" rx="1" />',glasses:'<circle cx="6" cy="15" r="4" /><circle cx="18" cy="15" r="4" /><path d="M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2" /><path d="M2.5 13 5 7c.7-1.3 1.4-2 3-2" /><path d="M21.5 13 19 7c-.7-1.3-1.5-2-3-2" />',share:'<circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.59 13.51 6.83 3.98" /><path d="m15.41 6.51-6.82 3.98" />',crown:'<path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" /><path d="M5 21h14" />',hair:'<circle cx="6" cy="6" r="3" /><path d="M8.12 8.12 12 12" /><path d="M20 4 8.12 15.88" /><circle cx="6" cy="18" r="3" /><path d="M14.8 14.8 20 20" />',home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />',cash:'<rect width="20" height="12" x="2" y="6" rx="2" /><circle cx="12" cy="12" r="2" /><path d="M6 12h.01M18 12h.01" />',person:'<circle cx="12" cy="8" r="5" /><path d="M20 21a8 8 0 0 0-16 0" />',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />',invite:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M19 8v6" /><path d="M22 11h-6" />',check:'<path d="M20 6 9 17l-5-5" />',walk:'<path d="M12 2v20" /><path d="m15 19-3 3-3-3" /><path d="m19 9 3 3-3 3" /><path d="M2 12h20" /><path d="m5 9-3 3 3 3" /><path d="m9 5 3-3 3 3" />'},Gt=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Kv[i]||""}</svg>`;var qu=i=>document.querySelector(i),zc=class{constructor(){let t=this.canvas=qu("#c"),e=this.r=new sc({canvas:t,antialias:!0,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=xu,e.toneMapping=yu,e.toneMappingExposure=1.02;let n=this.scene=new Sa;n.background=new kt("#dde8ea"),this.cam=new Je(46,1,.08,80),this.hemi=new Ca("#ffffff","#e6dccd",2.35),this.sun=new kr("#fff4e4",1.45),this.sun.position.set(4,13,9.7),this.sun.target.position.set(-1,0,.3),this.sun.castShadow=!0;let s=this.sun.shadow.camera;Object.assign(s,{left:-13,right:13,top:10,bottom:-10,near:1,far:32}),this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.025,this.sun.shadow.radius=4,this.fill=new kr("#fff6ec",.75),this.fill.position.set(-7,6,-9.3),n.add(this.fill),this.torch=new pc("#fff1c9",0,11,.5,.6,1.1),n.add(this.hemi,this.sun,this.sun.target,this.torch,this.torch.target),this.W=O0(n),this.people={},this.makePeople(),this.rig={yaw:2.4,pitch:.7,dist:6,x:0,y:1,z:0,ox:0,oz:0,look:0,fp:0},this.aim=null,this.faces=[],this.fps=!1,this.dark=0,this.day=0,this.shake=0,this.dpr=Math.min(devicePixelRatio||1,2),this.slow=0,this.parts=[];let r=(a,o,c,l)=>{let h=new ae(new uc(a,o,56),new en({color:c,transparent:!0,opacity:l,depthWrite:!1,toneMapped:!1}));return h.rotation.x=-Math.PI/2,h.position.y=.015,h.visible=!1,n.add(h),h};this.noise=r(.965,1,"#8b6f55",.4),this.mark=r(.4,.47,"#c4573a",.95),this.meRing=r(.3,.35,"#6f8f6c",.8);{let o=[0,0,0],c=[1,1,1,.1],l=[];for(let[u,f]of[[.8,.16],[.975,.3],[.975,.95],[1,.95]])for(let d=0;d<=72;d++){let m=d/72*Math.PI*2;o.push(Math.sin(m)*u*Fi,0,Math.cos(m)*u*Fi),c.push(1,1,1,f)}for(let u=0;u<72;u++){l.push(0,u+1,u+2);for(let f of[0,2]){let d=1+f*73+u,m=d+72+1;l.push(d,m,d+1,d+1,m,m+1)}}let h=new Le;h.setAttribute("position",new Jt(o,3)),h.setAttribute("color",new Jt(c,4)),h.setIndex(l),this.reach=new ae(h,new en({vertexColors:!0,transparent:!0,depthWrite:!1,side:Bn,color:"#f2c24b",toneMapped:!1})),this.reach.position.y=.018,this.reach.visible=!1,n.add(this.reach)}this.bits=new Ur(new Vn(.09,.065),new en({side:Bn,toneMapped:!1}),60),this.bits.count=0,this.bits.frustumCulled=!1,n.add(this.bits),addEventListener("resize",()=>this.resize()),this.resize()}resize(){let t=innerWidth,e=innerHeight;this.w=t,this.h=e,this.r.setPixelRatio(this.dpr),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix()}makePeople(){let t=qu("#tags");t.textContent="";for(let e in this.people)this.people[e].dispose();this.tags={};for(let e of Zs)this.addPerson(e.id);this.addPerson("boss")}addPerson(t){this.people[t]?.dispose();let e=this.people[t]=new Ha(t,Js(t));this.scene.add(e.root),this.tags[t]?.el.remove(),this.tag(t)}tag(t){let e=document.createElement("div");e.className="tag",e.innerHTML='<i class="bub"></i><b></b>',e.lastChild.textContent=$e(t),qu("#tags").append(e),this.tags[t]={el:e,bub:e.firstChild,name:e.lastChild,k:null,on:null}}setCone(t){if(this.cone&&(this.cone.removeFromParent(),this.cone.geometry.dispose(),this.cone=null),!t)return;let e=28,n=t*Math.PI/180,s=[],r=[],a=[];for(let c=0;c<=4;c++)for(let l=0;l<=e;l++){let h=-n+2*n*l/e,u=.35+c*1.55;if(s.push(Math.sin(h)*u,0,Math.cos(h)*u),r.push(1,1,1,[.5,.42,.3,.16,0][c]*Math.min(1,Math.min(l,e-l)/3+.35)),c<4&&l<e){let f=c*(e+1)+l;a.push(f,f+e+1,f+1,f+1,f+e+1,f+e+2)}}let o=new Le;o.setAttribute("position",new Jt(s,3)),o.setAttribute("color",new Jt(r,4)),o.setIndex(a),this.cone=new ae(o,new en({vertexColors:!0,transparent:!0,depthWrite:!1,side:Bn,color:"#f2c24b",toneMapped:!1})),this.cone.position.y=.02,this.scene.add(this.cone)}burst(t,e){for(let n=0;n<26;n++){let s=Math.random()*7,r=1+Math.random()*2;this.parts.push({x:t,y:1.3,z:e,vx:Math.sin(s)*r,vy:2+Math.random()*2.4,vz:Math.cos(s)*r,r:Math.random()*7,s:4+Math.random()*8,t:1.3,c:["#fdfaf2","#e2b8a8","#c4573a","#a9bfa2","#f0d58c"][n%5]})}}screen(t,e,n){let s=this.v||(this.v=new L);return s.set(t,e,n).project(this.cam),{x:(s.x+1)/2*this.w,y:(1-s.y)/2*this.h,ok:s.z<1&&Math.abs(s.x)<1.1&&Math.abs(s.y)<1.15}}begin(t){let e=t.me,n=this.rig;this.aim=null,n.yaw=e.yaw,[n.p0,n.dist]=t.mode==="staff"?this.w<this.h?[1.06,7.6]:[.8,6.4]:[.8,6.4],n.pitch=n.p0,n.ox=n.oz=0,n.x=e.x,n.z=e.z,n.y=1;for(let s in this.people)this.people[s].px=null,this.people[s].cur=null,this.people[s].head.visible=!0;this.setCone(t.mode==="staff"&&t.cfg.cone?t.cfg.fov:0),this.parts=[]}frame(t,e,n){let s=this.rig,r=e.me,a=e.boss,o=e.mode==="staff";this.time=(this.time||0)+t;for(let D of e.staff){this.people[D.id].update(t,D,n.party&&D.state!=="back"?{pose:"cheer",face:"fun"}:{});let ht=this.W.screens[D.id],At=this.dark>.5?"off":D.state==="slack"&&(D.kind==="shop"||D.kind==="video")&&D.sit?D.kind:N0[qs(D.id)%3];ht.material!==Na[At]&&(ht.material=Na[At])}this.people.boss.update(t,a);let c=this.people[o?r.id:"boss"],l=this.fps&&!n.demo;if(s.fp+=((l?1:0)-s.fp)*Math.min(1,t*8),l&&s.fp>.995&&(s.fp=1),!l&&s.fp<.005&&(s.fp=0),n.demo)s.yaw+=t*.07,s.pitch=.6,s.dist=this.w<this.h?15:11.5,s.x=-1,s.z=.2,s.y=.6;else{let D=Math.min(1,t*7);if(s.x+=(c.px-s.x)*D,s.z+=(c.pz-s.z)*D,s.y+=((o&&r.sit?.95:1.05)-s.y)*D,n.moving>.2&&this.time-s.look>1.1&&!(o&&r.sit)){let rt=ke(Math.atan2(n.mx,n.mz)-s.yaw);(n.auto||Math.abs(rt)<2.5)&&(s.yaw=ke(s.yaw+rt*t*(l?1.6:.95)*n.moving))}}if(this.aim!==null){let D=ke(this.aim-s.yaw);s.yaw=ke(s.yaw+D*Math.min(1,t*5)),(Math.abs(D)<.02||!r.sit||this.time-s.look<.1)&&(this.aim=null)}let h=0,u=0;if(o&&r.sit&&!l&&!n.demo&&a.st!=="sit"){let D=Vt(a,r)||1,rt=le(1.3-D/8,0,1)*Math.min(1.3,D*.4)/D;h=(a.x-r.x)*rt,u=(a.z-r.z)*rt}{let D=Math.min(1,t*1.7);s.ox+=(h-s.ox)*D,s.oz+=(u-s.oz)*D}let f=s.x+s.ox,d=s.z+s.oz;this.shake=Math.max(0,this.shake-t*2.6);let m=this.shake*this.shake*.12,x=this.w<this.h&&!n.demo?1.22:1,g=s.dist*x*(n.zoom||1),p=Math.cos(s.pitch),v=Math.sin(s.pitch),M=Math.sin(s.yaw),_=Math.cos(s.yaw),I=[f-M*g*p,s.y+g*v,d-_*g*p],T=o&&r.sit?1.16:a.crouch&&!o?1:1.42,A=s.fp*s.fp*(3-2*s.fp),P=[c.px+M*.1,T,c.pz+_*.1],S=s.pitch-.62,b=this.cam;b.position.set(I[0]+(P[0]-I[0])*A+(Math.random()-.5)*m,I[1]+(P[1]-I[1])*A+(Math.random()-.5)*m,I[2]+(P[2]-I[2])*A),b.lookAt(f*(1-A)+(P[0]+M*3)*A,s.y*(1-A)+(P[1]-Math.tan(le(S,-.7,.9))*3)*A,d*(1-A)+(P[2]+_*3)*A);let C=(this.w<this.h?60:44)+A*(this.w<this.h?18:22);Math.abs(b.fov-C)>.05&&(b.fov=C,b.updateProjectionMatrix()),c.head.visible=A<.75,this.W.fps.visible=A>.6;for(let D of this.W.fade){let rt=b.position,ht=A<.5&&(D.pane?ho(D.box,rt.x,rt.z,0,n.demo?f:c.px,n.demo?d:c.pz,0):!n.demo&&[1.25,.35].some(At=>ho(D.box,rt.x,rt.z,rt.y,c.px,c.pz,At)));D.mat.opacity+=((ht?D.min:D.max||1)-D.mat.opacity)*Math.min(1,t*9),D.pane&&(D.pane.visible=D.mat.opacity>.02)}let B=.25,H=b.position,Z=this.W.walls;Z.n.visible=H.z>zt.z0+B,Z.s.visible=H.z<zt.z1-B,Z.w.visible=H.x>zt.x0+B,Z.e.visible=H.x<zt.x1-B,Z.bs.visible=Z.s.visible,Z.be.visible=Z.e.visible;let st=this.day=1-e.left/Math.max(e.len,e.left),J=this.dark+=((e.dark?1:0)-this.dark)*Math.min(1,t*(e.dark?14:5)),ot=this.L||(this.L={a:new kt("#d9e7ec"),b:new kt("#f0d6bf"),d:new kt("#4a4e63"),s0:new kt("#fff5e8"),s1:new kt("#ffc795"),l0:new kt("#fffaf0"),l1:new kt("#5d5b63"),c0:new kt("#f4eee3"),c1:new kt("#4b4a55")}),j=Math.max(0,st*1.7-.7);this.scene.background.copy(ot.a).lerp(ot.b,j).lerp(ot.d,J*.85),this.W.street(t,this.scene.background,j,J),this.sun.color.copy(ot.s0).lerp(ot.s1,j),this.sun.intensity=1.45*(1-J*.93),this.fill.intensity=.75*(1-J),this.hemi.intensity=2.35-j*.25-J*1.8,this.W.lamp.color.copy(ot.l0).lerp(ot.l1,J),this.W.ceil.color.copy(ot.c0).lerp(ot.c1,J),this.torch.intensity=J*46,this.torch.position.set(this.people.boss.px,1.35,this.people.boss.pz);let dt=a.yaw+(a.head||0);this.torch.target.position.set(a.x+Math.sin(dt)*4,.4,a.z+Math.cos(dt)*4);let pt=9+st*9;this.W.clock[0].rotation.z=-(pt%12)*Math.PI/6,this.W.clock[1].rotation.z=-(pt%1)*Math.PI*2;let k=this.people.boss;this.noise.visible=!o&&!n.demo&&a.noise>.4,this.noise.visible?(this.nr=(this.nr||0)+(a.noise-(this.nr||0))*Math.min(1,t*8),this.noise.scale.setScalar(Math.max(.1,this.nr)),this.noise.position.set(k.px,.015,k.pz)):this.nr=0;let ut=!o&&!n.demo&&e.target;if(this.mark.visible=!!ut,ut&&(this.mark.position.set(ut.x,.02,ut.z),this.mark.scale.setScalar(1+Math.sin(this.time*7)*.05)),this.reach.visible=e.hunt&&!n.demo,this.reach.visible){this.reach.position.x=k.px,this.reach.position.z=k.pz;let D=this.reach.material;D.opacity+=((a.act>.3||a.sorry>0?.3:1)-D.opacity)*Math.min(1,t*9)}if(this.meRing.visible=o&&!l,o&&this.meRing.position.set(c.px,.016,c.pz),this.cone){let D=["scold","caught","lecture"].includes(a.st);this.cone.visible=!D&&a.st!=="sit",this.cone.position.set(k.px,.02,k.pz),this.cone.rotation.y=a.yaw+a.head,this.cone.material.color.set(e.seen&&e.sus>.05?"#e0523a":"#f2c24b")}let Pt=this.M||(this.M=new Ge),K=this.col||(this.col=new kt);this.parts=this.parts.filter(D=>(D.t-=t)>0),this.parts.slice(0,60).forEach((D,rt)=>{D.vy-=7*t,D.x+=D.vx*t,D.y=Math.max(.02,D.y+D.vy*t),D.z+=D.vz*t,D.y>.03&&(D.r+=D.s*t),Pt.position.set(D.x,D.y,D.z),Pt.rotation.set(D.r,D.r*.7,0),Pt.scale.setScalar(Math.min(1,D.t*3)),Pt.updateMatrix(),this.bits.setMatrixAt(rt,Pt.matrix),this.bits.setColorAt(rt,K.set(D.c))}),this.bits.count=Math.min(60,this.parts.length),this.bits.instanceMatrix.needsUpdate=!0,this.bits.instanceColor&&(this.bits.instanceColor.needsUpdate=!0),this.r.render(this.scene,b),this.labels(e,n),this.adapt(t)}setFaces(t){for(let e of this.faces)e.p.dispose();if(!this.fs){let e=this.fs=new Sa;e.background=new kt("#e3e8d8");let n=new kr("#fff4e4",1.7);n.position.set(-1.5,3,3),e.add(new Ca("#ffffff","#e6dccd",2.5),n),this.fcam=new Je(27,1,.1,10),this.fcam.position.set(0,1.42,2.15),this.fcam.lookAt(0,1.13,0)}this.faces=t.filter(e=>e.cv).map(e=>({...e,x:e.cv.getContext("2d"),p:new Ha(e.id,e.look||Js(e.id)),t:0}));for(let e of this.faces)e.p.root.scale.setScalar(1)}setHairs(t,e,n=0){this.hairs={id:t,list:e.map((s,r)=>[Math.abs(r-n),s]).sort((s,r)=>s[0]-r[0]).map(s=>s[1])}}drawHairs(){let t=this.hairs;if(!t)return;if(!t.list.length||!t.list[0].cv.isConnected){this.hairs=null;return}let e=this.r;this.hcam||(this.hcam=new Je(22,1,.1,10),this.hcam.position.set(0,.14,1.75),this.hcam.lookAt(0,-.02,0));for(let{cv:n,look:s}of t.list.splice(0,2)){let r=Math.min(n.width,this.canvas.height,this.canvas.width),a=r/this.dpr,o=up(t.id,s);o.rotation.y=s.h===5||s.h===32?1.2:.55,this.fs.add(o),e.setViewport(0,0,a,a),e.setScissor(0,0,a,a),e.setScissorTest(!0),e.render(this.fs,this.hcam),o.removeFromParent(),o.dispose();let c=n.getContext("2d");c.clearRect(0,0,n.width,n.height),c.drawImage(this.canvas,0,this.canvas.height-r,r,r,0,0,n.width,n.height)}e.setScissorTest(!1),e.setViewport(0,0,this.w,this.h)}drawFaces(t){if(!this.faces.length)return;if(!this.faces[0].cv.isConnected){this.setFaces([]);return}let e=this.r;for(let n of this.faces){n.t+=t;let s=Math.min(n.cv.width,this.canvas.height,this.canvas.width),r=s/this.dpr;n.p.update(t,{state:"work",sit:!1,x:0,z:0,v:0,yaw:Math.sin(n.t*.9)*.45,...n.e},n.o||{}),this.fs.add(n.p.root),e.setViewport(0,0,r,r),e.setScissor(0,0,r,r),e.setScissorTest(!0),e.render(this.fs,this.fcam),n.p.root.removeFromParent(),n.x.drawImage(this.canvas,0,this.canvas.height-s,s,s,0,0,n.cv.width,n.cv.height)}e.setScissorTest(!1),e.setViewport(0,0,this.w,this.h)}labels(t,e){let n=t.me,s=t.mode==="staff",r=t.boss,a=(l,h,u,f,d,m)=>{let x=this.tags[l],g=!!(u||d),p=this.people[l],v=null;g&&(v=this.screen(p.px,(h.sit?1.5:1.72)+(l==="boss"?.16:0),p.pz),v.ok?m&&m.startsWith("say")&&v.x>0&&v.x<this.w&&(v.x=le(v.x,70,this.w-70)):v=null);let M=v?1:0;if(x.on!==M&&(x.on=M,x.el.style.display=v?"":"none"),!v)return;x.el.style.transform=`translate(${v.x.toFixed(1)}px,${v.y.toFixed(1)}px)`;let _=(u||"")+(m||"");x.k!==_&&(x.k=_,x.bub.className=`bub ${m||""}`,x.bub.innerHTML=u?u[0]==="!"?`<em>${u.slice(1)}</em>`:Gt(u):"",x.bub.hidden=!u);let I=h===t.target&&!s&&!e.demo;x.aim!==I&&(x.aim=I,x.el.classList.toggle("aim",I)),x.sn!==d&&(x.sn=d,x.name.hidden=!d);let T=f?Math.round(f*24):0;x.g!==T&&(x.g=T,x.bub.style.setProperty("--p",T/24))};for(let l of t.staff){let h=null,u=0,f="",d=!1,m=Vt(l,n);l.coughT>0?(h="!咳咳",f="say"):l.sayT>0&&l.sayT<=l.sayMax&&!e.demo?(h=`!${l.say}`,f=l.huff>0?"say bad":"say"):l.state==="hide"&&(!t.live||l===n||m<5)?(h="!！",f="pop"):l.state==="slack"&&l.kind&&(e.demo?h=l.kind:s?l===n?(h=l.kind,f="me"):m<6&&(h=l.kind,f="dim"):m<9&&(t.inReach(l)||t.exposed(l))&&(h=l.kind,u=Math.min(1,l.aware),f=u>.6?"hot":"")),e.demo||(d=s?l!==n&&m<2.6:l===t.target||m<2.7),l===n&&s&&(d=!1),a(l.id,l,h,u,d,f)}let o=null,c="";s&&!e.demo&&(r.sayT>0&&r.sayT<=r.sayMax?(o=`!${r.say}`,c="say bad"):r.st==="lecture"?(o="!進度呢",c="say bad"):r.st==="stare"?(o="!？",c="pop"):r.st==="call"&&(o=t.live&&r.who!==n?"!找人":"!找你",c="say bad")),a("boss",r,o,0,s&&!e.demo,c)}adapt(t){document.hidden||t>.2||(this.avg=(this.avg||.016)*.97+t*.03,this.avg>.027&&this.dpr>1?(this.slow+=t,this.slow>2.5&&(this.dpr=Math.max(1,this.dpr-.35),this.slow=0,this.avg=.016,this.resize())):this.slow=0)}};var ve,js,Wr,Xr,Mp,Yu,Bc=0,vs=0,Xa=0,Zu=!0,De=()=>ve.currentTime;function Qs(){if(!ve){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;ve=new i,js=ve.createGain(),js.connect(ve.destination),Wr=ve.createGain(),Wr.gain.value=.55,Wr.connect(js),Xr=ve.createGain(),Xr.gain.value=.16,Xr.connect(js);let t=ve.createBuffer(1,ve.sampleRate,ve.sampleRate),e=t.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1;Mp=t,js.gain.value=Zu?1:0}ve.state==="suspended"&&ve.resume()}var Ju=i=>{Zu=i,js&&js.gain.setTargetAtTime(i?1:0,De(),.02)},Sp=i=>{ve&&(i?ve.suspend():ve.resume())};function _e(i,t,e,n,s="sine",r=null,a=Wr){let o=ve.createOscillator(),c=ve.createGain();o.type=s,o.frequency.setValueAtTime(i,t),r&&o.frequency.exponentialRampToValueAtTime(r,t+e),c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(n,t+.006),c.gain.exponentialRampToValueAtTime(1e-4,t+e),o.connect(c).connect(a),o.start(t),o.stop(t+e+.02)}function ii(i,t,e,n,s=1,r="bandpass",a=Wr){let o=ve.createBufferSource(),c=ve.createBiquadFilter(),l=ve.createGain();o.buffer=Mp,o.loop=!0,c.type=r,c.frequency.value=n,c.Q.value=s,l.gain.setValueAtTime(e,i),l.gain.exponentialRampToValueAtTime(1e-4,i+t),o.connect(c).connect(l).connect(a),o.start(i,Math.random()),o.stop(i+t+.02)}var jv={step:(i=1)=>{let t=De();ii(t,.07,.25*i,420+Math.random()*160,1.2),_e(110,t,.06,.16*i,"sine",60)},key:(i=1)=>ii(De(),.025,.05*i,2400+Math.random()*1500,2),grab:()=>ii(De(),.14,.2,900,.8),catch:(i=1)=>{let t=De();_e(150,t,.16,.7,"sine",55),ii(t,.09,.5,700,.7),[0,4,7,12].forEach((e,n)=>_e(523*2**((e+Math.min(i-1,5)*2)/12),t+.07+n*.06,.32,.17,"triangle"))},wrong:()=>{let i=De();_e(210,i,.2,.22,"square",170),_e(160,i+.17,.34,.22,"square",105)},alert:(i=1)=>{let t=De();_e(880,t,.09,.14*i,"triangle",1320)},cough:()=>{let i=De();for(let t of[0,.2])ii(i+t,.11,.55,850,1.4),_e(230,i+t,.09,.16,"sawtooth",150)},slack:()=>_e(520,De(),.08,.09,"sine",700),hide:()=>_e(600,De(),.07,.07,"sine",380),strike:()=>{let i=De();_e(140,i,.3,.8,"sine",45),ii(i,.16,.6,500,.6),[392,370,349,330].forEach((t,e)=>_e(t,i+.18+e*.17,e===3?.7:.2,.17,"sawtooth"))},ring:()=>{let i=De();for(let t=0;t<2;t++)for(let e=0;e<10;e++)_e(e%2?1180:960,i+t*.75+e*.045,.045,.12,"square")},dark:()=>{let i=De();_e(200,i,.9,.3,"sawtooth",32),ii(i,.06,.5,1800,1)},light:()=>{let i=De();ii(i,.05,.4,2200,1),_e(120,i,.4,.12,"sawtooth",240)},tea:()=>{let i=De();[784,988,1175].forEach((t,e)=>_e(t,i+e*.12,.5,.15,"sine"))},bell:()=>{let i=De();[659,523,587,392].forEach((t,e)=>{_e(t,i+e*.42,1.1,.2,"sine"),_e(t*2.01,i+e*.42,.6,.05,"sine")})},win:()=>{let i=De();[523,659,784,1047,784,1047].forEach((t,e)=>_e(t,i+e*.12,.35,.18,"triangle"))},lose:()=>{let i=De();[440,392,349,294].forEach((t,e)=>_e(t,i+e*.2,.4,.16,"triangle"))},cue:({k:i,v:t,pan:e})=>{let n=De(),s=ve.createStereoPanner?ve.createStereoPanner():ve.createGain();if(s.pan&&(s.pan.value=e),s.connect(Wr),i==="snack"||i==="dessert")for(let r=0;r<4;r++)ii(n+r*.12,.05,.85*t,2600+r%2*900,1.6,"bandpass",s);else if(i==="nap")ii(n,.5,.28*t,380,2.2,"bandpass",s),_e(92,n,.5,.2*t,"sawtooth",70,s),ii(n+.7,.45,.16*t,1100,1.6,"bandpass",s);else if(i==="phone")_e(1319,n,.16,.16*t,"sine",null,s),_e(1047,n+.13,.3,.16*t,"sine",null,s);else if(i==="coffee")for(let r=0;r<5;r++)_e(260+r%3*70,n+r*.09,.07,.16*t,"sine",420,s);else for(let r=0;r<4;r++)_e(620-r*40,n+r*.1,.07,.2*t,"triangle",760-r*40,s)},tap:()=>_e(660,De(),.05,.08,"sine",820)},pe=(i,t)=>{ve&&Zu&&ve.state==="running"&&jv[i](t)},Qv=[0,null,7,null,3,null,7,10,-2,null,5,null,2,null,5,8],t2=[12,null,null,15,null,19,null,null,10,null,14,null,null,17,null,15,null,12,null,null,7,null,10,null,null,14,null,10,null,null,5,null],Ku=i=>{Xa=i};function tr(i){clearInterval(Yu),Yu=null,!(!i||!ve)&&(vs=De()+.1,Yu=setInterval(()=>{if(ve.state!=="running")return;vs<De()-1&&(vs=De()+.05);let t=.235-Xa*.045;for(;vs<De()+.25;){let e=Qv[Bc%16],n=t2[Bc%32];e!==null&&_e(110*2**(e/12),vs,.24,.6,"triangle",null,Xr),n!==null&&Xa<.7&&_e(220*2**(n/12),vs,.3,.32,"sine",null,Xr),Xa>.3&&ii(vs,.03,.3*Xa,6500,1,"highpass",Xr),Bc++,vs+=t*(Bc%2?1.12:.88)}},60))}var Hc=["work","slack","hide","scold","walk","print","back"],wp=["play","sit","go","look","home","chase","scold","spin","stare","call","lecture","caught"],Vc=Object.keys(He),Ob=on.filter(i=>!i.vacant&&!i.boss).map(i=>i.id),$a="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_",n2=Object.fromEntries([...$a].map((i,t)=>[i,t])),ze=i=>$a[le(Math.round(i),0,63)],Gc=i=>(i=le(Math.round(i),0,4095),$a[i>>6]+$a[i&63]),i2=i=>$a[Math.round((ke(i)+Math.PI)/(Math.PI*2)*64)&63],Wc=i=>Gc((i.x+12)*100)+Gc((i.z+7)*100)+i2(i.yaw),Xc=class{constructor(t){this.s=t,this.i=0}one(){return n2[this.s[this.i++]]??0}two(){return this.one()*64+this.one()}deg(){return this.one()/64*Math.PI*2-Math.PI}at(){return{x:this.two()/100-12,z:this.two()/100-7,yaw:this.deg()}}},Ep=33,ju={catch:["c","id","pts","combo","kind"],wrong:["w","id","out"],near:["n","id"],cue:["u","id","kind"],alert:["a","id"],cough:["g","id","who"],npc:["p","id","kind"],strike:["s","who","why","n"],call:["l","who"],lecture:["t","who"],event:["e","type","on"],say:["y","id","say","len","wait"]},s2=Object.fromEntries(Object.entries(ju).map(([i,[t,...e]])=>[t,[i,e]])),r2=new Set(["pts","combo","n","len","wait"]),Tp=new Set(["out","on"]),Qu=(i,t)=>i?{...ci[Ue.days[t]]}:{...Mi[t],r:Mi[t].r*Ue.calm};function Ap(i){let t=i.map(({id:n,fun:s,caught:r})=>({id:n,fun:Math.round(s),pay:Math.max(0,li.day-li.cut*r),ok:Math.round(s)>=Ue.quota})).sort((n,s)=>s.ok-n.ok||s.pay-n.pay||s.fun-n.fun||(n.id<s.id?-1:1)),e=0;return t.map((n,s)=>{let r=t[s-1];return(!r||r.pay!==n.pay||r.fun!==n.fun)&&(e=s+1),{...n,rank:n.ok?e:0}})}var Rp=(i,t,e,n,s)=>({mode:i==="boss"?"boss":"staff",seat:i,hunt:t,cfg:Qu(t,e),favs:n,seed:s}),$c=class extends Si{constructor({me:t,crew:e,level:n=0,favs:s={},seed:r=Date.now()}){super(Rp(t,e.includes("boss"),n,s,r)),this.live=!0,this.level=n,this.len=this.left=Ue.len,this.hearts=1/0,this.wire=[],this.no=0,this.jury=[],this.crew(e)}get humans(){return[...this.hunt?["boss"]:[],...this.players.map(t=>t.id)]}crew(t){t.includes("boss")!==this.hunt&&this.swap(!this.hunt);for(let e of[...this.players])e!==this.me&&!t.includes(e.id)&&this.quit(e);for(let e of t){let n=this.byId[e];n&&!n.me&&this.join(n)}this.hunt?this.cfg.want=Math.max(2,ci[Ue.days[this.level]].want-Ue.fewer*this.players.length):this.cfg.visit=Mi[this.level].visit*(1+Ue.crowd*(this.players.length-1))}join(t){t.partner&&(t.partner.partner=null,t.partner=null),this.sitDown(t),Object.assign(t,{state:"work",kind:null,tea:!1,paper:!1,huff:0,aware:0,net:null}),t.work===void 0?this.enroll(t):(t.me=!0,t.cool=1e9,t.lock=0,t.ctxOn=null,this.players.push(t))}quit(t){t.me=!1,t.cool=this.rand(3,8),t.aware=0,t.lock=0,t.call=!1,t.net=null,this.players=this.players.filter(n=>n!==t);let e=this.boss;e.who===t&&(e.who=null,this.hunt||(e.st="look",e.timer=1,e.act=0)),t.sit&&!t.ctxOn?(t.state="work",t.kind=null):(t.sit&&Object.assign(t,{sit:!1},cn({sx:t.x,sz:t.z,yaw:t.yaw})),this.goBack(t,1.4)),t.ctxOn=null}swap(t){let e=this.boss,n=this.cfg.events;if(this.hunt=t,this.cfg={...Qu(t,this.level),events:n},this.jury=[],Object.assign(e,{act:0,crouch:!1,who:null,path:null,net:null,v:0,noise:0}),t)e.st==="sit"&&Object.assign(e,cn(on.find(s=>s.boss))),e.st="play";else{e.st="look",e.timer=1;for(let s of this.players)s.sinceVisit=this.cfg.visit-this.rand(...this.cfg.first)}}emit(t,e={}){super.emit(t,e),ju[t]&&this.tell(t,e)}tell(t,e){let[n,...s]=ju[t];this.wire.push({left:3,s:[++this.no%4096,n,...s.map(r=>Tp.has(r)?e[r]?1:0:e[r]??"")].join()})}talk(t,e,n=2.2,s=0){super.talk(t,e,n,s),this.tell("say",{id:t===this.boss?"boss":t.id,say:t.say,len:n,wait:s})}step(t,e={}){if(this.over)return;this.t+=t,this.left=Math.max(0,this.left-t),this.stepEvent(t);let n=this.boss;this.hunt?(this.me===n?this.stepBossPlayer(t,e):this.stepBossFar(t),n.sorry=Math.max(0,(n.sorry||0)-t),n.sayT>0&&(n.sayT-=t),this.settle(t)):this.stepBossAI(t);for(let s of this.players)s===this.me?this.stepMe(t,e,s):this.stepFar(t,s),s.state==="slack"&&(s.hot=this.t),this.hunt&&this.act(t,s);if(this.stepStaff(t),this.hunt)for(let s of this.staff)(s.state==="slack"||s.state==="hide")&&(s.away=this.t);this.me===n&&this.findTarget(),this.left<=0&&this.finish(!0)}out(){}busted(t){this.hunt?t.sus=.95:super.busted(t)}idle(t){this.hunt?(t.work=35,this.emit("call",{who:t.id})):super.idle(t)}scold(t,e,n){super.scold(t,e,n),t.me&&(t.lock=2,t.kind=null,t.strikes++,t.sus=0)}act(t,e){if(e.state!=="slack"){e.aware=0,e.cue=1.6;return}let n=Vt(e,this.boss),s=this.alarm(e,He[e.kind],n,this.cfg.see,this.cfg.hear);e.aware=s?Math.min(.92,e.aware+s*t):Math.max(0,e.aware-.22*t),(e.cue-=t)<=0&&(e.cue=this.rand(2.6,4.2),n<9.5&&this.emit("cue",{id:e.id,kind:e.kind}))}judge(t){this.jury.push({e:t,t:Ue.wait,was:t.state})}settle(t){for(let e of this.jury)if((e.t-=t)<=0){let{e:n,was:s}=e,r=this.boss;if(n.state==="scold")continue;if(n.me&&!(s==="slack"&&n.state==="slack")&&(s!=="work"||n.state!=="work"||this.t-(n.hot??-9)<Ue.mercy+Ue.wait)){this.emit("near",{id:n.id});continue}if(!n.me&&!["slack","hide"].includes(n.state)&&this.t-(n.away??-9)<Ue.mercy+Ue.wait){this.emit("near",{id:n.id});continue}let a=this.wrong;super.judge(n),this.wrong===a?r.act=Ue.scold:(r.act=r.sorry=Ue.sorry,this.talk(r,qf,Ue.sorry,.3))}this.jury=this.jury.filter(e=>e.t>0)}feed(t,e){let n=t==="boss"?this.boss:this.byId[t],s=new Xc(e);if(!n||t!=="boss"&&!n.me||e.length<7)return;let r={...s.at(),t:this.t},a=s.one(),o=s.one();if(t!=="boss"){if(Object.assign(r,{sit:!!(a&1),desk:!!(a&2),state:Hc[a>>2],kind:Vc[o]}),!["work","slack","hide"].includes(r.state)||r.state!=="work"&&!r.kind)return;n.net=r;return}if(!this.hunt||e.length<9)return;Object.assign(r,{crouch:!!a,v:o/10,grab:s.one(),who:s.one()});let c=n.net;if(n.net=r,c&&c.grab!==r.grab){let l=this.staff[r.who];n.act=.6,l&&l.state!=="scold"&&Vt(r,l)<Fi+1.2&&(n.act=1.25,n.yaw=Math.atan2(l.x-r.x,l.z-r.z),this.judge(l))}}near(t,e,n){let s=Vt(t,e)>2.5,r=s?1:Math.min(1,n*14);t.x+=(e.x-t.x)*r,t.z+=(e.z-t.z)*r,t.yaw=ke(t.yaw+ke(e.yaw-t.yaw)*r)}stepBossFar(t){let e=this.boss,n=e.net;e.act=Math.max(0,e.act-t),this.comboT-=t,this.comboT<=0&&(this.combo=0),n&&(e.act<=.4&&this.near(e,n,t),e.crouch=n.crouch,e.v=n.v,e.noise=e.crouch?e.v>.3?.8:0:e.v/2.75*4.3)}stepFar(t,e){if(e.head*=1-Math.min(1,t*6),!this.free(t,e))return;let n=e.net;if(n){let s=this.t-n.t<4,r=e.x,a=e.z;e.state=s?n.state:"work",e.kind=e.state==="work"?null:n.kind,e.sit=n.sit,e.ctxOn=n.sit&&!n.desk,n.sit&&n.desk?this.sitDown(e):(this.near(e,n,t),e.v=n.sit?0:Math.hypot(e.x-r,e.z-a)/t)}this.feel(t,e)}snap(){let t=this.boss,e=t.who?this.staff.indexOf(t.who):63,n=Gc(this.t*Ep)+ze(this.ev?this.dark?1:2:0)+Wc(t)+ze((t.head+2)*16)+ze(wp.indexOf(t.st))+ze((t.crouch?1:0)+(t.act>0?2:0)+(t.sorry>0?4:0))+ze(e)+ze(t.v*10);for(let r of this.staff){let a=r.sit&&!r.ctxOn,o=(r.state==="slack"||r.state==="hide")&&r.kind;n+=ze((r.sit?1:0)+(a?2:0)+(r.paper?4:0)+Hc.indexOf(r.state)*8),o&&(n+=ze(Vc.indexOf(r.kind))+ze((r.head+2)*16)+(this.hunt?ze(r.aware*63):"")),a||(n+=Wc(r))}n+=ze(this.players.length);for(let r of this.players)n+=ze(this.staff.indexOf(r))+Gc(r.fun*4)+ze(r.work*.63)+ze(r.sus*63)+ze(r.caught);let s=this.wire.map(r=>(r.left--,r.s));return this.wire=this.wire.filter(r=>r.left>0),`${n}|${s.join(";")}`}report(){return{hit:Object.fromEntries(this.staff.filter(t=>t.caught).map(t=>[t.id,t.caught])),fun:Object.fromEntries(this.players.map(t=>[t.id,Math.round(t.fun)])),boss:this.hunt?[this.caught,this.wrong]:null}}board(){return Ap(this.players)}},a2=.14,qc=class extends Si{constructor({me:t,hunt:e,level:n=0,favs:s={}}){super(Rp(t,e,n,s,1)),this.live=!0,this.level=n,this.len=this.left=Ue.len,this.hearts=1/0,this.snaps=[],this.rt=null,this.age=0,this.last=-1,this.grabs=0,this.aim=63,this.stats={},this.fix=0;for(let r of this.staff)Object.assign(r,{state:"work",kind:null});this.me!==this.boss&&(this.me.coughCd=1e9)}get quiet(){return this.snaps.length?this.age:0}feed(t){let[e,n]=t.split("|"),s=new Xc(e),r={t:s.two()/Ep};if(this.snaps.length&&r.t<this.snaps.at(-1).t)return;r.ev=s.one(),r.boss={...s.at(),head:s.one()/16-2,st:wp[s.one()]};let a=s.one();Object.assign(r.boss,{crouch:!!(a&1),act:!!(a&2),sorry:!!(a&4),who:s.one(),v:s.one()/10});let o=r.boss.st==="play";r.staff=this.staff.map(c=>{let l=s.one(),h={sit:!!(l&1),desk:!!(l&2),paper:!!(l&4),state:Hc[l>>3],kind:null,head:0,aware:0};return(h.state==="slack"||h.state==="hide")&&(h.kind=Vc[s.one()],h.head=s.one()/16-2,o&&(h.aware=s.one()/63)),Object.assign(h,h.desk?{x:c.seat.sx,z:c.seat.sz,yaw:c.seat.yaw}:s.at())}),this.stats={};for(let c=s.one();c>0;c--)this.stats[this.staff[s.one()]?.id]={fun:s.two()/4,work:s.one()/.63,sus:s.one()/63,caught:s.one()};o!==this.hunt&&(this.hunt=o,this.cfg=Qu(o,this.level),o||this.emit("swap")),this.snaps.push(r),this.snaps.length>12&&this.snaps.shift(),this.age=0;for(let c of n?n.split(";"):[])this.hear(c.split(","))}hear([t,e,...n]){if(t=+t,this.last>=0&&((t-this.last+4096)%4096>2048||t===this.last))return;this.last=t;let[s,r]=s2[e]||[];if(!s)return;let a=Object.fromEntries(r.map((l,h)=>[l,r2.has(l)?+n[h]:Tp.has(l)?n[h]==="1":n[h]])),o=a.id==="boss"?this.boss:this.byId[a.id],c=this.boss;if(s==="say"){o&&(o.say=a.say,o.sayMax=a.len,o.sayT=a.len+a.wait);return}s==="cough"&&o&&(o.coughT=1.2),s==="wrong"&&(o&&(o.huff=2.2),this.wrong++,this.me===c&&(c.act=c.sorry=Ue.sorry)),s==="catch"&&(this.caught++,this.log.push({id:a.id,kind:a.kind}),o===this.me&&this.jail(2),this.me===c&&(c.act=Ue.scold)),s==="strike"&&a.who===this.me.id&&this.jail(2.4),this.emit(s,a)}jail(t){let e=this.me;Object.assign(e,{lock:t,state:"scold",kind:null,sus:0}),this.fix=t+1}busted(){}idle(){}out(){}judge(t){this.grabs=(this.grabs+1)%64,this.aim=this.staff.indexOf(t)}step(t,e={}){if(this.over||!this.snaps.length)return;let n=this.snaps,s=n.at(-1),r=this.boss,a=this.me;this.age+=t,this.t=s.t+Math.min(this.age,.5),this.left=Math.max(0,this.len-this.t),this.dark=s.ev===1,this.ev=s.ev?{type:this.dark?"dark":"tea"}:null;let o=s.t+Math.min(this.age,.25)-a2;this.rt===null||Math.abs(o-this.rt)>.6?this.rt=o:this.rt+=t*(1+le((o-this.rt)*2,-.3,.3));let c=n.length-1;for(;c>0&&n[c-1].t>=this.rt;)c--;let l=n[c],h=n[Math.max(0,c-1)],u=l===h?1:le((this.rt-h.t)/(l.t-h.t||1),0,1),f=(m,x,g)=>{let p=Vt(x,g)>1.6;m.x=p?g.x:x.x+(g.x-x.x)*u,m.z=p?g.z:x.z+(g.z-x.z)*u,m.yaw=ke(x.yaw+ke(g.yaw-x.yaw)*u),m.head=x.head+(g.head-x.head)*u};if(a!==r){let m=l.boss;f(r,h.boss,m),r.st=m.st,r.crouch=m.crouch,r.v=m.v,r.act=m.act?1:0,r.sorry=m.sorry?1:0,r.who=this.staff[s.boss.who]||null,r.noise=r.crouch?r.v>.3?.8:0:r.v/2.75*4.3}else r.sorry=Math.max(0,(r.sorry||0)-t);if(r.sayT>0&&(r.sayT-=t),this.staff.forEach((m,x)=>{for(let I of["huff","sayT","sweat","smug"])m[I]>0&&(m[I]-=t);if(m===a)return;let g=h.staff[x],p=l.staff[x],v=m.state,M=m.x,_=m.z;f(m,g,p),m.sit=p.sit,m.state=p.state,m.kind=p.kind,m.paper=p.paper,m.aware=p.aware,m.v=m.sit?0:Math.hypot(m.x-M,m.z-_)/t,v==="scold"&&m.state==="work"&&(m.sweat=6),v==="hide"&&m.state==="work"&&(m.smug=1.4)}),a===r){this.stepBossPlayer(t,e),this.findTarget();return}this.fix-=t,a.lock<=0&&this.fix<=0&&s.staff[this.staff.indexOf(a)].state==="scold"&&this.jail(1),this.stepMe(t,e,a);let d=this.stats[a.id];if(d){let m=Math.min(1,t*5);a.fun+=(d.fun-a.fun)*m,a.work+=(d.work-a.work)*m,a.sus+=(d.sus-a.sus)*Math.min(1,t*14),a.caught=a.strikes=d.caught}}pack(){let t=this.me;if(t===this.boss)return Wc(t)+ze(t.crouch?1:0)+ze(t.v*10)+ze(this.grabs)+ze(this.aim);let e=t.state==="scold"?"work":t.state;return Wc(t)+ze((t.sit?1:0)+(t.sit&&!t.ctxOn?2:0)+Hc.indexOf(e)*4)+ze(Math.max(0,Vc.indexOf(t.kind)))}settle(t){for(let e of this.staff)e.caught=t.hit?.[e.id]||0;this.ends=Object.entries(t.fun||{}).filter(([e])=>this.byId[e]).map(([e,n])=>({id:e,fun:n,caught:this.byId[e].caught})),t.boss&&([this.caught,this.wrong]=t.boss),this.finish(!0)}board(){return Ap(this.ends||[])}};var o2="https://graceyiyo-cloud.github.io/moyu-office/",nf=(i,t=document)=>t.querySelector(i),ie,tf=null,lt=null,nr=0,er=0,Yc=0,sf="",qa=null,ef=null,Cp=i=>{ie=i},rf=()=>!!lt,dn=()=>!!lt?.net.host,af=()=>(new URLSearchParams(location.search).get("r")||"").match(/^\d{4}$/)?.[0],Ip=i=>`${location.protocol==="https:"?location.origin+location.pathname:o2}?r=${lt.net.code}${i?"&openExternalBrowser=1":""}`,of=()=>tf||(tf=new Promise((i,t)=>{let e=nf('script[src*="app.js"]')?.src.split("?v=")[1],n=document.createElement("script");n.src=`net.js${e?`?v=${e}`:""}`,n.onload=()=>i(window.MoyuNet),n.onerror=()=>{tf=null,n.remove(),t(new Error("net"))},document.head.append(n)})),Pp=()=>cf(lt.net.code),cf=i=>{history.pushState({s:"room"},"",`${location.pathname}?r=${i}#room`)};async function Lp(){let i=++nr;try{let t=await of(),e=await t.create(Xt.liveLv??1);if(i!==nr){e.leave();return}cf(e.code),Dp(e),uf()}catch{i===nr&&(ie.note("連不上，請檢查網路"),ie.show("online"))}}async function Zc(i,t){let e=++nr;t&&cf(i),ie.show("room");try{let n=await of(),s=await n.join(i);if(e!==nr){s?.leave&&!s.host&&s.leave();return}if(!s||s==="old"){ie.note(s?"版本不同，請重新整理":"沒有這間房"),history.back();return}Dp(s)}catch{e===nr&&(ie.note("連不上，請檢查網路"),history.back())}}function Dp(i){lt={net:i,seats:{},p:{},ok:{},ask:0,info:null,st:0,tried:!1,linked:!0,done:0},i.listen(l2)}function Up(){if(nr++,!lt)return;let i=lt;lt=null,hf(),i.net.leave(Pi(i))}var Pi=(i=lt)=>Object.keys(i.seats).find(t=>i.seats[t]===i.net.uid)||null,Ya=i=>{let t=lt.seats[i];return!!t&&(t===lt.net.uid||lt.p[t]===!0)},Jc=()=>Object.keys(lt.seats).filter(Ya),c2=()=>Jc().length,Kc=i=>i===lt.net.owner||lt.ok[i]===(lt.info.st||0)+1,Np=()=>Jc().filter(i=>!Kc(lt.seats[i])).length,kp=()=>lt?Object.entries(lt.p).filter(([i,t])=>t&&i!==lt.net.uid).length:0;function l2(i,t){if(!lt)return;let e=ie.sim(),n=ie.game()?.live;if(i==="link"){lt.linked&&!t&&ie.note("連線中斷，重新連線中"),lt.linked=t;return}if(i==="in"){if(n&&e.feed){let s=Object.keys(lt.seats).find(r=>lt.seats[r]===t[0]);s&&e.feed(s,t[1])}return}if(i==="s"){t&&n&&!e.over&&e.feed(t);return}if(i==="end"){lt.end=t,n&&t&&!e.over&&h2(e,t);return}if(i==="seat"&&(lt.seats=t||{},!lt.tried)){lt.tried=!0;let s=Xt.liveSeat;!Pi()&&s&&s!=="boss"&&!Ya(s)&&Op(s)}if(i==="p"&&(lt.p=t||{}),i==="ready"&&(lt.ok=t||{}),i==="info"){if(!t){let r=lt;lt=null,hf(),r.net.gone=!0,r.net.leave(),ie.gone();return}let s=lt.info;lt.info=t,dn()||(t.go&&t.st!==lt.st&&Pi()&&(!s||!s.go||s.st!==t.st)?zp():!t.go&&n&&!e.over&&setTimeout(()=>{let r=ie.game();lt&&r?.live&&!ie.sim().over&&!(lt.info.go&&lt.info.st===lt.st)&&(ie.note("這一場中斷了"),ie.toRoom())},1500))}if(n&&dn()&&!e.over&&(i==="seat"||i==="p")&&e.crew([...new Set([e.me===e.boss?"boss":e.me.id,...Jc()])]),ie.state()==="room")ie.show("room");else if(lt.info){let s=".card.live [data-b]",r=nf(s),a=Qc("再一場","again");if(r&&!a.includes(`data-b="${r.dataset.b}"`)){let o=document.activeElement===r;r.outerHTML=a,o&&nf(s).focus()}}}async function Op(i){if(!lt||lt.sitting)return;let t=Pi();if(t===i)return;lt.sitting=!0;let e=await lt.net.sit(i,t);lt&&(lt.sitting=!1,e?(Xt.liveSeat=i,Un()):lt.info&&ie.note("這個位子有人坐了"))}var h2=(i,t)=>{try{let e=JSON.parse(t);e.st===lt.st&&i.settle(e)}catch{}};function Fp(i){er=Yc=0,sf="",lt.done=0,lt.lost=!1,ie.start(i,lt.info.lv),Vp(!0)}function zp(){let i=Pi();!i||!lt.info?.go||(lt.st=lt.info.st,Fp(new qc({me:i,hunt:Ya("boss"),level:lt.info.lv,favs:Ks()})))}function Bp(){if(!lt||!Pi())return;if(!dn()){zp();return}let i=Np(),t=Date.now()-lt.ask;if(i&&!(t>600&&t<3500)){t>600&&(lt.ask=Date.now(),ie.note(`還有 ${i} 人沒準備，再按一次直接開始`));return}lt.ask=0;let e=lt.st=(lt.info.st||0)+1;lt.info={...lt.info,st:e,go:!0},lt.net.start(e).catch(()=>ie.note("連線不穩，請再試一次")),Fp(new $c({me:Pi(),crew:Jc(),level:lt.info.lv,favs:Ks()}))}function Hp(){!lt?.info||!Pi()||dn()||lt.net.ready(Kc(lt.net.uid)?null:(lt.info.st||0)+1).catch(()=>ie.note("連線不穩，請再試一次"))}function Za(i,t){if(!lt)return;if(er+=t,Yc+=t,dn()){if(i.over){lf(i);return}er>=.1&&(er=Math.min(er-.1,.05),lt.net.cast(i.snap()));return}if(i.quiet>15&&!lt.lost){lt.lost=!0,ie.note("連線中斷，先回房間"),ie.toRoom();return}let e=i.pack();(e!==sf&&er>=.1||Yc>1.5)&&(lt.net.send(e)&&(sf=e,Yc=0),er=0)}function lf(i){lt&&(dn()&&lt.done!==lt.st&&(lt.done=lt.st,lt.net.finish(lt.st,i.report()).catch(()=>{})),hf())}function hf(){Vp(!1),jc(!1)}function jc(i,t){if(!i){qa?.terminate(),qa=null;return}if(!(qa||!dn()))try{let e=URL.createObjectURL(new Blob(["setInterval(()=>postMessage(0),50)"]));qa=new Worker(e),URL.revokeObjectURL(e);let n=performance.now();qa.onmessage=()=>{let s=performance.now(),r=Math.min(1,(s-n)/1e3);for(n=s;r>.001;r-=.05)t(Math.min(r,.05))}}catch{}}async function Vp(i){try{i?ef=await navigator.wakeLock?.request("screen"):(await ef?.release(),ef=null)}catch{}}var Gp=()=>ie.page("連線",'<div class="cells two lob"><button data-act="mkroom"><em>找大家來</em><b>開房間</b></button><label><em>輸入房號</em><input class="code" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" enterkeyhint="go" placeholder="0000" aria-label="房號"></label></div>');function Qc(i,t){let e=Np(),n=t?Gt(t):"",[s,r,a]=Pi()?dn()?e?[`等 ${e} 人準備`,"live"," alt"]:[n+i,"live",""]:lt.p[lt.net.owner]!==!0?["開房的人不在"]:lt.info.go?["加入","live",""]:Kc(lt.net.uid)?[`${Gt("check")}已準備`,"ready"," alt"]:[t?n+i:"準備","ready",""]:["先選座位"];return`<button class="go${a||""}" data-act="${r||""}" data-b="${r||""}${a||""}${e}"${r==="ready"?` aria-pressed="${!!a}"`:""}${r?"":' disabled=""'}>${s}</button>`}function Wp(){if(!lt?.info)return ie.page("房間",'<p class="wait" role="status">連線中</p>');let i=Pi(),t=lt.info,e=Ya("boss"),n=dn(),s=i==="boss",r=e?Ue.days.map(o=>ci[o]):Mi,a=o=>{let c=o.boss?"boss":o.id,l=lt.seats[c],h=!!l&&l!==lt.net.uid&&Ya(c),u=h&&(!s||o.boss),f=l===lt.net.uid,d=(u||f)&&!(f&&n)&&Kc(l);return{cls:l===lt.net.uid?"on":u?"took":"",off:u,note:u?`，有人坐了${d?"，準備好了":""}`:o.boss&&!e?"，現在是電腦":"",html:`${o.boss?`<small>${e?"真人":"電腦"}</small>`:""}${d||u&&!o.boss?`<u>${Gt(d?"check":"person")}</u>`:""}`}};return ie.page(`房間 ${lt.net.code}<small>${c2()} 人</small>`,`<div class="cells seg">${r.map((o,c)=>`<button data-lv="${c}" class="${c===t.lv?"on":""}" aria-pressed="${c===t.lv}" ${n?"":"disabled"}><b>${ie.esc(ni(o.n))}</b><small>${o.note}</small></button>`).join("")}</div><div class="scroll">${ie.chart(a,"button",!0)}</div>${Qc("開始")}`,Wa()?`<button class="ic" data-act="invite" aria-label="邀請">${Gt("invite")}</button><button class="ic" data-act="pass" aria-label="輸入密語">${Gt("lock")}</button>`:`<button class="pill" data-act="invite">${Gt("invite")}邀請</button>`)}async function uf(){if(!lt)return;ie.nav("invite");let i=await of();ie.sheet(`<button class="ic share" data-act="back" aria-label="關閉">${Gt("x")}</button><h2>房號 ${lt.net.code}</h2><div class="qr">${i.qr(Ip())}</div><div class="btns h"><button class="go" data-act="send">${Gt("share")}分享</button><button class="go alt" data-act="link">${Gt("copy")}複製連結</button></div>`)}async function Xp(i){if(!lt)return;let t=`來摸魚辦公室一起玩，房號 ${lt.net.code}`,e=Ip(!0);try{!i&&navigator.share?await navigator.share({text:t,url:e}):(await navigator.clipboard.writeText(i?e:`${t}
${e}`),ie.note("已複製，可以貼到 LINE"))}catch(n){n.name!=="AbortError"&&ie.note("無法分享")}}function $p(i){lt?.info&&!ie.game()&&Op(i)}function qp(i){!dn()||i===lt.info.lv||(lt.info.lv=i,Xt.liveLv=i,Un(),ie.show("room"),lt.net.level(i).catch(()=>{}))}function Yp(i){let t=i.board(),e=i.mode==="boss",n=t.find(a=>a.id===i.me.id),s=t.find(a=>a.rank===1),r=e?i.caught?"下班":"一個都沒抓到":n?n.rank?`第 ${n.rank} 名`:"今天太認真了":"下班";return{top:s?.id,html:`${s?ie.face(s.id):""}<h2>${r}</h2>${e?`<div class="nums"><div><b>${i.caught}</b>抓到</div><div><b>${i.wrong}</b>冤枉</div></div>`:""}${t.length?`<section class="pay ranks"><h3>${Gt("crown")}摸魚名次</h3><ol>${t.map(a=>`<li${a.id===i.me.id?' class="me"':""}><b>${a.rank||"－"}</b><i>${ie.esc($e(a.id))}</i><span>${a.pay} 元</span><span>摸魚 ${a.fun}</span></li>`).join("")}</ol></section>`:""}`}}var Et=(i,t=document)=>t.querySelector(i),ir=(i,t=document)=>[...t.querySelectorAll(i)],Xn=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),to=Et("#hud"),$r=Et("#screen"),me=Et("#sheet"),Ja=Et("#pad"),tl=Et("#stick"),nl=document.documentElement,em=matchMedia("(pointer:coarse)").matches;em?nl.classList.add("touch"):nl.classList.add("keys");var Tt,Q,Ka=null,ji="home",Lt=null,Nn=!1,Sn=0,qr=1,Zp=0,Rt={sx:0,sy:0,keys:new Set,sneak:!1,shift:!1,grab:!1,home:!1,hold:null,ctx:!1},f2=[[oi.x,oi.mid-oi.x],[oi.mid,oi.x+oi.w-oi.mid]];function il(i,t="button",e=!1){return`<div class="chart">${f2.map(([n,s])=>`<div class="half" style="--w:${s}">${on.filter(r=>r.chart[0]>=n&&r.chart[0]<n+s).map(r=>{let[a,o,c,l]=r.chart,h=i(r)||{},u=`left:${(a-n)/s*100}%;top:${(o-oi.y)/oi.h*100}%;width:${c/s*100}%;height:${l/oi.h*100}%`,f=r.vacant||r.boss&&!e||t!=="button"?"div":"button";return`<${f} class="seat ${r.tall?"tall":""} ${r.vacant?"none":""} ${r.boss?"boss":""} ${h.cls||""}" style="${u}" ${f==="button"?`data-seat="${r.id}" aria-label="${Xn($e(r.id))}${h.note||""}"${h.off?" disabled":""}`:""}>${r.boss?`<b>${Xn($e("boss"))}</b>`:r.id==="-"?"":`<i>${r.id}</i>`}${r.vacant||r.boss?"":`<b>${Xn(_s(r.id))}</b>`}${h.html||""}</${f}>`}).join("")}</div>`).join("")}</div>`}var ja=i=>`<canvas class="face" data-face="${i}" width="220" height="220" aria-hidden="true"></canvas>`,nm=i=>i==="nap"?{o:{pose:"stand",face:"sleep"}}:{e:{state:"slack",kind:i}};function d2(){let i=Zs.map(t=>[t.id,Xt.tally[t.id]||0]).filter(t=>t[1]).sort((t,e)=>e[1]-t[1]).slice(0,3);return i.length<3?"":`<div class="rank"><h3>${Gt("crown")}摸魚榜</h3><div>${i.map(([t,e])=>`<div>${ja(t)}<b>${Xn($e(t))}</b><small>被抓 ${e} 次</small></div>`).join("")}</div></div>`}var mf=()=>`<section class="pay"><h3>${Gt("cash")}今日薪水排名</h3><ol>${Q.payroll().map(({pay:i,ids:t},e)=>`<li${i<li.day?' class="cut"':""}><div><small>第 ${e+1} 名</small><b>${i} 元</b></div><span>${t.map(n=>`<i class="${_s(n)?"":"no"}${n===Q.me.id?" me":""}">${Xn(_s(n)||n)}</i>`).join("")}</span></li>`).join("")}</ol></section>`,sl=i=>[0,1,2].map(t=>Gt("star").replace("<svg",`<svg class="${t<i?"on":""}"`)).join(""),gf={home:()=>`<section class="home"><h1>摸魚辦公室</h1><div class="cells three"><button data-go="boss"><em>抓偷懶</em><b>${Xn(ni("當老闆"))}</b></button><button data-go="staff"><em>偷偷摸魚</em><b>當員工</b></button><button data-go="online"><em>大家一起</em><b>連線</b></button></div><div class="row"><button class="pill" data-go="roster">${Gt("users")}名單</button>${Wa()?`<button class="pill" data-act="pass">${Gt("lock")}輸入密語</button>`:""}<button class="pill" data-act="sound" aria-label="聲音">${Gt(Xt.sound?"sound":"mute")}</button></div></section>`,boss:()=>el("今天星期幾",`<div class="cells days">${ci.map((i,t)=>{let e=Xt.days[t]||{};return`<button data-day="${t}"><em>${i.n}</em><b>${i.over?"不限":`抓 ${i.goal} 個`}</b><small>${i.note}</small><span class="st">${i.over?e.best?`<small>最多 ${e.best} 個</small>`:"":sl(e.stars||0)}</span></button>`}).join("")}</div>${d2()}`),staff:()=>el("坐哪一格",`<div class="cells seg">${Mi.map((i,t)=>`<button data-boss="${t}" class="${t===(Xt.lv||0)?"on":""}" aria-pressed="${t===(Xt.lv||0)}"><b>${Xn(ni(i.n))}</b><small>${i.note}</small><span class="st">${sl((Xt.bosses[t]||{}).stars||0)}</span></button>`).join("")}</div><div class="scroll">${il(i=>({cls:i.id===Xt.seat?"on":""}))}</div><button class="go" data-act="work" ${Xt.seat?"":"disabled"}>${Xt.seat?`${Xn($e(Xt.seat))} 上班`:"先選座位"}</button>`),roster:()=>el("名單",`<div class="scroll">${il(()=>({}),"button",!0)}</div>${Wa()?`<div class="foot"><button class="go" data-act="pass">${Gt("lock")}輸入密語</button></div>`:""}`,`<button class="pill" data-act="paste">${Gt("paste")}貼上</button><button class="pill" data-act="copy">${Gt("copy")}複製</button>`),online:()=>Gp(),room:()=>Wp()},el=(i,t,e="")=>`<section class="page"><div class="head"><button class="ic" data-act="back" aria-label="返回">${Gt("back")}</button><h2>${i}</h2>${e}</div><div class="body">${t}</div></section>`;function Di(i){ji=i;let t=Et(".scroll",$r)?.scrollLeft;$r.innerHTML=gf[i]?gf[i]():"";let e=Et(".scroll",$r);if(e){let n=Et(".seat.on",e);e.scrollLeft=t??(n?n.parentNode.offsetLeft+n.offsetLeft-e.clientWidth/2+n.offsetWidth/2:0)}Tt.setFaces(ir("[data-face]",$r).map(n=>({cv:n,id:n.dataset.face}))),pm()}function Ui(i,t){me.innerHTML=`<div class="card ${t?"wide":""}" role="dialog" aria-modal="true">${i}</div>`,me.hidden=!1}var eo=()=>{me.hidden=!0,me.innerHTML=""},wn=i=>{history.pushState({s:i},"",`#${i}`)};function im(i){wn(i),Mf(i)}function Mf(i){if(rf()&&!["room","invite","close","pause","play","result"].includes(i)){if(dn()&&kp()&&!Yr){Pp(),p2();return}Yr=!1,Lt&&xf(),Up()}if(i==="play"){Lt?yf():history.back();return}if(i==="pause"){Lt&&!Sn?m2():history.back();return}if(["edit","paste","pass","invite","close"].includes(i)){history.back();return}if(eo(),Lt&&xf(),gf[i]||(i="home"),i==="room"&&!rf()){let t=af();t?Zc(t):history.back();return}Di(i)}var Yr=!1;function p2(){Di("room"),wn("close"),Ui('<h2>關掉房間？</h2><p>其他人也會離開</p><div class="btns h"><button class="go" data-act="close">關掉</button><button class="go alt" data-act="back">留下</button></div>')}addEventListener("popstate",i=>{let t=i.state?.s||"home";if(!me.hidden&&!Lt&&(t==="roster"||t==="room")){eo(),Di(t);return}Mf(t)});function Sf(i,t,e,n=null){Lt={mode:i,level:t,seat:e,live:!!n},Sn=0,Nn=!1,qr=1,Ka=null,eo(),$r.innerHTML="",ji="play",Q=n||new Si({mode:i,level:t,seat:e,favs:Ks()}),Object.assign(Rt,{sneak:!1,shift:!1,grab:!1,home:!1,hold:null,ctx:!1,sx:0,sy:0}),Rt.keys.clear(),Tt.begin(Q),to.hidden=!1,_f=5,Et("#bPause").innerHTML=Gt(n?"x":"pause"),Et("#bPause").setAttribute("aria-label",n?"離開":"暫停"),Et("#lids").className="",cm(!0),b2(),rl(),Qa={},Qs(),tr(!0),pe("bell");let s=n?`live-${i}`:i,r=!Xt.seen[s];Xt.seen[s]=1,Un(),pn(ni(r?n&&i==="boss"?"有些位子是真人，找出來抓":n?"少被抓、多摸魚的人贏":i==="boss"?"黃圈裡有人偷懶，按抓就抓得到":"按住摸魚，老闆來了就放開":`${Q.cfg.n}　${Q.cfg.note}`),r?4200:2200)}function sm(i,t,e){wn("pause"),wn("play"),Sf(i,t,e)}function xf(){Lt?.live&&lf(Q),Lt=null,Nn=!1,Sn=0,to.hidden=!0,tr(!1),Et("#vig").style.opacity=0,Et("#lids").className="",rm()}function m2(){if(Nn=!Lt.live,Rt.hold=null,Rt.ctx=!1,Rt.keys.clear(),Rt.sx=Rt.sy=0,Et("#lids").className="",Lt.live){Ui(`<h2>遊戲還在進行</h2><div class="btns"><button class="go" data-act="resume">${Gt("play")}繼續</button><button class="go alt" data-act="${dn()?"over":"exit"}">${Gt(dn()?"check":"home")}${dn()?"結束這一場":"離開房間"}</button></div>`);return}tr(!1),Ui(`<h2>休息一下</h2><div class="btns"><button class="go" data-act="resume">${Gt("play")}繼續</button><button class="go alt" data-act="again">${Gt("again")}重來</button><button class="go alt" data-act="quit">${Gt("home")}離開</button></div>`)}function yf(){Nn=!1,eo(),Qs(),tr(!0)}function g2(){var a,o,c,l;if(Lt.live){x2();return}let i=Q.over,t=Lt.mode==="boss",e=Q.cfg;tr(!1);let n,s={};if(t){let h=(a=Xt.days)[o=Lt.level]||(a[o]={}),u=e.over&&Q.caught>(h.best||0),f={},d=null;h.best=Math.max(h.best||0,Q.caught),h.stars=Math.max(h.stars||0,i.stars);for(let m of Q.log)f[m.id]=(f[m.id]||0)+1,Xt.tally[m.id]=(Xt.tally[m.id]||0)+1,(!d||f[m.id]>f[d])&&(d=m.id),m.id===d&&(s=nm(m.kind));Un(),n=`<h2>${i.why==="hearts"?"冤枉太多人了":e.over?u?"新紀錄":"下班":i.win?"準時下班":"沒抓夠"}</h2>${e.over?"":`<div class="stars">${sl(i.stars)}</div>`}<div class="nums"><div><b>${Q.caught}</b>抓到</div><div><b>${Q.wrong}</b>冤枉</div><div><b>${Q.score}</b>分數</div></div>${mf()}${d&&f[d]>1?`<div class="king">${ja(d)}<div><small>今日摸魚王</small><b>${Xn($e(d))}</b></div><em>${f[d]} 次</em></div>`:""}${il(m=>({html:f[m.id]?`<em>${f[m.id]>1?f[m.id]:"抓"}</em>`:""}),"div")}`}else{let h=(c=Xt.bosses)[l=Lt.level]||(c[l]={});h.stars=Math.max(h.stars||0,i.stars),Un();let u=Object.entries(Q.funBy).sort((f,d)=>d[1]-f[1]).slice(0,4);s=i.win?{o:{pose:"cheer",face:"fun"}}:i.why==="strikes"?{e:{state:"scold"}}:{e:{sweat:1}},n=`${ja(Q.me.id)}<h2>${i.win?"摸魚成功":i.why==="strikes"?"被請去會議室":"今天太認真了"}</h2><div class="stars">${sl(i.stars)}</div>${mf()}${u.length?`<div class="list">${u.map(([f,d])=>`<div>${Gt(f)}${He[f].n}<b>${Math.round(d)}</b></div>`).join("")}</div>`:""}`}let r=t&&i.win&&!e.over&&Lt.level<ci.length-1;pe(i.win?"win":"lose"),history.replaceState({s:"result"},"","#result"),Ui(`<button class="ic share" data-act="share" aria-label="分享">${Gt("share")}</button>${n}<div class="btns h">${r?`<button class="go full" data-act="next">${ci[Lt.level+1].n}</button>`:""}<button class="go ${r?"alt":""}" data-act="again">${Gt("again")}再一次</button><button class="go alt" data-act="quit">${Gt("home")}離開</button></div>`,t),Et(".card",me).classList.toggle("mine",!t),Tt.setFaces(ir("[data-face]",me).map(h=>({cv:h,id:h.dataset.face,...s})))}function x2(){let{top:i,html:t}=Yp(Q),e=Q.mode==="boss",n=i===Q.me.id||e&&Q.caught>0;tr(!1),pe(n?"win":"lose"),history.state?.s==="pause"?wn("result"):history.replaceState({s:"result"},"","#result"),Ui(`${t}${mf()}<div class="btns h">${Qc("再一場","again")}<button class="go alt" data-act="lobby">${Gt("users")}回房間</button></div>`,!0),Et(".card",me).classList.add("live"),Tt.setFaces(ir("[data-face]",me).map(s=>({cv:s,id:s.dataset.face,o:{pose:"cheer",face:"fun"}})))}async function y2(){let i=location.protocol==="https:"?location.origin+location.pathname:"https://graceyiyo-cloud.github.io/moyu-office/",t=Q.cfg,e=Lt.mode==="boss"?`我在摸魚辦公室${t.n}抓到 ${Q.caught} 個人偷懶，換你試試`:Q.over.win?`我在${t.n}眼皮底下摸魚成功，換你試試`:`我摸魚被${t.n}抓到了，換你試試`;try{navigator.share?await navigator.share({text:e,url:i}):(await navigator.clipboard.writeText(`${e}
${i}`),bs("已複製，可以貼到 LINE"))}catch(n){n.name!=="AbortError"&&bs("無法分享")}}function rm(){Q=new Si({mode:"boss",level:0,favs:Ks()}),Ka=new ca(Q,.7),Tt.fps=!1,Tt.begin(Q),Tt.rig.yaw=2.7}var Qa={},Jp;function pn(i,t=1800){let e=Et("#toast");e.textContent=i,e.classList.add("on"),clearTimeout(Jp),Jp=setTimeout(()=>e.classList.remove("on"),t)}var _f=-9;function Li(i,t){Xt.seen[i]||Q.t<_f||Et("#toast").classList.contains("on")||(_f=Q.t+7,Xt.seen[i]=1,Un(),pn(t,3400))}function am(i,t=34){let e=Tt.h<520?90:176,n=Tt.h<520?90:Tt.w<Tt.h?250:130,s=(Tt.h-e-n)/2;return{x:Tt.w/2-Math.sin(i)*(Tt.w/2-t),y:e+s-Math.cos(i)*s}}var om=i=>ke(Math.atan2(i.x-Q.me.x,i.z-Q.me.z)-Tt.rig.yaw);function _2(i,t){let e=Q.byId[i.id],n=Vt(e,Q.me),s=Tt.screen(t.px,1.75,t.pz),r=s.ok&&s.x>20&&s.x<Tt.w-20&&s.y>110&&s.y<Tt.h-120,a=om(e);if(pe("cue",{k:i.kind,v:le(1.1-n/10,.12,1),pan:le(-Math.sin(a),-1,1)*.8}),r&&(Q.inReach(e)||Q.exposed(e))||ir(".cue").length>2)return;let o=r?{x:le(s.x,50,Tt.w-50),y:s.y}:am(a,54),c=document.createElement("div");for(let l=0;l<3;l++)ir(".cue").some(h=>Math.abs(h.offsetLeft-o.x)<104&&Math.abs(h.offsetTop-o.y)<28)&&(o.y+=o.y<Tt.h/2?30:-30);c.className="cue",c.textContent=Yf[i.kind],c.style.cssText=`left:${o.x}px;top:${o.y}px;font-size:${Math.round(26-n)}px`,to.prepend(c),setTimeout(()=>c.remove(),1500),r||Li("cue","聽到聲音了，往那邊找")}function v2(){let i=Q.me,t=nl.classList.contains("keys")&&!em;if(Lt.mode==="boss"){let e=Q.staff.find(n=>n.state==="slack"&&Vt(n,i)<7&&Q.exposed(n)&&Tt.screen(n.x,1.4,n.z).ok);e&&Li("reach","黃圈裡偷懶的人都抓得到"),e&&e.aware>.45&&!i.crouch&&Li("ring","圈圈滿了就會收手，試試躡腳"),Q.staff.some(n=>(n.state==="print"||n.paper)&&Vt(n,i)<3.5)&&Li("print","去影印的人在做事，不能抓")}else Q.hunt&&Vt(Q.boss,i)<Fi+2.5&&Li("circle",ni("在老闆的黃圈裡偷懶會被抓")),Q.sus>.18&&i.state==="slack"&&Li("seen","被看到了，先放開"),i.state==="slack"&&(Q.fresh[i.kind]??1)<An.stale+.08&&Li("stale","同一招膩了，換一個"),Q.work<24&&Li("work","工作條快沒了，放開做點事"),Q.strikes&&Q.boss.st==="stare"&&Li("glare",ni("等老闆走開再摸")),Q.t>18&&i.sit&&Q.sus<.05&&Li("stand",t?"按方向鍵可以離開座位":"推搖桿可以離開座位")}function b2(){let i=Q.cfg;to.dataset.m=Lt.mode,Et("#goal").innerHTML=Lt.mode==="staff"?`<div class="meters"><div class="f"><span>摸魚</span><u><s></s></u>${Lt.live?"<b></b>":""}</div><div class="w"><span>工作</span><u><s></s></u></div></div>`:i.over||Lt.live?'<div class="count">抓到<b>0</b>個</div>':`<div class="stamps" style="--n:${Math.ceil(i.goal/2)}">${Array.from({length:i.goal},(t,e)=>`<i>${e+1}</i>`).join("")}</div>`,Et("#eye").innerHTML=Gt("eye"),Et("#eye").hidden=!0,Et("#warn").innerHTML=Gt("foot")}function rl(){Et("#lives").innerHTML=Lt.live?Lt.mode==="boss"?"":`<b>${Math.max(0,li.day-li.cut*Q.me.caught)} 元</b>`:Lt.mode==="boss"?[0,1,2].map(i=>Gt("heart").replace("<svg",`<svg class="${i<Q.hearts?"on":""}"`)).join(""):[0,1,2].map(i=>`<i class="slip ${i<Q.strikes?"on":""}">${i<Q.strikes?"警":""}</i>`).join("")}var Zr="";function cm(i){let t=Lt.mode==="boss"?"boss":Q.me.sit&&!Q.ctxOn?"sit":"up";t===Zr&&!i||(Zr=t,Ja.className=t==="boss"?"":`staff ${t}`,to.classList.toggle("sit",t==="sit"),Ja.innerHTML=t==="boss"?`<button class="act" data-k="sneak" aria-pressed="false">${Gt("foot")}躡腳<kbd>Shift</kbd></button><button class="act big idle" data-k="grab">${Gt("grab")}抓<kbd>空白鍵</kbd></button>`:t==="sit"?`<div class="acts">${Tn.map((e,n)=>`<button class="act" data-hold="${e}">${Gt(e)}${{phone:"手機",snack:"零食",shop:"網拍",video:"影片",nap:"睡覺"}[e]}<u><s></s></u><kbd>${n+1}</kbd></button>`).join("")}</div>`:`<button class="act" data-k="home" aria-pressed="false">${Gt("sit")}回座位<kbd>R</kbd></button><button class="act big ctx" data-k="ctx" disabled></button>`,Qa.ctx=Qa.hm=null)}var qe=(i,t,e)=>{Qa[i]!==t&&(Qa[i]=t,e(t))};function lm(i,t,e,n){let s=document.createElement("div");s.className="seal",s.style.transform=`translate(${e}px,${n}px)`,s.innerHTML=`<b>${i}</b><i>${t}</i><i>薪水 −${li.cut}</i>`,document.body.append(s),setTimeout(()=>s.remove(),960)}function M2(i,t){let e=Q.len,n=1-Q.left/Math.max(e,Q.left),s=Math.floor((9+n*9)*12)*5;if(qe("t",Q.cfg.over?Math.ceil(Q.left):s,r=>{Et("#clock b").textContent=Q.cfg.over?`${r} 秒`:`${String(r/60|0).padStart(2,"0")}:${String(r%60).padStart(2,"0")}`}),qe("d",Math.round(n*200),r=>{Et("#clock s").style.transform=`scaleX(${r/200})`}),qe("late",Q.left<12,r=>Et("#clock").classList.toggle("late",r)),Lt.mode==="boss")qe("n",Q.caught,r=>{Q.cfg.over||Lt.live?Et("#goal b").textContent=r:[...Et(".stamps").children].forEach((a,o)=>{o<r&&!a.classList.contains("on")&&(a.className="on new",a.textContent="抓")})}),qe("tg",!!Q.target,r=>Et("[data-k=grab]").classList.toggle("idle",!r)),qe("sn",Rt.sneak||Rt.shift,r=>{let a=Et("[data-k=sneak]");a.classList.toggle("on",r),a.setAttribute("aria-pressed",r)});else{cm();let r=Math.min(1,Q.fun/(Lt.live?Ue.quota:Q.cfg.goal));Lt.live&&(qe("fn",Math.floor(Q.fun),f=>{Et(".f b").textContent=f}),qe("wg",Q.me.caught,rl)),qe("f",Math.round(r*300),f=>{Et(".f s").style.transform=`scaleX(${f/300})`}),qe("w",Math.round(Q.work),f=>{Et(".w s").style.transform=`scaleX(${f/100})`,Et(".w").classList.toggle("low",f<22)});let a=Q.sus;if(qe("e",a>.02||Q.boss.st==="stare"&&(!Lt.live||Q.boss.who===Q.me),f=>{Et("#eye").hidden=!f}),qe("s",Math.round(a*40),f=>{Et("#eye").style.setProperty("--p",f/40),Et("#vig").style.opacity=Math.max(0,f/40-.15)}),Zr==="sit")for(let f of Tn){let d=Math.round(((Q.fresh[f]??1)-An.stale)/(1-An.stale)*20);qe(`k${f}`,d,()=>{Et(`[data-hold=${f}] s`).style.transform=`scaleX(${d/20})`}),qe(`h${f}`,Rt.hold===f,m=>Et(`[data-hold=${f}]`).classList.toggle("down",m))}if(Zr==="up"){let f=Q.ctxOn||Q.ctx;qe("hm",Q.me.home,d=>{let m=Et("[data-k=home]");m.classList.toggle("on",d),m.setAttribute("aria-pressed",d)}),qe("ctx",f?f.kind+f.n:"-",()=>{let d=Et("[data-k=ctx]");d.disabled=!f,d.innerHTML=f?`${Gt(f.kind)}${f.n}<kbd>空白鍵</kbd>`:Gt("walk")})}qe("lid",Q.me.state==="slack"&&Q.me.kind==="nap",f=>{Et("#lids").className=f?"on":""});let o=Q.boss,c=Vt(o,Q.me),l=Tt.screen(Tt.people.boss.px,1.2,Tt.people.boss.pz),h=Et("#warn"),u=c<7.5&&o.st!=="sit"&&!(l.ok&&l.x>0&&l.x<Tt.w&&l.y>0&&l.y<Tt.h);if(qe("wn",u,f=>{h.hidden=!f}),u){let f=am(om(o));h.style.transform=`translate(${f.x}px,${f.y}px) scale(${1.15-c*.05})`,h.style.opacity=le(1.3-c/8,.35,1)}}}var vf=i=>{try{navigator.vibrate?.(i)}catch{}};function S2(i,t,e){return i.t==="near"?(t?pn("好險，收得快"):e||(pn(`${$e(i.id)}收得好快`),pe("grab")),!0):i.t==="swap"?(Tt.setCone(e&&Q.cfg.cone?Q.cfg.fov:0),pn(ni("老闆換電腦當了")),!0):i.t==="call"&&Q.hunt?(t?pn(ni("工作沒進度，老闆收到通知了"),2600):e||(pe("ring"),pn(`${$e(i.who)}工作沒進度`,2600)),!0):e?i.t==="catch"?(t?hm(`被${$e("boss")}抓到`):pn(`${$e(i.id)}被抓了，趁現在`),!0):i.t==="wrong"?(t&&pn(ni("老闆冤枉你了")),!0):i.t==="strike"&&!t?(pn(`${$e(i.who)}被抓了，趁現在`),!0):["call","lecture"].includes(i.t)||i.t==="cough"&&i.who?!t:i.t==="cue"||i.t==="alert":i.t==="cough"&&!!i.who}function hm(i){pe("strike"),vf([80,50,120]),Tt.shake=1.2,Rt.hold=null,Rt.ctx=!1,rl(),lm("抓到了",i,Tt.w/2,Tt.h*.42)}function w2(){for(let i of Q.events.splice(0)){if(!Lt)continue;let t=Lt.mode==="staff",e=t&&(i.who||i.id)===Q.me.id;if(Lt.live&&S2(i,e,t))continue;let n=i.id&&Tt.people[i.id],s=n&&Tt.screen(n.px,1.1,n.pz),r=n?le(1.2-Math.hypot(n.px-Q.me.x,n.pz-Q.me.z)/9,0,1):1;if(i.t==="catch"&&(pe("catch",i.combo),vf(45),Tt.burst(n.px,n.pz),Tt.shake=.8,qr=.25,lm(i.combo>1?`連抓 ${i.combo}`:"抓到",`${Xn($e(i.id))}　+${i.pts}`,le(s.x,105,Tt.w-105),le(s.y,190,Tt.h-220))),i.t==="wrong"&&(pe("wrong"),vf([30,40,30]),Tt.shake=.5,rl(),pn(`${$e(i.id)}${i.out?"只是路過":"在認真工作"}`)),i.t==="cue"&&_2(i,n),i.t==="miss"&&pe("grab"),i.t==="alert"&&r>.1&&pe("alert",r),i.t==="cough"&&r>.1&&pe("cough"),i.t==="slack"&&pe("slack"),i.t==="npc"&&(pe("catch",1),pn(`${$e(i.id)}被抓了，趁現在`)),i.t==="strike"&&hm(i.why==="away"?"打分機找不到人":Lt.live?`今天第 ${i.n} 次`:`警告 ${i.n}／3`),i.t==="call"&&(pe("ring"),pn(ni("工作沒進度，老闆來找你了"),2600)),i.t==="lecture"&&pn("好險，有在位子上"),i.t==="sit"&&(Rt.ctx=!1,pe("hide"),i.home&&(Tt.aim=Q.me.yaw)),i.t==="event"){let a={tea:["下午茶來了","點心收走了"],dark:["停電了","電來了"]}[i.type];pn(a[i.on?0:1],2400),pe(i.type==="dark"?i.on?"dark":"light":"tea")}i.t==="end"&&(Sn=1.7,Rt.hold=null,Rt.ctx=!1,pe("bell"))}}var ff=0,df=0,Kp=0;function um(i){requestAnimationFrame(um);let t=(i-Zp)/1e3||.016,e=Math.min(.05,t);if(Zp=i,Tt.drawFaces(e),Tt.drawHairs(),Nn){document.hidden||Tt.r.render(Tt.scene,Tt.cam);return}let n=0,s=0;if(qr+=(1-qr)*Math.min(1,e*4),Ka){Q.step(e,Ka.input(e)),Q.events.length=0,Q.over&&(Q=new Si({mode:"boss",level:0,favs:Ks()}),Ka=new ca(Q,.7)),Tt.frame(e,Q,{demo:!0});return}if(!Lt)return;if(Sn){if((Sn-=e)<=0){Sn=.001,Nn=!0,g2();return}}else{let a=Rt.keys,o=Rt.sx+(a.has("d")?1:0)-(a.has("a")?1:0),c=Rt.sy+(a.has("w")?1:0)-(a.has("s")?1:0),l=Tt.rig.yaw;n=Math.sin(l)*c-Math.cos(l)*o,s=Math.cos(l)*c+Math.sin(l)*o,a.has("q")&&(Tt.rig.yaw+=e*2.2),a.has("e")&&(Tt.rig.yaw-=e*2.2);let h={mx:n,mz:s,sneak:Rt.sneak||Rt.shift,grab:Rt.grab,home:Rt.home,hold:Rt.hold,ctx:Rt.ctx};if(Rt.grab=Rt.home=!1,!Lt.live)Q.step(e*qr,h);else for(let u=Math.min(t,.4);u>.001&&!Q.over;u-=.05)Q.step(Math.min(u,.05),h),h.grab=h.home=!1;Lt.live&&Za(Q,Math.min(t,.4)),w2(),E2(e),Lt?.live&&qe("qt",Q.quiet>2.5,u=>{u?pn("等開房的人回來",9e5):Et("#toast").classList.remove("on")})}let r=Q.me.home&&Q.me.v>.3;r&&(n=Math.sin(Q.me.yaw),s=Math.cos(Q.me.yaw)),Tt.frame(e,Q,{mx:n,mz:s,auto:r,moving:Math.min(1,Math.hypot(n,s)),zoom:.86+.14*qr,party:Sn&&Q.over.win&&Lt.mode==="staff"&&(!Lt.live||Q.board()[0]?.id===Q.me.id)}),Lt&&(M2(),Sn||v2())}function E2(i){let t=Q.me,e=Q.boss;if(t.v>.4&&(ff+=t.v*i,ff>.72&&(ff=0,pe("step",e.crouch?.12:.55))),Lt.mode==="staff"){let n=Vt(e,t);e.v>.3&&(df+=e.v*i,df>.7&&(df=0,n<9&&pe("step",1.5*(1-n/9)+.1))),Ku(le(Math.max(Q.sus*1.4,n<5&&e.st!=="sit"?.5:0),0,1))}else Ku(Q.left<14?.8:Q.staff.some(n=>n.aware>.5&&Vt(n,e)<4)?.45:0);(Kp-=i)<0&&(Kp=.05+Math.random()*.28,pe("key",.5))}var jp=()=>{Rt.home=!0,Rt.ctx=!1};function T2(){let i=Tt.canvas,t=new Map,e=0,n=(o,c)=>{let l=c.clientX-o.x,h=c.clientY-o.y,u=Math.hypot(l,h),f=46;u>f&&(o.x+=l*(1-f/u)*.6,o.y+=h*(1-f/u)*.6,l*=f/u,h*=f/u),Rt.sx=Math.abs(l)<5?0:l/f,Rt.sy=Math.abs(h)<5?0:-h/f,tl.style.cssText=`left:${o.x-58}px;top:${o.y-58}px;bottom:auto`,tl.firstChild.style.transform=`translate(${l}px,${h}px)`};i.addEventListener("pointerdown",o=>{if(Qs(),!Lt||Nn||!me.hidden)return;i.setPointerCapture(o.pointerId);let c=o.pointerType!=="mouse"&&o.clientX<innerWidth*.5&&![...t.values()].some(h=>h.k==="s"),l={k:c?"s":"l",x:o.clientX,y:o.clientY};t.set(o.pointerId,l),c&&n(l,o)}),i.addEventListener("pointermove",o=>{let c=t.get(o.pointerId);if(!c)return;if(c.k==="s"){n(c,o);return}let l=Tt.rig,h=[...t.values()].filter(m=>m.k==="l"),u=o.clientX-c.x,f=o.clientY-c.y;if(c.x=o.clientX,c.y=o.clientY,h.length===2){let m=Math.hypot(h[0].x-h[1].x,h[0].y-h[1].y);e&&(l.dist=le(l.dist*e/m,3,11)),e=m;return}let d=.0058;l.yaw=ke(l.yaw-u*d*(Tt.fps?.8:1)),l.pitch=le(l.pitch+f*d*.7,Tt.fps?.1:.22,1.3),l.look=Tt.time});let s=o=>{let c=t.get(o.pointerId);c&&(t.delete(o.pointerId),e=0,c.k==="s"&&(Rt.sx=Rt.sy=0,tl.style.cssText="",tl.firstChild.style.transform=""))};for(let o of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(o,s);i.addEventListener("wheel",o=>{Lt&&!Nn&&(Tt.rig.dist=le(Tt.rig.dist*(1+Math.sign(o.deltaY)*.09),3,11))},{passive:!0}),addEventListener("contextmenu",o=>{o.target.closest(".field,.code")||o.preventDefault()}),Ja.addEventListener("pointerdown",o=>{let c=o.target.closest(".act");if(!(!c||c.disabled||Nn||Sn)){if(o.preventDefault(),Qs(),c.dataset.k==="sneak"){Rt.sneak=!Rt.sneak;return}if(c.dataset.k==="home"){jp();return}try{c.setPointerCapture(o.pointerId)}catch{}c.classList.add("down"),c.dataset.hold?Rt.hold=c.dataset.hold:c.dataset.k==="grab"?Rt.grab=!0:Rt.ctx=!0}});let r=o=>{let c=o.target.closest?.(".act");c?.classList.remove("down"),c?.dataset.hold&&Rt.hold===c.dataset.hold&&(Rt.hold=null,pe("hide")),c?.dataset.k==="ctx"&&(Rt.ctx=!1)};for(let o of["pointerup","pointercancel","lostpointercapture"])Ja.addEventListener(o,r);addEventListener("pointerup",()=>{!Rt.keyCtx&&Zr==="up"&&!Et(".act.down",Ja)&&(Rt.ctx=!1)});let a={ArrowUp:"w",ArrowDown:"s",ArrowLeft:"a",ArrowRight:"d",KeyW:"w",KeyA:"a",KeyS:"s",KeyD:"d",KeyQ:"q",KeyE:"e"};addEventListener("keydown",o=>{if(o.target.closest?.(".field,.code")&&o.code!=="Escape")return;if(o.code==="Escape"){ji==="play"&&Lt&&!Sn&&!Nn&&me.hidden?history.back():Lt&&!me.hidden&&!Q.over?wf("resume"):(ji!=="home"||!me.hidden)&&history.back();return}if(!Lt||Nn||Sn||!me.hidden)return;if(nl.classList.add("keys"),a[o.code]){Rt.keys.add(a[o.code]),o.preventDefault();return}if(o.repeat){o.code==="Space"&&o.preventDefault();return}o.code.startsWith("Shift")&&(Rt.shift=!0),o.code==="KeyC"&&(Rt.sneak=!Rt.sneak),o.code==="KeyV"&&fm(),o.code==="KeyR"&&Zr==="up"&&jp(),o.code==="Space"&&(o.preventDefault(),Lt.mode==="boss"?Rt.grab=!0:(Rt.ctx=!0,Rt.keyCtx=!0));let c=+o.code.replace("Digit","");Lt.mode==="staff"&&c>=1&&c<=5&&(Rt.hold=Tn[c-1])}),addEventListener("keyup",o=>{a[o.code]&&Rt.keys.delete(a[o.code]),o.code.startsWith("Shift")&&(Rt.shift=!1),o.code==="Space"&&(Rt.ctx=!1,Rt.keyCtx=!1);let c=+o.code.replace("Digit","");c&&Rt.hold===Tn[c-1]&&(Rt.hold=null,pe("hide"))}),addEventListener("blur",()=>{Rt.keys.clear(),Rt.shift=!1,Rt.hold=null,Rt.ctx=!1}),document.addEventListener("visibilitychange",()=>{Sp(document.hidden),Lt?.live?document.hidden?(Rt.hold=null,Rt.ctx=!1,Rt.keys.clear(),Rt.sx=Rt.sy=0,!Sn&&!Nn&&(dn()?jc(!0,A2):(Q.step(.001,{}),Za(Q,2)))):jc(!1):document.hidden&&Lt&&!Nn&&!Sn&&(Nn=!0,history.back())})}function A2(i){!Lt?.live||Sn||Q.over||(Q.step(i,{}),Za(Q,i),Q.events=Q.events.filter(t=>t.t==="end"))}function fm(){Tt.fps=!Tt.fps;let i=Tt.rig;Tt.fps?(i.pitch=.62,i.yaw=Q.me.yaw):i.pitch=i.p0,i.look=Tt.time}var xe=null;function R2(i){xe={...Js(i),id:i},wn("edit");let t=i==="boss",e=t?"老闆":`分機 ${i}`;Ui(`${ja(i)}<input class="field" maxlength="8" placeholder="${e}" value="${Xn(_s(i))}" aria-label="${e}的姓名"><div class="who" role="group" aria-label="角色"><button data-who="0">女生</button><button data-who="1">男生</button></div><div class="hair"><span aria-live="polite"></span><button class="ic specs" data-specs="1" aria-label="眼鏡">${Gt("glasses")}</button></div><div class="hairs" role="group" aria-label="髮型"></div><div class="tones" role="group" aria-label="髮色">${Oa.map((n,s)=>`<button data-tone="${s}" aria-label="${Fa[s]}" style="--c:${n}"></button>`).join("")}</div>${t?"":`<div class="favs"><span>最愛</span>${Tn.map(n=>`<button data-fav="${n}">${Gt(n)}${Oc[n]}</button>`).join("")}</div>`}<button class="go" data-act="done">儲存</button>`),Et(".card",me).classList.add("edit"),dm(),Et(".hairs",me).addEventListener("wheel",n=>{let s=n.currentTarget;s.scrollWidth>s.clientWidth&&!n.deltaX&&(s.scrollLeft+=n.deltaY,n.preventDefault())},{passive:!1})}function dm(){let i=(a,o)=>ir(a,me).forEach(c=>{let l=o(c.dataset);c.classList.toggle("on",l),c.setAttribute("aria-pressed",l)}),t=Et(".hairs",me),e=X0(xe.m),n=String(!!xe.m),s=n+xe.c,r=t.dataset.sex!==n;if(r&&(t.dataset.sex=n,t.innerHTML=e.map(a=>`<button data-hair="${a}" aria-label="${$s[a]}"><canvas width="128" height="128"></canvas></button>`).join("")),Et(".hair span",me).textContent=$s[xe.h],i("[data-who]",a=>a.who==="1"==!!xe.m),i("[data-hair]",a=>+a.hair===xe.h),i("[data-tone]",a=>+a.tone===xe.c),i("[data-specs]",()=>!!xe.g),i("[data-fav]",a=>a.fav===xe.f),r){let a=Et(".on",t);t.scrollLeft=a.offsetLeft-(t.clientWidth-a.offsetWidth)/2}if(t.dataset.tint!==s){t.dataset.tint=s;let a=ir("canvas",t);Tt.setHairs(xe.id,e.map((o,c)=>({cv:a[c],look:{m:!!xe.m,h:o,c:xe.c}})),e.indexOf(xe.h))}Tt.setFaces([{cv:Et(".face",me),id:xe.id,look:{...xe},...xe.f?nm(xe.f):{}}])}function C2(){wn("pass"),Ui('<h2>輸入密語</h2><input class="field" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="done" aria-label="密語" aria-describedby="no"><p id="no" role="alert"></p><button class="go" data-act="unlock">解鎖</button>'),Et(".card",me).classList.add("key");let i=Et(".field",me);i.oninput=()=>{i.classList.remove("bad"),Et("#no").textContent=""},i.onkeydown=t=>{t.key==="Enter"&&!t.isComposing&&(t.preventDefault(),wf("unlock"))},i.focus()}async function I2(){let i=Et(".field",me),t=Et(".go",me);if(t.disabled)return;if(!i.value.trim()){i.focus();return}t.disabled=!0;let e=await mp(i.value).catch(()=>!1);t.disabled=!1,e?(Lt||Tt.makePeople(),i.isConnected?history.back():Lt||Di(ji),bs("已顯示姓名")):i.isConnected&&(i.classList.remove("bad"),i.offsetWidth,i.classList.add("bad"),Et("#no").textContent="密語不對",i.focus(),i.select())}async function wf(i){if(Qs(),pe("tap"),(i==="back"||i==="quit")&&(i==="quit"?history.go(Q.over?-2:-1):history.back()),i==="sound"&&(Xt.sound=!Xt.sound,Un(),Ju(Xt.sound),Di("home")),i==="work"&&Xt.seat&&sm("staff",Xt.lv||0,Xt.seat),i==="resume"&&(wn("play"),yf()),i==="again"||i==="next"){let t=Lt;history.state?.s==="pause"?wn("play"):history.replaceState({s:"play"},"","#play"),Sf(t.mode,t.level+(i==="next"?1:0),t.seat)}if(i==="done"&&($u(xe.id,Et(".field",me).value,xe),Tt.addPerson(xe.id),history.back()),i==="share"&&y2(),i==="mkroom"){let t=Et("[data-act=mkroom]");t.disabled=!0,Et("b",t).textContent="開房中",Lp()}if(i==="invite"&&uf(),(i==="send"||i==="link")&&Xp(i==="link"),i==="live"&&Bp(),i==="ready"&&(pe("tap"),Hp()),i==="lobby"&&mm(),i==="close"&&(Yr=!0,history.go(-2)),i==="exit"&&(Yr=!0,history.go(-2)),i==="over"&&(wn("play"),yf(),Q.finish(!0),Za(Q,0)),i==="pass"&&C2(),i==="unlock"&&I2(),i==="copy"){let t=vp();try{await navigator.clipboard.writeText(t),bs("已複製")}catch{wn("paste"),Ui(`<h2>名單</h2><textarea class="field" readonly>${Xn(t)}</textarea>`),Et(".field",me).select()}}if(i==="paste"&&(wn("paste"),Ui('<h2>貼上名單</h2><textarea class="field" placeholder="111 王小明&#10;112 陳小美" aria-label="名單"></textarea><button class="go" data-act="import">套用</button>'),Et(".field",me).focus()),i==="import"){let t=bp(Et(".field",me).value);if(!t){Et(".field",me).focus(),bs("每行一位：分機 空格 姓名");return}Tt.makePeople(),history.back(),bs(`已更新 ${t} 位`)}}var Qp;function bs(i){let t=Et("#note");t||(t=document.createElement("div"),t.id="note",t.setAttribute("role","status"),t.style.cssText="position:fixed;left:50%;bottom:calc(26px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);background:var(--ink);color:var(--paper);padding:9px 18px 10px;border-radius:13px;z-index:9;white-space:nowrap;pointer-events:none",document.body.append(t)),t.textContent=i,t.hidden=!1,clearTimeout(Qp),Qp=setTimeout(()=>{t.hidden=!0},2e3)}addEventListener("click",i=>{let t=i.target.closest("button");if(!t)return;let e=t.dataset;e.act?wf(e.act):e.go?(Qs(),pe("tap"),im(e.go)):e.lv?(pe("tap"),qp(+e.lv)):e.day?sm("boss",+e.day):e.boss?(Xt.lv=+e.boss,Un(),Di("staff")):e.seat?(pe("tap"),ji==="roster"?R2(e.seat):ji==="room"?$p(e.seat):(Xt.seat=e.seat,Un(),Di("staff"))):e.who||e.hair||e.tone||e.specs||e.fav?(e.who&&(xe=Xu(xe.id,xe,e.who==="1")),e.hair&&(xe.h=+e.hair),e.tone&&(xe.c=+e.tone),e.specs&&(xe.g=!xe.g),e.fav&&(xe.f=e.fav),pe("tap"),dm()):t.id==="bPause"?history.back():t.id==="bView"&&fm()});var tm=Et('script[src*="?v="]')?.src.split("?v=")[1],bf=!1;function pm(){if(!(!bf||ji!=="home"||Lt||!me.hidden)){bf=!1;try{if(Date.now()-(sessionStorage.moyuRenew||0)<2e4)return;sessionStorage.moyuRenew=Date.now(),location.reload()}catch{}}}async function pf(){if(!(location.protocol!=="https:"||!tm||document.hidden))try{let i=await(await fetch("index.html",{cache:"no-cache"})).text();i.includes("?v=")&&!i.includes(`?v=${tm}`)&&(bf=!0,pm())}catch{}}function P2(i,t){let e=history.state?.s;["invite","close","pass"].includes(e)?history.replaceState({s:"pause"},"","#pause"):e==="room"&&wn("pause"),e==="result"||e==="play"?history.replaceState({s:"play"},"","#play"):wn("play"),Sf(i.mode,t,i.me.id,i)}function mm(){let i={play:-2,result:-2,pause:-1,invite:-1,close:-1,pass:-1}[history.state?.s];i&&history.go(i)}function L2(){let i={play:-3,result:-3,pause:-2,invite:-2,close:-2,pass:-2,room:-1}[history.state?.s];Lt&&(Lt.live=!1,xf()),eo(),bs(Yr?"已離開":"房間關掉了"),Yr=!1,i&&history.go(i)}Cp({page:(...i)=>el(...i),chart:il,face:ja,esc:Xn,note:i=>bs(i),nav:wn,show:Di,sheet:Ui,start:P2,toRoom:mm,gone:L2,sim:()=>Q,game:()=>Lt,state:()=>ji});addEventListener("input",i=>{let t=i.target;t.classList.contains("code")&&(t.value=t.value.normalize("NFKC").replace(/\D/g,""),t.value.length===4&&(t.blur(),Zc(t.value,!0)))});var D2=()=>new Promise(i=>{if(location.protocol!=="file:"&&!["localhost","127.0.0.1"].includes(location.hostname))return i();let t=document.createElement("script");t.src="roster.local.js",t.onload=()=>{xp(window.MOYU_ROSTER),i()},t.onerror=()=>i(),document.head.append(t)});(async()=>{await D2(),await gp(),Ju(Xt.sound),Et("#bView").innerHTML=Gt("view"),Et("#bPause").innerHTML=Gt("pause");try{Tt=new zc}catch{$r.innerHTML='<section class="home"><h1>摸魚辦公室</h1><div class="pill">這個瀏覽器無法顯示 3D，請改用 Chrome</div></section>';return}rm(),T2();let i=history.state?.s||location.hash.slice(1),t=af();t&&(!history.state?.s||history.state.s==="home")?(history.replaceState({s:"home"},"",`${location.pathname}#home`),Di("home"),Zc(t,!0)):history.state?.s&&i!=="home"?["play","result"].includes(i)?history.go(-2):["pause","edit","paste","pass","invite","close"].includes(i)?history.back():Mf(i):["boss","staff","roster"].includes(i)?(history.replaceState({s:"home"},"","#home"),im(i)):(history.replaceState({s:"home"},"","#home"),Di("home")),requestAnimationFrame(um),"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("sw.js").catch(()=>{}),pf(),addEventListener("focus",pf),document.addEventListener("visibilitychange",pf),window.__moyu={get sim(){return Q},view:Tt,inp:Rt,get game(){return Lt}}})();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

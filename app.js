(()=>{var kt={x0:-11.4,x1:9.4,z0:-6.1,z1:6.1,h:3};var ci=.75,Hu=.45,Kn=1.12,ye=1.08,zs=Math.PI/2,En=0,oi=Math.PI,Ic=-Math.PI/2,sn=-3.2,rn=3.2,Na=[-7.875,-6.375,-4.875],Fa=[-1.875,-.375,1.125,2.625],jn={x:18,y:24,w:814,h:290,mid:361.5},Tn=[];function zi(i,t,e,n,s,r,a={}){Tn.push({id:i,x:t,z:e,yaw:n,block:s,chart:r,sx:t-Math.sin(n)*(ci/2+Hu),sz:e-Math.cos(n)*(ci/2+Hu),...a})}var Bi=(i,t,e,n,s,r,a,o,c)=>i.forEach((l,h)=>{let f=l[0]==="*";zi(f?l.slice(1):l,t[h],e,n,s,[r+a*h,o,a,c],{vacant:f})});zi("boss",-9,sn,zs,"A",[18,41,62,124],{boss:!0});Bi(["111","113","116"],Na,sn-ci/2,En,"A",90,89,41,62);Bi(["112","*115","117"],Na,sn+ci/2,oi,"A",90,89,103,62);Bi(["301","305","602","603"],Fa,sn-ci/2,En,"B",366,84.2,41,62);Bi(["303","302","*-","601"],Fa,sn+ci/2,oi,"B",366,84.2,103,62);zi("101",-9,rn,zs,"C",[19,185,63,123]);Bi(["503","203","202"],Na,rn-ci/2,En,"C",82,91.6,185,61.5);Bi(["501","502","201"],Na,rn+ci/2,oi,"C",82,91.6,246.5,61.5);Bi(["808","807","809","802"],Fa,rn-ci/2,En,"D",366,84.2,185,61.5);Bi(["806","801","803","805"],Fa,rn+ci/2,oi,"D",366,84.2,246.5,61.5);zi("102",6.6,-3.575,En,"E",[713,24,118,61]);zi("105",6.225,-2.45,zs,"E",[713,85,59,115],{tall:!0});zi("103",6.975,-2.45,Ic,"E",[772,85,59,115],{tall:!0});zi("107",6.225,-.95,zs,"E",[713,200,59,114],{tall:!0});zi("106",6.975,-.95,Ic,"E",[772,200,59,114],{tall:!0});var Br=Object.fromEntries(Tn.map(i=>[i.id,i])),jt=(i,t,e,n,s,r)=>({x0:i,x1:t,z0:e,z1:n,h:s,name:r}),Vu=[jt(-9.375,-4.125,sn-.75,sn+.75,.74,"desk"),jt(-2.625,3.375,sn-.75,sn+.75,.74,"desk"),jt(-9.375,-4.125,rn-.75,rn+.75,.74,"desk"),jt(-2.625,3.375,rn-.75,rn+.75,.74,"desk"),jt(5.85,7.35,-3.95,-.2,.74,"desk")],Ke=.02,Pc=[jt(-8.625,-4.125,sn-Ke,sn+Ke,Kn),jt(-2.625,3.375,sn-Ke,sn+Ke,Kn),jt(-8.625,-4.125,rn-Ke,rn+Ke,Kn),jt(-2.625,3.375,rn-Ke,rn+Ke,Kn),jt(-8.625-Ke,-8.625+Ke,sn-.75,sn+.75,Kn),jt(-8.625-Ke,-8.625+Ke,rn-.75,rn+.75,Kn),jt(6.6-Ke,6.6+Ke,-3.2,-.2,Kn),jt(5.85,7.35,-3.2-Ke,-3.2+Ke,Kn)],Fn=.62,li=[jt(-9.2,-5,Fn-.28,Fn+.28,ye,"cab"),jt(-1.7,3.2,Fn-.28,Fn+.28,ye,"cab"),jt(3.6,4.16,-6.1,-1,ye,"cab")],hi=jt(-3.725,-3.025,Fn-.35,Fn+.35,3,"pillar"),Lc=[jt(-10.05,-9.67,-6.05,-5.72,.62,"bin"),jt(-9.6,-9.22,-6.05,-5.72,.62,"bin")],Hr=jt(-9.12,-8.74,-6.1,-5.74,1.25,"cooler"),Mi=jt(-8.65,-5.7,-6.1,-5.5,.92,"pantry"),Vr=jt(-5.64,-4.8,-6.1,-5.6,1.6,"appliance"),Gr=jt(-4.76,-3.96,-6.1,-5.48,1.75,"fridge"),ka=[{...jt(-2.65,3.4,-6.1,-5.65,1.5,"locker"),face:En,n:6},{...jt(-11.4,-10.95,-4.15,-2.25,1.75,"locker"),face:zs,n:2},{...jt(-11.4,-10.95,2.25,4.15,1.5,"locker"),face:zs,n:2},{...jt(4.2,8,-6.1,-5.65,1.75,"locker"),face:En,n:4}],cs=jt(-11.32,-10.62,-6.1,-5.42,1.05,"printer"),Oa={x:(li[2].x0+li[2].x1)/2,z:-4.2},ui=jt(9.02,9.4,-2.1,1.2,1.95,"shelf"),Dc=[jt(-11.3,-10.85,.1,.55,.9,"plant"),jt(8.8,9.25,-5.95,-5.5,.9,"plant"),jt(8.85,9.3,1.85,2.3,.9,"plant"),jt(4.45,4.9,5.55,6,.9,"plant")],Bs=jt(8.7,9.26,5.42,5.98,.5,"tree"),Ne={z:-1.2,w:1.7,h:2.15},We={x0:4.3,z0:1.7,gate:[2.05,3.15]},Os={w:jt(We.x0-.06,We.x0+.06,We.z0,kt.z1,kt.h),n:jt(We.x0,kt.x1,We.z0-.06,We.z0+.06,kt.h)},Gu=[...Vu,...li,hi,...Lc,Hr,Mi,Vr,Gr,...ka,cs,ui,...Dc,Bs,Os.n,{...Os.w,z1:We.gate[0]},{...Os.w,z0:We.gate[1]}],ep=[...Vu,...Pc,...li,hi,Hr,Mi,Vr,Gr,...ka,cs,ui],za=[{kind:"dessert",x:1.1,z:Fn+.69,yaw:oi},{kind:"dessert",x:1.9,z:Fn+.69,yaw:oi},{kind:"dessert",x:2.6,z:Fn+.69,yaw:oi},{kind:"dessert",x:1.1,z:Fn-.72,yaw:En},{kind:"dessert",x:1.9,z:Fn-.72,yaw:En},{kind:"dessert",x:2.6,z:Fn-.72,yaw:En},{kind:"coffee",x:-7.125,z:-5.15,yaw:oi},{kind:"coffee",x:-8.65,z:-5.15,yaw:oi},{kind:"gaze",x:7.6,z:5.65,yaw:En},{kind:"gaze",x:5.4,z:5.65,yaw:En},{kind:"gaze",x:-10.6,z:5.65,yaw:En}],Wu=[{kind:"print",x:-10.97,z:-4.98,yaw:oi},{kind:"print",x:4.52,z:Oa.z,yaw:Ic}],Uc=[[-7.9,-5.1],[-3.4,-5.2],[-.6,-5.15],[2.6,-5.15],[6.6,-5.17],[8.6,-3.6],[8.3,.7],[6.8,4.2],[4.2,.4],[4.65,-1.7],[3.82,3.6],[-7.4,-.7],[-3.4,-.7],[.4,-.7],[2.8,-.7],[-7.4,1.28],[-3.4,1.5],[.4,1.28],[2.8,1.28],[-7.4,5.4],[-3.4,5.4],[.4,5.4],[3,5.4],[-10.5,3.4],[-10.5,-3.6],[-3.4,-3.2],[-3.4,3.2],[-10.2,0]].map(([i,t])=>({x:i,z:t})),Xu=.3,_e=(i,t,e)=>i<t?t:i>e?e:i,pn=i=>(i=(i+Math.PI)%(Math.PI*2),i<0&&(i+=Math.PI*2),i-Math.PI),Wt=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z);function qu(i,t,e){for(let n=0;n<2;n++){for(let s of Gu){let r=_e(i.x,s.x0,s.x1),a=_e(i.z,s.z0,s.z1),o=i.x-r,c=i.z-a,l=Math.hypot(o,c);if(!(l>=t))if(l>1e-6)i.x=r+o/l*t,i.z=a+c/l*t;else{let h=[[i.x-s.x0,-1,0],[s.x1-i.x,1,0],[i.z-s.z0,0,-1],[s.z1-i.z,0,1]].sort((f,u)=>f[0]-u[0])[0];i.x+=h[1]*(h[0]+t),i.z+=h[2]*(h[0]+t)}}for(let s of Tn){if(s.id===e)continue;let r=i.x-s.sx,a=i.z-s.sz,o=Math.hypot(r,a),c=t+Xu;o<c&&o>1e-6&&(i.x=s.sx+r/o*c,i.z=s.sz+a/o*c)}i.x=_e(i.x,kt.x0+t,kt.x1-t),i.z=_e(i.z,kt.z0+t,kt.z1-t)}return i}function Ba(i,t,e,n,s,r,a){let o=s-t,c=r-e,l=0,h=1;if(Math.abs(o)<1e-6){if(t<i.x0||t>i.x1)return!1}else{let f=(i.x0-t)/o,u=(i.x1-t)/o;if(f>u&&([f,u]=[u,f]),l=Math.max(l,f),h=Math.min(h,u),l>h)return!1}if(Math.abs(c)<1e-6){if(e<i.z0||e>i.z1)return!1}else{let f=(i.z0-e)/c,u=(i.z1-e)/c;if(f>u&&([f,u]=[u,f]),l=Math.max(l,f),h=Math.min(h,u),l>h)return!1}return Math.min(n+(a-n)*l,n+(a-n)*h)<i.h}function Ha(i,t,e,n,s,r){for(let a of ep)if(Ba(a,i,t,e,n,s,r))return!1;return!0}var os=.25,Be=Math.ceil((kt.x1-kt.x0)/os),as=Math.ceil((kt.z1-kt.z0)/os),zr=new Uint8Array(Be*as),Va=i=>kt.x0+(i+.5)*os,Ga=i=>kt.z0+(i+.5)*os,Yu=(i,t,e=.27)=>{if(i<kt.x0+e||i>kt.x1-e||t<kt.z0+e||t>kt.z1-e)return!1;let n=e*e,s=(e+Xu)**2;for(let r of Gu){let a=i-_e(i,r.x0,r.x1),o=t-_e(t,r.z0,r.z1);if(a*a+o*o<n)return!1}for(let r of Tn){let a=i-r.sx,o=t-r.sz;if(a*a+o*o<s)return!1}return!0};for(let i=0;i<as;i++)for(let t=0;t<Be;t++)zr[i*Be+t]=Yu(Va(t),Ga(i))?1:0;function Cc(i,t){let e=Math.floor((i-kt.x0)/os),n=Math.floor((t-kt.z0)/os),s=null,r=1e9;for(let a=0;a<12;a++){for(let o=n-a;o<=n+a;o++)for(let c=e-a;c<=e+a;c++){if(c<0||o<0||c>=Be||o>=as||Math.max(Math.abs(c-e),Math.abs(o-n))!==a||!zr[o*Be+c])continue;let l=Math.hypot(Va(c)-i,Ga(o)-t);l<r&&(r=l,s=[c,o])}if(s&&a*os>r)break}return s}var np=(i,t)=>{let e=Wt(i,t),n=Math.ceil(e/.12);for(let s=0;s<=n;s++)if(!Yu(i.x+(t.x-i.x)*s/n,i.z+(t.z-i.z)*s/n,.24))return!1;return!0};function Hs(i,t){let e=Cc(i.x,i.z),n=Cc(t.x,t.z);if(!e||!n)return[{x:t.x,z:t.z}];let s=e[1]*Be+e[0],r=n[1]*Be+n[0],a=new Float32Array(Be*as).fill(1e9),o=new Int32Array(Be*as).fill(-1),c=new Uint8Array(Be*as),l=[[0,s]];a[s]=0;let h=x=>{l.push(x);let m=l.length-1;for(;m;){let p=m-1>>1;if(l[p][0]<=l[m][0])break;[l[p],l[m]]=[l[m],l[p]],m=p}},f=()=>{let x=l[0],m=l.pop();if(l.length){l[0]=m;let p=0;for(;;){let v=p,b=p*2+1;if(b<l.length&&l[b][0]<l[v][0]&&(v=b),b+1<l.length&&l[b+1][0]<l[v][0]&&(v=b+1),v===p)break;[l[v],l[p]]=[l[p],l[v]],p=v}}return x};for(;l.length;){let[,x]=f();if(c[x])continue;if(c[x]=1,x===r)break;let m=x%Be,p=x/Be|0;for(let v=-1;v<=1;v++)for(let b=-1;b<=1;b++){if(!b&&!v)continue;let y=m+b,I=p+v;if(y<0||I<0||y>=Be||I>=as)continue;let T=I*Be+y;if(!zr[T]||c[T]||b&&v&&(!zr[p*Be+y]||!zr[I*Be+m]))continue;let A=a[x]+(b&&v?1.414:1);A<a[T]&&(a[T]=A,o[T]=x,h([A+Math.hypot(y-n[0],I-n[1]),T]))}}let u=[];for(let x=r;x>=0;x=o[x])u.push({x:Va(x%Be),z:Ga(x/Be|0)});u.reverse();let d=[],g=0;for(;g<u.length-1;){let x=u.length-1;for(;x>g+1&&!np(u[g],u[x]);)x--;d.push(u[x]),g=x}return d.length||d.push(u[u.length-1]),d}var An=i=>{let t=Cc(i.sx-Math.sin(i.yaw)*.55,i.sz-Math.cos(i.yaw)*.55);return{x:Va(t[0]),z:Ga(t[1])}};var Xe={phone:{n:"滑手機",see:.8,hear:1,fov:70,hide:.3,h:1.02,fun:2.6,pts:100},snack:{n:"吃零食",see:1,hear:.7,fov:80,hide:.5,h:1.15,fun:3,pts:100},shop:{n:"逛網拍",see:.8,hear:.8,fov:60,hide:.4,h:1.15,back:!0,fun:3,pts:110},video:{n:"看影片",see:.55,hear:.12,fov:50,hide:.55,h:1.15,back:!0,fun:3.4,pts:120},nap:{n:"打瞌睡",see:0,hear:1.1,fov:0,hide:.95,h:1,fun:3.9,pts:150},chat:{n:"聊天",see:.8,hear:.45,fov:95,hide:.5,h:1.2,fun:6.5,pts:120},dessert:{n:"吃點心",see:.9,hear:.5,fov:80,hide:.45,h:1.45,fun:8.8,pts:120,stand:!0},coffee:{n:"泡咖啡",see:.8,hear:.6,fov:70,hide:.45,h:1.45,fun:8.3,pts:120,stand:!0},gaze:{n:"看風景",see:.5,hear:.9,fov:60,hide:.35,h:1.45,fun:8,pts:120,stand:!0}},mn=["phone","snack","shop","video","nap"],Vs=[{n:"週一",goal:7,want:6,see:.75,hear:.65,note:"大家都還沒醒"},{n:"週二",goal:8,want:5,see:.95,hear:.8,cough:.7,note:"會咳嗽打暗號"},{n:"週三",goal:9,want:5,see:1.05,hear:.95,cough:.5,glance:.5,events:[["tea",.42,20]],note:"下午茶時間"},{n:"週四",goal:9,want:4,see:1.15,hear:1.05,cough:.6,glance:.8,events:[["dark",.45,18]],note:"好像會停電"},{n:"週五",goal:10,want:4,see:1.25,hear:1.15,cough:.7,glance:1,events:[["tea",.25,20],["dark",.62,16]],note:"心都飛走了"},{n:"加班",over:!0,goal:0,want:5,see:1,hear:1,cough:.5,glance:.6,note:"抓到一個多幾秒"}],$u=110,Zu=40,Ju=7,Wa=[{n:"佛系老闆",goal:70,r:.42,walk:1.35,rest:[6,10],turn:0,visit:28,first:[6,9],fov:48,cone:!0,events:[["tea",.14,20]],note:"走得慢，常坐著"},{n:"精明老闆",goal:90,r:.72,walk:1.6,rest:[3,6],turn:.25,visit:20,first:[4,7],fov:55,cone:!0,events:[["dark",.2,16]],note:"偶爾突然回頭"},{n:"神出鬼沒",goal:105,r:1,walk:1.8,rest:[2,4],turn:.45,visit:15,first:[2,6],fov:58,events:[["tea",.14,18],["dark",.42,14]],note:"看不到視線範圍"}],Ku=120,Xa={start:80,up:10,down:3},gn={stale:.6,tire:.04,away:{stale:.15,tire:.1},rest:.08,hide:.6,desk:.3,calm:.32,calmSeen:.18,glare:2.2,soft:.6},qa=i=>mn[2*((i/100|0)+i%100)%mn.length],Ya={roam:.24,out:2,print:[7,13]},Gs={day:1e3,cut:100},Wr={phone:["客戶傳來的","我在看時間","家裡有急事","在回公司群組","鬧鐘響了啦"],snack:["早餐還沒吃","血糖有點低","幫大家試吃","丟掉太浪費","這是藥"],shop:["幫公司比價","在找文具","廣告自己跳的","只是看運費"],video:["這是線上課程","廣告關不掉","在學剪片","它自己播的"],nap:["我在想事情","眼睛休息一下","剛滴眼藥水","我在聽電話"],chat:["我們在開會","在交接工作","討論公事啦","對方先開口的"],dessert:["快過期了","我才吃一口","幫忙收拾啦","不吃會壞掉"],coffee:["提神才能加班","幫主管泡的","等水滾而已","順便洗杯子"],gaze:["看會不會下雨","眼睛要看遠方","在找靈感","窗戶沒關好"],away:["我去廁所","去拿影印","剛剛去開會"]},ju=["冤枉啊","我在上班耶","我在趕報表","這是正事"],Nc=["在忙什麼","很閒嗎","我看到了","收起來","扣你薪水"],Qu={phone:"叮咚",snack:"喀滋喀滋",shop:"嘿嘿",video:"噗哧",nap:"呼嚕呼嚕",chat:"嘻嘻",dessert:"好吃",coffee:"咕嚕咕嚕",gaze:"哈啊"};var Fc=Math.PI/180,Xr=1.2,Ws=1.6,tf=.92,ip=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},ef=(i,t)=>pn(Math.atan2(t.x-i.x,t.z-i.z)-i.yaw-(i.head||0)),Hi=(i,t,e)=>{let n=pn(t-i.yaw);return i.yaw=pn(i.yaw+_e(n,-e,e)),Math.abs(n)},Xs=class{constructor({mode:t,level:e=0,seat:n=null,seed:s=Date.now(),favs:r={}}){this.mode=t,this.level=e,this.rng=ip(s),this.t=0,this.events=[],this.over=null,this.cfg=t==="boss"?Vs[e]:Wa[e],this.len=t==="boss"?this.cfg.over?Zu:$u:Ku,this.left=this.len;let a=Br.boss;if(this.boss={x:a.sx,z:a.sz,yaw:a.yaw,head:0,crouch:!1,v:0,noise:0,st:"sit",timer:3,path:null,act:0,say:"",sayT:0,sayMax:0},this.staff=Tn.filter(o=>!o.vacant&&!o.boss).map(o=>({id:o.id,seat:o,x:o.sx,z:o.sz,yaw:o.yaw,head:0,sit:!0,state:"work",kind:null,last:null,timer:0,aware:0,cool:1+this.rng()*6,v:0,caught:0,glance:2+this.rng()*4,path:null,partner:null,fresh:0,fav:r[o.id]||qa(o.id),say:"",sayT:0,sayMax:0,cue:0,paper:!1})),this.byId=Object.fromEntries(this.staff.map(o=>[o.id,o])),this.score=0,this.hearts=3,this.combo=0,this.comboT=0,this.caught=0,this.wrong=0,this.log=[],this.target=null,this.ev=null,this.evI=0,this.dark=!1,this.errT=5,t==="boss")Object.assign(this.boss,An(a),{st:"play"}),this.me=this.boss;else{let o=this.me=this.byId[n]||this.staff[0];o.me=!0,o.cool=1e9,this.sus=0,this.fun=0,this.work=Xa.start,this.fresh={},this.strikes=0,this.awayT=0,this.lock=0,this.standT=0,this.sinceVisit=this.cfg.visit-this.rand(...this.cfg.first),this.call=!1,this.seen=!1,this.ctx=null,this.ctxOn=!1,this.funBy={}}}emit(t,e={}){this.events.push({t,...e})}rand(t,e){return t+(e-t)*this.rng()}pick(t){return t[this.rng()*t.length|0]}get vis(){return this.dark?.45:1}talk(t,e,n=2.2,s=0){t.say=this.pick(e),t.sayMax=n,t.sayT=n+s}sees(t,e,n,s,r,a){let o=Wt(t,n);return o>a*this.vis||o>.5&&Math.abs(ef(t,n))>r*Fc?!1:Ha(t.x,t.z,e,n.x,n.z,s)}bossEye(){return this.boss.crouch?tf:this.boss.st==="sit"?Xr:Ws}exposed(t){let e=this.boss,n=Xe[t.kind];return!(!n||!Ha(e.x,e.z,this.bossEye(),t.x,t.z,n.h)||n.back&&t.sit&&Math.abs(pn(Math.atan2(e.x-t.x,e.z-t.z)-t.yaw))<80*Fc)}staffSeesBoss(t,e=8){let n=Xe[t.kind];return this.sees(t,t.sit?Xr:Ws,this.boss,this.boss.crouch?tf:this.boss.st==="sit"?Xr:Ws,n?n.fov:85,e)}step(t,e={}){this.over||(this.t+=t,this.left=Math.max(0,this.left-t),this.stepEvent(t),this.mode==="boss"?this.stepBossPlayer(t,e):(this.stepBossAI(t),this.stepMe(t,e)),this.stepStaff(t),!this.over&&(this.mode==="boss"?(this.findTarget(),this.left<=0&&this.finish(this.cfg.over||this.caught>=this.cfg.goal)):this.fun>=this.cfg.goal?this.finish(!0):this.left<=0&&this.finish(!1,"time")))}finish(t,e=""){let n=0;this.mode==="boss"?t&&!this.cfg.over&&(n=1+(this.caught>=this.cfg.goal+3?1:0)+(this.wrong===0?1:0)):t&&(n=3-this.strikes),this.over={win:t,why:e,stars:n},this.emit("end",this.over)}payroll(){var e;let t={};for(let n of this.staff)(t[e=Math.max(0,Gs.day-Gs.cut*n.caught)]||(t[e]=[])).push(n.id);return Object.entries(t).map(([n,s])=>({pay:+n,ids:s.sort()})).sort((n,s)=>s.pay-n.pay)}stepEvent(t){let e=(this.cfg.events||[])[this.evI];if(this.dark=!1,!e)return;if(!this.ev){if(this.t<e[1]*this.len)return;this.ev={type:e[0],left:e[2]},this.emit("event",{type:e[0],on:!0}),e[0]==="tea"&&this.startTea()}let n=this.ev;if(n.left-=t,this.dark=n.type==="dark",n.left<=0){if(n.type==="tea")for(let s of this.staff)s.tea&&!s.me&&(s.tea=!1,s.state!=="scold"&&this.goBack(s,1.5));this.dark=!1,this.ev=null,this.evI++,this.emit("event",{type:n.type,on:!1})}}startTea(){let t=za.filter(n=>n.kind==="dessert");this.staff.filter(n=>!n.me&&n.state==="work").sort(()=>this.rng()-.5).slice(0,t.length-(this.mode==="staff"?2:0)).forEach((n,s)=>{n.tea=!0,this.send(n,t[this.mode==="staff"&&s>1?s+1:s],1.3)})}move(t,e,n,s,r){let a=e.mx||0,o=e.mz||0,c=Math.hypot(a,o);c>1&&(a/=c,o/=c);let l=Math.min(1,n*12);t.vx=(t.vx||0)+(a*s-(t.vx||0))*l,t.vz=(t.vz||0)+(o*s-(t.vz||0))*l;let h=t.x,f=t.z;t.x+=t.vx*n,t.z+=t.vz*n,qu(t,.24,r),t.v=Math.hypot(t.x-h,t.z-f)/n,c>.08&&Hi(t,Math.atan2(a,o),11*n)}stepBossPlayer(t,e){let n=this.boss;n.act=Math.max(0,n.act-t),this.comboT-=t,this.comboT<=0&&(this.combo=0),n.crouch=!!e.sneak,n.act>.4?(n.v=0,n.vx=n.vz=0):this.move(n,e,t,n.crouch?1.45:2.75),n.noise=n.crouch?n.v>.3?.8:0:n.v/2.75*4.3,e.grab&&n.act<=0&&this.grab()}findTarget(){let t=this.boss,e=null,n=1e9;if(t.act<=.3)for(let s of this.staff){let r=Wt(t,s);if(r>1.75)continue;let a=Math.abs(ef(t,s));if(a>85*Fc&&r>.9||s.state==="scold"||!Ha(t.x,t.z,t.crouch?1.15:Ws,s.x,s.z,Xr))continue;let o=r+a*.75-(s.state==="slack"?.35:0)+(s===this.target?-.12:0);o<n&&(n=o,e=s)}this.target=e}grab(){let t=this.boss,e=this.target;if(t.act=.6,!e){this.emit("miss");return}if(t.yaw=Math.atan2(e.x-t.x,e.z-t.z),t.act=1.25,e.state==="slack"||e.state==="hide"){this.combo=this.comboT>0?this.combo+1:1,this.comboT=11;let n=Math.round(Xe[e.kind].pts*(1+.25*(Math.min(this.combo,5)-1))+(e.state==="hide"?50:0));this.caught++,e.caught++,this.score+=n,this.log.push({id:e.id,kind:e.kind,t:this.t}),this.cfg.over&&(this.left=Math.min(60,this.left+Math.max(1.5,Ju-this.caught*.3))),this.emit("catch",{id:e.id,pts:n,combo:this.combo,kind:e.kind,late:e.state==="hide"}),this.talk(e,Wr[e.kind],2.4,.45);let s=e.partner;this.scold(e,1.6,22),s&&s.state==="slack"&&(s.aware+=.35);for(let r of this.staff)r===e||Wt(r,e)>3.2||(r.state==="slack"?r.aware+=.3:r.cool=Math.max(r.cool,6))}else this.wrong++,this.hearts--,this.combo=0,e.huff=2.2,this.talk(e,ju),e.cool=Math.max(e.cool,5),this.emit("wrong",{id:e.id,out:!e.sit}),this.hearts<=0&&this.finish(!1,"hearts")}scold(t,e,n){t.partner&&(t.partner.partner=null,t.partner=null),t.state="scold",t.timer=e,t.cool=n,t.aware=0,t.v=0,t.path=null,t.head=0}standUp(t){t.sit&&(t.sit=!1,Object.assign(t,An(t.seat)))}sitDown(t){let e=t.seat;t.sit=!0,t.x=e.sx,t.z=e.sz,t.yaw=e.yaw,t.v=0,t.path=null}send(t,e,n){this.standUp(t),t.goal=e,t.path=Hs(t,e),t.state="walk",t.speed=n,t.kind=null}taken(t){return this.staff.some(e=>!e.sit&&Wt(e,t)<.6||e.state==="walk"&&e.goal===t)}outing(){let t=0;for(let e of this.staff)!e.me&&!e.tea&&!e.sit&&(e.state==="walk"||e.state==="slack")&&e.goal?.kind!=="print"&&t++;return t}goBack(t,e){t.state="back",t.kind=null,t.aware=0,t.speed=e,t.path=Hs(t,An(t.seat))}follow(t,e,n){if(!t.path||!t.path.length)return t.v=0,!0;let s=t.path[0],r=Wt(t,s);if(r<.08)return t.path.shift(),!t.path.length;Hi(t,Math.atan2(s.x-t.x,s.z-t.z),9*e);let a=Math.min(r,n*e);return t.x+=(s.x-t.x)/r*a,t.z+=(s.z-t.z)/r*a,t.v=n,!1}startSlack(t){if(this.rng()<Ya.roam&&this.outing()<Ya.out){let s=za.filter(r=>r.kind!=="dessert"&&!this.taken(r));if(s.length){this.send(t,this.pick(s),1.25);return}}let e=this.staff.find(s=>s!==t&&!s.me&&s.sit&&s.state==="work"&&s.cool<=2&&Math.abs(s.yaw-t.yaw)<.01&&Wt(s,t)<1.6);if(e&&this.rng()<.3){for(let[s,r]of[[t,e],[e,t]])s.state="slack",s.kind="chat",s.partner=r,s.timer=13,s.aware=0,s.fresh=0,s.cue=this.rand(.8,3);return}let n=t.fav;if(this.rng()>.5)do n=this.pick(mn);while(n===t.last&&this.rng()<.7);this.dark&&Xe[n].back&&(n="phone"),t.state="slack",t.kind=t.last=n,t.timer=this.rand(9,17),t.aware=0,t.fresh=0,t.cue=this.rand(.8,3)}spook(t){t.state="hide",t.timer=Xe[t.kind].hide,t.aware=1,this.emit("alert",{id:t.id});let e=t.partner;e&&e.state==="slack"&&(e.aware+=.5)}stepStaff(t){let e=this.boss,n=this.cfg,s=this.mode==="boss",r=s?n.see:.9,a=s?n.hear:.8,o=0;for(let l of this.staff)!l.me&&l.state==="slack"&&!l.tea&&o++;let c=(s?n.want:6)+(this.dark?4:0);if(o<c&&this.rng()<t*.9){let l=this.staff.filter(h=>!h.me&&h.state==="work"&&h.cool<=0&&!this.staffSeesBoss(h,5.5)&&Wt(h,e)>(s?4:2.4));l.length&&this.startSlack(this.pick(l))}if((this.errT-=t)<=0){this.errT=this.rand(...Ya.print);let l=this.staff.filter(f=>!f.me&&f.state==="work"&&!(f.huff>0)),h=Wu.filter(f=>!this.taken(f));if(!this.dark&&l.length&&h.length){let f=this.pick(l);this.send(f,h.sort((u,d)=>Wt(f,u)-Wt(f,d))[0],1.35)}}for(let l of this.staff)if(l.huff>0&&(l.huff-=t),l.sayT>0&&(l.sayT-=t),!l.me){switch(l.cool-=t,l.state){case"work":l.head*=1-Math.min(1,t*6),n.cough&&this.maybeCough(l,t);break;case"slack":{let h=Xe[l.kind];l.timer-=t,l.fresh+=t;let f=0;l.partner?f=_e(pn(Math.atan2(l.partner.x-l.x,l.partner.z-l.z)-l.yaw),-1.35,1.35):n.glance&&l.kind!=="nap"&&(l.glance-=t,l.glance<0&&(l.glance<-.75?(l.glance=this.rand(4,9)/n.glance,l.side=0):(l.side||(l.side=this.rng()<.5?-1:1),f=l.side*1.75))),l.head+=(f-l.head)*Math.min(1,t*9);let u=Wt(l,e),d=0;h.see&&this.staffSeesBoss(l)&&(d+=h.see*r*(.14+2.3*Math.max(0,1-u/8)**1.7)*(e.st==="sit"?.2:1));let g=e.noise*h.hear*a;u<g&&(d+=(1.7*(1-u/g)+.5)*a),l.aware=d?l.aware+d*t:Math.max(0,l.aware-.22*t),l.fresh<.8&&(l.aware=Math.min(l.aware,.6)),s&&(l.cue-=t)<=0&&(l.cue=this.rand(2.6,4.2),u<9.5&&this.emit("cue",{id:l.id,kind:l.kind})),l.aware>=1?this.spook(l):l.timer<=0&&!l.tea&&(l.partner&&(l.partner.partner=null),l.partner=null,l.cool=this.rand(4,10),l.sit?(l.state="work",l.kind=null):this.goBack(l,1.3));break}case"hide":l.timer-=t,l.timer<=0&&(l.partner=null,l.cool=this.rand(6,11),l.aware=0,l.sit?(l.state="work",l.kind=null,l.smug=1.4):(l.tea=!1,this.goBack(l,2.3)));break;case"scold":l.timer-=t,l.sit||Hi(l,Math.atan2(e.x-l.x,e.z-l.z),6*t),l.timer<=0&&(l.kind=null,l.tea=!1,l.sit?(l.state="work",l.sweat=6):this.goBack(l,1.9));break;case"walk":if(l.huff>0){l.v=0;break}if(this.follow(l,t,l.speed)){let h=l.goal;if(!s&&!this.me.sit&&Wt(this.me,h)<.5){this.goBack(l,1.3);break}Object.assign(l,{x:h.x,z:h.z,yaw:h.yaw,v:0,aware:0,fresh:0,cue:this.rand(.8,3)}),h.kind==="print"?(l.state="print",l.timer=this.rand(3.5,5.5)):(l.state="slack",l.kind=h.kind,l.timer=l.tea?99:this.rand(9,15))}break;case"print":if(l.huff>0)break;l.timer-=t,l.timer<=0&&(this.goBack(l,1.35),l.paper=!0);break;case"back":if(l.huff>0){l.v=0;break}this.follow(l,t,l.speed)&&(this.sitDown(l),l.state="work",l.paper=!1);break}l.sweat>0&&(l.sweat-=t),l.smug>0&&(l.smug-=t)}}maybeCough(t,e){if(t.cough=(t.cough||0)-e,!(t.cough>0||Wt(t,this.boss)>3.6)&&!(this.rng()>e*1.5)&&this.staffSeesBoss(t,3.6)&&(t.cough=12,!(this.rng()>this.cfg.cough))){this.emit("cough",{id:t.id}),t.coughT=1.2;for(let n of this.staff)n.state==="slack"&&!n.me&&Wt(n,t)<3.4&&(n.aware+=n.kind==="nap"?.25:n.kind==="video"?.05:.32)}}go(t,e){let n=this.boss;n.st==="sit"&&Object.assign(n,An(Br.boss)),n.path=Hs(n,t),n.st=e,n.goal=t,n.head=0,n.soft=n.due=!1}nextPatrol(){let t=this.boss,e=this.me,n=this.cfg;if(this.sinceVisit>n.visit){this.go(e.sit?An(e.seat):e,"go"),t.due=!0,this.sinceVisit=0;return}if(this.trips--<=0){this.trips=2+(this.rng()*4|0),this.go(An(Br.boss),"home");return}let s=Uc.filter(r=>Wt(r,t)>3&&Wt(r,t)<11);this.go(this.pick(s.length?s:Uc),"go")}stepBossAI(t){let e=this.boss,n=this.cfg,s=this.me;if(e.noise=e.v/2.75*3.1,this.sinceVisit+=t,Wt(e,s)<2.6&&(this.sinceVisit=0),e.act=Math.max(0,e.act-t),e.sayT>0&&(e.sayT-=t),this.trips===void 0&&(this.trips=3),e.st==="go"||e.st==="look"||e.st==="home"){if(!e.due){for(let r of this.staff)if(!r.me&&r.state==="slack"&&r.fresh>1.2&&Wt(r,e)<5&&this.sees(e,Ws,r,Xe[r.kind].h,n.fov*.7,5)&&this.exposed(r)&&this.rng()<t*1.4){e.prey=r,this.go(r.sit?An(r.seat):r,"chase");break}}this.call&&e.st!=="call"&&(this.call=!1,this.go(An(s.seat),"call")),this.seen&&this.sus>.4&&(e.st="stare",e.timer=2.4,e.v=0)}switch(e.st){case"sit":e.v=0,e.timer-=t,e.head=Math.sin(this.t*.9)*.6,this.call?(this.call=!1,this.go(An(s.seat),"call")):e.timer<=0&&this.nextPatrol();break;case"go":if(e.head=Math.sin(this.t*1.7)*.45,n.turn&&!e.spun&&e.path&&e.path.length&&this.rng()<t*n.turn*.22){e.st="spin",e.timer=1.1,e.back=pn(e.yaw+Math.PI),e.v=0,e.head=0,e.spun=!0;break}this.follow(e,t,n.walk)&&(e.st="look",e.timer=this.rand(.9,2),e.spun=!1);break;case"spin":e.v=0,Hi(e,e.back,9*t),e.timer-=t,e.timer<=0&&(e.st="go");break;case"look":e.v=0,e.head=Math.sin(this.t*2.6)*1.1,e.timer-=t,e.timer<=0&&this.nextPatrol();break;case"home":if(e.head=Math.sin(this.t*1.7)*.4,this.follow(e,t,n.walk)){let r=Br.boss;Object.assign(e,{x:r.sx,z:r.sz,yaw:r.yaw,st:"sit",v:0,timer:this.rand(...n.rest)})}break;case"chase":{let r=e.prey;if(e.head=0,r.state!=="slack"&&r.state!=="hide"){e.st="look",e.timer=1;break}let a=this.follow(e,t,2.35);(Wt(e,r)<1.35||a)&&(e.v=0,Wt(e,r)<2?(e.yaw=Math.atan2(r.x-e.x,r.z-e.z),r.caught++,this.emit("npc",{id:r.id,kind:r.kind}),this.talk(e,Nc,1.5),this.talk(r,Wr[r.kind],1.9,1.3),this.scold(r,3.4,20),e.st="scold",e.timer=3.4,e.act=3.4):(e.st="look",e.timer=1));break}case"scold":e.v=0,e.timer-=t,Hi(e,Math.atan2(e.prey.x-e.x,e.prey.z-e.z),8*t),e.timer<=0&&(e.st="look",e.timer=.6);break;case"stare":e.v=0,e.head=0,Hi(e,Math.atan2(s.x-e.x,s.z-e.z),6*t),e.timer-=t,e.timer<=0&&this.sus<.4&&!this.rise&&this.nextPatrol();break;case"call":e.head=0,this.follow(e,t,2.3)&&(e.yaw=Math.atan2(s.seat.sx-e.x,s.seat.sz-e.z),s.sit&&s.state==="work"?(this.work=Math.max(this.work,38),this.emit("lecture"),e.st="lecture",e.timer=2.6,e.act=2.6):this.strike(s.sit?"":"away"));break;case"lecture":e.v=0,e.timer-=t,e.timer<=0&&this.nextPatrol();break;case"caught":e.v=0,e.timer-=t,Hi(e,Math.atan2(s.x-e.x,s.z-e.z),9*t),e.timer<=0&&(this.trips=0,e.st="stare",e.timer=gn.glare,e.soft=!0);break}}strike(t){let e=this.boss,n=this.me;this.talk(e,Nc,1.6),this.talk(n,Wr[t==="away"?"away":n.kind]||Wr.away,2,.7),this.strikes++,n.caught++,this.sus=0,this.lock=2.4,n.state="scold",n.kind=null,e.st="caught",e.timer=2.4,e.act=2.4,e.v=0,this.work=Math.max(this.work,40),this.call=!1,this.sinceVisit=-6,this.log.push({id:n.id,t:this.t}),this.emit("strike",{why:t,n:this.strikes}),this.strikes>=3&&this.finish(!1,"strikes")}findCtx(){let t=this.me;if(t.sit)return null;let e=null,n=1e9,s=(a,o)=>{o<n&&(n=o,e=a)},r=Math.hypot(t.x-t.seat.sx,t.z-t.seat.sz);r<1.15&&s({kind:"sit",n:"坐下"},r-.4);for(let a of za){let o=Wt(t,a);o<.75&&!this.staff.some(c=>c!==t&&!c.sit&&Wt(c,a)<.5)&&s({kind:a.kind,n:Xe[a.kind].n,x:a.x,z:a.z,yaw:a.yaw},o)}for(let a of Tn)if(a.vacant){let o=Math.hypot(t.x-a.sx,t.z-a.sz);o<1&&s({kind:"nap",n:"躲起來睡",x:a.sx,z:a.sz,yaw:a.yaw,sit:!0},o)}for(let a of this.staff)if(!a.me&&a.sit&&a.state!=="scold"){let o=Wt(t,a);o<1.15&&s({kind:"chat",n:"聊天",look:a,who:a.id},o+.1)}return e}stepMe(t,e){let n=this.me,s=this.boss,r=this.cfg;if(n.head*=1-Math.min(1,t*6),this.lock>0){this.lock-=t,n.v=0,this.lock<=0&&(n.state="work"),this.seen=!1;return}let a=Math.hypot(e.mx||0,e.mz||0),o=null,c=null;n.sit&&!this.ctxOn?(this.standT=a>.45?this.standT+t:0,this.standT>.22?(this.standT=0,n.sit=!1,Object.assign(n,An(n.seat)),n.state="work",n.kind=null,this.emit("stand")):e.hold&&mn.includes(e.hold)&&(o=e.hold)):this.ctxOn||(c=this.ctx=this.findCtx(),e.ctx&&c&&(c.kind==="sit"?(this.sitDown(n),n.state="work",this.emit("sit"),e.ctx=!1,this.ctx=null):(this.ctxOn=c,this.from={x:n.x,z:n.z}))),this.ctxOn&&(c=this.ctxOn,e.ctx?(o=c.kind,c.x!==void 0&&(n.x=c.x,n.z=c.z,n.yaw=c.yaw),c.look&&Hi(n,Math.atan2(c.look.x-n.x,c.look.z-n.z),9*t),n.sit=!!c.sit,n.v=0):(c.sit&&(n.sit=!1,Object.assign(n,this.from)),this.ctxOn=null)),o?(n.kind!==o||n.state!=="slack")&&(n.state="slack",n.kind=o,this.emit("slack",{kind:o})):n.state==="slack"&&(n.state="hide",n.timer=Xe[n.kind].hide*gn.hide),n.state==="hide"&&(n.timer-=t,n.timer<=0&&(n.state="work",n.kind=null));let l=n.state==="slack"||n.state==="hide",h=n.sit&&!this.ctxOn;!n.sit&&!this.ctxOn&&n.state!=="hide"?this.move(n,e,t,2.35,n.seat.id):h&&(n.v=0),this.awayT=h?0:this.awayT+t;for(let x in this.fresh)x!==n.kind&&(this.fresh[x]=Math.min(1,this.fresh[x]+gn.rest*t));if(n.state==="slack"){let x=n.kind,m=this.fresh[x]??1,p=Xe[x].fun*m*t;this.fun+=p,this.funBy[x]=(this.funBy[x]||0)+p;let v=mn.includes(x)?gn:gn.away;this.fresh[x]=Math.max(v.stale,m-v.tire*t)}this.work=_e(this.work+(h&&!l?Xa.up:-Xa.down)*t,0,100),this.work<=0&&!this.call&&!["call","lecture","caught"].includes(s.st)&&(this.call=!0,this.work=12,this.emit("call"));let f=s.st==="scold"||s.st==="caught"||s.st==="lecture",u=l?Xe[n.kind].h:n.sit?Xr:Ws;this.seen=!f&&this.sees(s,this.bossEye(),n,u,r.fov,9);let d=Wt(s,n),g=0;if(this.seen&&(l&&this.exposed(n)?g=r.r*(.35+1.9*(1-d/9)**1.5)*(s.st==="sit"?gn.desk:s.soft?gn.soft:1):!h&&this.awayT>9&&(g=.13*r.r)),this.rise=g>0,this.sus=g?this.sus+g*t:Math.max(0,this.sus-(this.seen?gn.calmSeen:gn.calm)*t),this.sus>=1&&this.strike("seen"),this.coughCd=(this.coughCd||0)-t,l&&d<5&&s.v>.4&&this.coughCd<=0){let x=this.staff.find(m=>!m.me&&m.sit&&m.state==="work"&&Wt(m,n)<3.2&&this.staffSeesBoss(m,5));x&&(this.coughCd=9,x.coughT=1.2,this.rng()<.65&&this.emit("cough",{id:x.id,warn:!0}))}}};var qr=class{constructor(t,e=1){this.s=t,this.k=e,this.t=null,this.re=0,this.wait=0}input(t){let e=this.s,n=e.boss,s={};if(this.re-=t,this.wait-=t,this.wait>0)return s;if(!this.t||this.t.state!=="slack"||this.re<=0){let l=e.staff.filter(h=>h.state==="slack").map(h=>[Wt(h,n)+e.rng()*6*(1.4-this.k),h]).sort((h,f)=>h[0]-f[0])[0];if(!l)return this.t=null,s;l[1]!==this.t&&this.t&&(this.wait=.9*(1.3-this.k)),this.t=l[1],this.re=2.5,this.path=Hs(n,this.t.sit?An(this.t.seat):this.t)}let r=this.t,a=Wt(n,r);if(e.target&&(e.target.state==="slack"||e.target.state==="hide")&&e.rng()<t*(3+9*this.k))return s.grab=!0,this.t=null,this.wait=.5*(1.4-this.k),s;for(;this.path.length&&Wt(n,this.path[0])<.25;)this.path.shift();let o=this.path[0]||r,c=Wt(n,o)||1;return s.mx=(o.x-n.x)/c,s.mz=(o.z-n.z)/c,s.sneak=this.k>.6&&a<4.6,s}};var sp=0,nf=1,rp=2;var ld=1,Bh=2,Ai=3,Ki=0,yn=1,On=2,Zi=0,cr=1,sf=2,rf=3,af=4,ap=5,gs=100,op=101,cp=102,lp=103,hp=104,up=200,fp=201,dp=202,pp=203,xl=204,_l=205,mp=206,gp=207,xp=208,_p=209,yp=210,vp=211,Mp=212,bp=213,Sp=214,yl=0,vl=1,Ml=2,fr=3,bl=4,Sl=5,wl=6,El=7,hd=0,wp=1,Ep=2,Ji=0,Tp=1,Ap=2,Rp=3,Cp=4,Ip=5,Pp=6,Hh=7;var ud=300,dr=301,pr=302,Tl=303,Al=304,Zo=306,Ms=1e3,ys=1001,Rl=1002,In=1003,Lp=1004;var $a=1005;var di=1006,kc=1007;var vs=1008;var Pi=1009,fd=1010,dd=1011,ra=1012,Vh=1013,bs=1014,pi=1015,pa=1016,Gh=1017,Wh=1018,mr=1020,pd=35902,md=1021,gd=1022,ni=1023,xd=1024,_d=1025,lr=1026,gr=1027,Xh=1028,qh=1029,yd=1030,Yh=1031;var $h=1033,yo=33776,vo=33777,Mo=33778,bo=33779,Cl=35840,Il=35841,Pl=35842,Ll=35843,Dl=36196,Ul=37492,Nl=37496,Fl=37808,kl=37809,Ol=37810,zl=37811,Bl=37812,Hl=37813,Vl=37814,Gl=37815,Wl=37816,Xl=37817,ql=37818,Yl=37819,$l=37820,Zl=37821,So=36492,Jl=36494,Kl=36495,vd=36283,jl=36284,Ql=36285,th=36286;var wo=2300,eh=2301,Oc=2302,of=2400,cf=2401,lf=2402;var Dp=3200,Up=3201;var Md=0,Np=1,$i="",_n="srgb",Mr="srgb-linear",Jo="linear",de="srgb";var qs=7680;var hf=519,Fp=512,kp=513,Op=514,bd=515,zp=516,Bp=517,Hp=518,Vp=519,uf=35044;var ff="300 es",Ci=2e3,Eo=2001,ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zc=Math.PI/180,To=180/Math.PI;function ma(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function qe(i,t,e){return Math.max(t,Math.min(e,i))}function Gp(i,t){return(i%t+t)%t}function Bc(i,t,e){return(1-e)*i+e*t}function Yr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Et=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],b=s[4],y=s[7],I=s[2],T=s[5],A=s[8];return r[0]=a*x+o*v+c*I,r[3]=a*m+o*b+c*T,r[6]=a*p+o*y+c*A,r[1]=l*x+h*v+f*I,r[4]=l*m+h*b+f*T,r[7]=l*p+h*y+f*A,r[2]=u*x+d*v+g*I,r[5]=u*m+d*b+g*T,r[8]=u*p+d*y+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,u=o*c-h*r,d=l*r-a*c,g=e*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Hc.makeScale(t,e)),this}rotate(t){return this.premultiply(Hc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Hc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Hc=new Xt;function Sd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ao(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wp(){let i=Ao("canvas");return i.style.display="block",i}var df={};function ta(i){i in df||(df[i]=!0,console.warn(i))}function Xp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function qp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Yp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ie={enabled:!0,workingColorSpace:Mr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===de&&(i.r=Ii(i.r),i.g=Ii(i.g),i.b=Ii(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===de&&(i.r=hr(i.r),i.g=hr(i.g),i.b=hr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===$i?Jo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var pf=[.64,.33,.3,.6,.15,.06],mf=[.2126,.7152,.0722],gf=[.3127,.329],xf=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_f=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie.define({[Mr]:{primaries:pf,whitePoint:gf,transfer:Jo,toXYZ:xf,fromXYZ:_f,luminanceCoefficients:mf,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:pf,whitePoint:gf,transfer:de,toXYZ:xf,fromXYZ:_f,luminanceCoefficients:mf,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}});var Ys,nh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ys===void 0&&(Ys=Ao("canvas")),Ys.width=t.width,Ys.height=t.height;let n=Ys.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ys}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ao("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ii(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ii(e[n]/255)*255):e[n]=Ii(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$p=0,Ro=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=ma(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Vc(s[a].image)):r.push(Vc(s[a]))}else r=Vc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Vc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zp=0,vn=class i extends ji{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ys,s=ys,r=di,a=vs,o=ni,c=Pi,l=i.DEFAULT_ANISOTROPY,h=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=ma(),this.name="",this.source=new Ro(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ud)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ms:t.x=t.x-Math.floor(t.x);break;case ys:t.x=t.x<0?0:1;break;case Rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ms:t.y=t.y-Math.floor(t.y);break;case ys:t.y=t.y<0?0:1;break;case Rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=ud;vn.DEFAULT_ANISOTROPY=1;var De=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,y=(d+1)/2,I=(p+1)/2,T=(h+u)/4,A=(f+x)/4,P=(g+m)/4;return b>y&&b>I?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=A/n):y>I?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=P/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=A/r,s=P/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ih=class extends ji{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new vn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ro(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Li=class extends ih{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Co=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sh=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(f!==x||c!==u||l!==d||h!==g){let m=1-o,p=c*u+l*d+h*g+f*x,v=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let I=Math.sqrt(b),T=Math.atan2(I,p*v);m=Math.sin(m*T)/I,o=Math.sin(o*T)/I}let y=o*v;if(c=c*m+u*y,l=l*m+d*y,h=h*m+g*y,f=f*m+x*y,m===1-o){let I=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=I,l*=I,h*=I,f*=I}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*f+c*d-l*u,t[e+1]=c*g+h*u+l*f-o*d,t[e+2]=l*g+h*d+o*u-c*f,t[e+3]=h*g-o*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"YZX":this._x=u*h*f+l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f-u*d*g;break;case"XZY":this._x=u*h*f-l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gc.copy(this).projectOnVector(t),this.sub(Gc)}reflect(t){return this.sub(Gc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gc=new L,yf=new zn,Di=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Qn):Qn.fromBufferAttribute(r,a),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Za.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Za.copy(n.boundingBox)),Za.applyMatrix4(t.matrixWorld),this.union(Za)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($r),Ja.subVectors(this.max,$r),$s.subVectors(t.a,$r),Zs.subVectors(t.b,$r),Js.subVectors(t.c,$r),Vi.subVectors(Zs,$s),Gi.subVectors(Js,Zs),ls.subVectors($s,Js);let e=[0,-Vi.z,Vi.y,0,-Gi.z,Gi.y,0,-ls.z,ls.y,Vi.z,0,-Vi.x,Gi.z,0,-Gi.x,ls.z,0,-ls.x,-Vi.y,Vi.x,0,-Gi.y,Gi.x,0,-ls.y,ls.x,0];return!Wc(e,$s,Zs,Js,Ja)||(e=[1,0,0,0,1,0,0,0,1],!Wc(e,$s,Zs,Js,Ja))?!1:(Ka.crossVectors(Vi,Gi),e=[Ka.x,Ka.y,Ka.z],Wc(e,$s,Zs,Js,Ja))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},bi=[new L,new L,new L,new L,new L,new L,new L,new L],Qn=new L,Za=new Di,$s=new L,Zs=new L,Js=new L,Vi=new L,Gi=new L,ls=new L,$r=new L,Ja=new L,Ka=new L,hs=new L;function Wc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hs.fromArray(i,r);let o=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),c=t.dot(hs),l=e.dot(hs),h=n.dot(hs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Jp=new Di,Zr=new L,Xc=new L,Ss=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Jp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zr.subVectors(t,this.center);let e=Zr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Zr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zr.copy(t.center).add(Xc)),this.expandByPoint(Zr.copy(t.center).sub(Xc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Si=new L,qc=new L,ja=new L,Wi=new L,Yc=new L,Qa=new L,$c=new L,rh=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Si.copy(this.origin).addScaledVector(this.direction,e),Si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){qc.copy(t).add(e).multiplyScalar(.5),ja.copy(e).sub(t).normalize(),Wi.copy(this.origin).sub(qc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ja),o=Wi.dot(this.direction),c=-Wi.dot(ja),l=Wi.lengthSq(),h=Math.abs(1-a*a),f,u,d,g;if(h>0)if(f=a*c-o,u=a*o-c,g=r*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,d=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(qc).addScaledVector(ja,u),d}intersectSphere(t,e){Si.subVectors(t.center,this.origin);let n=Si.dot(this.direction),s=Si.dot(Si)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Si)!==null}intersectTriangle(t,e,n,s,r){Yc.subVectors(e,t),Qa.subVectors(n,t),$c.crossVectors(Yc,Qa);let a=this.direction.dot($c),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Wi.subVectors(this.origin,t);let c=o*this.direction.dot(Qa.crossVectors(Wi,Qa));if(c<0)return null;let l=o*this.direction.dot(Yc.cross(Wi));if(l<0||c+l>a)return null;let h=-o*Wi.dot($c);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oe=class i{constructor(t,e,n,s,r,a,o,c,l,h,f,u,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,f,u,d,g,x,m)}set(t,e,n,s,r,a,o,c,l,h,f,u,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ks.setFromMatrixColumn(t,0).length(),r=1/Ks.setFromMatrixColumn(t,1).length(),a=1/Ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,g=o*h,x=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+g*l,e[5]=u-x*l,e[9]=-o*c,e[2]=x-u*l,e[6]=g+d*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,d=c*f,g=l*h,x=l*f;e[0]=u+x*o,e[4]=g*o-d,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=x+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,d=c*f,g=l*h,x=l*f;e[0]=u-x*o,e[4]=-a*f,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,d=a*f,g=o*h,x=o*f;e[0]=c*h,e[4]=g*l-d,e[8]=u*l+x,e[1]=c*f,e[5]=x*l+u,e[9]=d*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,d=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=x-u*f,e[8]=g*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*f+g,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*c,d=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+x,e[5]=a*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=o*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kp,t,jp)}lookAt(t,e,n){let s=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Xi.crossVectors(n,Rn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Xi.crossVectors(n,Rn)),Xi.normalize(),to.crossVectors(Rn,Xi),s[0]=Xi.x,s[4]=to.x,s[8]=Rn.x,s[1]=Xi.y,s[5]=to.y,s[9]=Rn.y,s[2]=Xi.z,s[6]=to.z,s[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],b=n[7],y=n[11],I=n[15],T=s[0],A=s[4],P=s[8],S=s[12],M=s[1],C=s[5],B=s[9],H=s[13],J=s[2],it=s[6],Z=s[10],at=s[14],j=s[3],ft=s[7],dt=s[11],z=s[15];return r[0]=a*T+o*M+c*J+l*j,r[4]=a*A+o*C+c*it+l*ft,r[8]=a*P+o*B+c*Z+l*dt,r[12]=a*S+o*H+c*at+l*z,r[1]=h*T+f*M+u*J+d*j,r[5]=h*A+f*C+u*it+d*ft,r[9]=h*P+f*B+u*Z+d*dt,r[13]=h*S+f*H+u*at+d*z,r[2]=g*T+x*M+m*J+p*j,r[6]=g*A+x*C+m*it+p*ft,r[10]=g*P+x*B+m*Z+p*dt,r[14]=g*S+x*H+m*at+p*z,r[3]=v*T+b*M+y*J+I*j,r[7]=v*A+b*C+y*it+I*ft,r[11]=v*P+b*B+y*Z+I*dt,r[15]=v*S+b*H+y*at+I*z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*f-s*l*f-r*o*u+n*l*u+s*o*d-n*c*d)+x*(+e*c*d-e*l*u+r*a*u-s*a*d+s*l*h-r*c*h)+m*(+e*l*f-e*o*d-r*a*f+n*a*d+r*o*h-n*l*h)+p*(-s*o*h-e*c*f+e*o*u+s*a*f-n*a*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=f*m*l-x*u*l+x*c*d-o*m*d-f*c*p+o*u*p,b=g*u*l-h*m*l-g*c*d+a*m*d+h*c*p-a*u*p,y=h*x*l-g*f*l+g*o*d-a*x*d-h*o*p+a*f*p,I=g*f*c-h*x*c-g*o*u+a*x*u+h*o*m-a*f*m,T=e*v+n*b+s*y+r*I;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return t[0]=v*A,t[1]=(x*u*r-f*m*r-x*s*d+n*m*d+f*s*p-n*u*p)*A,t[2]=(o*m*r-x*c*r+x*s*l-n*m*l-o*s*p+n*c*p)*A,t[3]=(f*c*r-o*u*r-f*s*l+n*u*l+o*s*d-n*c*d)*A,t[4]=b*A,t[5]=(h*m*r-g*u*r+g*s*d-e*m*d-h*s*p+e*u*p)*A,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*p-e*c*p)*A,t[7]=(a*u*r-h*c*r+h*s*l-e*u*l-a*s*d+e*c*d)*A,t[8]=y*A,t[9]=(g*f*r-h*x*r-g*n*d+e*x*d+h*n*p-e*f*p)*A,t[10]=(a*x*r-g*o*r+g*n*l-e*x*l-a*n*p+e*o*p)*A,t[11]=(h*o*r-a*f*r-h*n*l+e*f*l+a*n*d-e*o*d)*A,t[12]=I*A,t[13]=(h*x*s-g*f*s+g*n*u-e*x*u-h*n*m+e*f*m)*A,t[14]=(g*o*s-a*x*s-g*n*c+e*x*c+a*n*m-e*o*m)*A,t[15]=(a*f*s-h*o*s+h*n*c-e*f*c-a*n*u+e*o*u)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,u=r*l,d=r*h,g=r*f,x=a*h,m=a*f,p=o*f,v=c*l,b=c*h,y=c*f,I=n.x,T=n.y,A=n.z;return s[0]=(1-(x+p))*I,s[1]=(d+y)*I,s[2]=(g-b)*I,s[3]=0,s[4]=(d-y)*T,s[5]=(1-(u+p))*T,s[6]=(m+v)*T,s[7]=0,s[8]=(g+b)*A,s[9]=(m-v)*A,s[10]=(1-(u+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ks.set(s[0],s[1],s[2]).length(),a=Ks.set(s[4],s[5],s[6]).length(),o=Ks.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ti.copy(this);let l=1/r,h=1/a,f=1/o;return ti.elements[0]*=l,ti.elements[1]*=l,ti.elements[2]*=l,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=f,ti.elements[9]*=f,ti.elements[10]*=f,e.setFromRotationMatrix(ti),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ci){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),d,g;if(o===Ci)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Eo)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ci){let c=this.elements,l=1/(e-t),h=1/(n-s),f=1/(a-r),u=(e+t)*l,d=(n+s)*h,g,x;if(o===Ci)g=(a+r)*f,x=-2*f;else if(o===Eo)g=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ks=new L,ti=new oe,Kp=new L(0,0,0),jp=new L(1,1,1),Xi=new L,to=new L,Rn=new L,vf=new oe,Mf=new zn,Bn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mf.setFromEuler(this),this.setFromQuaternion(Mf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var Io=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qp=0,bf=new L,js=new zn,wi=new oe,eo=new L,Jr=new L,tm=new L,em=new zn,Sf=new L(1,0,0),wf=new L(0,1,0),Ef=new L(0,0,1),Tf={type:"added"},nm={type:"removed"},Qs={type:"childadded",child:null},Zc={type:"childremoved",child:null},ke=class i extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=ma(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new Bn,n=new zn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Xt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.multiply(js),this}rotateOnWorldAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.premultiply(js),this}rotateX(t){return this.rotateOnAxis(Sf,t)}rotateY(t){return this.rotateOnAxis(wf,t)}rotateZ(t){return this.rotateOnAxis(Ef,t)}translateOnAxis(t,e){return bf.copy(t).applyQuaternion(this.quaternion),this.position.add(bf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sf,t)}translateY(t){return this.translateOnAxis(wf,t)}translateZ(t){return this.translateOnAxis(Ef,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?eo.copy(t):eo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Jr,eo,this.up):wi.lookAt(eo,Jr,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),js.setFromRotationMatrix(wi),this.quaternion.premultiply(js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tf),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nm),Zc.child=t,this.dispatchEvent(Zc),Zc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tf),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,t,tm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,em,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ke.DEFAULT_UP=new L(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new L,Ei=new L,Jc=new L,Ti=new L,tr=new L,er=new L,Af=new L,Kc=new L,jc=new L,Qc=new L,tl=new De,el=new De,nl=new De,xs=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ei.subVectors(t,e),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ei.subVectors(s,e),Ei.subVectors(n,e),Jc.subVectors(t,e);let a=ei.dot(ei),o=ei.dot(Ei),c=ei.dot(Jc),l=Ei.dot(Ei),h=Ei.dot(Jc),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ti.x),c.addScaledVector(a,Ti.y),c.addScaledVector(o,Ti.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return tl.setScalar(0),el.setScalar(0),nl.setScalar(0),tl.fromBufferAttribute(t,e),el.fromBufferAttribute(t,n),nl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(tl,r.x),a.addScaledVector(el,r.y),a.addScaledVector(nl,r.z),a}static isFrontFacing(t,e,n,s){return ei.subVectors(n,e),Ei.subVectors(t,e),ei.cross(Ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),ei.cross(Ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;tr.subVectors(s,n),er.subVectors(r,n),Kc.subVectors(t,n);let c=tr.dot(Kc),l=er.dot(Kc);if(c<=0&&l<=0)return e.copy(n);jc.subVectors(t,s);let h=tr.dot(jc),f=er.dot(jc);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(tr,a);Qc.subVectors(t,r);let d=tr.dot(Qc),g=er.dot(Qc);if(g>=0&&d<=g)return e.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(er,o);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return Af.subVectors(r,s),o=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(Af,o);let p=1/(m+x+u);return a=x*p,o=u*p,e.copy(n).addScaledVector(tr,a).addScaledVector(er,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},no={h:0,s:0,l:0};function il(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=Gp(t,1),e=qe(e,0,1),n=qe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=il(a,r,t+1/3),this.g=il(a,r,t),this.b=il(a,r,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=_n){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_n){let n=wd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=hr(t.r),this.g=hr(t.g),this.b=hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_n){return ie.fromWorkingColorSpace(Qe.copy(this),t),Math.round(qe(Qe.r*255,0,255))*65536+Math.round(qe(Qe.g*255,0,255))*256+Math.round(qe(Qe.b*255,0,255))}getHexString(t=_n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Qe.copy(this),e);let n=Qe.r,s=Qe.g,r=Qe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=_n){ie.fromWorkingColorSpace(Qe.copy(this),t);let e=Qe.r,n=Qe.g,s=Qe.b;return t!==_n?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL(no);let n=Bc(qi.h,no.h,e),s=Bc(qi.s,no.s,e),r=Bc(qi.l,no.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new Dt;Dt.NAMES=wd;var im=0,ws=class extends ji{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=ma(),this.name="",this.blending=cr,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xl,this.blendDst=_l,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qs,this.stencilZFail=qs,this.stencilZPass=qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==cr&&(n.blending=this.blending),this.side!==Ki&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xl&&(n.blendSrc=this.blendSrc),this.blendDst!==_l&&(n.blendDst=this.blendDst),this.blendEquation!==gs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},en=class extends ws{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=hd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Fe=new L,io=new Et,Ye=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uf,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)io.fromBufferAttribute(this,e),io.applyMatrix3(t),this.setXY(e,io.x,io.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Yr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Yr(e,this.array)),e}setX(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Yr(e,this.array)),e}setY(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Yr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Yr(e,this.array)),e}setW(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),s=xn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),s=xn(s,this.array),r=xn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==uf&&(t.usage=this.usage),t}};var Po=class extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Lo=class extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Jt=class extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},sm=0,kn=new oe,sl=new ke,nr=new L,Cn=new Di,Kr=new Di,He=new L,Pe=class i extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=ma(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sd(t)?Lo:Po)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,n){return kn.makeTranslation(t,e,n),this.applyMatrix4(kn),this}scale(t,e,n){return kn.makeScale(t,e,n),this.applyMatrix4(kn),this}lookAt(t){return sl.lookAt(t),sl.updateMatrix(),this.applyMatrix4(sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Jt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Kr.setFromBufferAttribute(o),this.morphTargetsRelative?(He.addVectors(Cn.min,Kr.min),Cn.expandByPoint(He),He.addVectors(Cn.max,Kr.max),Cn.expandByPoint(He)):(Cn.expandByPoint(Kr.min),Cn.expandByPoint(Kr.max))}Cn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)He.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(He));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)He.fromBufferAttribute(o,l),c&&(nr.fromBufferAttribute(t,l),He.add(nr)),s=Math.max(s,n.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<n.count;P++)o[P]=new L,c[P]=new L;let l=new L,h=new L,f=new L,u=new Et,d=new Et,g=new Et,x=new L,m=new L;function p(P,S,M){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,M),u.fromBufferAttribute(r,P),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(l),f.sub(l),d.sub(u),g.sub(u);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(C),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),o[P].add(x),o[S].add(x),o[M].add(x),c[P].add(m),c[S].add(m),c[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let P=0,S=v.length;P<S;++P){let M=v[P],C=M.start,B=M.count;for(let H=C,J=C+B;H<J;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let b=new L,y=new L,I=new L,T=new L;function A(P){I.fromBufferAttribute(s,P),T.copy(I);let S=o[P];b.copy(S),b.sub(I.multiplyScalar(I.dot(S))).normalize(),y.crossVectors(T,S);let C=y.dot(c[P])<0?-1:1;a.setXYZW(P,b.x,b.y,b.z,C)}for(let P=0,S=v.length;P<S;++P){let M=v[P],C=M.start,B=M.count;for(let H=C,J=C+B;H<J;H+=3)A(t.getX(H+0)),A(t.getX(H+1)),A(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new L,r=new L,a=new L,o=new L,c=new L,l=new L,h=new L,f=new L;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let p=0;p<h;p++)u[g++]=l[d++]}return new Ye(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rf=new oe,us=new rh,so=new Ss,Cf=new L,ro=new L,ao=new L,oo=new L,rl=new L,co=new L,If=new L,lo=new L,se=class extends ke{constructor(t=new Pe,e=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){co.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(rl.fromBufferAttribute(f,t),a?co.addScaledVector(rl,h):co.addScaledVector(rl.sub(e),h))}e.add(co)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(r),us.copy(t.ray).recast(t.near),!(so.containsPoint(us.origin)===!1&&(us.intersectSphere(so,Cf)===null||us.origin.distanceToSquared(Cf)>(t.far-t.near)**2))&&(Rf.copy(r).invert(),us.copy(t.ray).applyMatrix4(Rf),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,us)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),b=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,I=b;y<I;y+=3){let T=o.getX(y),A=o.getX(y+1),P=o.getX(y+2);s=ho(this,p,t,n,l,h,f,T,A,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=o.getX(m),b=o.getX(m+1),y=o.getX(m+2);s=ho(this,a,t,n,l,h,f,v,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),b=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,I=b;y<I;y+=3){let T=y,A=y+1,P=y+2;s=ho(this,p,t,n,l,h,f,T,A,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=m,b=m+1,y=m+2;s=ho(this,a,t,n,l,h,f,v,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function rm(i,t,e,n,s,r,a,o){let c;if(t.side===yn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Ki,o),c===null)return null;lo.copy(o),lo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(lo);return l<e.near||l>e.far?null:{distance:l,point:lo.clone(),object:i}}function ho(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,ro),i.getVertexPosition(c,ao),i.getVertexPosition(l,oo);let h=rm(i,t,e,n,ro,ao,oo,If);if(h){let f=new L;xs.getBarycoord(If,ro,ao,oo,f),s&&(h.uv=xs.getInterpolatedAttribute(s,o,c,l,f,new Et)),r&&(h.uv1=xs.getInterpolatedAttribute(r,o,c,l,f,new Et)),a&&(h.normal=xs.getInterpolatedAttribute(a,o,c,l,f,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new L,materialIndex:0};xs.getNormal(ro,ao,oo,u.normal),h.face=u,h.barycoord=f}return h}var ii=class i extends Pe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(f,2));function g(x,m,p,v,b,y,I,T,A,P,S){let M=y/A,C=I/P,B=y/2,H=I/2,J=T/2,it=A+1,Z=P+1,at=0,j=0,ft=new L;for(let dt=0;dt<Z;dt++){let z=dt*C-H;for(let ht=0;ht<it;ht++){let Rt=ht*M-B;ft[x]=Rt*v,ft[m]=z*b,ft[p]=J,l.push(ft.x,ft.y,ft.z),ft[x]=0,ft[m]=0,ft[p]=T>0?1:-1,h.push(ft.x,ft.y,ft.z),f.push(ht/A),f.push(1-dt/P),at+=1}}for(let dt=0;dt<P;dt++)for(let z=0;z<A;z++){let ht=u+z+it*dt,Rt=u+z+it*(dt+1),K=u+(z+1)+it*(dt+1),D=u+(z+1)+it*dt;c.push(ht,Rt,D),c.push(Rt,K,D),j+=6}o.addGroup(d,j,S),d+=j,u+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function xr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function an(i){let t={};for(let e=0;e<i.length;e++){let n=xr(i[e]);for(let s in n)t[s]=n[s]}return t}function am(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ed(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var om={clone:xr,merge:an},cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mi=class extends ws{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cm,this.fragmentShader=lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xr(t.uniforms),this.uniformsGroups=am(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Do=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Ci}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yi=new L,Pf=new Et,Lf=new Et,Ve=class extends Do{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=To*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return To*2*Math.atan(Math.tan(zc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,e){return this.getViewBounds(t,Pf,Lf),e.subVectors(Lf,Pf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ir=-90,sr=1,ah=class extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ve(ir,sr,t,e);s.layers=this.layers,this.add(s);let r=new Ve(ir,sr,t,e);r.layers=this.layers,this.add(r);let a=new Ve(ir,sr,t,e);a.layers=this.layers,this.add(a);let o=new Ve(ir,sr,t,e);o.layers=this.layers,this.add(o);let c=new Ve(ir,sr,t,e);c.layers=this.layers,this.add(c);let l=new Ve(ir,sr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Eo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Uo=class extends vn{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:dr,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},oh=class extends Li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Uo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:di}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ii(5,5,5),r=new mi({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:Zi});r.uniforms.tEquirect.value=e;let a=new se(s,r),o=e.minFilter;return e.minFilter===vs&&(e.minFilter=di),new ah(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},al=new L,hm=new L,um=new Xt,Ri=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=al.subVectors(n,e).cross(hm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(al),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||um.getNormalMatrix(t),s=this.coplanarPoint(al).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},fs=new Ss,uo=new L,aa=class{constructor(t=new Ri,e=new Ri,n=new Ri,s=new Ri,r=new Ri,a=new Ri){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ci){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],f=s[6],u=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],v=s[13],b=s[14],y=s[15];if(n[0].setComponents(c-r,u-l,m-d,y-p).normalize(),n[1].setComponents(c+r,u+l,m+d,y+p).normalize(),n[2].setComponents(c+a,u+h,m+g,y+v).normalize(),n[3].setComponents(c-a,u-h,m-g,y-v).normalize(),n[4].setComponents(c-o,u-f,m-x,y-b).normalize(),e===Ci)n[5].setComponents(c+o,u+f,m+x,y+b).normalize();else if(e===Eo)n[5].setComponents(o,f,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(t){return fs.center.set(0,0,0),fs.radius=.7071067811865476,fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(uo.x=s.normal.x>0?t.max.x:t.min.x,uo.y=s.normal.y>0?t.max.y:t.min.y,uo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(uo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Td(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function fm(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],x=f[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let x=f[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Pn=class i extends Pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=t/o,u=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*u-a;for(let b=0;b<l;b++){let y=b*f-r;g.push(y,-v,0),x.push(0,0,1),m.push(b/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){let b=v+l*p,y=v+l*(p+1),I=v+1+l*(p+1),T=v+1+l*p;d.push(b,y,T),d.push(y,I,T)}this.setIndex(d),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pm=`#ifdef USE_ALPHAHASH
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
#endif`,mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_m=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ym=`#ifdef USE_AOMAP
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
#endif`,vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mm=`#ifdef USE_BATCHING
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
#endif`,bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Em=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tm=`#ifdef USE_IRIDESCENCE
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
#endif`,Am=`#ifdef USE_BUMPMAP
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fm=`#define PI 3.141592653589793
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
} // validated`,km=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Om=`vec3 transformedNormal = objectNormal;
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
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tg=`#ifdef USE_GRADIENTMAP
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
}`,eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sg=`uniform bool receiveShadow;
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
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hg=`PhysicalMaterial material;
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
#endif`,ug=`struct PhysicalMaterial {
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
}`,fg=`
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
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
#endif`,pg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bg=`#if defined( USE_POINTS_UV )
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
#endif`,Sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Eg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ag=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`#ifdef USE_MORPHTARGETS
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
#endif`,Cg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ug=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ng=`#ifdef USE_NORMALMAP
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
#endif`,Fg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Og=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kg=`float getShadowMask() {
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
}`,jg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qg=`#ifdef USE_SKINNING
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
#endif`,t1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e1=`#ifdef USE_SKINNING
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
#endif`,n1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a1=`#ifdef USE_TRANSMISSION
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
#endif`,o1=`#ifdef USE_TRANSMISSION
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
#endif`,c1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,f1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d1=`uniform sampler2D t2D;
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
}`,p1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,g1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_1=`#include <common>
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
}`,y1=`#if DEPTH_PACKING == 3200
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
}`,v1=`#define DISTANCE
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
}`,M1=`#define DISTANCE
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
}`,b1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w1=`uniform float scale;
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
}`,E1=`uniform vec3 diffuse;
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
}`,T1=`#include <common>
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
}`,A1=`uniform vec3 diffuse;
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
}`,R1=`#define LAMBERT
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
}`,C1=`#define LAMBERT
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
}`,I1=`#define MATCAP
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
}`,P1=`#define MATCAP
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
}`,L1=`#define NORMAL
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
}`,D1=`#define NORMAL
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
}`,U1=`#define PHONG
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
}`,N1=`#define PHONG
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
}`,F1=`#define STANDARD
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
}`,k1=`#define STANDARD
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
}`,O1=`#define TOON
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
}`,z1=`#define TOON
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
}`,B1=`uniform float size;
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
}`,H1=`uniform vec3 diffuse;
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
}`,V1=`#include <common>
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
}`,G1=`uniform vec3 color;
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
}`,W1=`uniform float rotation;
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
}`,X1=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:dm,alphahash_pars_fragment:pm,alphamap_fragment:mm,alphamap_pars_fragment:gm,alphatest_fragment:xm,alphatest_pars_fragment:_m,aomap_fragment:ym,aomap_pars_fragment:vm,batching_pars_vertex:Mm,batching_vertex:bm,begin_vertex:Sm,beginnormal_vertex:wm,bsdfs:Em,iridescence_fragment:Tm,bumpmap_pars_fragment:Am,clipping_planes_fragment:Rm,clipping_planes_pars_fragment:Cm,clipping_planes_pars_vertex:Im,clipping_planes_vertex:Pm,color_fragment:Lm,color_pars_fragment:Dm,color_pars_vertex:Um,color_vertex:Nm,common:Fm,cube_uv_reflection_fragment:km,defaultnormal_vertex:Om,displacementmap_pars_vertex:zm,displacementmap_vertex:Bm,emissivemap_fragment:Hm,emissivemap_pars_fragment:Vm,colorspace_fragment:Gm,colorspace_pars_fragment:Wm,envmap_fragment:Xm,envmap_common_pars_fragment:qm,envmap_pars_fragment:Ym,envmap_pars_vertex:$m,envmap_physical_pars_fragment:rg,envmap_vertex:Zm,fog_vertex:Jm,fog_pars_vertex:Km,fog_fragment:jm,fog_pars_fragment:Qm,gradientmap_pars_fragment:tg,lightmap_pars_fragment:eg,lights_lambert_fragment:ng,lights_lambert_pars_fragment:ig,lights_pars_begin:sg,lights_toon_fragment:ag,lights_toon_pars_fragment:og,lights_phong_fragment:cg,lights_phong_pars_fragment:lg,lights_physical_fragment:hg,lights_physical_pars_fragment:ug,lights_fragment_begin:fg,lights_fragment_maps:dg,lights_fragment_end:pg,logdepthbuf_fragment:mg,logdepthbuf_pars_fragment:gg,logdepthbuf_pars_vertex:xg,logdepthbuf_vertex:_g,map_fragment:yg,map_pars_fragment:vg,map_particle_fragment:Mg,map_particle_pars_fragment:bg,metalnessmap_fragment:Sg,metalnessmap_pars_fragment:wg,morphinstance_vertex:Eg,morphcolor_vertex:Tg,morphnormal_vertex:Ag,morphtarget_pars_vertex:Rg,morphtarget_vertex:Cg,normal_fragment_begin:Ig,normal_fragment_maps:Pg,normal_pars_fragment:Lg,normal_pars_vertex:Dg,normal_vertex:Ug,normalmap_pars_fragment:Ng,clearcoat_normal_fragment_begin:Fg,clearcoat_normal_fragment_maps:kg,clearcoat_pars_fragment:Og,iridescence_pars_fragment:zg,opaque_fragment:Bg,packing:Hg,premultiplied_alpha_fragment:Vg,project_vertex:Gg,dithering_fragment:Wg,dithering_pars_fragment:Xg,roughnessmap_fragment:qg,roughnessmap_pars_fragment:Yg,shadowmap_pars_fragment:$g,shadowmap_pars_vertex:Zg,shadowmap_vertex:Jg,shadowmask_pars_fragment:Kg,skinbase_vertex:jg,skinning_pars_vertex:Qg,skinning_vertex:t1,skinnormal_vertex:e1,specularmap_fragment:n1,specularmap_pars_fragment:i1,tonemapping_fragment:s1,tonemapping_pars_fragment:r1,transmission_fragment:a1,transmission_pars_fragment:o1,uv_pars_fragment:c1,uv_pars_vertex:l1,uv_vertex:h1,worldpos_vertex:u1,background_vert:f1,background_frag:d1,backgroundCube_vert:p1,backgroundCube_frag:m1,cube_vert:g1,cube_frag:x1,depth_vert:_1,depth_frag:y1,distanceRGBA_vert:v1,distanceRGBA_frag:M1,equirect_vert:b1,equirect_frag:S1,linedashed_vert:w1,linedashed_frag:E1,meshbasic_vert:T1,meshbasic_frag:A1,meshlambert_vert:R1,meshlambert_frag:C1,meshmatcap_vert:I1,meshmatcap_frag:P1,meshnormal_vert:L1,meshnormal_frag:D1,meshphong_vert:U1,meshphong_frag:N1,meshphysical_vert:F1,meshphysical_frag:k1,meshtoon_vert:O1,meshtoon_frag:z1,points_vert:B1,points_frag:H1,shadow_vert:V1,shadow_frag:G1,sprite_vert:W1,sprite_frag:X1},mt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},fi={basic:{uniforms:an([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:an([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:an([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:an([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:an([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:an([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:an([mt.points,mt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:an([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:an([mt.common,mt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:an([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:an([mt.sprite,mt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:an([mt.common,mt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:an([mt.lights,mt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};fi.physical={uniforms:an([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var fo={r:0,b:0,g:0},ds=new Bn,q1=new oe;function Y1(i,t,e,n,s,r,a){let o=new Dt(0),c=r===!0?0:1,l,h,f=null,u=0,d=null;function g(v){let b=v.isScene===!0?v.background:null;return b&&b.isTexture&&(b=(v.backgroundBlurriness>0?e:t).get(b)),b}function x(v){let b=!1,y=g(v);y===null?p(o,c):y&&y.isColor&&(p(y,1),b=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,b){let y=g(b);y&&(y.isCubeTexture||y.mapping===Zo)?(h===void 0&&(h=new se(new ii(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:xr(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ds.copy(b.backgroundRotation),ds.x*=-1,ds.y*=-1,ds.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(q1.makeRotationFromEuler(ds)),h.material.toneMapped=ie.getTransfer(y.colorSpace)!==de,(f!==y||u!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=y,u=y.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new se(new Pn(2,2),new mi({name:"BackgroundMaterial",uniforms:xr(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ie.getTransfer(y.colorSpace)!==de,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||u!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=y,u=y.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,b){v.getRGB(fo,Ed(i)),n.buffers.color.setClear(fo.r,fo.g,fo.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(v,b=1){o.set(v),c=b,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(o,c)},render:x,addToRenderList:m}}function $1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(M,C,B,H,J){let it=!1,Z=f(H,B,C);r!==Z&&(r=Z,l(r.object)),it=d(M,H,B,J),it&&g(M,H,B,J),J!==null&&t.update(J,i.ELEMENT_ARRAY_BUFFER),(it||a)&&(a=!1,y(M,C,B,H),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,C,B){let H=B.wireframe===!0,J=n[M.id];J===void 0&&(J={},n[M.id]=J);let it=J[C.id];it===void 0&&(it={},J[C.id]=it);let Z=it[H];return Z===void 0&&(Z=u(c()),it[H]=Z),Z}function u(M){let C=[],B=[],H=[];for(let J=0;J<e;J++)C[J]=0,B[J]=0,H[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:B,attributeDivisors:H,object:M,attributes:{},index:null}}function d(M,C,B,H){let J=r.attributes,it=C.attributes,Z=0,at=B.getAttributes();for(let j in at)if(at[j].location>=0){let dt=J[j],z=it[j];if(z===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(z=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(z=M.instanceColor)),dt===void 0||dt.attribute!==z||z&&dt.data!==z.data)return!0;Z++}return r.attributesNum!==Z||r.index!==H}function g(M,C,B,H){let J={},it=C.attributes,Z=0,at=B.getAttributes();for(let j in at)if(at[j].location>=0){let dt=it[j];dt===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(dt=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(dt=M.instanceColor));let z={};z.attribute=dt,dt&&dt.data&&(z.data=dt.data),J[j]=z,Z++}r.attributes=J,r.attributesNum=Z,r.index=H}function x(){let M=r.newAttributes;for(let C=0,B=M.length;C<B;C++)M[C]=0}function m(M){p(M,0)}function p(M,C){let B=r.newAttributes,H=r.enabledAttributes,J=r.attributeDivisors;B[M]=1,H[M]===0&&(i.enableVertexAttribArray(M),H[M]=1),J[M]!==C&&(i.vertexAttribDivisor(M,C),J[M]=C)}function v(){let M=r.newAttributes,C=r.enabledAttributes;for(let B=0,H=C.length;B<H;B++)C[B]!==M[B]&&(i.disableVertexAttribArray(B),C[B]=0)}function b(M,C,B,H,J,it,Z){Z===!0?i.vertexAttribIPointer(M,C,B,J,it):i.vertexAttribPointer(M,C,B,H,J,it)}function y(M,C,B,H){x();let J=H.attributes,it=B.getAttributes(),Z=C.defaultAttributeValues;for(let at in it){let j=it[at];if(j.location>=0){let ft=J[at];if(ft===void 0&&(at==="instanceMatrix"&&M.instanceMatrix&&(ft=M.instanceMatrix),at==="instanceColor"&&M.instanceColor&&(ft=M.instanceColor)),ft!==void 0){let dt=ft.normalized,z=ft.itemSize,ht=t.get(ft);if(ht===void 0)continue;let Rt=ht.buffer,K=ht.type,D=ht.bytesPerElement,rt=K===i.INT||K===i.UNSIGNED_INT||ft.gpuType===Vh;if(ft.isInterleavedBufferAttribute){let ct=ft.data,wt=ct.stride,Ot=ft.offset;if(ct.isInstancedInterleavedBuffer){for(let Zt=0;Zt<j.locationSize;Zt++)p(j.location+Zt,ct.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Zt=0;Zt<j.locationSize;Zt++)m(j.location+Zt);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let Zt=0;Zt<j.locationSize;Zt++)b(j.location+Zt,z/j.locationSize,K,dt,wt*D,(Ot+z/j.locationSize*Zt)*D,rt)}else{if(ft.isInstancedBufferAttribute){for(let ct=0;ct<j.locationSize;ct++)p(j.location+ct,ft.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let ct=0;ct<j.locationSize;ct++)m(j.location+ct);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let ct=0;ct<j.locationSize;ct++)b(j.location+ct,z/j.locationSize,K,dt,z*D,z/j.locationSize*ct*D,rt)}}else if(Z!==void 0){let dt=Z[at];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(j.location,dt);break;case 3:i.vertexAttrib3fv(j.location,dt);break;case 4:i.vertexAttrib4fv(j.location,dt);break;default:i.vertexAttrib1fv(j.location,dt)}}}}v()}function I(){P();for(let M in n){let C=n[M];for(let B in C){let H=C[B];for(let J in H)h(H[J].object),delete H[J];delete C[B]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let B in C){let H=C[B];for(let J in H)h(H[J].object),delete H[J];delete C[B]}delete n[M.id]}function A(M){for(let C in n){let B=n[C];if(B[M.id]===void 0)continue;let H=B[M.id];for(let J in H)h(H[J].object),delete H[J];delete B[M.id]}}function P(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:S,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Z1(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function o(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];e.update(d,n,1)}function c(l,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*u[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function J1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==ni&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let P=A===pa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Pi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==pi&&!P)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:I,maxSamples:T}}function K1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ri,o=new Xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,b=v*4,y=p.clippingState||null;c.value=y,y=h(g,u,b,d);for(let I=0;I!==b;++I)y[I]=e[I];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,y=d;b!==x;++b,y+=4)a.copy(f[b]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function j1(i){let t=new WeakMap;function e(a,o){return o===Tl?a.mapping=dr:o===Al&&(a.mapping=pr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Tl||o===Al)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new oh(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var No=class extends Do{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},or=4,Df=[.125,.215,.35,.446,.526,.582],_s=20,ol=new No,Uf=new Dt,cl=null,ll=0,hl=0,ul=!1,ms=(1+Math.sqrt(5))/2,rr=1/ms,Nf=[new L(-ms,rr,0),new L(ms,rr,0),new L(-rr,0,ms),new L(rr,0,ms),new L(0,ms,-rr),new L(0,ms,rr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Fo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){cl=this._renderer.getRenderTarget(),ll=this._renderer.getActiveCubeFace(),hl=this._renderer.getActiveMipmapLevel(),ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(cl,ll,hl),this._renderer.xr.enabled=ul,t.scissorTest=!1,po(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===dr||t.mapping===pr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),cl=this._renderer.getRenderTarget(),ll=this._renderer.getActiveCubeFace(),hl=this._renderer.getActiveMipmapLevel(),ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:di,minFilter:di,generateMipmaps:!1,type:pa,format:ni,colorSpace:Mr,depthBuffer:!1},s=Ff(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ff(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Q1(r)),this._blurMaterial=tx(r,t,e)}return s}_compileMaterial(t){let e=new se(this._lodPlanes[0],t);this._renderer.compile(e,ol)}_sceneToCubeUV(t,e,n,s){let o=new Ve(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Uf),h.toneMapping=Ji,h.autoClear=!1;let d=new en({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),g=new se(new ii,d),x=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(Uf),x=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):v===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let b=this._cubeSize;po(s,v*b,p>2?b:0,b,b),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===dr||t.mapping===pr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Of()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new se(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;po(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,ol)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Nf[(s-r-1)%Nf.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new se(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*_s-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):_s;m>_s&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_s}`);let p=[],v=0;for(let A=0;A<_s;++A){let P=A/x,S=Math.exp(-P*P/2);p.push(S),A===0?v+=S:A<m&&(v+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/v;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:b}=this;u.dTheta.value=g,u.mipInt.value=b-n;let y=this._sizeLods[s],I=3*y*(s>b-or?s-b+or:0),T=4*(this._cubeSize-y);po(e,I,T,3*y,2*y),c.setRenderTarget(e),c.render(f,ol)}};function Q1(i){let t=[],e=[],n=[],s=i,r=i-or+1+Df.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-or?c=Df[a-i+or-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),b=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let T=0;T<d;T++){let A=T%3*2/3-1,P=T>2?0:-1,S=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];v.set(S,x*g*T),b.set(u,m*g*T);let M=[T,T,T,T,T,T];y.set(M,p*g*T)}let I=new Pe;I.setAttribute("position",new Ye(v,x)),I.setAttribute("uv",new Ye(b,m)),I.setAttribute("faceIndex",new Ye(y,p)),t.push(I),s>or&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ff(i,t,e){let n=new Li(i,t,e);return n.texture.mapping=Zo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function po(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function tx(i,t,e){let n=new Float32Array(_s),s=new L(0,1,0);return new mi({name:"SphericalGaussianBlur",defines:{n:_s,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zh(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function kf(){return new mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zh(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Of(){return new mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Zh(){return`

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
	`}function ex(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Tl||c===Al,h=c===dr||c===pr;if(l||h){let f=t.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Fo(i)),f=l?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Fo(i)),f=l?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function nx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ta("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ix(i,t,e,n){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let x=u.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}u.removeEventListener("dispose",a),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let g in u)t.update(u[g],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],i.ARRAY_BUFFER)}}function l(f){let u=[],d=f.index,g=f.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let b=0,y=v.length;b<y;b+=3){let I=v[b+0],T=v[b+1],A=v[b+2];u.push(I,T,T,A,A,I)}}else if(g!==void 0){let v=g.array;x=g.version;for(let b=0,y=v.length/3-1;b<y;b+=3){let I=b+0,T=b+1,A=b+2;u.push(I,T,T,A,A,I)}}else return;let m=new(Sd(u)?Lo:Po)(u,1);m.version=x;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function sx(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function l(u,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,u*a,g),e.update(d,n,g))}function h(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function f(u,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/a,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*x[v];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function rx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ax(i,t,e){let n=new WeakMap,s=new De;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let S=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let y=o.attributes.position.count*b,I=1;y>t.maxTextureSize&&(I=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*I*4*f),A=new Co(T,y,I,f);A.type=pi,A.needsUpdate=!0;let P=b*4;for(let M=0;M<f;M++){let C=m[M],B=p[M],H=v[M],J=y*I*4*M;for(let it=0;it<C.count;it++){let Z=it*P;d===!0&&(s.fromBufferAttribute(C,it),T[J+Z+0]=s.x,T[J+Z+1]=s.y,T[J+Z+2]=s.z,T[J+Z+3]=0),g===!0&&(s.fromBufferAttribute(B,it),T[J+Z+4]=s.x,T[J+Z+5]=s.y,T[J+Z+6]=s.z,T[J+Z+7]=0),x===!0&&(s.fromBufferAttribute(H,it),T[J+Z+8]=s.x,T[J+Z+9]=s.y,T[J+Z+10]=s.z,T[J+Z+11]=H.itemSize===4?s.w:1)}}u={count:f,texture:A,size:new Et(y,I)},n.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function ox(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var ko=class extends vn{constructor(t,e,n,s,r,a,o,c,l,h=lr){if(h!==lr&&h!==gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===lr&&(n=bs),n===void 0&&h===gr&&(n=mr),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:In,this.minFilter=c!==void 0?c:In,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ad=new vn,zf=new ko(1,1),Rd=new Co,Cd=new sh,Id=new Uo,Bf=[],Hf=[],Vf=new Float32Array(16),Gf=new Float32Array(9),Wf=new Float32Array(4);function br(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Bf[s];if(r===void 0&&(r=new Float32Array(s),Bf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ko(i,t){let e=Hf[t];e===void 0&&(e=new Int32Array(t),Hf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function cx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function fx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;Wf.set(n),i.uniformMatrix2fv(this.addr,!1,Wf),ze(e,n)}}function dx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;Gf.set(n),i.uniformMatrix3fv(this.addr,!1,Gf),ze(e,n)}}function px(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;Vf.set(n),i.uniformMatrix4fv(this.addr,!1,Vf),ze(e,n)}}function mx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function _x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function yx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function Mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function Sx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(zf.compareFunction=bd,r=zf):r=Ad,e.setTexture2D(t||r,s)}function wx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Cd,s)}function Ex(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Id,s)}function Tx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Rd,s)}function Ax(i){switch(i){case 5126:return cx;case 35664:return lx;case 35665:return hx;case 35666:return ux;case 35674:return fx;case 35675:return dx;case 35676:return px;case 5124:case 35670:return mx;case 35667:case 35671:return gx;case 35668:case 35672:return xx;case 35669:case 35673:return _x;case 5125:return yx;case 36294:return vx;case 36295:return Mx;case 36296:return bx;case 35678:case 36198:case 36298:case 36306:case 35682:return Sx;case 35679:case 36299:case 36307:return wx;case 35680:case 36300:case 36308:case 36293:return Ex;case 36289:case 36303:case 36311:case 36292:return Tx}}function Rx(i,t){i.uniform1fv(this.addr,t)}function Cx(i,t){let e=br(t,this.size,2);i.uniform2fv(this.addr,e)}function Ix(i,t){let e=br(t,this.size,3);i.uniform3fv(this.addr,e)}function Px(i,t){let e=br(t,this.size,4);i.uniform4fv(this.addr,e)}function Lx(i,t){let e=br(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Dx(i,t){let e=br(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ux(i,t){let e=br(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Nx(i,t){i.uniform1iv(this.addr,t)}function Fx(i,t){i.uniform2iv(this.addr,t)}function kx(i,t){i.uniform3iv(this.addr,t)}function Ox(i,t){i.uniform4iv(this.addr,t)}function zx(i,t){i.uniform1uiv(this.addr,t)}function Bx(i,t){i.uniform2uiv(this.addr,t)}function Hx(i,t){i.uniform3uiv(this.addr,t)}function Vx(i,t){i.uniform4uiv(this.addr,t)}function Gx(i,t,e){let n=this.cache,s=t.length,r=Ko(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Ad,r[a])}function Wx(i,t,e){let n=this.cache,s=t.length,r=Ko(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Cd,r[a])}function Xx(i,t,e){let n=this.cache,s=t.length,r=Ko(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Id,r[a])}function qx(i,t,e){let n=this.cache,s=t.length,r=Ko(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Rd,r[a])}function Yx(i){switch(i){case 5126:return Rx;case 35664:return Cx;case 35665:return Ix;case 35666:return Px;case 35674:return Lx;case 35675:return Dx;case 35676:return Ux;case 5124:case 35670:return Nx;case 35667:case 35671:return Fx;case 35668:case 35672:return kx;case 35669:case 35673:return Ox;case 5125:return zx;case 36294:return Bx;case 36295:return Hx;case 36296:return Vx;case 35678:case 36198:case 36298:case 36306:case 35682:return Gx;case 35679:case 36299:case 36307:return Wx;case 35680:case 36300:case 36308:case 36293:return Xx;case 36289:case 36303:case 36311:case 36292:return qx}}var ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ax(e.type)}},lh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Yx(e.type)}},hh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},fl=/(\w+)(\])?(\[|\.)?/g;function Xf(i,t){i.seq.push(t),i.map[t.id]=t}function $x(i,t,e){let n=i.name,s=n.length;for(fl.lastIndex=0;;){let r=fl.exec(n),a=fl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Xf(e,l===void 0?new ch(o,i,t):new lh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new hh(o),Xf(e,f)),e=f}}}var ur=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);$x(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function qf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Zx=37297,Jx=0;function Kx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Yf=new Xt;function jx(i){ie._getMatrix(Yf,ie.workingColorSpace,i);let t=`mat3( ${Yf.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case Jo:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $f(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Kx(i.getShaderSource(t),a)}else return s}function Qx(i,t){let e=jx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function t_(i,t){let e;switch(t){case Tp:e="Linear";break;case Ap:e="Reinhard";break;case Rp:e="Cineon";break;case Cp:e="ACESFilmic";break;case Pp:e="AgX";break;case Hh:e="Neutral";break;case Ip:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var mo=new L;function e_(){ie.getLuminanceCoefficients(mo);let i=mo.x.toFixed(4),t=mo.y.toFixed(4),e=mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)}function i_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function s_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ea(i){return i!==""}function Zf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Jf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var r_=/^[ \t]*#include +<([\w\d./]+)>/gm;function uh(i){return i.replace(r_,o_)}var a_=new Map;function o_(i,t){let e=Yt[t];if(e===void 0){let n=a_.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return uh(e)}var c_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kf(i){return i.replace(c_,l_)}function l_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function h_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ld?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Bh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ai&&(t="SHADOWMAP_TYPE_VSM"),t}function u_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case dr:case pr:t="ENVMAP_TYPE_CUBE";break;case Zo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function f_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===pr&&(t="ENVMAP_MODE_REFRACTION"),t}function d_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case hd:t="ENVMAP_BLENDING_MULTIPLY";break;case wp:t="ENVMAP_BLENDING_MIX";break;case Ep:t="ENVMAP_BLENDING_ADD";break}return t}function p_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function m_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=h_(e),l=u_(e),h=f_(e),f=d_(e),u=p_(e),d=n_(e),g=i_(r),x=s.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ea).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ea).join(`
`),p.length>0&&(p+=`
`)):(m=[jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),p=[jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ji?"#define TONE_MAPPING":"",e.toneMapping!==Ji?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Ji?t_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Qx("linearToOutputTexel",e.outputColorSpace),e_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ea).join(`
`)),a=uh(a),a=Zf(a,e),a=Jf(a,e),o=uh(o),o=Zf(o,e),o=Jf(o,e),a=Kf(a),o=Kf(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===ff?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ff?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=v+m+a,y=v+p+o,I=qf(s,s.VERTEX_SHADER,b),T=qf(s,s.FRAGMENT_SHADER,y);s.attachShader(x,I),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(C){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(x).trim(),H=s.getShaderInfoLog(I).trim(),J=s.getShaderInfoLog(T).trim(),it=!0,Z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(it=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,I,T);else{let at=$f(s,I,"vertex"),j=$f(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+at+`
`+j)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(H===""||J==="")&&(Z=!1);Z&&(C.diagnostics={runnable:it,programLog:B,vertexShader:{log:H,prefix:m},fragmentShader:{log:J,prefix:p}})}s.deleteShader(I),s.deleteShader(T),P=new ur(s,x),S=s_(s,x)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Zx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=T,this}var g_=0,fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new dh(t),e.set(t,n)),n}},dh=class{constructor(t){this.id=g_++,this.code=t,this.usedTimes=0}};function x_(i,t,e,n,s,r,a){let o=new Io,c=new fh,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,M,C,B,H){let J=B.fog,it=H.geometry,Z=S.isMeshStandardMaterial?B.environment:null,at=(S.isMeshStandardMaterial?e:t).get(S.envMap||Z),j=at&&at.mapping===Zo?at.image.height:null,ft=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let dt=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,z=dt!==void 0?dt.length:0,ht=0;it.morphAttributes.position!==void 0&&(ht=1),it.morphAttributes.normal!==void 0&&(ht=2),it.morphAttributes.color!==void 0&&(ht=3);let Rt,K,D,rt;if(ft){let ue=fi[ft];Rt=ue.vertexShader,K=ue.fragmentShader}else Rt=S.vertexShader,K=S.fragmentShader,c.update(S),D=c.getVertexShaderID(S),rt=c.getFragmentShaderID(S);let ct=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Ot=H.isInstancedMesh===!0,Zt=H.isBatchedMesh===!0,Me=!!S.map,Kt=!!S.matcap,Ae=!!at,k=!!S.aoMap,R=!!S.lightMap,V=!!S.bumpMap,G=!!S.normalMap,W=!!S.displacementMap,Y=!!S.emissiveMap,Q=!!S.metalnessMap,w=!!S.roughnessMap,_=S.anisotropy>0,N=S.clearcoat>0,$=S.dispersion>0,et=S.iridescence>0,nt=S.sheen>0,bt=S.transmission>0,pt=_&&!!S.anisotropyMap,St=N&&!!S.clearcoatMap,Ft=N&&!!S.clearcoatNormalMap,ot=N&&!!S.clearcoatRoughnessMap,gt=et&&!!S.iridescenceMap,zt=et&&!!S.iridescenceThicknessMap,Bt=nt&&!!S.sheenColorMap,At=nt&&!!S.sheenRoughnessMap,ne=!!S.specularMap,qt=!!S.specularColorMap,ge=!!S.specularIntensityMap,U=bt&&!!S.transmissionMap,xt=bt&&!!S.thicknessMap,tt=!!S.gradientMap,st=!!S.alphaMap,vt=S.alphaTest>0,_t=!!S.alphaHash,Vt=!!S.extensions,Le=Ji;S.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Le=i.toneMapping);let Je={shaderID:ft,shaderType:S.type,shaderName:S.name,vertexShader:Rt,fragmentShader:K,defines:S.defines,customVertexShaderID:D,customFragmentShaderID:rt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Zt,batchingColor:Zt&&H._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&H.instanceColor!==null,instancingMorph:Ot&&H.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Mr,alphaToCoverage:!!S.alphaToCoverage,map:Me,matcap:Kt,envMap:Ae,envMapMode:Ae&&at.mapping,envMapCubeUVHeight:j,aoMap:k,lightMap:R,bumpMap:V,normalMap:G,displacementMap:u&&W,emissiveMap:Y,normalMapObjectSpace:G&&S.normalMapType===Np,normalMapTangentSpace:G&&S.normalMapType===Md,metalnessMap:Q,roughnessMap:w,anisotropy:_,anisotropyMap:pt,clearcoat:N,clearcoatMap:St,clearcoatNormalMap:Ft,clearcoatRoughnessMap:ot,dispersion:$,iridescence:et,iridescenceMap:gt,iridescenceThicknessMap:zt,sheen:nt,sheenColorMap:Bt,sheenRoughnessMap:At,specularMap:ne,specularColorMap:qt,specularIntensityMap:ge,transmission:bt,transmissionMap:U,thicknessMap:xt,gradientMap:tt,opaque:S.transparent===!1&&S.blending===cr&&S.alphaToCoverage===!1,alphaMap:st,alphaTest:vt,alphaHash:_t,combine:S.combine,mapUv:Me&&x(S.map.channel),aoMapUv:k&&x(S.aoMap.channel),lightMapUv:R&&x(S.lightMap.channel),bumpMapUv:V&&x(S.bumpMap.channel),normalMapUv:G&&x(S.normalMap.channel),displacementMapUv:W&&x(S.displacementMap.channel),emissiveMapUv:Y&&x(S.emissiveMap.channel),metalnessMapUv:Q&&x(S.metalnessMap.channel),roughnessMapUv:w&&x(S.roughnessMap.channel),anisotropyMapUv:pt&&x(S.anisotropyMap.channel),clearcoatMapUv:St&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Ft&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:At&&x(S.sheenRoughnessMap.channel),specularMapUv:ne&&x(S.specularMap.channel),specularColorMapUv:qt&&x(S.specularColorMap.channel),specularIntensityMapUv:ge&&x(S.specularIntensityMap.channel),transmissionMapUv:U&&x(S.transmissionMap.channel),thicknessMapUv:xt&&x(S.thicknessMap.channel),alphaMapUv:st&&x(S.alphaMap.channel),vertexTangents:!!it.attributes.tangent&&(G||_),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!it.attributes.uv&&(Me||st),fog:!!J,useFog:S.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:wt,skinning:H.isSkinnedMesh===!0,morphTargets:it.morphAttributes.position!==void 0,morphNormals:it.morphAttributes.normal!==void 0,morphColors:it.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:ht,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:Me&&S.map.isVideoTexture===!0&&ie.getTransfer(S.map.colorSpace)===de,decodeVideoTextureEmissive:Y&&S.emissiveMap.isVideoTexture===!0&&ie.getTransfer(S.emissiveMap.colorSpace)===de,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===On,flipSided:S.side===yn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Vt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&S.extensions.multiDraw===!0||Zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Je.vertexUv1s=l.has(1),Je.vertexUv2s=l.has(2),Je.vertexUv3s=l.has(3),l.clear(),Je}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)M.push(C),M.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(v(M,S),b(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function v(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function b(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){let M=g[S.type],C;if(M){let B=fi[M];C=om.clone(B.uniforms)}else C=S.uniforms;return C}function I(S,M){let C;for(let B=0,H=h.length;B<H;B++){let J=h[B];if(J.cacheKey===M){C=J,++C.usedTimes;break}}return C===void 0&&(C=new m_(i,M,S,r),h.push(C)),C}function T(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function A(S){c.remove(S)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:I,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:P}}function __(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function y_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Qf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function td(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,u,d,g,x,m){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},i[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),t++,p}function o(f,u,d,g,x,m){let p=a(f,u,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(f,u,d,g,x,m){let p=a(f,u,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(f,u){e.length>1&&e.sort(f||y_),n.length>1&&n.sort(u||Qf),s.length>1&&s.sort(u||Qf)}function h(){for(let f=t,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function v_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new td,i.set(n,[a])):s>=r.length?(a=new td,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function M_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Dt};break;case"SpotLight":e={position:new L,direction:new L,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function b_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var S_=0;function w_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function E_(i){let t=new M_,e=b_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let s=new L,r=new oe,a=new oe;function o(l){let h=0,f=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,b=0,y=0,I=0,T=0,A=0;l.sort(w_);for(let S=0,M=l.length;S<M;S++){let C=l[S],B=C.color,H=C.intensity,J=C.distance,it=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=B.r*H,f+=B.g*H,u+=B.b*H;else if(C.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(C.sh.coefficients[Z],H);A++}else if(C.isDirectionalLight){let Z=t.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let at=C.shadow,j=e.get(C);j.shadowIntensity=at.intensity,j.shadowBias=at.bias,j.shadowNormalBias=at.normalBias,j.shadowRadius=at.radius,j.shadowMapSize=at.mapSize,n.directionalShadow[d]=j,n.directionalShadowMap[d]=it,n.directionalShadowMatrix[d]=C.shadow.matrix,v++}n.directional[d]=Z,d++}else if(C.isSpotLight){let Z=t.get(C);Z.position.setFromMatrixPosition(C.matrixWorld),Z.color.copy(B).multiplyScalar(H),Z.distance=J,Z.coneCos=Math.cos(C.angle),Z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Z.decay=C.decay,n.spot[x]=Z;let at=C.shadow;if(C.map&&(n.spotLightMap[I]=C.map,I++,at.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[x]=at.matrix,C.castShadow){let j=e.get(C);j.shadowIntensity=at.intensity,j.shadowBias=at.bias,j.shadowNormalBias=at.normalBias,j.shadowRadius=at.radius,j.shadowMapSize=at.mapSize,n.spotShadow[x]=j,n.spotShadowMap[x]=it,y++}x++}else if(C.isRectAreaLight){let Z=t.get(C);Z.color.copy(B).multiplyScalar(H),Z.halfWidth.set(C.width*.5,0,0),Z.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=Z,m++}else if(C.isPointLight){let Z=t.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),Z.distance=C.distance,Z.decay=C.decay,C.castShadow){let at=C.shadow,j=e.get(C);j.shadowIntensity=at.intensity,j.shadowBias=at.bias,j.shadowNormalBias=at.normalBias,j.shadowRadius=at.radius,j.shadowMapSize=at.mapSize,j.shadowCameraNear=at.camera.near,j.shadowCameraFar=at.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=it,n.pointShadowMatrix[g]=C.shadow.matrix,b++}n.point[g]=Z,g++}else if(C.isHemisphereLight){let Z=t.get(C);Z.skyColor.copy(C.color).multiplyScalar(H),Z.groundColor.copy(C.groundColor).multiplyScalar(H),n.hemi[p]=Z,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let P=n.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==v||P.numPointShadows!==b||P.numSpotShadows!==y||P.numSpotMaps!==I||P.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+I-T,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,P.directionalLength=d,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=v,P.numPointShadows=b,P.numSpotShadows=y,P.numSpotMaps=I,P.numLightProbes=A,n.version=S_++)}function c(l,h){let f=0,u=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let b=l[p];if(b.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(b.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function ed(i){let t=new E_(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function T_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ed(i),t.set(s,[o])):r>=a.length?(o=new ed(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var ph=class extends ws{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},mh=class extends ws{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},A_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R_=`uniform sampler2D shadow_pass;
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
}`;function C_(i,t,e){let n=new aa,s=new Et,r=new Et,a=new De,o=new ph({depthPacking:Up}),c=new mh,l={},h=e.maxTextureSize,f={[Ki]:yn,[yn]:Ki,[On]:On},u=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:A_,fragmentShader:R_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new Pe;g.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new se(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ld;let p=this.type;this.render=function(T,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Zi),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let H=p!==Ai&&this.type===Ai,J=p===Ai&&this.type!==Ai;for(let it=0,Z=T.length;it<Z;it++){let at=T[it],j=at.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let ft=j.getFrameExtents();if(s.multiply(ft),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ft.x),s.x=r.x*ft.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ft.y),s.y=r.y*ft.y,j.mapSize.y=r.y)),j.map===null||H===!0||J===!0){let z=this.type!==Ai?{minFilter:In,magFilter:In}:{};j.map!==null&&j.map.dispose(),j.map=new Li(s.x,s.y,z),j.map.texture.name=at.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();let dt=j.getViewportCount();for(let z=0;z<dt;z++){let ht=j.getViewport(z);a.set(r.x*ht.x,r.y*ht.y,r.x*ht.z,r.y*ht.w),B.viewport(a),j.updateMatrices(at,z),n=j.getFrustum(),y(A,P,j.camera,at,this.type)}j.isPointLightShadow!==!0&&this.type===Ai&&v(j,P),j.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,C)};function v(T,A){let P=t.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Li(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,P,u,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,P,d,x,null)}function b(T,A,P,S){let M=null,C=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)M=C;else if(M=P.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let B=M.uuid,H=A.uuid,J=l[B];J===void 0&&(J={},l[B]=J);let it=J[H];it===void 0&&(it=M.clone(),J[H]=it,A.addEventListener("dispose",I)),M=it}if(M.visible=A.visible,M.wireframe=A.wireframe,S===Ai?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:f[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let B=i.properties.get(M);B.light=P}return M}function y(T,A,P,S,M){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Ai)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let H=t.update(T),J=T.material;if(Array.isArray(J)){let it=H.groups;for(let Z=0,at=it.length;Z<at;Z++){let j=it[Z],ft=J[j.materialIndex];if(ft&&ft.visible){let dt=b(T,ft,S,M);T.onBeforeShadow(i,T,A,P,H,dt,j),i.renderBufferDirect(P,null,H,dt,T,j),T.onAfterShadow(i,T,A,P,H,dt,j)}}}else if(J.visible){let it=b(T,J,S,M);T.onBeforeShadow(i,T,A,P,H,it,null),i.renderBufferDirect(P,null,H,it,T,null),T.onAfterShadow(i,T,A,P,H,it,null)}}let B=T.children;for(let H=0,J=B.length;H<J;H++)y(B[H],A,P,S,M)}function I(T){T.target.removeEventListener("dispose",I);for(let P in l){let S=l[P],M=T.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var I_={[yl]:vl,[Ml]:wl,[bl]:El,[fr]:Sl,[vl]:yl,[wl]:Ml,[El]:bl,[Sl]:fr};function P_(i,t){function e(){let U=!1,xt=new De,tt=null,st=new De(0,0,0,0);return{setMask:function(vt){tt!==vt&&!U&&(i.colorMask(vt,vt,vt,vt),tt=vt)},setLocked:function(vt){U=vt},setClear:function(vt,_t,Vt,Le,Je){Je===!0&&(vt*=Le,_t*=Le,Vt*=Le),xt.set(vt,_t,Vt,Le),st.equals(xt)===!1&&(i.clearColor(vt,_t,Vt,Le),st.copy(xt))},reset:function(){U=!1,tt=null,st.set(-1,0,0,0)}}}function n(){let U=!1,xt=!1,tt=null,st=null,vt=null;return{setReversed:function(_t){if(xt!==_t){let Vt=t.get("EXT_clip_control");xt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);let Le=vt;vt=null,this.setClear(Le)}xt=_t},getReversed:function(){return xt},setTest:function(_t){_t?ct(i.DEPTH_TEST):wt(i.DEPTH_TEST)},setMask:function(_t){tt!==_t&&!U&&(i.depthMask(_t),tt=_t)},setFunc:function(_t){if(xt&&(_t=I_[_t]),st!==_t){switch(_t){case yl:i.depthFunc(i.NEVER);break;case vl:i.depthFunc(i.ALWAYS);break;case Ml:i.depthFunc(i.LESS);break;case fr:i.depthFunc(i.LEQUAL);break;case bl:i.depthFunc(i.EQUAL);break;case Sl:i.depthFunc(i.GEQUAL);break;case wl:i.depthFunc(i.GREATER);break;case El:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=_t}},setLocked:function(_t){U=_t},setClear:function(_t){vt!==_t&&(xt&&(_t=1-_t),i.clearDepth(_t),vt=_t)},reset:function(){U=!1,tt=null,st=null,vt=null,xt=!1}}}function s(){let U=!1,xt=null,tt=null,st=null,vt=null,_t=null,Vt=null,Le=null,Je=null;return{setTest:function(ue){U||(ue?ct(i.STENCIL_TEST):wt(i.STENCIL_TEST))},setMask:function(ue){xt!==ue&&!U&&(i.stencilMask(ue),xt=ue)},setFunc:function(ue,Zn,yi){(tt!==ue||st!==Zn||vt!==yi)&&(i.stencilFunc(ue,Zn,yi),tt=ue,st=Zn,vt=yi)},setOp:function(ue,Zn,yi){(_t!==ue||Vt!==Zn||Le!==yi)&&(i.stencilOp(ue,Zn,yi),_t=ue,Vt=Zn,Le=yi)},setLocked:function(ue){U=ue},setClear:function(ue){Je!==ue&&(i.clearStencil(ue),Je=ue)},reset:function(){U=!1,xt=null,tt=null,st=null,vt=null,_t=null,Vt=null,Le=null,Je=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,b=null,y=null,I=null,T=null,A=new Dt(0,0,0),P=0,S=!1,M=null,C=null,B=null,H=null,J=null,it=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,at=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(j)[1]),Z=at>=1):j.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Z=at>=2);let ft=null,dt={},z=i.getParameter(i.SCISSOR_BOX),ht=i.getParameter(i.VIEWPORT),Rt=new De().fromArray(z),K=new De().fromArray(ht);function D(U,xt,tt,st){let vt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(U,_t),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<tt;Vt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(xt,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(xt+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return _t}let rt={};rt[i.TEXTURE_2D]=D(i.TEXTURE_2D,i.TEXTURE_2D,1),rt[i.TEXTURE_CUBE_MAP]=D(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[i.TEXTURE_2D_ARRAY]=D(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),rt[i.TEXTURE_3D]=D(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(i.DEPTH_TEST),a.setFunc(fr),V(!1),G(nf),ct(i.CULL_FACE),k(Zi);function ct(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function wt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ot(U,xt){return f[U]!==xt?(i.bindFramebuffer(U,xt),f[U]=xt,U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=xt),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=xt),!0):!1}function Zt(U,xt){let tt=d,st=!1;if(U){tt=u.get(xt),tt===void 0&&(tt=[],u.set(xt,tt));let vt=U.textures;if(tt.length!==vt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Vt=vt.length;_t<Vt;_t++)tt[_t]=i.COLOR_ATTACHMENT0+_t;tt.length=vt.length,st=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,st=!0);st&&i.drawBuffers(tt)}function Me(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let Kt={[gs]:i.FUNC_ADD,[op]:i.FUNC_SUBTRACT,[cp]:i.FUNC_REVERSE_SUBTRACT};Kt[lp]=i.MIN,Kt[hp]=i.MAX;let Ae={[up]:i.ZERO,[fp]:i.ONE,[dp]:i.SRC_COLOR,[xl]:i.SRC_ALPHA,[yp]:i.SRC_ALPHA_SATURATE,[xp]:i.DST_COLOR,[mp]:i.DST_ALPHA,[pp]:i.ONE_MINUS_SRC_COLOR,[_l]:i.ONE_MINUS_SRC_ALPHA,[_p]:i.ONE_MINUS_DST_COLOR,[gp]:i.ONE_MINUS_DST_ALPHA,[vp]:i.CONSTANT_COLOR,[Mp]:i.ONE_MINUS_CONSTANT_COLOR,[bp]:i.CONSTANT_ALPHA,[Sp]:i.ONE_MINUS_CONSTANT_ALPHA};function k(U,xt,tt,st,vt,_t,Vt,Le,Je,ue){if(U===Zi){x===!0&&(wt(i.BLEND),x=!1);return}if(x===!1&&(ct(i.BLEND),x=!0),U!==ap){if(U!==m||ue!==S){if((p!==gs||y!==gs)&&(i.blendEquation(i.FUNC_ADD),p=gs,y=gs),ue)switch(U){case cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sf:i.blendFunc(i.ONE,i.ONE);break;case rf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case af:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sf:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case rf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case af:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,b=null,I=null,T=null,A.set(0,0,0),P=0,m=U,S=ue}return}vt=vt||xt,_t=_t||tt,Vt=Vt||st,(xt!==p||vt!==y)&&(i.blendEquationSeparate(Kt[xt],Kt[vt]),p=xt,y=vt),(tt!==v||st!==b||_t!==I||Vt!==T)&&(i.blendFuncSeparate(Ae[tt],Ae[st],Ae[_t],Ae[Vt]),v=tt,b=st,I=_t,T=Vt),(Le.equals(A)===!1||Je!==P)&&(i.blendColor(Le.r,Le.g,Le.b,Je),A.copy(Le),P=Je),m=U,S=!1}function R(U,xt){U.side===On?wt(i.CULL_FACE):ct(i.CULL_FACE);let tt=U.side===yn;xt&&(tt=!tt),V(tt),U.blending===cr&&U.transparent===!1?k(Zi):k(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let st=U.stencilWrite;o.setTest(st),st&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Y(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function V(U){M!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),M=U)}function G(U){U!==sp?(ct(i.CULL_FACE),U!==C&&(U===nf?i.cullFace(i.BACK):U===rp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):wt(i.CULL_FACE),C=U}function W(U){U!==B&&(Z&&i.lineWidth(U),B=U)}function Y(U,xt,tt){U?(ct(i.POLYGON_OFFSET_FILL),(H!==xt||J!==tt)&&(i.polygonOffset(xt,tt),H=xt,J=tt)):wt(i.POLYGON_OFFSET_FILL)}function Q(U){U?ct(i.SCISSOR_TEST):wt(i.SCISSOR_TEST)}function w(U){U===void 0&&(U=i.TEXTURE0+it-1),ft!==U&&(i.activeTexture(U),ft=U)}function _(U,xt,tt){tt===void 0&&(ft===null?tt=i.TEXTURE0+it-1:tt=ft);let st=dt[tt];st===void 0&&(st={type:void 0,texture:void 0},dt[tt]=st),(st.type!==U||st.texture!==xt)&&(ft!==tt&&(i.activeTexture(tt),ft=tt),i.bindTexture(U,xt||rt[U]),st.type=U,st.texture=xt)}function N(){let U=dt[ft];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function $(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ft(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function gt(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function zt(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Bt(U){Rt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Rt.copy(U))}function At(U){K.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),K.copy(U))}function ne(U,xt){let tt=l.get(xt);tt===void 0&&(tt=new WeakMap,l.set(xt,tt));let st=tt.get(U);st===void 0&&(st=i.getUniformBlockIndex(xt,U.name),tt.set(U,st))}function qt(U,xt){let st=l.get(xt).get(U);c.get(xt)!==st&&(i.uniformBlockBinding(xt,st,U.__bindingPointIndex),c.set(xt,st))}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ft=null,dt={},f={},u=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,b=null,y=null,I=null,T=null,A=new Dt(0,0,0),P=0,S=!1,M=null,C=null,B=null,H=null,J=null,Rt.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:wt,bindFramebuffer:Ot,drawBuffers:Zt,useProgram:Me,setBlending:k,setMaterial:R,setFlipSided:V,setCullFace:G,setLineWidth:W,setPolygonOffset:Y,setScissorTest:Q,activeTexture:w,bindTexture:_,unbindTexture:N,compressedTexImage2D:$,compressedTexImage3D:et,texImage2D:gt,texImage3D:zt,updateUBOMapping:ne,uniformBlockBinding:qt,texStorage2D:Ft,texStorage3D:ot,texSubImage2D:nt,texSubImage3D:bt,compressedTexSubImage2D:pt,compressedTexSubImage3D:St,scissor:Bt,viewport:At,reset:ge}}function nd(i,t,e,n){let s=L_(n);switch(e){case md:return i*t;case xd:return i*t;case _d:return i*t*2;case Xh:return i*t/s.components*s.byteLength;case qh:return i*t/s.components*s.byteLength;case yd:return i*t*2/s.components*s.byteLength;case Yh:return i*t*2/s.components*s.byteLength;case gd:return i*t*3/s.components*s.byteLength;case ni:return i*t*4/s.components*s.byteLength;case $h:return i*t*4/s.components*s.byteLength;case yo:case vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mo:case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Il:case Ll:return Math.max(i,16)*Math.max(t,8)/4;case Cl:case Pl:return Math.max(i,8)*Math.max(t,8)/2;case Dl:case Ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case So:case Jl:case Kl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case vd:case jl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ql:case th:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function L_(i){switch(i){case Pi:case fd:return{byteLength:1,components:1};case ra:case dd:case pa:return{byteLength:2,components:1};case Gh:case Wh:return{byteLength:2,components:4};case bs:case Vh:case pi:return{byteLength:4,components:1};case pd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function D_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Et,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,_){return d?new OffscreenCanvas(w,_):Ao("canvas")}function x(w,_,N){let $=1,et=Q(w);if((et.width>N||et.height>N)&&($=N/Math.max(et.width,et.height)),$<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let nt=Math.floor($*et.width),bt=Math.floor($*et.height);f===void 0&&(f=g(nt,bt));let pt=_?g(nt,bt):f;return pt.width=nt,pt.height=bt,pt.getContext("2d").drawImage(w,0,0,nt,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+nt+"x"+bt+")."),pt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){i.generateMipmap(w)}function v(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(w,_,N,$,et=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let nt=_;if(_===i.RED&&(N===i.FLOAT&&(nt=i.R32F),N===i.HALF_FLOAT&&(nt=i.R16F),N===i.UNSIGNED_BYTE&&(nt=i.R8)),_===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(nt=i.R8UI),N===i.UNSIGNED_SHORT&&(nt=i.R16UI),N===i.UNSIGNED_INT&&(nt=i.R32UI),N===i.BYTE&&(nt=i.R8I),N===i.SHORT&&(nt=i.R16I),N===i.INT&&(nt=i.R32I)),_===i.RG&&(N===i.FLOAT&&(nt=i.RG32F),N===i.HALF_FLOAT&&(nt=i.RG16F),N===i.UNSIGNED_BYTE&&(nt=i.RG8)),_===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(nt=i.RG8UI),N===i.UNSIGNED_SHORT&&(nt=i.RG16UI),N===i.UNSIGNED_INT&&(nt=i.RG32UI),N===i.BYTE&&(nt=i.RG8I),N===i.SHORT&&(nt=i.RG16I),N===i.INT&&(nt=i.RG32I)),_===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),N===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),N===i.UNSIGNED_INT&&(nt=i.RGB32UI),N===i.BYTE&&(nt=i.RGB8I),N===i.SHORT&&(nt=i.RGB16I),N===i.INT&&(nt=i.RGB32I)),_===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),N===i.UNSIGNED_INT&&(nt=i.RGBA32UI),N===i.BYTE&&(nt=i.RGBA8I),N===i.SHORT&&(nt=i.RGBA16I),N===i.INT&&(nt=i.RGBA32I)),_===i.RGB&&N===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),_===i.RGBA){let bt=et?Jo:ie.getTransfer($);N===i.FLOAT&&(nt=i.RGBA32F),N===i.HALF_FLOAT&&(nt=i.RGBA16F),N===i.UNSIGNED_BYTE&&(nt=bt===de?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function y(w,_){let N;return w?_===null||_===bs||_===mr?N=i.DEPTH24_STENCIL8:_===pi?N=i.DEPTH32F_STENCIL8:_===ra&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===bs||_===mr?N=i.DEPTH_COMPONENT24:_===pi?N=i.DEPTH_COMPONENT32F:_===ra&&(N=i.DEPTH_COMPONENT16),N}function I(w,_){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==In&&w.minFilter!==di?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function T(w){let _=w.target;_.removeEventListener("dispose",T),P(_),_.isVideoTexture&&h.delete(_)}function A(w){let _=w.target;_.removeEventListener("dispose",A),M(_)}function P(w){let _=n.get(w);if(_.__webglInit===void 0)return;let N=w.source,$=u.get(N);if($){let et=$[_.__cacheKey];et.usedTimes--,et.usedTimes===0&&S(w),Object.keys($).length===0&&u.delete(N)}n.remove(w)}function S(w){let _=n.get(w);i.deleteTexture(_.__webglTexture);let N=w.source,$=u.get(N);delete $[_.__cacheKey],a.memory.textures--}function M(w){let _=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(_.__webglFramebuffer[$]))for(let et=0;et<_.__webglFramebuffer[$].length;et++)i.deleteFramebuffer(_.__webglFramebuffer[$][et]);else i.deleteFramebuffer(_.__webglFramebuffer[$]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[$])}else{if(Array.isArray(_.__webglFramebuffer))for(let $=0;$<_.__webglFramebuffer.length;$++)i.deleteFramebuffer(_.__webglFramebuffer[$]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let $=0;$<_.__webglColorRenderbuffer.length;$++)_.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[$]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let N=w.textures;for(let $=0,et=N.length;$<et;$++){let nt=n.get(N[$]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),a.memory.textures--),n.remove(N[$])}n.remove(w)}let C=0;function B(){C=0}function H(){let w=C;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),C+=1,w}function J(w){let _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function it(w,_){let N=n.get(w);if(w.isVideoTexture&&W(w),w.isRenderTargetTexture===!1&&w.version>0&&N.__version!==w.version){let $=w.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(N,w,_);return}}e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+_)}function Z(w,_){let N=n.get(w);if(w.version>0&&N.__version!==w.version){K(N,w,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+_)}function at(w,_){let N=n.get(w);if(w.version>0&&N.__version!==w.version){K(N,w,_);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+_)}function j(w,_){let N=n.get(w);if(w.version>0&&N.__version!==w.version){D(N,w,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+_)}let ft={[Ms]:i.REPEAT,[ys]:i.CLAMP_TO_EDGE,[Rl]:i.MIRRORED_REPEAT},dt={[In]:i.NEAREST,[Lp]:i.NEAREST_MIPMAP_NEAREST,[$a]:i.NEAREST_MIPMAP_LINEAR,[di]:i.LINEAR,[kc]:i.LINEAR_MIPMAP_NEAREST,[vs]:i.LINEAR_MIPMAP_LINEAR},z={[Fp]:i.NEVER,[Vp]:i.ALWAYS,[kp]:i.LESS,[bd]:i.LEQUAL,[Op]:i.EQUAL,[Hp]:i.GEQUAL,[zp]:i.GREATER,[Bp]:i.NOTEQUAL};function ht(w,_){if(_.type===pi&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===di||_.magFilter===kc||_.magFilter===$a||_.magFilter===vs||_.minFilter===di||_.minFilter===kc||_.minFilter===$a||_.minFilter===vs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,ft[_.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,ft[_.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,ft[_.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,dt[_.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,dt[_.minFilter]),_.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,z[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===In||_.minFilter!==$a&&_.minFilter!==vs||_.type===pi&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Rt(w,_){let N=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",T));let $=_.source,et=u.get($);et===void 0&&(et={},u.set($,et));let nt=J(_);if(nt!==w.__cacheKey){et[nt]===void 0&&(et[nt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),et[nt].usedTimes++;let bt=et[w.__cacheKey];bt!==void 0&&(et[w.__cacheKey].usedTimes--,bt.usedTimes===0&&S(_)),w.__cacheKey=nt,w.__webglTexture=et[nt].texture}return N}function K(w,_,N){let $=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&($=i.TEXTURE_3D);let et=Rt(w,_),nt=_.source;e.bindTexture($,w.__webglTexture,i.TEXTURE0+N);let bt=n.get(nt);if(nt.version!==bt.__version||et===!0){e.activeTexture(i.TEXTURE0+N);let pt=ie.getPrimaries(ie.workingColorSpace),St=_.colorSpace===$i?null:ie.getPrimaries(_.colorSpace),Ft=_.colorSpace===$i||pt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let ot=x(_.image,!1,s.maxTextureSize);ot=Y(_,ot);let gt=r.convert(_.format,_.colorSpace),zt=r.convert(_.type),Bt=b(_.internalFormat,gt,zt,_.colorSpace,_.isVideoTexture);ht($,_);let At,ne=_.mipmaps,qt=_.isVideoTexture!==!0,ge=bt.__version===void 0||et===!0,U=nt.dataReady,xt=I(_,ot);if(_.isDepthTexture)Bt=y(_.format===gr,_.type),ge&&(qt?e.texStorage2D(i.TEXTURE_2D,1,Bt,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,Bt,ot.width,ot.height,0,gt,zt,null));else if(_.isDataTexture)if(ne.length>0){qt&&ge&&e.texStorage2D(i.TEXTURE_2D,xt,Bt,ne[0].width,ne[0].height);for(let tt=0,st=ne.length;tt<st;tt++)At=ne[tt],qt?U&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,At.width,At.height,gt,zt,At.data):e.texImage2D(i.TEXTURE_2D,tt,Bt,At.width,At.height,0,gt,zt,At.data);_.generateMipmaps=!1}else qt?(ge&&e.texStorage2D(i.TEXTURE_2D,xt,Bt,ot.width,ot.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot.width,ot.height,gt,zt,ot.data)):e.texImage2D(i.TEXTURE_2D,0,Bt,ot.width,ot.height,0,gt,zt,ot.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){qt&&ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,Bt,ne[0].width,ne[0].height,ot.depth);for(let tt=0,st=ne.length;tt<st;tt++)if(At=ne[tt],_.format!==ni)if(gt!==null)if(qt){if(U)if(_.layerUpdates.size>0){let vt=nd(At.width,At.height,_.format,_.type);for(let _t of _.layerUpdates){let Vt=At.data.subarray(_t*vt/At.data.BYTES_PER_ELEMENT,(_t+1)*vt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,_t,At.width,At.height,1,gt,Vt)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,At.width,At.height,ot.depth,gt,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,Bt,At.width,At.height,ot.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,At.width,At.height,ot.depth,gt,zt,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,Bt,At.width,At.height,ot.depth,0,gt,zt,At.data)}else{qt&&ge&&e.texStorage2D(i.TEXTURE_2D,xt,Bt,ne[0].width,ne[0].height);for(let tt=0,st=ne.length;tt<st;tt++)At=ne[tt],_.format!==ni?gt!==null?qt?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,At.width,At.height,gt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,Bt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?U&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,At.width,At.height,gt,zt,At.data):e.texImage2D(i.TEXTURE_2D,tt,Bt,At.width,At.height,0,gt,zt,At.data)}else if(_.isDataArrayTexture)if(qt){if(ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,Bt,ot.width,ot.height,ot.depth),U)if(_.layerUpdates.size>0){let tt=nd(ot.width,ot.height,_.format,_.type);for(let st of _.layerUpdates){let vt=ot.data.subarray(st*tt/ot.data.BYTES_PER_ELEMENT,(st+1)*tt/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,ot.width,ot.height,1,gt,zt,vt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,gt,zt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Bt,ot.width,ot.height,ot.depth,0,gt,zt,ot.data);else if(_.isData3DTexture)qt?(ge&&e.texStorage3D(i.TEXTURE_3D,xt,Bt,ot.width,ot.height,ot.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,gt,zt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,Bt,ot.width,ot.height,ot.depth,0,gt,zt,ot.data);else if(_.isFramebufferTexture){if(ge)if(qt)e.texStorage2D(i.TEXTURE_2D,xt,Bt,ot.width,ot.height);else{let tt=ot.width,st=ot.height;for(let vt=0;vt<xt;vt++)e.texImage2D(i.TEXTURE_2D,vt,Bt,tt,st,0,gt,zt,null),tt>>=1,st>>=1}}else if(ne.length>0){if(qt&&ge){let tt=Q(ne[0]);e.texStorage2D(i.TEXTURE_2D,xt,Bt,tt.width,tt.height)}for(let tt=0,st=ne.length;tt<st;tt++)At=ne[tt],qt?U&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,gt,zt,At):e.texImage2D(i.TEXTURE_2D,tt,Bt,gt,zt,At);_.generateMipmaps=!1}else if(qt){if(ge){let tt=Q(ot);e.texStorage2D(i.TEXTURE_2D,xt,Bt,tt.width,tt.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,zt,ot)}else e.texImage2D(i.TEXTURE_2D,0,Bt,gt,zt,ot);m(_)&&p($),bt.__version=nt.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function D(w,_,N){if(_.image.length!==6)return;let $=Rt(w,_),et=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+N);let nt=n.get(et);if(et.version!==nt.__version||$===!0){e.activeTexture(i.TEXTURE0+N);let bt=ie.getPrimaries(ie.workingColorSpace),pt=_.colorSpace===$i?null:ie.getPrimaries(_.colorSpace),St=_.colorSpace===$i||bt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Ft=_.isCompressedTexture||_.image[0].isCompressedTexture,ot=_.image[0]&&_.image[0].isDataTexture,gt=[];for(let st=0;st<6;st++)!Ft&&!ot?gt[st]=x(_.image[st],!0,s.maxCubemapSize):gt[st]=ot?_.image[st].image:_.image[st],gt[st]=Y(_,gt[st]);let zt=gt[0],Bt=r.convert(_.format,_.colorSpace),At=r.convert(_.type),ne=b(_.internalFormat,Bt,At,_.colorSpace),qt=_.isVideoTexture!==!0,ge=nt.__version===void 0||$===!0,U=et.dataReady,xt=I(_,zt);ht(i.TEXTURE_CUBE_MAP,_);let tt;if(Ft){qt&&ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,ne,zt.width,zt.height);for(let st=0;st<6;st++){tt=gt[st].mipmaps;for(let vt=0;vt<tt.length;vt++){let _t=tt[vt];_.format!==ni?Bt!==null?qt?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt,0,0,_t.width,_t.height,Bt,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt,ne,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt,0,0,_t.width,_t.height,Bt,At,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt,ne,_t.width,_t.height,0,Bt,At,_t.data)}}}else{if(tt=_.mipmaps,qt&&ge){tt.length>0&&xt++;let st=Q(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,ne,st.width,st.height)}for(let st=0;st<6;st++)if(ot){qt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,gt[st].width,gt[st].height,Bt,At,gt[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,ne,gt[st].width,gt[st].height,0,Bt,At,gt[st].data);for(let vt=0;vt<tt.length;vt++){let Vt=tt[vt].image[st].image;qt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt+1,0,0,Vt.width,Vt.height,Bt,At,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt+1,ne,Vt.width,Vt.height,0,Bt,At,Vt.data)}}else{qt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Bt,At,gt[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,ne,Bt,At,gt[st]);for(let vt=0;vt<tt.length;vt++){let _t=tt[vt];qt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt+1,0,0,Bt,At,_t.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt+1,ne,Bt,At,_t.image[st])}}}m(_)&&p(i.TEXTURE_CUBE_MAP),nt.__version=et.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function rt(w,_,N,$,et,nt){let bt=r.convert(N.format,N.colorSpace),pt=r.convert(N.type),St=b(N.internalFormat,bt,pt,N.colorSpace),Ft=n.get(_),ot=n.get(N);if(ot.__renderTarget=_,!Ft.__hasExternalTextures){let gt=Math.max(1,_.width>>nt),zt=Math.max(1,_.height>>nt);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,nt,St,gt,zt,_.depth,0,bt,pt,null):e.texImage2D(et,nt,St,gt,zt,0,bt,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),G(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,et,ot.__webglTexture,0,V(_)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,et,ot.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(w,_,N){if(i.bindRenderbuffer(i.RENDERBUFFER,w),_.depthBuffer){let $=_.depthTexture,et=$&&$.isDepthTexture?$.type:null,nt=y(_.stencilBuffer,et),bt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=V(_);G(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,nt,_.width,_.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,nt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,nt,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,w)}else{let $=_.textures;for(let et=0;et<$.length;et++){let nt=$[et],bt=r.convert(nt.format,nt.colorSpace),pt=r.convert(nt.type),St=b(nt.internalFormat,bt,pt,nt.colorSpace),Ft=V(_);N&&G(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,St,_.width,_.height):G(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft,St,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,St,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(w,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(_.depthTexture);$.__renderTarget=_,(!$.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),it(_.depthTexture,0);let et=$.__webglTexture,nt=V(_);if(_.depthTexture.format===lr)G(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(_.depthTexture.format===gr)G(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Ot(w){let _=n.get(w),N=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){let $=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),$){let et=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,$.removeEventListener("dispose",et)};$.addEventListener("dispose",et),_.__depthDisposeCallback=et}_.__boundDepthTexture=$}if(w.depthTexture&&!_.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");wt(_.__webglFramebuffer,w)}else if(N){_.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[$]),_.__webglDepthbuffer[$]===void 0)_.__webglDepthbuffer[$]=i.createRenderbuffer(),ct(_.__webglDepthbuffer[$],w,!1);else{let et=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=_.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ct(_.__webglDepthbuffer,w,!1);else{let $=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(w,_,N){let $=n.get(w);_!==void 0&&rt($.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Ot(w)}function Me(w){let _=w.texture,N=n.get(w),$=n.get(_);w.addEventListener("dispose",A);let et=w.textures,nt=w.isWebGLCubeRenderTarget===!0,bt=et.length>1;if(bt||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=_.version,a.memory.textures++),nt){N.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(_.mipmaps&&_.mipmaps.length>0){N.__webglFramebuffer[pt]=[];for(let St=0;St<_.mipmaps.length;St++)N.__webglFramebuffer[pt][St]=i.createFramebuffer()}else N.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){N.__webglFramebuffer=[];for(let pt=0;pt<_.mipmaps.length;pt++)N.__webglFramebuffer[pt]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(bt)for(let pt=0,St=et.length;pt<St;pt++){let Ft=n.get(et[pt]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&G(w)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let pt=0;pt<et.length;pt++){let St=et[pt];N.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[pt]);let Ft=r.convert(St.format,St.colorSpace),ot=r.convert(St.type),gt=b(St.internalFormat,Ft,ot,St.colorSpace,w.isXRRenderTarget===!0),zt=V(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,gt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,N.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(N.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),ht(i.TEXTURE_CUBE_MAP,_);for(let pt=0;pt<6;pt++)if(_.mipmaps&&_.mipmaps.length>0)for(let St=0;St<_.mipmaps.length;St++)rt(N.__webglFramebuffer[pt][St],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,St);else rt(N.__webglFramebuffer[pt],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);m(_)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let pt=0,St=et.length;pt<St;pt++){let Ft=et[pt],ot=n.get(Ft);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture),ht(i.TEXTURE_2D,Ft),rt(N.__webglFramebuffer,w,Ft,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,0),m(Ft)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(pt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,$.__webglTexture),ht(pt,_),_.mipmaps&&_.mipmaps.length>0)for(let St=0;St<_.mipmaps.length;St++)rt(N.__webglFramebuffer[St],w,_,i.COLOR_ATTACHMENT0,pt,St);else rt(N.__webglFramebuffer,w,_,i.COLOR_ATTACHMENT0,pt,0);m(_)&&p(pt),e.unbindTexture()}w.depthBuffer&&Ot(w)}function Kt(w){let _=w.textures;for(let N=0,$=_.length;N<$;N++){let et=_[N];if(m(et)){let nt=v(w),bt=n.get(et).__webglTexture;e.bindTexture(nt,bt),p(nt),e.unbindTexture()}}}let Ae=[],k=[];function R(w){if(w.samples>0){if(G(w)===!1){let _=w.textures,N=w.width,$=w.height,et=i.COLOR_BUFFER_BIT,nt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(w),pt=_.length>1;if(pt)for(let St=0;St<_.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let St=0;St<_.length;St++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[St]);let Ft=n.get(_[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ft,0)}i.blitFramebuffer(0,0,N,$,0,0,N,$,et,i.NEAREST),c===!0&&(Ae.length=0,k.length=0,Ae.push(i.COLOR_ATTACHMENT0+St),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Ae.push(nt),k.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ae))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let St=0;St<_.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,bt.__webglColorRenderbuffer[St]);let Ft=n.get(_[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,Ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){let _=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function V(w){return Math.min(s.maxSamples,w.samples)}function G(w){let _=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function W(w){let _=a.render.frame;h.get(w)!==_&&(h.set(w,_),w.update())}function Y(w,_){let N=w.colorSpace,$=w.format,et=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||N!==Mr&&N!==$i&&(ie.getTransfer(N)===de?($!==ni||et!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),_}function Q(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=B,this.setTexture2D=it,this.setTexture2DArray=Z,this.setTexture3D=at,this.setTextureCube=j,this.rebindTextures=Zt,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=Kt,this.updateMultisampleRenderTarget=R,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=G}function U_(i,t){function e(n,s=$i){let r,a=ie.getTransfer(s);if(n===Pi)return i.UNSIGNED_BYTE;if(n===Gh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fd)return i.BYTE;if(n===dd)return i.SHORT;if(n===ra)return i.UNSIGNED_SHORT;if(n===Vh)return i.INT;if(n===bs)return i.UNSIGNED_INT;if(n===pi)return i.FLOAT;if(n===pa)return i.HALF_FLOAT;if(n===md)return i.ALPHA;if(n===gd)return i.RGB;if(n===ni)return i.RGBA;if(n===xd)return i.LUMINANCE;if(n===_d)return i.LUMINANCE_ALPHA;if(n===lr)return i.DEPTH_COMPONENT;if(n===gr)return i.DEPTH_STENCIL;if(n===Xh)return i.RED;if(n===qh)return i.RED_INTEGER;if(n===yd)return i.RG;if(n===Yh)return i.RG_INTEGER;if(n===$h)return i.RGBA_INTEGER;if(n===yo||n===vo||n===Mo||n===bo)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cl||n===Il||n===Pl||n===Ll)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dl||n===Ul||n===Nl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dl||n===Ul)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Nl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fl||n===kl||n===Ol||n===zl||n===Bl||n===Hl||n===Vl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===$l||n===Zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ol)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ql)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$l)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===So||n===Jl||n===Kl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===So)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vd||n===jl||n===Ql||n===th)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===So)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ql)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===th)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var gh=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},tn=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},N_={type:"move"},na=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&u>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(N_)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},F_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k_=`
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

}`,xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new vn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new mi({vertexShader:F_,fragmentShader:k_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new Pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_h=class extends ji{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,g=null,x=new xh,m=e.getContextAttributes(),p=null,v=null,b=[],y=[],I=new Et,T=null,A=new Ve;A.viewport=new De;let P=new Ve;P.viewport=new De;let S=[A,P],M=new gh,C=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let D=b[K];return D===void 0&&(D=new na,b[K]=D),D.getTargetRaySpace()},this.getControllerGrip=function(K){let D=b[K];return D===void 0&&(D=new na,b[K]=D),D.getGripSpace()},this.getHand=function(K){let D=b[K];return D===void 0&&(D=new na,b[K]=D),D.getHandSpace()};function H(K){let D=y.indexOf(K.inputSource);if(D===-1)return;let rt=b[D];rt!==void 0&&(rt.update(K.inputSource,K.frame,l||a),rt.dispatchEvent({type:K.type,data:K.inputSource}))}function J(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",it);for(let K=0;K<b.length;K++){let D=y[K];D!==null&&(y[K]=null,b[K].disconnect(D))}C=null,B=null,x.reset(),t.setRenderTarget(p),d=null,u=null,f=null,s=null,v=null,Rt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",J),s.addEventListener("inputsourceschange",it),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let D={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,D),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Li(d.framebufferWidth,d.framebufferHeight,{format:ni,type:Pi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let D=null,rt=null,ct=null;m.depth&&(ct=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,D=m.stencil?gr:lr,rt=m.stencil?mr:bs);let wt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(wt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Li(u.textureWidth,u.textureHeight,{format:ni,type:Pi,depthTexture:new ko(u.textureWidth,u.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,D),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Rt.setContext(s),Rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function it(K){for(let D=0;D<K.removed.length;D++){let rt=K.removed[D],ct=y.indexOf(rt);ct>=0&&(y[ct]=null,b[ct].disconnect(rt))}for(let D=0;D<K.added.length;D++){let rt=K.added[D],ct=y.indexOf(rt);if(ct===-1){for(let Ot=0;Ot<b.length;Ot++)if(Ot>=y.length){y.push(rt),ct=Ot;break}else if(y[Ot]===null){y[Ot]=rt,ct=Ot;break}if(ct===-1)break}let wt=b[ct];wt&&wt.connect(rt)}}let Z=new L,at=new L;function j(K,D,rt){Z.setFromMatrixPosition(D.matrixWorld),at.setFromMatrixPosition(rt.matrixWorld);let ct=Z.distanceTo(at),wt=D.projectionMatrix.elements,Ot=rt.projectionMatrix.elements,Zt=wt[14]/(wt[10]-1),Me=wt[14]/(wt[10]+1),Kt=(wt[9]+1)/wt[5],Ae=(wt[9]-1)/wt[5],k=(wt[8]-1)/wt[0],R=(Ot[8]+1)/Ot[0],V=Zt*k,G=Zt*R,W=ct/(-k+R),Y=W*-k;if(D.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Y),K.translateZ(W),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),wt[10]===-1)K.projectionMatrix.copy(D.projectionMatrix),K.projectionMatrixInverse.copy(D.projectionMatrixInverse);else{let Q=Zt+W,w=Me+W,_=V-Y,N=G+(ct-Y),$=Kt*Me/w*Q,et=Ae*Me/w*Q;K.projectionMatrix.makePerspective(_,N,$,et,Q,w),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ft(K,D){D===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(D.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let D=K.near,rt=K.far;x.texture!==null&&(x.depthNear>0&&(D=x.depthNear),x.depthFar>0&&(rt=x.depthFar)),M.near=P.near=A.near=D,M.far=P.far=A.far=rt,(C!==M.near||B!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,B=M.far),A.layers.mask=K.layers.mask|2,P.layers.mask=K.layers.mask|4,M.layers.mask=A.layers.mask|P.layers.mask;let ct=K.parent,wt=M.cameras;ft(M,ct);for(let Ot=0;Ot<wt.length;Ot++)ft(wt[Ot],ct);wt.length===2?j(M,A,P):M.projectionMatrix.copy(A.projectionMatrix),dt(K,M,ct)};function dt(K,D,rt){rt===null?K.matrix.copy(D.matrixWorld):(K.matrix.copy(rt.matrixWorld),K.matrix.invert(),K.matrix.multiply(D.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(D.projectionMatrix),K.projectionMatrixInverse.copy(D.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=To*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(K){c=K,u!==null&&(u.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let z=null;function ht(K,D){if(h=D.getViewerPose(l||a),g=D,h!==null){let rt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let ct=!1;rt.length!==M.cameras.length&&(M.cameras.length=0,ct=!0);for(let Ot=0;Ot<rt.length;Ot++){let Zt=rt[Ot],Me=null;if(d!==null)Me=d.getViewport(Zt);else{let Ae=f.getViewSubImage(u,Zt);Me=Ae.viewport,Ot===0&&(t.setRenderTargetTextures(v,Ae.colorTexture,u.ignoreDepthValues?void 0:Ae.depthStencilTexture),t.setRenderTarget(v))}let Kt=S[Ot];Kt===void 0&&(Kt=new Ve,Kt.layers.enable(Ot),Kt.viewport=new De,S[Ot]=Kt),Kt.matrix.fromArray(Zt.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(Zt.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(Me.x,Me.y,Me.width,Me.height),Ot===0&&(M.matrix.copy(Kt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ct===!0&&M.cameras.push(Kt)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")){let Ot=f.getDepthInformation(rt[0]);Ot&&Ot.isValid&&Ot.texture&&x.init(t,Ot,s.renderState)}}for(let rt=0;rt<b.length;rt++){let ct=y[rt],wt=b[rt];ct!==null&&wt!==void 0&&wt.update(ct,D,l||a)}z&&z(K,D),D.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:D}),g=null}let Rt=new Td;Rt.setAnimationLoop(ht),this.setAnimationLoop=function(K){z=K},this.dispose=function(){}}},ps=new Bn,O_=new oe;function z_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ed(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,v,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===yn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===yn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),b=v.envMap,y=v.envMapRotation;b&&(m.envMap.value=b,ps.copy(y),ps.x*=-1,ps.y*=-1,ps.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),m.envMapRotation.value.setFromMatrix4(O_.makeRotationFromEuler(ps)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function B_(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,b){let y=b.program;n.uniformBlockBinding(v,y)}function l(v,b){let y=s[v.id];y===void 0&&(g(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",m));let I=b.program;n.updateUBOMapping(v,I);let T=t.render.frame;r[v.id]!==T&&(u(v),r[v.id]=T)}function h(v){let b=f();v.__bindingPointIndex=b;let y=i.createBuffer(),I=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,I,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function f(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let b=s[v.id],y=v.uniforms,I=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,A=y.length;T<A;T++){let P=Array.isArray(y[T])?y[T]:[y[T]];for(let S=0,M=P.length;S<M;S++){let C=P[S];if(d(C,T,S,I)===!0){let B=C.__offset,H=Array.isArray(C.value)?C.value:[C.value],J=0;for(let it=0;it<H.length;it++){let Z=H[it],at=x(Z);typeof Z=="number"||typeof Z=="boolean"?(C.__data[0]=Z,i.bufferSubData(i.UNIFORM_BUFFER,B+J,C.__data)):Z.isMatrix3?(C.__data[0]=Z.elements[0],C.__data[1]=Z.elements[1],C.__data[2]=Z.elements[2],C.__data[3]=0,C.__data[4]=Z.elements[3],C.__data[5]=Z.elements[4],C.__data[6]=Z.elements[5],C.__data[7]=0,C.__data[8]=Z.elements[6],C.__data[9]=Z.elements[7],C.__data[10]=Z.elements[8],C.__data[11]=0):(Z.toArray(C.__data,J),J+=at.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,b,y,I){let T=v.value,A=b+"_"+y;if(I[A]===void 0)return typeof T=="number"||typeof T=="boolean"?I[A]=T:I[A]=T.clone(),!0;{let P=I[A];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return I[A]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(v){let b=v.uniforms,y=0,I=16;for(let A=0,P=b.length;A<P;A++){let S=Array.isArray(b[A])?b[A]:[b[A]];for(let M=0,C=S.length;M<C;M++){let B=S[M],H=Array.isArray(B.value)?B.value:[B.value];for(let J=0,it=H.length;J<it;J++){let Z=H[J],at=x(Z),j=y%I,ft=j%at.boundary,dt=j+ft;y+=ft,dt!==0&&I-dt<at.storage&&(y+=I-dt),B.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=at.storage}}}let T=y%I;return T>0&&(y+=I-T),v.__size=y,v.__cache={},this}function x(v){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),b}function m(v){let b=v.target;b.removeEventListener("dispose",m);let y=a.indexOf(b.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Oo=class{constructor(t={}){let{canvas:e=Wp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_n,this.toneMapping=Ji,this.toneMappingExposure=1;let y=this,I=!1,T=0,A=0,P=null,S=-1,M=null,C=new De,B=new De,H=null,J=new Dt(0),it=0,Z=e.width,at=e.height,j=1,ft=null,dt=null,z=new De(0,0,Z,at),ht=new De(0,0,Z,at),Rt=!1,K=new aa,D=!1,rt=!1,ct=new oe,wt=new oe,Ot=new L,Zt=new De,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Kt=!1;function Ae(){return P===null?j:1}let k=n;function R(E,F){return e.getContext(E,F)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),k===null){let F="webgl2";if(k=R(F,E),k===null)throw R(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let V,G,W,Y,Q,w,_,N,$,et,nt,bt,pt,St,Ft,ot,gt,zt,Bt,At,ne,qt,ge,U;function xt(){V=new nx(k),V.init(),qt=new U_(k,V),G=new J1(k,V,t,qt),W=new P_(k,V),G.reverseDepthBuffer&&u&&W.buffers.depth.setReversed(!0),Y=new rx(k),Q=new __,w=new D_(k,V,W,Q,G,qt,Y),_=new j1(y),N=new ex(y),$=new fm(k),ge=new $1(k,$),et=new ix(k,$,Y,ge),nt=new ox(k,et,$,Y),Bt=new ax(k,G,w),ot=new K1(Q),bt=new x_(y,_,N,V,G,ge,ot),pt=new z_(y,Q),St=new v_,Ft=new T_(V),zt=new Y1(y,_,N,W,nt,d,c),gt=new C_(y,nt,G),U=new B_(k,Y,G,W),At=new Z1(k,V,Y),ne=new sx(k,V,Y),Y.programs=bt.programs,y.capabilities=G,y.extensions=V,y.properties=Q,y.renderLists=St,y.shadowMap=gt,y.state=W,y.info=Y}xt();let tt=new _h(y,k);this.xr=tt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let E=V.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=V.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(E){E!==void 0&&(j=E,this.setSize(Z,at,!1))},this.getSize=function(E){return E.set(Z,at)},this.setSize=function(E,F,X=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=E,at=F,e.width=Math.floor(E*j),e.height=Math.floor(F*j),X===!0&&(e.style.width=E+"px",e.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(Z*j,at*j).floor()},this.setDrawingBufferSize=function(E,F,X){Z=E,at=F,j=X,e.width=Math.floor(E*X),e.height=Math.floor(F*X),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(z)},this.setViewport=function(E,F,X,q){E.isVector4?z.set(E.x,E.y,E.z,E.w):z.set(E,F,X,q),W.viewport(C.copy(z).multiplyScalar(j).round())},this.getScissor=function(E){return E.copy(ht)},this.setScissor=function(E,F,X,q){E.isVector4?ht.set(E.x,E.y,E.z,E.w):ht.set(E,F,X,q),W.scissor(B.copy(ht).multiplyScalar(j).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(E){W.setScissorTest(Rt=E)},this.setOpaqueSort=function(E){ft=E},this.setTransparentSort=function(E){dt=E},this.getClearColor=function(E){return E.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(E=!0,F=!0,X=!0){let q=0;if(E){let O=!1;if(P!==null){let ut=P.texture.format;O=ut===$h||ut===Yh||ut===qh}if(O){let ut=P.texture.type,yt=ut===Pi||ut===bs||ut===ra||ut===mr||ut===Gh||ut===Wh,It=zt.getClearColor(),Pt=zt.getClearAlpha(),Ht=It.r,Gt=It.g,Lt=It.b;yt?(g[0]=Ht,g[1]=Gt,g[2]=Lt,g[3]=Pt,k.clearBufferuiv(k.COLOR,0,g)):(x[0]=Ht,x[1]=Gt,x[2]=Lt,x[3]=Pt,k.clearBufferiv(k.COLOR,0,x))}else q|=k.COLOR_BUFFER_BIT}F&&(q|=k.DEPTH_BUFFER_BIT),X&&(q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),St.dispose(),Ft.dispose(),Q.dispose(),_.dispose(),N.dispose(),nt.dispose(),ge.dispose(),U.dispose(),bt.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",Du),tt.removeEventListener("sessionend",Uu),rs.stop()};function st(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let E=Y.autoReset,F=gt.enabled,X=gt.autoUpdate,q=gt.needsUpdate,O=gt.type;xt(),Y.autoReset=E,gt.enabled=F,gt.autoUpdate=X,gt.needsUpdate=q,gt.type=O}function _t(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Vt(E){let F=E.target;F.removeEventListener("dispose",Vt),Le(F)}function Le(E){Je(E),Q.remove(E)}function Je(E){let F=Q.get(E).programs;F!==void 0&&(F.forEach(function(X){bt.releaseProgram(X)}),E.isShaderMaterial&&bt.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,X,q,O,ut){F===null&&(F=Me);let yt=O.isMesh&&O.matrixWorld.determinant()<0,It=j0(E,F,X,q,O);W.setMaterial(q,yt);let Pt=X.index,Ht=1;if(q.wireframe===!0){if(Pt=et.getWireframeAttribute(X),Pt===void 0)return;Ht=2}let Gt=X.drawRange,Lt=X.attributes.position,re=Gt.start*Ht,xe=(Gt.start+Gt.count)*Ht;ut!==null&&(re=Math.max(re,ut.start*Ht),xe=Math.min(xe,(ut.start+ut.count)*Ht)),Pt!==null?(re=Math.max(re,0),xe=Math.min(xe,Pt.count)):Lt!=null&&(re=Math.max(re,0),xe=Math.min(xe,Lt.count));let be=xe-re;if(be<0||be===1/0)return;ge.setup(O,q,It,X,Pt);let dn,le=At;if(Pt!==null&&(dn=$.get(Pt),le=ne,le.setIndex(dn)),O.isMesh)q.wireframe===!0?(W.setLineWidth(q.wireframeLinewidth*Ae()),le.setMode(k.LINES)):le.setMode(k.TRIANGLES);else if(O.isLine){let Nt=q.linewidth;Nt===void 0&&(Nt=1),W.setLineWidth(Nt*Ae()),O.isLineSegments?le.setMode(k.LINES):O.isLineLoop?le.setMode(k.LINE_LOOP):le.setMode(k.LINE_STRIP)}else O.isPoints?le.setMode(k.POINTS):O.isSprite&&le.setMode(k.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)le.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(V.get("WEBGL_multi_draw"))le.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Nt=O._multiDrawStarts,vi=O._multiDrawCounts,he=O._multiDrawCount,Jn=Pt?$.get(Pt).bytesPerElement:1,ks=Q.get(q).currentProgram.getUniforms();for(let wn=0;wn<he;wn++)ks.setValue(k,"_gl_DrawID",wn),le.render(Nt[wn]/Jn,vi[wn])}else if(O.isInstancedMesh)le.renderInstances(re,be,O.count);else if(X.isInstancedBufferGeometry){let Nt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,vi=Math.min(X.instanceCount,Nt);le.renderInstances(re,be,vi)}else le.render(re,be)};function ue(E,F,X){E.transparent===!0&&E.side===On&&E.forceSinglePass===!1?(E.side=yn,E.needsUpdate=!0,Ua(E,F,X),E.side=Ki,E.needsUpdate=!0,Ua(E,F,X),E.side=On):Ua(E,F,X)}this.compile=function(E,F,X=null){X===null&&(X=E),p=Ft.get(X),p.init(F),b.push(p),X.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),E!==X&&E.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let q=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ut=O.material;if(ut)if(Array.isArray(ut))for(let yt=0;yt<ut.length;yt++){let It=ut[yt];ue(It,X,O),q.add(It)}else ue(ut,X,O),q.add(ut)}),b.pop(),p=null,q},this.compileAsync=function(E,F,X=null){let q=this.compile(E,F,X);return new Promise(O=>{function ut(){if(q.forEach(function(yt){Q.get(yt).currentProgram.isReady()&&q.delete(yt)}),q.size===0){O(E);return}setTimeout(ut,10)}V.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Zn=null;function yi(E){Zn&&Zn(E)}function Du(){rs.stop()}function Uu(){rs.start()}let rs=new Td;rs.setAnimationLoop(yi),typeof self<"u"&&rs.setContext(self),this.setAnimationLoop=function(E){Zn=E,tt.setAnimationLoop(E),E===null?rs.stop():rs.start()},tt.addEventListener("sessionstart",Du),tt.addEventListener("sessionend",Uu),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(F),F=tt.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,F,P),p=Ft.get(E,b.length),p.init(F),b.push(p),wt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),K.setFromProjectionMatrix(wt),rt=this.localClippingEnabled,D=ot.init(this.clippingPlanes,rt),m=St.get(E,v.length),m.init(),v.push(m),tt.enabled===!0&&tt.isPresenting===!0){let ut=y.xr.getDepthSensingMesh();ut!==null&&Rc(ut,F,-1/0,y.sortObjects)}Rc(E,F,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ft,dt),Kt=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,Kt&&zt.addToRenderList(m,E),this.info.render.frame++,D===!0&&ot.beginShadows();let X=p.state.shadowsArray;gt.render(X,E,F),D===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){let ut=F.cameras;if(O.length>0)for(let yt=0,It=ut.length;yt<It;yt++){let Pt=ut[yt];Fu(q,O,E,Pt)}Kt&&zt.render(E);for(let yt=0,It=ut.length;yt<It;yt++){let Pt=ut[yt];Nu(m,E,Pt,Pt.viewport)}}else O.length>0&&Fu(q,O,E,F),Kt&&zt.render(E),Nu(m,E,F);P!==null&&(w.updateMultisampleRenderTarget(P),w.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(y,E,F),ge.resetDefaultState(),S=-1,M=null,b.pop(),b.length>0?(p=b[b.length-1],D===!0&&ot.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Rc(E,F,X,q){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||K.intersectsSprite(E)){q&&Zt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(wt);let yt=nt.update(E),It=E.material;It.visible&&m.push(E,yt,It,X,Zt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||K.intersectsObject(E))){let yt=nt.update(E),It=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Zt.copy(E.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Zt.copy(yt.boundingSphere.center)),Zt.applyMatrix4(E.matrixWorld).applyMatrix4(wt)),Array.isArray(It)){let Pt=yt.groups;for(let Ht=0,Gt=Pt.length;Ht<Gt;Ht++){let Lt=Pt[Ht],re=It[Lt.materialIndex];re&&re.visible&&m.push(E,yt,re,X,Zt.z,Lt)}}else It.visible&&m.push(E,yt,It,X,Zt.z,null)}}let ut=E.children;for(let yt=0,It=ut.length;yt<It;yt++)Rc(ut[yt],F,X,q)}function Nu(E,F,X,q){let O=E.opaque,ut=E.transmissive,yt=E.transparent;p.setupLightsView(X),D===!0&&ot.setGlobalState(y.clippingPlanes,X),q&&W.viewport(C.copy(q)),O.length>0&&Da(O,F,X),ut.length>0&&Da(ut,F,X),yt.length>0&&Da(yt,F,X),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function Fu(E,F,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new Li(1,1,{generateMipmaps:!0,type:V.has("EXT_color_buffer_half_float")||V.has("EXT_color_buffer_float")?pa:Pi,minFilter:vs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let ut=p.state.transmissionRenderTarget[q.id],yt=q.viewport||C;ut.setSize(yt.z,yt.w);let It=y.getRenderTarget();y.setRenderTarget(ut),y.getClearColor(J),it=y.getClearAlpha(),it<1&&y.setClearColor(16777215,.5),y.clear(),Kt&&zt.render(X);let Pt=y.toneMapping;y.toneMapping=Ji;let Ht=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),D===!0&&ot.setGlobalState(y.clippingPlanes,q),Da(E,X,q),w.updateMultisampleRenderTarget(ut),w.updateRenderTargetMipmap(ut),V.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Lt=0,re=F.length;Lt<re;Lt++){let xe=F[Lt],be=xe.object,dn=xe.geometry,le=xe.material,Nt=xe.group;if(le.side===On&&be.layers.test(q.layers)){let vi=le.side;le.side=yn,le.needsUpdate=!0,ku(be,X,q,dn,le,Nt),le.side=vi,le.needsUpdate=!0,Gt=!0}}Gt===!0&&(w.updateMultisampleRenderTarget(ut),w.updateRenderTargetMipmap(ut))}y.setRenderTarget(It),y.setClearColor(J,it),Ht!==void 0&&(q.viewport=Ht),y.toneMapping=Pt}function Da(E,F,X){let q=F.isScene===!0?F.overrideMaterial:null;for(let O=0,ut=E.length;O<ut;O++){let yt=E[O],It=yt.object,Pt=yt.geometry,Ht=q===null?yt.material:q,Gt=yt.group;It.layers.test(X.layers)&&ku(It,F,X,Pt,Ht,Gt)}}function ku(E,F,X,q,O,ut){E.onBeforeRender(y,F,X,q,O,ut),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(y,F,X,q,E,ut),O.transparent===!0&&O.side===On&&O.forceSinglePass===!1?(O.side=yn,O.needsUpdate=!0,y.renderBufferDirect(X,F,q,O,E,ut),O.side=Ki,O.needsUpdate=!0,y.renderBufferDirect(X,F,q,O,E,ut),O.side=On):y.renderBufferDirect(X,F,q,O,E,ut),E.onAfterRender(y,F,X,q,O,ut)}function Ua(E,F,X){F.isScene!==!0&&(F=Me);let q=Q.get(E),O=p.state.lights,ut=p.state.shadowsArray,yt=O.state.version,It=bt.getParameters(E,O.state,ut,F,X),Pt=bt.getProgramCacheKey(It),Ht=q.programs;q.environment=E.isMeshStandardMaterial?F.environment:null,q.fog=F.fog,q.envMap=(E.isMeshStandardMaterial?N:_).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Ht===void 0&&(E.addEventListener("dispose",Vt),Ht=new Map,q.programs=Ht);let Gt=Ht.get(Pt);if(Gt!==void 0){if(q.currentProgram===Gt&&q.lightsStateVersion===yt)return zu(E,It),Gt}else It.uniforms=bt.getUniforms(E),E.onBeforeCompile(It,y),Gt=bt.acquireProgram(It,Pt),Ht.set(Pt,Gt),q.uniforms=It.uniforms;let Lt=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Lt.clippingPlanes=ot.uniform),zu(E,It),q.needsLights=tp(E),q.lightsStateVersion=yt,q.needsLights&&(Lt.ambientLightColor.value=O.state.ambient,Lt.lightProbe.value=O.state.probe,Lt.directionalLights.value=O.state.directional,Lt.directionalLightShadows.value=O.state.directionalShadow,Lt.spotLights.value=O.state.spot,Lt.spotLightShadows.value=O.state.spotShadow,Lt.rectAreaLights.value=O.state.rectArea,Lt.ltc_1.value=O.state.rectAreaLTC1,Lt.ltc_2.value=O.state.rectAreaLTC2,Lt.pointLights.value=O.state.point,Lt.pointLightShadows.value=O.state.pointShadow,Lt.hemisphereLights.value=O.state.hemi,Lt.directionalShadowMap.value=O.state.directionalShadowMap,Lt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Lt.spotShadowMap.value=O.state.spotShadowMap,Lt.spotLightMatrix.value=O.state.spotLightMatrix,Lt.spotLightMap.value=O.state.spotLightMap,Lt.pointShadowMap.value=O.state.pointShadowMap,Lt.pointShadowMatrix.value=O.state.pointShadowMatrix),q.currentProgram=Gt,q.uniformsList=null,Gt}function Ou(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=ur.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function zu(E,F){let X=Q.get(E);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function j0(E,F,X,q,O){F.isScene!==!0&&(F=Me),w.resetTextureUnits();let ut=F.fog,yt=q.isMeshStandardMaterial?F.environment:null,It=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Mr,Pt=(q.isMeshStandardMaterial?N:_).get(q.envMap||yt),Ht=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Gt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Lt=!!X.morphAttributes.position,re=!!X.morphAttributes.normal,xe=!!X.morphAttributes.color,be=Ji;q.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(be=y.toneMapping);let dn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,le=dn!==void 0?dn.length:0,Nt=Q.get(q),vi=p.state.lights;if(D===!0&&(rt===!0||E!==M)){let Nn=E===M&&q.id===S;ot.setState(q,E,Nn)}let he=!1;q.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==vi.state.version||Nt.outputColorSpace!==It||O.isBatchedMesh&&Nt.batching===!1||!O.isBatchedMesh&&Nt.batching===!0||O.isBatchedMesh&&Nt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Nt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Nt.instancing===!1||!O.isInstancedMesh&&Nt.instancing===!0||O.isSkinnedMesh&&Nt.skinning===!1||!O.isSkinnedMesh&&Nt.skinning===!0||O.isInstancedMesh&&Nt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Nt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Nt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Nt.instancingMorph===!1&&O.morphTexture!==null||Nt.envMap!==Pt||q.fog===!0&&Nt.fog!==ut||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==ot.numPlanes||Nt.numIntersection!==ot.numIntersection)||Nt.vertexAlphas!==Ht||Nt.vertexTangents!==Gt||Nt.morphTargets!==Lt||Nt.morphNormals!==re||Nt.morphColors!==xe||Nt.toneMapping!==be||Nt.morphTargetsCount!==le)&&(he=!0):(he=!0,Nt.__version=q.version);let Jn=Nt.currentProgram;he===!0&&(Jn=Ua(q,F,O));let ks=!1,wn=!1,kr=!1,Se=Jn.getUniforms(),ai=Nt.uniforms;if(W.useProgram(Jn.program)&&(ks=!0,wn=!0,kr=!0),q.id!==S&&(S=q.id,wn=!0),ks||M!==E){W.buffers.depth.getReversed()?(ct.copy(E.projectionMatrix),qp(ct),Yp(ct),Se.setValue(k,"projectionMatrix",ct)):Se.setValue(k,"projectionMatrix",E.projectionMatrix),Se.setValue(k,"viewMatrix",E.matrixWorldInverse);let ki=Se.map.cameraPosition;ki!==void 0&&ki.setValue(k,Ot.setFromMatrixPosition(E.matrixWorld)),G.logarithmicDepthBuffer&&Se.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Se.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,wn=!0,kr=!0)}if(O.isSkinnedMesh){Se.setOptional(k,O,"bindMatrix"),Se.setOptional(k,O,"bindMatrixInverse");let Nn=O.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),Se.setValue(k,"boneTexture",Nn.boneTexture,w))}O.isBatchedMesh&&(Se.setOptional(k,O,"batchingTexture"),Se.setValue(k,"batchingTexture",O._matricesTexture,w),Se.setOptional(k,O,"batchingIdTexture"),Se.setValue(k,"batchingIdTexture",O._indirectTexture,w),Se.setOptional(k,O,"batchingColorTexture"),O._colorsTexture!==null&&Se.setValue(k,"batchingColorTexture",O._colorsTexture,w));let Or=X.morphAttributes;if((Or.position!==void 0||Or.normal!==void 0||Or.color!==void 0)&&Bt.update(O,X,Jn),(wn||Nt.receiveShadow!==O.receiveShadow)&&(Nt.receiveShadow=O.receiveShadow,Se.setValue(k,"receiveShadow",O.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(ai.envMap.value=Pt,ai.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&F.environment!==null&&(ai.envMapIntensity.value=F.environmentIntensity),wn&&(Se.setValue(k,"toneMappingExposure",y.toneMappingExposure),Nt.needsLights&&Q0(ai,kr),ut&&q.fog===!0&&pt.refreshFogUniforms(ai,ut),pt.refreshMaterialUniforms(ai,q,j,at,p.state.transmissionRenderTarget[E.id]),ur.upload(k,Ou(Nt),ai,w)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ur.upload(k,Ou(Nt),ai,w),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Se.setValue(k,"center",O.center),Se.setValue(k,"modelViewMatrix",O.modelViewMatrix),Se.setValue(k,"normalMatrix",O.normalMatrix),Se.setValue(k,"modelMatrix",O.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Nn=q.uniformsGroups;for(let ki=0,Oi=Nn.length;ki<Oi;ki++){let Bu=Nn[ki];U.update(Bu,Jn),U.bind(Bu,Jn)}}return Jn}function Q0(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function tp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,F,X){Q.get(E.texture).__webglTexture=F,Q.get(E.depthTexture).__webglTexture=X;let q=Q.get(E);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||V.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,F){let X=Q.get(E);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,X=0){P=E,T=F,A=X;let q=!0,O=null,ut=!1,yt=!1;if(E){let Pt=Q.get(E);if(Pt.__useDefaultFramebuffer!==void 0)W.bindFramebuffer(k.FRAMEBUFFER,null),q=!1;else if(Pt.__webglFramebuffer===void 0)w.setupRenderTarget(E);else if(Pt.__hasExternalTextures)w.rebindTextures(E,Q.get(E.texture).__webglTexture,Q.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Lt=E.depthTexture;if(Pt.__boundDepthTexture!==Lt){if(Lt!==null&&Q.has(Lt)&&(E.width!==Lt.image.width||E.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(E)}}let Ht=E.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(yt=!0);let Gt=Q.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Gt[F])?O=Gt[F][X]:O=Gt[F],ut=!0):E.samples>0&&w.useMultisampledRTT(E)===!1?O=Q.get(E).__webglMultisampledFramebuffer:Array.isArray(Gt)?O=Gt[X]:O=Gt,C.copy(E.viewport),B.copy(E.scissor),H=E.scissorTest}else C.copy(z).multiplyScalar(j).floor(),B.copy(ht).multiplyScalar(j).floor(),H=Rt;if(W.bindFramebuffer(k.FRAMEBUFFER,O)&&q&&W.drawBuffers(E,O),W.viewport(C),W.scissor(B),W.setScissorTest(H),ut){let Pt=Q.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,Pt.__webglTexture,X)}else if(yt){let Pt=Q.get(E.texture),Ht=F||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Pt.__webglTexture,X||0,Ht)}S=-1},this.readRenderTargetPixels=function(E,F,X,q,O,ut,yt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Q.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&yt!==void 0&&(It=It[yt]),It){W.bindFramebuffer(k.FRAMEBUFFER,It);try{let Pt=E.texture,Ht=Pt.format,Gt=Pt.type;if(!G.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!G.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-q&&X>=0&&X<=E.height-O&&k.readPixels(F,X,q,O,qt.convert(Ht),qt.convert(Gt),ut)}finally{let Pt=P!==null?Q.get(P).__webglFramebuffer:null;W.bindFramebuffer(k.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(E,F,X,q,O,ut,yt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Q.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&yt!==void 0&&(It=It[yt]),It){let Pt=E.texture,Ht=Pt.format,Gt=Pt.type;if(!G.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!G.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=E.width-q&&X>=0&&X<=E.height-O){W.bindFramebuffer(k.FRAMEBUFFER,It);let Lt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Lt),k.bufferData(k.PIXEL_PACK_BUFFER,ut.byteLength,k.STREAM_READ),k.readPixels(F,X,q,O,qt.convert(Ht),qt.convert(Gt),0);let re=P!==null?Q.get(P).__webglFramebuffer:null;W.bindFramebuffer(k.FRAMEBUFFER,re);let xe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Xp(k,xe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Lt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ut),k.deleteBuffer(Lt),k.deleteSync(xe),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,F=null,X=0){E.isTexture!==!0&&(ta("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,E=arguments[1]);let q=Math.pow(2,-X),O=Math.floor(E.image.width*q),ut=Math.floor(E.image.height*q),yt=F!==null?F.x:0,It=F!==null?F.y:0;w.setTexture2D(E,0),k.copyTexSubImage2D(k.TEXTURE_2D,X,0,0,yt,It,O,ut),W.unbindTexture()},this.copyTextureToTexture=function(E,F,X=null,q=null,O=0){E.isTexture!==!0&&(ta("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,E=arguments[1],F=arguments[2],O=arguments[3]||0,X=null);let ut,yt,It,Pt,Ht,Gt,Lt,re,xe,be=E.isCompressedTexture?E.mipmaps[O]:E.image;X!==null?(ut=X.max.x-X.min.x,yt=X.max.y-X.min.y,It=X.isBox3?X.max.z-X.min.z:1,Pt=X.min.x,Ht=X.min.y,Gt=X.isBox3?X.min.z:0):(ut=be.width,yt=be.height,It=be.depth||1,Pt=0,Ht=0,Gt=0),q!==null?(Lt=q.x,re=q.y,xe=q.z):(Lt=0,re=0,xe=0);let dn=qt.convert(F.format),le=qt.convert(F.type),Nt;F.isData3DTexture?(w.setTexture3D(F,0),Nt=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(w.setTexture2DArray(F,0),Nt=k.TEXTURE_2D_ARRAY):(w.setTexture2D(F,0),Nt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);let vi=k.getParameter(k.UNPACK_ROW_LENGTH),he=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Jn=k.getParameter(k.UNPACK_SKIP_PIXELS),ks=k.getParameter(k.UNPACK_SKIP_ROWS),wn=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,be.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,be.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Pt),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ht),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Gt);let kr=E.isDataArrayTexture||E.isData3DTexture,Se=F.isDataArrayTexture||F.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let ai=Q.get(E),Or=Q.get(F),Nn=Q.get(ai.__renderTarget),ki=Q.get(Or.__renderTarget);W.bindFramebuffer(k.READ_FRAMEBUFFER,Nn.__webglFramebuffer),W.bindFramebuffer(k.DRAW_FRAMEBUFFER,ki.__webglFramebuffer);for(let Oi=0;Oi<It;Oi++)kr&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Q.get(E).__webglTexture,O,Gt+Oi),E.isDepthTexture?(Se&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Q.get(F).__webglTexture,O,xe+Oi),k.blitFramebuffer(Pt,Ht,ut,yt,Lt,re,ut,yt,k.DEPTH_BUFFER_BIT,k.NEAREST)):Se?k.copyTexSubImage3D(Nt,O,Lt,re,xe+Oi,Pt,Ht,ut,yt):k.copyTexSubImage2D(Nt,O,Lt,re,xe+Oi,Pt,Ht,ut,yt);W.bindFramebuffer(k.READ_FRAMEBUFFER,null),W.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Se?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(Nt,O,Lt,re,xe,ut,yt,It,dn,le,be.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(Nt,O,Lt,re,xe,ut,yt,It,dn,be.data):k.texSubImage3D(Nt,O,Lt,re,xe,ut,yt,It,dn,le,be):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,O,Lt,re,ut,yt,dn,le,be.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,O,Lt,re,be.width,be.height,dn,be.data):k.texSubImage2D(k.TEXTURE_2D,O,Lt,re,ut,yt,dn,le,be);k.pixelStorei(k.UNPACK_ROW_LENGTH,vi),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,he),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Jn),k.pixelStorei(k.UNPACK_SKIP_ROWS,ks),k.pixelStorei(k.UNPACK_SKIP_IMAGES,wn),O===0&&F.generateMipmaps&&k.generateMipmap(Nt),W.unbindTexture()},this.copyTextureToTexture3D=function(E,F,X=null,q=null,O=0){return E.isTexture!==!0&&(ta("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,E=arguments[2],F=arguments[3],O=arguments[4]||0),ta('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,F,X,q,O)},this.initRenderTarget=function(E){Q.get(E).__webglFramebuffer===void 0&&w.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?w.setTextureCube(E,0):E.isData3DTexture?w.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?w.setTexture2DArray(E,0):w.setTexture2D(E,0),W.unbindTexture()},this.resetState=function(){T=0,A=0,P=null,W.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var oa=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var yh=class extends vn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=In,h=In,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ca=class extends Ye{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ar=new oe,id=new oe,go=[],sd=new Di,H_=new oe,jr=new se,Qr=new Ss,_r=class extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ca(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,H_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ar),sd.copy(t.boundingBox).applyMatrix4(ar),this.boundingBox.union(sd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ar),Qr.copy(t.boundingSphere).applyMatrix4(ar),this.boundingSphere.union(Qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(n),t.ray.intersectsSphere(Qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ar),id.multiplyMatrices(n,ar),jr.matrixWorld=id,jr.raycast(t,go);for(let a=0,o=go.length;a<o;a++){let c=go[a];c.instanceId=r,c.object=this,e.push(c)}go.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ca(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new yh(new Float32Array(s*this.count),s,this.count,Xh,pi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var zo=class extends vn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Et:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new L,s=[],r=[],a=[],o=new L,c=new oe;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(qe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(qe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},la=class extends Hn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Et){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},vh=class extends la{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Jh(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+f)+(c-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var xo=new L,dl=new Jh,pl=new Jh,ml=new Jh,ha=class extends Hn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(xo.subVectors(s[0],s[1]).add(s[0]),l=xo);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(xo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),dl.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,g,x,m),pl.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,g,x,m),ml.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(dl.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),pl.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),ml.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(dl.calc(c),pl.calc(c),ml.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function rd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function V_(i,t){let e=1-i;return e*e*t}function G_(i,t){return 2*(1-i)*i*t}function W_(i,t){return i*i*t}function ia(i,t,e,n){return V_(i,t)+G_(i,e)+W_(i,n)}function X_(i,t){let e=1-i;return e*e*e*t}function q_(i,t){let e=1-i;return 3*e*e*i*t}function Y_(i,t){return 3*(1-i)*i*i*t}function $_(i,t){return i*i*i*t}function sa(i,t,e,n,s){return X_(i,t)+q_(i,e)+Y_(i,n)+$_(i,s)}var Bo=class extends Hn{constructor(t=new Et,e=new Et,n=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(sa(t,s.x,r.x,a.x,o.x),sa(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Mh=class extends Hn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(sa(t,s.x,r.x,a.x,o.x),sa(t,s.y,r.y,a.y,o.y),sa(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ho=class extends Hn{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bh=class extends Hn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vo=class extends Hn{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ia(t,s.x,r.x,a.x),ia(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sh=class extends Hn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ia(t,s.x,r.x,a.x),ia(t,s.y,r.y,a.y),ia(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Go=class extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(rd(o,c.x,l.x,h.x,f.x),rd(o,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Et().fromArray(s))}return this}},ad=Object.freeze({__proto__:null,ArcCurve:vh,CatmullRomCurve3:ha,CubicBezierCurve:Bo,CubicBezierCurve3:Mh,EllipseCurve:la,LineCurve:Ho,LineCurve3:bh,QuadraticBezierCurve:Vo,QuadraticBezierCurve3:Sh,SplineCurve:Go}),wh=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ad[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ad[s.type]().fromJSON(s))}return this}},Eh=class extends wh{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ho(this.currentPoint.clone(),new Et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Vo(this.currentPoint.clone(),new Et(t,e),new Et(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Bo(this.currentPoint.clone(),new Et(t,e),new Et(n,s),new Et(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Go(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new la(t,e,n,s,r,a,o,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Th=class i extends Pe{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=qe(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,f=new L,u=new Et,d=new L,g=new L,x=new L,m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(g)}for(let v=0;v<=e;v++){let b=n+v*h*s,y=Math.sin(b),I=Math.cos(b);for(let T=0;T<=t.length-1;T++){f.x=t[T].x*y,f.y=t[T].y,f.z=t[T].x*I,a.push(f.x,f.y,f.z),u.x=v/e,u.y=T/(t.length-1),o.push(u.x,u.y);let A=c[3*T+0]*y,P=c[3*T+1],S=c[3*T+0]*I;l.push(A,P,S)}}for(let v=0;v<e;v++)for(let b=0;b<t.length-1;b++){let y=b+v*t.length,I=y,T=y+t.length,A=y+t.length+1,P=y+1;r.push(I,T,P),r.push(A,P,T)}this.setIndex(r),this.setAttribute("position",new Jt(a,3)),this.setAttribute("uv",new Jt(o,2)),this.setAttribute("normal",new Jt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},on=class i extends Th{constructor(t=1,e=1,n=4,s=8){let r=new Eh;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},ua=class i extends Pe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new L,h=new Et;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(o,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},cn=class i extends Pe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,x=[],m=n/2,p=0;v(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Jt(f,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(d,2));function v(){let y=new L,I=new L,T=0,A=(e-t)/n;for(let P=0;P<=r;P++){let S=[],M=P/r,C=M*(e-t)+t;for(let B=0;B<=s;B++){let H=B/s,J=H*c+o,it=Math.sin(J),Z=Math.cos(J);I.x=C*it,I.y=-M*n+m,I.z=C*Z,f.push(I.x,I.y,I.z),y.set(it,A,Z).normalize(),u.push(y.x,y.y,y.z),d.push(H,1-M),S.push(g++)}x.push(S)}for(let P=0;P<s;P++)for(let S=0;S<r;S++){let M=x[S][P],C=x[S+1][P],B=x[S+1][P+1],H=x[S][P+1];(t>0||S!==0)&&(h.push(M,C,H),T+=3),(e>0||S!==r-1)&&(h.push(C,B,H),T+=3)}l.addGroup(p,T,0),p+=T}function b(y){let I=g,T=new Et,A=new L,P=0,S=y===!0?t:e,M=y===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,m*M,0),u.push(0,M,0),d.push(.5,.5),g++;let C=g;for(let B=0;B<=s;B++){let J=B/s*c+o,it=Math.cos(J),Z=Math.sin(J);A.x=S*Z,A.y=m*M,A.z=S*it,f.push(A.x,A.y,A.z),u.push(0,M,0),T.x=it*.5+.5,T.y=Z*.5*M+.5,d.push(T.x,T.y),g++}for(let B=0;B<s;B++){let H=I+B,J=C+B;y===!0?h.push(J,J+1,H):h.push(J+1,J,H),P+=3}l.addGroup(p,P,y===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gi=class i extends cn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ah=class i extends Pe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let b=new L,y=new L,I=new L;for(let T=0;T<e.length;T+=3)d(e[T+0],b),d(e[T+1],y),d(e[T+2],I),c(b,y,I,v)}function c(v,b,y,I){let T=I+1,A=[];for(let P=0;P<=T;P++){A[P]=[];let S=v.clone().lerp(y,P/T),M=b.clone().lerp(y,P/T),C=T-P;for(let B=0;B<=C;B++)B===0&&P===T?A[P][B]=S:A[P][B]=S.clone().lerp(M,B/C)}for(let P=0;P<T;P++)for(let S=0;S<2*(T-P)-1;S++){let M=Math.floor(S/2);S%2===0?(u(A[P][M+1]),u(A[P+1][M]),u(A[P][M])):(u(A[P][M+1]),u(A[P+1][M+1]),u(A[P+1][M]))}}function l(v){let b=new L;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(v),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){let v=new L;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let y=m(v)/2/Math.PI+.5,I=p(v)/Math.PI+.5;a.push(y,1-I)}g(),f()}function f(){for(let v=0;v<a.length;v+=6){let b=a[v+0],y=a[v+2],I=a[v+4],T=Math.max(b,y,I),A=Math.min(b,y,I);T>.9&&A<.1&&(b<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),I<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,b){let y=v*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function g(){let v=new L,b=new L,y=new L,I=new L,T=new Et,A=new Et,P=new Et;for(let S=0,M=0;S<r.length;S+=9,M+=6){v.set(r[S+0],r[S+1],r[S+2]),b.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),T.set(a[M+0],a[M+1]),A.set(a[M+2],a[M+3]),P.set(a[M+4],a[M+5]),I.copy(v).add(b).add(y).divideScalar(3);let C=m(I);x(T,M+0,v,C),x(A,M+2,b,C),x(P,M+4,y,C)}}function x(v,b,y,I){I<0&&v.x===1&&(a[b]=v.x-1),y.x===0&&y.z===0&&(a[b]=I/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Wo=class i extends Ah{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Xo=class i extends Pe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],f=t,u=(e-t)/s,d=new L,g=new Et;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*a;d.x=f*Math.cos(p),d.y=f*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}f+=u}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let v=p+m,b=v,y=v+n+1,I=v+n+2,T=v+1;o.push(b,y,T),o.push(y,I,T)}}this.setIndex(o),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var nn=class i extends Pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new L,u=new L,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],b=p/n,y=0;p===0&&a===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let I=0;I<=e;I++){let T=I/e;f.x=-t*Math.cos(s+T*r)*Math.sin(a+b*o),f.y=t*Math.cos(a+b*o),f.z=t*Math.sin(s+T*r)*Math.sin(a+b*o),g.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(T+y,1-b),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let b=h[p][v+1],y=h[p][v],I=h[p+1][v],T=h[p+1][v+1];(p!==0||a>0)&&d.push(b,y,T),(p!==n-1||c<Math.PI)&&d.push(y,I,T)}this.setIndex(d),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ln=class i extends Pe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new L,f=new L,u=new L;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),o.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,v=(s+1)*d+g;a.push(x,m,v),a.push(m,p,v)}this.setIndex(a),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ln=class extends ws{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Md,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function _o(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Z_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var yr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rh=class extends yr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:of,endingEnd:of}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case cf:r=t,o=2*e-n;break;case lf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case cf:a=t,c=2*n-e;break;case lf:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,b=(-1-d)*m+(1.5+d)*x+.5*g,y=d*m-d*x;for(let I=0;I!==o;++I)r[I]=p*a[h+I]+v*a[l+I]+b*a[c+I]+y*a[f+I];return r}},Ch=class extends yr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},Ih=class extends yr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},si=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_o(e,this.TimeBufferType),this.values=_o(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_o(t.times,Array),values:_o(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ih(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ch(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case wo:e=this.InterpolantFactoryMethodDiscrete;break;case eh:e=this.InterpolantFactoryMethodLinear;break;case Oc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wo;case this.InterpolantFactoryMethodLinear:return eh;case this.InterpolantFactoryMethodSmooth:return Oc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Z_(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Oc,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let x=e[f+g];if(x!==e[u+g]||x!==e[d+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=eh;var Es=class extends si{constructor(t,e,n){super(t,e,n)}};Es.prototype.ValueTypeName="bool";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=wo;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Ph=class extends si{};Ph.prototype.ValueTypeName="color";var Lh=class extends si{};Lh.prototype.ValueTypeName="number";var Dh=class extends yr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)zn.slerpFlat(r,0,a,l-o,a,l,c);return r}},qo=class extends si{InterpolantFactoryMethodLinear(t){return new Dh(this.times,this.values,this.getValueSize(),t)}};qo.prototype.ValueTypeName="quaternion";qo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends si{constructor(t,e,n){super(t,e,n)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=wo;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Uh=class extends si{};Uh.prototype.ValueTypeName="vector";var Nh=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],g=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},J_=new Nh,Fh=class{constructor(t){this.manager=t!==void 0?t:J_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Fh.DEFAULT_MATERIAL_NAME="__DEFAULT";var fa=class extends ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},da=class extends fa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},gl=new oe,od=new L,cd=new L,Yo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new aa,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;od.setFromMatrixPosition(t.matrixWorld),e.position.copy(od),cd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cd),e.updateMatrixWorld(),gl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(gl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},kh=class extends Yo{constructor(){super(new Ve(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=To*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},$o=class extends fa{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new kh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Oh=class extends Yo{constructor(){super(new No(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vr=class extends fa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new Oh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Kh="\\[\\]\\.:\\/",K_=new RegExp("["+Kh+"]","g"),jh="[^"+Kh+"]",j_="[^"+Kh.replace("\\.","")+"]",Q_=/((?:WC+[\/:])*)/.source.replace("WC",jh),ty=/(WCOD+)?/.source.replace("WCOD",j_),ey=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jh),ny=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jh),iy=new RegExp("^"+Q_+ty+ey+ny+"$"),sy=["material","materials","bones","map"],zh=class{constructor(t,e,n){let s=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(K_,"")}static parseTrackName(t){let e=iy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);sy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=zh;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Ld(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Pe,l=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(let h in r){let f=Pd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][u]);let g=Pd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Pd(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ye(a,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let u=0,d=h.count;u<d;u++)for(let g=0;g<e;g++){let x=h.getComponent(u,g);o.setComponent(u+f,g,x)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var ga=new L;function Vn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;ga.copy(t),ga[n]=0,ga.normalize();let l=.5*a/(a+o),h=1-ga.angleTo(i)/c;return Math.sign(ga[e])===1?h*l:o/(a+o)+l+l*(1-h)}var jo=class extends ii{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new L,c=new L,l=new L(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,d=h.length/6,g=new L,x=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(o.fromArray(h,m),c.copy(o),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[m+0]=l.x*Math.sign(o.x)+c.x*r,h[m+1]=l.y*Math.sign(o.y)+c.y*r,h[m+2]=l.z*Math.sign(o.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/d)){case 0:g.set(1,0,0),u[p+0]=Vn(g,c,"z","y",r,n),u[p+1]=1-Vn(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),u[p+0]=1-Vn(g,c,"z","y",r,n),u[p+1]=1-Vn(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),u[p+0]=1-Vn(g,c,"x","z",r,t),u[p+1]=Vn(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),u[p+0]=1-Vn(g,c,"x","z",r,t),u[p+1]=1-Vn(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),u[p+0]=1-Vn(g,c,"x","y",r,t),u[p+1]=1-Vn(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),u[p+0]=Vn(g,c,"x","y",r,t),u[p+1]=1-Vn(g,c,"y","x",r,e);break}}};var Qo=new Dt,Dd=new oe,ry=new zn,ay=new Bn,oy=new L,Qh=new L,Ue=class{constructor(){this.list=[],this.stack=[new oe]}at(t,e,n,s,r){let a=new oe().makeRotationY(s||0).setPosition(t,e,n);return this.stack.push(this.stack[this.stack.length-1].clone().multiply(a)),r(this),this.stack.pop(),this}add(t,e,n=0,s=0,r=0,a=0,o=0,c=0,l=1){let h=t.index?t.toNonIndexed():t.clone();for(let d of Object.keys(h.attributes))d!=="position"&&d!=="normal"&&h.deleteAttribute(d);Array.isArray(l)?Qh.set(...l):Qh.setScalar(l),Dd.compose(oy.set(n,s,r),ry.setFromEuler(ay.set(a,o,c)),Qh).premultiply(this.stack[this.stack.length-1]),h.applyMatrix4(Dd),Qo.set(e);let f=h.attributes.position.count,u=new Float32Array(f*3);for(let d=0;d<f;d++)u[d*3]=Qo.r,u[d*3+1]=Qo.g,u[d*3+2]=Qo.b;return h.setAttribute("color",new Ye(u,3)),this.list.push(h),this}box(t,e,n,s,r,a,o,c=0,l=0,h=0){return this.add(new ii(t,e,n),s,r,a,o,l,c,h)}rbox(t,e,n,s,r,a,o,c,l=0,h=0,f=0){return this.add(new jo(t,e,n,2,Math.min(s,t/2.01,e/2.01,n/2.01)),r,a,o,c,h,l,f)}cyl(t,e,n,s,r,a,o,c=14,l=0,h=0,f=0){return this.add(new cn(t,e,n,c),s,r,a,o,l,h,f)}ball(t,e,n,s,r,a=1,o=1){return this.add(new Wo(t,o),e,n,s,r,0,0,0,a)}sph(t,e,n,s,r,a=1,o=18,c=12){return this.add(new nn(t,o,c),e,n,s,r,0,0,0,a)}geo(){let t=Ld(this.list);return this.list.forEach(e=>e.dispose()),this.list=[],t}mesh(t,e=!0,n=!0){let s=new se(this.geo(),t);return s.castShadow=e,s.receiveShadow=n,s}},Dn=new Ln({vertexColors:!0,roughness:.88}),Ud=new Ln({vertexColors:!0,roughness:.5});function xi(i,t,e,n){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new zo(s);return r.colorSpace=_n,r.anisotropy=4,n&&(r.wrapS=r.wrapT=Ms,r.repeat.set(...n)),r}var tc=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};var Qi=Math.PI,ve=-3.4,$e={z0:9.3,z1:16.1,near:10.95,far:14.45},hn={x0:12.4,x1:17.2},Nd=72,nu={uBg:{value:new Dt},uTint:{value:new Dt("#ffffff")}};function Fd(i){let t=new en({toneMapped:!1,...i});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,nu),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vAt;`).replace("#include <project_vertex>",`#include <project_vertex>
vAt = (modelMatrix * vec4(transformed, 1.)).xz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uBg, uTint; varying vec2 vAt;`).replace("#include <opaque_fragment>",`outgoingLight = mix(outgoingLight * uTint, uBg, smoothstep(.55, .97, length((vAt - vec2(-1., 4.)) / vec2(34., 28.))));
#include <opaque_fragment>`)},t}function ec(i,t){let e=i.geo(),n=e.attributes.normal,s=e.attributes.color;for(let r=0;r<n.count;r++){let a=.7+.32*Math.max(0,n.getX(r)*.3+n.getY(r)*.82+n.getZ(r)*.48);s.setXYZ(r,s.getX(r)*a,s.getY(r)*a,s.getZ(r)*a)}return e.deleteAttribute("normal"),new se(e,t)}var nc="#8fa3aa",ic="#5a5659",tu="#fff3d2",eu="#c9786a",cy="#a19b96";function sc(i,t){let e=new Ue,n=[-1,1],s=(a,o,c=.32,l=.2)=>{e.cyl(c,c,l,ic,a,c,o,16,0,0,Qi/2),e.cyl(c*.5,c*.5,l+.015,"#d8d3c9",a,c,o,12,0,0,Qi/2)},r=(a,o)=>e.add(new cn(1,1,.01,28),cy,0,.03,0,0,0,0,[a,1,o]);if(i==="scooter"||i==="rider"){r(.34,.86);for(let a of[-.52,.55])s(0,a,.21,.1);if(e.rbox(.3,.3,.8,.11,t,0,.47,-.32),e.rbox(.26,.07,.5,.03,t,0,.3,.16),e.rbox(.36,.56,.1,.05,t,0,.6,.47,0,-.24),e.rbox(.25,.1,.66,.05,ic,0,.66,-.3),e.box(.52,.045,.045,ic,0,.95,.4),e.ball(.07,tu,0,.8,.5,[1,1,.6]),e.rbox(.18,.06,.04,.02,eu,0,.55,-.73),i==="rider"){e.add(new on(.17,.3,4,12),"#a9b7a2",0,1,-.22,.12),e.ball(.17,"#f0cbaa",0,1.42,-.14,1,2),e.sph(.2,"#e2b8a8",0,1.46,-.16,[1,.95,1.05],18,12),e.rbox(.3,.1,.05,.03,nc,0,1.44,.03);for(let a of n)e.add(new on(.055,.42,4,8),"#a9b7a2",a*.2,1.02,.1,1.25),e.add(new on(.075,.34,4,8),"#6f7480",a*.12,.7,.02,1.45),e.add(new on(.065,.24,4,8),"#6f7480",a*.12,.5,.24)}}else if(i==="truck"){r(.95,2.35);for(let a of n)for(let o of[-1.3,1.25])s(a*.72,o);e.box(1.2,.16,3.9,ic,0,.42,-.1),e.rbox(1.56,1.24,1.25,.17,t,0,1,1.35),e.rbox(1.34,.46,.06,.03,nc,0,1.3,1.965);for(let a of n)e.rbox(.05,.4,.72,.02,nc,a*.77,1.3,1.38),e.rbox(.26,.14,.05,.02,tu,a*.54,.76,1.98),e.box(.06,.34,2.7,t,a*.77,.83,-.72),e.rbox(.2,.12,.05,.02,eu,a*.62,.5,-2.07);e.box(1.56,.08,2.74,"#cfc8ba",0,.63,-.72);for(let a of[.62,-2.05])e.box(1.58,.34,.06,t,0,.83,a);for(let[a,o,c,l,h,f]of[[-.34,-.1,.72,.5,.8,"#d8bd96"],[.4,-.2,.6,.38,.9,"#e3cda8"],[-.3,-1.2,.8,.62,1,"#cbb08a"],[.42,-1.35,.56,.44,.7,"#b9c7b0"]])e.rbox(c,l,h,.03,f,a,.67+l/2,o)}else{let a=i==="hatch"?3.3:3.95,o=i==="hatch"?-.36:-.22,c=i==="hatch"?2.15:2.05;r(.98,a/2+.16);for(let l of n)for(let h of[-1,1])s(l*.72,h*a*.31);e.rbox(1.62,.5,a,.18,t,0,.58,0),e.rbox(1.42,.52,c,.2,nc,0,1,o),e.rbox(1.34,.12,c-.42,.055,t,0,1.25,o),e.box(1.435,.4,.08,t,0,1.02,o-.05),e.rbox(1.5,.12,a+.05,.05,"#d5cec2",0,.37,0);for(let l of n)e.rbox(.32,.14,.08,.03,tu,l*.55,.65,a/2-.01),e.rbox(.3,.13,.08,.03,eu,l*.57,.67,-a/2+.01),e.ball(.07,t,l*.83,.92,o+c/2-.25,[1,.8,.7],1);i==="taxi"&&e.rbox(.4,.13,.17,.04,"#fffaf0",0,1.36,o)}return e}var Od=["#9db58f","#8aa57e","#aabf9a","#93ad8a"];function rc(i,t,e,n,s=1,r=ve){i.cyl(.07*s,.1*s,1.7*s,"#a08a74",e,r+.85*s,n,8);for(let a=0;a<9;a++){let o=a*2.4,c=a?.55*s:0;i.ball((.62+t()*.22)*s,Od[t()*4|0],e+Math.sin(o)*c,r+(2.25+a%3*.32)*s,n+Math.cos(o)*c,[1,.82,1],1)}}function kd(i,t,e,n,s,r,a){let o=Math.max(3,Math.round(s/.42));for(let c=0;c<o;c++){let l=e+((c+.5)/o-.5)*s,h=.3+t()*.14;i.ball(h,Od[t()*4|0],l,r+h*.6,n+(t()-.5)*.2,[1,.85,.9],1);for(let f=0;f<5;f++){let u=t()*7;i.ball(.055+t()*.03,a[t()*a.length|0],l+Math.sin(u)*h*.75,r+h*(.75+t()*.5),n+Math.cos(u)*h*.7,1,0)}}}function zd(i,t){let e=i.out=new tn,n=new Ue,s=(z,ht,Rt,K,D,rt)=>n.box(ht-z,.04,K-Rt,rt,(z+ht)/2,ve+D-.02,(Rt+K)/2),r="#e6dccb",a="#f4eee2",o="#b7b1ab",c="#fbf8f0",l="#ecd08c",h=40,{x0:f,x1:u,z0:d,z1:g}=kt;s(-h,h,-h,h,0,r),s(-h,h,$e.z0,$e.z1,.012,o),s(hn.x0,hn.x1,-h,$e.z0,.012,o);for(let[z,ht,Rt]of[[-h,hn.x0,$e.z0],[hn.x1,h,$e.z0],[-h,h,$e.z1]])n.box(ht-z,.14,.2,a,(z+ht)/2,ve+.05,Rt+(Rt===$e.z1?.1:-.1));for(let z of[hn.x0-.1,hn.x1+.1])n.box(.2,.14,h+$e.z0,a,z,ve+.05,($e.z0-h)/2);let x=($e.z0+$e.z1)/2;for(let z of[-.12,.12])s(-h,h,x+z-.05,x+z+.05,.03,l);for(let z of[$e.z0+.35,$e.z1-.35])for(let ht=-h;ht<h;ht+=.01+40)s(ht,ht+40,z-.05,z+.05,.03,c);let m=(hn.x0+hn.x1)/2;for(let z=-38;z<5;z+=3)s(m-.06,m+.06,z,z+1.6,.03,c);for(let z=hn.x0+.35;z<hn.x1-.3;z+=.82)s(z,z+.44,6.3,8.6,.03,c);for(let z=$e.z0+.55;z<$e.z1-.5;z+=.82)s(-14.6,-12.2,z,z+.44,.03,c);for(let z=-h;z<hn.x0;z+=1.4)s(z,z+.03,g+.4,$e.z0-.2,.004,"#d9cdb9");for(let z of[7.3,8.3])s(-h,hn.x0-.2,z,z+.03,.004,"#d9cdb9");let p=-.36,v=p-ve,b=.2,y=g+b;n.box(u-f+b*2,v,g-d+b*2,"#efe5d3",(f+u)/2,ve+v/2,(d+g)/2);let T=[["#a9bfa2","#f7f1e4"],["#d9a897","#f9f1e6"],["#b7bfcf","#f6f2ea"],["#dcc08f","#fbf4e4"],["#a9bfa2","#f7f1e4"]],A=(u-f+b*2)/5,P=z=>{let[ht,Rt]=T[z];n.box(A-.5,2.1,.06,"#8f8577",0,ve+1.13,0);for(let K of[-1,1])n.box((A-.7)/2,1.9,.08,K>0?"#c6d6d4":"#d3dfdb",K*(A-.56)/4,ve+1.15,.01);n.box(A-.4,.4,.12,ht,0,ve+2.7,.04);for(let K=0;K<9;K++)n.box((A-.4)/9,.05,1.05,K%2?Rt:ht,-(A-.4)/2+(K+.5)*(A-.4)/9,ve+2.3,.5,0,.32)};for(let z=0;z<5;z++)n.at(f-b+(z+.5)*A,0,y,0,()=>P(z));for(let z=0;z<3;z++)n.at(u+b,0,d+2+z*4.1,Qi/2,()=>{n.box(2.6,1.6,.06,"#8f8577",0,ve+1.7,0),n.box(2.4,1.4,.08,"#c6d6d4",0,ve+1.7,.01),n.box(.06,1.4,.1,"#f7f1e4",0,ve+1.7,.02)}),n.at(f-b,0,d+2+z*4.1,-Qi/2,()=>n.box(2,1.4,.08,"#c6d6d4",0,ve+1.7,0));for(let z=0;z<4;z++)kd(n,t,-8.9+z*4.3,y+.5,.9,ve,["#f3cdd2","#f9ead0"]);for(let z of[-22,-16.6,-10.6,-6.4,-1.7])rc(n,t,z,8.4,.7+t()*.08);for(let z of[3.4,-3.4,-9,-15])rc(n,t,11.2,z,.7+t()*.08);for(let z of[-19,-10.2,4.3,11.8])rc(n,t,z,17.3,.86+t()*.12);for(let[z,ht]of[[-15,1],[-16.5,-6],[-9,-11],[-1,-12.5],[6,-10.6],[-21,4]])rc(n,t,z,ht,.85+t()*.25);for(let[z,ht,Rt]of[[2.2,8.9,1],[-14.9,8.9,1],[8.3,16.5,-1],[-7.6,16.5,-1]])n.cyl(.045,.06,4.1,"#c5beb2",z,ve+2.05,ht,10),n.box(.06,.06,1.1,"#c5beb2",z,ve+4.08,ht+Rt*.5),n.rbox(.2,.08,.5,.03,"#fff6dd",z,ve+4.04,ht+Rt*1.05);let S=(z,ht,Rt,K,D)=>n.at(Rt,ve,K,D,()=>{let rt=sc(z,ht);for(let ct of rt.list){let wt=ct.clone();wt.applyMatrix4(n.stack[n.stack.length-1]),n.list.push(wt)}});S("sedan","#cfd3cf",hn.x1-1,1.4,Qi),S("hatch","#c99a8c",hn.x1-1,-4.2,Qi),S("sedan","#e9dfcc",hn.x1-1,-9.4,Qi),["#e6d2b0","#b9c7b0","#d9a897","#f1ece0","#a9b4c4"].forEach((z,ht)=>S("scooter",z,4.6+ht*.86,8.35,.12)),["#f1ece0","#c9b6cf"].forEach((z,ht)=>S("scooter",z,-4.3+ht*.86,8.45,-.1)),n.box(h*2,1.1,.18,"#e9dcc6",0,ve+.55,18.3),n.box(h*2,.07,.26,"#f6eedf",0,ve+1.12,18.3);for(let[z,ht]of[[-13.5,3],[-9.6,2.2],[-3.2,3.4],[3.6,2.6],[9.8,4],[15,2.4],[-20,4]])kd(n,t,z,18.35,ht,ve+1.05,["#e5a3b4","#efbfca","#f6dfe3","#d98ea6"]);n.box(3.2,3,3,"#ded3bf",11.9,ve+1.5,20.6);for(let z=0;z<9;z++)n.box(.39,.07,3.6,z%2?"#9dbdb0":"#8fb0a3",10.3+z*.4,ve+3.12-Math.abs(z-4)*.06,20.5);let M=ec(n,Fd({vertexColors:!0}));e.add(M);let C=(z,ht,Rt,K)=>xi(256,256,D=>{D.fillStyle=z,D.fillRect(0,0,256,256),D.strokeStyle=ht,D.lineWidth=1;for(let rt=0;rt<256;rt+=8)D.beginPath(),D.moveTo(0,rt),D.lineTo(256,rt),D.stroke();for(let rt=0;rt<256;rt+=16)D.beginPath(),D.moveTo(rt,0),D.lineTo(rt,256),D.stroke();for(let[rt,ct]of[[34,40],[150,40],[34,168],[150,168]]){D.fillStyle=Rt,D.fillRect(rt,ct,70,58),D.fillStyle="rgba(255,255,255,.35)",D.fillRect(rt+5,ct+5,26,48),D.strokeStyle="#f5f2ec",D.lineWidth=3,D.strokeRect(rt,ct,70,58),D.lineWidth=1.6;for(let wt=1;wt<7;wt++)D.beginPath(),D.moveTo(rt+wt*10,ct),D.lineTo(rt+wt*10,ct+58),D.stroke();D.beginPath(),D.moveTo(rt,ct+29),D.lineTo(rt+70,ct+29),D.stroke(),K&&(D.fillStyle=K,D.fillRect(rt-5,ct-9,80,9))}}),B=(z,ht,Rt,K,D,rt,ct,wt)=>{z=z.clone(),z.wrapS=z.wrapT=Ms,z.repeat.set(ct,wt);let Ot=new se(new ii(K,D,rt),Fd({map:z}));Ot.position.set(ht,ve+D/2,Rt),e.add(Ot)},H=C("#ecd0d2","#e3c1c5","#a9bac1","#9dc0ae"),J=C("#c9bfd5","#bdb2cc","#aab6c1","#94bcab"),it=C("#e8dac0","#ddcbad","#a8b2b6","#8db3a0");B(H,-5.6,21,7,12.6,4.4,2,4),B(J,1.2,20.7,6,13.6,4,2,4),B(H,7.2,21.4,5.4,11.4,4,2,4),B(it,18,22.3,8.6,10,6,3,3),B(it,-14.8,22,9,9.4,6,3,3),B(J,-23.5,21.4,7,12,5,2,4),B(H,21.6,-1.6,6,12,10,3,4),B(it,21.9,-13,6.4,9.4,9,3,3),B(J,27,21.6,7,12,5,2,4);let Z=M.material,at=[["taxi","#e8c36c","near",0,5.4],["sedan","#dcd2bf","near",27,5.4],["hatch","#a9b9c6","near",45,5.4],["truck","#93adc4","far",6,6],["sedan","#f5f2ea","far",25,6],["hatch","#cf9f90","far",51,6]].map(([z,ht,Rt,K,D])=>({m:ec(sc(z,ht),Z),s:Rt==="near"?-1:1,z:$e[Rt],at:K,v:D}));at.push({m:ec(sc("rider","#b9c7b0"),Z),s:-1,z:9.95,at:14,v:4.6},{m:ec(sc("rider","#e6d2b0"),Z),s:1,z:15.5,at:40,v:5});for(let z of at)z.m.rotation.y=z.s*Qi/2,e.add(z.m);let j=new Dt("#ffffff"),ft=new Dt("#f6e0cb"),dt=new Dt("#7f8498");i.street=(z,ht,Rt,K)=>{nu.uBg.value.copy(ht),nu.uTint.value.copy(j).lerp(ft,Rt).lerp(dt,K*.8);for(let D of at)D.at=(D.at+D.v*z)%Nd,D.m.position.set(D.s*(D.at-Nd/2)-1,ve,D.z)},i.street(0,j,0,0),e.traverse(z=>{z.isMesh&&(z.matrixAutoUpdate=at.some(ht=>ht.m===z),z.updateMatrix())})}var Qt={oak:"#dcc6a2",oakD:"#c4a87e",cream:"#f1e9da",white:"#faf7f0",wall:"#f3ecdf",black:"#2b2927",steel:"#b9b3a7",ink:"#4b423b",green:"#7f9a72",greenD:"#5f7f5c",pink:"#e79aae",gold:"#c9a24e"},Ze=(i,t)=>t[i()*t.length|0],xa=(i,t)=>new en({map:xi(160,96,(e,n,s)=>{e.fillStyle=i,e.fillRect(0,0,n,s),t(e,n,s)}),toneMapped:!1}),ac=(i,t)=>{i.fillStyle=t,i.fillRect(0,0,160,11)},ya={sheet:xa("#fbfbf7",i=>{ac(i,"#6f9a7c"),i.strokeStyle="#cdd6cc";for(let t=22;t<96;t+=9)i.beginPath(),i.moveTo(0,t),i.lineTo(160,t),i.stroke();for(let t=24;t<160;t+=27)i.beginPath(),i.moveTo(t,13),i.lineTo(t,96),i.stroke();i.fillStyle="#7d8780";for(let t=0;t<34;t++)i.fillRect(28+t%5*27,25+(t/5|0)*9,8+t*7%13,3);i.fillStyle="#e9d9a8",i.fillRect(105,40,26,9)}),doc:xa("#d9d6cd",i=>{ac(i,"#6d86a8"),i.fillStyle="#fff",i.fillRect(36,16,88,80),i.fillStyle="#8b8b88";for(let t=0;t<9;t++)i.fillRect(46,26+t*8,t%4===3?36:68,3)}),erp:xa("#eef0ef",i=>{ac(i,"#8a7f74"),i.fillStyle="#d5dcd8",i.fillRect(0,11,34,85);for(let t=0;t<7;t++)i.fillStyle=t%2?"#fff":"#e4e9e5",i.fillRect(40,18+t*11,114,10),i.fillStyle="#7f8b85",i.fillRect(44,22+t*11,20+t*13%24,3),i.fillRect(112,22+t*11,30,3)}),shop:xa("#fff4ee",i=>{ac(i,"#e8825f");let t=["#f2b8a4","#b9cfe0","#f3d58f","#c8dab8","#e4b7cf","#c9bfe2","#f0c1a0","#a9d3c9"];for(let e=0;e<8;e++){let n=8+e%4*37,s=17+(e/4|0)*40;i.fillStyle="#fff",i.fillRect(n,s,33,36),i.fillStyle=t[e],i.fillRect(n+3,s+3,27,21),i.fillStyle="#d95f43",i.fillRect(n+3,s+28,16,4)}}),video:xa("#1d1b22",i=>{let t=i.createLinearGradient(0,0,160,96);t.addColorStop(0,"#7fb6d9"),t.addColorStop(1,"#f2c0a8"),i.fillStyle=t,i.fillRect(6,5,148,76),i.fillStyle="#f6efe2",i.beginPath(),i.ellipse(80,62,30,24,0,0,7),i.fill(),i.beginPath(),i.arc(80,38,19,0,7),i.fill(),i.beginPath(),i.moveTo(63,30),i.lineTo(64,10),i.lineTo(77,22),i.moveTo(97,30),i.lineTo(96,10),i.lineTo(83,22),i.fill(),i.fillStyle="#40352f",i.beginPath(),i.arc(73,37,2.6,0,7),i.arc(87,37,2.6,0,7),i.fill(),i.fillStyle="#777",i.fillRect(6,86,148,4),i.fillStyle="#e25b4a",i.fillRect(6,86,62,4)}),off:new Ln({color:"#1c1b1d",roughness:.35})},Hd=["sheet","doc","erp"];function _a(i,t,e,n,s=1){i.cyl(.055*s,.045*s,.11*s,Qt.gold,t,e+.055*s,n,16);for(let r=0;r<8;r++){let a=r*2.4,o=(.16+r%3*.05)*s;i.add(new gi(.018*s,o,4),r%2?Qt.greenD:"#8fa562",t+Math.sin(a)*.022*s,e+.1*s+o/2,n+Math.cos(a)*.022*s,Math.cos(a)*.22,a,-Math.sin(a)*.22,[1,1,.45])}}function Vd(i,t,e,n,s,r,a,o="#efe8da"){i.cyl(.15*r,.11*r,.2*r,o,e,n+.1*r,s,18);for(let c=0;c<14;c++){let l=t()*7,h=t();i.add(new gi(.035*r,.24*r,4),Ze(t,[Qt.greenD,Qt.green,"#6b8f6e"]),e+Math.sin(l)*.2*r,n+(.24+h*.14)*r,s+Math.cos(l)*.2*r,Math.cos(l)*1.1,0,-Math.sin(l)*1.1)}for(let c=0;c<40;c++){let l=c/40,h=c*2.4,f=Math.sqrt(1-(l*.95)**2)*.23*r;i.ball((.038+t()*.026)*r,Ze(t,a),e+Math.sin(h)*f,n+(.23+l*.24)*r,s+Math.cos(h)*f,[1,.8,1],1)}}var oc=[["#c0304a","#b79ad6","#f4ecdf","#8d6cc0","#d9435a"],["#5b45a8","#7a5cc4","#f0a9bd","#c63a56","#fbeef0","#e2718f"],["#6a4bb5","#f3b9c6","#c34d9b","#e07ab8","#cfd98f","#8f6ccf"]],iu=["#8fa58c","#d9b48f","#e8dcc4","#a9a3b8","#c98b7b","#f7f2e6","#7d8ea3"],ly=[kt.x0+.55,Ne.z],hy=["#f2a7b8","#fdfaf2","#f3c53c","#8cc0a5","#f0935d","#6b5b95"];function uy(i,t,e,n){let s=tc(n*77+13),r=.74;if(i.at(e.x,0,e.z,e.yaw,()=>{i.rbox(1.495,.035,.745,.012,Qt.oak,0,r-.018,0),i.box(1.46,.5,.02,Qt.white,0,.47,.34);for(let f of[-.72,.72])i.box(.035,.7,.62,"#e6dfd0",f,.36,0);i.rbox(.38,.56,.52,.02,Qt.white,.5,.32,.03);for(let f=0;f<3;f++)i.box(.36,.006,.01,"#cfc6b4",.5,.24+f*.17,-.232),i.box(.1,.014,.012,"#8d8578",.5,.2+f*.17,-.233);if(e.id==="-")return;let o=e.boss?0:(s()-.5)*.16,c=s()<.4?.09:0;if(e.mon={x:o,y:r+.29+c,z:.2},c){i.rbox(.62,.02,.24,.006,"#c08a55",o,r+.08,.2);for(let f of[-.29,.29])i.box(.02,.075,.22,"#c08a55",o+f,r+.038,.2)}i.cyl(.1,.11,.014,Qt.black,o,r+.01+c,.23,20),i.box(.045,.16,.03,Qt.black,o,r+.09+c,.25),i.rbox(.56,.345,.032,.01,Qt.black,o,e.mon.y,.222),i.rbox(.4,.018,.13,.006,"#353231",o,r+.01,-.13);for(let f=0;f<3;f++)i.box(.37,.004,.026,"#55504d",o,r+.02,-.165+f*.034);let l=Ze(s,["#f0b9ac","#bfcfb8","#d8c7e2","#e9d7b4"]);if(i.rbox(.2,.006,.18,.003,l,o+.34,r+.004,-.13,.15),i.rbox(.055,.03,.09,.014,Ze(s,["#f3b4c3","#3a3735","#fbf7ef"]),o+.34,r+.02,-.13),i.at(-.58,r,.12,.25,()=>{i.rbox(.19,.05,.2,.015,"#ece3cf",0,.025,0),i.rbox(.055,.04,.21,.018,"#e2d7bf",-.062,.07,0);for(let f=0;f<12;f++)i.box(.016,.006,.016,"#a99f8c",.018+f%3*.026,.053,-.05+(f/3|0)*.026)}),e.vacant)return;if(s()<.55&&_a(i,.6,r,.24,.9+s()*.4),s()<.6){let f=Ze(s,["#fbf7ee","#e8b8a8","#a9bfa2","#c9d6e2"]);i.cyl(.038,.034,.085,f,.62,r+.043,-.08,16),i.add(new ln(.024,.007,6,12),f,.662,r+.045,-.08),i.cyl(.032,.032,.004,"#8b5e3c",.62,r+.08,-.08,14)}if(s()<.6)for(let f=0;f<4;f++)i.box(.03,.27,.2,Ze(s,["#f2dfa0","#f0a6b8","#fdfbf4","#a7c7a0","#d9d2c4"]),.42+f*.034+(s()<.5?.02:0),r+.135,.24,0,0,(s()-.5)*.1);if(s()<.65)for(let f=0;f<3;f++)i.box(.19,.003,.26,"#fdfcf7",-.42+s()*.03,r+.003+f*.004,-.15,(s()-.5)*.7);if(s()<.35&&(i.rbox(.05,.06,.13,.014,"#e0457b",.5,r+.03,-.24),i.cyl(.036,.036,.022,"#f7f0df",.5,r+.065,-.25,16,0,0,Math.PI/2)),s()<.4){i.cyl(.036,.034,.1,Ze(s,["#8fb0a4","#d7a08f","#38342f"]),-.36,r+.05,.22,14);for(let f=0;f<4;f++)i.cyl(.005,.005,.15,Ze(s,["#d9534f","#3b6ea5","#e2b13c","#3a3a3a"]),-.36+(s()-.5)*.03,r+.11,.22+(s()-.5)*.03,6,(s()-.5)*.4,0,(s()-.5)*.4)}let h=s()*4|0;for(let f=0;f<h;f++){let u=Ze(s,hy),d=o-.22+f*.14+s()*.04,g=e.mon.y+.173;i.ball(.022,u,d,g+.018,.222),i.ball(.018,u,d,g+.046,.222),i.ball(.007,u,d-.01,g+.064,.222,1,0),i.ball(.007,u,d+.01,g+.064,.222,1,0)}}),(e.id==="112"||e.id==="806")&&i.at(e.x,0,e.z,e.yaw,()=>Vd(i,s,-.6,r,-.12,.72,oc[0])),e.id==="-")return;let a=new se(t,e.vacant?ya.off:ya.sheet);return a.position.set(e.x+Math.cos(e.yaw)*e.mon.x+Math.sin(e.yaw)*.204,e.mon.y,e.z-Math.sin(e.yaw)*e.mon.x+Math.cos(e.yaw)*.204),a.rotation.y=e.yaw+Math.PI,a}function Bd(i,t,e,n){let s=e/2,r=.04+n*.135,a=n>1?.22:.09,o=r+a,c=t*.15,l="#ece8df",h="#d9d4c9";i.box(t-.05,.04,e-.05,"#57534f",0,.02,0),i.rbox(t,r-.03,e,.018,l,0,(r+.03)/2,0);for(let f=0;f<n;f++)i.box(t-.05,.115,.014,"#f8f5ee",0,.105+f*.135,s),i.box(.16,.018,.02,"#8d8881",0,.135+f*.135,s+.004);i.box(t-.02,a+.02,.1,h,0,r+a/2,-s+.06),i.box(.12,a+.02,e-.03,h,t/2-.07,r+a/2,0),i.box(t-.15,.012,e-.12,"#b7b1a5",-.05,r+.004,.03),i.box(.23,.025,.3,"#fffdf7",-.07,r+.022,.05,.07),i.rbox(t,.09,e,.018,l,0,o+.045,0),i.rbox(t-.03,.085,e-.05,.03,"#66625f",0,o+.13,-.02),i.box(t*.42,.01,e*.5,"#fdfcf8",-t*.12,o+.19,-.03,0,0,.16),i.rbox(.27,.035,.14,.012,"#57534f",c,o+.075,s+.05,0,.45),i.box(.14,.008,.085,"#a9cbd4",c-.04,o+.096,s+.056,0,.45),i.ball(.014,"#9dbb8c",c+.085,o+.092,s+.06,1,1)}function fy(i,t,e,n){let s=(f,u,d)=>new L(e+f,u,n+d),r=(f,u,d,g)=>{let x=u.clone().sub(f),m=new cn(g,d,x.length(),9);m.applyQuaternion(new zn().setFromUnitVectors(new L(0,1,0),x.normalize())),m.translate((f.x+u.x)/2,(f.y+u.y)/2,(f.z+u.z)/2),i.add(m,"#94775e")};i.cyl(.27,.2,.42,"#c79579",e,.21,n,26),i.cyl(.29,.29,.07,"#d1a48a",e,.42,n,26),i.cyl(.25,.25,.02,"#6f5a4a",e,.452,n,22);let a=s(0,.44,0),o=s(-.03,.86,.02),c=s(.02,1.16,0);r(a,o,.045,.037),r(o,c,.037,.03);for(let[f,u]of[[o,s(-.26,1.35,.1)],[c,s(.25,1.52,.07)],[c,s(-.06,1.72,-.14)],[c,s(.05,1.5,.22)]])r(f,u,.026,.014);let l=[Qt.green,"#8ba57d",Qt.greenD,"#98ae86"];[[0,1.72,0,.3],[-.27,1.5,.1,.24],[.27,1.6,.06,.24],[.06,1.52,.25,.22],[-.07,1.6,-.24,.24],[.2,1.8,-.14,.22],[-.2,1.82,.06,.22],[.03,2,.02,.2]].forEach(([f,u,d,g],x)=>{i.ball(g*.92,l[x%3],e+f,u,n+d,[1,.88,1],2);for(let m=0;m<13;m++){let p=1-(m+.5)/13*1.7,v=Math.sqrt(1-p*p),b=m*2.4+x;i.add(new nn(.075,7,5),l[t()*4|0],e+f+Math.sin(b)*v*g*.95,u+p*g*.85,n+d+Math.cos(b)*v*g*.95,.5+t()*.5,b,0,[.62,.2,1.15])}})}function dy(i,t,e){let n=tc(e*31+5),s=n()<.65,r=s?"#38342f":"#a9a7a6",a=s?"#2c2926":"#77757a";i.at(t.sx,0,t.sz,t.yaw,()=>{for(let o=0;o<5;o++){let c=o*1.2566;i.box(.035,.025,.24,a,Math.sin(c)*.12,.06,Math.cos(c)*.12,c),i.ball(.026,"#1e1c1a",Math.sin(c)*.235,.028,Math.cos(c)*.235,1,0)}if(i.cyl(.026,.026,.32,a,0,.22,0,10),i.rbox(.44,.07,.42,.03,r,0,.42,.02),i.rbox(.4,.42,.05,.024,r,0,.73,-.2,0,-.08),i.box(.05,.3,.03,a,0,.52,-.22),n()<.45&&!t.vacant){let o=Ze(n,["#5d718c","#8c6f63","#d6c7ad","#4b4a4f","#a7857f","#7c8c78"]);i.rbox(.45,.32,.085,.035,o,0,.81,-.205,0,-.08)}})}function Gd(i){let t={walls:{},fps:new tn,screens:{},fade:[]},e=tc(20261224),n=(R,V=i)=>(V.add(R),R),s=(R,V,G=.22)=>{let W=new Ue,Y=Dn.clone();Y.transparent=!0,V(W),n(W.mesh(Y)),t.fade.push({box:R,mat:Y,min:G})},r=xi(256,256,R=>{R.fillStyle="#d8d0c3",R.fillRect(0,0,256,256);for(let V=0;V<2600;V++)R.fillStyle=e()<.5?"rgba(255,250,240,.16)":"rgba(120,104,88,.09)",R.fillRect(e()*256,e()*256,2,2);R.fillStyle="rgba(120,104,88,.05)",R.fillRect(0,0,128,128),R.fillRect(128,128,128,128),R.strokeStyle="rgba(120,104,88,.22)",R.lineWidth=1.5,R.strokeRect(0,0,128,128),R.strokeRect(128,128,128,128)},[(kt.x1-kt.x0)/1.4,(kt.z1-kt.z0)/1.4]),a=n(new se(new Pn(kt.x1-kt.x0,kt.z1-kt.z0),new Ln({map:r,roughness:.92})));a.rotation.x=-Math.PI/2,a.position.set((kt.x0+kt.x1)/2,0,(kt.z0+kt.z1)/2),a.receiveShadow=!0;let o=new Ue;o.box(kt.x1-kt.x0+.5,.35,kt.z1-kt.z0+.5,"#cbbda6",(kt.x0+kt.x1)/2,-.18,(kt.z0+kt.z1)/2),n(o.mesh(Dn,!1,!1));let c=new Ue,l=new Pn(.52,.305);Tn.forEach((R,V)=>{let G=uy(c,l,R,V+1);G&&(t.screens[R.id]=G,n(G)),dy(c,R,V+1)});for(let R of li){let V=R.z1-R.z0>R.x1-R.x0,G=V?R.z1-R.z0:R.x1-R.x0,W=Math.round(G/1.02),Y=G/W;c.at((R.x0+R.x1)/2,0,(R.z0+R.z1)/2,V?Math.PI/2:0,()=>{c.box(G,ye-.09,.52,"#ece3d0",0,.06+(ye-.09)/2-.02,0),c.box(G-.06,.06,.46,"#8c8374",0,.03,0),c.rbox(G+.04,.045,.58,.012,"#fbf8f1",0,ye-.022,0);for(let Q=0;Q<W;Q++)for(let w of[.262,-.262]){let _=-G/2+(Q+.5)*Y;if((Q+(w>0?0:1))%3===0)for(let $=0;$<3;$++)c.box(Y-.03,.29,.012,"#f3ebda",_,.21+$*.305,w),c.box(.13,.026,.016,Qt.black,_,.28+$*.305,w);else for(let $ of[-1,1])c.box(Y/2-.02,.9,.012,"#f3ebda",_+$*Y/4,.515,w),c.box(.024,.12,.016,Qt.black,_+$*.045,.62,w)}})}{let R=(li[2].x0+li[2].x1)/2;_a(c,R,ye,-1.4,1.6),c.rbox(.3,.2,.36,.02,"#c9a77c",R,ye+.1,-4.9,.08);for(let V=0;V<6;V++)c.box(.24,.3,.05,Ze(e,iu),R,ye+.15,-3.5+V*.056);c.rbox(.24,.03,.32,.006,"#fdfcf7",R,ye+.02,-2.4,.2)}let h=[],f=(R,V,G,W,Y)=>{Vd(c,e,R,ye,V,G,W,"#cfc4ae"),c.box(.008,.42*G,.008,"#8aa06d",R,ye+.6*G,V-.05),h.push([R,ye+.86*G,V-.05,Y]);for(let Q=0;Q<9;Q++)c.ball(.026*G,"#eab53a",R+.2*G+Math.sin(Q)*.03,ye+(.3-Q*.026)*G,V+.13*G+Q%3*.03,[1,.7,1],0)},u=(li[0].z0+li[0].z1)/2;f(-1.15,u,1.25,oc[1],0),f(-.15,u,1.15,oc[2],1),f(-5.7,u,1.2,oc[1],1),c.at(0,0,u,0,()=>{c.rbox(1.95,.02,.62,.006,"#cdb294",1.85,ye+.012,0);for(let R of[-.31,.31])c.box(1.95,.34,.012,"#c5a987",1.85,ye-.16,R);for(let R=0;R<4;R++){let V=1.12+R*.48;c.cyl(.17,.15,.014,"#fffdf7",V,ye+.03,0,22);for(let G=0;G<6;G++){let W=G*1.047;R%2?c.rbox(.055,.045,.055,.016,G%2?"#f3c7d0":"#fdf3e2",V+Math.sin(W)*.09,ye+.06,Math.cos(W)*.09,W):(c.cyl(.03,.022,.07,"#eef3ef",V+Math.sin(W)*.09,ye+.07,Math.cos(W)*.09,12),c.ball(.024,G%2?"#f0a63a":"#d9574a",V+Math.sin(W)*.09,ye+.11,Math.cos(W)*.09,1,0))}}c.rbox(.5,.02,.3,.01,"#e8dcc6",-7.6,ye+.012,0);for(let R=0;R<5;R++)c.box(.05,.3,.24,Ze(e,["#8fa58c","#c98b6b","#e4d3b0","#a7a2b5"]),-8.6+R*.056,ye+.15,0);_a(c,-6.7,ye,0,1.6),c.rbox(.34,.2,.3,.02,"#c9a77c",-7.6,ye+.12,0)});let d=hi.x1-hi.x0,g=(hi.x0+hi.x1)/2;s(hi,R=>{R.box(d,1.8,.7,"#efe7d8",g,.9,u),R.box(d,.012,.7,"#c9b99f",g,1.806,u),R.box(d+.03,.09,.73,"#cfc3ad",g,.045,u),R.rbox(.09,.14,.02,.01,"#fdfbf5",g+.1,1.3,u+.36)});let x=new Ue;x.box(d,1.2,.7,"#efe7d8",g,2.41,u),n(x.mesh(Dn,!1),t.fps);let m=(R,V,G)=>V.at((R.x0+R.x1)/2,0,(R.z0+R.z1)/2,0,()=>G(R.x1-R.x0,R.z1-R.z0,R.h));Lc.forEach((R,V)=>m(R,c,(G,W,Y)=>{let[Q,w]=[["#a9b99f","#8fa286"],["#dcc7a6","#c4a987"]][V];c.rbox(G-.02,Y-.12,W-.02,.03,Q,0,(Y-.12)/2,0),c.rbox(G,.13,W,.035,w,0,Y-.065,0),c.rbox(G-.14,.06,.012,.005,"#5f5a52",0,Y-.07,W/2)})),s(Hr,R=>m(Hr,R,(V,G,W)=>{R.rbox(V,W,G-.03,.025,"#eef0ea",0,W/2,-.01);let Y=G/2-.025;R.box(V-.07,.32,.012,"#6a665f",0,.9,Y),R.box(V-.07,.02,.07,Qt.steel,0,.75,Y+.03);for(let[Q,w]of[[-.07,"#c4573a"],[.07,"#8fb8c9"]])R.box(.03,.05,.05,"#dcdad2",Q,1.01,Y+.025),R.box(.034,.018,.02,w,Q,1.045,Y+.04);R.cyl(.032,.028,.075,"#fbf7ee",-.07,.8,Y+.03,12),R.box(.2,.05,.008,"#a9bfa2",0,1.13,Y+.002),R.box(V-.05,.008,.006,"#c6cac0",0,.66,Y+.002)}),.05);let p=Mi.x1-Mi.x0,v=(Mi.x0+Mi.x1)/2,b=(Mi.z0+Mi.z1)/2;c.at(v,0,b,Math.PI,()=>{c.box(p,.86,.58,"#b9c4ae",0,.45,0),c.rbox(p+.02,.045,.62,.01,"#fbf7ee",0,.9,0);for(let R=0;R<4;R++){let V=(R-1.5)*p/4;c.box(p/4-.03,.72,.012,"#c5cfba",V,.46,-.295),c.box(.12,.014,.016,"#8a7f6d",V,.76,-.3)}c.rbox(.3,.38,.34,.03,"#46403b",-.05,1.11,.02),c.box(.22,.14,.03,"#d8d0c2",-.05,1.14,-.15),c.cyl(.035,.03,.07,"#fdfaf2",-.05,.97,-.17,14),c.cyl(.075,.09,.2,"#e9e2d4",.42,1.02,0,18),c.ball(.02,"#5c534a",.42,1.13,0);for(let R=0;R<5;R++)c.cyl(.036,.032,.08,Ze(e,["#e8b8a8","#a9bfa2","#fbf7ee","#c9d6e2"]),.75+R*.1,.965,R%2*.09,14);c.rbox(.56,.016,.4,.006,"#cfd3cd",-.85,.927,0),c.box(.46,.006,.3,"#8d948f",-.85,.935,0),c.cyl(.014,.014,.24,"#a9aeaa",-.85,1.05,.23,10),c.cyl(.012,.012,.17,"#a9aeaa",-.85,1.165,.15,10,Math.PI/2)}),s(Vr,R=>m(Vr,R,(V,G,W)=>{let Y=G/2;for(let Q of[-1,1])R.box(.03,W,G,"#ece3d0",Q*(V/2-.015),W/2,0);R.box(V,W,.015,"#e0d6c0",0,W/2,-Y+.008);for(let Q of[.06,.52,.96,W-.015])R.box(V,.03,G,"#fbf8f1",0,Q,0);for(let Q of[-1,1])R.box(V/2-.03,.4,.014,"#f3ebda",Q*(V/4-.005),.29,Y-.004),R.box(.024,.11,.016,Qt.black,Q*.05,.36,Y+.006);R.rbox(.54,.3,.36,.015,"#f7f3ea",-.06,.69,.02),R.box(.35,.2,.01,"#3f3b3a",-.12,.69,.202),R.box(.09,.2,.01,"#d8d0c2",.13,.69,.202),R.cyl(.15,.14,.19,"#8fb39a",-.19,1.07,.03,24),R.cyl(.157,.157,.02,"#e6e6df",-.19,1.175,.03,24),R.ball(.022,Qt.ink,-.19,1.2,.03);for(let Q of[-1,1])R.box(.03,.02,.07,Qt.ink,-.19+Q*.16,1.1,.03);R.cyl(.075,.095,.24,"#f3efe6",.2,1.095,.03,18),R.ball(.018,Qt.ink,.2,1.225,.03),R.box(.03,.17,.03,Qt.ink,.31,1.11,.03);for(let Q=0;Q<4;Q++)R.cyl(.05,.05,.13,["#c98b7b","#dcc7a6","#8fa58c","#a9a3b8"][Q],-.26+Q*.13,1.45,.02-Q%2*.05,14);R.box(V,.02,G-.06,"#fbf8f1",0,1.375,-.02)}),.05),s(Gr,R=>m(Gr,R,(V,G,W)=>{let Y=G/2-.02;R.rbox(V-.03,W,G-.04,.04,"#dfe5dc",0,W/2,0),R.box(V-.05,.012,.01,"#aeb8aa",0,1.15,Y);for(let Q of[1.38,.9])R.box(.02,.3,.03,"#98a294",-.28,Q,Y+.02);for(let[Q,w,_]of[[.1,1.5,"#c98b7b"],[.2,1.42,"#d9b48f"],[.02,1.38,"#8fa58c"]])R.box(.05,.05,.012,_,Q,w,Y);R.box(.13,.17,.006,"#fdfbf4",.18,.93,Y+.001)}),.05);let y=(R,V,G,W)=>{R.rbox(G,.22,.28,.012,"#d3b78f",V,.11,-.01,W),R.rbox(G+.012,.05,.292,.01,"#c4a87e",V,.2,-.01,W)},I=[R=>{y(R,-2.45,.42,.06),y(R,-1.97,.34,-.1),y(R,2.5,.46,-.04),_a(R,.5,0,0,1.5)},R=>y(R,.5,.36,.08),R=>_a(R,-.45,0,0,1.5),R=>{y(R,-1.35,.44,.05),y(R,1.1,.36,-.08)}];ka.forEach((R,V)=>s(R,G=>{let W=R.face?R.z1-R.z0:R.x1-R.x0,Y=R.face?R.x1-R.x0:R.z1-R.z0,Q=W/R.n,w=R.h,_=w*.44,N=Y/2,$=(w-_-.07)/2;G.at((R.x0+R.x1)/2,0,(R.z0+R.z1)/2,R.face,()=>{G.box(W-.04,.06,Y-.05,"#8c8374",0,.03,0),G.box(W,_-.06,Y-.03,"#ece3d0",0,(_+.06)/2,-.015),G.box(W,w-.06,.012,"#ece3d0",0,w/2+.03,-N+.006),G.box(W,w-_,.02,"#d3dfdc",0,(w+_)/2,-N+.022),G.rbox(W+.03,.045,Y+.02,.012,"#fbf8f1",0,w-.022,0),G.box(W,.025,Y-.03,"#f7f2e6",0,_+.012,-.015),G.box(W,.02,Y-.08,"#f7f2e6",0,_+.02+$,-.03);for(let et=0;et<=R.n;et++)G.box(.03,w-.06,Y-.02,"#f7f2e6",Math.max(-W/2+.015,Math.min(W/2-.015,-W/2+et*Q)),w/2+.02,-.01);for(let et=0;et<R.n;et++){let nt=-W/2+(et+.5)*Q;for(let bt of[-1,1])G.box(Q/2-.03,_-.12,.012,"#f3ebda",nt+bt*(Q/4-.004),_/2+.03,N-.024+(bt>0?.008:0)),G.box(.024,.11,.016,Qt.black,nt+bt*.05,_/2+.06,N-.014);G.box(.024,w-_-.05,.02,"#fbf8f1",nt,(w+_)/2-.01,N-.02);for(let bt=0;bt<2;bt++){let pt=nt-Q/2+.04,St=nt+Q/2-.05-(e()<.4?e()*.3:0);for(;pt<St;){let Ft=.045+e()*.025,ot=$*(.76+e()*.16);G.box(Ft-.006,ot,.24,Ze(e,iu),pt+Ft/2,_+.03+bt*$+ot/2,-.03),G.box(Ft*.5,.05,.004,"#fdfbf4",pt+Ft/2,_+.03+bt*$+ot*.62,.092),pt+=Ft}}}G.at(0,w,0,0,I[V])})},.05)),c.at((cs.x0+cs.x1)/2,0,(cs.z0+cs.z1)/2,0,()=>Bd(c,.66,.62,4)),c.at(Oa.x,ye,Oa.z,Math.PI/2,()=>Bd(c,.52,.44,1)),s(ui,R=>R.at((ui.x0+ui.x1)/2,0,(ui.z0+ui.z1)/2,0,()=>{let V=ui.z1-ui.z0,G=Math.round(V/1.1),W=V/G;for(let Y=0;Y<5;Y++)R.box(.36,.03,V,Qt.white,0,.06+Y*.46,0);for(let Y=0;Y<=G;Y++)R.box(.36,1.9,.03,Qt.white,0,.97,-V/2+Y*W);for(let Y=0;Y<4;Y++)for(let Q=0;Q<G;Q++){if(e()<.3)continue;let w=-V/2+.08+Q*W,_=3+(e()*9|0);for(let N=0;N<_;N++){let $=.05+e()*.03,et=.27+e()*.08;R.box(.24,et,$-.006,Ze(e,iu),-.02,.08+Y*.46+et/2,w+$/2),w+=$}}}));for(let R of Dc){let V=(R.x0+R.x1)/2,G=(R.z0+R.z1)/2;c.cyl(.2,.15,.36,"#efe6d5",V,.18,G,20);for(let W=0;W<16;W++){let Y=W*2.4,Q=.5+W%5*.17,w=.1+W%4*.05;c.cyl(.008,.01,Q,"#7a8f62",V+Math.sin(Y)*w*.5,.34+Q/2,G+Math.cos(Y)*w*.5,5,Math.cos(Y)*.22,0,-Math.sin(Y)*.22),c.add(new nn(.12,8,6),Ze(e,[Qt.green,Qt.greenD,"#95ab80"]),V+Math.sin(Y)*w*1.5,.36+Q,G+Math.cos(Y)*w*1.5,.5,Y,0,[.75,.16,1.25])}}s({x0:8.45,x1:9.5,z0:5.2,z1:6.2,h:2.2},R=>fy(R,e,(Bs.x0+Bs.x1)/2,(Bs.z0+Bs.z1)/2),.25);for(let[R,V,G,W]of[[...ly,.8,1.3],[We.x0+.44,(We.gate[0]+We.gate[1])/2,.56,.94]])c.rbox(G,.02,W,.01,"#a3b196",R,.012,V),c.rbox(G-.14,.022,W-.14,.01,"#b7c3aa",R,.013,V);n(c.mesh(Dn));let T=[["開幕誌慶","駿業興隆"],["開幕誌慶","大業日新"]].map(R=>new en({map:xi(160,128,V=>{V.fillStyle="#e08a72",V.fillRect(0,0,160,128),V.strokeStyle="#f7dcb4",V.lineWidth=3,V.strokeRect(7,7,146,114),V.fillStyle="#8c2318",V.font='700 32px "LXGW WenKai TC","DFKai-SB",serif',V.textAlign="center",V.fillText(R[0],80,54),V.fillText(R[1],80,98)})}));for(let[R,V,G,W]of h)for(let Y of[0,Math.PI]){let Q=n(new se(new Pn(.34,.27),T[W]));Q.position.set(R,V,G),Q.rotation.y=Y}let A=new Ue,P=new Ue;for(let R of Pc){let V=R.x1-R.x0,G=R.z1-R.z0,W=(R.x0+R.x1)/2,Y=(R.z0+R.z1)/2;A.rbox(Math.max(V,.018)-(V>G?.03:.02),Kn-.76,Math.max(G,.018)-(G>V?.03:.02),.009,"#ffffff",W,.76+(Kn-.76)/2,Y),P.box(V,.03,G,"#c9c5bc",W,.755,Y)}n(A.mesh(new Ln({color:"#c4dcd4",transparent:!0,opacity:.58,roughness:.35,vertexColors:!0,depthWrite:!1}),!1,!1)),n(P.mesh(Ud,!1));let S=kt.x0,M=kt.x1,C=kt.z0,B=kt.z1,H=kt.h,J=M-S,it=(S+M)/2,Z=(R,V)=>{let G=new tn,W=new Ue;V(W,G),G.add(W.mesh(Dn,!1)),n(G),t.walls[R]=G},at=new Ln({color:"#dceaf0",transparent:!0,opacity:.16,roughness:.1,depthWrite:!1}),j="#cfc3ad",ft="#bdb6a8";Z("n",R=>{R.box(J,H,.16,Qt.wall,it,H/2,C-.08),R.box(J,.09,.02,j,it,.045,C+.01),R.box(p,.62,.34,"#c5cfba",v,2.05,C+.17);for(let V=0;V<4;V++)R.box(p/4-.03,.56,.012,"#d2dac8",v+(V-1.5)*p/4,2.05,C+.345);R.rbox(1.12,1.1,.05,.02,"#cdb08a",-3.3,1.7,C+.02);for(let V=0;V<6;V++)R.box(.24,.3,.006,Ze(e,["#fdfbf4","#f7e6b5","#f2c7c1","#cfe0cf","#d5dcea"]),-3.63+V%3*.33,1.94-(V/3|0)*.46,C+.05,0,0,(e()-.5)*.16)});let dt=We.x0,z=We.z0,ht=dt-S,Rt=(S+dt)/2;Z("s",(R,V)=>{R.box(ht,.6,.16,Qt.wall,Rt,.3,B+.08),R.rbox(ht,.04,.26,.01,"#e2d8c4",Rt,.61,B+.03),R.box(ht,.32,.16,Qt.wall,Rt,H-.16,B+.08),R.box(ht,.08,.1,ft,Rt,2.12,B+.06),R.box(ht,.06,.1,ft,Rt,.66,B+.06);let G=[S,(hi.x0+hi.x1)/2,dt];for(let Y of G)R.box(.5,2.1,.3,Qt.wall,Y,1.66,B+.04);for(let Y=0;Y<2;Y++){let Q=G[Y],w=G[Y+1]-Q,_=Math.round(w/1.3);for(let N=1;N<_;N++)R.box(.09,2.05,.12,ft,Q+w*N/_,1.655,B+.06);for(let N=0;N<9;N++)R.box(.075,2.02,.02,N%2?"#8b857d":"#7b756d",Q+w-.33-N*.07,1.65,B-.03,.5)}let W=new se(new Pn(ht,2.06),at);W.rotation.y=Math.PI,W.position.set(Rt,1.68,B+.07),V.add(W)}),Z("w",(R,V)=>{let G=Ne.z-Ne.w/2,W=Ne.z+Ne.w/2,Y=Ne.h;R.box(.16,H,G-C,Qt.wall,S-.08,H/2,(C+G)/2),R.box(.16,H,B-W,Qt.wall,S-.08,H/2,(W+B)/2),R.box(.16,H-Y,Ne.w,Qt.wall,S-.08,(H+Y)/2,Ne.z),R.box(.02,.09,G-C,j,S+.01,.045,(C+G)/2),R.box(.02,.09,B-W,j,S+.01,.045,(W+B)/2),R.box(.02,Y,Ne.w,"#f0dcb4",S-.15,Y/2,Ne.z);for(let _ of[G,W])R.box(.2,Y+.03,.07,"#8f8a80",S-.05,Y/2,_);R.box(.24,.12,Ne.w+.6,"#8f8a80",S-.01,Y+.03,Ne.z+.23),R.box(.2,.02,Ne.w,"#a7a196",S-.05,.01,Ne.z);let Q=(_,N)=>{let $=Ne.w/2+.05;R.box(.03,Y-.05,$,"#cfe3e2",_,Y/2,N);for(let et of[-1,1])R.box(.045,Y-.04,.05,"#b9b3a7",_,Y/2,N+et*($/2-.02));for(let et of[.05,Y-.06])R.box(.045,.09,$,"#b9b3a7",_,et,N);R.box(.034,.16,$-.1,"#f6faf7",_,1.02,N)};Q(S-.085,G+Ne.w/4+.03),Q(S-.03,W-Ne.w/4+.3),R.cyl(.016,.016,.62,"#6f6a62",S+.02,1.1,Ne.z+.36,10);let w=new se(new ua(.09,28),new en({map:xi(96,96,_=>{_.fillStyle="#c4573a",_.fillRect(0,0,96,96),_.fillStyle="#fffaf0",_.font='700 58px "LXGW WenKai TC","DFKai-SB",serif',_.textAlign="center",_.textBaseline="middle",_.fillText("拉",48,51)})}));w.rotation.y=Math.PI/2,w.position.set(S+.012,1.42,Ne.z+.52),V.add(w)}),Z("e",(R,V)=>{R.box(.16,H,z-C,Qt.wall,M+.08,H/2,(C+z)/2),R.box(.02,.09,z-C,j,M-.01,.045,(C+z)/2),R.rbox(.05,1.1,2.1,.02,"#fdfcf8",M-.025,1.65,-3.65),R.box(.02,.04,2,"#b9b3a7",M-.06,1.1,-3.65);let G=new tn;G.position.set(M-.03,2.42,-.45),G.rotation.y=-Math.PI/2;let W=new Ue;W.cyl(.3,.3,.05,"#b98e62",0,0,0,32,Math.PI/2),W.cyl(.265,.265,.056,"#fdfaf2",0,0,.001,32,Math.PI/2);for(let Q=0;Q<12;Q++){let w=Q*Math.PI/6;W.box(.012,Q%3?.03:.05,.01,Qt.ink,Math.sin(w)*.225,Math.cos(w)*.225,.03,0,0,-w)}G.add(W.mesh(Dn,!1));let Y=(Q,w,_)=>{let N=new Ue;N.box(w,Q,.01,_,0,Q/2-.02,.036);let $=N.mesh(Dn,!1);return G.add($),$};t.clock=[Y(.14,.02,Qt.ink),Y(.21,.013,"#b5653c")],V.add(G)});let K=(R,V,G,W,Y,Q,w)=>{let _=new Ue,N=new Ue,$=2.22,et=H-.16;_.at(V,0,G,W,()=>{_.box(Y,.16,.16,Qt.wall,Y/2,H-.08,0),_.box(Y,.06,.11,ft,Y/2,et-.03,0),_.box(Y,.08,.12,ft,Y/2,$,0);for(let Ft of Q)_.box(.07,et,.11,ft,Ft,et/2,0);for(let[Ft,ot]of w?[[0,w[0]],[w[1],Y]]:[[0,Y]])_.box(ot-Ft,.09,.11,ft,(Ft+ot)/2,.045,0);if(w){let Ft=w[1]-w[0]+.06,ot=w[1]+Ft/2-.05;_.box(w[1]-w[0],.014,.12,"#a7a196",(w[0]+w[1])/2,.007,0);for(let gt of[-1,1])_.box(.055,$-.06,.035,"#a7a196",ot+gt*(Ft/2-.03),$/2,.075);for(let gt of[.05,$-.08])_.box(Ft,.08,.035,"#a7a196",ot,gt,.075);_.cyl(.014,.014,.5,"#6f6a62",ot-Ft/2+.03,1.08,.115,10)}for(let[Ft,ot]of w?[[Y-.12,-1]]:[[.12,1],[Y-.3,-1]])for(let gt=0;gt<6;gt++)_.cyl(.045,.055,et-.1,gt%2?"#f6efe2":"#ebe1cf",Ft+ot*gt*.075,et/2,.14+gt%2*.03,8);_.cyl(.014,.014,Y-.1,"#b98e62",Y/2,et-.02,.15,8,0,0,Math.PI/2)}),N.at(V,0,G,W,()=>{N.box(Y,et-$,.012,"#ffffff",Y/2,(et+$)/2,0);for(let[Ft,ot]of w?[[0,w[0]],[w[1],Y]]:[[0,Y]])N.box(ot-Ft,$,.012,"#ffffff",(Ft+ot)/2,$/2,0)});let nt=Dn.clone(),bt=at.clone();nt.transparent=!0;let pt=n(_.mesh(nt,!1)),St=n(N.mesh(bt,!1,!1));t.fade.push({box:R,mat:nt,min:0,pane:pt},{box:R,mat:bt,min:0,max:at.opacity,pane:St})},D=B-z,rt=M-dt;K(Os.w,dt,z,-Math.PI/2,D,[.03,We.gate[0]-z,We.gate[1]-z,2.6,3.5],We.gate.map(R=>R-z)),K(Os.n,M,z,Math.PI,rt,[.04,1.27,2.55,3.82]);let ct=xi(128,128,R=>{R.fillStyle="#c8b595",R.fillRect(0,0,128,128);for(let V=0;V<900;V++)R.fillStyle=e()<.5?"rgba(255,248,232,.14)":"rgba(104,82,56,.1)",R.fillRect(e()*128,e()*128,2,2);R.strokeStyle="rgba(96,76,52,.38)",R.lineWidth=2;for(let V of[0,64,128])R.beginPath(),R.moveTo(V,0),R.lineTo(V,128),R.moveTo(0,V),R.lineTo(128,V),R.stroke()},[rt/.85,D/.85]),wt=n(new se(new Pn(rt,D),new Ln({map:ct,roughness:.95})));wt.rotation.x=-Math.PI/2,wt.position.set(dt+rt/2,.004,z+D/2),wt.receiveShadow=!0;let Ot=(R,V,G,W,Y)=>Z(R,Q=>Q.at(V,0,G,W,()=>{let w=Math.round(Y/.15);Q.box(Y,.16,.16,"#e2d8c4",Y/2,.08,0),Q.box(Y,.03,.03,"#8f8a80",Y/2,.26,0),Q.rbox(Y,.05,.09,.015,"#b98e62",Y/2,1.1,0);for(let _=0;_<=w;_++)Q.box(_%10?.016:.04,.92,_%10?.016:.04,"#8f8a80",_*Y/w,.62,0)}));Ot("bs",dt,B+.06,0,rt),Ot("be",M+.06,z,-Math.PI/2,D),t.ceil=new en({color:"#f4eee3"});for(let[R,V,G]of[[S,dt,B],[dt,M,z]]){let W=new se(new Pn(V-R,G-C),t.ceil);W.rotation.x=Math.PI/2,W.position.set((R+V)/2,H,(C+G)/2),t.fps.add(W)}let Zt=t.lamp=new en({color:"#fffaf0",toneMapped:!1}),Me=new ua(.1,20),Kt=new _r(Me,Zt,60),Ae=new oe().makeRotationX(Math.PI/2),k=0;for(let R=0;R<10;R++)for(let V=0;V<6;V++){let G=S+1.1+R*2.05,W=C+1.1+V*2.1;G>dt&&W>z||(Ae.setPosition(G,H-.01,W),Kt.setMatrixAt(k++,Ae))}return Kt.count=k,t.fps.add(Kt),t.fps.visible=!1,n(t.fps),zd(t,e),n(t.out),t}var un=.2,Rs=["短髮","側分","鮑伯","長髮","丸子頭","馬尾","平頭","捲髮","油頭","刺蝟頭","中分","西裝頭","背頭","逗號瀏海","飛機頭","漸層推剪","蘑菇頭","狼尾頭","武士頭","地中海","光頭","爆炸頭","精靈短髮","鎖骨髮","齊瀏海","大波浪","羊毛捲","公主頭","高馬尾","雙馬尾","雙丸子","麻花辮","包頭","鯊魚夾"],Pv=Rs.length,py=[0,1,2,3,4,5,3,7],my=[6,1,8,0,9,10],Wd=[11,1,10,13,8,12,14,0,6,15,9,16,7,17,18,21,19,20],Xd=[3,24,25,23,2,27,5,28,4,32,33,29,30,31,26,7,22,0,1,10,16],Kd=i=>{let t=i?Wd:Xd;return[...t,...(i?Xd:Wd).filter(e=>!t.includes(e))]},Ma=["#4a3d38","#3d3634","#5f4d44","#75604f","#544540","#8b7462","#9d968d","#7d463f"],ba=["黑褐","黑色","棕色","栗色","深棕","奶茶","灰白","酒紅"],Cs=i=>{let t=7;for(let e of String(i))t=t*31+e.charCodeAt(0)>>>0;return t^t>>>5},Sa=(i,t)=>{let e=Cs(i),n=t?my:py;return{h:n[e%n.length],c:(e>>3)%(t?5:6)}},ce=Math.PI,jd=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),te=(i,t,e)=>(e=jd((e-i)/(t-i)),e*e*(3-2*e)),Qd=(i,t,e)=>new L(i,t,e),wr=(i,t,e)=>`#${new Dt(i).lerp(new Dt(t),e).getHexString()}`,Mn=(i,t)=>wr(i,t<0?"#1c1310":"#fff3e2",Math.abs(t)),Mt=(i,t,e=1)=>Qd(Math.sin(t)*Math.sin(i),Math.cos(t)*.96,Math.sin(t)*Math.cos(i)*.96).multiplyScalar(un*e),Ge=i=>t=>{t=Math.abs(t);let e=1;for(;e<i.length-1&&i[e][0]<t;)e++;return i[e-1][1]+(i[e][1]-i[e-1][1])*te(i[e-1][0],i[e][0],t)};function we(i,t,e,n,{rim:s=.24,from:r=null,fall:a=null,nu:o=64,nv:c=22}={}){let l=[],h=[],u=[];for(let g=0;g<=c;g++)u.push([1-(1-g/c)**1.5,1]);if(a!==null)for(let g=c-1;g>=c>>2;g-=2)u.push([1-(1-g/c)**1.5,0]);for(let[g,x]of u)for(let m=0;m<o;m++){let p=m/o*2*ce-ce,v=r?r(p):0,b=e(p),y=v+(b-v)*g,I=Math.sqrt(jd(Math.min(b-y,r?y-v:9)/s)),T=a===null?y:Math.min(y,1.52),A=Mt(p,T,1/un),P=n(A.x,A.y,A.z,p,y),S=x?.975+(P+.025)*I:.965,M=y-T,C=Mt(p,T,S);if(M>0){let B=a(M,p)+(x?0:-.03);C.x*=B,C.z*=B,C.y-=M*un}l.push(C.x,C.y,C.z)}for(let g=0;g<u.length-1;g++)for(let x=0;x<o;x++){let m=g*o+x,p=g*o+(x+1)%o;h.push(m,m+o,p,p,m+o,p+o)}let d=new Pe;if(d.setAttribute("position",new Jt(l,3)),d.setIndex(h),d.computeVertexNormals(),!r){let g=d.attributes.normal;for(let x=0;x<o;x++)g.setXYZ(x,0,1,0)}i.add(d,t)}function Ee(i,t,e,n,s=.55,r=14,a=8){let o=new ha(e.map(f=>Array.isArray(f)?Qd(...f):f)),c=[],l=[];for(let f=0;f<=r;f++){let u=f/r,d=o.getPoint(u),g=o.getTangent(u),x=u*(n.length-1),m=Math.min(n.length-2,x|0),p=n[m]+(n[m+1]-n[m])*te(0,1,x-m),v=d.clone().setY(d.y*.6);v.lengthSq()<1e-6&&v.set(0,0,1),v.addScaledVector(g,-v.dot(g)).normalize();let b=g.clone().cross(v);for(let y=0;y<a;y++){let I=y/a*2*ce,T=Math.cos(I)*p,A=Math.sin(I)*p*s;c.push(d.x+b.x*T+v.x*A,d.y+b.y*T+v.y*A,d.z+b.z*T+v.z*A)}}for(let f=0;f<r;f++)for(let u=0;u<a;u++){let d=f*a+u,g=f*a+(u+1)%a;l.push(d,g,d+a,g,g+a,d+a)}for(let[f,u]of[[0,0],[r,1]]){let d=o.getPoint(f/r),g=c.length/3,x=f*a;c.push(d.x,d.y,d.z);for(let m=0;m<a;m++){let p=x+m,v=x+(m+1)%a;l.push(g,...u?[p,v]:[v,p])}}let h=new Pe;h.setAttribute("position",new Jt(c,3)),h.setIndex(l),h.computeVertexNormals(),i.add(h,t)}var ts=i=>{i(1),i(-1)},_i=(i,t)=>Math.exp(-((i/t)**2)),Sr=Ge([[0,1],[.5,.98],[.92,1],[1.12,1.4],[1.24,1.8],[1.35,1.74],[1.46,1.42],[1.7,1.42],[1.9,1.95],[2.3,2.1],[ce,2.16]]),va=Ge([[0,.98],[.6,.99],[.95,1.12],[1.14,1.5],[1.24,1.74],[1.34,1.6],[1.47,1.4],[1.72,1.42],[1.95,1.9],[ce,2.06]]),cc=(i,t,e,n)=>(s,r,a)=>Math.sin(Math.atan2(s,r*-t+a*i)*e)*n,qd=(i,t,e,n=Sr)=>we(i,wr(t,e,.5),n,()=>.018,{rim:.1}),su=(i,t,e=1.17)=>ts(n=>{Ee(i,t,[Mt(n*.02,.62,1.08),Mt(n*.26,.9,e),Mt(n*.58,1.18,e),Mt(n*.8,1.52,e-.03),Mt(n*.9,1.86,e-.07)],[.02,.045,.05,.036,0],.5)}),Yd={11(i,t){we(i,t,n=>Sr(n)-.05*_i(n-.38,.12),(n,s,r)=>{let a=te(.25,.85,s),o=te(.36+.06,.36-.3,n);return .055+a*.1+o*te(.1,.75,r)*a*.1-.1*_i(n-.36,.05)*te(-.5,0,r)*te(.4,.7,s)+Math.sin((r*1.1+n*.5)*17)*.009*a*o},{nu:84,nv:26})},12(i,t){we(i,t,e=>Sr(e)-.05+.07*_i(e,.16),(e,n,s)=>.05+te(.15,.95,n)*.1*te(1,.35,s)+Math.sin(e*25)*.011*te(.2,.6,n),{nu:90,nv:26})},13(i,t){we(i,t,Sr,(e,n,s)=>.06+te(.25,.85,n)*.12-.05*_i(e-.24,.05)*te(0,.3,s),{nu:72}),Ee(i,t,[Mt(.26,.55,1.1),Mt(-.02,.8,1.22),Mt(-.26,1.06,1.22),Mt(-.36,1.27,1.15),Mt(-.22,1.4,1.08)],[.03,.062,.056,.036,0],.5),Ee(i,t,[Mt(.2,.48,1.1),Mt(-.3,.72,1.22),Mt(-.62,1,1.19),Mt(-.78,1.24,1.12),Mt(-.72,1.42,1.05)],[.03,.062,.055,.036,0],.5),Ee(i,t,[Mt(.24,.55,1.1),Mt(.48,.78,1.18),Mt(.72,1.04,1.14),Mt(.86,1.3,1.05)],[.03,.055,.045,0],.5)},14(i,t){we(i,t,Sr,(e,n,s)=>.04+te(.35,.8,n)*.13,{nu:72});for(let e of[-.62,-.31,0,.31,.62])Ee(i,t,[Mt(e,1,1.02),Mt(e*.96,.86,1.3-Math.abs(e)*.12),Mt(e*.95,.58,1.45-Math.abs(e)*.12),Mt(e*1.05,.26,1.33),Mt(ce-e*.6,.18,1.14)],[.03,.05,.055,.05,0],.62)},15(i,t,e){qd(i,t,e),we(i,t,Ge([[0,1.05],[.6,1.02],[1,.94],[1.57,.98],[2.4,1.1],[ce,1.2]]),(n,s,r,a,o)=>.15+Math.sin(a*11)*.012*te(.3,.9,o),{rim:.2,nu:72});for(let n=0;n<7;n++){let s=-.66+n*.22,r=n%2?.05:-.04;Ee(i,t,[Mt(s,.72,1.12),Mt(s,.98,1.18),Mt(s+r,1.2,1.07)],[.03,.036,0],.55,8)}},16(i,t,e,n){we(i,n?wr(t,e,.25):t,n?Sr:Ge([[0,1],[1,1.3],[1.15,1.9],[1.35,1.8],[1.48,1.45],[1.72,1.45],[1.9,2],[ce,2.16]]),()=>.03,{rim:.1}),we(i,t,Ge([[0,1.3],[.7,1.33],[1.2,1.5],[1.7,1.6],[2.4,1.74],[ce,1.8]]),(s,r,a,o,c)=>.13+.06*te(.5,1.3,c)+Math.sin(o*24)*.005*te(.4,1,c),{rim:.13,nu:96})},17(i,t){we(i,t,Ge([[0,1.05],[.6,1.05],[.95,1.15],[1.12,1.6],[1.26,1.9],[1.42,1.6],[1.7,1.6],[1.95,2.2],[ce,2.3]]),(e,n,s,r)=>.08+te(.2,.85,n)*.12+Math.sin(r*9)*.012);for(let[e,n]of[[-.62,-.1],[-.34,-.1],[-.06,-.08],[.24,.08],[.54,.12]])Ee(i,t,[Mt(e*.6,.55,1.14),Mt(e,.9,1.21),Mt(e+n,1.18,1.14),Mt(e+n*2,1.36,1.05)],[.03,.05,.036,0],.5,10);for(let e=-3;e<=3;e++){let n=ce+e*.36,s=Math.sin(n),r=Math.cos(n);Ee(i,t,[Mt(n,1.12,1),Mt(n,1.75,1.14),[s*.185,-.17,r*.185],[s*.21,-.27+Math.abs(e)*.018,r*.235]],[.03,.055,.042,0],.5,12)}},18(i,t,e){qd(i,t,e),we(i,t,Ge([[0,.98],[.7,.94],[1.3,.95],[2.2,1.06],[ce,1.14]]),(n,s,r)=>.07+cc(.9,-.44,15,.012)(n,s,r),{rim:.14,nu:90}),i.ball(.062,t,0,.226,-.1,[1,.95,1],3),i.add(new ln(.036,.013,8,18),Mn(t,-.35),0,.193,-.085,ce/2-.42),Ee(i,t,[[0,.25,-.1],[.03,.3,-.12],[.05,.3,-.16]],[.024,.016,0],.7,8)},19(i,t,e){we(i,t,Ge([[0,1.25],[.98,1.25],[1.12,1.5],[1.24,1.8],[1.35,1.74],[1.46,1.42],[1.7,1.42],[1.9,1.95],[ce,2.14]]),(n,s,r,a)=>.1+Math.sin(a*16)*.008,{from:Ge([[0,1.25],[.98,1.25],[1.3,1.08],[ce,1]]),rim:.2,nu:80});for(let[n,s]of[[.09,0],[.045,1],[0,.4]]){let r=Math.sqrt(1-(n/un)**2)*un*1.012;Ee(i,t,[[r*.92,r*.42,n],[r*.55,r*.82,n+.01],[-.02,r*.97,n+.02],[-r*.6,r*.78,n+.015-s*.01]],[.007,.008,.007,.002],.6,16,5)}Jd(i,e)},20(i,t,e){Jd(i,e)},21(i,t){we(i,t,Ge([[0,1],[.7,1.05],[1,1.55],[1.2,1.95],[ce,2.15]]),()=>.36,{rim:.5});for(let e=0;e<130;e++){let n=1-(e+.5)/130*1.62,s=e*2.39996,r=Math.sqrt(Math.max(0,1-n*n)),a=Math.cos(s)*r,o=Math.sin(s)*r;a>.3&&n<.48&&Math.abs(o)<.86||n<-.35&&a>-.1||i.ball(.05,e%3?t:Mn(t,.05),o*.272,n*.262+.012,a*.262,1,1)}},22(i,t){we(i,t,Ge([[0,1.05],[.5,1.05],[.9,1.15],[1.12,1.62],[1.24,1.98],[1.35,1.8],[1.47,1.46],[1.72,1.46],[1.9,1.95],[2.5,2.15],[ce,2.26]]),(e,n,s)=>.075+te(.1,.9,n)*.09-.05*_i(e-.34,.05)*te(.1,.4,s),{nu:72});for(let[e,n]of[[-.86,1.36],[-.56,1.34],[-.26,1.27],[.04,1.16]])Ee(i,t,[Mt(.34,.52,1.09),Mt(.3+e*.35,.78,1.18),Mt(e+.12,1.02,1.18),Mt(e-.1,n,1.05)],[.026,.05,.048,0],.5,12);Ee(i,t,[Mt(.36,.52,1.09),Mt(.58,.8,1.16),Mt(.8,1.08,1.12),Mt(.94,1.4,1.04)],[.026,.05,.04,0],.5,12)},23(i,t){we(i,t,Ge([[0,1],[.36,1.02],[.66,1.3],[.9,2.86],[ce,2.95]]),(e,n,s,r)=>.09+Math.sin(r*15)*.007-.04*_i(e,.05)*te(-.2,.3,s),{fall:e=>1-.1*te(0,.8,e)+.42*Math.max(0,e-.78)**1.5,rim:.16,nu:96,nv:30}),su(i,t)},24(i,t){we(i,t,Ge([[0,1.31],[.66,1.33],[.8,1.42],[.93,3.3],[1.16,3.2],[1.42,2.74],[1.75,2.74],[2.1,3.5],[ce,3.62]]),(e,n,s,r,a)=>.09+Math.sin(r*28)*.006*te(.4,1,a),{fall:e=>1-.05*te(0,2,e),rim:.1,nu:112,nv:34})},25(i,t){we(i,Mn(t,-.12),Ge([[0,1],[.6,1.1],[.84,2.6],[1.4,2.7],[2,3],[ce,3.05]]),()=>.05,{fall:()=>1,rim:.1}),we(i,t,Ge([[0,1],[.46,1.04],[.7,1.4],[.86,2],[ce,2.3]]),(e,n,s)=>.1+.05*te(.2,.9,n)-.05*_i(e-.26,.05)*te(-.1,.4,s),{nu:72});for(let e=-7;e<=7;e++){let n=ce+e*.335,s=Math.abs(e),r=Math.sign(e)||1,a=Math.sin(n),o=Math.cos(n),c=s>5?1.06:1,l=(h,f,u)=>[a*un*f*c+o*u*r,h,o*un*f*.96*c-a*u*r];Ee(i,e%2?t:Mn(t,.05),[Mt(n,s>6?.95:1.15,1.1),l(-.02,1.13,.02),l(-.13,1.08,-.026),l(-.24,1.2,.028),l(-.34+s*.004,1.04,-.03)],[.045,.062,.066,.06,.004],.62,18)}Ee(i,t,[Mt(.26,.55,1.1),Mt(-.12,.76,1.23),Mt(-.55,1.05,1.22),Mt(-.86,1.42,1.17)],[.03,.062,.055,.03],.5),Ee(i,t,[Mt(.28,.55,1.1),Mt(.55,.8,1.2),Mt(.8,1.12,1.18),Mt(.94,1.5,1.15)],[.03,.055,.05,.03],.5)},26(i,t){we(i,t,Ge([[0,1.05],[.6,1.1],[.9,1.7],[1.05,2.4],[ce,2.75]]),()=>.13,{fall:()=>1.04,rim:.2});for(let e=0;e<150;e++){let n=1.02-e/150*2.05,s=e*2.39996,r=n>0?Math.sqrt(Math.max(0,1-n*n)):1+.12*te(0,-.8,n),a=Math.cos(s)*r,o=Math.sin(s)*r;a>.52&&n<.42||n<-.4&&a>.42||i.ball(.04,e%3?t:Mn(t,.06),o*.226,n*.226+.006,a*.22,1,1)}},27(i,t){we(i,t,Ge([[0,.98],[.5,1],[.8,1.2],[.98,3.1],[1.16,3.04],[1.42,2.72],[1.75,2.72],[2.1,3.36],[ce,3.5]]),(e,n,s,r,a)=>.07+Math.sin(r*22)*.006*te(1,1.5,a),{fall:e=>1-.04*e,rim:.12,nu:100,nv:32}),ts(e=>{for(let[n,s]of[[.12,.72],[.5,.94]])Ee(i,t,[Mt(e*n,s,1.06),Mt(e*(n+.62),s+.04,1.15),Mt(e*(n+1.45),s+.12,1.17),Mt(e*2.55,1.12,1.15),Mt(ce,1.22,1.11)],[.024,.045,.045,.036,.02],.5,18);Ee(i,t,[Mt(e*.62,.95,1.05),Mt(e*.86,1.3,1.13),Mt(e*.92,1.75,1.1),[e*.15,-.16,.115]],[.012,.024,.02,0],.6)}),Zd(i,0,.066,-.236,1,"#c98f8a")},28(i,t){we(i,t,va,(e,n,s)=>.06+.03*te(.3,.9,n)+cc(.72,-.69,24,.009)(e,n,s),{nu:100,nv:28});for(let e of[-1,0,1])Ee(i,e?Mn(t,.05):t,[[e*.012,.15,-.165],[e*.03,.235,-.265],[e*.046,.15,-.352],[e*.05,-.03,-.355],[e*.03,-.2+Math.abs(e)*.04,-.3]],[.03,.055,.066,.056,0],.85,20,10);i.add(new ln(.036,.015,8,20),"#c98f8a",0,.172,-.182,.8),gy(i,t)},29(i,t){we(i,t,va,(e,n,s)=>.07-.05*_i(e,.045)*te(-1,-.6,n+s*0)+.02*te(.3,.9,n),{nu:80}),$d(i,t),ts(e=>{i.add(new ln(.03,.013,8,18),"#8fa58c",e*.196,.098,-.05,0,ce/2,0);for(let n of[-1,1])Ee(i,n>0?t:Mn(t,.05),[[e*.19,.1,-.05+n*.01],[e*.285,.1,-.05+n*.022],[e*.325,-.05,-.04+n*.03],[e*.292,-.26+n*.02,-.01+n*.02]],[.026,.05,.056,0],.8,18)})},30(i,t){we(i,t,va,(e,n)=>.07+.02*te(.3,.9,n),{nu:80}),$d(i,t),ts(e=>{i.ball(.07,t,e*.142,.2,-.03,[1,.95,1],3),i.add(new ln(.05,.02,8,22),Mn(t,.06),e*.15,.212,-.03,ce/2,e*-.62,0),i.add(new ln(.047,.012,8,20),"#d9a395",e*.112,.158,-.026,ce/2,e*-.62,0)})},31(i,t){we(i,t,Ge([[0,.98],[.5,1.02],[.9,1.3],[1.1,1.72],[1.5,1.9],[2,2.05],[ce,2.05]]),(e,n,s)=>.08-.055*_i(e,.045)+Math.sin(s*22)*.006*te(.1,.4,Math.abs(e)),{nu:88}),ts(e=>{for(let n=0;n<8;n++){let s=n/7,r=e*(.186-s*.05),a=-.06-s*.31,o=.05+Math.min(1,s*2)*.085,c=.036-s*.009;for(let l of[-1,1])i.add(new nn(c,12,9),(n+(l>0))%2?t:Mn(t,.07),r+l*c*.42,a-(l>0?.02:0),o,0,0,l*.62,[.72,1.12,.8])}i.ball(.02,"#c98f8a",e*.134,-.392,.135,[1.1,.8,1.1],2),Ee(i,t,[[e*.134,-.39,.135],[e*.132,-.425,.137],[e*.13,-.46,.133]],[.014,.024,0],.8,8)}),su(i,t,1.14)},32(i,t){we(i,t,va,(e,n,s)=>.06+.03*te(.3,.9,n)+cc(-.02,-1,26,.008)(e,n,s)-.05*_i(e-.3,.045)*te(.05,.4,s),{nu:100,nv:28}),i.ball(.08,t,0,-.02,-.245,[1.08,1,.8],3),i.add(new ln(.052,.026,10,26),Mn(t,.06),0,-.02,-.276,.05),i.ball(.03,Mn(t,-.12),0,-.02,-.29,[1,1,.6],2),Zd(i,0,.056,-.232,.62,"#5d6b86")},33(i,t){we(i,t,va,(n,s,r)=>.075+.04*te(.2,.9,s)+cc(.3,-.95,16,.012)(n,s,r),{nu:88,nv:26}),su(i,t),Ee(i,t,[Mt(ce,1.95,1.04),[0,-.06,-.235],[.01,.06,-.262],[0,.17,-.205]],[.03,.062,.07,.05],.7,16,12);for(let[n,s,r]of[[-.075,.27,-.15],[-.03,.31,-.17],[.025,.315,-.175],[.075,.275,-.15],[.1,.22,-.16]])Ee(i,t,[[n*.2,.14,-.215],[n*.6,(s+.17)/2+.02,-.225],[n,s,r]],[.024,.026,0],.6,10);let e="#b9835a";ts(n=>{i.at(0,0,0,0,()=>{i.rbox(.03,.15,.032,.014,e,n*.045,.05,-.31,0,0,n*.1);for(let s=0;s<5;s++)Ee(i,e,[[n*.045,.108-s*.03,-.31],[n*.088,.108-s*.03,-.282],[n*.094,.108-s*.03,-.232]],[.0085,.0085,.004],1,7,6)})}),i.cyl(.012,.012,.1,Mn(e,-.2),0,.05,-.312,10)}},$d=(i,t)=>{for(let[e,n]of[[-.62,-.05],[-.37,-.03],[-.12,0],[.13,0],[.38,.03],[.62,.05]])Ee(i,t,[Mt(e*.5,.45,1.09),Mt(e*.9,.82,1.18),Mt(e,1.12,1.16),Mt(e+n,1.34,1.05)],[.026,.05,.044,.004],.5,12)},gy=(i,t)=>ts(e=>Ee(i,t,[Mt(e*.72,.95,1.04),Mt(e*.95,1.25,1.1),Mt(e*1.02,1.62,1.08),Mt(e*.98,1.98,1.03)],[.008,.02,.016,0],.55));function Zd(i,t,e,n,s,r){ts(a=>{i.add(new gi(.042*s,.085*s,14),r,t+a*.045*s,e,n,0,0,a*ce/2,[1,1,.5]),i.box(.022*s,.085*s,.008*s,Mn(r,-.12),t+a*.022*s,e-.05*s,n-.002,0,0,a*.32)}),i.ball(.019*s,Mn(r,-.12),t,e,n-.006*s,[.9,1.1,.9],2)}function Jd(i,t){i.at(0,0,0,-.42,()=>i.add(new nn(.036,16,10),wr(t,"#ffffff",.5),0,Math.cos(.62)*un*.955,Math.sin(.62)*un*.965,.62,0,0,[1.3,.14,.75]))}function xy(i,t,e,n){let s=un,r=n&&e0(t),a=(u,d,g,x,m,p)=>{let v=new nn(1,30,16,d,g,0,x),b=v.attributes.position,y=v.attributes.uv;for(let I=0;I<b.count;I++){let T=y.getX(I),A=p?9:Math.min(T,1-T)*g/.42,P=y.getY(I)*x/.34,S=Math.sqrt(Math.max(0,Math.min(1,A,P))),M=s*(.97+(u-.97)*S);b.setXYZ(I,b.getX(I)*M,b.getY(I)*M,b.getZ(I)*M)}v.computeVertexNormals(),i.add(v,e,0,0,0,m)},o=(u,d,g,x,m,p=0)=>a(u/s,0,Math.PI*2,m,p,!0),c=(u,d,g)=>a(d,Math.PI/2+g,Math.PI*2-g*2,u,0),l=(u,d=1.08,g=.9)=>{r?(c(1.66,Math.min(d,1.065),1.16),c(2.06,1.045,1.86)):c(u,d,g)},h=(u,d=.05,g=0)=>{for(let x of[-1,1])i.ball(d,e,x*.163,.045-u*.5+g,.112,[.62,1+u*9,.85],2)},f=u=>{for(let[d,g,x,m,p,v,b]of u)i.add(new nn(m,14,10),e,d,g,x,0,d*3.2,b||0,[p,v,.5])};if(t===6){o(s*1.055,0,7,0,1.12,-.12),l(2,1.05,1.1);return}if(o(s*1.085,0,7,0,1.2,0),t===0&&(l(2.05),f([[-.09,.115,.15,.062,1.2,.75,.25],[0,.118,.172,.062,1.2,.75],[.09,.115,.15,.062,1.2,.75,-.25]])),t===1&&(l(2.05),f([[.06,.125,.155,.098,1.2,.62,-.3],[-.11,.118,.138,.066,.95,.85,.5]])),t===2&&(l(2.35,1.1,.86),h(.13,.058),f([[-.095,.1,.152,.062,1.1,.95],[0,.1,.176,.066,1.15,.95],[.095,.1,.152,.062,1.1,.95]])),t===3&&(l(2.3,1.1,.86),i.ball(.185,e,0,-.17,-.085,[1.04,1.25,.62],3),h(.19,.056),f([[.078,.122,.152,.086,1.15,.72,-.4],[-.09,.12,.148,.076,1.1,.78,.45]])),t===4&&(l(2.05),i.ball(.095,e,0,.222,-.05,1,3),i.add(new ln(.052,.016,8,18),"#d9a395",0,.172,-.04,1.35),f([[.07,.135,.15,.08,1.2,.5,-.35],[-.07,.135,.15,.08,1.2,.5,.35]])),t===5&&(l(2.05),i.ball(.05,e,0,.09,-.225,1,2),i.ball(.085,e,0,-.06,-.275,[.75,1.9,.7],3),i.ball(.024,"#8fa58c",0,.09,-.212,[1.6,1.6,1],2),f([[-.1,.112,.146,.058,1.1,.8,.2],[-.03,.115,.17,.056,1.1,.8],[.045,.115,.17,.056,1.1,.8],[.11,.112,.142,.056,1.1,.8,-.2]])),t===8&&(l(2.05),i.add(new nn(.13,22,14),e,0,.128,.052,-.4,0,0,[1.18,.62,1.12]),i.add(new nn(.075,18,12),e,.02,.176,.118,-.35,0,-.1,[1.5,.66,.85])),t===9){l(2.05);for(let[u,d,g]of[[-.3,.6,.72],[.02,.64,.78],[.34,.6,.7],[-.5,.78,.26],[-.14,.92,.36],[.2,.92,.34],[.52,.78,.24],[-.28,.92,-.16],[.08,.98,-.1],[.4,.88,-.2],[0,.82,-.55]]){let x=Math.hypot(u,d,g),m=.212/x;i.add(new gi(.066,.092,12),e,u*m,d*m,g*m,Math.atan2(g*.8,d),0,-Math.asin(u/x))}}if(t===10&&(l(2.1),f([[.088,.122,.142,.078,1.3,.68,-.62],[-.088,.122,.142,.078,1.3,.68,.62]])),t===7){l(2.1,1.05);for(let u=0;u<40;u++){let d=u/40,g=u*2.4,x=1-d*1.4,m=Math.sqrt(Math.max(0,1-x*x)),p=Math.cos(g)*m,v=Math.sin(g)*m;p>.42&&x<.5||i.ball(.054,e,v*.198,x*.198+.01,p*.198,1,1)}}}var t0=(i,t)=>i>10?[16,21,23,24,25,26,27,31].includes(i)&&!(t&&i===16):i!==6&&!(t&&e0(i)),e0=i=>i<2||i===6||i>7,n0=(i,t,e,n,s)=>Yd[t]?Yd[t](i,e,s,n):xy(i,t,e,n);var hc="#59627a",i0="#6d7690",Er="#343b4b",r0="#4b5367",Tr="#fdfbf5",ru="#b98a84",uc="#c8a96c",s0="#8c4a4b",lc=(i,t,e)=>(e=Math.max(0,Math.min(1,(e-i)/(t-i))),e*e*(3-2*e)),Is=(i,t,e)=>i+(t-i)*e,_y=[[-.095,.17,.143],[-.03,.167,.139],[.05,.157,.131],[.12,.153,.129],[.2,.162,.132],[.27,.172,.127],[.315,.172,.112],[.345,.145,.092],[.372,.092,.076],[.385,.062,.062]],yy=[[-.095,.166,.141],[-.03,.158,.136],[.05,.142,.126],[.12,.136,.122],[.2,.146,.13],[.27,.155,.123],[.315,.154,.108],[.345,.128,.088],[.372,.086,.073],[.385,.06,.06]],au=(i,t)=>{let e=new Pe;return e.setAttribute("position",new Jt(i,3)),e.setIndex(t),e.computeVertexNormals(),e},Ar=(i,t)=>{let e=1;for(;e<i.length-1&&i[e][0]<t;)e++;let n=i[e-1],s=i[e],r=Math.max(0,Math.min(1,(t-n[0])/(s[0]-n[0])));return[Is(n[1],s[1],r),Is(n[2],s[2],r)]};function fc(i,t=()=>1,e=36){let n=[],s=[];for(let[r,a,o,c=0]of i)for(let l=0;l<e;l++){let h=l/e*2*Math.PI,f=t(h);n.push(Math.sin(h)*a*f,r,Math.cos(h)*o*f+c)}for(let r=0;r<i.length-1;r++)for(let a=0;a<e;a++){let o=r*e+a,c=r*e+(a+1)%e;s.push(o,c,o+e,c,c+e,o+e)}return au(n,s)}function Gn(i,t,e,n,s,r,a,o,c=12,l=.0015){let h=[0,.1,.5,.9,1],f=[],u=[],d=h.length;for(let g=0;g<=c;g++){let x=Is(n,s,g/c),[m,p]=Ar(e,x),v=r(x),b=a(x);h.forEach((y,I)=>{let T=Math.max(-m*.97,Math.min(m*.97,Is(v,b,y))),A=p*Math.sqrt(1-(T/m)**2),P=Math.hypot(T/m/m,A/p/p),S=l+(I%(d-1)&&g%c?o:0);f.push(T+T/m/m/P*S,x,A+A/p/p/P*S)})}for(let g=0;g<c;g++)for(let x=0;x<d-1;x++){let m=g*d+x;u.push(m,m+1,m+d,m+1,m+d+1,m+d)}i.add(au(f,u),t)}function vy(i,t,e,n,s,r,a=22){let o=[],c=[],l=[[n,0],[n+.004,r],[(n+s)/2,r],[s-.003,r*.9],[s,0]],h=a+1;for(let[f,u]of l){let[d,g]=Ar(e,f);for(let x=0;x<=a;x++){let m=Math.PI*(.44+1.12*x/a);o.push(Math.sin(m)*(d+.001+u),f,Math.cos(m)*(g+.001+u))}}for(let f=0;f<l.length-1;f++)for(let u=0;u<a;u++){let d=f*h+u;c.push(d,d+1,d+h,d+1,d+h+1,d+h)}i.add(au(o,c),t)}function a0(i,t){let e=t?_y:yy,n=.16,s=.372,r=o=>(t?.05:.054)*Math.max(0,(o-n)/(.355-n))**.85;i.add(fc(e),hc);for(let o of[1,-1])i.sph(.0505,hc,o*(t?.168:.15),.302,0,1,18,12);Gn(i,Tr,e,n,s,o=>-r(o)-.004,r,.002,14);let a=o=>o<.276?Is(.005,t?.056:.05,Math.max(0,(o-n)/(.276-n))**.75):o<.286?.018:Is(.038,.026,lc(.29,s,o));for(let o of[1,-1]){let c=h=>o*(r(h)-.002),l=h=>o*(r(h)+a(h));Gn(i,i0,e,n-.004,s,o>0?c:l,o>0?l:c,.0095,30)}Gn(i,Er,e,-.094,n,()=>-.001,()=>.005,.0018,10);for(let o of t?[n-.012,n-.082]:[n-.014])i.cyl(.0085,.0085,.006,uc,.013,o,Ar(e,o)[1]+.003,12,Math.PI/2);for(let o of[1,-1])Gn(i,Er,e,.004,.026,()=>o*.104-.026,()=>o*.104+.026,.004,3);if(t){let o=l=>Math.min(r(l)-.001,Is(.026,.0135,lc(.17,.33,l)));Gn(i,s0,e,n+.004,.332,l=>-o(l),o,.0065,12);for(let l of[.212,.252,.292])Gn(i,"#c79a8c",e,l,l+.007,h=>-o(h)*.94,h=>o(h)*.94,.0075,2,.004);let[,c]=Ar(e,.336);i.add(new cn(.021,.0135,.03,4,1,!1,Math.PI/4),s0,0,.342,c+.002,-.5,0,0,[1,1,.75]);for(let l of[1,-1])i.rbox(.06,.03,.014,.006,Tr,l*.041,.352,.086,l*.5,-.78,l*-.5);Gn(i,Tr,e,.226,.25,l=>.084+(l-.226)*.1,l=>.118-(l-.226)*.75,.006,3),Gn(i,Er,e,.217,.227,()=>.08,()=>.121,.0045,2)}else{for(let d of[1,-1])i.rbox(.05,.03,.014,.006,Tr,d*.04,.36,.07,d*.55,-.85,d*-.4);let[,o]=Ar(e,.33);i.ball(.015,ru,0,.336,o+.008,[1,1.1,.8],2);for(let d of[1,-1])i.sph(.026,ru,d*.031,.342,o+.003,[1.25,.72,.5],16,10),Gn(i,ru,e,d>0?.222:.24,.33,g=>d*.009-.011+(g-.33)*d*-.12,g=>d*.009+.011+(g-.33)*d*-.12,.007,8);let c=.08,l=.252,[h,f]=Ar(e,l),u=f*Math.sqrt(1-(c/h)**2)+.012;i.ball(.0125,uc,c,l,u,[1,1,.6],2);for(let d=0;d<5;d++)i.ball(.0075,"#f6efe2",c+Math.cos(d*1.2566)*.0145,l+Math.sin(d*1.2566)*.0145,u-.002,[1,1,.6],1)}vy(i,i0,e,.334,.376,.007),i.at(0,0,0,Math.PI,()=>{Gn(i,Er,e,-.095,.34,()=>-.0022,()=>.0022,.0012,22);for(let o of[1,-1]){let c=l=>o*(.062+.05*lc(.13,.31,l)+.018*lc(.13,-.09,l));Gn(i,Er,e,0,.312,l=>c(l)-.0018,l=>c(l)+.0018,.001,18),Gn(i,Er,e,-.095,.004,l=>c(l)-.0042,l=>c(l)+.0042,.0016,6)}}),i.cyl(.058,.066,.05,Tr,0,.384,0,18)}var o0=i=>{i.add(new on(.0495,.13,5,14),hc,0,-.08,0)};function c0(i,t,e){i.add(fc([[-.13,.0475,.0475],[-.1,.047,.047],[-.03,.045,.045],[.02,.042,.042],[.045,.024,.024]],void 0,16),hc),i.cyl(.0445,.0445,.022,Tr,0,-.133,0,16);for(let n=0;n<3;n++)i.ball(.0055,uc,0,-.112+n*.016,-.046,1,1);i.ball(.046,t,0,-.17,0,1,2),e&&(i.cyl(.042,.042,.012,uc,0,-.149,0,18),i.cyl(.015,.015,.01,"#fdf8ea",.044,-.15,0,14,0,0,Math.PI/2))}var l0=i=>1+.07*Math.exp(-((Math.min(i,2*Math.PI-i)/.2)**2))+.04*Math.exp(-(((i-Math.PI)/.2)**2)),h0=i=>{i.add(fc([[-.305,.036,.038],[-.285,.054,.056],[-.262,.0595,.0615],[-.2,.0625,.0655],[-.05,.072,.074],[.02,.066,.07],[.06,.03,.035]],l0,28),r0)};function u0(i,t){i.add(fc([[-.262,.055,.064,.004],[-.2,.054,.06],[-.08,.0565,.0592],[0,.0588,.0608],[.018,.0565,.0585],[.045,.034,.036]],l0,28),r0);let e=t?"#3a251c":"#2a2430";i.rbox(.082,.05,.13,.024,e,0,-.287,.02),i.sph(.045,e,0,-.298,.088,[.92,t?.62:.5,1.15],16,10),i.rbox(.086,.016,t?.2:.12,.008,"#1d1512",0,t?-.314:-.315,t?.038:.078),t?i.rbox(.05,.006,.05,.003,"#5a3d30",0,-.262,.052,0,.32):i.rbox(.034,.03,.034,.008,"#1d1512",0,-.306,-.034)}var My=i=>new Ln({transparent:!0,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2,map:xi(256,200,t=>{t.lineCap=t.lineJoin="round",i(t)})}),Ta="#3d2f29",Wn=(i,t,e,n=11,s=1.25)=>{i.fillStyle=Ta,i.beginPath(),i.ellipse(t,e,n,n*s,0,0,7),i.fill(),i.fillStyle="#fff",i.beginPath(),i.arc(t+n*.3,e-n*.45,n*.32,0,7),i.fill()},Ui=(i,t,e,n,s,r,a=5,o=Ta)=>{i.strokeStyle=o,i.lineWidth=a,i.beginPath(),i.arc(t,e,n,s,r),i.stroke()},Xn=(i,t,e=5,n=Ta)=>{i.strokeStyle=n,i.lineWidth=e,i.beginPath(),i.moveTo(t[0],t[1]);for(let s=2;s<t.length;s+=2)i.lineTo(t[s],t[s+1]);i.stroke()},wa=Ta,lu=!1,es=(i,t="rgba(232,130,120,.42)")=>{i.globalAlpha=lu?.45:1,i.fillStyle=t;for(let e of[52,204])i.beginPath(),i.ellipse(e,122,19,12,0,0,7),i.fill();i.globalAlpha=1},by=i=>{Xn(i,[62,68,82,62,100,66],8),Xn(i,[194,68,174,62,156,66],8)},Sy={work:i=>{es(i),Wn(i,82,92),Wn(i,174,92),Ui(i,128,118,9,.3,2.84,4)},fun:i=>{es(i,"rgba(236,120,120,.55)"),Ui(i,82,100,14,3.5,5.92,6),Ui(i,174,100,14,3.5,5.92,6),i.fillStyle="#a8433d",i.beginPath(),i.arc(128,118,15,0,Math.PI),i.fill()},sleep:i=>{es(i),Ui(i,82,90,14,.4,2.74,5),Ui(i,174,90,14,.4,2.74,5),i.fillStyle="#b06a5c",i.beginPath(),i.ellipse(128,124,7,9,0,0,7),i.fill()},shock:i=>{for(let t of[80,176])i.fillStyle="#fff",i.beginPath(),i.arc(t,90,21,0,7),i.fill(),Ui(i,t,90,21,0,7,4),i.fillStyle=Ta,i.beginPath(),i.arc(t,90,6,0,7),i.fill();i.fillStyle="#7d3a34",i.beginPath(),i.ellipse(128,134,11,15,0,0,7),i.fill()},sad:i=>{es(i),Wn(i,82,98,10,1),Wn(i,174,98,10,1),Xn(i,[60,80,96,70]),Xn(i,[196,80,160,70]),Ui(i,128,140,13,3.6,5.8,5),i.fillStyle="#9fd0e6",i.beginPath(),i.ellipse(64,122,7,11,0,0,7),i.fill()},angry:i=>{es(i,"rgba(226,90,70,.5)"),Wn(i,82,96),Wn(i,174,96),Xn(i,[58,66,102,82],8),Xn(i,[198,66,154,82],8),Ui(i,128,142,14,3.5,5.92,6)},smug:i=>{es(i),Wn(i,90,94,9,1),Wn(i,182,94,9,1),Xn(i,[66,74,100,72],5),Xn(i,[160,72,194,74],5),i.fillStyle="#a8433d",i.beginPath(),i.ellipse(134,126,6,7,0,0,7),i.fill()},boss:i=>{es(i,"rgba(220,130,110,.35)"),Wn(i,82,94,9,1.1),Wn(i,174,94,9,1.1),Xn(i,[60,72,102,74],8,wa),Xn(i,[196,72,154,74],8,wa),Ui(i,128,122,11,.4,2.74,5)},bossAngry:i=>{es(i,"rgba(226,80,60,.55)"),Wn(i,82,98,9,1.1),Wn(i,174,98,9,1.1),Xn(i,[56,64,104,84],10,wa),Xn(i,[200,64,152,84],10,wa),i.fillStyle="#7d2f2a",i.beginPath(),i.ellipse(128,136,17,12,0,0,7),i.fill(),i.fillStyle="#fff",i.fillRect(115,126,26,5)}},f0,d0,ou={},hu=new nn(un*1.012,22,16,Math.PI/2-.92,1.84,.92,1.42),wy=["#f6d7bd","#f2cdb0","#eac19f","#f8dfca"],bn={};function Ey(){let i=t=>{let e=new Ue;return t(e),e.geo()};bn.phone=i(t=>{t.rbox(.075,.14,.012,.008,"#3a3f4a",0,0,0),t.box(.063,.12,.004,"#a8dcef",0,0,-.008)}),bn.bag=i(t=>{t.rbox(.13,.17,.06,.028,"#e9a13f",0,0,0),t.box(.1,.05,.064,"#fdf3dc",0,.01,0),t.box(.13,.014,.03,"#d98a2d",0,.085,0)}),bn.cup=i(t=>{t.cyl(.036,.03,.08,"#fdf8ee",0,0,0,14),t.cyl(.03,.03,.004,"#7b4f34",0,.039,0,12)}),bn.cake=i(t=>{t.cyl(.07,.06,.01,"#fffdf7",0,0,0,16),t.rbox(.06,.05,.06,.012,"#f6c9cf",0,.03,0),t.ball(.014,"#d2453f",0,.064,0)}),bn.paper=i(t=>{t.box(.21,.016,.29,"#fdfcf8",0,0,0),t.box(.15,.002,.012,"#a9b0ab",0,.01,-.09),t.box(.15,.002,.012,"#a9b0ab",0,.01,-.06),t.box(.11,.002,.012,"#a9b0ab",-.02,.01,-.03)}),bn.phones=i(t=>{t.add(new ln(un*1.13,.016,8,24,Math.PI),"#8f7fae",0,0,0);for(let e of[-1,1])t.cyl(.062,.062,.05,"#b6a6d2",e*un*1.08,-.005,0,18,0,0,Math.PI/2)})}var Ty={type:{lean:.16,hp:.1,l:[-1.12,.1,-.42],r:[-1.12,-.1,-.42]},phone:{lean:.04,hp:.42,l:[-.62,.05,-1.3],r:[-.75,-.3,-1.65]},snack:{lean:-.06,hp:-.04,l:[-.75,.28,-1.2],r:[-1.15,-.2,-1.75]},shop:{lean:.34,hp:0,hr:.1,l:[-1.25,.3,-1.6],r:[-1.2,-.1,-.3]},video:{lean:-.3,hp:.16,l:[-2.7,.75,-2.1],r:[-2.7,-.75,-2.1],th:-1.25,sh:.55},nap:{lean:.98,hp:-.3,hr:.75,hy:.5,l:[-1.9,.55,-.9],r:[-1.9,-.55,-.9],z:.05},chat:{lean:0,hp:0,l:[-.5,.35,-1.2],r:[-.8,-.4,-1.3]},hide:{lean:.2,hp:-.12,l:[-1.15,.12,-.5],r:[-1.15,-.12,-.5]},scold:{lean:.22,hp:.5,l:[-.55,.05,-.75],r:[-.55,-.05,-.75]},huff:{lean:-.1,hp:-.1,l:[-.75,-.3,-1.75],r:[-.85,.3,-1.7]},stand:{lean:0,hp:0,l:[.05,.14,-.15],r:[.05,-.14,-.15]},walk:{lean:.08,hp:0,l:[0,.16,-.5],r:[0,-.16,-.5]},sneak:{lean:.62,hp:-.4,l:[-1.25,.35,-1.5],r:[-1.25,-.35,-1.5],th:-1.05,sh:1.35,y:.43},grab:{lean:.22,hp:-.06,l:[.5,.4,-.6],r:[-1.62,.05,-.05]},wag:{lean:.1,hp:.12,l:[.35,.55,-1.5],r:[-1.35,-.1,-1.1]},eat:{lean:0,hp:.05,l:[-.8,.15,-1.15],r:[-1.1,-.15,-1.7]},sip:{lean:-.05,hp:-.1,l:[.05,.14,-.2],r:[-1.2,-.1,-1.7]},proud:{lean:-.02,hp:0,l:[.68,-.03,0,-.9],r:[.68,.03,0,.9]},gaze:{lean:-.06,hp:-.14,l:[.55,.12,-.75],r:[.55,-.12,-.75]},carry:{lean:0,hp:0,l:[-.6,.1,-1.25],r:[-.6,-.1,-1.25]},cheer:{lean:-.1,hp:-.2,l:[-2.7,.35,-.3],r:[-2.7,-.35,-.3]}},Ay={phone:"phone",snack:"snack",shop:"shop",video:"video",nap:"nap",chat:"chat",dessert:"eat",coffee:"sip",gaze:"gaze"},cu=(i,t)=>Object.fromEntries(Object.entries(Sy).filter(([e])=>e.startsWith("boss")===t).map(([e,n])=>[e,My(s=>{lu=i,n(s),lu=!1,i&&["work","fun","sleep"].includes(e)&&by(s)})]));function p0(i,t,e){var n;return i?(wa=wr(Ma[e],"#7d736b",.35),ou[n=`${e}${t}`]||(ou[n]=cu(t,!0))):t?d0||(d0=cu(!0,!1)):f0||(f0=cu(!1,!1))}function m0(i,t,{m:e,h:n,c:s,g:r}){if(i.sph(un,t,0,0,0,[1,.96,.96],24,16),!t0(n,e))for(let a of[-1,1])i.ball(.036,t,a*.196,-.02,.005,[.6,1,.8]);if(i.ball(.014,"#e2a78c",0,-.012,.198,1,1),n0(i,n,Ma[s],e,t),r){for(let a of[-.073,.073])i.add(new ln(.047,.007,6,20),"#4a4039",a,.012,.196,0,a*3);i.box(.05,.008,.008,"#4a4039",0,.018,.21)}}var g0=i=>i==="boss"?"#f0cbaa":wy[Cs(i)%4];function x0(i,t){let e=new tn,n=new Ue,s=p0(i==="boss",t.m,t.c);m0(n,g0(i),{...t,g:!1});let r=n.mesh(Dn,!1,!1),a=new se(hu,s.work||s.boss);return a.scale.set(1,.96,.96),e.add(r,a),e.dispose=()=>r.geometry.dispose(),e}var Ea=class{constructor(t,e={},n=t==="boss"){let s=!!e.m,r=e.c??Sa(t,s).c;this.faces=p0(n,s,r),bn.phone||Ey(),this.id=t,this.boss=n,this.root=new tn,this.t=Cs(t)%100/10,this.cur=null,this.px=null;let a=Cs(t),o=g0(t),c=["#b7c6d3","#eceff0","#bccabb"][a%3],l=s?c:"#3b3a40",h=s?c:"#fbf8f2",f=s?"#3f434e":"#2f2e34",u="#fdfaf4",d=s?["#5d6b86","#8a5a50","#5f7360"][a%3]:["#b98a7d","#8fa58c","#8b93ad","#c4a06a"][a%4],g=(y,I,T,A)=>{let P=new tn;return P.position.set(I,T,A),y.add(P),P},x=(y,I,T=!0)=>{let A=new Ue;I(A);let P=A.mesh(Dn,T,!0);return y.add(P),P};this.hip=g(this.root,0,.6,0);let m=n?s?1.18:1.06:s?1.1:1;x(this.hip,y=>{if(n){a0(y,s),y.cyl(.05,.05,.05,o,0,.41,0,12);return}if(y.add(new on(.135,.17,5,16),l,0,.17,0,0,0,0,[1.08*m,1,.86*m]),y.add(new cn(s?.132:.128,s?.126:.14,.1,18),f,0,.01,0,0,0,0,s?[1.13*m,1,.91*m]:[m,1,m]),s){let I=(T,A,P)=>new cn(T,A,P,4,1,!1,Math.PI/4);y.add(new cn(.134,.134,.02,18),"#3a2f29",0,.062,0,0,0,0,[1.13*m,1,.92*m]),y.box(.032,.023,.008,"#c9b98f",0,.062,.136),y.add(I(.02,.034,.12),d,0,.206,.128,0,0,0,[1,1,.3]),y.add(I(.034,.002,.026),d,0,.133,.128,0,0,0,[1,1,.3]),y.add(I(.016,.02,.07),d,0,.298,.117,-.42,0,0,[1,1,.3]),y.add(I(.024,.017,.026),d,0,.337,.098,-.5,0,0,[1,1,.6]);for(let T of[-1,1])y.rbox(.064,.034,.016,.007,u,T*.043,.345,.089,T*.5,-.72,T*-.5)}else y.add(new gi(.075,.2,3),u,0,.29,.075*m,Math.PI-.12,0,0,[1,1,.6]);y.cyl(.06,.07,.05,u,0,.375,0,14),y.cyl(.05,.05,.08,o,0,.4,0,12),s||(y.ball(.022,d,.026,.345,.108,[1.3,.9,.6]),y.ball(.022,d,-.026,.345,.108,[1.3,.9,.6]))}),this.neck=g(this.hip,0,.42,0),this.head=g(this.neck,0,.17,.01),this.skull=x(this.head,y=>m0(y,o,{m:s,h:e.h??Sa(t,s).h,c:r,g:e.g})),this.face=new se(hu,this.faces.work),this.face.scale.set(1,.96,.96),this.head.add(this.face);let p=y=>{let I=g(this.hip,y*.155*m,.31,0);x(I,P=>n?o0(P):P.add(new on(.047,.13,4,10),h,0,-.08,0),!1);let T=g(I,0,-.17,0);x(T,P=>{if(n){c0(P,o,y>0);return}P.add(new on(.041,.11,4,10),h,0,-.065,0),P.ball(.047,o,0,-.165,0,1,2)},!1);let A=g(T,0,-.175,0);return{u:I,e:T,hand:A}};this.L=p(1),this.R=p(-1);let v=y=>{let I=g(this.root,y*.075*m,.6,0);x(I,A=>n?h0(A):A.add(new on(.062*m,.2,4,10),f,0,-.13,0));let T=g(I,0,-.27,0);return x(T,A=>{if(n){u0(A,s);return}A.add(new on(.052,.18,4,10),f,0,-.12,0),A.rbox(.09,.07,.17,.034,"#1f1e22",0,-.285,.035)}),{t:I,k:T}};this.l1=v(1),this.l2=v(-1);let b=(y,I,T,A,P,S=0,M=0)=>{let C=new se(y,Dn);return C.position.set(T,A,P),C.rotation.set(S,M,0),C.visible=!1,I.add(C),C};this.pr={phone:b(bn.phone,this.R.hand,0,-.05,.02,-2.9),snack:b(bn.bag,this.L.hand,-.02,-.02,.05,1.9),coffee:b(bn.cup,this.R.hand,0,-.03,.05,2.5),dessert:b(bn.cake,this.L.hand,0,-.05,.03,1.75),video:b(bn.phones,this.head,0,.03,0),paper:b(bn.paper,this.hip,0,.17,.3,.12)},n&&this.root.scale.setScalar(1.1)}dispose(){this.root.traverse(t=>{t.isMesh&&t.geometry!==hu&&!Object.values(bn).includes(t.geometry)&&t.geometry.dispose()}),this.root.removeFromParent()}setFace(t){this.fk!==t&&(this.fk=t,this.face.material=this.faces[t])}update(t,e,n={}){this.t+=t;let s=this.t,r,a="work",o=e.state==="slack"?e.kind:null,c=e.sit;this.boss?(c=e.st==="sit",a=["scold","caught","chase","call","stare","lecture"].includes(e.st)||e.act>.3?"bossAngry":"boss",r=e.act>0&&e.st==="play"?"grab":e.act>0?"wag":c?"type":e.crouch?"sneak":e.v>.15?"walk":"proud"):o?(r=Ay[o],a=o==="nap"?"sleep":"fun"):e.state==="hide"?(r=c?"hide":"stand",a="shock"):e.state==="scold"?(r="scold",a="sad"):e.state==="print"&&!(e.huff>0)?r="carry":e.huff>0?(r="huff",a="angry"):(r=c?"type":e.v>.15?"walk":"stand",e.smug>0&&(a="smug"),e.sweat>0&&(a="sad"),e.coughT>0&&(e.coughT-=t,a="smug")),n.pose&&(r=n.pose),n.face&&(a=n.face),this.setFace(a);for(let b in this.pr)this.pr[b].visible=o===b;this.pr.paper.visible=!!e.paper;let l=Ty[r],h={lean:l.lean,hp:l.hp,hy:l.hy||0,hr:l.hr||0,l0:l.l[0],l1:l.l[1],l2:l.l[2],l3:l.l[3]||0,r3:l.r[3]||0,r0:l.r[0],r1:l.r[1],r2:l.r[2],tL:c?l.th??-1.5:l.th??0,sL:c?l.sh??1.45:l.sh??0,tR:0,sR:0,y:c?.5:l.y??.6,z:c?.12+(l.z||0):0};h.tR=h.tL,h.sR=h.sL;let f=Math.sin;if(r==="type"&&(h.l2+=f(s*13)*.1,h.r2+=f(s*11+1)*.1,h.hp+=f(s*.8)*.04),r==="phone"&&(h.r2+=f(s*3)*.03,h.hr=f(s*.7)*.1),r==="snack"||r==="eat"){let b=f(s*3.2)*.5+.5;h.r0=-.85-b*.55,h.r2=-1.2-b*.95,h.hp+=f(s*12)*.025}if(r==="sip"){let b=Math.max(0,f(s*1.4));h.r2-=b*.5,h.hp-=b*.2}if(r==="video"&&(h.hr=f(s*4)*.09,h.lean+=f(s*2)*.02),r==="nap"&&(h.lean+=f(s*1.8)*.022),r==="shop"&&(h.r1+=f(s*2.4)*.07),r==="chat"&&(h.r2+=f(s*5)*.28,h.r0+=f(s*3.1)*.2,h.hp=f(s*4)*.08),r==="wag"&&(h.r2+=f(s*12)*.3,h.hp+=f(s*6)*.05),(r==="stand"||r==="proud")&&(h.y+=f(s*2)*.004),r==="cheer"&&(h.l1+=f(s*9)*.2,h.r1-=f(s*9)*.2,h.y+=Math.abs(f(s*7))*.05),r==="scold"&&(h.hp+=f(s*3)*.04),r==="walk"||r==="sneak"&&e.v>.1){this.ph=(this.ph||0)+t*(r==="walk"?4+e.v*2.6:6.5);let b=f(this.ph),y=r==="walk"?.62:.4;h.tL+=b*y,h.tR-=b*y,h.sL+=Math.max(0,-b)*.7+.08,h.sR+=Math.max(0,b)*.7+.08,r==="walk"&&(h.l0-=b*.55,h.r0+=b*.55),h.y+=Math.abs(Math.cos(this.ph))*.022}e.paper&&r!=="huff"&&(h.l0=h.r0=-.62,h.l1=.08,h.r1=-.08,h.l2=h.r2=-1.2),r==="hide"&&!n.still&&(h.hr=f(s*40)*.03);let u=this.cur||(this.cur={...h}),d=Math.min(1,t*(e.state==="hide"||r==="grab"?22:r==="type"||r==="walk"?14:9));for(let b in h)u[b]+=(h[b]-u[b])*d;let g=e.head||0;this.hy=(this.hy||0)+(g-(this.hy||0))*Math.min(1,t*12);let x=o==="nap"?0:this.hy;this.hip.position.set(0,u.y,u.z),this.hip.rotation.set(u.lean,x*.35,0),this.neck.rotation.set(u.hp,u.hy+x*.65,u.hr),this.L.u.rotation.set(u.l0,0,u.l1),this.L.e.rotation.set(u.l2,0,u.l3),this.R.u.rotation.set(u.r0,0,u.r1),this.R.e.rotation.set(u.r2,0,u.r3),this.l1.t.position.set(this.l1.t.position.x,u.y,u.z),this.l2.t.position.set(this.l2.t.position.x,u.y,u.z),this.l1.t.rotation.x=u.tL,this.l1.k.rotation.x=u.sL,this.l2.t.rotation.x=u.tR,this.l2.k.rotation.x=u.sR,this.px===null&&(this.px=e.x,this.pz=e.z,this.yaw=e.yaw);let m=Math.hypot(e.x-this.px,e.z-this.pz),p=m>.35?Math.min(1,t*9):1;this.px+=(e.x-this.px)*p,this.pz+=(e.z-this.pz)*p;let v=e.yaw-this.yaw;v=Math.atan2(Math.sin(v),Math.cos(v)),this.yaw+=v*Math.min(1,t*14),this.root.position.set(this.px,0,this.pz),this.root.rotation.y=this.yaw}};var dc={n:1e6,s:"gSszz2jfgIAdb+jDE3S4Sw==",v:"sI3d4XkaDY73e1IL",d:"oMFy+UzZMxt+UBJFzB4EQ2hgM1HM4tuVmmdGoEIvRgv0e5cDsVWgbUAdQnO/nRuIz5IwETn9Cfvscc1ZoHMO/flBxY+J2eXG4xqha495ccNIle/bALmPO7Xpq7GWa6/WASHD2qtt+Zp1HSZzXAgxq4zTbjtUIg5RF9RM9EjnWgmPSE16howTS1elcEBmQ3mc6cGHUlb549HAI+3Hhse00dWUn7ilc2Wr+YskzKJxwWE5Td9yyLnYzh5mA4E99Uruku3DJxCSL5a4IRALcUaaxTAgcWI6xKicbA70LrDe01bRConb/YEeN7y8WQuP5qDL9JT3ers2AExBIbuOZOzjuNMlId8xYJS5viqAqfpQZBDIYjhqeMcg5RJYsYQ3p7L4wFp9DOMh4ksEHskWW0CsBJK/hMwTDUevDFtA2FX6/Zeb4khE6g3EcsXYyNTZktUoMlckj7YER0GxJhLQhIsfc+4IbGM4eV1eEIR5Z2kTT4CR2GP8erCzLhaiEMMWw8Rb6gYHYfx6OvEbw978CKyT/198pSCNZPrbcoMIcKtdyAjKZKjyWKYBEDpi57BQaqHCt4KOgjaHyZW/ynYkTZecW/nkUK6qGq0GkgPnEb1PR6Y2DwB0GTfMPMuZb9yzSID5NtZNtSnj8uUXAkYzFk5n6q6mETxYS6HRVAf/OocnYHVwhsspE8xGJTdmnbwGDoWQjCAplYUpuWaFOT0oYocjr9JtiEs6Lx321+9+w+gH0zD7x3oMEdO8jPA4cUJGhdM7E6YwgwMTjwA8JfZsgKEEPKj6Yc7D2JYZwMc6oiF+vd+EcXHn6dtO27cnMLf2vU1riG/Vi15+9vOe/18RnNHpufUXbRoK47qhdHIY"};var pc=()=>globalThis.crypto.subtle,Ry=i=>btoa(String.fromCharCode(...new Uint8Array(i))),mc=i=>Uint8Array.from(atob(i),t=>t.charCodeAt(0));var Cy=i=>String(i).normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]/gu,"");async function _0(i,{n:t,s:e}){let n=await pc().importKey("raw",new TextEncoder().encode(Cy(i)),"PBKDF2",!1,["deriveBits"]);return Ry(await pc().deriveBits({name:"PBKDF2",hash:"SHA-256",salt:mc(e),iterations:t},n,256))}var Iy=(i,t)=>pc().importKey("raw",mc(i),"AES-GCM",!1,[t]);async function uu(i,{v:t,d:e}){try{return JSON.parse(new TextDecoder().decode(await pc().decrypt({name:"AES-GCM",iv:mc(t)},await Iy(i,"decrypt"),mc(e))))}catch{return null}}var y0="moyu-office.v1",Py=()=>{try{return JSON.parse(localStorage.getItem(y0))||{}}catch{return{}}},$t={names:{},looks:{},days:{},bosses:{},tally:{},seat:null,sound:!0,best:0,seen:{},key:"",...Py()},ri=()=>{try{localStorage.setItem(y0,JSON.stringify($t))}catch{}},Ps=Tn.filter(i=>!i.vacant&&!i.boss),xc={phone:"手機",snack:"零食",shop:"網拍",video:"影片",nap:"睡覺"};function v0(i){let t={},e=[];for(let[n,s]of String(i).trim().split(/\s+/).entries()){let r=Rs.indexOf(s),a=ba.indexOf(s),o=mn.find(c=>xc[c]===s||Xe[c].n===s);/^[男女]生?$/.test(s)?t.m=s[0]==="男":n?r>=0?t.h=r:a>=0?t.c=a:s==="眼鏡"?t.g=!0:s==="沒戴眼鏡"?t.g=!1:o?t.f=o:e.push(s):e.push(s)}return t.n=e.join(" ").replace(/^[-－]\s*/,"").slice(0,8),t}var fu=i=>Object.fromEntries(Object.entries(i&&typeof i=="object"?i:{}).map(([t,e])=>[t,v0(e)])),_c={},du={},pu=()=>!!dc&&!!globalThis.crypto?.subtle&&!Object.keys(_c).length&&!Object.keys(du).length;async function M0(i,t=dc){let e=await _0(i,t),n=await uu(e,t);return n&&(_c=fu(n),$t.key=e,ri()),!!n}async function b0(i=dc){if(!i||!$t.key)return!1;let t=await uu($t.key,i);return t?_c=fu(t):($t.key="",ri()),!!t}var S0=i=>{du=fu(i)},Aa=i=>({..._c[i],...du[i]}),w0=i=>{let t=$t.looks[i];return typeof t=="number"?{h:t}:t||{}},ns=i=>i in $t.names?$t.names[i]:Aa(i).n||"",qn=i=>ns(i)||(i==="boss"?"老闆":`分機 ${i}`),Rr=i=>i.replace("老闆",()=>qn("boss")),Ly={true:{h:11,c:6},false:{h:32,c:2}},gc=(i,t)=>i==="boss"?Ly[!!t]:Sa(i,t),E0=(i,t)=>i==="boss"?{m:!0,...gc(i,t??!0),g:!0}:{m:!1,...gc(i,t),g:!1,f:qa(i)},Ls=i=>{let t={...Aa(i),...w0(i)};return{...E0(i,t.m),...t}};function mu(i,t,e){let n=gc(i,t.m),s=gc(i,e),r={...t,m:e};for(let a of["h","c"])r[a]===n[a]&&(r[a]=s[a]);return r}function gu(i,t,e){t=t.trim().slice(0,8),t===(Aa(i).n||"")?delete $t.names[i]:$t.names[i]=t;let n={...E0(i,e.m),...Aa(i)},s={};for(let r of["m","h","c","g","f"])e[r]!==n[r]&&(s[r]=e[r]);Object.keys(s).length?$t.looks[i]=s:delete $t.looks[i],ri()}var yc=()=>Object.fromEntries(Ps.map(i=>[i.id,Ls(i.id).f])),Dy=i=>{let t=Aa(i),e={...t,...w0(i)},n=[e.m?"男":e.m===!1&&(i==="boss"||t.m)?"女":"",Rs[e.h],ba[e.c],e.g===void 0?"":e.g?"眼鏡":t.g||i==="boss"?"沒戴眼鏡":"",xc[e.f]].filter(Boolean);return[i==="boss"?"老闆":i,ns(i)||(n.length?"-":""),...n].filter(Boolean).join(" ")},T0=()=>["boss",...Ps.map(i=>i.id)].map(Dy).join(`
`);function A0(i){let t=0,e=new Set(Ps.map(n=>n.id));for(let n of i.split(/\r?\n/)){let s=n.trim().match(/^(\d{3}|老闆)[\s,，:：]+(\S.*)$/),r=s&&(s[1]==="老闆"?"boss":s[1]);if(!s||!(r==="boss"||e.has(r)))continue;let{n:a,...o}=v0(s[2]);if(!a&&!Object.keys(o).length)continue;let c=Ls(r);gu(r,a||ns(r),{..."m"in o?mu(r,c,o.m):c,...o}),t++}return t}var Uy={phone:'<rect x="6" y="2" width="12" height="20" rx="2" ry="2" /><path d="M12 18h.01" />',snack:'<path d="M11 17h.01" /><path d="M11.496 2c.324-.016.558.292.529.615a4 4 0 0 0 4.235 4.368.713.713 0 0 1 .758.757 4 4 0 0 0 4.366 4.237c.323-.03.63.204.614.527a10 10 0 0 1-2.915 6.566A1 1 0 1 1 4.93 4.918 10 10 0 0 1 11.496 2" /><path d="M12 12h.01" /><path d="M16 16h.01" /><path d="M16 3h.01" /><path d="M21 4h.01" /><path d="M21 8h.01" /><path d="M7 14h.01" /><path d="M9 8h.01" />',shop:'<path d="M16 10a4 4 0 0 1-8 0" /><path d="M3.103 6.034h17.794" /><path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" />',video:'<path d="M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z" /><path d="M12 17v4" /><path d="M8 21h8" /><rect x="2" y="3" width="20" height="14" rx="2" />',nap:'<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />',chat:'<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />',dessert:'<path d="M16 13H3" /><path d="M16 17H3" /><path d="m7.2 7.9-3.388 2.5A2 2 0 0 0 3 12.01V20a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-8.654c0-2-2.44-6.026-6.44-8.026a1 1 0 0 0-1.082.057L10.4 5.6" /><circle cx="9" cy="7" r="2" />',coffee:'<path d="M10 2v2" /><path d="M14 2v2" /><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" /><path d="M6 2v2" />',gaze:'<path d="M12 2v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="M20 12h2" /><path d="m19.07 4.93-1.41 1.41" /><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128" /><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6" />',sit:'<path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" /><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z" /><path d="M5 18v2" /><path d="M19 18v2" />',eye:'<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /><circle cx="12" cy="12" r="3" />',eyeoff:'<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49" /><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" /><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" /><path d="m2 2 20 20" />',pause:'<rect x="14" y="3" width="5" height="18" rx="1" /><rect x="5" y="3" width="5" height="18" rx="1" />',play:'<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />',foot:'<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0" /><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0" /><path d="M16 17h4" /><path d="M4 13h4" />',heart:'<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />',sound:'<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" /><path d="M16 9a5 5 0 0 1 0 6" /><path d="M19.364 18.364a9 9 0 0 0 0-12.728" />',mute:'<path d="M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z" /><path d="m16.5 14.5 5-5" /><path d="m16.5 9.5 5 5" />',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><path d="M16 3.128a4 4 0 0 1 0 7.744" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><circle cx="9" cy="7" r="4" />',x:'<path d="M18 6 6 18" /><path d="m6 6 12 12" />',back:'<path d="m12 19-7-7 7-7" /><path d="M19 12H5" />',again:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" />',grab:'<path d="M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2" /><path d="M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2" /><path d="M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8" /><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />',view:'<path d="M21 17v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2" /><path d="M21 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2" /><circle cx="12" cy="12" r="1" /><path d="M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0" />',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />',work:'<path d="M10 8h.01" /><path d="M12 12h.01" /><path d="M14 8h.01" /><path d="M16 12h.01" /><path d="M18 8h.01" /><path d="M6 8h.01" /><path d="M7 16h10" /><path d="M8 12h.01" /><rect width="20" height="16" x="2" y="4" rx="2" />',call:'<path d="M13 2a9 9 0 0 1 9 9" /><path d="M13 6a5 5 0 0 1 5 5" /><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />',paste:'<path d="M12 14h8" /><path d="M16 4h2a2 2 0 0 1 2 2v2.37" /><path d="m17 17 3-3-3-3" /><path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.37" /><rect x="8" y="2" width="8" height="4" rx="1" />',glasses:'<circle cx="6" cy="15" r="4" /><circle cx="18" cy="15" r="4" /><path d="M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2" /><path d="M2.5 13 5 7c.7-1.3 1.4-2 3-2" /><path d="M21.5 13 19 7c-.7-1.3-1.5-2-3-2" />',share:'<circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.59 13.51 6.83 3.98" /><path d="m15.41 6.51-6.82 3.98" />',crown:'<path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" /><path d="M5 21h14" />',hair:'<circle cx="6" cy="6" r="3" /><path d="M8.12 8.12 12 12" /><path d="M20 4 8.12 15.88" /><circle cx="6" cy="18" r="3" /><path d="M14.8 14.8 20 20" />',home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />',cash:'<rect width="20" height="12" x="2" y="6" rx="2" /><circle cx="12" cy="12" r="2" /><path d="M6 12h.01M18 12h.01" />',person:'<circle cx="12" cy="8" r="5" /><path d="M20 21a8 8 0 0 0-16 0" />',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />',walk:'<path d="M12 2v20" /><path d="m15 19-3 3-3-3" /><path d="m19 9 3 3-3 3" /><path d="M2 12h20" /><path d="m5 9-3 3 3 3" /><path d="m9 5 3-3 3 3" />'},ae=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Uy[i]||""}</svg>`;var xu=i=>document.querySelector(i),vc=class{constructor(){let t=this.canvas=xu("#c"),e=this.r=new Oo({canvas:t,antialias:!0,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=Bh,e.toneMapping=Hh,e.toneMappingExposure=1.02;let n=this.scene=new oa;n.background=new Dt("#dde8ea"),this.cam=new Ve(46,1,.08,80),this.hemi=new da("#ffffff","#e6dccd",2.35),this.sun=new vr("#fff4e4",1.45),this.sun.position.set(4,13,9.7),this.sun.target.position.set(-1,0,.3),this.sun.castShadow=!0;let s=this.sun.shadow.camera;Object.assign(s,{left:-13,right:13,top:10,bottom:-10,near:1,far:32}),this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.025,this.sun.shadow.radius=4,this.fill=new vr("#fff6ec",.75),this.fill.position.set(-7,6,-9.3),n.add(this.fill),this.torch=new $o("#fff1c9",0,11,.5,.6,1.1),n.add(this.hemi,this.sun,this.sun.target,this.torch,this.torch.target),this.W=Gd(n),this.people={},this.makePeople(),this.rig={yaw:2.4,pitch:.7,dist:6,x:0,y:1,z:0,ox:0,oz:0,look:0,fp:0},this.faces=[],this.fps=!1,this.dark=0,this.day=0,this.shake=0,this.dpr=Math.min(devicePixelRatio||1,2),this.slow=0,this.parts=[];let r=(a,o,c,l)=>{let h=new se(new Xo(a,o,56),new en({color:c,transparent:!0,opacity:l,depthWrite:!1,toneMapped:!1}));return h.rotation.x=-Math.PI/2,h.position.y=.015,h.visible=!1,n.add(h),h};this.noise=r(.965,1,"#8b6f55",.4),this.mark=r(.4,.47,"#c4573a",.95),this.meRing=r(.3,.35,"#6f8f6c",.8),this.bits=new _r(new Pn(.09,.065),new en({side:On,toneMapped:!1}),60),this.bits.count=0,this.bits.frustumCulled=!1,n.add(this.bits),addEventListener("resize",()=>this.resize()),this.resize()}resize(){let t=innerWidth,e=innerHeight;this.w=t,this.h=e,this.r.setPixelRatio(this.dpr),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix()}makePeople(){let t=xu("#tags");t.textContent="";for(let e in this.people)this.people[e].dispose();this.tags={};for(let e of Ps)this.addPerson(e.id);this.addPerson("boss")}addPerson(t){this.people[t]?.dispose();let e=this.people[t]=new Ea(t,Ls(t));this.scene.add(e.root),this.tags[t]?.el.remove(),this.tag(t)}tag(t){let e=document.createElement("div");e.className="tag",e.innerHTML='<i class="bub"></i><b></b>',e.lastChild.textContent=qn(t),xu("#tags").append(e),this.tags[t]={el:e,bub:e.firstChild,name:e.lastChild,k:null,on:null}}setCone(t){if(this.cone&&(this.cone.removeFromParent(),this.cone.geometry.dispose(),this.cone=null),!t)return;let e=28,n=t*Math.PI/180,s=[],r=[],a=[];for(let c=0;c<=4;c++)for(let l=0;l<=e;l++){let h=-n+2*n*l/e,f=.35+c*1.55;if(s.push(Math.sin(h)*f,0,Math.cos(h)*f),r.push(1,1,1,[.5,.42,.3,.16,0][c]*Math.min(1,Math.min(l,e-l)/3+.35)),c<4&&l<e){let u=c*(e+1)+l;a.push(u,u+e+1,u+1,u+1,u+e+1,u+e+2)}}let o=new Pe;o.setAttribute("position",new Jt(s,3)),o.setAttribute("color",new Jt(r,4)),o.setIndex(a),this.cone=new se(o,new en({vertexColors:!0,transparent:!0,depthWrite:!1,side:On,color:"#f2c24b",toneMapped:!1})),this.cone.position.y=.02,this.scene.add(this.cone)}burst(t,e){for(let n=0;n<26;n++){let s=Math.random()*7,r=1+Math.random()*2;this.parts.push({x:t,y:1.3,z:e,vx:Math.sin(s)*r,vy:2+Math.random()*2.4,vz:Math.cos(s)*r,r:Math.random()*7,s:4+Math.random()*8,t:1.3,c:["#fdfaf2","#e2b8a8","#c4573a","#a9bfa2","#f0d58c"][n%5]})}}screen(t,e,n){let s=this.v||(this.v=new L);return s.set(t,e,n).project(this.cam),{x:(s.x+1)/2*this.w,y:(1-s.y)/2*this.h,ok:s.z<1&&Math.abs(s.x)<1.1&&Math.abs(s.y)<1.15}}begin(t){let e=t.me,n=this.rig;n.yaw=e.yaw,[n.p0,n.dist]=t.mode==="staff"?this.w<this.h?[1.06,7.6]:[.8,6.4]:[.8,6.4],n.pitch=n.p0,n.ox=n.oz=0,n.x=e.x,n.z=e.z,n.y=1;for(let s in this.people)this.people[s].px=null,this.people[s].cur=null,this.people[s].head.visible=!0;this.setCone(t.mode==="staff"&&t.cfg.cone?t.cfg.fov:0),this.parts=[]}frame(t,e,n){let s=this.rig,r=e.me,a=e.boss,o=e.mode==="staff";this.time=(this.time||0)+t;for(let D of e.staff){this.people[D.id].update(t,D,n.party&&D.state!=="back"?{pose:"cheer",face:"fun"}:{});let ct=this.W.screens[D.id],wt=this.dark>.5?"off":D.state==="slack"&&(D.kind==="shop"||D.kind==="video")&&D.sit&&!(D.me&&!e.me.sit)?D.kind:Hd[Cs(D.id)%3];ct.material!==ya[wt]&&(ct.material=ya[wt])}this.people.boss.update(t,a);let c=this.people[o?r.id:"boss"],l=this.fps&&!n.demo;if(s.fp+=((l?1:0)-s.fp)*Math.min(1,t*8),l&&s.fp>.995&&(s.fp=1),!l&&s.fp<.005&&(s.fp=0),n.demo)s.yaw+=t*.07,s.pitch=.6,s.dist=this.w<this.h?15:11.5,s.x=-1,s.z=.2,s.y=.6;else{let D=Math.min(1,t*7);if(s.x+=(c.px-s.x)*D,s.z+=(c.pz-s.z)*D,s.y+=((o&&r.sit?.95:1.05)-s.y)*D,n.moving>.2&&this.time-s.look>1.1&&!(o&&r.sit)){let rt=pn(Math.atan2(n.mx,n.mz)-s.yaw);Math.abs(rt)<2.5&&(s.yaw=pn(s.yaw+rt*t*(l?1.6:.95)*n.moving))}}let h=0,f=0;if(o&&r.sit&&!l&&!n.demo&&a.st!=="sit"){let D=Wt(a,r)||1,rt=_e(1.3-D/8,0,1)*Math.min(1.3,D*.4)/D;h=(a.x-r.x)*rt,f=(a.z-r.z)*rt}{let D=Math.min(1,t*1.7);s.ox+=(h-s.ox)*D,s.oz+=(f-s.oz)*D}let u=s.x+s.ox,d=s.z+s.oz;this.shake=Math.max(0,this.shake-t*2.6);let g=this.shake*this.shake*.12,x=this.w<this.h&&!n.demo?1.22:1,m=s.dist*x*(n.zoom||1),p=Math.cos(s.pitch),v=Math.sin(s.pitch),b=Math.sin(s.yaw),y=Math.cos(s.yaw),I=[u-b*m*p,s.y+m*v,d-y*m*p],T=o&&r.sit?1.16:a.crouch&&!o?1:1.42,A=s.fp*s.fp*(3-2*s.fp),P=[c.px+b*.1,T,c.pz+y*.1],S=s.pitch-.62,M=this.cam;M.position.set(I[0]+(P[0]-I[0])*A+(Math.random()-.5)*g,I[1]+(P[1]-I[1])*A+(Math.random()-.5)*g,I[2]+(P[2]-I[2])*A),M.lookAt(u*(1-A)+(P[0]+b*3)*A,s.y*(1-A)+(P[1]-Math.tan(_e(S,-.7,.9))*3)*A,d*(1-A)+(P[2]+y*3)*A);let C=(this.w<this.h?60:44)+A*(this.w<this.h?18:22);Math.abs(M.fov-C)>.05&&(M.fov=C,M.updateProjectionMatrix()),c.head.visible=A<.75,this.W.fps.visible=A>.6;for(let D of this.W.fade){let rt=M.position,ct=A<.5&&(D.pane?Ba(D.box,rt.x,rt.z,0,n.demo?u:c.px,n.demo?d:c.pz,0):!n.demo&&[1.25,.35].some(wt=>Ba(D.box,rt.x,rt.z,rt.y,c.px,c.pz,wt)));D.mat.opacity+=((ct?D.min:D.max||1)-D.mat.opacity)*Math.min(1,t*9),D.pane&&(D.pane.visible=D.mat.opacity>.02)}let B=.25,H=M.position,J=this.W.walls;J.n.visible=H.z>kt.z0+B,J.s.visible=H.z<kt.z1-B,J.w.visible=H.x>kt.x0+B,J.e.visible=H.x<kt.x1-B,J.bs.visible=J.s.visible,J.be.visible=J.e.visible;let it=this.day=1-e.left/Math.max(e.len,e.left),Z=this.dark+=((e.dark?1:0)-this.dark)*Math.min(1,t*(e.dark?14:5)),at=this.L||(this.L={a:new Dt("#d9e7ec"),b:new Dt("#f0d6bf"),d:new Dt("#4a4e63"),s0:new Dt("#fff5e8"),s1:new Dt("#ffc795"),l0:new Dt("#fffaf0"),l1:new Dt("#5d5b63"),c0:new Dt("#f4eee3"),c1:new Dt("#4b4a55")}),j=Math.max(0,it*1.7-.7);this.scene.background.copy(at.a).lerp(at.b,j).lerp(at.d,Z*.85),this.W.street(t,this.scene.background,j,Z),this.sun.color.copy(at.s0).lerp(at.s1,j),this.sun.intensity=1.45*(1-Z*.93),this.fill.intensity=.75*(1-Z),this.hemi.intensity=2.35-j*.25-Z*1.8,this.W.lamp.color.copy(at.l0).lerp(at.l1,Z),this.W.ceil.color.copy(at.c0).lerp(at.c1,Z),this.torch.intensity=Z*46,this.torch.position.set(this.people.boss.px,1.35,this.people.boss.pz);let ft=a.yaw+(a.head||0);this.torch.target.position.set(a.x+Math.sin(ft)*4,.4,a.z+Math.cos(ft)*4);let dt=9+it*9;this.W.clock[0].rotation.z=-(dt%12)*Math.PI/6,this.W.clock[1].rotation.z=-(dt%1)*Math.PI*2;let z=this.people.boss;this.noise.visible=!o&&!n.demo&&a.noise>.4,this.noise.visible?(this.nr=(this.nr||0)+(a.noise-(this.nr||0))*Math.min(1,t*8),this.noise.scale.setScalar(Math.max(.1,this.nr)),this.noise.position.set(z.px,.015,z.pz)):this.nr=0;let ht=!o&&!n.demo&&e.target;if(this.mark.visible=!!ht,ht&&(this.mark.position.set(ht.x,.02,ht.z),this.mark.scale.setScalar(1+Math.sin(this.time*7)*.05)),this.meRing.visible=o&&!l,o&&this.meRing.position.set(c.px,.016,c.pz),this.cone){let D=["scold","caught","lecture"].includes(a.st);this.cone.visible=!D&&a.st!=="sit",this.cone.position.set(z.px,.02,z.pz),this.cone.rotation.y=a.yaw+a.head,this.cone.material.color.set(e.seen&&e.sus>.05?"#e0523a":"#f2c24b")}let Rt=this.M||(this.M=new ke),K=this.col||(this.col=new Dt);this.parts=this.parts.filter(D=>(D.t-=t)>0),this.parts.slice(0,60).forEach((D,rt)=>{D.vy-=7*t,D.x+=D.vx*t,D.y=Math.max(.02,D.y+D.vy*t),D.z+=D.vz*t,D.y>.03&&(D.r+=D.s*t),Rt.position.set(D.x,D.y,D.z),Rt.rotation.set(D.r,D.r*.7,0),Rt.scale.setScalar(Math.min(1,D.t*3)),Rt.updateMatrix(),this.bits.setMatrixAt(rt,Rt.matrix),this.bits.setColorAt(rt,K.set(D.c))}),this.bits.count=Math.min(60,this.parts.length),this.bits.instanceMatrix.needsUpdate=!0,this.bits.instanceColor&&(this.bits.instanceColor.needsUpdate=!0),this.r.render(this.scene,M),this.labels(e,n),this.adapt(t)}setFaces(t){for(let e of this.faces)e.p.dispose();if(!this.fs){let e=this.fs=new oa;e.background=new Dt("#e3e8d8");let n=new vr("#fff4e4",1.7);n.position.set(-1.5,3,3),e.add(new da("#ffffff","#e6dccd",2.5),n),this.fcam=new Ve(27,1,.1,10),this.fcam.position.set(0,1.42,2.15),this.fcam.lookAt(0,1.13,0)}this.faces=t.filter(e=>e.cv).map(e=>({...e,x:e.cv.getContext("2d"),p:new Ea(e.id,e.look||Ls(e.id)),t:0}));for(let e of this.faces)e.p.root.scale.setScalar(1)}setHairs(t,e,n=0){this.hairs={id:t,list:e.map((s,r)=>[Math.abs(r-n),s]).sort((s,r)=>s[0]-r[0]).map(s=>s[1])}}drawHairs(){let t=this.hairs;if(!t)return;if(!t.list.length||!t.list[0].cv.isConnected){this.hairs=null;return}let e=this.r;this.hcam||(this.hcam=new Ve(22,1,.1,10),this.hcam.position.set(0,.14,1.75),this.hcam.lookAt(0,-.02,0));for(let{cv:n,look:s}of t.list.splice(0,2)){let r=Math.min(n.width,this.canvas.height,this.canvas.width),a=r/this.dpr,o=x0(t.id,s);o.rotation.y=s.h===5||s.h===32?1.2:.55,this.fs.add(o),e.setViewport(0,0,a,a),e.setScissor(0,0,a,a),e.setScissorTest(!0),e.render(this.fs,this.hcam),o.removeFromParent(),o.dispose();let c=n.getContext("2d");c.clearRect(0,0,n.width,n.height),c.drawImage(this.canvas,0,this.canvas.height-r,r,r,0,0,n.width,n.height)}e.setScissorTest(!1),e.setViewport(0,0,this.w,this.h)}drawFaces(t){if(!this.faces.length)return;if(!this.faces[0].cv.isConnected){this.setFaces([]);return}let e=this.r;for(let n of this.faces){n.t+=t;let s=Math.min(n.cv.width,this.canvas.height,this.canvas.width),r=s/this.dpr;n.p.update(t,{state:"work",sit:!1,x:0,z:0,v:0,yaw:Math.sin(n.t*.9)*.45,...n.e},n.o||{}),this.fs.add(n.p.root),e.setViewport(0,0,r,r),e.setScissor(0,0,r,r),e.setScissorTest(!0),e.render(this.fs,this.fcam),n.p.root.removeFromParent(),n.x.drawImage(this.canvas,0,this.canvas.height-s,s,s,0,0,n.cv.width,n.cv.height)}e.setScissorTest(!1),e.setViewport(0,0,this.w,this.h)}labels(t,e){let n=t.me,s=t.mode==="staff",r=t.boss,a=(l,h,f,u,d,g)=>{let x=this.tags[l],m=!!(f||d),p=this.people[l],v=null;m&&(v=this.screen(p.px,(h.sit?1.5:1.72)+(l==="boss"?.16:0),p.pz),v.ok?g&&g.startsWith("say")&&v.x>0&&v.x<this.w&&(v.x=_e(v.x,70,this.w-70)):v=null);let b=v?1:0;if(x.on!==b&&(x.on=b,x.el.style.display=v?"":"none"),!v)return;x.el.style.transform=`translate(${v.x.toFixed(1)}px,${v.y.toFixed(1)}px)`;let y=(f||"")+(g||"");x.k!==y&&(x.k=y,x.bub.className=`bub ${g||""}`,x.bub.innerHTML=f?f[0]==="!"?`<em>${f.slice(1)}</em>`:ae(f):"",x.bub.hidden=!f),x.sn!==d&&(x.sn=d,x.name.hidden=!d);let I=u?Math.round(u*24):0;x.g!==I&&(x.g=I,x.bub.style.setProperty("--p",I/24))};for(let l of t.staff){let h=null,f=0,u="",d=!1,g=Wt(l,n);l.coughT>0?(h="!咳咳",u="say"):l.sayT>0&&l.sayT<=l.sayMax&&!e.demo?(h=`!${l.say}`,u=l.huff>0?"say bad":"say"):l.state==="hide"?(h="!！",u="pop"):l.state==="slack"&&l.kind&&(e.demo?h=l.kind:s?l===n?(h=l.kind,u="me"):g<6&&(h=l.kind,u="dim"):g<9&&(g<1.9||t.exposed(l))&&(h=l.kind,f=Math.min(1,l.aware),u=f>.6?"hot":"")),e.demo||(d=s?l!==n&&g<2.6:l===t.target||g<2.7),l.me&&s&&(d=!1),a(l.id,l,h,f,d,u)}let o=null,c="";s&&!e.demo&&(r.sayT>0&&r.sayT<=r.sayMax?(o=`!${r.say}`,c="say bad"):r.st==="lecture"?(o="!進度呢",c="say bad"):r.st==="stare"?(o="!？",c="pop"):r.st==="call"&&(o="!找你",c="say bad")),a("boss",r,o,0,s&&!e.demo,c)}adapt(t){document.hidden||t>.2||(this.avg=(this.avg||.016)*.97+t*.03,this.avg>.027&&this.dpr>1?(this.slow+=t,this.slow>2.5&&(this.dpr=Math.max(1,this.dpr-.35),this.slow=0,this.avg=.016,this.resize())):this.slow=0)}};var me,Ds,Cr,Ir,R0,_u,Mc=0,is=0,Ra=0,yu=!0,Ce=()=>me.currentTime;function Us(){if(!me){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;me=new i,Ds=me.createGain(),Ds.connect(me.destination),Cr=me.createGain(),Cr.gain.value=.55,Cr.connect(Ds),Ir=me.createGain(),Ir.gain.value=.16,Ir.connect(Ds);let t=me.createBuffer(1,me.sampleRate,me.sampleRate),e=t.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1;R0=t,Ds.gain.value=yu?1:0}me.state==="suspended"&&me.resume()}var vu=i=>{yu=i,Ds&&Ds.gain.setTargetAtTime(i?1:0,Ce(),.02)},C0=i=>{me&&(i?me.suspend():me.resume())};function pe(i,t,e,n,s="sine",r=null,a=Cr){let o=me.createOscillator(),c=me.createGain();o.type=s,o.frequency.setValueAtTime(i,t),r&&o.frequency.exponentialRampToValueAtTime(r,t+e),c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(n,t+.006),c.gain.exponentialRampToValueAtTime(1e-4,t+e),o.connect(c).connect(a),o.start(t),o.stop(t+e+.02)}function Yn(i,t,e,n,s=1,r="bandpass",a=Cr){let o=me.createBufferSource(),c=me.createBiquadFilter(),l=me.createGain();o.buffer=R0,o.loop=!0,c.type=r,c.frequency.value=n,c.Q.value=s,l.gain.setValueAtTime(e,i),l.gain.exponentialRampToValueAtTime(1e-4,i+t),o.connect(c).connect(l).connect(a),o.start(i,Math.random()),o.stop(i+t+.02)}var Ny={step:(i=1)=>{let t=Ce();Yn(t,.07,.25*i,420+Math.random()*160,1.2),pe(110,t,.06,.16*i,"sine",60)},key:(i=1)=>Yn(Ce(),.025,.05*i,2400+Math.random()*1500,2),grab:()=>Yn(Ce(),.14,.2,900,.8),catch:(i=1)=>{let t=Ce();pe(150,t,.16,.7,"sine",55),Yn(t,.09,.5,700,.7),[0,4,7,12].forEach((e,n)=>pe(523*2**((e+Math.min(i-1,5)*2)/12),t+.07+n*.06,.32,.17,"triangle"))},wrong:()=>{let i=Ce();pe(210,i,.2,.22,"square",170),pe(160,i+.17,.34,.22,"square",105)},alert:(i=1)=>{let t=Ce();pe(880,t,.09,.14*i,"triangle",1320)},cough:()=>{let i=Ce();for(let t of[0,.2])Yn(i+t,.11,.55,850,1.4),pe(230,i+t,.09,.16,"sawtooth",150)},slack:()=>pe(520,Ce(),.08,.09,"sine",700),hide:()=>pe(600,Ce(),.07,.07,"sine",380),strike:()=>{let i=Ce();pe(140,i,.3,.8,"sine",45),Yn(i,.16,.6,500,.6),[392,370,349,330].forEach((t,e)=>pe(t,i+.18+e*.17,e===3?.7:.2,.17,"sawtooth"))},ring:()=>{let i=Ce();for(let t=0;t<2;t++)for(let e=0;e<10;e++)pe(e%2?1180:960,i+t*.75+e*.045,.045,.12,"square")},dark:()=>{let i=Ce();pe(200,i,.9,.3,"sawtooth",32),Yn(i,.06,.5,1800,1)},light:()=>{let i=Ce();Yn(i,.05,.4,2200,1),pe(120,i,.4,.12,"sawtooth",240)},tea:()=>{let i=Ce();[784,988,1175].forEach((t,e)=>pe(t,i+e*.12,.5,.15,"sine"))},bell:()=>{let i=Ce();[659,523,587,392].forEach((t,e)=>{pe(t,i+e*.42,1.1,.2,"sine"),pe(t*2.01,i+e*.42,.6,.05,"sine")})},win:()=>{let i=Ce();[523,659,784,1047,784,1047].forEach((t,e)=>pe(t,i+e*.12,.35,.18,"triangle"))},lose:()=>{let i=Ce();[440,392,349,294].forEach((t,e)=>pe(t,i+e*.2,.4,.16,"triangle"))},cue:({k:i,v:t,pan:e})=>{let n=Ce(),s=me.createStereoPanner?me.createStereoPanner():me.createGain();if(s.pan&&(s.pan.value=e),s.connect(Cr),i==="snack"||i==="dessert")for(let r=0;r<4;r++)Yn(n+r*.12,.05,.85*t,2600+r%2*900,1.6,"bandpass",s);else if(i==="nap")Yn(n,.5,.28*t,380,2.2,"bandpass",s),pe(92,n,.5,.2*t,"sawtooth",70,s),Yn(n+.7,.45,.16*t,1100,1.6,"bandpass",s);else if(i==="phone")pe(1319,n,.16,.16*t,"sine",null,s),pe(1047,n+.13,.3,.16*t,"sine",null,s);else if(i==="coffee")for(let r=0;r<5;r++)pe(260+r%3*70,n+r*.09,.07,.16*t,"sine",420,s);else for(let r=0;r<4;r++)pe(620-r*40,n+r*.1,.07,.2*t,"triangle",760-r*40,s)},tap:()=>pe(660,Ce(),.05,.08,"sine",820)},Te=(i,t)=>{me&&yu&&me.state==="running"&&Ny[i](t)},Fy=[0,null,7,null,3,null,7,10,-2,null,5,null,2,null,5,8],ky=[12,null,null,15,null,19,null,null,10,null,14,null,null,17,null,15,null,12,null,null,7,null,10,null,null,14,null,10,null,null,5,null],Mu=i=>{Ra=i};function Pr(i){clearInterval(_u),_u=null,!(!i||!me)&&(is=Ce()+.1,_u=setInterval(()=>{if(me.state!=="running")return;is<Ce()-1&&(is=Ce()+.05);let t=.235-Ra*.045;for(;is<Ce()+.25;){let e=Fy[Mc%16],n=ky[Mc%32];e!==null&&pe(110*2**(e/12),is,.24,.6,"triangle",null,Ir),n!==null&&Ra<.7&&pe(220*2**(n/12),is,.3,.32,"sine",null,Ir),Ra>.3&&Yn(is,.03,.3*Ra,6500,1,"highpass",Ir),Mc++,is+=t*(Mc%2?1.12:.88)}},60))}var Ct=(i,t=document)=>t.querySelector(i),Nr=(i,t=document)=>[...t.querySelectorAll(i)],$n=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),La=Ct("#hud"),Lr=Ct("#screen"),Ie=Ct("#sheet"),Ca=Ct("#pad"),bc=Ct("#stick"),Sc=document.documentElement,k0=matchMedia("(pointer:coarse)").matches;k0?Sc.classList.add("touch"):Sc.classList.add("keys");var Tt,lt,Ia=null,Fs="home",ee=null,Sn=!1,Un=0,Dr=1,I0=0,Ut={sx:0,sy:0,keys:new Set,sneak:!1,shift:!1,grab:!1,hold:null,ctx:!1},zy=[[jn.x,jn.mid-jn.x],[jn.mid,jn.x+jn.w-jn.mid]];function Au(i,t="button",e=!1){return`<div class="chart">${zy.map(([n,s])=>`<div class="half" style="--w:${s}">${Tn.filter(r=>r.chart[0]>=n&&r.chart[0]<n+s).map(r=>{let[a,o,c,l]=r.chart,h=i(r)||{},f=`left:${(a-n)/s*100}%;top:${(o-jn.y)/jn.h*100}%;width:${c/s*100}%;height:${l/jn.h*100}%`,u=r.vacant||r.boss&&!e||t!=="button"?"div":"button";return`<${u} class="seat ${r.tall?"tall":""} ${r.vacant?"none":""} ${r.boss?"boss":""} ${h.cls||""}" style="${f}" ${u==="button"?`data-seat="${r.id}" aria-label="${$n(qn(r.id))}"`:""}>${r.boss?`<b>${$n(qn("boss"))}</b>`:r.id==="-"?"":`<i>${r.id}</i>`}${r.vacant||r.boss?"":`<b>${$n(ns(r.id))}</b>`}${h.html||""}</${u}>`}).join("")}</div>`).join("")}</div>`}var wc=i=>`<canvas class="face" data-face="${i}" width="220" height="220" aria-hidden="true"></canvas>`,O0=i=>i==="nap"?{o:{pose:"stand",face:"sleep"}}:{e:{state:"slack",kind:i}};function By(){let i=Ps.map(t=>[t.id,$t.tally[t.id]||0]).filter(t=>t[1]).sort((t,e)=>e[1]-t[1]).slice(0,3);return i.length<3?"":`<div class="rank"><h3>${ae("crown")}摸魚榜</h3><div>${i.map(([t,e])=>`<div>${wc(t)}<b>${$n(qn(t))}</b><small>被抓 ${e} 次</small></div>`).join("")}</div></div>`}var P0=()=>`<section class="pay"><h3>${ae("cash")}今日薪水排名</h3><ol>${lt.payroll().map(({pay:i,ids:t},e)=>`<li${i<Gs.day?' class="cut"':""}><div><small>第 ${e+1} 名</small><b>${i} 元</b></div><span>${t.map(n=>`<i class="${ns(n)?"":"no"}${n===lt.me.id?" me":""}">${$n(ns(n)||n)}</i>`).join("")}</span></li>`).join("")}</ol></section>`,Ec=i=>[0,1,2].map(t=>ae("star").replace("<svg",`<svg class="${t<i?"on":""}"`)).join(""),Ru={home:()=>`<section class="home"><h1>摸魚辦公室</h1><div class="cells two"><button data-go="boss"><em>抓偷懶</em><b>${$n(Rr("當老闆"))}</b></button><button data-go="staff"><em>偷偷摸魚</em><b>當員工</b></button></div><div class="row"><button class="pill" data-go="roster">${ae("users")}名單</button>${pu()?`<button class="pill" data-act="pass">${ae("lock")}輸入密語</button>`:""}<button class="pill" data-act="sound" aria-label="聲音">${ae($t.sound?"sound":"mute")}</button></div></section>`,boss:()=>bu("今天星期幾",`<div class="cells days">${Vs.map((i,t)=>{let e=$t.days[t]||{};return`<button data-day="${t}"><em>${i.n}</em><b>${i.over?"不限":`抓 ${i.goal} 個`}</b><small>${i.note}</small><span class="st">${i.over?e.best?`<small>最多 ${e.best} 個</small>`:"":Ec(e.stars||0)}</span></button>`}).join("")}</div>${By()}`),staff:()=>bu("坐哪一格",`<div class="cells seg">${Wa.map((i,t)=>`<button data-boss="${t}" class="${t===($t.lv||0)?"on":""}" aria-pressed="${t===($t.lv||0)}"><b>${$n(Rr(i.n))}</b><small>${i.note}</small><span class="st">${Ec(($t.bosses[t]||{}).stars||0)}</span></button>`).join("")}</div><div class="scroll">${Au(i=>({cls:i.id===$t.seat?"on":""}))}</div><button class="go" data-act="work" ${$t.seat?"":"disabled"}>${$t.seat?`${$n(qn($t.seat))} 上班`:"先選座位"}</button>`),roster:()=>bu("名單",`<div class="scroll">${Au(()=>({}),"button",!0)}</div>${pu()?`<div class="foot"><button class="go" data-act="pass">${ae("lock")}輸入密語</button></div>`:""}`,`<button class="pill" data-act="paste">${ae("paste")}貼上</button><button class="pill" data-act="copy">${ae("copy")}複製</button>`)},bu=(i,t,e="")=>`<section class="page"><div class="head"><button class="ic" data-act="back" aria-label="返回">${ae("back")}</button><h2>${i}</h2>${e}</div><div class="body">${t}</div></section>`;function ss(i){Fs=i;let t=Ct(".scroll",Lr)?.scrollLeft;Lr.innerHTML=Ru[i]?Ru[i]():"";let e=Ct(".scroll",Lr);if(e){let n=Ct(".seat.on",e);e.scrollLeft=t??(n?n.parentNode.offsetLeft+n.offsetLeft-e.clientWidth/2+n.offsetWidth/2:0)}Tt.setFaces(Nr("[data-face]",Lr).map(n=>({cv:n,id:n.dataset.face}))),K0()}function Fr(i,t){Ie.innerHTML=`<div class="card ${t?"wide":""}" role="dialog" aria-modal="true">${i}</div>`,Ie.hidden=!1}var Ac=()=>{Ie.hidden=!0,Ie.innerHTML=""},Fi=i=>{history.pushState({s:i},"",`#${i}`)};function z0(i){Fi(i),B0(i)}function B0(i){if(i==="play"){ee?G0():history.back();return}if(i==="pause"){ee&&!Un?Vy():history.back();return}if(["edit","paste","pass"].includes(i)){history.back();return}Ac(),ee&&Hy(),Ru[i]||(i="home"),ss(i)}addEventListener("popstate",i=>{let t=i.state?.s||"home";if(!Ie.hidden&&t==="roster"){Ac(),ss("roster");return}B0(t)});function H0(i,t,e){ee={mode:i,level:t,seat:e},Un=0,Sn=!1,Dr=1,Ia=null,Ac(),Lr.innerHTML="",Fs="play",lt=new Xs({mode:i,level:t,seat:e,favs:yc()}),Object.assign(Ut,{sneak:!1,shift:!1,grab:!1,hold:null,ctx:!1,sx:0,sy:0}),Ut.keys.clear(),Tt.begin(lt),La.hidden=!1,Cu=5,Ct("#lids").className="",Y0(!0),Yy(),Iu(),Tc={},Us(),Pr(!0),Te("bell");let n=!$t.seen[i];$t.seen[i]=1,ri(),Ns(Rr(n?i==="boss"?"從背後靠近，躡腳就不會被聽到":"按住摸魚，老闆來了就放開":`${lt.cfg.n}　${lt.cfg.note}`),n?4200:2200)}function V0(i,t,e){Fi("pause"),Fi("play"),H0(i,t,e)}function Hy(){ee=null,Sn=!1,Un=0,La.hidden=!0,Pr(!1),Ct("#vig").style.opacity=0,Ct("#lids").className="",W0()}function Vy(){Sn=!0,Ut.hold=null,Ut.ctx=!1,Ut.keys.clear(),Ut.sx=Ut.sy=0,Pr(!1),Ct("#lids").className="",Fr(`<h2>休息一下</h2><div class="btns"><button class="go" data-act="resume">${ae("play")}繼續</button><button class="go alt" data-act="again">${ae("again")}重來</button><button class="go alt" data-act="quit">${ae("home")}離開</button></div>`)}function G0(){Sn=!1,Ac(),Us(),Pr(!0)}function Gy(){var a,o,c,l;let i=lt.over,t=ee.mode==="boss",e=lt.cfg;Pr(!1);let n,s={};if(t){let h=(a=$t.days)[o=ee.level]||(a[o]={}),f=e.over&&lt.caught>(h.best||0),u={},d=null;h.best=Math.max(h.best||0,lt.caught),h.stars=Math.max(h.stars||0,i.stars);for(let g of lt.log)u[g.id]=(u[g.id]||0)+1,$t.tally[g.id]=($t.tally[g.id]||0)+1,(!d||u[g.id]>u[d])&&(d=g.id),g.id===d&&(s=O0(g.kind));ri(),n=`<h2>${i.why==="hearts"?"冤枉太多人了":e.over?f?"新紀錄":"下班":i.win?"準時下班":"沒抓夠"}</h2>${e.over?"":`<div class="stars">${Ec(i.stars)}</div>`}<div class="nums"><div><b>${lt.caught}</b>抓到</div><div><b>${lt.wrong}</b>冤枉</div><div><b>${lt.score}</b>分數</div></div>${P0()}${d&&u[d]>1?`<div class="king">${wc(d)}<div><small>今日摸魚王</small><b>${$n(qn(d))}</b></div><em>${u[d]} 次</em></div>`:""}${Au(g=>({html:u[g.id]?`<em>${u[g.id]>1?u[g.id]:"抓"}</em>`:""}),"div")}`}else{let h=(c=$t.bosses)[l=ee.level]||(c[l]={});h.stars=Math.max(h.stars||0,i.stars),ri();let f=Object.entries(lt.funBy).sort((u,d)=>d[1]-u[1]).slice(0,4);s=i.win?{o:{pose:"cheer",face:"fun"}}:i.why==="strikes"?{e:{state:"scold"}}:{e:{sweat:1}},n=`${wc(lt.me.id)}<h2>${i.win?"摸魚成功":i.why==="strikes"?"被請去會議室":"今天太認真了"}</h2><div class="stars">${Ec(i.stars)}</div>${P0()}${f.length?`<div class="list">${f.map(([u,d])=>`<div>${ae(u)}${Xe[u].n}<b>${Math.round(d)}</b></div>`).join("")}</div>`:""}`}let r=t&&i.win&&!e.over&&ee.level<Vs.length-1;Te(i.win?"win":"lose"),history.replaceState({s:"result"},"","#result"),Fr(`<button class="ic share" data-act="share" aria-label="分享">${ae("share")}</button>${n}<div class="btns h">${r?`<button class="go full" data-act="next">${Vs[ee.level+1].n}</button>`:""}<button class="go ${r?"alt":""}" data-act="again">${ae("again")}再一次</button><button class="go alt" data-act="quit">${ae("home")}離開</button></div>`,t),Ct(".card",Ie).classList.toggle("mine",!t),Tt.setFaces(Nr("[data-face]",Ie).map(h=>({cv:h,id:h.dataset.face,...s})))}async function Wy(){let i=location.protocol==="https:"?location.origin+location.pathname:"https://graceyiyo-cloud.github.io/moyu-office/",t=lt.cfg,e=ee.mode==="boss"?`我在摸魚辦公室${t.n}抓到 ${lt.caught} 個人偷懶，換你試試`:lt.over.win?`我在${t.n}眼皮底下摸魚成功，換你試試`:`我摸魚被${t.n}抓到了，換你試試`;try{navigator.share?await navigator.share({text:e,url:i}):(await navigator.clipboard.writeText(`${e}
${i}`),Ur("已複製，可以貼到 LINE"))}catch(n){n.name!=="AbortError"&&Ur("無法分享")}}function W0(){lt=new Xs({mode:"boss",level:0,favs:yc()}),Ia=new qr(lt,.7),Tt.fps=!1,Tt.begin(lt),Tt.rig.yaw=2.7}var Tc={},L0;function Ns(i,t=1800){let e=Ct("#toast");e.textContent=i,e.classList.add("on"),clearTimeout(L0),L0=setTimeout(()=>e.classList.remove("on"),t)}var Cu=-9;function Ni(i,t){$t.seen[i]||lt.t<Cu||Ct("#toast").classList.contains("on")||(Cu=lt.t+7,$t.seen[i]=1,ri(),Ns(t,3400))}function X0(i,t=34){let e=Tt.h<520?90:176,n=Tt.h<520?90:Tt.w<Tt.h?250:130,s=(Tt.h-e-n)/2;return{x:Tt.w/2-Math.sin(i)*(Tt.w/2-t),y:e+s-Math.cos(i)*s}}var q0=i=>pn(Math.atan2(i.x-lt.me.x,i.z-lt.me.z)-Tt.rig.yaw);function Xy(i,t){let e=lt.byId[i.id],n=Wt(e,lt.me),s=Tt.screen(t.px,1.75,t.pz),r=s.ok&&s.x>20&&s.x<Tt.w-20&&s.y>110&&s.y<Tt.h-120,a=q0(e);if(Te("cue",{k:i.kind,v:_e(1.1-n/10,.12,1),pan:_e(-Math.sin(a),-1,1)*.8}),r&&(n<1.9||lt.exposed(e))||Nr(".cue").length>2)return;let o=r?{x:_e(s.x,50,Tt.w-50),y:s.y}:X0(a,54),c=document.createElement("div");for(let l=0;l<3;l++)Nr(".cue").some(h=>Math.abs(h.offsetLeft-o.x)<104&&Math.abs(h.offsetTop-o.y)<28)&&(o.y+=o.y<Tt.h/2?30:-30);c.className="cue",c.textContent=Qu[i.kind],c.style.cssText=`left:${o.x}px;top:${o.y}px;font-size:${Math.round(26-n)}px`,La.prepend(c),setTimeout(()=>c.remove(),1500),r||Ni("cue","聽到聲音了，往那邊找")}function qy(){let i=lt.me,t=Sc.classList.contains("keys")&&!k0;if(ee.mode==="boss"){let e=lt.staff.find(n=>n.state==="slack"&&Wt(n,i)<7&&lt.exposed(n)&&Tt.screen(n.x,1.4,n.z).ok);e&&Ni("icon","有圖示就是在偷懶，靠近按抓"),e&&e.aware>.45&&!i.crouch&&Ni("ring","圈圈滿了就會收手，試試躡腳"),lt.staff.some(n=>(n.state==="print"||n.paper)&&Wt(n,i)<3.5)&&Ni("print","去影印的人在做事，不能抓")}else lt.sus>.18&&i.state==="slack"&&Ni("seen","被看到了，先放開"),i.state==="slack"&&(lt.fresh[i.kind]??1)<gn.stale+.08&&Ni("stale","同一招膩了，換一個"),lt.work<24&&Ni("work","工作條快沒了，放開做點事"),lt.strikes&&lt.boss.st==="stare"&&Ni("glare",Rr("等老闆走開再摸")),lt.t>18&&i.sit&&lt.sus<.05&&Ni("stand",t?"按方向鍵可以離開座位":"推搖桿可以離開座位")}function Yy(){let i=lt.cfg;La.dataset.m=ee.mode,Ct("#goal").innerHTML=ee.mode==="staff"?'<div class="meters"><div class="f"><span>摸魚</span><u><s></s></u></div><div class="w"><span>工作</span><u><s></s></u></div></div>':i.over?'<div class="count">抓到<b>0</b>個</div>':`<div class="stamps">${Array.from({length:i.goal},(t,e)=>`<i>${e+1}</i>`).join("")}</div>`,Ct("#eye").innerHTML=ae("eye"),Ct("#eye").hidden=!0,Ct("#warn").innerHTML=ae("foot")}function Iu(){Ct("#lives").innerHTML=ee.mode==="boss"?[0,1,2].map(i=>ae("heart").replace("<svg",`<svg class="${i<lt.hearts?"on":""}"`)).join(""):[0,1,2].map(i=>`<i class="slip ${i<lt.strikes?"on":""}">${i<lt.strikes?"警":""}</i>`).join("")}var Pa="";function Y0(i){let t=ee.mode==="boss"?"boss":lt.me.sit&&!lt.ctxOn?"sit":"up";t===Pa&&!i||(Pa=t,Ca.className=t==="boss"?"":`staff ${t}`,La.classList.toggle("sit",t==="sit"),Ca.innerHTML=t==="boss"?`<button class="act" data-k="sneak" aria-pressed="false">${ae("foot")}躡腳<kbd>Shift</kbd></button><button class="act big idle" data-k="grab">${ae("grab")}抓<kbd>空白鍵</kbd></button>`:t==="sit"?`<div class="acts">${mn.map((e,n)=>`<button class="act" data-hold="${e}">${ae(e)}${{phone:"手機",snack:"零食",shop:"網拍",video:"影片",nap:"睡覺"}[e]}<u><s></s></u><kbd>${n+1}</kbd></button>`).join("")}</div>`:'<button class="act big ctx" data-k="ctx" disabled></button>',Tc.ctx=null)}var fn=(i,t,e)=>{Tc[i]!==t&&(Tc[i]=t,e(t))};function D0(i,t,e,n){let s=document.createElement("div");s.className="seal",s.style.transform=`translate(${e}px,${n}px)`,s.innerHTML=`<b>${i}</b><i>${t}</i><i>薪水 −${Gs.cut}</i>`,document.body.append(s),setTimeout(()=>s.remove(),960)}function $y(i,t){let e=lt.len,n=1-lt.left/Math.max(e,lt.left),s=Math.floor((9+n*9)*12)*5;if(fn("t",lt.cfg.over?Math.ceil(lt.left):s,r=>{Ct("#clock b").textContent=lt.cfg.over?`${r} 秒`:`${String(r/60|0).padStart(2,"0")}:${String(r%60).padStart(2,"0")}`}),fn("d",Math.round(n*200),r=>{Ct("#clock s").style.transform=`scaleX(${r/200})`}),fn("late",lt.left<12,r=>Ct("#clock").classList.toggle("late",r)),ee.mode==="boss")fn("n",lt.caught,r=>{lt.cfg.over?Ct("#goal b").textContent=r:[...Ct(".stamps").children].forEach((a,o)=>{o<r&&!a.classList.contains("on")&&(a.className="on new",a.textContent="抓")})}),fn("tg",!!lt.target,r=>Ct("[data-k=grab]").classList.toggle("idle",!r)),fn("sn",Ut.sneak||Ut.shift,r=>{let a=Ct("[data-k=sneak]");a.classList.toggle("on",r),a.setAttribute("aria-pressed",r)});else{Y0();let r=lt.fun/lt.cfg.goal;fn("f",Math.round(r*300),u=>{Ct(".f s").style.transform=`scaleX(${u/300})`}),fn("w",Math.round(lt.work),u=>{Ct(".w s").style.transform=`scaleX(${u/100})`,Ct(".w").classList.toggle("low",u<22)});let a=lt.sus;if(fn("e",a>.02||lt.boss.st==="stare",u=>{Ct("#eye").hidden=!u}),fn("s",Math.round(a*40),u=>{Ct("#eye").style.setProperty("--p",u/40),Ct("#vig").style.opacity=Math.max(0,u/40-.15)}),Pa==="sit")for(let u of mn){let d=Math.round(((lt.fresh[u]??1)-gn.stale)/(1-gn.stale)*20);fn(`k${u}`,d,()=>{Ct(`[data-hold=${u}] s`).style.transform=`scaleX(${d/20})`}),fn(`h${u}`,Ut.hold===u,g=>Ct(`[data-hold=${u}]`).classList.toggle("down",g))}if(Pa==="up"){let u=lt.ctxOn||lt.ctx;fn("ctx",u?u.kind+u.n:"-",()=>{let d=Ct("[data-k=ctx]");d.disabled=!u,d.innerHTML=u?`${ae(u.kind)}${u.n}<kbd>空白鍵</kbd>`:ae("walk")})}fn("lid",lt.me.state==="slack"&&lt.me.kind==="nap",u=>{Ct("#lids").className=u?"on":""});let o=lt.boss,c=Wt(o,lt.me),l=Tt.screen(Tt.people.boss.px,1.2,Tt.people.boss.pz),h=Ct("#warn"),f=c<7.5&&o.st!=="sit"&&!(l.ok&&l.x>0&&l.x<Tt.w&&l.y>0&&l.y<Tt.h);if(fn("wn",f,u=>{h.hidden=!u}),f){let u=X0(q0(o));h.style.transform=`translate(${u.x}px,${u.y}px) scale(${1.15-c*.05})`,h.style.opacity=_e(1.3-c/8,.35,1)}}}var Su=i=>{try{navigator.vibrate?.(i)}catch{}};function Zy(){for(let i of lt.events.splice(0)){if(!ee)continue;let t=i.id&&Tt.people[i.id],e=t&&Tt.screen(t.px,1.1,t.pz),n=t?_e(1.2-Math.hypot(t.px-lt.me.x,t.pz-lt.me.z)/9,0,1):1;if(i.t==="catch"&&(Te("catch",i.combo),Su(45),Tt.burst(t.px,t.pz),Tt.shake=.8,Dr=.25,D0(i.combo>1?`連抓 ${i.combo}`:"抓到",`${$n(qn(i.id))}　+${i.pts}`,_e(e.x,105,Tt.w-105),_e(e.y,190,Tt.h-220))),i.t==="wrong"&&(Te("wrong"),Su([30,40,30]),Tt.shake=.5,Iu(),Ns(`${qn(i.id)}${i.out?"只是路過":"在認真工作"}`)),i.t==="cue"&&Xy(i,t),i.t==="miss"&&Te("grab"),i.t==="alert"&&n>.1&&Te("alert",n),i.t==="cough"&&n>.1&&Te("cough"),i.t==="slack"&&Te("slack"),i.t==="npc"&&(Te("catch",1),Ns(`${qn(i.id)}被抓了，趁現在`)),i.t==="strike"&&(Te("strike"),Su([80,50,120]),Tt.shake=1.2,Ut.hold=null,Ut.ctx=!1,Iu(),D0("抓到了",i.why==="away"?"打分機找不到人":`警告 ${i.n}／3`,Tt.w/2,Tt.h*.42)),i.t==="call"&&(Te("ring"),Ns(Rr("工作沒進度，老闆來找你了"),2600)),i.t==="lecture"&&Ns("好險，有在位子上"),i.t==="sit"&&(Ut.ctx=!1,Te("hide")),i.t==="event"){let s={tea:["下午茶來了","點心收走了"],dark:["停電了","電來了"]}[i.type];Ns(s[i.on?0:1],2400),Te(i.type==="dark"?i.on?"dark":"light":"tea")}i.t==="end"&&(Un=1.7,Ut.hold=null,Ut.ctx=!1,Te("bell"))}}var wu=0,Eu=0,U0=0;function $0(i){requestAnimationFrame($0);let t=Math.min(.05,(i-I0)/1e3||.016);if(I0=i,Tt.drawFaces(t),Tt.drawHairs(),Sn){document.hidden||Tt.r.render(Tt.scene,Tt.cam);return}let e=0,n=0;if(Dr+=(1-Dr)*Math.min(1,t*4),Ia){lt.step(t,Ia.input(t)),lt.events.length=0,lt.over&&(lt=new Xs({mode:"boss",level:0,favs:yc()}),Ia=new qr(lt,.7)),Tt.frame(t,lt,{demo:!0});return}if(ee){if(Un){if((Un-=t)<=0){Un=.001,Sn=!0,Gy();return}}else{let s=Ut.keys,r=Ut.sx+(s.has("d")?1:0)-(s.has("a")?1:0),a=Ut.sy+(s.has("w")?1:0)-(s.has("s")?1:0),o=Tt.rig.yaw;e=Math.sin(o)*a-Math.cos(o)*r,n=Math.cos(o)*a+Math.sin(o)*r,s.has("q")&&(Tt.rig.yaw+=t*2.2),s.has("e")&&(Tt.rig.yaw-=t*2.2);let c={mx:e,mz:n,sneak:Ut.sneak||Ut.shift,grab:Ut.grab,hold:Ut.hold,ctx:Ut.ctx};lt.step(t*Dr,c),Ut.grab=!1,Zy(),Jy(t)}Tt.frame(t,lt,{mx:e,mz:n,moving:Math.min(1,Math.hypot(e,n)),zoom:.86+.14*Dr,party:Un&&lt.over.win&&ee.mode==="staff"}),ee&&($y(),Un||qy())}}function Jy(i){let t=lt.me,e=lt.boss;if(t.v>.4&&(wu+=t.v*i,wu>.72&&(wu=0,Te("step",e.crouch?.12:.55))),ee.mode==="staff"){let n=Wt(e,t);e.v>.3&&(Eu+=e.v*i,Eu>.7&&(Eu=0,n<9&&Te("step",1.5*(1-n/9)+.1))),Mu(_e(Math.max(lt.sus*1.4,n<5&&e.st!=="sit"?.5:0),0,1))}else Mu(lt.left<14?.8:lt.staff.some(n=>n.aware>.5&&Wt(n,e)<4)?.45:0);(U0-=i)<0&&(U0=.05+Math.random()*.28,Te("key",.5))}function Ky(){let i=Tt.canvas,t=new Map,e=0,n=(o,c)=>{let l=c.clientX-o.x,h=c.clientY-o.y,f=Math.hypot(l,h),u=46;f>u&&(o.x+=l*(1-u/f)*.6,o.y+=h*(1-u/f)*.6,l*=u/f,h*=u/f),Ut.sx=Math.abs(l)<5?0:l/u,Ut.sy=Math.abs(h)<5?0:-h/u,bc.style.cssText=`left:${o.x-58}px;top:${o.y-58}px;bottom:auto`,bc.firstChild.style.transform=`translate(${l}px,${h}px)`};i.addEventListener("pointerdown",o=>{if(Us(),!ee||Sn)return;i.setPointerCapture(o.pointerId);let c=o.pointerType!=="mouse"&&o.clientX<innerWidth*.5&&![...t.values()].some(h=>h.k==="s"),l={k:c?"s":"l",x:o.clientX,y:o.clientY};t.set(o.pointerId,l),c&&n(l,o)}),i.addEventListener("pointermove",o=>{let c=t.get(o.pointerId);if(!c)return;if(c.k==="s"){n(c,o);return}let l=Tt.rig,h=[...t.values()].filter(g=>g.k==="l"),f=o.clientX-c.x,u=o.clientY-c.y;if(c.x=o.clientX,c.y=o.clientY,h.length===2){let g=Math.hypot(h[0].x-h[1].x,h[0].y-h[1].y);e&&(l.dist=_e(l.dist*e/g,3,11)),e=g;return}let d=.0058;l.yaw=pn(l.yaw-f*d*(Tt.fps?.8:1)),l.pitch=_e(l.pitch+u*d*.7,Tt.fps?.1:.22,1.3),l.look=Tt.time});let s=o=>{let c=t.get(o.pointerId);c&&(t.delete(o.pointerId),e=0,c.k==="s"&&(Ut.sx=Ut.sy=0,bc.style.cssText="",bc.firstChild.style.transform=""))};for(let o of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(o,s);i.addEventListener("wheel",o=>{ee&&!Sn&&(Tt.rig.dist=_e(Tt.rig.dist*(1+Math.sign(o.deltaY)*.09),3,11))},{passive:!0}),addEventListener("contextmenu",o=>{o.target.closest(".field")||o.preventDefault()}),Ca.addEventListener("pointerdown",o=>{let c=o.target.closest(".act");if(!(!c||c.disabled||Sn||Un)){if(o.preventDefault(),Us(),c.dataset.k==="sneak"){Ut.sneak=!Ut.sneak;return}try{c.setPointerCapture(o.pointerId)}catch{}c.classList.add("down"),c.dataset.hold?Ut.hold=c.dataset.hold:c.dataset.k==="grab"?Ut.grab=!0:Ut.ctx=!0}});let r=o=>{let c=o.target.closest?.(".act");c?.classList.remove("down"),c?.dataset.hold&&Ut.hold===c.dataset.hold&&(Ut.hold=null,Te("hide")),c?.dataset.k==="ctx"&&(Ut.ctx=!1)};for(let o of["pointerup","pointercancel","lostpointercapture"])Ca.addEventListener(o,r);addEventListener("pointerup",()=>{!Ut.keyCtx&&Pa==="up"&&!Ct(".act.down",Ca)&&(Ut.ctx=!1)});let a={ArrowUp:"w",ArrowDown:"s",ArrowLeft:"a",ArrowRight:"d",KeyW:"w",KeyA:"a",KeyS:"s",KeyD:"d",KeyQ:"q",KeyE:"e"};addEventListener("keydown",o=>{if(o.target.closest?.(".field"))return;if(o.code==="Escape"){Fs==="play"&&ee&&!Un&&!Sn?history.back():ee&&Sn&&!lt.over?Lu("resume"):(Fs!=="home"||!Ie.hidden)&&history.back();return}if(!ee||Sn||Un)return;if(Sc.classList.add("keys"),a[o.code]){Ut.keys.add(a[o.code]),o.preventDefault();return}if(o.repeat){o.code==="Space"&&o.preventDefault();return}o.code.startsWith("Shift")&&(Ut.shift=!0),o.code==="KeyC"&&(Ut.sneak=!Ut.sneak),o.code==="KeyV"&&Z0(),o.code==="Space"&&(o.preventDefault(),ee.mode==="boss"?Ut.grab=!0:(Ut.ctx=!0,Ut.keyCtx=!0));let c=+o.code.replace("Digit","");ee.mode==="staff"&&c>=1&&c<=5&&(Ut.hold=mn[c-1])}),addEventListener("keyup",o=>{a[o.code]&&Ut.keys.delete(a[o.code]),o.code.startsWith("Shift")&&(Ut.shift=!1),o.code==="Space"&&(Ut.ctx=!1,Ut.keyCtx=!1);let c=+o.code.replace("Digit","");c&&Ut.hold===mn[c-1]&&(Ut.hold=null,Te("hide"))}),addEventListener("blur",()=>{Ut.keys.clear(),Ut.shift=!1,Ut.hold=null,Ut.ctx=!1}),document.addEventListener("visibilitychange",()=>{C0(document.hidden),document.hidden&&ee&&!Sn&&!Un&&(Sn=!0,history.back())})}function Z0(){Tt.fps=!Tt.fps;let i=Tt.rig;Tt.fps?(i.pitch=.62,i.yaw=lt.me.yaw):i.pitch=i.p0,i.look=Tt.time}var fe=null;function jy(i){fe={...Ls(i),id:i},Fi("edit");let t=i==="boss",e=t?"老闆":`分機 ${i}`;Fr(`${wc(i)}<input class="field" maxlength="8" placeholder="${e}" value="${$n(ns(i))}" aria-label="${e}的姓名"><div class="who" role="group" aria-label="角色"><button data-who="0">女生</button><button data-who="1">男生</button></div><div class="hair"><span aria-live="polite"></span><button class="ic specs" data-specs="1" aria-label="眼鏡">${ae("glasses")}</button></div><div class="hairs" role="group" aria-label="髮型"></div><div class="tones" role="group" aria-label="髮色">${Ma.map((n,s)=>`<button data-tone="${s}" aria-label="${ba[s]}" style="--c:${n}"></button>`).join("")}</div>${t?"":`<div class="favs"><span>最愛</span>${mn.map(n=>`<button data-fav="${n}">${ae(n)}${xc[n]}</button>`).join("")}</div>`}<button class="go" data-act="done">儲存</button>`),Ct(".card",Ie).classList.add("edit"),J0(),Ct(".hairs",Ie).addEventListener("wheel",n=>{let s=n.currentTarget;s.scrollWidth>s.clientWidth&&!n.deltaX&&(s.scrollLeft+=n.deltaY,n.preventDefault())},{passive:!1})}function J0(){let i=(a,o)=>Nr(a,Ie).forEach(c=>{let l=o(c.dataset);c.classList.toggle("on",l),c.setAttribute("aria-pressed",l)}),t=Ct(".hairs",Ie),e=Kd(fe.m),n=String(!!fe.m),s=n+fe.c,r=t.dataset.sex!==n;if(r&&(t.dataset.sex=n,t.innerHTML=e.map(a=>`<button data-hair="${a}" aria-label="${Rs[a]}"><canvas width="128" height="128"></canvas></button>`).join("")),Ct(".hair span",Ie).textContent=Rs[fe.h],i("[data-who]",a=>a.who==="1"==!!fe.m),i("[data-hair]",a=>+a.hair===fe.h),i("[data-tone]",a=>+a.tone===fe.c),i("[data-specs]",()=>!!fe.g),i("[data-fav]",a=>a.fav===fe.f),r){let a=Ct(".on",t);t.scrollLeft=a.offsetLeft-(t.clientWidth-a.offsetWidth)/2}if(t.dataset.tint!==s){t.dataset.tint=s;let a=Nr("canvas",t);Tt.setHairs(fe.id,e.map((o,c)=>({cv:a[c],look:{m:!!fe.m,h:o,c:fe.c}})),e.indexOf(fe.h))}Tt.setFaces([{cv:Ct(".face",Ie),id:fe.id,look:{...fe},...fe.f?O0(fe.f):{}}])}function Qy(){Fi("pass"),Fr('<h2>輸入密語</h2><input class="field" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="done" aria-label="密語" aria-describedby="no"><p id="no" role="alert"></p><button class="go" data-act="unlock">解鎖</button>'),Ct(".card",Ie).classList.add("key");let i=Ct(".field",Ie);i.oninput=()=>{i.classList.remove("bad"),Ct("#no").textContent=""},i.onkeydown=t=>{t.key==="Enter"&&!t.isComposing&&(t.preventDefault(),Lu("unlock"))},i.focus()}async function tv(){let i=Ct(".field",Ie),t=Ct(".go",Ie);if(t.disabled)return;if(!i.value.trim()){i.focus();return}t.disabled=!0;let e=await M0(i.value).catch(()=>!1);t.disabled=!1,e?(ee||Tt.makePeople(),i.isConnected?history.back():ee||ss(Fs),Ur("已顯示姓名")):i.isConnected&&(i.classList.remove("bad"),i.offsetWidth,i.classList.add("bad"),Ct("#no").textContent="密語不對",i.focus(),i.select())}async function Lu(i){if(Us(),Te("tap"),(i==="back"||i==="quit")&&(i==="quit"?history.go(lt.over?-2:-1):history.back()),i==="sound"&&($t.sound=!$t.sound,ri(),vu($t.sound),ss("home")),i==="work"&&$t.seat&&V0("staff",$t.lv||0,$t.seat),i==="resume"&&(Fi("play"),G0()),i==="again"||i==="next"){let t=ee;history.state?.s==="pause"?Fi("play"):history.replaceState({s:"play"},"","#play"),H0(t.mode,t.level+(i==="next"?1:0),t.seat)}if(i==="done"&&(gu(fe.id,Ct(".field",Ie).value,fe),Tt.addPerson(fe.id),history.back()),i==="share"&&Wy(),i==="pass"&&Qy(),i==="unlock"&&tv(),i==="copy"){let t=T0();try{await navigator.clipboard.writeText(t),Ur("已複製")}catch{Fi("paste"),Fr(`<h2>名單</h2><textarea class="field" readonly>${$n(t)}</textarea>`),Ct(".field",Ie).select()}}if(i==="paste"&&(Fi("paste"),Fr('<h2>貼上名單</h2><textarea class="field" placeholder="111 王小明&#10;112 陳小美" aria-label="名單"></textarea><button class="go" data-act="import">套用</button>'),Ct(".field",Ie).focus()),i==="import"){let t=A0(Ct(".field",Ie).value);if(!t){Ct(".field",Ie).focus(),Ur("每行一位：分機 空格 姓名");return}Tt.makePeople(),history.back(),Ur(`已更新 ${t} 位`)}}var N0;function Ur(i){let t=Ct("#note");t||(t=document.createElement("div"),t.id="note",t.setAttribute("role","status"),t.style.cssText="position:fixed;left:50%;bottom:calc(26px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);background:var(--ink);color:var(--paper);padding:9px 18px 10px;border-radius:13px;z-index:9;white-space:nowrap",document.body.append(t)),t.textContent=i,t.hidden=!1,clearTimeout(N0),N0=setTimeout(()=>{t.hidden=!0},2e3)}addEventListener("click",i=>{let t=i.target.closest("button");if(!t)return;let e=t.dataset;e.act?Lu(e.act):e.go?(Us(),Te("tap"),z0(e.go)):e.day?V0("boss",+e.day):e.boss?($t.lv=+e.boss,ri(),ss("staff")):e.seat?(Te("tap"),Fs==="roster"?jy(e.seat):($t.seat=e.seat,ri(),ss("staff"))):e.who||e.hair||e.tone||e.specs||e.fav?(e.who&&(fe=mu(fe.id,fe,e.who==="1")),e.hair&&(fe.h=+e.hair),e.tone&&(fe.c=+e.tone),e.specs&&(fe.g=!fe.g),e.fav&&(fe.f=e.fav),Te("tap"),J0()):t.id==="bPause"?history.back():t.id==="bView"&&Z0()});var F0=Ct('script[src*="?v="]')?.src.split("?v=")[1],Pu=!1;function K0(){if(!(!Pu||Fs!=="home"||ee||!Ie.hidden)){Pu=!1;try{if(Date.now()-(sessionStorage.moyuRenew||0)<2e4)return;sessionStorage.moyuRenew=Date.now(),location.reload()}catch{}}}async function Tu(){if(!(location.protocol!=="https:"||!F0||document.hidden))try{let i=await(await fetch("index.html",{cache:"no-cache"})).text();i.includes("?v=")&&!i.includes(`?v=${F0}`)&&(Pu=!0,K0())}catch{}}var ev=()=>new Promise(i=>{if(location.protocol!=="file:"&&!["localhost","127.0.0.1"].includes(location.hostname))return i();let t=document.createElement("script");t.src="roster.local.js",t.onload=()=>{S0(window.MOYU_ROSTER),i()},t.onerror=()=>i(),document.head.append(t)});(async()=>{await ev(),await b0(),vu($t.sound),Ct("#bView").innerHTML=ae("view"),Ct("#bPause").innerHTML=ae("pause");try{Tt=new vc}catch{Lr.innerHTML='<section class="home"><h1>摸魚辦公室</h1><div class="pill">這個瀏覽器無法顯示 3D，請改用 Chrome</div></section>';return}W0(),Ky();let i=history.state?.s||location.hash.slice(1);history.state?.s&&i!=="home"?["play","result"].includes(i)?history.go(-2):["pause","edit","paste","pass"].includes(i)?history.back():ss(i):["boss","staff","roster"].includes(i)?(history.replaceState({s:"home"},"","#home"),z0(i)):(history.replaceState({s:"home"},"","#home"),ss("home")),requestAnimationFrame($0),"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("sw.js").catch(()=>{}),Tu(),addEventListener("focus",Tu),document.addEventListener("visibilitychange",Tu),window.__moyu={get sim(){return lt},view:Tt,inp:Ut,get game(){return ee}}})();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

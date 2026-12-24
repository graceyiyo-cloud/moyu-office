(()=>{var Pt={x0:-11.4,x1:9.4,z0:-6.1,z1:6.8,h:3};var Xn=.75,Jh=.45,Un=1.12,xe=1.08,Xi=Math.PI/2,yn=0,Wn=Math.PI,Kh=-Math.PI/2,qe=-3.2,Ye=3.2,aa=[-7.875,-6.375,-4.875],oa=[-1.875,-.375,1.125,2.625],Nn={x:18,y:24,w:814,h:290,mid:361.5},hn=[];function bi(i,t,e,n,s,r,o={}){hn.push({id:i,x:t,z:e,yaw:n,block:s,chart:r,sx:t-Math.sin(n)*(Xn/2+Jh),sz:e-Math.cos(n)*(Xn/2+Jh),...o})}var Si=(i,t,e,n,s,r,o,a,c)=>i.forEach((l,h)=>{let f=l[0]==="*";bi(f?l.slice(1):l,t[h],e,n,s,[r+o*h,a,o,c],{vacant:f})});bi("boss",-9,qe,Xi,"A",[18,41,62,124],{boss:!0});Si(["111","113","116"],aa,qe-Xn/2,yn,"A",90,89,41,62);Si(["112","*115","117"],aa,qe+Xn/2,Wn,"A",90,89,103,62);Si(["301","305","602","603"],oa,qe-Xn/2,yn,"B",366,84.2,41,62);Si(["303","302","*-","601"],oa,qe+Xn/2,Wn,"B",366,84.2,103,62);bi("101",-9,Ye,Xi,"C",[19,185,63,123]);Si(["503","203","202"],aa,Ye-Xn/2,yn,"C",82,91.6,185,61.5);Si(["501","502","201"],aa,Ye+Xn/2,Wn,"C",82,91.6,246.5,61.5);Si(["808","807","809","802"],oa,Ye-Xn/2,yn,"D",366,84.2,185,61.5);Si(["806","801","803","805"],oa,Ye+Xn/2,Wn,"D",366,84.2,246.5,61.5);bi("102",6.6,-3.575,yn,"E",[713,24,118,61]);bi("105",6.225,-2.45,Xi,"E",[713,85,59,115],{tall:!0});bi("103",6.975,-2.45,Kh,"E",[772,85,59,115],{tall:!0});bi("107",6.225,-.95,Xi,"E",[713,200,59,114],{tall:!0});bi("106",6.975,-.95,Kh,"E",[772,200,59,114],{tall:!0});var gr=Object.fromEntries(hn.map(i=>[i.id,i])),Yt=(i,t,e,n,s,r)=>({x0:i,x1:t,z0:e,z1:n,h:s,name:r}),jh=[Yt(-9.375,-4.125,qe-.75,qe+.75,.74,"desk"),Yt(-2.625,3.375,qe-.75,qe+.75,.74,"desk"),Yt(-9.375,-4.125,Ye-.75,Ye+.75,.74,"desk"),Yt(-2.625,3.375,Ye-.75,Ye+.75,.74,"desk"),Yt(5.85,7.35,-3.95,-.2,.74,"desk")],Ge=.02,qo=[Yt(-8.625,-4.125,qe-Ge,qe+Ge,Un),Yt(-2.625,3.375,qe-Ge,qe+Ge,Un),Yt(-8.625,-4.125,Ye-Ge,Ye+Ge,Un),Yt(-2.625,3.375,Ye-Ge,Ye+Ge,Un),Yt(-8.625-Ge,-8.625+Ge,qe-.75,qe+.75,Un),Yt(-8.625-Ge,-8.625+Ge,Ye-.75,Ye+.75,Un),Yt(6.6-Ge,6.6+Ge,-3.2,-.2,Un),Yt(5.85,7.35,-3.2-Ge,-3.2+Ge,Un)],ys=[Yt(-9.2,-5,-.28,.28,xe,"cab"),Yt(-1.7,3.2,-.28,.28,xe,"cab"),Yt(3.6,4.16,-6.1,-1,xe,"cab")],qn=Yt(-3.725,-3.025,-.35,.35,3,"pillar"),Yo=[Yt(-10.05,-9.67,-6.05,-5.72,.62,"bin"),Yt(-9.6,-9.22,-6.05,-5.72,.62,"bin")],xr=Yt(-9.12,-8.74,-6.1,-5.74,1.25,"cooler"),ei=Yt(-8.65,-5.7,-6.1,-5.5,.92,"pantry"),_r=Yt(-5.64,-4.8,-6.1,-5.6,1.6,"appliance"),yr=Yt(-4.76,-3.96,-6.1,-5.48,1.75,"fridge"),ca=[{...Yt(-2.65,3.4,-6.1,-5.65,1.5,"locker"),face:yn,n:6},{...Yt(-11.4,-10.95,-4.15,-2.25,1.75,"locker"),face:Xi,n:2},{...Yt(-11.4,-10.95,2.25,4.15,1.5,"locker"),face:Xi,n:2},{...Yt(4.2,8,-6.1,-5.65,1.75,"locker"),face:yn,n:4}],Qh=Yt(8.55,9.4,-6.1,-5.4,1.05,"printer"),Yn=Yt(9.02,9.4,-2.1,1.2,1.95,"shelf"),$o=[Yt(-11.3,-10.8,-6,-5.5,.9,"plant"),Yt(-11.3,-10.85,.1,.55,.9,"plant"),Yt(8.05,8.5,-5.95,-5.5,.9,"plant"),Yt(8.85,9.3,6.25,6.7,.9,"plant"),Yt(8.85,9.3,1.85,2.3,.9,"plant"),Yt(4.45,4.9,6.25,6.7,.9,"plant")],Te={z:-1.2,w:1.7,h:2.15},Ne={x0:4.3,z0:1.7,gate:[2.05,3.15]},_s={w:Yt(Ne.x0-.06,Ne.x0+.06,Ne.z0,Pt.z1,Pt.h),n:Yt(Ne.x0,Pt.x1,Ne.z0-.06,Ne.z0+.06,Pt.h)},tu=[...jh,...ys,qn,...Yo,xr,ei,_r,yr,...ca,Qh,Yn,...$o,_s.n,{..._s.w,z1:Ne.gate[0]},{..._s.w,z0:Ne.gate[1]}],Ud=[...jh,...qo,...ys,qn,xr,ei,_r,yr,...ca,Qh,Yn],la=[{kind:"dessert",x:1.1,z:.72,yaw:Wn},{kind:"dessert",x:1.9,z:.72,yaw:Wn},{kind:"dessert",x:2.6,z:.72,yaw:Wn},{kind:"dessert",x:1.1,z:-.72,yaw:yn},{kind:"dessert",x:1.9,z:-.72,yaw:yn},{kind:"dessert",x:2.6,z:-.72,yaw:yn},{kind:"coffee",x:-7.125,z:-5.15,yaw:Wn},{kind:"coffee",x:-8.65,z:-5.15,yaw:Wn},{kind:"gaze",x:8.95,z:4,yaw:Xi},{kind:"gaze",x:6.5,z:6.35,yaw:yn},{kind:"gaze",x:-10.6,z:6.35,yaw:yn}],ha={kind:"print",x:8.95,z:-4.95,yaw:Wn},Zo=[[-7.9,-5.1],[-3.4,-5.2],[-.6,-5.15],[2.6,-5.15],[6.6,-5.17],[8.6,-3.6],[8.3,.7],[6.8,4.2],[4.2,.4],[4.65,-1.7],[3.82,3.6],[-7.4,-1],[-3.4,-1.4],[.4,-1],[2.8,-1],[-7.4,1],[-3.4,1.4],[.4,1],[2.8,1],[-7.4,5.5],[-3.4,5.5],[.4,5.5],[3,5.5],[-10.5,3.4],[-10.5,-3.6],[-3.4,-3.2],[-3.4,3.2],[-10.2,0]].map(([i,t])=>({x:i,z:t})),eu=.3,pe=(i,t,e)=>i<t?t:i>e?e:i,je=i=>(i=(i+Math.PI)%(Math.PI*2),i<0&&(i+=Math.PI*2),i-Math.PI),Xt=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z);function nu(i,t,e){for(let n=0;n<2;n++){for(let s of tu){let r=pe(i.x,s.x0,s.x1),o=pe(i.z,s.z0,s.z1),a=i.x-r,c=i.z-o,l=Math.hypot(a,c);if(!(l>=t))if(l>1e-6)i.x=r+a/l*t,i.z=o+c/l*t;else{let h=[[i.x-s.x0,-1,0],[s.x1-i.x,1,0],[i.z-s.z0,0,-1],[s.z1-i.z,0,1]].sort((f,u)=>f[0]-u[0])[0];i.x+=h[1]*(h[0]+t),i.z+=h[2]*(h[0]+t)}}for(let s of hn){if(s.id===e)continue;let r=i.x-s.sx,o=i.z-s.sz,a=Math.hypot(r,o),c=t+eu;a<c&&a>1e-6&&(i.x=s.sx+r/a*c,i.z=s.sz+o/a*c)}i.x=pe(i.x,Pt.x0+t,Pt.x1-t),i.z=pe(i.z,Pt.z0+t,Pt.z1-t)}return i}function ua(i,t,e,n,s,r,o){let a=s-t,c=r-e,l=0,h=1;if(Math.abs(a)<1e-6){if(t<i.x0||t>i.x1)return!1}else{let f=(i.x0-t)/a,u=(i.x1-t)/a;if(f>u&&([f,u]=[u,f]),l=Math.max(l,f),h=Math.min(h,u),l>h)return!1}if(Math.abs(c)<1e-6){if(e<i.z0||e>i.z1)return!1}else{let f=(i.z0-e)/c,u=(i.z1-e)/c;if(f>u&&([f,u]=[u,f]),l=Math.max(l,f),h=Math.min(h,u),l>h)return!1}return Math.min(n+(o-n)*l,n+(o-n)*h)<i.h}function fa(i,t,e,n,s,r){for(let o of Ud)if(ua(o,i,t,e,n,s,r))return!1;return!0}var Wi=.25,Le=Math.ceil((Pt.x1-Pt.x0)/Wi),Gi=Math.ceil((Pt.z1-Pt.z0)/Wi),mr=new Uint8Array(Le*Gi),da=i=>Pt.x0+(i+.5)*Wi,pa=i=>Pt.z0+(i+.5)*Wi,iu=(i,t,e=.27)=>{if(i<Pt.x0+e||i>Pt.x1-e||t<Pt.z0+e||t>Pt.z1-e)return!1;let n=e*e,s=(e+eu)**2;for(let r of tu){let o=i-pe(i,r.x0,r.x1),a=t-pe(t,r.z0,r.z1);if(o*o+a*a<n)return!1}for(let r of hn){let o=i-r.sx,a=t-r.sz;if(o*o+a*a<s)return!1}return!0};for(let i=0;i<Gi;i++)for(let t=0;t<Le;t++)mr[i*Le+t]=iu(da(t),pa(i))?1:0;function Xo(i,t){let e=Math.floor((i-Pt.x0)/Wi),n=Math.floor((t-Pt.z0)/Wi),s=null,r=1e9;for(let o=0;o<12;o++){for(let a=n-o;a<=n+o;a++)for(let c=e-o;c<=e+o;c++){if(c<0||a<0||c>=Le||a>=Gi||Math.max(Math.abs(c-e),Math.abs(a-n))!==o||!mr[a*Le+c])continue;let l=Math.hypot(da(c)-i,pa(a)-t);l<r&&(r=l,s=[c,a])}if(s&&o*Wi>r)break}return s}var Nd=(i,t)=>{let e=Xt(i,t),n=Math.ceil(e/.12);for(let s=0;s<=n;s++)if(!iu(i.x+(t.x-i.x)*s/n,i.z+(t.z-i.z)*s/n,.24))return!1;return!0};function vs(i,t){let e=Xo(i.x,i.z),n=Xo(t.x,t.z);if(!e||!n)return[{x:t.x,z:t.z}];let s=e[1]*Le+e[0],r=n[1]*Le+n[0],o=new Float32Array(Le*Gi).fill(1e9),a=new Int32Array(Le*Gi).fill(-1),c=new Uint8Array(Le*Gi),l=[[0,s]];o[s]=0;let h=_=>{l.push(_);let m=l.length-1;for(;m;){let p=m-1>>1;if(l[p][0]<=l[m][0])break;[l[p],l[m]]=[l[m],l[p]],m=p}},f=()=>{let _=l[0],m=l.pop();if(l.length){l[0]=m;let p=0;for(;;){let b=p,S=p*2+1;if(S<l.length&&l[S][0]<l[b][0]&&(b=S),S+1<l.length&&l[S+1][0]<l[b][0]&&(b=S+1),b===p)break;[l[b],l[p]]=[l[p],l[b]],p=b}}return _};for(;l.length;){let[,_]=f();if(c[_])continue;if(c[_]=1,_===r)break;let m=_%Le,p=_/Le|0;for(let b=-1;b<=1;b++)for(let S=-1;S<=1;S++){if(!S&&!b)continue;let M=m+S,P=p+b;if(M<0||P<0||M>=Le||P>=Gi)continue;let R=P*Le+M;if(!mr[R]||c[R]||S&&b&&(!mr[p*Le+M]||!mr[P*Le+m]))continue;let C=o[_]+(S&&b?1.414:1);C<o[R]&&(o[R]=C,a[R]=_,h([C+Math.hypot(M-n[0],P-n[1]),R]))}}let u=[];for(let _=r;_>=0;_=a[_])u.push({x:da(_%Le),z:pa(_/Le|0)});u.reverse();let d=[],g=0;for(;g<u.length-1;){let _=u.length-1;for(;_>g+1&&!Nd(u[g],u[_]);)_--;d.push(u[_]),g=_}return d.length||d.push(u[u.length-1]),d}var un=i=>{let t=Xo(i.sx-Math.sin(i.yaw)*.55,i.sz-Math.cos(i.yaw)*.55);return{x:da(t[0]),z:pa(t[1])}};var Fe={phone:{n:"滑手機",see:.8,hear:1,fov:70,hide:.3,h:1.02,fun:2.6,pts:100},snack:{n:"吃零食",see:1,hear:.7,fov:80,hide:.5,h:1.15,fun:3,pts:100},shop:{n:"逛網拍",see:.8,hear:.8,fov:60,hide:.4,h:1.15,back:!0,fun:3,pts:110},video:{n:"看影片",see:.55,hear:.12,fov:50,hide:.55,h:1.15,back:!0,fun:3.4,pts:120},nap:{n:"打瞌睡",see:0,hear:1.1,fov:0,hide:.95,h:1,fun:3.9,pts:150},chat:{n:"聊天",see:.8,hear:.45,fov:95,hide:.5,h:1.2,fun:6.5,pts:120},dessert:{n:"吃點心",see:.9,hear:.5,fov:80,hide:.45,h:1.45,fun:8.8,pts:120,stand:!0},coffee:{n:"泡咖啡",see:.8,hear:.6,fov:70,hide:.45,h:1.45,fun:8.3,pts:120,stand:!0},gaze:{n:"看風景",see:.5,hear:.9,fov:60,hide:.35,h:1.45,fun:8,pts:120,stand:!0}},Qe=["phone","snack","shop","video","nap"],Ms=[{n:"週一",goal:7,want:6,see:.75,hear:.65,note:"大家都還沒醒"},{n:"週二",goal:8,want:5,see:.95,hear:.8,cough:.7,note:"會咳嗽打暗號"},{n:"週三",goal:9,want:5,see:1.05,hear:.95,cough:.5,glance:.5,events:[["tea",.42,20]],note:"下午茶時間"},{n:"週四",goal:9,want:4,see:1.15,hear:1.05,cough:.6,glance:.8,events:[["dark",.45,18]],note:"好像會停電"},{n:"週五",goal:10,want:4,see:1.25,hear:1.15,cough:.7,glance:1,events:[["tea",.25,20],["dark",.62,16]],note:"心都飛走了"},{n:"加班",over:!0,goal:0,want:5,see:1,hear:1,cough:.5,glance:.6,note:"抓到一個多幾秒"}],su=110,ru=40,au=7,ma=[{n:"佛系老闆",goal:70,r:.42,walk:1.35,rest:[6,10],turn:0,visit:28,first:[6,9],fov:48,cone:!0,events:[["tea",.14,20]],note:"走得慢，常坐著"},{n:"精明老闆",goal:90,r:.72,walk:1.6,rest:[3,6],turn:.25,visit:20,first:[4,7],fov:55,cone:!0,events:[["dark",.2,16]],note:"偶爾突然回頭"},{n:"神出鬼沒",goal:105,r:1,walk:1.8,rest:[2,4],turn:.45,visit:15,first:[2,6],fov:58,events:[["tea",.14,18],["dark",.42,14]],note:"看不到視線範圍"}],ou=120,ga={start:80,up:10,down:3},tn={stale:.6,tire:.04,away:{stale:.15,tire:.1},rest:.08,hide:.6,desk:.3,calm:.32,calmSeen:.18,glare:2.2,soft:.6},xa=i=>Qe[2*((i/100|0)+i%100)%Qe.length],_a={roam:.24,out:2,print:[7,13]},bs={day:1e3,cut:100},vr={phone:["客戶傳來的","我在看時間","家裡有急事","在回公司群組","鬧鐘響了啦"],snack:["早餐還沒吃","血糖有點低","幫大家試吃","丟掉太浪費","這是藥"],shop:["幫公司比價","在找文具","廣告自己跳的","只是看運費"],video:["這是線上課程","廣告關不掉","在學剪片","它自己播的"],nap:["我在想事情","眼睛休息一下","剛滴眼藥水","我在聽電話"],chat:["我們在開會","在交接工作","討論公事啦","對方先開口的"],dessert:["快過期了","我才吃一口","幫忙收拾啦","不吃會壞掉"],coffee:["提神才能加班","幫主管泡的","等水滾而已","順便洗杯子"],gaze:["看會不會下雨","眼睛要看遠方","在找靈感","窗戶沒關好"],away:["我去廁所","去拿影印","剛剛去開會"]},cu=["冤枉啊","我在上班耶","我在趕報表","這是正事"],Jo=["在忙什麼","很閒嗎","我看到了","收起來","扣你薪水"],lu={phone:"叮咚",snack:"喀滋喀滋",shop:"嘿嘿",video:"噗哧",nap:"呼嚕呼嚕",chat:"嘻嘻",dessert:"好吃",coffee:"咕嚕咕嚕",gaze:"哈啊"};var Ko=Math.PI/180,Mr=1.2,Ss=1.6,hu=.92,Fd=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},uu=(i,t)=>je(Math.atan2(t.x-i.x,t.z-i.z)-i.yaw-(i.head||0)),wi=(i,t,e)=>{let n=je(t-i.yaw);return i.yaw=je(i.yaw+pe(n,-e,e)),Math.abs(n)},ws=class{constructor({mode:t,level:e=0,seat:n=null,seed:s=Date.now(),favs:r={}}){this.mode=t,this.level=e,this.rng=Fd(s),this.t=0,this.events=[],this.over=null,this.cfg=t==="boss"?Ms[e]:ma[e],this.len=t==="boss"?this.cfg.over?ru:su:ou,this.left=this.len;let o=gr.boss;if(this.boss={x:o.sx,z:o.sz,yaw:o.yaw,head:0,crouch:!1,v:0,noise:0,st:"sit",timer:3,path:null,act:0,say:"",sayT:0,sayMax:0},this.staff=hn.filter(a=>!a.vacant&&!a.boss).map(a=>({id:a.id,seat:a,x:a.sx,z:a.sz,yaw:a.yaw,head:0,sit:!0,state:"work",kind:null,last:null,timer:0,aware:0,cool:1+this.rng()*6,v:0,caught:0,glance:2+this.rng()*4,path:null,partner:null,fresh:0,fav:r[a.id]||xa(a.id),say:"",sayT:0,sayMax:0,cue:0,paper:!1})),this.byId=Object.fromEntries(this.staff.map(a=>[a.id,a])),this.score=0,this.hearts=3,this.combo=0,this.comboT=0,this.caught=0,this.wrong=0,this.log=[],this.target=null,this.ev=null,this.evI=0,this.dark=!1,this.errT=5,t==="boss")Object.assign(this.boss,un(o),{st:"play"}),this.me=this.boss;else{let a=this.me=this.byId[n]||this.staff[0];a.me=!0,a.cool=1e9,this.sus=0,this.fun=0,this.work=ga.start,this.fresh={},this.strikes=0,this.awayT=0,this.lock=0,this.standT=0,this.sinceVisit=this.cfg.visit-this.rand(...this.cfg.first),this.call=!1,this.seen=!1,this.ctx=null,this.ctxOn=!1,this.funBy={}}}emit(t,e={}){this.events.push({t,...e})}rand(t,e){return t+(e-t)*this.rng()}pick(t){return t[this.rng()*t.length|0]}get vis(){return this.dark?.45:1}talk(t,e,n=2.2,s=0){t.say=this.pick(e),t.sayMax=n,t.sayT=n+s}sees(t,e,n,s,r,o){let a=Xt(t,n);return a>o*this.vis||a>.5&&Math.abs(uu(t,n))>r*Ko?!1:fa(t.x,t.z,e,n.x,n.z,s)}bossEye(){return this.boss.crouch?hu:this.boss.st==="sit"?Mr:Ss}exposed(t){let e=this.boss,n=Fe[t.kind];return!(!n||!fa(e.x,e.z,this.bossEye(),t.x,t.z,n.h)||n.back&&t.sit&&Math.abs(je(Math.atan2(e.x-t.x,e.z-t.z)-t.yaw))<80*Ko)}staffSeesBoss(t,e=8){let n=Fe[t.kind];return this.sees(t,t.sit?Mr:Ss,this.boss,this.boss.crouch?hu:this.boss.st==="sit"?Mr:Ss,n?n.fov:85,e)}step(t,e={}){this.over||(this.t+=t,this.left=Math.max(0,this.left-t),this.stepEvent(t),this.mode==="boss"?this.stepBossPlayer(t,e):(this.stepBossAI(t),this.stepMe(t,e)),this.stepStaff(t),!this.over&&(this.mode==="boss"?(this.findTarget(),this.left<=0&&this.finish(this.cfg.over||this.caught>=this.cfg.goal)):this.fun>=this.cfg.goal?this.finish(!0):this.left<=0&&this.finish(!1,"time")))}finish(t,e=""){let n=0;this.mode==="boss"?t&&!this.cfg.over&&(n=1+(this.caught>=this.cfg.goal+3?1:0)+(this.wrong===0?1:0)):t&&(n=3-this.strikes),this.over={win:t,why:e,stars:n},this.emit("end",this.over)}payroll(){var e;let t={};for(let n of this.staff)(t[e=Math.max(0,bs.day-bs.cut*n.caught)]||(t[e]=[])).push(n.id);return Object.entries(t).map(([n,s])=>({pay:+n,ids:s.sort()})).sort((n,s)=>s.pay-n.pay)}stepEvent(t){let e=(this.cfg.events||[])[this.evI];if(this.dark=!1,!e)return;if(!this.ev){if(this.t<e[1]*this.len)return;this.ev={type:e[0],left:e[2]},this.emit("event",{type:e[0],on:!0}),e[0]==="tea"&&this.startTea()}let n=this.ev;if(n.left-=t,this.dark=n.type==="dark",n.left<=0){if(n.type==="tea")for(let s of this.staff)s.tea&&!s.me&&(s.tea=!1,s.state!=="scold"&&this.goBack(s,1.5));this.dark=!1,this.ev=null,this.evI++,this.emit("event",{type:n.type,on:!1})}}startTea(){let t=la.filter(n=>n.kind==="dessert");this.staff.filter(n=>!n.me&&n.state==="work").sort(()=>this.rng()-.5).slice(0,t.length-(this.mode==="staff"?2:0)).forEach((n,s)=>{n.tea=!0,this.send(n,t[this.mode==="staff"&&s>1?s+1:s],1.3)})}move(t,e,n,s,r){let o=e.mx||0,a=e.mz||0,c=Math.hypot(o,a);c>1&&(o/=c,a/=c);let l=Math.min(1,n*12);t.vx=(t.vx||0)+(o*s-(t.vx||0))*l,t.vz=(t.vz||0)+(a*s-(t.vz||0))*l;let h=t.x,f=t.z;t.x+=t.vx*n,t.z+=t.vz*n,nu(t,.24,r),t.v=Math.hypot(t.x-h,t.z-f)/n,c>.08&&wi(t,Math.atan2(o,a),11*n)}stepBossPlayer(t,e){let n=this.boss;n.act=Math.max(0,n.act-t),this.comboT-=t,this.comboT<=0&&(this.combo=0),n.crouch=!!e.sneak,n.act>.4?(n.v=0,n.vx=n.vz=0):this.move(n,e,t,n.crouch?1.45:2.75),n.noise=n.crouch?n.v>.3?.8:0:n.v/2.75*4.3,e.grab&&n.act<=0&&this.grab()}findTarget(){let t=this.boss,e=null,n=1e9;if(t.act<=.3)for(let s of this.staff){let r=Xt(t,s);if(r>1.75)continue;let o=Math.abs(uu(t,s));if(o>85*Ko&&r>.9||s.state==="scold"||!fa(t.x,t.z,t.crouch?1.15:Ss,s.x,s.z,Mr))continue;let a=r+o*.75-(s.state==="slack"?.35:0)+(s===this.target?-.12:0);a<n&&(n=a,e=s)}this.target=e}grab(){let t=this.boss,e=this.target;if(t.act=.6,!e){this.emit("miss");return}if(t.yaw=Math.atan2(e.x-t.x,e.z-t.z),t.act=1.25,e.state==="slack"||e.state==="hide"){this.combo=this.comboT>0?this.combo+1:1,this.comboT=11;let n=Math.round(Fe[e.kind].pts*(1+.25*(Math.min(this.combo,5)-1))+(e.state==="hide"?50:0));this.caught++,e.caught++,this.score+=n,this.log.push({id:e.id,kind:e.kind,t:this.t}),this.cfg.over&&(this.left=Math.min(60,this.left+Math.max(1.5,au-this.caught*.3))),this.emit("catch",{id:e.id,pts:n,combo:this.combo,kind:e.kind,late:e.state==="hide"}),this.talk(e,vr[e.kind],2.4,.45);let s=e.partner;this.scold(e,1.6,22),s&&s.state==="slack"&&(s.aware+=.35);for(let r of this.staff)r===e||Xt(r,e)>3.2||(r.state==="slack"?r.aware+=.3:r.cool=Math.max(r.cool,6))}else this.wrong++,this.hearts--,this.combo=0,e.huff=2.2,this.talk(e,cu),e.cool=Math.max(e.cool,5),this.emit("wrong",{id:e.id,out:!e.sit}),this.hearts<=0&&this.finish(!1,"hearts")}scold(t,e,n){t.partner&&(t.partner.partner=null,t.partner=null),t.state="scold",t.timer=e,t.cool=n,t.aware=0,t.v=0,t.path=null,t.head=0}standUp(t){t.sit&&(t.sit=!1,Object.assign(t,un(t.seat)))}sitDown(t){let e=t.seat;t.sit=!0,t.x=e.sx,t.z=e.sz,t.yaw=e.yaw,t.v=0,t.path=null}send(t,e,n){this.standUp(t),t.goal=e,t.path=vs(t,e),t.state="walk",t.speed=n,t.kind=null}taken(t){return this.staff.some(e=>!e.sit&&Xt(e,t)<.6||e.state==="walk"&&e.goal===t)}outing(){let t=0;for(let e of this.staff)!e.me&&!e.tea&&!e.sit&&(e.state==="walk"||e.state==="slack")&&e.goal!==ha&&t++;return t}goBack(t,e){t.state="back",t.kind=null,t.aware=0,t.speed=e,t.path=vs(t,un(t.seat))}follow(t,e,n){if(!t.path||!t.path.length)return t.v=0,!0;let s=t.path[0],r=Xt(t,s);if(r<.08)return t.path.shift(),!t.path.length;wi(t,Math.atan2(s.x-t.x,s.z-t.z),9*e);let o=Math.min(r,n*e);return t.x+=(s.x-t.x)/r*o,t.z+=(s.z-t.z)/r*o,t.v=n,!1}startSlack(t){if(this.rng()<_a.roam&&this.outing()<_a.out){let s=la.filter(r=>r.kind!=="dessert"&&!this.taken(r));if(s.length){this.send(t,this.pick(s),1.25);return}}let e=this.staff.find(s=>s!==t&&!s.me&&s.sit&&s.state==="work"&&s.cool<=2&&Math.abs(s.yaw-t.yaw)<.01&&Xt(s,t)<1.6);if(e&&this.rng()<.3){for(let[s,r]of[[t,e],[e,t]])s.state="slack",s.kind="chat",s.partner=r,s.timer=13,s.aware=0,s.fresh=0,s.cue=this.rand(.8,3);return}let n=t.fav;if(this.rng()>.5)do n=this.pick(Qe);while(n===t.last&&this.rng()<.7);this.dark&&Fe[n].back&&(n="phone"),t.state="slack",t.kind=t.last=n,t.timer=this.rand(9,17),t.aware=0,t.fresh=0,t.cue=this.rand(.8,3)}spook(t){t.state="hide",t.timer=Fe[t.kind].hide,t.aware=1,this.emit("alert",{id:t.id});let e=t.partner;e&&e.state==="slack"&&(e.aware+=.5)}stepStaff(t){let e=this.boss,n=this.cfg,s=this.mode==="boss",r=s?n.see:.9,o=s?n.hear:.8,a=0;for(let l of this.staff)!l.me&&l.state==="slack"&&!l.tea&&a++;let c=(s?n.want:6)+(this.dark?4:0);if(a<c&&this.rng()<t*.9){let l=this.staff.filter(h=>!h.me&&h.state==="work"&&h.cool<=0&&!this.staffSeesBoss(h,5.5)&&Xt(h,e)>(s?4:2.4));l.length&&this.startSlack(this.pick(l))}if((this.errT-=t)<=0){this.errT=this.rand(..._a.print);let l=this.staff.filter(h=>!h.me&&h.state==="work"&&!(h.huff>0));!this.dark&&l.length&&!this.taken(ha)&&this.send(this.pick(l),ha,1.35)}for(let l of this.staff)if(l.huff>0&&(l.huff-=t),l.sayT>0&&(l.sayT-=t),!l.me){switch(l.cool-=t,l.state){case"work":l.head*=1-Math.min(1,t*6),n.cough&&this.maybeCough(l,t);break;case"slack":{let h=Fe[l.kind];l.timer-=t,l.fresh+=t;let f=0;l.partner?f=pe(je(Math.atan2(l.partner.x-l.x,l.partner.z-l.z)-l.yaw),-1.35,1.35):n.glance&&l.kind!=="nap"&&(l.glance-=t,l.glance<0&&(l.glance<-.75?(l.glance=this.rand(4,9)/n.glance,l.side=0):(l.side||(l.side=this.rng()<.5?-1:1),f=l.side*1.75))),l.head+=(f-l.head)*Math.min(1,t*9);let u=Xt(l,e),d=0;h.see&&this.staffSeesBoss(l)&&(d+=h.see*r*(.14+2.3*Math.max(0,1-u/8)**1.7)*(e.st==="sit"?.2:1));let g=e.noise*h.hear*o;u<g&&(d+=(1.7*(1-u/g)+.5)*o),l.aware=d?l.aware+d*t:Math.max(0,l.aware-.22*t),l.fresh<.8&&(l.aware=Math.min(l.aware,.6)),s&&(l.cue-=t)<=0&&(l.cue=this.rand(2.6,4.2),u<9.5&&this.emit("cue",{id:l.id,kind:l.kind})),l.aware>=1?this.spook(l):l.timer<=0&&!l.tea&&(l.partner&&(l.partner.partner=null),l.partner=null,l.cool=this.rand(4,10),l.sit?(l.state="work",l.kind=null):this.goBack(l,1.3));break}case"hide":l.timer-=t,l.timer<=0&&(l.partner=null,l.cool=this.rand(6,11),l.aware=0,l.sit?(l.state="work",l.kind=null,l.smug=1.4):(l.tea=!1,this.goBack(l,2.3)));break;case"scold":l.timer-=t,l.sit||wi(l,Math.atan2(e.x-l.x,e.z-l.z),6*t),l.timer<=0&&(l.kind=null,l.tea=!1,l.sit?(l.state="work",l.sweat=6):this.goBack(l,1.9));break;case"walk":if(l.huff>0){l.v=0;break}if(this.follow(l,t,l.speed)){let h=l.goal;if(!s&&!this.me.sit&&Xt(this.me,h)<.5){this.goBack(l,1.3);break}Object.assign(l,{x:h.x,z:h.z,yaw:h.yaw,v:0,aware:0,fresh:0,cue:this.rand(.8,3)}),h.kind==="print"?(l.state="print",l.timer=this.rand(3.5,5.5)):(l.state="slack",l.kind=h.kind,l.timer=l.tea?99:this.rand(9,15))}break;case"print":if(l.huff>0)break;l.timer-=t,l.timer<=0&&(this.goBack(l,1.35),l.paper=!0);break;case"back":if(l.huff>0){l.v=0;break}this.follow(l,t,l.speed)&&(this.sitDown(l),l.state="work",l.paper=!1);break}l.sweat>0&&(l.sweat-=t),l.smug>0&&(l.smug-=t)}}maybeCough(t,e){if(t.cough=(t.cough||0)-e,!(t.cough>0||Xt(t,this.boss)>3.6)&&!(this.rng()>e*1.5)&&this.staffSeesBoss(t,3.6)&&(t.cough=12,!(this.rng()>this.cfg.cough))){this.emit("cough",{id:t.id}),t.coughT=1.2;for(let n of this.staff)n.state==="slack"&&!n.me&&Xt(n,t)<3.4&&(n.aware+=n.kind==="nap"?.25:n.kind==="video"?.05:.32)}}go(t,e){let n=this.boss;n.st==="sit"&&Object.assign(n,un(gr.boss)),n.path=vs(n,t),n.st=e,n.goal=t,n.head=0,n.soft=n.due=!1}nextPatrol(){let t=this.boss,e=this.me,n=this.cfg;if(this.sinceVisit>n.visit){this.go(e.sit?un(e.seat):e,"go"),t.due=!0,this.sinceVisit=0;return}if(this.trips--<=0){this.trips=2+(this.rng()*4|0),this.go(un(gr.boss),"home");return}let s=Zo.filter(r=>Xt(r,t)>3&&Xt(r,t)<11);this.go(this.pick(s.length?s:Zo),"go")}stepBossAI(t){let e=this.boss,n=this.cfg,s=this.me;if(e.noise=e.v/2.75*3.1,this.sinceVisit+=t,Xt(e,s)<2.6&&(this.sinceVisit=0),e.act=Math.max(0,e.act-t),e.sayT>0&&(e.sayT-=t),this.trips===void 0&&(this.trips=3),e.st==="go"||e.st==="look"||e.st==="home"){if(!e.due){for(let r of this.staff)if(!r.me&&r.state==="slack"&&r.fresh>1.2&&Xt(r,e)<5&&this.sees(e,Ss,r,Fe[r.kind].h,n.fov*.7,5)&&this.exposed(r)&&this.rng()<t*1.4){e.prey=r,this.go(r.sit?un(r.seat):r,"chase");break}}this.call&&e.st!=="call"&&(this.call=!1,this.go(un(s.seat),"call")),this.seen&&this.sus>.4&&(e.st="stare",e.timer=2.4,e.v=0)}switch(e.st){case"sit":e.v=0,e.timer-=t,e.head=Math.sin(this.t*.9)*.6,this.call?(this.call=!1,this.go(un(s.seat),"call")):e.timer<=0&&this.nextPatrol();break;case"go":if(e.head=Math.sin(this.t*1.7)*.45,n.turn&&!e.spun&&e.path&&e.path.length&&this.rng()<t*n.turn*.22){e.st="spin",e.timer=1.1,e.back=je(e.yaw+Math.PI),e.v=0,e.head=0,e.spun=!0;break}this.follow(e,t,n.walk)&&(e.st="look",e.timer=this.rand(.9,2),e.spun=!1);break;case"spin":e.v=0,wi(e,e.back,9*t),e.timer-=t,e.timer<=0&&(e.st="go");break;case"look":e.v=0,e.head=Math.sin(this.t*2.6)*1.1,e.timer-=t,e.timer<=0&&this.nextPatrol();break;case"home":if(e.head=Math.sin(this.t*1.7)*.4,this.follow(e,t,n.walk)){let r=gr.boss;Object.assign(e,{x:r.sx,z:r.sz,yaw:r.yaw,st:"sit",v:0,timer:this.rand(...n.rest)})}break;case"chase":{let r=e.prey;if(e.head=0,r.state!=="slack"&&r.state!=="hide"){e.st="look",e.timer=1;break}let o=this.follow(e,t,2.35);(Xt(e,r)<1.35||o)&&(e.v=0,Xt(e,r)<2?(e.yaw=Math.atan2(r.x-e.x,r.z-e.z),r.caught++,this.emit("npc",{id:r.id,kind:r.kind}),this.talk(e,Jo,1.5),this.talk(r,vr[r.kind],1.9,1.3),this.scold(r,3.4,20),e.st="scold",e.timer=3.4,e.act=3.4):(e.st="look",e.timer=1));break}case"scold":e.v=0,e.timer-=t,wi(e,Math.atan2(e.prey.x-e.x,e.prey.z-e.z),8*t),e.timer<=0&&(e.st="look",e.timer=.6);break;case"stare":e.v=0,e.head=0,wi(e,Math.atan2(s.x-e.x,s.z-e.z),6*t),e.timer-=t,e.timer<=0&&this.sus<.4&&!this.rise&&this.nextPatrol();break;case"call":e.head=0,this.follow(e,t,2.3)&&(e.yaw=Math.atan2(s.seat.sx-e.x,s.seat.sz-e.z),s.sit&&s.state==="work"?(this.work=Math.max(this.work,38),this.emit("lecture"),e.st="lecture",e.timer=2.6,e.act=2.6):this.strike(s.sit?"":"away"));break;case"lecture":e.v=0,e.timer-=t,e.timer<=0&&this.nextPatrol();break;case"caught":e.v=0,e.timer-=t,wi(e,Math.atan2(s.x-e.x,s.z-e.z),9*t),e.timer<=0&&(this.trips=0,e.st="stare",e.timer=tn.glare,e.soft=!0);break}}strike(t){let e=this.boss,n=this.me;this.talk(e,Jo,1.6),this.talk(n,vr[t==="away"?"away":n.kind]||vr.away,2,.7),this.strikes++,n.caught++,this.sus=0,this.lock=2.4,n.state="scold",n.kind=null,e.st="caught",e.timer=2.4,e.act=2.4,e.v=0,this.work=Math.max(this.work,40),this.call=!1,this.sinceVisit=-6,this.log.push({id:n.id,t:this.t}),this.emit("strike",{why:t,n:this.strikes}),this.strikes>=3&&this.finish(!1,"strikes")}findCtx(){let t=this.me;if(t.sit)return null;let e=null,n=1e9,s=(o,a)=>{a<n&&(n=a,e=o)},r=Math.hypot(t.x-t.seat.sx,t.z-t.seat.sz);r<1.15&&s({kind:"sit",n:"坐下"},r-.4);for(let o of la){let a=Xt(t,o);a<.75&&!this.staff.some(c=>c!==t&&!c.sit&&Xt(c,o)<.5)&&s({kind:o.kind,n:Fe[o.kind].n,x:o.x,z:o.z,yaw:o.yaw},a)}for(let o of hn)if(o.vacant){let a=Math.hypot(t.x-o.sx,t.z-o.sz);a<1&&s({kind:"nap",n:"躲起來睡",x:o.sx,z:o.sz,yaw:o.yaw,sit:!0},a)}for(let o of this.staff)if(!o.me&&o.sit&&o.state!=="scold"){let a=Xt(t,o);a<1.15&&s({kind:"chat",n:"聊天",look:o,who:o.id},a+.1)}return e}stepMe(t,e){let n=this.me,s=this.boss,r=this.cfg;if(n.head*=1-Math.min(1,t*6),this.lock>0){this.lock-=t,n.v=0,this.lock<=0&&(n.state="work"),this.seen=!1;return}let o=Math.hypot(e.mx||0,e.mz||0),a=null,c=null;n.sit&&!this.ctxOn?(this.standT=o>.45?this.standT+t:0,this.standT>.22?(this.standT=0,n.sit=!1,Object.assign(n,un(n.seat)),n.state="work",n.kind=null,this.emit("stand")):e.hold&&Qe.includes(e.hold)&&(a=e.hold)):this.ctxOn||(c=this.ctx=this.findCtx(),e.ctx&&c&&(c.kind==="sit"?(this.sitDown(n),n.state="work",this.emit("sit"),e.ctx=!1,this.ctx=null):(this.ctxOn=c,this.from={x:n.x,z:n.z}))),this.ctxOn&&(c=this.ctxOn,e.ctx?(a=c.kind,c.x!==void 0&&(n.x=c.x,n.z=c.z,n.yaw=c.yaw),c.look&&wi(n,Math.atan2(c.look.x-n.x,c.look.z-n.z),9*t),n.sit=!!c.sit,n.v=0):(c.sit&&(n.sit=!1,Object.assign(n,this.from)),this.ctxOn=null)),a?(n.kind!==a||n.state!=="slack")&&(n.state="slack",n.kind=a,this.emit("slack",{kind:a})):n.state==="slack"&&(n.state="hide",n.timer=Fe[n.kind].hide*tn.hide),n.state==="hide"&&(n.timer-=t,n.timer<=0&&(n.state="work",n.kind=null));let l=n.state==="slack"||n.state==="hide",h=n.sit&&!this.ctxOn;!n.sit&&!this.ctxOn&&n.state!=="hide"?this.move(n,e,t,2.35,n.seat.id):h&&(n.v=0),this.awayT=h?0:this.awayT+t;for(let _ in this.fresh)_!==n.kind&&(this.fresh[_]=Math.min(1,this.fresh[_]+tn.rest*t));if(n.state==="slack"){let _=n.kind,m=this.fresh[_]??1,p=Fe[_].fun*m*t;this.fun+=p,this.funBy[_]=(this.funBy[_]||0)+p;let b=Qe.includes(_)?tn:tn.away;this.fresh[_]=Math.max(b.stale,m-b.tire*t)}this.work=pe(this.work+(h&&!l?ga.up:-ga.down)*t,0,100),this.work<=0&&!this.call&&!["call","lecture","caught"].includes(s.st)&&(this.call=!0,this.work=12,this.emit("call"));let f=s.st==="scold"||s.st==="caught"||s.st==="lecture",u=l?Fe[n.kind].h:n.sit?Mr:Ss;this.seen=!f&&this.sees(s,this.bossEye(),n,u,r.fov,9);let d=Xt(s,n),g=0;if(this.seen&&(l&&this.exposed(n)?g=r.r*(.35+1.9*(1-d/9)**1.5)*(s.st==="sit"?tn.desk:s.soft?tn.soft:1):!h&&this.awayT>9&&(g=.13*r.r)),this.rise=g>0,this.sus=g?this.sus+g*t:Math.max(0,this.sus-(this.seen?tn.calmSeen:tn.calm)*t),this.sus>=1&&this.strike("seen"),this.coughCd=(this.coughCd||0)-t,l&&d<5&&s.v>.4&&this.coughCd<=0){let _=this.staff.find(m=>!m.me&&m.sit&&m.state==="work"&&Xt(m,n)<3.2&&this.staffSeesBoss(m,5));_&&(this.coughCd=9,_.coughT=1.2,this.rng()<.65&&this.emit("cough",{id:_.id,warn:!0}))}}};var br=class{constructor(t,e=1){this.s=t,this.k=e,this.t=null,this.re=0,this.wait=0}input(t){let e=this.s,n=e.boss,s={};if(this.re-=t,this.wait-=t,this.wait>0)return s;if(!this.t||this.t.state!=="slack"||this.re<=0){let l=e.staff.filter(h=>h.state==="slack").map(h=>[Xt(h,n)+e.rng()*6*(1.4-this.k),h]).sort((h,f)=>h[0]-f[0])[0];if(!l)return this.t=null,s;l[1]!==this.t&&this.t&&(this.wait=.9*(1.3-this.k)),this.t=l[1],this.re=2.5,this.path=vs(n,this.t.sit?un(this.t.seat):this.t)}let r=this.t,o=Xt(n,r);if(e.target&&(e.target.state==="slack"||e.target.state==="hide")&&e.rng()<t*(3+9*this.k))return s.grab=!0,this.t=null,this.wait=.5*(1.4-this.k),s;for(;this.path.length&&Xt(n,this.path[0])<.25;)this.path.shift();let a=this.path[0]||r,c=Xt(n,a)||1;return s.mx=(a.x-n.x)/c,s.mz=(a.z-n.z)/c,s.sneak=this.k>.6&&o<4.6,s}};var kd=0,fu=1,Od=2;var yf=1,nh=2,oi=3,Ui=0,rn=1,Mn=2,Li=0,Hs=1,du=2,pu=3,mu=4,zd=5,Qi=100,Bd=101,Hd=102,Vd=103,Gd=104,Wd=200,Xd=201,qd=202,Yd=203,Lc=204,Dc=205,$d=206,Zd=207,Jd=208,Kd=209,jd=210,Qd=211,tp=212,ep=213,np=214,Uc=0,Nc=1,Fc=2,Xs=3,kc=4,Oc=5,zc=6,Bc=7,vf=0,ip=1,sp=2,Di=0,rp=1,ap=2,op=3,cp=4,lp=5,hp=6,ih=7;var Mf=300,qs=301,Ys=302,Hc=303,Vc=304,vo=306,ss=1e3,ns=1001,Gc=1002,pn=1003,up=1004;var ya=1005;var Zn=1006,jo=1007;var is=1008;var ui=1009,bf=1010,Sf=1011,Nr=1012,sh=1013,rs=1014,Jn=1015,Gr=1016,rh=1017,ah=1018,$s=1020,wf=35902,Ef=1021,Tf=1022,zn=1023,Af=1024,Rf=1025,Vs=1026,Zs=1027,oh=1028,ch=1029,Cf=1030,lh=1031;var hh=1033,Ga=33776,Wa=33777,Xa=33778,qa=33779,Wc=35840,Xc=35841,qc=35842,Yc=35843,$c=36196,Zc=37492,Jc=37496,Kc=37808,jc=37809,Qc=37810,tl=37811,el=37812,nl=37813,il=37814,sl=37815,rl=37816,al=37817,ol=37818,cl=37819,ll=37820,hl=37821,Ya=36492,ul=36494,fl=36495,If=36283,dl=36284,pl=36285,ml=36286;var $a=2300,gl=2301,Qo=2302,gu=2400,xu=2401,_u=2402;var fp=3200,dp=3201;var Pf=0,pp=1,Pi="",nn="srgb",tr="srgb-linear",Mo="linear",ce="srgb";var Es=7680;var yu=519,mp=512,gp=513,xp=514,Lf=515,_p=516,yp=517,vp=518,Mp=519,vu=35044;var Mu="300 es",li=2e3,Za=2001,Ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tc=Math.PI/180,Ja=180/Math.PI;function Wr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function ke(i,t,e){return Math.max(t,Math.min(e,i))}function bp(i,t){return(i%t+t)%t}function ec(i,t,e){return(1-e)*i+e*t}function Sr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function en(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var vt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],_=s[0],m=s[3],p=s[6],b=s[1],S=s[4],M=s[7],P=s[2],R=s[5],C=s[8];return r[0]=o*_+a*b+c*P,r[3]=o*m+a*S+c*R,r[6]=o*p+a*M+c*C,r[1]=l*_+h*b+f*P,r[4]=l*m+h*S+f*R,r[7]=l*p+h*M+f*C,r[2]=u*_+d*b+g*P,r[5]=u*m+d*S+g*R,r[8]=u*p+d*M+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*r,d=l*r-o*c,g=e*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=f*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(nc.makeScale(t,e)),this}rotate(t){return this.premultiply(nc.makeRotation(-t)),this}translate(t,e){return this.premultiply(nc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nc=new Bt;function Df(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ka(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sp(){let i=Ka("canvas");return i.style.display="block",i}var bu={};function Ir(i){i in bu||(bu[i]=!0,console.warn(i))}function wp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ep(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Tp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ee={enabled:!0,workingColorSpace:tr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ce&&(i.r=hi(i.r),i.g=hi(i.g),i.b=hi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ce&&(i.r=Gs(i.r),i.g=Gs(i.g),i.b=Gs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Pi?Mo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Su=[.64,.33,.3,.6,.15,.06],wu=[.2126,.7152,.0722],Eu=[.3127,.329],Tu=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Au=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ee.define({[tr]:{primaries:Su,whitePoint:Eu,transfer:Mo,toXYZ:Tu,fromXYZ:Au,luminanceCoefficients:wu,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:Su,whitePoint:Eu,transfer:ce,toXYZ:Tu,fromXYZ:Au,luminanceCoefficients:wu,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}});var Ts,xl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ts===void 0&&(Ts=Ka("canvas")),Ts.width=t.width,Ts.height=t.height;let n=Ts.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ts}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ka("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hi(e[n]/255)*255):e[n]=hi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ap=0,ja=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Wr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ic(s[o].image)):r.push(ic(s[o]))}else r=ic(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ic(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Rp=0,an=class i extends Ni{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ns,s=ns,r=Zn,o=is,a=zn,c=ui,l=i.DEFAULT_ANISOTROPY,h=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Wr(),this.name="",this.source=new ja(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ss:t.x=t.x-Math.floor(t.x);break;case ns:t.x=t.x<0?0:1;break;case Gc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ss:t.y=t.y-Math.floor(t.y);break;case ns:t.y=t.y<0?0:1;break;case Gc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Mf;an.DEFAULT_ANISOTROPY=1;var Se=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,M=(d+1)/2,P=(p+1)/2,R=(h+u)/4,C=(f+_)/4,I=(g+m)/4;return S>M&&S>P?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=R/n,r=C/n):M>P?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=R/s,r=I/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=C/r,s=I/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(f-_)/b,this.z=(u-h)/b,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_l=class extends Ni{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new an(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ja(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends _l{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qa=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var yl=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(f!==_||c!==u||l!==d||h!==g){let m=1-a,p=c*u+l*d+h*g+f*_,b=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let P=Math.sqrt(S),R=Math.atan2(P,p*b);m=Math.sin(m*R)/P,a=Math.sin(a*R)/P}let M=a*b;if(c=c*m+u*M,l=l*m+d*M,h=h*m+g*M,f=f*m+_*M,m===1-a){let P=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=P,l*=P,h*=P,f*=P}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*f+c*d-l*u,t[e+1]=c*g+h*u+l*f-a*d,t[e+2]=l*g+h*d+a*u-c*f,t[e+3]=h*g-a*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"YZX":this._x=u*h*f+l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f-u*d*g;break;case"XZY":this._x=u*h*f-l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ke(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ru.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ru.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return sc.copy(this).projectOnVector(t),this.sub(sc)}reflect(t){return this.sub(sc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sc=new U,Ru=new Kn,di=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fn):Fn.fromBufferAttribute(r,o),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),va.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)),va.applyMatrix4(t.matrixWorld),this.union(va)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(wr),Ma.subVectors(this.max,wr),As.subVectors(t.a,wr),Rs.subVectors(t.b,wr),Cs.subVectors(t.c,wr),Ei.subVectors(Rs,As),Ti.subVectors(Cs,Rs),qi.subVectors(As,Cs);let e=[0,-Ei.z,Ei.y,0,-Ti.z,Ti.y,0,-qi.z,qi.y,Ei.z,0,-Ei.x,Ti.z,0,-Ti.x,qi.z,0,-qi.x,-Ei.y,Ei.x,0,-Ti.y,Ti.x,0,-qi.y,qi.x,0];return!rc(e,As,Rs,Cs,Ma)||(e=[1,0,0,0,1,0,0,0,1],!rc(e,As,Rs,Cs,Ma))?!1:(ba.crossVectors(Ei,Ti),e=[ba.x,ba.y,ba.z],rc(e,As,Rs,Cs,Ma))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ni=[new U,new U,new U,new U,new U,new U,new U,new U],Fn=new U,va=new di,As=new U,Rs=new U,Cs=new U,Ei=new U,Ti=new U,qi=new U,wr=new U,Ma=new U,ba=new U,Yi=new U;function rc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Yi.fromArray(i,r);let a=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),c=t.dot(Yi),l=e.dot(Yi),h=n.dot(Yi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Cp=new di,Er=new U,ac=new U,as=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Cp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Er.subVectors(t,this.center);let e=Er.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Er,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ac.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Er.copy(t.center).add(ac)),this.expandByPoint(Er.copy(t.center).sub(ac))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ii=new U,oc=new U,Sa=new U,Ai=new U,cc=new U,wa=new U,lc=new U,vl=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){oc.copy(t).add(e).multiplyScalar(.5),Sa.copy(e).sub(t).normalize(),Ai.copy(this.origin).sub(oc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Sa),a=Ai.dot(this.direction),c=-Ai.dot(Sa),l=Ai.lengthSq(),h=Math.abs(1-o*o),f,u,d,g;if(h>0)if(f=o*c-a,u=o*a-c,g=r*h,f>=0)if(u>=-g)if(u<=g){let _=1/h;f*=_,u*=_,d=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(oc).addScaledVector(Sa,u),d}intersectSphere(t,e){ii.subVectors(t.center,this.origin);let n=ii.dot(this.direction),s=ii.dot(ii)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,n,s,r){cc.subVectors(e,t),wa.subVectors(n,t),lc.crossVectors(cc,wa);let o=this.direction.dot(lc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ai.subVectors(this.origin,t);let c=a*this.direction.dot(wa.crossVectors(Ai,wa));if(c<0)return null;let l=a*this.direction.dot(cc.cross(Ai));if(l<0||c+l>o)return null;let h=-a*Ai.dot(lc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ie=class i{constructor(t,e,n,s,r,o,a,c,l,h,f,u,d,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,u,d,g,_,m)}set(t,e,n,s,r,o,a,c,l,h,f,u,d,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Is.setFromMatrixColumn(t,0).length(),r=1/Is.setFromMatrixColumn(t,1).length(),o=1/Is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,g=a*h,_=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+g*l,e[5]=u-_*l,e[9]=-a*c,e[2]=_-u*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,d=c*f,g=l*h,_=l*f;e[0]=u+_*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,d=c*f,g=l*h,_=l*f;e[0]=u-_*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,d=o*f,g=a*h,_=a*f;e[0]=c*h,e[4]=g*l-d,e[8]=u*l+_,e[1]=c*f,e[5]=_*l+u,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-u*f,e[8]=g*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*f+g,e[10]=u-_*f}else if(t.order==="XZY"){let u=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+_,e[5]=o*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ip,t,Pp)}lookAt(t,e,n){let s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Ri.crossVectors(n,fn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Ri.crossVectors(n,fn)),Ri.normalize(),Ea.crossVectors(fn,Ri),s[0]=Ri.x,s[4]=Ea.x,s[8]=fn.x,s[1]=Ri.y,s[5]=Ea.y,s[9]=fn.y,s[2]=Ri.z,s[6]=Ea.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],b=n[3],S=n[7],M=n[11],P=n[15],R=s[0],C=s[4],I=s[8],w=s[12],v=s[1],L=s[5],V=s[9],G=s[13],$=s[2],j=s[6],Z=s[10],et=s[14],Y=s[3],at=s[7],ct=s[11],yt=s[15];return r[0]=o*R+a*v+c*$+l*Y,r[4]=o*C+a*L+c*j+l*at,r[8]=o*I+a*V+c*Z+l*ct,r[12]=o*w+a*G+c*et+l*yt,r[1]=h*R+f*v+u*$+d*Y,r[5]=h*C+f*L+u*j+d*at,r[9]=h*I+f*V+u*Z+d*ct,r[13]=h*w+f*G+u*et+d*yt,r[2]=g*R+_*v+m*$+p*Y,r[6]=g*C+_*L+m*j+p*at,r[10]=g*I+_*V+m*Z+p*ct,r[14]=g*w+_*G+m*et+p*yt,r[3]=b*R+S*v+M*$+P*Y,r[7]=b*C+S*L+M*j+P*at,r[11]=b*I+S*V+M*Z+P*ct,r[15]=b*w+S*G+M*et+P*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*f-s*l*f-r*a*u+n*l*u+s*a*d-n*c*d)+_*(+e*c*d-e*l*u+r*o*u-s*o*d+s*l*h-r*c*h)+m*(+e*l*f-e*a*d-r*o*f+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*f+e*a*u+s*o*f-n*o*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],b=f*m*l-_*u*l+_*c*d-a*m*d-f*c*p+a*u*p,S=g*u*l-h*m*l-g*c*d+o*m*d+h*c*p-o*u*p,M=h*_*l-g*f*l+g*a*d-o*_*d-h*a*p+o*f*p,P=g*f*c-h*_*c-g*a*u+o*_*u+h*a*m-o*f*m,R=e*b+n*S+s*M+r*P;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/R;return t[0]=b*C,t[1]=(_*u*r-f*m*r-_*s*d+n*m*d+f*s*p-n*u*p)*C,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*p+n*c*p)*C,t[3]=(f*c*r-a*u*r-f*s*l+n*u*l+a*s*d-n*c*d)*C,t[4]=S*C,t[5]=(h*m*r-g*u*r+g*s*d-e*m*d-h*s*p+e*u*p)*C,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*C,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*d+e*c*d)*C,t[8]=M*C,t[9]=(g*f*r-h*_*r-g*n*d+e*_*d+h*n*p-e*f*p)*C,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*p+e*a*p)*C,t[11]=(h*a*r-o*f*r-h*n*l+e*f*l+o*n*d-e*a*d)*C,t[12]=P*C,t[13]=(h*_*s-g*f*s+g*n*u-e*_*u-h*n*m+e*f*m)*C,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*m-e*a*m)*C,t[15]=(o*f*s-h*a*s+h*n*c-e*f*c-o*n*u+e*a*u)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,u=r*l,d=r*h,g=r*f,_=o*h,m=o*f,p=a*f,b=c*l,S=c*h,M=c*f,P=n.x,R=n.y,C=n.z;return s[0]=(1-(_+p))*P,s[1]=(d+M)*P,s[2]=(g-S)*P,s[3]=0,s[4]=(d-M)*R,s[5]=(1-(u+p))*R,s[6]=(m+b)*R,s[7]=0,s[8]=(g+S)*C,s[9]=(m-b)*C,s[10]=(1-(u+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Is.set(s[0],s[1],s[2]).length(),o=Is.set(s[4],s[5],s[6]).length(),a=Is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],kn.copy(this);let l=1/r,h=1/o,f=1/a;return kn.elements[0]*=l,kn.elements[1]*=l,kn.elements[2]*=l,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=f,kn.elements[9]*=f,kn.elements[10]*=f,e.setFromRotationMatrix(kn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=li){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),d,g;if(a===li)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Za)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=li){let c=this.elements,l=1/(e-t),h=1/(n-s),f=1/(o-r),u=(e+t)*l,d=(n+s)*h,g,_;if(a===li)g=(o+r)*f,_=-2*f;else if(a===Za)g=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Is=new U,kn=new ie,Ip=new U(0,0,0),Pp=new U(1,1,1),Ri=new U,Ea=new U,fn=new U,Cu=new ie,Iu=new Kn,bn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ke(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Iu.setFromEuler(this),this.setFromQuaternion(Iu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var to=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Lp=0,Pu=new U,Ps=new Kn,si=new ie,Ta=new U,Tr=new U,Dp=new U,Up=new Kn,Lu=new U(1,0,0),Du=new U(0,1,0),Uu=new U(0,0,1),Nu={type:"added"},Np={type:"removed"},Ls={type:"childadded",child:null},hc={type:"childremoved",child:null},Ce=class i extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new bn,n=new Kn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new Bt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new to,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(Lu,t)}rotateY(t){return this.rotateOnAxis(Du,t)}rotateZ(t){return this.rotateOnAxis(Uu,t)}translateOnAxis(t,e){return Pu.copy(t).applyQuaternion(this.quaternion),this.position.add(Pu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lu,t)}translateY(t){return this.translateOnAxis(Du,t)}translateZ(t){return this.translateOnAxis(Uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ta.copy(t):Ta.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(Tr,Ta,this.up):si.lookAt(Ta,Tr,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(si),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nu),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Np),hc.child=t,this.dispatchEvent(hc),hc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nu),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,Dp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,Up,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ce.DEFAULT_UP=new U(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=new U,ri=new U,uc=new U,ai=new U,Ds=new U,Us=new U,Fu=new U,fc=new U,dc=new U,pc=new U,mc=new Se,gc=new Se,xc=new Se,ts=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),On.subVectors(t,e),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){On.subVectors(s,e),ri.subVectors(n,e),uc.subVectors(t,e);let o=On.dot(On),a=On.dot(ri),c=On.dot(uc),l=ri.dot(ri),h=ri.dot(uc),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ai.x),c.addScaledVector(o,ai.y),c.addScaledVector(a,ai.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return mc.setScalar(0),gc.setScalar(0),xc.setScalar(0),mc.fromBufferAttribute(t,e),gc.fromBufferAttribute(t,n),xc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(mc,r.x),o.addScaledVector(gc,r.y),o.addScaledVector(xc,r.z),o}static isFrontFacing(t,e,n,s){return On.subVectors(n,e),ri.subVectors(t,e),On.cross(ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),On.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ds.subVectors(s,n),Us.subVectors(r,n),fc.subVectors(t,n);let c=Ds.dot(fc),l=Us.dot(fc);if(c<=0&&l<=0)return e.copy(n);dc.subVectors(t,s);let h=Ds.dot(dc),f=Us.dot(dc);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ds,o);pc.subVectors(t,r);let d=Ds.dot(pc),g=Us.dot(pc);if(g>=0&&d<=g)return e.copy(r);let _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Us,a);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return Fu.subVectors(r,s),a=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(Fu,a);let p=1/(m+_+u);return o=_*p,a=u*p,e.copy(n).addScaledVector(Ds,o).addScaledVector(Us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},Aa={h:0,s:0,l:0};function _c(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=bp(t,1),e=ke(e,0,1),n=ke(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=_c(o,r,t+1/3),this.g=_c(o,r,t),this.b=_c(o,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let n=Uf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hi(t.r),this.g=hi(t.g),this.b=hi(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return ee.fromWorkingColorSpace(Xe.copy(this),t),Math.round(ke(Xe.r*255,0,255))*65536+Math.round(ke(Xe.g*255,0,255))*256+Math.round(ke(Xe.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Xe.copy(this),e);let n=Xe.r,s=Xe.g,r=Xe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=nn){ee.fromWorkingColorSpace(Xe.copy(this),t);let e=Xe.r,n=Xe.g,s=Xe.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ci),this.setHSL(Ci.h+t,Ci.s+e,Ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ci),t.getHSL(Aa);let n=ec(Ci.h,Aa.h,e),s=ec(Ci.s,Aa.s,e),r=ec(Ci.l,Aa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new Dt;Dt.NAMES=Uf;var Fp=0,os=class extends Ni{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Wr(),this.name="",this.blending=Hs,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lc,this.blendDst=Dc,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(n.blending=this.blending),this.side!==Ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Lc&&(n.blendSrc=this.blendSrc),this.blendDst!==Dc&&(n.blendDst=this.blendDst),this.blendEquation!==Qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ze=class extends os{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=vf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ae=new U,Ra=new vt,ze=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vu,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ra.fromBufferAttribute(this,e),Ra.applyMatrix3(t),this.setXY(e,Ra.x,Ra.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Sr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=en(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Sr(e,this.array)),e}setX(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Sr(e,this.array)),e}setY(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Sr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Sr(e,this.array)),e}setW(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array),r=en(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vu&&(t.usage=this.usage),t}};var eo=class extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var no=class extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var jt=class extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},kp=0,vn=new ie,yc=new Ce,Ns=new U,dn=new di,Ar=new di,De=new U,Ue=class i extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Df(t)?no:eo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return yc.lookAt(t),yc.updateMatrix(),this.applyMatrix4(yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ar.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(dn.min,Ar.min),dn.expandByPoint(De),De.addVectors(dn.max,Ar.max),dn.expandByPoint(De)):(dn.expandByPoint(Ar.min),dn.expandByPoint(Ar.max))}dn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)De.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(De));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)De.fromBufferAttribute(a,l),c&&(Ns.fromBufferAttribute(t,l),De.add(Ns)),s=Math.max(s,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ze(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new U,c[I]=new U;let l=new U,h=new U,f=new U,u=new vt,d=new vt,g=new vt,_=new U,m=new U;function p(I,w,v){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,v),u.fromBufferAttribute(r,I),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,v),h.sub(l),f.sub(l),d.sub(u),g.sub(u);let L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(L),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(L),a[I].add(_),a[w].add(_),a[v].add(_),c[I].add(m),c[w].add(m),c[v].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let I=0,w=b.length;I<w;++I){let v=b[I],L=v.start,V=v.count;for(let G=L,$=L+V;G<$;G+=3)p(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let S=new U,M=new U,P=new U,R=new U;function C(I){P.fromBufferAttribute(s,I),R.copy(P);let w=a[I];S.copy(w),S.sub(P.multiplyScalar(P.dot(w))).normalize(),M.crossVectors(R,w);let L=M.dot(c[I])<0?-1:1;o.setXYZW(I,S.x,S.y,S.z,L)}for(let I=0,w=b.length;I<w;++I){let v=b[I],L=v.start,V=v.count;for(let G=L,$=L+V;G<$;G+=3)C(t.getX(G+0)),C(t.getX(G+1)),C(t.getX(G+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,f=new U;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),d=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let p=0;p<h;p++)u[g++]=l[d++]}return new ze(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ku=new ie,$i=new vl,Ca=new as,Ou=new U,Ia=new U,Pa=new U,La=new U,vc=new U,Da=new U,zu=new U,Ua=new U,ae=class extends Ce{constructor(t=new Ue,e=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Da.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(vc.fromBufferAttribute(f,t),o?Da.addScaledVector(vc,h):Da.addScaledVector(vc.sub(e),h))}e.add(Da)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(r),$i.copy(t.ray).recast(t.near),!(Ca.containsPoint($i.origin)===!1&&($i.intersectSphere(Ca,Ou)===null||$i.origin.distanceToSquared(Ou)>(t.far-t.near)**2))&&(ku.copy(r).invert(),$i.copy(t.ray).applyMatrix4(ku),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$i)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=b,P=S;M<P;M+=3){let R=a.getX(M),C=a.getX(M+1),I=a.getX(M+2);s=Na(this,p,t,n,l,h,f,R,C,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let b=a.getX(m),S=a.getX(m+1),M=a.getX(m+2);s=Na(this,o,t,n,l,h,f,b,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),S=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=b,P=S;M<P;M+=3){let R=M,C=M+1,I=M+2;s=Na(this,p,t,n,l,h,f,R,C,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let b=m,S=m+1,M=m+2;s=Na(this,o,t,n,l,h,f,b,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Op(i,t,e,n,s,r,o,a){let c;if(t.side===rn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ui,a),c===null)return null;Ua.copy(a),Ua.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ua);return l<e.near||l>e.far?null:{distance:l,point:Ua.clone(),object:i}}function Na(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Ia),i.getVertexPosition(c,Pa),i.getVertexPosition(l,La);let h=Op(i,t,e,n,Ia,Pa,La,zu);if(h){let f=new U;ts.getBarycoord(zu,Ia,Pa,La,f),s&&(h.uv=ts.getInterpolatedAttribute(s,a,c,l,f,new vt)),r&&(h.uv1=ts.getInterpolatedAttribute(r,a,c,l,f,new vt)),o&&(h.normal=ts.getInterpolatedAttribute(o,a,c,l,f,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new U,materialIndex:0};ts.getNormal(Ia,Pa,La,u.normal),h.face=u,h.barycoord=f}return h}var Bn=class i extends Ue{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(f,2));function g(_,m,p,b,S,M,P,R,C,I,w){let v=M/C,L=P/I,V=M/2,G=P/2,$=R/2,j=C+1,Z=I+1,et=0,Y=0,at=new U;for(let ct=0;ct<Z;ct++){let yt=ct*L-G;for(let Lt=0;Lt<j;Lt++){let $t=Lt*v-V;at[_]=$t*b,at[m]=yt*S,at[p]=$,l.push(at.x,at.y,at.z),at[_]=0,at[m]=0,at[p]=R>0?1:-1,h.push(at.x,at.y,at.z),f.push(Lt/C),f.push(1-ct/I),et+=1}}for(let ct=0;ct<I;ct++)for(let yt=0;yt<C;yt++){let Lt=u+yt+j*ct,$t=u+yt+j*(ct+1),K=u+(yt+1)+j*(ct+1),W=u+(yt+1)+j*ct;c.push(Lt,$t,W),c.push($t,K,W),Y+=6}a.addGroup(d,Y,w),d+=Y,u+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Js(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function $e(i){let t={};for(let e=0;e<i.length;e++){let n=Js(i[e]);for(let s in n)t[s]=n[s]}return t}function zp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var Bp={clone:Js,merge:$e},Hp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jn=class extends os{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hp,this.fragmentShader=Vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Js(t.uniforms),this.uniformsGroups=zp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},io=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=li}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ii=new U,Bu=new vt,Hu=new vt,Oe=class extends io{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ja*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(tc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ja*2*Math.atan(Math.tan(tc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z)}getViewSize(t,e){return this.getViewBounds(t,Bu,Hu),e.subVectors(Hu,Bu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(tc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Fs=-90,ks=1,Ml=class extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Oe(Fs,ks,t,e);s.layers=this.layers,this.add(s);let r=new Oe(Fs,ks,t,e);r.layers=this.layers,this.add(r);let o=new Oe(Fs,ks,t,e);o.layers=this.layers,this.add(o);let a=new Oe(Fs,ks,t,e);a.layers=this.layers,this.add(a);let c=new Oe(Fs,ks,t,e);c.layers=this.layers,this.add(c);let l=new Oe(Fs,ks,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===li)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Za)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},so=class extends an{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:qs,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bl=class extends fi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new so(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Zn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bn(5,5,5),r=new jn({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Li});r.uniforms.tEquirect.value=e;let o=new ae(s,r),a=e.minFilter;return e.minFilter===is&&(e.minFilter=Zn),new Ml(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Mc=new U,Gp=new U,Wp=new Bt,ci=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Mc.subVectors(n,e).cross(Gp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Mc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Wp.getNormalMatrix(t),s=this.coplanarPoint(Mc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zi=new as,Fa=new U,Fr=class{constructor(t=new ci,e=new ci,n=new ci,s=new ci,r=new ci,o=new ci){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=li){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],u=s[7],d=s[8],g=s[9],_=s[10],m=s[11],p=s[12],b=s[13],S=s[14],M=s[15];if(n[0].setComponents(c-r,u-l,m-d,M-p).normalize(),n[1].setComponents(c+r,u+l,m+d,M+p).normalize(),n[2].setComponents(c+o,u+h,m+g,M+b).normalize(),n[3].setComponents(c-o,u-h,m-g,M-b).normalize(),n[4].setComponents(c-a,u-f,m-_,M-S).normalize(),e===li)n[5].setComponents(c+a,u+f,m+_,M+S).normalize();else if(e===Za)n[5].setComponents(a,f,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){return Zi.center.set(0,0,0),Zi.radius=.7071067811865476,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Fa.x=s.normal.x>0?t.max.x:t.min.x,Fa.y=s.normal.y>0?t.max.y:t.min.y,Fa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ff(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Xp(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],_=f[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,f[u]=_)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let _=f[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var mn=class i extends Ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,u=e/c,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let b=p*u-o;for(let S=0;S<l;S++){let M=S*f-r;g.push(M,-b,0),_.push(0,0,1),m.push(S/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let S=b+l*p,M=b+l*(p+1),P=b+1+l*(p+1),R=b+1+l*p;d.push(S,M,R),d.push(M,P,R)}this.setIndex(d),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(_,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},qp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yp=`#ifdef USE_ALPHAHASH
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
#endif`,$p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jp=`#ifdef USE_AOMAP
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
#endif`,Qp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t0=`#ifdef USE_BATCHING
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
#endif`,e0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,r0=`#ifdef USE_IRIDESCENCE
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
#endif`,a0=`#ifdef USE_BUMPMAP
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
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,u0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,f0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,d0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,p0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,m0=`#define PI 3.141592653589793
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
} // validated`,g0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,x0=`vec3 transformedNormal = objectNormal;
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
#endif`,_0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,b0="gl_FragColor = linearToOutputTexel( gl_FragColor );",S0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,w0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,T0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,P0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,D0=`#ifdef USE_GRADIENTMAP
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
}`,U0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k0=`uniform bool receiveShadow;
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
#endif`,O0=`#ifdef USE_ENVMAP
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
#endif`,z0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,H0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G0=`PhysicalMaterial material;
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
#endif`,W0=`struct PhysicalMaterial {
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
}`,X0=`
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
#endif`,q0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Y0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Z0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,j0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Q0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,em=`#if defined( USE_POINTS_UV )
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
#endif`,nm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,im=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`#ifdef USE_MORPHTARGETS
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
#endif`,cm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pm=`#ifdef USE_NORMALMAP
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
#endif`,mm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_m=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ym=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Em=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Im=`float getShadowMask() {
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
}`,Pm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lm=`#ifdef USE_SKINNING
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
#endif`,Dm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Um=`#ifdef USE_SKINNING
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
#endif`,Nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,km=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Om=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zm=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qm=`uniform sampler2D t2D;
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$m=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`#include <common>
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
}`,jm=`#if DEPTH_PACKING == 3200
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
}`,Qm=`#define DISTANCE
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
}`,tg=`#define DISTANCE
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`uniform float scale;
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#include <common>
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
}`,ag=`uniform vec3 diffuse;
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
}`,og=`#define LAMBERT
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
}`,cg=`#define LAMBERT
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
}`,lg=`#define MATCAP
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
}`,hg=`#define MATCAP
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
}`,ug=`#define NORMAL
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
}`,fg=`#define NORMAL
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
}`,dg=`#define PHONG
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
}`,pg=`#define PHONG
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
}`,mg=`#define STANDARD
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
}`,gg=`#define STANDARD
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
}`,xg=`#define TOON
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
}`,_g=`#define TOON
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
}`,yg=`uniform float size;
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
}`,vg=`uniform vec3 diffuse;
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
}`,Mg=`#include <common>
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
}`,bg=`uniform vec3 color;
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
}`,Sg=`uniform float rotation;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:qp,alphahash_pars_fragment:Yp,alphamap_fragment:$p,alphamap_pars_fragment:Zp,alphatest_fragment:Jp,alphatest_pars_fragment:Kp,aomap_fragment:jp,aomap_pars_fragment:Qp,batching_pars_vertex:t0,batching_vertex:e0,begin_vertex:n0,beginnormal_vertex:i0,bsdfs:s0,iridescence_fragment:r0,bumpmap_pars_fragment:a0,clipping_planes_fragment:o0,clipping_planes_pars_fragment:c0,clipping_planes_pars_vertex:l0,clipping_planes_vertex:h0,color_fragment:u0,color_pars_fragment:f0,color_pars_vertex:d0,color_vertex:p0,common:m0,cube_uv_reflection_fragment:g0,defaultnormal_vertex:x0,displacementmap_pars_vertex:_0,displacementmap_vertex:y0,emissivemap_fragment:v0,emissivemap_pars_fragment:M0,colorspace_fragment:b0,colorspace_pars_fragment:S0,envmap_fragment:w0,envmap_common_pars_fragment:E0,envmap_pars_fragment:T0,envmap_pars_vertex:A0,envmap_physical_pars_fragment:O0,envmap_vertex:R0,fog_vertex:C0,fog_pars_vertex:I0,fog_fragment:P0,fog_pars_fragment:L0,gradientmap_pars_fragment:D0,lightmap_pars_fragment:U0,lights_lambert_fragment:N0,lights_lambert_pars_fragment:F0,lights_pars_begin:k0,lights_toon_fragment:z0,lights_toon_pars_fragment:B0,lights_phong_fragment:H0,lights_phong_pars_fragment:V0,lights_physical_fragment:G0,lights_physical_pars_fragment:W0,lights_fragment_begin:X0,lights_fragment_maps:q0,lights_fragment_end:Y0,logdepthbuf_fragment:$0,logdepthbuf_pars_fragment:Z0,logdepthbuf_pars_vertex:J0,logdepthbuf_vertex:K0,map_fragment:j0,map_pars_fragment:Q0,map_particle_fragment:tm,map_particle_pars_fragment:em,metalnessmap_fragment:nm,metalnessmap_pars_fragment:im,morphinstance_vertex:sm,morphcolor_vertex:rm,morphnormal_vertex:am,morphtarget_pars_vertex:om,morphtarget_vertex:cm,normal_fragment_begin:lm,normal_fragment_maps:hm,normal_pars_fragment:um,normal_pars_vertex:fm,normal_vertex:dm,normalmap_pars_fragment:pm,clearcoat_normal_fragment_begin:mm,clearcoat_normal_fragment_maps:gm,clearcoat_pars_fragment:xm,iridescence_pars_fragment:_m,opaque_fragment:ym,packing:vm,premultiplied_alpha_fragment:Mm,project_vertex:bm,dithering_fragment:Sm,dithering_pars_fragment:wm,roughnessmap_fragment:Em,roughnessmap_pars_fragment:Tm,shadowmap_pars_fragment:Am,shadowmap_pars_vertex:Rm,shadowmap_vertex:Cm,shadowmask_pars_fragment:Im,skinbase_vertex:Pm,skinning_pars_vertex:Lm,skinning_vertex:Dm,skinnormal_vertex:Um,specularmap_fragment:Nm,specularmap_pars_fragment:Fm,tonemapping_fragment:km,tonemapping_pars_fragment:Om,transmission_fragment:zm,transmission_pars_fragment:Bm,uv_pars_fragment:Hm,uv_pars_vertex:Vm,uv_vertex:Gm,worldpos_vertex:Wm,background_vert:Xm,background_frag:qm,backgroundCube_vert:Ym,backgroundCube_frag:$m,cube_vert:Zm,cube_frag:Jm,depth_vert:Km,depth_frag:jm,distanceRGBA_vert:Qm,distanceRGBA_frag:tg,equirect_vert:eg,equirect_frag:ng,linedashed_vert:ig,linedashed_frag:sg,meshbasic_vert:rg,meshbasic_frag:ag,meshlambert_vert:og,meshlambert_frag:cg,meshmatcap_vert:lg,meshmatcap_frag:hg,meshnormal_vert:ug,meshnormal_frag:fg,meshphong_vert:dg,meshphong_frag:pg,meshphysical_vert:mg,meshphysical_frag:gg,meshtoon_vert:xg,meshtoon_frag:_g,points_vert:yg,points_frag:vg,shadow_vert:Mg,shadow_frag:bg,sprite_vert:Sg,sprite_frag:wg},ft={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},$n={basic:{uniforms:$e([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:$e([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:$e([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:$e([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:$e([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:$e([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:$e([ft.points,ft.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:$e([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:$e([ft.common,ft.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:$e([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:$e([ft.sprite,ft.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:$e([ft.common,ft.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:$e([ft.lights,ft.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};$n.physical={uniforms:$e([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var ka={r:0,b:0,g:0},Ji=new bn,Eg=new ie;function Tg(i,t,e,n,s,r,o){let a=new Dt(0),c=r===!0?0:1,l,h,f=null,u=0,d=null;function g(b){let S=b.isScene===!0?b.background:null;return S&&S.isTexture&&(S=(b.backgroundBlurriness>0?e:t).get(S)),S}function _(b){let S=!1,M=g(b);M===null?p(a,c):M&&M.isColor&&(p(M,1),S=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,S){let M=g(S);M&&(M.isCubeTexture||M.mapping===vo)?(h===void 0&&(h=new ae(new Bn(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:Js($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ji.copy(S.backgroundRotation),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Eg.makeRotationFromEuler(Ji)),h.material.toneMapped=ee.getTransfer(M.colorSpace)!==ce,(f!==M||u!==M.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=M,u=M.version,d=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ae(new mn(2,2),new jn({name:"BackgroundMaterial",uniforms:Js($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ee.getTransfer(M.colorSpace)!==ce,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||u!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=M,u=M.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,S){b.getRGB(ka,Nf(i)),n.buffers.color.setClear(ka.r,ka.g,ka.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(b,S=1){a.set(b),c=S,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:_,addToRenderList:m}}function Ag(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(v,L,V,G,$){let j=!1,Z=f(G,V,L);r!==Z&&(r=Z,l(r.object)),j=d(v,G,V,$),j&&g(v,G,V,$),$!==null&&t.update($,i.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,M(v,L,V,G),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function f(v,L,V){let G=V.wireframe===!0,$=n[v.id];$===void 0&&($={},n[v.id]=$);let j=$[L.id];j===void 0&&(j={},$[L.id]=j);let Z=j[G];return Z===void 0&&(Z=u(c()),j[G]=Z),Z}function u(v){let L=[],V=[],G=[];for(let $=0;$<e;$++)L[$]=0,V[$]=0,G[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:V,attributeDivisors:G,object:v,attributes:{},index:null}}function d(v,L,V,G){let $=r.attributes,j=L.attributes,Z=0,et=V.getAttributes();for(let Y in et)if(et[Y].location>=0){let ct=$[Y],yt=j[Y];if(yt===void 0&&(Y==="instanceMatrix"&&v.instanceMatrix&&(yt=v.instanceMatrix),Y==="instanceColor"&&v.instanceColor&&(yt=v.instanceColor)),ct===void 0||ct.attribute!==yt||yt&&ct.data!==yt.data)return!0;Z++}return r.attributesNum!==Z||r.index!==G}function g(v,L,V,G){let $={},j=L.attributes,Z=0,et=V.getAttributes();for(let Y in et)if(et[Y].location>=0){let ct=j[Y];ct===void 0&&(Y==="instanceMatrix"&&v.instanceMatrix&&(ct=v.instanceMatrix),Y==="instanceColor"&&v.instanceColor&&(ct=v.instanceColor));let yt={};yt.attribute=ct,ct&&ct.data&&(yt.data=ct.data),$[Y]=yt,Z++}r.attributes=$,r.attributesNum=Z,r.index=G}function _(){let v=r.newAttributes;for(let L=0,V=v.length;L<V;L++)v[L]=0}function m(v){p(v,0)}function p(v,L){let V=r.newAttributes,G=r.enabledAttributes,$=r.attributeDivisors;V[v]=1,G[v]===0&&(i.enableVertexAttribArray(v),G[v]=1),$[v]!==L&&(i.vertexAttribDivisor(v,L),$[v]=L)}function b(){let v=r.newAttributes,L=r.enabledAttributes;for(let V=0,G=L.length;V<G;V++)L[V]!==v[V]&&(i.disableVertexAttribArray(V),L[V]=0)}function S(v,L,V,G,$,j,Z){Z===!0?i.vertexAttribIPointer(v,L,V,$,j):i.vertexAttribPointer(v,L,V,G,$,j)}function M(v,L,V,G){_();let $=G.attributes,j=V.getAttributes(),Z=L.defaultAttributeValues;for(let et in j){let Y=j[et];if(Y.location>=0){let at=$[et];if(at===void 0&&(et==="instanceMatrix"&&v.instanceMatrix&&(at=v.instanceMatrix),et==="instanceColor"&&v.instanceColor&&(at=v.instanceColor)),at!==void 0){let ct=at.normalized,yt=at.itemSize,Lt=t.get(at);if(Lt===void 0)continue;let $t=Lt.buffer,K=Lt.type,W=Lt.bytesPerElement,ut=K===i.INT||K===i.UNSIGNED_INT||at.gpuType===sh;if(at.isInterleavedBufferAttribute){let lt=at.data,Rt=lt.stride,Ut=at.offset;if(lt.isInstancedInterleavedBuffer){for(let Wt=0;Wt<Y.locationSize;Wt++)p(Y.location+Wt,lt.meshPerAttribute);v.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Wt=0;Wt<Y.locationSize;Wt++)m(Y.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let Wt=0;Wt<Y.locationSize;Wt++)S(Y.location+Wt,yt/Y.locationSize,K,ct,Rt*W,(Ut+yt/Y.locationSize*Wt)*W,ut)}else{if(at.isInstancedBufferAttribute){for(let lt=0;lt<Y.locationSize;lt++)p(Y.location+lt,at.meshPerAttribute);v.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let lt=0;lt<Y.locationSize;lt++)m(Y.location+lt);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let lt=0;lt<Y.locationSize;lt++)S(Y.location+lt,yt/Y.locationSize,K,ct,yt*W,yt/Y.locationSize*lt*W,ut)}}else if(Z!==void 0){let ct=Z[et];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(Y.location,ct);break;case 3:i.vertexAttrib3fv(Y.location,ct);break;case 4:i.vertexAttrib4fv(Y.location,ct);break;default:i.vertexAttrib1fv(Y.location,ct)}}}}b()}function P(){I();for(let v in n){let L=n[v];for(let V in L){let G=L[V];for(let $ in G)h(G[$].object),delete G[$];delete L[V]}delete n[v]}}function R(v){if(n[v.id]===void 0)return;let L=n[v.id];for(let V in L){let G=L[V];for(let $ in G)h(G[$].object),delete G[$];delete L[V]}delete n[v.id]}function C(v){for(let L in n){let V=n[L];if(V[v.id]===void 0)continue;let G=V[v.id];for(let $ in G)h(G[$].object),delete G[$];delete V[v.id]}}function I(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function Rg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];e.update(d,n,1)}function c(l,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let g=0;for(let _=0;_<f;_++)g+=h[_]*u[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Cg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==zn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let I=C===Gr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==ui&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Jn&&!I)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:P,maxSamples:R}}function Ig(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ci,a=new Bt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let b=r?0:n,S=b*4,M=p.clippingState||null;c.value=M,M=h(g,u,S,d);for(let P=0;P!==S;++P)M[P]=e[P];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,g){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=d+_*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,M=d;S!==_;++S,M+=4)o.copy(f[S]).applyMatrix4(b,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Pg(i){let t=new WeakMap;function e(o,a){return a===Hc?o.mapping=qs:a===Vc&&(o.mapping=Ys),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Hc||a===Vc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new bl(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ro=class extends io{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bs=4,Vu=[.125,.215,.35,.446,.526,.582],es=20,bc=new ro,Gu=new Dt,Sc=null,wc=0,Ec=0,Tc=!1,ji=(1+Math.sqrt(5))/2,Os=1/ji,Wu=[new U(-ji,Os,0),new U(ji,Os,0),new U(-Os,0,ji),new U(Os,0,ji),new U(0,ji,-Os),new U(0,ji,Os),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],ao=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Sc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Ec=this._renderer.getActiveMipmapLevel(),Tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Sc,wc,Ec),this._renderer.xr.enabled=Tc,t.scissorTest=!1,Oa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qs||t.mapping===Ys?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Sc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Ec=this._renderer.getActiveMipmapLevel(),Tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Zn,minFilter:Zn,generateMipmaps:!1,type:Gr,format:zn,colorSpace:tr,depthBuffer:!1},s=Xu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lg(r)),this._blurMaterial=Dg(r,t,e)}return s}_compileMaterial(t){let e=new ae(this._lodPlanes[0],t);this._renderer.compile(e,bc)}_sceneToCubeUV(t,e,n,s){let a=new Oe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Gu),h.toneMapping=Di,h.autoClear=!1;let d=new Ze({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),g=new ae(new Bn,d),_=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,_=!0):(d.color.copy(Gu),_=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):b===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let S=this._cubeSize;Oa(s,b*S,p>2?S:0,S,S),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===qs||t.mapping===Ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ae(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Oa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,bc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Wu[(s-r-1)%Wu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ae(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*es-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):es;m>es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${es}`);let p=[],b=0;for(let C=0;C<es;++C){let I=C/_,w=Math.exp(-I*I/2);p.push(w),C===0?b+=w:C<m&&(b+=2*w)}for(let C=0;C<p.length;C++)p[C]=p[C]/b;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:S}=this;u.dTheta.value=g,u.mipInt.value=S-n;let M=this._sizeLods[s],P=3*M*(s>S-Bs?s-S+Bs:0),R=4*(this._cubeSize-M);Oa(e,P,R,3*M,2*M),c.setRenderTarget(e),c.render(f,bc)}};function Lg(i){let t=[],e=[],n=[],s=i,r=i-Bs+1+Vu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Bs?c=Vu[o-i+Bs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,_=3,m=2,p=1,b=new Float32Array(_*g*d),S=new Float32Array(m*g*d),M=new Float32Array(p*g*d);for(let R=0;R<d;R++){let C=R%3*2/3-1,I=R>2?0:-1,w=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];b.set(w,_*g*R),S.set(u,m*g*R);let v=[R,R,R,R,R,R];M.set(v,p*g*R)}let P=new Ue;P.setAttribute("position",new ze(b,_)),P.setAttribute("uv",new ze(S,m)),P.setAttribute("faceIndex",new ze(M,p)),t.push(P),s>Bs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Xu(i,t,e){let n=new fi(i,t,e);return n.texture.mapping=vo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Dg(i,t,e){let n=new Float32Array(es),s=new U(0,1,0);return new jn({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uh(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function qu(){return new jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uh(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Yu(){return new jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function uh(){return`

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
	`}function Ug(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Hc||c===Vc,h=c===qs||c===Ys;if(l||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new ao(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new ao(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Ng(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ir("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Fg(i,t,e,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let _=u.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let g in u)t.update(u[g],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let g in d){let _=d[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],i.ARRAY_BUFFER)}}function l(f){let u=[],d=f.index,g=f.attributes.position,_=0;if(d!==null){let b=d.array;_=d.version;for(let S=0,M=b.length;S<M;S+=3){let P=b[S+0],R=b[S+1],C=b[S+2];u.push(P,R,R,C,C,P)}}else if(g!==void 0){let b=g.array;_=g.version;for(let S=0,M=b.length/3-1;S<M;S+=3){let P=S+0,R=S+1,C=S+2;u.push(P,R,R,C,C,P)}}else return;let m=new(Df(u)?no:eo)(u,1);m.version=_;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function kg(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function l(u,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,u*o,g),e.update(d,n,g))}function h(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function f(u,d,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,_,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*_[b];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Og(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function zg(i,t,e){let n=new WeakMap,s=new Se;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let w=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let M=a.attributes.position.count*S,P=1;M>t.maxTextureSize&&(P=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let R=new Float32Array(M*P*4*f),C=new Qa(R,M,P,f);C.type=Jn,C.needsUpdate=!0;let I=S*4;for(let v=0;v<f;v++){let L=m[v],V=p[v],G=b[v],$=M*P*4*v;for(let j=0;j<L.count;j++){let Z=j*I;d===!0&&(s.fromBufferAttribute(L,j),R[$+Z+0]=s.x,R[$+Z+1]=s.y,R[$+Z+2]=s.z,R[$+Z+3]=0),g===!0&&(s.fromBufferAttribute(V,j),R[$+Z+4]=s.x,R[$+Z+5]=s.y,R[$+Z+6]=s.z,R[$+Z+7]=0),_===!0&&(s.fromBufferAttribute(G,j),R[$+Z+8]=s.x,R[$+Z+9]=s.y,R[$+Z+10]=s.z,R[$+Z+11]=G.itemSize===4?s.w:1)}}u={count:f,texture:C,size:new vt(M,P)},n.set(a,u),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Bg(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var oo=class extends an{constructor(t,e,n,s,r,o,a,c,l,h=Vs){if(h!==Vs&&h!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Vs&&(n=rs),n===void 0&&h===Zs&&(n=$s),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:pn,this.minFilter=c!==void 0?c:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},kf=new an,$u=new oo(1,1),Of=new Qa,zf=new yl,Bf=new so,Zu=[],Ju=[],Ku=new Float32Array(16),ju=new Float32Array(9),Qu=new Float32Array(4);function er(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Zu[s];if(r===void 0&&(r=new Float32Array(s),Zu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ie(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function bo(i,t){let e=Ju[t];e===void 0&&(e=new Int32Array(t),Ju[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Hg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2fv(this.addr,t),Pe(e,t)}}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;i.uniform3fv(this.addr,t),Pe(e,t)}}function Wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4fv(this.addr,t),Pe(e,t)}}function Xg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;Qu.set(n),i.uniformMatrix2fv(this.addr,!1,Qu),Pe(e,n)}}function qg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;ju.set(n),i.uniformMatrix3fv(this.addr,!1,ju),Pe(e,n)}}function Yg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;Ku.set(n),i.uniformMatrix4fv(this.addr,!1,Ku),Pe(e,n)}}function $g(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2iv(this.addr,t),Pe(e,t)}}function Jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3iv(this.addr,t),Pe(e,t)}}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4iv(this.addr,t),Pe(e,t)}}function jg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2uiv(this.addr,t),Pe(e,t)}}function tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3uiv(this.addr,t),Pe(e,t)}}function ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4uiv(this.addr,t),Pe(e,t)}}function nx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?($u.compareFunction=Lf,r=$u):r=kf,e.setTexture2D(t||r,s)}function ix(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zf,s)}function sx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Bf,s)}function rx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Of,s)}function ax(i){switch(i){case 5126:return Hg;case 35664:return Vg;case 35665:return Gg;case 35666:return Wg;case 35674:return Xg;case 35675:return qg;case 35676:return Yg;case 5124:case 35670:return $g;case 35667:case 35671:return Zg;case 35668:case 35672:return Jg;case 35669:case 35673:return Kg;case 5125:return jg;case 36294:return Qg;case 36295:return tx;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return nx;case 35679:case 36299:case 36307:return ix;case 35680:case 36300:case 36308:case 36293:return sx;case 36289:case 36303:case 36311:case 36292:return rx}}function ox(i,t){i.uniform1fv(this.addr,t)}function cx(i,t){let e=er(t,this.size,2);i.uniform2fv(this.addr,e)}function lx(i,t){let e=er(t,this.size,3);i.uniform3fv(this.addr,e)}function hx(i,t){let e=er(t,this.size,4);i.uniform4fv(this.addr,e)}function ux(i,t){let e=er(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function fx(i,t){let e=er(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function dx(i,t){let e=er(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function px(i,t){i.uniform1iv(this.addr,t)}function mx(i,t){i.uniform2iv(this.addr,t)}function gx(i,t){i.uniform3iv(this.addr,t)}function xx(i,t){i.uniform4iv(this.addr,t)}function _x(i,t){i.uniform1uiv(this.addr,t)}function yx(i,t){i.uniform2uiv(this.addr,t)}function vx(i,t){i.uniform3uiv(this.addr,t)}function Mx(i,t){i.uniform4uiv(this.addr,t)}function bx(i,t,e){let n=this.cache,s=t.length,r=bo(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||kf,r[o])}function Sx(i,t,e){let n=this.cache,s=t.length,r=bo(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||zf,r[o])}function wx(i,t,e){let n=this.cache,s=t.length,r=bo(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Bf,r[o])}function Ex(i,t,e){let n=this.cache,s=t.length,r=bo(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Of,r[o])}function Tx(i){switch(i){case 5126:return ox;case 35664:return cx;case 35665:return lx;case 35666:return hx;case 35674:return ux;case 35675:return fx;case 35676:return dx;case 5124:case 35670:return px;case 35667:case 35671:return mx;case 35668:case 35672:return gx;case 35669:case 35673:return xx;case 5125:return _x;case 36294:return yx;case 36295:return vx;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return bx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return wx;case 36289:case 36303:case 36311:case 36292:return Ex}}var Sl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ax(e.type)}},wl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tx(e.type)}},El=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ac=/(\w+)(\])?(\[|\.)?/g;function tf(i,t){i.seq.push(t),i.map[t.id]=t}function Ax(i,t,e){let n=i.name,s=n.length;for(Ac.lastIndex=0;;){let r=Ac.exec(n),o=Ac.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){tf(e,l===void 0?new Sl(a,i,t):new wl(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new El(a),tf(e,f)),e=f}}}var Ws=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Ax(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function ef(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Rx=37297,Cx=0;function Ix(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var nf=new Bt;function Px(i){ee._getMatrix(nf,ee.workingColorSpace,i);let t=`mat3( ${nf.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case Mo:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function sf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Ix(i.getShaderSource(t),o)}else return s}function Lx(i,t){let e=Px(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Dx(i,t){let e;switch(t){case rp:e="Linear";break;case ap:e="Reinhard";break;case op:e="Cineon";break;case cp:e="ACESFilmic";break;case hp:e="AgX";break;case ih:e="Neutral";break;case lp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var za=new U;function Ux(){ee.getLuminanceCoefficients(za);let i=za.x.toFixed(4),t=za.y.toFixed(4),e=za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function Fx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function kx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Pr(i){return i!==""}function rf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function af(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tl(i){return i.replace(Ox,Bx)}var zx=new Map;function Bx(i,t){let e=Vt[t];if(e===void 0){let n=zx.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Tl(e)}var Hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function of(i){return i.replace(Hx,Vx)}function Vx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Gx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===yf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===nh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===oi&&(t="SHADOWMAP_TYPE_VSM"),t}function Wx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qs:case Ys:t="ENVMAP_TYPE_CUBE";break;case vo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Xx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ys&&(t="ENVMAP_MODE_REFRACTION"),t}function qx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case vf:t="ENVMAP_BLENDING_MULTIPLY";break;case ip:t="ENVMAP_BLENDING_MIX";break;case sp:t="ENVMAP_BLENDING_ADD";break}return t}function Yx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function $x(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Gx(e),l=Wx(e),h=Xx(e),f=qx(e),u=Yx(e),d=Nx(e),g=Fx(r),_=s.createProgram(),m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Pr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Pr).join(`
`),p.length>0&&(p+=`
`)):(m=[cf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),p=[cf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?Vt.tonemapping_pars_fragment:"",e.toneMapping!==Di?Dx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,Lx("linearToOutputTexel",e.outputColorSpace),Ux(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pr).join(`
`)),o=Tl(o),o=rf(o,e),o=af(o,e),a=Tl(a),a=rf(a,e),a=af(a,e),o=of(o),a=of(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=b+m+o,M=b+p+a,P=ef(s,s.VERTEX_SHADER,S),R=ef(s,s.FRAGMENT_SHADER,M);s.attachShader(_,P),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(L){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(_).trim(),G=s.getShaderInfoLog(P).trim(),$=s.getShaderInfoLog(R).trim(),j=!0,Z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,P,R);else{let et=sf(s,P,"vertex"),Y=sf(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+V+`
`+et+`
`+Y)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(G===""||$==="")&&(Z=!1);Z&&(L.diagnostics={runnable:j,programLog:V,vertexShader:{log:G,prefix:m},fragmentShader:{log:$,prefix:p}})}s.deleteShader(P),s.deleteShader(R),I=new Ws(s,_),w=kx(s,_)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,Rx)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=R,this}var Zx=0,Al=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Rl(t),e.set(t,n)),n}},Rl=class{constructor(t){this.id=Zx++,this.code=t,this.usedTimes=0}};function Jx(i,t,e,n,s,r,o){let a=new to,c=new Al,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,v,L,V,G){let $=V.fog,j=G.geometry,Z=w.isMeshStandardMaterial?V.environment:null,et=(w.isMeshStandardMaterial?e:t).get(w.envMap||Z),Y=et&&et.mapping===vo?et.image.height:null,at=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let ct=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,yt=ct!==void 0?ct.length:0,Lt=0;j.morphAttributes.position!==void 0&&(Lt=1),j.morphAttributes.normal!==void 0&&(Lt=2),j.morphAttributes.color!==void 0&&(Lt=3);let $t,K,W,ut;if(at){let oe=$n[at];$t=oe.vertexShader,K=oe.fragmentShader}else $t=w.vertexShader,K=w.fragmentShader,c.update(w),W=c.getVertexShaderID(w),ut=c.getFragmentShaderID(w);let lt=i.getRenderTarget(),Rt=i.state.buffers.depth.getReversed(),Ut=G.isInstancedMesh===!0,Wt=G.isBatchedMesh===!0,le=!!w.map,Zt=!!w.matcap,ye=!!et,k=!!w.aoMap,Re=!!w.lightMap,qt=!!w.bumpMap,Jt=!!w.normalMap,Ct=!!w.displacementMap,A=!!w.emissiveMap,O=!!w.metalnessMap,y=!!w.roughnessMap,x=w.anisotropy>0,T=w.clearcoat>0,D=w.dispersion>0,B=w.iridescence>0,N=w.sheen>0,it=w.transmission>0,Q=x&&!!w.anisotropyMap,rt=T&&!!w.clearcoatMap,kt=T&&!!w.clearcoatNormalMap,nt=T&&!!w.clearcoatRoughnessMap,pt=B&&!!w.iridescenceMap,It=B&&!!w.iridescenceThicknessMap,_t=N&&!!w.sheenColorMap,ht=N&&!!w.sheenRoughnessMap,Nt=!!w.specularMap,Ht=!!w.specularColorMap,fe=!!w.specularIntensityMap,F=it&&!!w.transmissionMap,dt=it&&!!w.thicknessMap,J=!!w.gradientMap,tt=!!w.alphaMap,xt=w.alphaTest>0,mt=!!w.alphaHash,Ot=!!w.extensions,be=Di;w.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(be=i.toneMapping);let Ve={shaderID:at,shaderType:w.type,shaderName:w.name,vertexShader:$t,fragmentShader:K,defines:w.defines,customVertexShaderID:W,customFragmentShaderID:ut,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Wt,batchingColor:Wt&&G._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&G.instanceColor!==null,instancingMorph:Ut&&G.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:tr,alphaToCoverage:!!w.alphaToCoverage,map:le,matcap:Zt,envMap:ye,envMapMode:ye&&et.mapping,envMapCubeUVHeight:Y,aoMap:k,lightMap:Re,bumpMap:qt,normalMap:Jt,displacementMap:u&&Ct,emissiveMap:A,normalMapObjectSpace:Jt&&w.normalMapType===pp,normalMapTangentSpace:Jt&&w.normalMapType===Pf,metalnessMap:O,roughnessMap:y,anisotropy:x,anisotropyMap:Q,clearcoat:T,clearcoatMap:rt,clearcoatNormalMap:kt,clearcoatRoughnessMap:nt,dispersion:D,iridescence:B,iridescenceMap:pt,iridescenceThicknessMap:It,sheen:N,sheenColorMap:_t,sheenRoughnessMap:ht,specularMap:Nt,specularColorMap:Ht,specularIntensityMap:fe,transmission:it,transmissionMap:F,thicknessMap:dt,gradientMap:J,opaque:w.transparent===!1&&w.blending===Hs&&w.alphaToCoverage===!1,alphaMap:tt,alphaTest:xt,alphaHash:mt,combine:w.combine,mapUv:le&&_(w.map.channel),aoMapUv:k&&_(w.aoMap.channel),lightMapUv:Re&&_(w.lightMap.channel),bumpMapUv:qt&&_(w.bumpMap.channel),normalMapUv:Jt&&_(w.normalMap.channel),displacementMapUv:Ct&&_(w.displacementMap.channel),emissiveMapUv:A&&_(w.emissiveMap.channel),metalnessMapUv:O&&_(w.metalnessMap.channel),roughnessMapUv:y&&_(w.roughnessMap.channel),anisotropyMapUv:Q&&_(w.anisotropyMap.channel),clearcoatMapUv:rt&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:kt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:It&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:ht&&_(w.sheenRoughnessMap.channel),specularMapUv:Nt&&_(w.specularMap.channel),specularColorMapUv:Ht&&_(w.specularColorMap.channel),specularIntensityMapUv:fe&&_(w.specularIntensityMap.channel),transmissionMapUv:F&&_(w.transmissionMap.channel),thicknessMapUv:dt&&_(w.thicknessMap.channel),alphaMapUv:tt&&_(w.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Jt||x),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!j.attributes.uv&&(le||tt),fog:!!$,useFog:w.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Rt,skinning:G.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Lt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:be,decodeVideoTexture:le&&w.map.isVideoTexture===!0&&ee.getTransfer(w.map.colorSpace)===ce,decodeVideoTextureEmissive:A&&w.emissiveMap.isVideoTexture===!0&&ee.getTransfer(w.emissiveMap.colorSpace)===ce,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Mn,flipSided:w.side===rn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ot&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&w.extensions.multiDraw===!0||Wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function p(w){let v=[];if(w.shaderID?v.push(w.shaderID):(v.push(w.customVertexShaderID),v.push(w.customFragmentShaderID)),w.defines!==void 0)for(let L in w.defines)v.push(L),v.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(b(v,w),S(v,w),v.push(i.outputColorSpace)),v.push(w.customProgramCacheKey),v.join()}function b(w,v){w.push(v.precision),w.push(v.outputColorSpace),w.push(v.envMapMode),w.push(v.envMapCubeUVHeight),w.push(v.mapUv),w.push(v.alphaMapUv),w.push(v.lightMapUv),w.push(v.aoMapUv),w.push(v.bumpMapUv),w.push(v.normalMapUv),w.push(v.displacementMapUv),w.push(v.emissiveMapUv),w.push(v.metalnessMapUv),w.push(v.roughnessMapUv),w.push(v.anisotropyMapUv),w.push(v.clearcoatMapUv),w.push(v.clearcoatNormalMapUv),w.push(v.clearcoatRoughnessMapUv),w.push(v.iridescenceMapUv),w.push(v.iridescenceThicknessMapUv),w.push(v.sheenColorMapUv),w.push(v.sheenRoughnessMapUv),w.push(v.specularMapUv),w.push(v.specularColorMapUv),w.push(v.specularIntensityMapUv),w.push(v.transmissionMapUv),w.push(v.thicknessMapUv),w.push(v.combine),w.push(v.fogExp2),w.push(v.sizeAttenuation),w.push(v.morphTargetsCount),w.push(v.morphAttributeCount),w.push(v.numDirLights),w.push(v.numPointLights),w.push(v.numSpotLights),w.push(v.numSpotLightMaps),w.push(v.numHemiLights),w.push(v.numRectAreaLights),w.push(v.numDirLightShadows),w.push(v.numPointLightShadows),w.push(v.numSpotLightShadows),w.push(v.numSpotLightShadowsWithMaps),w.push(v.numLightProbes),w.push(v.shadowMapType),w.push(v.toneMapping),w.push(v.numClippingPlanes),w.push(v.numClipIntersection),w.push(v.depthPacking)}function S(w,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),w.push(a.mask)}function M(w){let v=g[w.type],L;if(v){let V=$n[v];L=Bp.clone(V.uniforms)}else L=w.uniforms;return L}function P(w,v){let L;for(let V=0,G=h.length;V<G;V++){let $=h[V];if($.cacheKey===v){L=$,++L.usedTimes;break}}return L===void 0&&(L=new $x(i,v,w,r),h.push(L)),L}function R(w){if(--w.usedTimes===0){let v=h.indexOf(w);h[v]=h[h.length-1],h.pop(),w.destroy()}}function C(w){c.remove(w)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:P,releaseProgram:R,releaseShaderCache:C,programs:h,dispose:I}}function Kx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function jx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function lf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function hf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,d,g,_,m){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:_,group:m},i[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=_,p.group=m),t++,p}function a(f,u,d,g,_,m){let p=o(f,u,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(f,u,d,g,_,m){let p=o(f,u,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(f,u){e.length>1&&e.sort(f||jx),n.length>1&&n.sort(u||lf),s.length>1&&s.sort(u||lf)}function h(){for(let f=t,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Qx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new hf,i.set(n,[o])):s>=r.length?(o=new hf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function t_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Dt};break;case"SpotLight":e={position:new U,direction:new U,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function e_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var n_=0;function i_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function s_(i){let t=new t_,e=e_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let s=new U,r=new ie,o=new ie;function a(l){let h=0,f=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,b=0,S=0,M=0,P=0,R=0,C=0;l.sort(i_);for(let w=0,v=l.length;w<v;w++){let L=l[w],V=L.color,G=L.intensity,$=L.distance,j=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=V.r*G,f+=V.g*G,u+=V.b*G;else if(L.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(L.sh.coefficients[Z],G);C++}else if(L.isDirectionalLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let et=L.shadow,Y=e.get(L);Y.shadowIntensity=et.intensity,Y.shadowBias=et.bias,Y.shadowNormalBias=et.normalBias,Y.shadowRadius=et.radius,Y.shadowMapSize=et.mapSize,n.directionalShadow[d]=Y,n.directionalShadowMap[d]=j,n.directionalShadowMatrix[d]=L.shadow.matrix,b++}n.directional[d]=Z,d++}else if(L.isSpotLight){let Z=t.get(L);Z.position.setFromMatrixPosition(L.matrixWorld),Z.color.copy(V).multiplyScalar(G),Z.distance=$,Z.coneCos=Math.cos(L.angle),Z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Z.decay=L.decay,n.spot[_]=Z;let et=L.shadow;if(L.map&&(n.spotLightMap[P]=L.map,P++,et.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[_]=et.matrix,L.castShadow){let Y=e.get(L);Y.shadowIntensity=et.intensity,Y.shadowBias=et.bias,Y.shadowNormalBias=et.normalBias,Y.shadowRadius=et.radius,Y.shadowMapSize=et.mapSize,n.spotShadow[_]=Y,n.spotShadowMap[_]=j,M++}_++}else if(L.isRectAreaLight){let Z=t.get(L);Z.color.copy(V).multiplyScalar(G),Z.halfWidth.set(L.width*.5,0,0),Z.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=Z,m++}else if(L.isPointLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),Z.distance=L.distance,Z.decay=L.decay,L.castShadow){let et=L.shadow,Y=e.get(L);Y.shadowIntensity=et.intensity,Y.shadowBias=et.bias,Y.shadowNormalBias=et.normalBias,Y.shadowRadius=et.radius,Y.shadowMapSize=et.mapSize,Y.shadowCameraNear=et.camera.near,Y.shadowCameraFar=et.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=L.shadow.matrix,S++}n.point[g]=Z,g++}else if(L.isHemisphereLight){let Z=t.get(L);Z.skyColor.copy(L.color).multiplyScalar(G),Z.groundColor.copy(L.groundColor).multiplyScalar(G),n.hemi[p]=Z,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let I=n.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==b||I.numPointShadows!==S||I.numSpotShadows!==M||I.numSpotMaps!==P||I.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=M+P-R,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,I.directionalLength=d,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=b,I.numPointShadows=S,I.numSpotShadows=M,I.numSpotMaps=P,I.numLightProbes=C,n.version=n_++)}function c(l,h){let f=0,u=0,d=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let S=l[p];if(S.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(S.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(S.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let M=n.point[u];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),u++}else if(S.isHemisphereLight){let M=n.hemi[_];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function uf(i){let t=new s_(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function r_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new uf(i),t.set(s,[a])):r>=o.length?(a=new uf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Cl=class extends os{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Il=class extends os{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},a_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o_=`uniform sampler2D shadow_pass;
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
}`;function c_(i,t,e){let n=new Fr,s=new vt,r=new vt,o=new Se,a=new Cl({depthPacking:dp}),c=new Il,l={},h=e.maxTextureSize,f={[Ui]:rn,[rn]:Ui,[Mn]:Mn},u=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:a_,fragmentShader:o_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ue;g.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ae(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yf;let p=this.type;this.render=function(R,C,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let w=i.getRenderTarget(),v=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Li),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let G=p!==oi&&this.type===oi,$=p===oi&&this.type!==oi;for(let j=0,Z=R.length;j<Z;j++){let et=R[j],Y=et.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let at=Y.getFrameExtents();if(s.multiply(at),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,Y.mapSize.y=r.y)),Y.map===null||G===!0||$===!0){let yt=this.type!==oi?{minFilter:pn,magFilter:pn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new fi(s.x,s.y,yt),Y.map.texture.name=et.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let ct=Y.getViewportCount();for(let yt=0;yt<ct;yt++){let Lt=Y.getViewport(yt);o.set(r.x*Lt.x,r.y*Lt.y,r.x*Lt.z,r.y*Lt.w),V.viewport(o),Y.updateMatrices(et,yt),n=Y.getFrustum(),M(C,I,Y.camera,et,this.type)}Y.isPointLightShadow!==!0&&this.type===oi&&b(Y,I),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,v,L)};function b(R,C){let I=t.update(_);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new fi(s.x,s.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(C,null,I,u,_,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(C,null,I,d,_,null)}function S(R,C,I,w){let v=null,L=I.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(L!==void 0)v=L;else if(v=I.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let V=v.uuid,G=C.uuid,$=l[V];$===void 0&&($={},l[V]=$);let j=$[G];j===void 0&&(j=v.clone(),$[G]=j,C.addEventListener("dispose",P)),v=j}if(v.visible=C.visible,v.wireframe=C.wireframe,w===oi?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:f[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,I.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let V=i.properties.get(v);V.light=I}return v}function M(R,C,I,w,v){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&v===oi)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,R.matrixWorld);let G=t.update(R),$=R.material;if(Array.isArray($)){let j=G.groups;for(let Z=0,et=j.length;Z<et;Z++){let Y=j[Z],at=$[Y.materialIndex];if(at&&at.visible){let ct=S(R,at,w,v);R.onBeforeShadow(i,R,C,I,G,ct,Y),i.renderBufferDirect(I,null,G,ct,R,Y),R.onAfterShadow(i,R,C,I,G,ct,Y)}}}else if($.visible){let j=S(R,$,w,v);R.onBeforeShadow(i,R,C,I,G,j,null),i.renderBufferDirect(I,null,G,j,R,null),R.onAfterShadow(i,R,C,I,G,j,null)}}let V=R.children;for(let G=0,$=V.length;G<$;G++)M(V[G],C,I,w,v)}function P(R){R.target.removeEventListener("dispose",P);for(let I in l){let w=l[I],v=R.target.uuid;v in w&&(w[v].dispose(),delete w[v])}}}var l_={[Uc]:Nc,[Fc]:zc,[kc]:Bc,[Xs]:Oc,[Nc]:Uc,[zc]:Fc,[Bc]:kc,[Oc]:Xs};function h_(i,t){function e(){let F=!1,dt=new Se,J=null,tt=new Se(0,0,0,0);return{setMask:function(xt){J!==xt&&!F&&(i.colorMask(xt,xt,xt,xt),J=xt)},setLocked:function(xt){F=xt},setClear:function(xt,mt,Ot,be,Ve){Ve===!0&&(xt*=be,mt*=be,Ot*=be),dt.set(xt,mt,Ot,be),tt.equals(dt)===!1&&(i.clearColor(xt,mt,Ot,be),tt.copy(dt))},reset:function(){F=!1,J=null,tt.set(-1,0,0,0)}}}function n(){let F=!1,dt=!1,J=null,tt=null,xt=null;return{setReversed:function(mt){if(dt!==mt){let Ot=t.get("EXT_clip_control");dt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT);let be=xt;xt=null,this.setClear(be)}dt=mt},getReversed:function(){return dt},setTest:function(mt){mt?lt(i.DEPTH_TEST):Rt(i.DEPTH_TEST)},setMask:function(mt){J!==mt&&!F&&(i.depthMask(mt),J=mt)},setFunc:function(mt){if(dt&&(mt=l_[mt]),tt!==mt){switch(mt){case Uc:i.depthFunc(i.NEVER);break;case Nc:i.depthFunc(i.ALWAYS);break;case Fc:i.depthFunc(i.LESS);break;case Xs:i.depthFunc(i.LEQUAL);break;case kc:i.depthFunc(i.EQUAL);break;case Oc:i.depthFunc(i.GEQUAL);break;case zc:i.depthFunc(i.GREATER);break;case Bc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=mt}},setLocked:function(mt){F=mt},setClear:function(mt){xt!==mt&&(dt&&(mt=1-mt),i.clearDepth(mt),xt=mt)},reset:function(){F=!1,J=null,tt=null,xt=null,dt=!1}}}function s(){let F=!1,dt=null,J=null,tt=null,xt=null,mt=null,Ot=null,be=null,Ve=null;return{setTest:function(oe){F||(oe?lt(i.STENCIL_TEST):Rt(i.STENCIL_TEST))},setMask:function(oe){dt!==oe&&!F&&(i.stencilMask(oe),dt=oe)},setFunc:function(oe,Ln,Qn){(J!==oe||tt!==Ln||xt!==Qn)&&(i.stencilFunc(oe,Ln,Qn),J=oe,tt=Ln,xt=Qn)},setOp:function(oe,Ln,Qn){(mt!==oe||Ot!==Ln||be!==Qn)&&(i.stencilOp(oe,Ln,Qn),mt=oe,Ot=Ln,be=Qn)},setLocked:function(oe){F=oe},setClear:function(oe){Ve!==oe&&(i.clearStencil(oe),Ve=oe)},reset:function(){F=!1,dt=null,J=null,tt=null,xt=null,mt=null,Ot=null,be=null,Ve=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,d=[],g=null,_=!1,m=null,p=null,b=null,S=null,M=null,P=null,R=null,C=new Dt(0,0,0),I=0,w=!1,v=null,L=null,V=null,G=null,$=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,et=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(Y)[1]),Z=et>=1):Y.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),Z=et>=2);let at=null,ct={},yt=i.getParameter(i.SCISSOR_BOX),Lt=i.getParameter(i.VIEWPORT),$t=new Se().fromArray(yt),K=new Se().fromArray(Lt);function W(F,dt,J,tt){let xt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(F,mt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<J;Ot++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(dt+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return mt}let ut={};ut[i.TEXTURE_2D]=W(i.TEXTURE_2D,i.TEXTURE_2D,1),ut[i.TEXTURE_CUBE_MAP]=W(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[i.TEXTURE_2D_ARRAY]=W(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ut[i.TEXTURE_3D]=W(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(i.DEPTH_TEST),o.setFunc(Xs),qt(!1),Jt(fu),lt(i.CULL_FACE),k(Li);function lt(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Rt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Ut(F,dt){return f[F]!==dt?(i.bindFramebuffer(F,dt),f[F]=dt,F===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=dt),F===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function Wt(F,dt){let J=d,tt=!1;if(F){J=u.get(dt),J===void 0&&(J=[],u.set(dt,J));let xt=F.textures;if(J.length!==xt.length||J[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Ot=xt.length;mt<Ot;mt++)J[mt]=i.COLOR_ATTACHMENT0+mt;J.length=xt.length,tt=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,tt=!0);tt&&i.drawBuffers(J)}function le(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let Zt={[Qi]:i.FUNC_ADD,[Bd]:i.FUNC_SUBTRACT,[Hd]:i.FUNC_REVERSE_SUBTRACT};Zt[Vd]=i.MIN,Zt[Gd]=i.MAX;let ye={[Wd]:i.ZERO,[Xd]:i.ONE,[qd]:i.SRC_COLOR,[Lc]:i.SRC_ALPHA,[jd]:i.SRC_ALPHA_SATURATE,[Jd]:i.DST_COLOR,[$d]:i.DST_ALPHA,[Yd]:i.ONE_MINUS_SRC_COLOR,[Dc]:i.ONE_MINUS_SRC_ALPHA,[Kd]:i.ONE_MINUS_DST_COLOR,[Zd]:i.ONE_MINUS_DST_ALPHA,[Qd]:i.CONSTANT_COLOR,[tp]:i.ONE_MINUS_CONSTANT_COLOR,[ep]:i.CONSTANT_ALPHA,[np]:i.ONE_MINUS_CONSTANT_ALPHA};function k(F,dt,J,tt,xt,mt,Ot,be,Ve,oe){if(F===Li){_===!0&&(Rt(i.BLEND),_=!1);return}if(_===!1&&(lt(i.BLEND),_=!0),F!==zd){if(F!==m||oe!==w){if((p!==Qi||M!==Qi)&&(i.blendEquation(i.FUNC_ADD),p=Qi,M=Qi),oe)switch(F){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case du:i.blendFunc(i.ONE,i.ONE);break;case pu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case du:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case pu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}b=null,S=null,P=null,R=null,C.set(0,0,0),I=0,m=F,w=oe}return}xt=xt||dt,mt=mt||J,Ot=Ot||tt,(dt!==p||xt!==M)&&(i.blendEquationSeparate(Zt[dt],Zt[xt]),p=dt,M=xt),(J!==b||tt!==S||mt!==P||Ot!==R)&&(i.blendFuncSeparate(ye[J],ye[tt],ye[mt],ye[Ot]),b=J,S=tt,P=mt,R=Ot),(be.equals(C)===!1||Ve!==I)&&(i.blendColor(be.r,be.g,be.b,Ve),C.copy(be),I=Ve),m=F,w=!1}function Re(F,dt){F.side===Mn?Rt(i.CULL_FACE):lt(i.CULL_FACE);let J=F.side===rn;dt&&(J=!J),qt(J),F.blending===Hs&&F.transparent===!1?k(Li):k(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let tt=F.stencilWrite;a.setTest(tt),tt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),A(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function qt(F){v!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),v=F)}function Jt(F){F!==kd?(lt(i.CULL_FACE),F!==L&&(F===fu?i.cullFace(i.BACK):F===Od?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Rt(i.CULL_FACE),L=F}function Ct(F){F!==V&&(Z&&i.lineWidth(F),V=F)}function A(F,dt,J){F?(lt(i.POLYGON_OFFSET_FILL),(G!==dt||$!==J)&&(i.polygonOffset(dt,J),G=dt,$=J)):Rt(i.POLYGON_OFFSET_FILL)}function O(F){F?lt(i.SCISSOR_TEST):Rt(i.SCISSOR_TEST)}function y(F){F===void 0&&(F=i.TEXTURE0+j-1),at!==F&&(i.activeTexture(F),at=F)}function x(F,dt,J){J===void 0&&(at===null?J=i.TEXTURE0+j-1:J=at);let tt=ct[J];tt===void 0&&(tt={type:void 0,texture:void 0},ct[J]=tt),(tt.type!==F||tt.texture!==dt)&&(at!==J&&(i.activeTexture(J),at=J),i.bindTexture(F,dt||ut[F]),tt.type=F,tt.texture=dt)}function T(){let F=ct[at];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function D(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function B(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function N(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function it(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function kt(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pt(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function It(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _t(F){$t.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),$t.copy(F))}function ht(F){K.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),K.copy(F))}function Nt(F,dt){let J=l.get(dt);J===void 0&&(J=new WeakMap,l.set(dt,J));let tt=J.get(F);tt===void 0&&(tt=i.getUniformBlockIndex(dt,F.name),J.set(F,tt))}function Ht(F,dt){let tt=l.get(dt).get(F);c.get(dt)!==tt&&(i.uniformBlockBinding(dt,tt,F.__bindingPointIndex),c.set(dt,tt))}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},at=null,ct={},f={},u=new WeakMap,d=[],g=null,_=!1,m=null,p=null,b=null,S=null,M=null,P=null,R=null,C=new Dt(0,0,0),I=0,w=!1,v=null,L=null,V=null,G=null,$=null,$t.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:Rt,bindFramebuffer:Ut,drawBuffers:Wt,useProgram:le,setBlending:k,setMaterial:Re,setFlipSided:qt,setCullFace:Jt,setLineWidth:Ct,setPolygonOffset:A,setScissorTest:O,activeTexture:y,bindTexture:x,unbindTexture:T,compressedTexImage2D:D,compressedTexImage3D:B,texImage2D:pt,texImage3D:It,updateUBOMapping:Nt,uniformBlockBinding:Ht,texStorage2D:kt,texStorage3D:nt,texSubImage2D:N,texSubImage3D:it,compressedTexSubImage2D:Q,compressedTexSubImage3D:rt,scissor:_t,viewport:ht,reset:fe}}function ff(i,t,e,n){let s=u_(n);switch(e){case Ef:return i*t;case Af:return i*t;case Rf:return i*t*2;case oh:return i*t/s.components*s.byteLength;case ch:return i*t/s.components*s.byteLength;case Cf:return i*t*2/s.components*s.byteLength;case lh:return i*t*2/s.components*s.byteLength;case Tf:return i*t*3/s.components*s.byteLength;case zn:return i*t*4/s.components*s.byteLength;case hh:return i*t*4/s.components*s.byteLength;case Ga:case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xa:case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xc:case Yc:return Math.max(i,16)*Math.max(t,8)/4;case Wc:case qc:return Math.max(i,8)*Math.max(t,8)/2;case $c:case Zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ya:case ul:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case If:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case pl:case ml:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function u_(i){switch(i){case ui:case bf:return{byteLength:1,components:1};case Nr:case Sf:case Gr:return{byteLength:2,components:1};case rh:case ah:return{byteLength:2,components:4};case rs:case sh:case Jn:return{byteLength:4,components:1};case wf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function f_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new vt,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(y,x){return d?new OffscreenCanvas(y,x):Ka("canvas")}function _(y,x,T){let D=1,B=O(y);if((B.width>T||B.height>T)&&(D=T/Math.max(B.width,B.height)),D<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let N=Math.floor(D*B.width),it=Math.floor(D*B.height);f===void 0&&(f=g(N,it));let Q=x?g(N,it):f;return Q.width=N,Q.height=it,Q.getContext("2d").drawImage(y,0,0,N,it),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+N+"x"+it+")."),Q}else return"data"in y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),y;return y}function m(y){return y.generateMipmaps}function p(y){i.generateMipmap(y)}function b(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(y,x,T,D,B=!1){if(y!==null){if(i[y]!==void 0)return i[y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let N=x;if(x===i.RED&&(T===i.FLOAT&&(N=i.R32F),T===i.HALF_FLOAT&&(N=i.R16F),T===i.UNSIGNED_BYTE&&(N=i.R8)),x===i.RED_INTEGER&&(T===i.UNSIGNED_BYTE&&(N=i.R8UI),T===i.UNSIGNED_SHORT&&(N=i.R16UI),T===i.UNSIGNED_INT&&(N=i.R32UI),T===i.BYTE&&(N=i.R8I),T===i.SHORT&&(N=i.R16I),T===i.INT&&(N=i.R32I)),x===i.RG&&(T===i.FLOAT&&(N=i.RG32F),T===i.HALF_FLOAT&&(N=i.RG16F),T===i.UNSIGNED_BYTE&&(N=i.RG8)),x===i.RG_INTEGER&&(T===i.UNSIGNED_BYTE&&(N=i.RG8UI),T===i.UNSIGNED_SHORT&&(N=i.RG16UI),T===i.UNSIGNED_INT&&(N=i.RG32UI),T===i.BYTE&&(N=i.RG8I),T===i.SHORT&&(N=i.RG16I),T===i.INT&&(N=i.RG32I)),x===i.RGB_INTEGER&&(T===i.UNSIGNED_BYTE&&(N=i.RGB8UI),T===i.UNSIGNED_SHORT&&(N=i.RGB16UI),T===i.UNSIGNED_INT&&(N=i.RGB32UI),T===i.BYTE&&(N=i.RGB8I),T===i.SHORT&&(N=i.RGB16I),T===i.INT&&(N=i.RGB32I)),x===i.RGBA_INTEGER&&(T===i.UNSIGNED_BYTE&&(N=i.RGBA8UI),T===i.UNSIGNED_SHORT&&(N=i.RGBA16UI),T===i.UNSIGNED_INT&&(N=i.RGBA32UI),T===i.BYTE&&(N=i.RGBA8I),T===i.SHORT&&(N=i.RGBA16I),T===i.INT&&(N=i.RGBA32I)),x===i.RGB&&T===i.UNSIGNED_INT_5_9_9_9_REV&&(N=i.RGB9_E5),x===i.RGBA){let it=B?Mo:ee.getTransfer(D);T===i.FLOAT&&(N=i.RGBA32F),T===i.HALF_FLOAT&&(N=i.RGBA16F),T===i.UNSIGNED_BYTE&&(N=it===ce?i.SRGB8_ALPHA8:i.RGBA8),T===i.UNSIGNED_SHORT_4_4_4_4&&(N=i.RGBA4),T===i.UNSIGNED_SHORT_5_5_5_1&&(N=i.RGB5_A1)}return(N===i.R16F||N===i.R32F||N===i.RG16F||N===i.RG32F||N===i.RGBA16F||N===i.RGBA32F)&&t.get("EXT_color_buffer_float"),N}function M(y,x){let T;return y?x===null||x===rs||x===$s?T=i.DEPTH24_STENCIL8:x===Jn?T=i.DEPTH32F_STENCIL8:x===Nr&&(T=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===rs||x===$s?T=i.DEPTH_COMPONENT24:x===Jn?T=i.DEPTH_COMPONENT32F:x===Nr&&(T=i.DEPTH_COMPONENT16),T}function P(y,x){return m(y)===!0||y.isFramebufferTexture&&y.minFilter!==pn&&y.minFilter!==Zn?Math.log2(Math.max(x.width,x.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?x.mipmaps.length:1}function R(y){let x=y.target;x.removeEventListener("dispose",R),I(x),x.isVideoTexture&&h.delete(x)}function C(y){let x=y.target;x.removeEventListener("dispose",C),v(x)}function I(y){let x=n.get(y);if(x.__webglInit===void 0)return;let T=y.source,D=u.get(T);if(D){let B=D[x.__cacheKey];B.usedTimes--,B.usedTimes===0&&w(y),Object.keys(D).length===0&&u.delete(T)}n.remove(y)}function w(y){let x=n.get(y);i.deleteTexture(x.__webglTexture);let T=y.source,D=u.get(T);delete D[x.__cacheKey],o.memory.textures--}function v(y){let x=n.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),n.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(x.__webglFramebuffer[D]))for(let B=0;B<x.__webglFramebuffer[D].length;B++)i.deleteFramebuffer(x.__webglFramebuffer[D][B]);else i.deleteFramebuffer(x.__webglFramebuffer[D]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[D])}else{if(Array.isArray(x.__webglFramebuffer))for(let D=0;D<x.__webglFramebuffer.length;D++)i.deleteFramebuffer(x.__webglFramebuffer[D]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let D=0;D<x.__webglColorRenderbuffer.length;D++)x.__webglColorRenderbuffer[D]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[D]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let T=y.textures;for(let D=0,B=T.length;D<B;D++){let N=n.get(T[D]);N.__webglTexture&&(i.deleteTexture(N.__webglTexture),o.memory.textures--),n.remove(T[D])}n.remove(y)}let L=0;function V(){L=0}function G(){let y=L;return y>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+s.maxTextures),L+=1,y}function $(y){let x=[];return x.push(y.wrapS),x.push(y.wrapT),x.push(y.wrapR||0),x.push(y.magFilter),x.push(y.minFilter),x.push(y.anisotropy),x.push(y.internalFormat),x.push(y.format),x.push(y.type),x.push(y.generateMipmaps),x.push(y.premultiplyAlpha),x.push(y.flipY),x.push(y.unpackAlignment),x.push(y.colorSpace),x.join()}function j(y,x){let T=n.get(y);if(y.isVideoTexture&&Ct(y),y.isRenderTargetTexture===!1&&y.version>0&&T.__version!==y.version){let D=y.image;if(D===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(D.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(T,y,x);return}}e.bindTexture(i.TEXTURE_2D,T.__webglTexture,i.TEXTURE0+x)}function Z(y,x){let T=n.get(y);if(y.version>0&&T.__version!==y.version){K(T,y,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,T.__webglTexture,i.TEXTURE0+x)}function et(y,x){let T=n.get(y);if(y.version>0&&T.__version!==y.version){K(T,y,x);return}e.bindTexture(i.TEXTURE_3D,T.__webglTexture,i.TEXTURE0+x)}function Y(y,x){let T=n.get(y);if(y.version>0&&T.__version!==y.version){W(T,y,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+x)}let at={[ss]:i.REPEAT,[ns]:i.CLAMP_TO_EDGE,[Gc]:i.MIRRORED_REPEAT},ct={[pn]:i.NEAREST,[up]:i.NEAREST_MIPMAP_NEAREST,[ya]:i.NEAREST_MIPMAP_LINEAR,[Zn]:i.LINEAR,[jo]:i.LINEAR_MIPMAP_NEAREST,[is]:i.LINEAR_MIPMAP_LINEAR},yt={[mp]:i.NEVER,[Mp]:i.ALWAYS,[gp]:i.LESS,[Lf]:i.LEQUAL,[xp]:i.EQUAL,[vp]:i.GEQUAL,[_p]:i.GREATER,[yp]:i.NOTEQUAL};function Lt(y,x){if(x.type===Jn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Zn||x.magFilter===jo||x.magFilter===ya||x.magFilter===is||x.minFilter===Zn||x.minFilter===jo||x.minFilter===ya||x.minFilter===is)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(y,i.TEXTURE_WRAP_S,at[x.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,at[x.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,at[x.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,ct[x.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,ct[x.minFilter]),x.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,yt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===pn||x.minFilter!==ya&&x.minFilter!==is||x.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let T=t.get("EXT_texture_filter_anisotropic");i.texParameterf(y,T.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function $t(y,x){let T=!1;y.__webglInit===void 0&&(y.__webglInit=!0,x.addEventListener("dispose",R));let D=x.source,B=u.get(D);B===void 0&&(B={},u.set(D,B));let N=$(x);if(N!==y.__cacheKey){B[N]===void 0&&(B[N]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,T=!0),B[N].usedTimes++;let it=B[y.__cacheKey];it!==void 0&&(B[y.__cacheKey].usedTimes--,it.usedTimes===0&&w(x)),y.__cacheKey=N,y.__webglTexture=B[N].texture}return T}function K(y,x,T){let D=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(D=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(D=i.TEXTURE_3D);let B=$t(y,x),N=x.source;e.bindTexture(D,y.__webglTexture,i.TEXTURE0+T);let it=n.get(N);if(N.version!==it.__version||B===!0){e.activeTexture(i.TEXTURE0+T);let Q=ee.getPrimaries(ee.workingColorSpace),rt=x.colorSpace===Pi?null:ee.getPrimaries(x.colorSpace),kt=x.colorSpace===Pi||Q===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let nt=_(x.image,!1,s.maxTextureSize);nt=A(x,nt);let pt=r.convert(x.format,x.colorSpace),It=r.convert(x.type),_t=S(x.internalFormat,pt,It,x.colorSpace,x.isVideoTexture);Lt(D,x);let ht,Nt=x.mipmaps,Ht=x.isVideoTexture!==!0,fe=it.__version===void 0||B===!0,F=N.dataReady,dt=P(x,nt);if(x.isDepthTexture)_t=M(x.format===Zs,x.type),fe&&(Ht?e.texStorage2D(i.TEXTURE_2D,1,_t,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,_t,nt.width,nt.height,0,pt,It,null));else if(x.isDataTexture)if(Nt.length>0){Ht&&fe&&e.texStorage2D(i.TEXTURE_2D,dt,_t,Nt[0].width,Nt[0].height);for(let J=0,tt=Nt.length;J<tt;J++)ht=Nt[J],Ht?F&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,ht.width,ht.height,pt,It,ht.data):e.texImage2D(i.TEXTURE_2D,J,_t,ht.width,ht.height,0,pt,It,ht.data);x.generateMipmaps=!1}else Ht?(fe&&e.texStorage2D(i.TEXTURE_2D,dt,_t,nt.width,nt.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt.width,nt.height,pt,It,nt.data)):e.texImage2D(i.TEXTURE_2D,0,_t,nt.width,nt.height,0,pt,It,nt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ht&&fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,_t,Nt[0].width,Nt[0].height,nt.depth);for(let J=0,tt=Nt.length;J<tt;J++)if(ht=Nt[J],x.format!==zn)if(pt!==null)if(Ht){if(F)if(x.layerUpdates.size>0){let xt=ff(ht.width,ht.height,x.format,x.type);for(let mt of x.layerUpdates){let Ot=ht.data.subarray(mt*xt/ht.data.BYTES_PER_ELEMENT,(mt+1)*xt/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,mt,ht.width,ht.height,1,pt,Ot)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,ht.width,ht.height,nt.depth,pt,ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,_t,ht.width,ht.height,nt.depth,0,ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,ht.width,ht.height,nt.depth,pt,It,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,_t,ht.width,ht.height,nt.depth,0,pt,It,ht.data)}else{Ht&&fe&&e.texStorage2D(i.TEXTURE_2D,dt,_t,Nt[0].width,Nt[0].height);for(let J=0,tt=Nt.length;J<tt;J++)ht=Nt[J],x.format!==zn?pt!==null?Ht?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,ht.width,ht.height,pt,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,J,_t,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?F&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,ht.width,ht.height,pt,It,ht.data):e.texImage2D(i.TEXTURE_2D,J,_t,ht.width,ht.height,0,pt,It,ht.data)}else if(x.isDataArrayTexture)if(Ht){if(fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,_t,nt.width,nt.height,nt.depth),F)if(x.layerUpdates.size>0){let J=ff(nt.width,nt.height,x.format,x.type);for(let tt of x.layerUpdates){let xt=nt.data.subarray(tt*J/nt.data.BYTES_PER_ELEMENT,(tt+1)*J/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,nt.width,nt.height,1,pt,It,xt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,pt,It,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,_t,nt.width,nt.height,nt.depth,0,pt,It,nt.data);else if(x.isData3DTexture)Ht?(fe&&e.texStorage3D(i.TEXTURE_3D,dt,_t,nt.width,nt.height,nt.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,pt,It,nt.data)):e.texImage3D(i.TEXTURE_3D,0,_t,nt.width,nt.height,nt.depth,0,pt,It,nt.data);else if(x.isFramebufferTexture){if(fe)if(Ht)e.texStorage2D(i.TEXTURE_2D,dt,_t,nt.width,nt.height);else{let J=nt.width,tt=nt.height;for(let xt=0;xt<dt;xt++)e.texImage2D(i.TEXTURE_2D,xt,_t,J,tt,0,pt,It,null),J>>=1,tt>>=1}}else if(Nt.length>0){if(Ht&&fe){let J=O(Nt[0]);e.texStorage2D(i.TEXTURE_2D,dt,_t,J.width,J.height)}for(let J=0,tt=Nt.length;J<tt;J++)ht=Nt[J],Ht?F&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,pt,It,ht):e.texImage2D(i.TEXTURE_2D,J,_t,pt,It,ht);x.generateMipmaps=!1}else if(Ht){if(fe){let J=O(nt);e.texStorage2D(i.TEXTURE_2D,dt,_t,J.width,J.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,It,nt)}else e.texImage2D(i.TEXTURE_2D,0,_t,pt,It,nt);m(x)&&p(D),it.__version=N.version,x.onUpdate&&x.onUpdate(x)}y.__version=x.version}function W(y,x,T){if(x.image.length!==6)return;let D=$t(y,x),B=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+T);let N=n.get(B);if(B.version!==N.__version||D===!0){e.activeTexture(i.TEXTURE0+T);let it=ee.getPrimaries(ee.workingColorSpace),Q=x.colorSpace===Pi?null:ee.getPrimaries(x.colorSpace),rt=x.colorSpace===Pi||it===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let kt=x.isCompressedTexture||x.image[0].isCompressedTexture,nt=x.image[0]&&x.image[0].isDataTexture,pt=[];for(let tt=0;tt<6;tt++)!kt&&!nt?pt[tt]=_(x.image[tt],!0,s.maxCubemapSize):pt[tt]=nt?x.image[tt].image:x.image[tt],pt[tt]=A(x,pt[tt]);let It=pt[0],_t=r.convert(x.format,x.colorSpace),ht=r.convert(x.type),Nt=S(x.internalFormat,_t,ht,x.colorSpace),Ht=x.isVideoTexture!==!0,fe=N.__version===void 0||D===!0,F=B.dataReady,dt=P(x,It);Lt(i.TEXTURE_CUBE_MAP,x);let J;if(kt){Ht&&fe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Nt,It.width,It.height);for(let tt=0;tt<6;tt++){J=pt[tt].mipmaps;for(let xt=0;xt<J.length;xt++){let mt=J[xt];x.format!==zn?_t!==null?Ht?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt,0,0,mt.width,mt.height,_t,mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt,Nt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt,0,0,mt.width,mt.height,_t,ht,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt,Nt,mt.width,mt.height,0,_t,ht,mt.data)}}}else{if(J=x.mipmaps,Ht&&fe){J.length>0&&dt++;let tt=O(pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Nt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(nt){Ht?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,pt[tt].width,pt[tt].height,_t,ht,pt[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Nt,pt[tt].width,pt[tt].height,0,_t,ht,pt[tt].data);for(let xt=0;xt<J.length;xt++){let Ot=J[xt].image[tt].image;Ht?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt+1,0,0,Ot.width,Ot.height,_t,ht,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt+1,Nt,Ot.width,Ot.height,0,_t,ht,Ot.data)}}else{Ht?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,_t,ht,pt[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Nt,_t,ht,pt[tt]);for(let xt=0;xt<J.length;xt++){let mt=J[xt];Ht?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt+1,0,0,_t,ht,mt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt+1,Nt,_t,ht,mt.image[tt])}}}m(x)&&p(i.TEXTURE_CUBE_MAP),N.__version=B.version,x.onUpdate&&x.onUpdate(x)}y.__version=x.version}function ut(y,x,T,D,B,N){let it=r.convert(T.format,T.colorSpace),Q=r.convert(T.type),rt=S(T.internalFormat,it,Q,T.colorSpace),kt=n.get(x),nt=n.get(T);if(nt.__renderTarget=x,!kt.__hasExternalTextures){let pt=Math.max(1,x.width>>N),It=Math.max(1,x.height>>N);B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?e.texImage3D(B,N,rt,pt,It,x.depth,0,it,Q,null):e.texImage2D(B,N,rt,pt,It,0,it,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,y),Jt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,D,B,nt.__webglTexture,0,qt(x)):(B===i.TEXTURE_2D||B>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,D,B,nt.__webglTexture,N),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(y,x,T){if(i.bindRenderbuffer(i.RENDERBUFFER,y),x.depthBuffer){let D=x.depthTexture,B=D&&D.isDepthTexture?D.type:null,N=M(x.stencilBuffer,B),it=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=qt(x);Jt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q,N,x.width,x.height):T?i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,N,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,N,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,y)}else{let D=x.textures;for(let B=0;B<D.length;B++){let N=D[B],it=r.convert(N.format,N.colorSpace),Q=r.convert(N.type),rt=S(N.internalFormat,it,Q,N.colorSpace),kt=qt(x);T&&Jt(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,rt,x.width,x.height):Jt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt,rt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,rt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(y,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,y),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let D=n.get(x.depthTexture);D.__renderTarget=x,(!D.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),j(x.depthTexture,0);let B=D.__webglTexture,N=qt(x);if(x.depthTexture.format===Vs)Jt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,B,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,B,0);else if(x.depthTexture.format===Zs)Jt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,B,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,B,0);else throw new Error("Unknown depthTexture format")}function Ut(y){let x=n.get(y),T=y.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==y.depthTexture){let D=y.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),D){let B=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,D.removeEventListener("dispose",B)};D.addEventListener("dispose",B),x.__depthDisposeCallback=B}x.__boundDepthTexture=D}if(y.depthTexture&&!x.__autoAllocateDepthBuffer){if(T)throw new Error("target.depthTexture not supported in Cube render targets");Rt(x.__webglFramebuffer,y)}else if(T){x.__webglDepthbuffer=[];for(let D=0;D<6;D++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[D]),x.__webglDepthbuffer[D]===void 0)x.__webglDepthbuffer[D]=i.createRenderbuffer(),lt(x.__webglDepthbuffer[D],y,!1);else{let B=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,N=x.__webglDepthbuffer[D];i.bindRenderbuffer(i.RENDERBUFFER,N),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,N)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),lt(x.__webglDepthbuffer,y,!1);else{let D=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,B)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(y,x,T){let D=n.get(y);x!==void 0&&ut(D.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),T!==void 0&&Ut(y)}function le(y){let x=y.texture,T=n.get(y),D=n.get(x);y.addEventListener("dispose",C);let B=y.textures,N=y.isWebGLCubeRenderTarget===!0,it=B.length>1;if(it||(D.__webglTexture===void 0&&(D.__webglTexture=i.createTexture()),D.__version=x.version,o.memory.textures++),N){T.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(x.mipmaps&&x.mipmaps.length>0){T.__webglFramebuffer[Q]=[];for(let rt=0;rt<x.mipmaps.length;rt++)T.__webglFramebuffer[Q][rt]=i.createFramebuffer()}else T.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){T.__webglFramebuffer=[];for(let Q=0;Q<x.mipmaps.length;Q++)T.__webglFramebuffer[Q]=i.createFramebuffer()}else T.__webglFramebuffer=i.createFramebuffer();if(it)for(let Q=0,rt=B.length;Q<rt;Q++){let kt=n.get(B[Q]);kt.__webglTexture===void 0&&(kt.__webglTexture=i.createTexture(),o.memory.textures++)}if(y.samples>0&&Jt(y)===!1){T.__webglMultisampledFramebuffer=i.createFramebuffer(),T.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,T.__webglMultisampledFramebuffer);for(let Q=0;Q<B.length;Q++){let rt=B[Q];T.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,T.__webglColorRenderbuffer[Q]);let kt=r.convert(rt.format,rt.colorSpace),nt=r.convert(rt.type),pt=S(rt.internalFormat,kt,nt,rt.colorSpace,y.isXRRenderTarget===!0),It=qt(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,It,pt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,T.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(T.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(T.__webglDepthRenderbuffer,y,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(N){e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture),Lt(i.TEXTURE_CUBE_MAP,x);for(let Q=0;Q<6;Q++)if(x.mipmaps&&x.mipmaps.length>0)for(let rt=0;rt<x.mipmaps.length;rt++)ut(T.__webglFramebuffer[Q][rt],y,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,rt);else ut(T.__webglFramebuffer[Q],y,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);m(x)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(it){for(let Q=0,rt=B.length;Q<rt;Q++){let kt=B[Q],nt=n.get(kt);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture),Lt(i.TEXTURE_2D,kt),ut(T.__webglFramebuffer,y,kt,i.COLOR_ATTACHMENT0+Q,i.TEXTURE_2D,0),m(kt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(Q=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,D.__webglTexture),Lt(Q,x),x.mipmaps&&x.mipmaps.length>0)for(let rt=0;rt<x.mipmaps.length;rt++)ut(T.__webglFramebuffer[rt],y,x,i.COLOR_ATTACHMENT0,Q,rt);else ut(T.__webglFramebuffer,y,x,i.COLOR_ATTACHMENT0,Q,0);m(x)&&p(Q),e.unbindTexture()}y.depthBuffer&&Ut(y)}function Zt(y){let x=y.textures;for(let T=0,D=x.length;T<D;T++){let B=x[T];if(m(B)){let N=b(y),it=n.get(B).__webglTexture;e.bindTexture(N,it),p(N),e.unbindTexture()}}}let ye=[],k=[];function Re(y){if(y.samples>0){if(Jt(y)===!1){let x=y.textures,T=y.width,D=y.height,B=i.COLOR_BUFFER_BIT,N=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=n.get(y),Q=x.length>1;if(Q)for(let rt=0;rt<x.length;rt++)e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,it.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let rt=0;rt<x.length;rt++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(B|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(B|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,it.__webglColorRenderbuffer[rt]);let kt=n.get(x[rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,kt,0)}i.blitFramebuffer(0,0,T,D,0,0,T,D,B,i.NEAREST),c===!0&&(ye.length=0,k.length=0,ye.push(i.COLOR_ATTACHMENT0+rt),y.depthBuffer&&y.resolveDepthBuffer===!1&&(ye.push(N),k.push(N),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ye))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let rt=0;rt<x.length;rt++){e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,it.__webglColorRenderbuffer[rt]);let kt=n.get(x[rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&c){let x=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function qt(y){return Math.min(s.maxSamples,y.samples)}function Jt(y){let x=n.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ct(y){let x=o.render.frame;h.get(y)!==x&&(h.set(y,x),y.update())}function A(y,x){let T=y.colorSpace,D=y.format,B=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||T!==tr&&T!==Pi&&(ee.getTransfer(T)===ce?(D!==zn||B!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",T)),x}function O(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(l.width=y.naturalWidth||y.width,l.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(l.width=y.displayWidth,l.height=y.displayHeight):(l.width=y.width,l.height=y.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=V,this.setTexture2D=j,this.setTexture2DArray=Z,this.setTexture3D=et,this.setTextureCube=Y,this.rebindTextures=Wt,this.setupRenderTarget=le,this.updateRenderTargetMipmap=Zt,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=Jt}function d_(i,t){function e(n,s=Pi){let r,o=ee.getTransfer(s);if(n===ui)return i.UNSIGNED_BYTE;if(n===rh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ah)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bf)return i.BYTE;if(n===Sf)return i.SHORT;if(n===Nr)return i.UNSIGNED_SHORT;if(n===sh)return i.INT;if(n===rs)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===Gr)return i.HALF_FLOAT;if(n===Ef)return i.ALPHA;if(n===Tf)return i.RGB;if(n===zn)return i.RGBA;if(n===Af)return i.LUMINANCE;if(n===Rf)return i.LUMINANCE_ALPHA;if(n===Vs)return i.DEPTH_COMPONENT;if(n===Zs)return i.DEPTH_STENCIL;if(n===oh)return i.RED;if(n===ch)return i.RED_INTEGER;if(n===Cf)return i.RG;if(n===lh)return i.RG_INTEGER;if(n===hh)return i.RGBA_INTEGER;if(n===Ga||n===Wa||n===Xa||n===qa)if(o===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wc||n===Xc||n===qc||n===Yc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$c||n===Zc||n===Jc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$c||n===Zc)return o===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Kc||n===jc||n===Qc||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===cl||n===ll||n===hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Kc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===el)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===il)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===al)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ol)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ll)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ya||n===ul||n===fl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ya)return o===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===If||n===dl||n===pl||n===ml)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ya)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Pl=class extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},sn=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},p_={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&u>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(p_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new sn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},m_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g_=`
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

}`,Ll=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new an,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new jn({vertexShader:m_,fragmentShader:g_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dl=class extends Ni{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,g=null,_=new Ll,m=e.getContextAttributes(),p=null,b=null,S=[],M=[],P=new vt,R=null,C=new Oe;C.viewport=new Se;let I=new Oe;I.viewport=new Se;let w=[C,I],v=new Pl,L=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let W=S[K];return W===void 0&&(W=new Lr,S[K]=W),W.getTargetRaySpace()},this.getControllerGrip=function(K){let W=S[K];return W===void 0&&(W=new Lr,S[K]=W),W.getGripSpace()},this.getHand=function(K){let W=S[K];return W===void 0&&(W=new Lr,S[K]=W),W.getHandSpace()};function G(K){let W=M.indexOf(K.inputSource);if(W===-1)return;let ut=S[W];ut!==void 0&&(ut.update(K.inputSource,K.frame,l||o),ut.dispatchEvent({type:K.type,data:K.inputSource}))}function $(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",j);for(let K=0;K<S.length;K++){let W=M[K];W!==null&&(M[K]=null,S[K].disconnect(W))}L=null,V=null,_.reset(),t.setRenderTarget(p),d=null,u=null,f=null,s=null,b=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",$),s.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let W={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,W),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new fi(d.framebufferWidth,d.framebufferHeight,{format:zn,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let W=null,ut=null,lt=null;m.depth&&(lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,W=m.stencil?Zs:Vs,ut=m.stencil?$s:rs);let Rt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(Rt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new fi(u.textureWidth,u.textureHeight,{format:zn,type:ui,depthTexture:new oo(u.textureWidth,u.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),$t.setContext(s),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(K){for(let W=0;W<K.removed.length;W++){let ut=K.removed[W],lt=M.indexOf(ut);lt>=0&&(M[lt]=null,S[lt].disconnect(ut))}for(let W=0;W<K.added.length;W++){let ut=K.added[W],lt=M.indexOf(ut);if(lt===-1){for(let Ut=0;Ut<S.length;Ut++)if(Ut>=M.length){M.push(ut),lt=Ut;break}else if(M[Ut]===null){M[Ut]=ut,lt=Ut;break}if(lt===-1)break}let Rt=S[lt];Rt&&Rt.connect(ut)}}let Z=new U,et=new U;function Y(K,W,ut){Z.setFromMatrixPosition(W.matrixWorld),et.setFromMatrixPosition(ut.matrixWorld);let lt=Z.distanceTo(et),Rt=W.projectionMatrix.elements,Ut=ut.projectionMatrix.elements,Wt=Rt[14]/(Rt[10]-1),le=Rt[14]/(Rt[10]+1),Zt=(Rt[9]+1)/Rt[5],ye=(Rt[9]-1)/Rt[5],k=(Rt[8]-1)/Rt[0],Re=(Ut[8]+1)/Ut[0],qt=Wt*k,Jt=Wt*Re,Ct=lt/(-k+Re),A=Ct*-k;if(W.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(A),K.translateZ(Ct),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Rt[10]===-1)K.projectionMatrix.copy(W.projectionMatrix),K.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let O=Wt+Ct,y=le+Ct,x=qt-A,T=Jt+(lt-A),D=Zt*le/y*O,B=ye*le/y*O;K.projectionMatrix.makePerspective(x,T,D,B,O,y),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function at(K,W){W===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(W.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let W=K.near,ut=K.far;_.texture!==null&&(_.depthNear>0&&(W=_.depthNear),_.depthFar>0&&(ut=_.depthFar)),v.near=I.near=C.near=W,v.far=I.far=C.far=ut,(L!==v.near||V!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),L=v.near,V=v.far),C.layers.mask=K.layers.mask|2,I.layers.mask=K.layers.mask|4,v.layers.mask=C.layers.mask|I.layers.mask;let lt=K.parent,Rt=v.cameras;at(v,lt);for(let Ut=0;Ut<Rt.length;Ut++)at(Rt[Ut],lt);Rt.length===2?Y(v,C,I):v.projectionMatrix.copy(C.projectionMatrix),ct(K,v,lt)};function ct(K,W,ut){ut===null?K.matrix.copy(W.matrixWorld):(K.matrix.copy(ut.matrixWorld),K.matrix.invert(),K.matrix.multiply(W.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(W.projectionMatrix),K.projectionMatrixInverse.copy(W.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ja*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(K){c=K,u!==null&&(u.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let yt=null;function Lt(K,W){if(h=W.getViewerPose(l||o),g=W,h!==null){let ut=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let lt=!1;ut.length!==v.cameras.length&&(v.cameras.length=0,lt=!0);for(let Ut=0;Ut<ut.length;Ut++){let Wt=ut[Ut],le=null;if(d!==null)le=d.getViewport(Wt);else{let ye=f.getViewSubImage(u,Wt);le=ye.viewport,Ut===0&&(t.setRenderTargetTextures(b,ye.colorTexture,u.ignoreDepthValues?void 0:ye.depthStencilTexture),t.setRenderTarget(b))}let Zt=w[Ut];Zt===void 0&&(Zt=new Oe,Zt.layers.enable(Ut),Zt.viewport=new Se,w[Ut]=Zt),Zt.matrix.fromArray(Wt.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(Wt.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(le.x,le.y,le.width,le.height),Ut===0&&(v.matrix.copy(Zt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),lt===!0&&v.cameras.push(Zt)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){let Ut=f.getDepthInformation(ut[0]);Ut&&Ut.isValid&&Ut.texture&&_.init(t,Ut,s.renderState)}}for(let ut=0;ut<S.length;ut++){let lt=M[ut],Rt=S[ut];lt!==null&&Rt!==void 0&&Rt.update(lt,W,l||o)}yt&&yt(K,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),g=null}let $t=new Ff;$t.setAnimationLoop(Lt),this.setAnimationLoop=function(K){yt=K},this.dispose=function(){}}},Ki=new bn,x_=new ie;function __(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Nf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,S,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,b,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),S=b.envMap,M=b.envMapRotation;S&&(m.envMap.value=S,Ki.copy(M),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),m.envMapRotation.value.setFromMatrix4(x_.makeRotationFromEuler(Ki)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function y_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,S){let M=S.program;n.uniformBlockBinding(b,M)}function l(b,S){let M=s[b.id];M===void 0&&(g(b),M=h(b),s[b.id]=M,b.addEventListener("dispose",m));let P=S.program;n.updateUBOMapping(b,P);let R=t.render.frame;r[b.id]!==R&&(u(b),r[b.id]=R)}function h(b){let S=f();b.__bindingPointIndex=S;let M=i.createBuffer(),P=b.__size,R=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,P,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,M),M}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let S=s[b.id],M=b.uniforms,P=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let R=0,C=M.length;R<C;R++){let I=Array.isArray(M[R])?M[R]:[M[R]];for(let w=0,v=I.length;w<v;w++){let L=I[w];if(d(L,R,w,P)===!0){let V=L.__offset,G=Array.isArray(L.value)?L.value:[L.value],$=0;for(let j=0;j<G.length;j++){let Z=G[j],et=_(Z);typeof Z=="number"||typeof Z=="boolean"?(L.__data[0]=Z,i.bufferSubData(i.UNIFORM_BUFFER,V+$,L.__data)):Z.isMatrix3?(L.__data[0]=Z.elements[0],L.__data[1]=Z.elements[1],L.__data[2]=Z.elements[2],L.__data[3]=0,L.__data[4]=Z.elements[3],L.__data[5]=Z.elements[4],L.__data[6]=Z.elements[5],L.__data[7]=0,L.__data[8]=Z.elements[6],L.__data[9]=Z.elements[7],L.__data[10]=Z.elements[8],L.__data[11]=0):(Z.toArray(L.__data,$),$+=et.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,S,M,P){let R=b.value,C=S+"_"+M;if(P[C]===void 0)return typeof R=="number"||typeof R=="boolean"?P[C]=R:P[C]=R.clone(),!0;{let I=P[C];if(typeof R=="number"||typeof R=="boolean"){if(I!==R)return P[C]=R,!0}else if(I.equals(R)===!1)return I.copy(R),!0}return!1}function g(b){let S=b.uniforms,M=0,P=16;for(let C=0,I=S.length;C<I;C++){let w=Array.isArray(S[C])?S[C]:[S[C]];for(let v=0,L=w.length;v<L;v++){let V=w[v],G=Array.isArray(V.value)?V.value:[V.value];for(let $=0,j=G.length;$<j;$++){let Z=G[$],et=_(Z),Y=M%P,at=Y%et.boundary,ct=Y+at;M+=at,ct!==0&&P-ct<et.storage&&(M+=P-ct),V.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=M,M+=et.storage}}}let R=M%P;return R>0&&(M+=P-R),b.__size=M,b.__cache={},this}function _(b){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),S}function m(b){let S=b.target;S.removeEventListener("dispose",m);let M=o.indexOf(S.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var co=class{constructor(t={}){let{canvas:e=Sp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,b=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nn,this.toneMapping=Di,this.toneMappingExposure=1;let M=this,P=!1,R=0,C=0,I=null,w=-1,v=null,L=new Se,V=new Se,G=null,$=new Dt(0),j=0,Z=e.width,et=e.height,Y=1,at=null,ct=null,yt=new Se(0,0,Z,et),Lt=new Se(0,0,Z,et),$t=!1,K=new Fr,W=!1,ut=!1,lt=new ie,Rt=new ie,Ut=new U,Wt=new Se,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function ye(){return I===null?Y:1}let k=n;function Re(E,z){return e.getContext(E,z)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),k===null){let z="webgl2";if(k=Re(z,E),k===null)throw Re(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let qt,Jt,Ct,A,O,y,x,T,D,B,N,it,Q,rt,kt,nt,pt,It,_t,ht,Nt,Ht,fe,F;function dt(){qt=new Ng(k),qt.init(),Ht=new d_(k,qt),Jt=new Cg(k,qt,t,Ht),Ct=new h_(k,qt),Jt.reverseDepthBuffer&&u&&Ct.buffers.depth.setReversed(!0),A=new Og(k),O=new Kx,y=new f_(k,qt,Ct,O,Jt,Ht,A),x=new Pg(M),T=new Ug(M),D=new Xp(k),fe=new Ag(k,D),B=new Fg(k,D,A,fe),N=new Bg(k,B,D,A),_t=new zg(k,Jt,y),nt=new Ig(O),it=new Jx(M,x,T,qt,Jt,fe,nt),Q=new __(M,O),rt=new Qx,kt=new r_(qt),It=new Tg(M,x,T,Ct,N,d,c),pt=new c_(M,N,Jt),F=new y_(k,A,Jt,Ct),ht=new Rg(k,qt,A),Nt=new kg(k,qt,A),A.programs=it.programs,M.capabilities=Jt,M.extensions=qt,M.properties=O,M.renderLists=rt,M.shadowMap=pt,M.state=Ct,M.info=A}dt();let J=new Dl(M,k);this.xr=J,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let E=qt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=qt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(E){E!==void 0&&(Y=E,this.setSize(Z,et,!1))},this.getSize=function(E){return E.set(Z,et)},this.setSize=function(E,z,X=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=E,et=z,e.width=Math.floor(E*Y),e.height=Math.floor(z*Y),X===!0&&(e.style.width=E+"px",e.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(Z*Y,et*Y).floor()},this.setDrawingBufferSize=function(E,z,X){Z=E,et=z,Y=X,e.width=Math.floor(E*X),e.height=Math.floor(z*X),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(yt)},this.setViewport=function(E,z,X,q){E.isVector4?yt.set(E.x,E.y,E.z,E.w):yt.set(E,z,X,q),Ct.viewport(L.copy(yt).multiplyScalar(Y).round())},this.getScissor=function(E){return E.copy(Lt)},this.setScissor=function(E,z,X,q){E.isVector4?Lt.set(E.x,E.y,E.z,E.w):Lt.set(E,z,X,q),Ct.scissor(V.copy(Lt).multiplyScalar(Y).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(E){Ct.setScissorTest($t=E)},this.setOpaqueSort=function(E){at=E},this.setTransparentSort=function(E){ct=E},this.getClearColor=function(E){return E.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor.apply(It,arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha.apply(It,arguments)},this.clear=function(E=!0,z=!0,X=!0){let q=0;if(E){let H=!1;if(I!==null){let ot=I.texture.format;H=ot===hh||ot===lh||ot===ch}if(H){let ot=I.texture.type,gt=ot===ui||ot===rs||ot===Nr||ot===$s||ot===rh||ot===ah,bt=It.getClearColor(),St=It.getClearAlpha(),Ft=bt.r,zt=bt.g,wt=bt.b;gt?(g[0]=Ft,g[1]=zt,g[2]=wt,g[3]=St,k.clearBufferuiv(k.COLOR,0,g)):(_[0]=Ft,_[1]=zt,_[2]=wt,_[3]=St,k.clearBufferiv(k.COLOR,0,_))}else q|=k.COLOR_BUFFER_BIT}z&&(q|=k.DEPTH_BUFFER_BIT),X&&(q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),rt.dispose(),kt.dispose(),O.dispose(),x.dispose(),T.dispose(),N.dispose(),fe.dispose(),F.dispose(),it.dispose(),J.dispose(),J.removeEventListener("sessionstart",Vh),J.removeEventListener("sessionend",Gh),Vi.stop()};function tt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let E=A.autoReset,z=pt.enabled,X=pt.autoUpdate,q=pt.needsUpdate,H=pt.type;dt(),A.autoReset=E,pt.enabled=z,pt.autoUpdate=X,pt.needsUpdate=q,pt.type=H}function mt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ot(E){let z=E.target;z.removeEventListener("dispose",Ot),be(z)}function be(E){Ve(E),O.remove(E)}function Ve(E){let z=O.get(E).programs;z!==void 0&&(z.forEach(function(X){it.releaseProgram(X)}),E.isShaderMaterial&&it.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,X,q,H,ot){z===null&&(z=le);let gt=H.isMesh&&H.matrixWorld.determinant()<0,bt=Pd(E,z,X,q,H);Ct.setMaterial(q,gt);let St=X.index,Ft=1;if(q.wireframe===!0){if(St=B.getWireframeAttribute(X),St===void 0)return;Ft=2}let zt=X.drawRange,wt=X.attributes.position,ne=zt.start*Ft,de=(zt.start+zt.count)*Ft;ot!==null&&(ne=Math.max(ne,ot.start*Ft),de=Math.min(de,(ot.start+ot.count)*Ft)),St!==null?(ne=Math.max(ne,0),de=Math.min(de,St.count)):wt!=null&&(ne=Math.max(ne,0),de=Math.min(de,wt.count));let me=de-ne;if(me<0||me===1/0)return;fe.setup(H,q,bt,X,St);let Ke,se=ht;if(St!==null&&(Ke=D.get(St),se=Nt,se.setIndex(Ke)),H.isMesh)q.wireframe===!0?(Ct.setLineWidth(q.wireframeLinewidth*ye()),se.setMode(k.LINES)):se.setMode(k.TRIANGLES);else if(H.isLine){let At=q.linewidth;At===void 0&&(At=1),Ct.setLineWidth(At*ye()),H.isLineSegments?se.setMode(k.LINES):H.isLineLoop?se.setMode(k.LINE_LOOP):se.setMode(k.LINE_STRIP)}else H.isPoints?se.setMode(k.POINTS):H.isSprite&&se.setMode(k.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)se.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(qt.get("WEBGL_multi_draw"))se.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let At=H._multiDrawStarts,ti=H._multiDrawCounts,re=H._multiDrawCount,Dn=St?D.get(St).bytesPerElement:1,xs=O.get(q).currentProgram.getUniforms();for(let ln=0;ln<re;ln++)xs.setValue(k,"_gl_DrawID",ln),se.render(At[ln]/Dn,ti[ln])}else if(H.isInstancedMesh)se.renderInstances(ne,me,H.count);else if(X.isInstancedBufferGeometry){let At=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ti=Math.min(X.instanceCount,At);se.renderInstances(ne,me,ti)}else se.render(ne,me)};function oe(E,z,X){E.transparent===!0&&E.side===Mn&&E.forceSinglePass===!1?(E.side=rn,E.needsUpdate=!0,ra(E,z,X),E.side=Ui,E.needsUpdate=!0,ra(E,z,X),E.side=Mn):ra(E,z,X)}this.compile=function(E,z,X=null){X===null&&(X=E),p=kt.get(X),p.init(z),S.push(p),X.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),E!==X&&E.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let q=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ot=H.material;if(ot)if(Array.isArray(ot))for(let gt=0;gt<ot.length;gt++){let bt=ot[gt];oe(bt,X,H),q.add(bt)}else oe(ot,X,H),q.add(ot)}),S.pop(),p=null,q},this.compileAsync=function(E,z,X=null){let q=this.compile(E,z,X);return new Promise(H=>{function ot(){if(q.forEach(function(gt){O.get(gt).currentProgram.isReady()&&q.delete(gt)}),q.size===0){H(E);return}setTimeout(ot,10)}qt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Ln=null;function Qn(E){Ln&&Ln(E)}function Vh(){Vi.stop()}function Gh(){Vi.start()}let Vi=new Ff;Vi.setAnimationLoop(Qn),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(E){Ln=E,J.setAnimationLoop(E),E===null?Vi.stop():Vi.start()},J.addEventListener("sessionstart",Vh),J.addEventListener("sessionend",Gh),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(z),z=J.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,z,I),p=kt.get(E,S.length),p.init(z),S.push(p),Rt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),K.setFromProjectionMatrix(Rt),ut=this.localClippingEnabled,W=nt.init(this.clippingPlanes,ut),m=rt.get(E,b.length),m.init(),b.push(m),J.enabled===!0&&J.isPresenting===!0){let ot=M.xr.getDepthSensingMesh();ot!==null&&Wo(ot,z,-1/0,M.sortObjects)}Wo(E,z,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(at,ct),Zt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Zt&&It.addToRenderList(m,E),this.info.render.frame++,W===!0&&nt.beginShadows();let X=p.state.shadowsArray;pt.render(X,E,z),W===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,H=m.transmissive;if(p.setupLights(),z.isArrayCamera){let ot=z.cameras;if(H.length>0)for(let gt=0,bt=ot.length;gt<bt;gt++){let St=ot[gt];Xh(q,H,E,St)}Zt&&It.render(E);for(let gt=0,bt=ot.length;gt<bt;gt++){let St=ot[gt];Wh(m,E,St,St.viewport)}}else H.length>0&&Xh(q,H,E,z),Zt&&It.render(E),Wh(m,E,z);I!==null&&(y.updateMultisampleRenderTarget(I),y.updateRenderTargetMipmap(I)),E.isScene===!0&&E.onAfterRender(M,E,z),fe.resetDefaultState(),w=-1,v=null,S.pop(),S.length>0?(p=S[S.length-1],W===!0&&nt.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Wo(E,z,X,q){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||K.intersectsSprite(E)){q&&Wt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Rt);let gt=N.update(E),bt=E.material;bt.visible&&m.push(E,gt,bt,X,Wt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||K.intersectsObject(E))){let gt=N.update(E),bt=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Wt.copy(E.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Wt.copy(gt.boundingSphere.center)),Wt.applyMatrix4(E.matrixWorld).applyMatrix4(Rt)),Array.isArray(bt)){let St=gt.groups;for(let Ft=0,zt=St.length;Ft<zt;Ft++){let wt=St[Ft],ne=bt[wt.materialIndex];ne&&ne.visible&&m.push(E,gt,ne,X,Wt.z,wt)}}else bt.visible&&m.push(E,gt,bt,X,Wt.z,null)}}let ot=E.children;for(let gt=0,bt=ot.length;gt<bt;gt++)Wo(ot[gt],z,X,q)}function Wh(E,z,X,q){let H=E.opaque,ot=E.transmissive,gt=E.transparent;p.setupLightsView(X),W===!0&&nt.setGlobalState(M.clippingPlanes,X),q&&Ct.viewport(L.copy(q)),H.length>0&&sa(H,z,X),ot.length>0&&sa(ot,z,X),gt.length>0&&sa(gt,z,X),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Xh(E,z,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new fi(1,1,{generateMipmaps:!0,type:qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float")?Gr:ui,minFilter:is,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let ot=p.state.transmissionRenderTarget[q.id],gt=q.viewport||L;ot.setSize(gt.z,gt.w);let bt=M.getRenderTarget();M.setRenderTarget(ot),M.getClearColor($),j=M.getClearAlpha(),j<1&&M.setClearColor(16777215,.5),M.clear(),Zt&&It.render(X);let St=M.toneMapping;M.toneMapping=Di;let Ft=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),W===!0&&nt.setGlobalState(M.clippingPlanes,q),sa(E,X,q),y.updateMultisampleRenderTarget(ot),y.updateRenderTargetMipmap(ot),qt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let wt=0,ne=z.length;wt<ne;wt++){let de=z[wt],me=de.object,Ke=de.geometry,se=de.material,At=de.group;if(se.side===Mn&&me.layers.test(q.layers)){let ti=se.side;se.side=rn,se.needsUpdate=!0,qh(me,X,q,Ke,se,At),se.side=ti,se.needsUpdate=!0,zt=!0}}zt===!0&&(y.updateMultisampleRenderTarget(ot),y.updateRenderTargetMipmap(ot))}M.setRenderTarget(bt),M.setClearColor($,j),Ft!==void 0&&(q.viewport=Ft),M.toneMapping=St}function sa(E,z,X){let q=z.isScene===!0?z.overrideMaterial:null;for(let H=0,ot=E.length;H<ot;H++){let gt=E[H],bt=gt.object,St=gt.geometry,Ft=q===null?gt.material:q,zt=gt.group;bt.layers.test(X.layers)&&qh(bt,z,X,St,Ft,zt)}}function qh(E,z,X,q,H,ot){E.onBeforeRender(M,z,X,q,H,ot),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(M,z,X,q,E,ot),H.transparent===!0&&H.side===Mn&&H.forceSinglePass===!1?(H.side=rn,H.needsUpdate=!0,M.renderBufferDirect(X,z,q,H,E,ot),H.side=Ui,H.needsUpdate=!0,M.renderBufferDirect(X,z,q,H,E,ot),H.side=Mn):M.renderBufferDirect(X,z,q,H,E,ot),E.onAfterRender(M,z,X,q,H,ot)}function ra(E,z,X){z.isScene!==!0&&(z=le);let q=O.get(E),H=p.state.lights,ot=p.state.shadowsArray,gt=H.state.version,bt=it.getParameters(E,H.state,ot,z,X),St=it.getProgramCacheKey(bt),Ft=q.programs;q.environment=E.isMeshStandardMaterial?z.environment:null,q.fog=z.fog,q.envMap=(E.isMeshStandardMaterial?T:x).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Ft===void 0&&(E.addEventListener("dispose",Ot),Ft=new Map,q.programs=Ft);let zt=Ft.get(St);if(zt!==void 0){if(q.currentProgram===zt&&q.lightsStateVersion===gt)return $h(E,bt),zt}else bt.uniforms=it.getUniforms(E),E.onBeforeCompile(bt,M),zt=it.acquireProgram(bt,St),Ft.set(St,zt),q.uniforms=bt.uniforms;let wt=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(wt.clippingPlanes=nt.uniform),$h(E,bt),q.needsLights=Dd(E),q.lightsStateVersion=gt,q.needsLights&&(wt.ambientLightColor.value=H.state.ambient,wt.lightProbe.value=H.state.probe,wt.directionalLights.value=H.state.directional,wt.directionalLightShadows.value=H.state.directionalShadow,wt.spotLights.value=H.state.spot,wt.spotLightShadows.value=H.state.spotShadow,wt.rectAreaLights.value=H.state.rectArea,wt.ltc_1.value=H.state.rectAreaLTC1,wt.ltc_2.value=H.state.rectAreaLTC2,wt.pointLights.value=H.state.point,wt.pointLightShadows.value=H.state.pointShadow,wt.hemisphereLights.value=H.state.hemi,wt.directionalShadowMap.value=H.state.directionalShadowMap,wt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,wt.spotShadowMap.value=H.state.spotShadowMap,wt.spotLightMatrix.value=H.state.spotLightMatrix,wt.spotLightMap.value=H.state.spotLightMap,wt.pointShadowMap.value=H.state.pointShadowMap,wt.pointShadowMatrix.value=H.state.pointShadowMatrix),q.currentProgram=zt,q.uniformsList=null,zt}function Yh(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=Ws.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function $h(E,z){let X=O.get(E);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function Pd(E,z,X,q,H){z.isScene!==!0&&(z=le),y.resetTextureUnits();let ot=z.fog,gt=q.isMeshStandardMaterial?z.environment:null,bt=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:tr,St=(q.isMeshStandardMaterial?T:x).get(q.envMap||gt),Ft=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,zt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),wt=!!X.morphAttributes.position,ne=!!X.morphAttributes.normal,de=!!X.morphAttributes.color,me=Di;q.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(me=M.toneMapping);let Ke=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,se=Ke!==void 0?Ke.length:0,At=O.get(q),ti=p.state.lights;if(W===!0&&(ut===!0||E!==v)){let _n=E===v&&q.id===w;nt.setState(q,E,_n)}let re=!1;q.version===At.__version?(At.needsLights&&At.lightsStateVersion!==ti.state.version||At.outputColorSpace!==bt||H.isBatchedMesh&&At.batching===!1||!H.isBatchedMesh&&At.batching===!0||H.isBatchedMesh&&At.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&At.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&At.instancing===!1||!H.isInstancedMesh&&At.instancing===!0||H.isSkinnedMesh&&At.skinning===!1||!H.isSkinnedMesh&&At.skinning===!0||H.isInstancedMesh&&At.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&At.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&At.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&At.instancingMorph===!1&&H.morphTexture!==null||At.envMap!==St||q.fog===!0&&At.fog!==ot||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==nt.numPlanes||At.numIntersection!==nt.numIntersection)||At.vertexAlphas!==Ft||At.vertexTangents!==zt||At.morphTargets!==wt||At.morphNormals!==ne||At.morphColors!==de||At.toneMapping!==me||At.morphTargetsCount!==se)&&(re=!0):(re=!0,At.__version=q.version);let Dn=At.currentProgram;re===!0&&(Dn=ra(q,z,H));let xs=!1,ln=!1,dr=!1,ge=Dn.getUniforms(),Gn=At.uniforms;if(Ct.useProgram(Dn.program)&&(xs=!0,ln=!0,dr=!0),q.id!==w&&(w=q.id,ln=!0),xs||v!==E){Ct.buffers.depth.getReversed()?(lt.copy(E.projectionMatrix),Ep(lt),Tp(lt),ge.setValue(k,"projectionMatrix",lt)):ge.setValue(k,"projectionMatrix",E.projectionMatrix),ge.setValue(k,"viewMatrix",E.matrixWorldInverse);let vi=ge.map.cameraPosition;vi!==void 0&&vi.setValue(k,Ut.setFromMatrixPosition(E.matrixWorld)),Jt.logarithmicDepthBuffer&&ge.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ge.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,ln=!0,dr=!0)}if(H.isSkinnedMesh){ge.setOptional(k,H,"bindMatrix"),ge.setOptional(k,H,"bindMatrixInverse");let _n=H.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),ge.setValue(k,"boneTexture",_n.boneTexture,y))}H.isBatchedMesh&&(ge.setOptional(k,H,"batchingTexture"),ge.setValue(k,"batchingTexture",H._matricesTexture,y),ge.setOptional(k,H,"batchingIdTexture"),ge.setValue(k,"batchingIdTexture",H._indirectTexture,y),ge.setOptional(k,H,"batchingColorTexture"),H._colorsTexture!==null&&ge.setValue(k,"batchingColorTexture",H._colorsTexture,y));let pr=X.morphAttributes;if((pr.position!==void 0||pr.normal!==void 0||pr.color!==void 0)&&_t.update(H,X,Dn),(ln||At.receiveShadow!==H.receiveShadow)&&(At.receiveShadow=H.receiveShadow,ge.setValue(k,"receiveShadow",H.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Gn.envMap.value=St,Gn.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&z.environment!==null&&(Gn.envMapIntensity.value=z.environmentIntensity),ln&&(ge.setValue(k,"toneMappingExposure",M.toneMappingExposure),At.needsLights&&Ld(Gn,dr),ot&&q.fog===!0&&Q.refreshFogUniforms(Gn,ot),Q.refreshMaterialUniforms(Gn,q,Y,et,p.state.transmissionRenderTarget[E.id]),Ws.upload(k,Yh(At),Gn,y)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ws.upload(k,Yh(At),Gn,y),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ge.setValue(k,"center",H.center),ge.setValue(k,"modelViewMatrix",H.modelViewMatrix),ge.setValue(k,"normalMatrix",H.normalMatrix),ge.setValue(k,"modelMatrix",H.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let _n=q.uniformsGroups;for(let vi=0,Mi=_n.length;vi<Mi;vi++){let Zh=_n[vi];F.update(Zh,Dn),F.bind(Zh,Dn)}}return Dn}function Ld(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function Dd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,z,X){O.get(E.texture).__webglTexture=z,O.get(E.depthTexture).__webglTexture=X;let q=O.get(E);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,z){let X=O.get(E);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,X=0){I=E,R=z,C=X;let q=!0,H=null,ot=!1,gt=!1;if(E){let St=O.get(E);if(St.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(k.FRAMEBUFFER,null),q=!1;else if(St.__webglFramebuffer===void 0)y.setupRenderTarget(E);else if(St.__hasExternalTextures)y.rebindTextures(E,O.get(E.texture).__webglTexture,O.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let wt=E.depthTexture;if(St.__boundDepthTexture!==wt){if(wt!==null&&O.has(wt)&&(E.width!==wt.image.width||E.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");y.setupDepthRenderbuffer(E)}}let Ft=E.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(gt=!0);let zt=O.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(zt[z])?H=zt[z][X]:H=zt[z],ot=!0):E.samples>0&&y.useMultisampledRTT(E)===!1?H=O.get(E).__webglMultisampledFramebuffer:Array.isArray(zt)?H=zt[X]:H=zt,L.copy(E.viewport),V.copy(E.scissor),G=E.scissorTest}else L.copy(yt).multiplyScalar(Y).floor(),V.copy(Lt).multiplyScalar(Y).floor(),G=$t;if(Ct.bindFramebuffer(k.FRAMEBUFFER,H)&&q&&Ct.drawBuffers(E,H),Ct.viewport(L),Ct.scissor(V),Ct.setScissorTest(G),ot){let St=O.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,St.__webglTexture,X)}else if(gt){let St=O.get(E.texture),Ft=z||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,St.__webglTexture,X||0,Ft)}w=-1},this.readRenderTargetPixels=function(E,z,X,q,H,ot,gt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=O.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&gt!==void 0&&(bt=bt[gt]),bt){Ct.bindFramebuffer(k.FRAMEBUFFER,bt);try{let St=E.texture,Ft=St.format,zt=St.type;if(!Jt.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-q&&X>=0&&X<=E.height-H&&k.readPixels(z,X,q,H,Ht.convert(Ft),Ht.convert(zt),ot)}finally{let St=I!==null?O.get(I).__webglFramebuffer:null;Ct.bindFramebuffer(k.FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(E,z,X,q,H,ot,gt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=O.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&gt!==void 0&&(bt=bt[gt]),bt){let St=E.texture,Ft=St.format,zt=St.type;if(!Jt.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=E.width-q&&X>=0&&X<=E.height-H){Ct.bindFramebuffer(k.FRAMEBUFFER,bt);let wt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,wt),k.bufferData(k.PIXEL_PACK_BUFFER,ot.byteLength,k.STREAM_READ),k.readPixels(z,X,q,H,Ht.convert(Ft),Ht.convert(zt),0);let ne=I!==null?O.get(I).__webglFramebuffer:null;Ct.bindFramebuffer(k.FRAMEBUFFER,ne);let de=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await wp(k,de,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,wt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ot),k.deleteBuffer(wt),k.deleteSync(de),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,z=null,X=0){E.isTexture!==!0&&(Ir("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,E=arguments[1]);let q=Math.pow(2,-X),H=Math.floor(E.image.width*q),ot=Math.floor(E.image.height*q),gt=z!==null?z.x:0,bt=z!==null?z.y:0;y.setTexture2D(E,0),k.copyTexSubImage2D(k.TEXTURE_2D,X,0,0,gt,bt,H,ot),Ct.unbindTexture()},this.copyTextureToTexture=function(E,z,X=null,q=null,H=0){E.isTexture!==!0&&(Ir("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,E=arguments[1],z=arguments[2],H=arguments[3]||0,X=null);let ot,gt,bt,St,Ft,zt,wt,ne,de,me=E.isCompressedTexture?E.mipmaps[H]:E.image;X!==null?(ot=X.max.x-X.min.x,gt=X.max.y-X.min.y,bt=X.isBox3?X.max.z-X.min.z:1,St=X.min.x,Ft=X.min.y,zt=X.isBox3?X.min.z:0):(ot=me.width,gt=me.height,bt=me.depth||1,St=0,Ft=0,zt=0),q!==null?(wt=q.x,ne=q.y,de=q.z):(wt=0,ne=0,de=0);let Ke=Ht.convert(z.format),se=Ht.convert(z.type),At;z.isData3DTexture?(y.setTexture3D(z,0),At=k.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(y.setTexture2DArray(z,0),At=k.TEXTURE_2D_ARRAY):(y.setTexture2D(z,0),At=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);let ti=k.getParameter(k.UNPACK_ROW_LENGTH),re=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Dn=k.getParameter(k.UNPACK_SKIP_PIXELS),xs=k.getParameter(k.UNPACK_SKIP_ROWS),ln=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,me.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,me.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,St),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ft),k.pixelStorei(k.UNPACK_SKIP_IMAGES,zt);let dr=E.isDataArrayTexture||E.isData3DTexture,ge=z.isDataArrayTexture||z.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Gn=O.get(E),pr=O.get(z),_n=O.get(Gn.__renderTarget),vi=O.get(pr.__renderTarget);Ct.bindFramebuffer(k.READ_FRAMEBUFFER,_n.__webglFramebuffer),Ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,vi.__webglFramebuffer);for(let Mi=0;Mi<bt;Mi++)dr&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,O.get(E).__webglTexture,H,zt+Mi),E.isDepthTexture?(ge&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,O.get(z).__webglTexture,H,de+Mi),k.blitFramebuffer(St,Ft,ot,gt,wt,ne,ot,gt,k.DEPTH_BUFFER_BIT,k.NEAREST)):ge?k.copyTexSubImage3D(At,H,wt,ne,de+Mi,St,Ft,ot,gt):k.copyTexSubImage2D(At,H,wt,ne,de+Mi,St,Ft,ot,gt);Ct.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ge?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(At,H,wt,ne,de,ot,gt,bt,Ke,se,me.data):z.isCompressedArrayTexture?k.compressedTexSubImage3D(At,H,wt,ne,de,ot,gt,bt,Ke,me.data):k.texSubImage3D(At,H,wt,ne,de,ot,gt,bt,Ke,se,me):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,H,wt,ne,ot,gt,Ke,se,me.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,H,wt,ne,me.width,me.height,Ke,me.data):k.texSubImage2D(k.TEXTURE_2D,H,wt,ne,ot,gt,Ke,se,me);k.pixelStorei(k.UNPACK_ROW_LENGTH,ti),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,re),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Dn),k.pixelStorei(k.UNPACK_SKIP_ROWS,xs),k.pixelStorei(k.UNPACK_SKIP_IMAGES,ln),H===0&&z.generateMipmaps&&k.generateMipmap(At),Ct.unbindTexture()},this.copyTextureToTexture3D=function(E,z,X=null,q=null,H=0){return E.isTexture!==!0&&(Ir("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,E=arguments[2],z=arguments[3],H=arguments[4]||0),Ir('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,z,X,q,H)},this.initRenderTarget=function(E){O.get(E).__webglFramebuffer===void 0&&y.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?y.setTextureCube(E,0):E.isData3DTexture?y.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?y.setTexture2DArray(E,0):y.setTexture2D(E,0),Ct.unbindTexture()},this.resetState=function(){R=0,C=0,I=null,Ct.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var kr=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ul=class extends an{constructor(t=null,e=1,n=1,s,r,o,a,c,l=pn,h=pn,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Or=class extends ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zs=new ie,df=new ie,Ba=[],pf=new di,v_=new ie,Rr=new ae,Cr=new as,Ks=class extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Or(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,v_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zs),pf.copy(t.boundingBox).applyMatrix4(zs),this.boundingBox.union(pf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new as),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zs),Cr.copy(t.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(Cr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Rr.geometry=this.geometry,Rr.material=this.material,Rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cr.copy(this.boundingSphere),Cr.applyMatrix4(n),t.ray.intersectsSphere(Cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zs),df.multiplyMatrices(n,zs),Rr.matrixWorld=df,Rr.raycast(t,Ba);for(let o=0,a=Ba.length;o<a;o++){let c=Ba[o];c.instanceId=r,c.object=this,e.push(c)}Ba.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Or(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ul(new Float32Array(s*this.count),s,this.count,oh,Jn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var lo=class extends an{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new vt:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new U,s=[],r=[],o=[],a=new U,c=new ie;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ke(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ke(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},zr=class extends Sn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Nl=class extends zr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function fh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ha=new U,Rc=new fh,Cc=new fh,Ic=new fh,Fl=class extends Sn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Ha.subVectors(s[0],s[1]).add(s[0]),l=Ha);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ha.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ha),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Rc.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,g,_,m),Cc.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,g,_,m),Ic.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Rc.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),Cc.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),Ic.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(Rc.calc(c),Cc.calc(c),Ic.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function mf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function M_(i,t){let e=1-i;return e*e*t}function b_(i,t){return 2*(1-i)*i*t}function S_(i,t){return i*i*t}function Dr(i,t,e,n){return M_(i,t)+b_(i,e)+S_(i,n)}function w_(i,t){let e=1-i;return e*e*e*t}function E_(i,t){let e=1-i;return 3*e*e*i*t}function T_(i,t){return 3*(1-i)*i*i*t}function A_(i,t){return i*i*i*t}function Ur(i,t,e,n,s){return w_(i,t)+E_(i,e)+T_(i,n)+A_(i,s)}var ho=class extends Sn{constructor(t=new vt,e=new vt,n=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ur(t,s.x,r.x,o.x,a.x),Ur(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},kl=class extends Sn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ur(t,s.x,r.x,o.x,a.x),Ur(t,s.y,r.y,o.y,a.y),Ur(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uo=class extends Sn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ol=class extends Sn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends Sn{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Dr(t,s.x,r.x,o.x),Dr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zl=class extends Sn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Dr(t,s.x,r.x,o.x),Dr(t,s.y,r.y,o.y),Dr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},po=class extends Sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(mf(a,c.x,l.x,h.x,f.x),mf(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},gf=Object.freeze({__proto__:null,ArcCurve:Nl,CatmullRomCurve3:Fl,CubicBezierCurve:ho,CubicBezierCurve3:kl,EllipseCurve:zr,LineCurve:uo,LineCurve3:Ol,QuadraticBezierCurve:fo,QuadraticBezierCurve3:zl,SplineCurve:po}),Bl=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new gf[s.type]().fromJSON(s))}return this}},Hl=class extends Bl{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new uo(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new fo(this.currentPoint.clone(),new vt(t,e),new vt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ho(this.currentPoint.clone(),new vt(t,e),new vt(n,s),new vt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new po(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new zr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Vl=class i extends Ue{constructor(t=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ke(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,f=new U,u=new vt,d=new U,g=new U,_=new U,m=0,p=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(g)}for(let b=0;b<=e;b++){let S=n+b*h*s,M=Math.sin(S),P=Math.cos(S);for(let R=0;R<=t.length-1;R++){f.x=t[R].x*M,f.y=t[R].y,f.z=t[R].x*P,o.push(f.x,f.y,f.z),u.x=b/e,u.y=R/(t.length-1),a.push(u.x,u.y);let C=c[3*R+0]*M,I=c[3*R+1],w=c[3*R+0]*P;l.push(C,I,w)}}for(let b=0;b<e;b++)for(let S=0;S<t.length-1;S++){let M=S+b*t.length,P=M,R=M+t.length,C=M+t.length+1,I=M+1;r.push(P,R,I),r.push(C,I,R)}this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("uv",new jt(a,2)),this.setAttribute("normal",new jt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Fi=class i extends Vl{constructor(t=1,e=1,n=4,s=8){let r=new Hl;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},Br=class i extends Ue{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new U,h=new vt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(a,3)),this.setAttribute("uv",new jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},pi=class i extends Ue{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,_=[],m=n/2,p=0;b(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new jt(f,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(d,2));function b(){let M=new U,P=new U,R=0,C=(e-t)/n;for(let I=0;I<=r;I++){let w=[],v=I/r,L=v*(e-t)+t;for(let V=0;V<=s;V++){let G=V/s,$=G*c+a,j=Math.sin($),Z=Math.cos($);P.x=L*j,P.y=-v*n+m,P.z=L*Z,f.push(P.x,P.y,P.z),M.set(j,C,Z).normalize(),u.push(M.x,M.y,M.z),d.push(G,1-v),w.push(g++)}_.push(w)}for(let I=0;I<s;I++)for(let w=0;w<r;w++){let v=_[w][I],L=_[w+1][I],V=_[w+1][I+1],G=_[w][I+1];(t>0||w!==0)&&(h.push(v,L,G),R+=3),(e>0||w!==r-1)&&(h.push(L,V,G),R+=3)}l.addGroup(p,R,0),p+=R}function S(M){let P=g,R=new vt,C=new U,I=0,w=M===!0?t:e,v=M===!0?1:-1;for(let V=1;V<=s;V++)f.push(0,m*v,0),u.push(0,v,0),d.push(.5,.5),g++;let L=g;for(let V=0;V<=s;V++){let $=V/s*c+a,j=Math.cos($),Z=Math.sin($);C.x=w*Z,C.y=m*v,C.z=w*j,f.push(C.x,C.y,C.z),u.push(0,v,0),R.x=j*.5+.5,R.y=Z*.5*v+.5,d.push(R.x,R.y),g++}for(let V=0;V<s;V++){let G=P+V,$=L+V;M===!0?h.push($,$+1,G):h.push($+1,$,G),I+=3}l.addGroup(p,I,M===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mi=class i extends pi{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Gl=class i extends Ue{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let S=new U,M=new U,P=new U;for(let R=0;R<e.length;R+=3)d(e[R+0],S),d(e[R+1],M),d(e[R+2],P),c(S,M,P,b)}function c(b,S,M,P){let R=P+1,C=[];for(let I=0;I<=R;I++){C[I]=[];let w=b.clone().lerp(M,I/R),v=S.clone().lerp(M,I/R),L=R-I;for(let V=0;V<=L;V++)V===0&&I===R?C[I][V]=w:C[I][V]=w.clone().lerp(v,V/L)}for(let I=0;I<R;I++)for(let w=0;w<2*(R-I)-1;w++){let v=Math.floor(w/2);w%2===0?(u(C[I][v+1]),u(C[I+1][v]),u(C[I][v])):(u(C[I][v+1]),u(C[I+1][v+1]),u(C[I+1][v]))}}function l(b){let S=new U;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(b),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let b=new U;for(let S=0;S<r.length;S+=3){b.x=r[S+0],b.y=r[S+1],b.z=r[S+2];let M=m(b)/2/Math.PI+.5,P=p(b)/Math.PI+.5;o.push(M,1-P)}g(),f()}function f(){for(let b=0;b<o.length;b+=6){let S=o[b+0],M=o[b+2],P=o[b+4],R=Math.max(S,M,P),C=Math.min(S,M,P);R>.9&&C<.1&&(S<.2&&(o[b+0]+=1),M<.2&&(o[b+2]+=1),P<.2&&(o[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function d(b,S){let M=b*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function g(){let b=new U,S=new U,M=new U,P=new U,R=new vt,C=new vt,I=new vt;for(let w=0,v=0;w<r.length;w+=9,v+=6){b.set(r[w+0],r[w+1],r[w+2]),S.set(r[w+3],r[w+4],r[w+5]),M.set(r[w+6],r[w+7],r[w+8]),R.set(o[v+0],o[v+1]),C.set(o[v+2],o[v+3]),I.set(o[v+4],o[v+5]),P.copy(b).add(S).add(M).divideScalar(3);let L=m(P);_(R,v+0,b,L),_(C,v+2,S,L),_(I,v+4,M,L)}}function _(b,S,M,P){P<0&&b.x===1&&(o[S]=b.x-1),M.x===0&&M.z===0&&(o[S]=P/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var mo=class i extends Gl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var go=class i extends Ue{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],f=t,u=(e-t)/s,d=new U,g=new vt;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}f+=u}for(let _=0;_<s;_++){let m=_*(n+1);for(let p=0;p<n;p++){let b=p+m,S=b,M=b+n+1,P=b+n+2,R=b+1;a.push(S,M,R),a.push(M,P,R)}}this.setIndex(a),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var wn=class i extends Ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new U,u=new U,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let b=[],S=p/n,M=0;p===0&&o===0?M=.5/e:p===n&&c===Math.PI&&(M=-.5/e);for(let P=0;P<=e;P++){let R=P/e;f.x=-t*Math.cos(s+R*r)*Math.sin(o+S*a),f.y=t*Math.cos(o+S*a),f.z=t*Math.sin(s+R*r)*Math.sin(o+S*a),g.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),m.push(R+M,1-S),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){let S=h[p][b+1],M=h[p][b],P=h[p+1][b],R=h[p+1][b+1];(p!==0||o>0)&&d.push(S,M,R),(p!==n-1||c<Math.PI)&&d.push(M,P,R)}this.setIndex(d),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(_,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ki=class i extends Ue{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new U,f=new U,u=new U;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let _=g/s*r,m=d/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let _=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,b=(s+1)*d+g;o.push(_,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var gn=class extends os{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pf,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Va(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function R_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var js=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wl=class extends js{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gu,endingEnd:gu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case xu:r=t,a=2*e-n;break;case _u:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case xu:o=t,c=2*n-e;break;case _u:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,p=-u*m+2*u*_-u*g,b=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,S=(-1-d)*m+(1.5+d)*_+.5*g,M=d*m-d*_;for(let P=0;P!==a;++P)r[P]=p*o[h+P]+b*o[l+P]+S*o[c+P]+M*o[f+P];return r}},Xl=class extends js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},ql=class extends js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Va(e,this.TimeBufferType),this.values=Va(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Va(t.times,Array),values:Va(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case $a:e=this.InterpolantFactoryMethodDiscrete;break;case gl:e=this.InterpolantFactoryMethodLinear;break;case Qo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $a;case this.InterpolantFactoryMethodLinear:return gl;case this.InterpolantFactoryMethodSmooth:return Qo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&R_(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let _=e[f+g];if(_!==e[u+g]||_!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=gl;var cs=class extends Hn{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=$a;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends Hn{};Yl.prototype.ValueTypeName="color";var $l=class extends Hn{};$l.prototype.ValueTypeName="number";var Zl=class extends js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Kn.slerpFlat(r,0,o,l-a,o,l,c);return r}},xo=class extends Hn{InterpolantFactoryMethodLinear(t){return new Zl(this.times,this.values,this.getValueSize(),t)}};xo.prototype.ValueTypeName="quaternion";xo.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Hn{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=$a;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends Hn{};Jl.prototype.ValueTypeName="vector";var Kl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],g=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},C_=new Kl,jl=class{constructor(t){this.manager=t!==void 0?t:C_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};jl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hr=class extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Vr=class extends Hr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Pc=new ie,xf=new U,_f=new U,_o=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fr,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;xf.setFromMatrixPosition(t.matrixWorld),e.position.copy(xf),_f.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_f),e.updateMatrixWorld(),Pc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Pc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ql=class extends _o{constructor(){super(new Oe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Ja*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},yo=class extends Hr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ql}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var th=class extends _o{constructor(){super(new ro(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qs=class extends Hr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new th}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var dh="\\[\\]\\.:\\/",I_=new RegExp("["+dh+"]","g"),ph="[^"+dh+"]",P_="[^"+dh.replace("\\.","")+"]",L_=/((?:WC+[\/:])*)/.source.replace("WC",ph),D_=/(WCOD+)?/.source.replace("WCOD",P_),U_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),N_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),F_=new RegExp("^"+L_+D_+U_+N_+"$"),k_=["material","materials","bones","map"],eh=class{constructor(t,e,n){let s=n||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(I_,"")}static parseTrackName(t){let e=F_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);k_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=eh;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var N1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Vf(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ue,l=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(let h in r){let f=Hf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][u]);let g=Hf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Hf(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ze(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let u=0,d=h.count;u<d;u++)for(let g=0;g<e;g++){let _=h.getComponent(u,g);a.setComponent(u+f,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Xr=new U;function En(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Xr.copy(t),Xr[n]=0,Xr.normalize();let l=.5*o/(o+a),h=1-Xr.angleTo(i)/c;return Math.sign(Xr[e])===1?h*l:a/(o+a)+l+l*(1-h)}var wo=class extends Bn{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new U,c=new U,l=new U(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,d=h.length/6,g=new U,_=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*r,h[m+1]=l.y*Math.sign(a.y)+c.y*r,h[m+2]=l.z*Math.sign(a.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/d)){case 0:g.set(1,0,0),u[p+0]=En(g,c,"z","y",r,n),u[p+1]=1-En(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),u[p+0]=1-En(g,c,"z","y",r,n),u[p+1]=1-En(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),u[p+0]=1-En(g,c,"x","z",r,t),u[p+1]=En(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),u[p+0]=1-En(g,c,"x","z",r,t),u[p+1]=1-En(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),u[p+0]=1-En(g,c,"x","y",r,t),u[p+1]=1-En(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),u[p+0]=En(g,c,"x","y",r,t),u[p+1]=1-En(g,c,"y","x",r,e);break}}};var Eo=new Dt,Gf=new ie,O_=new Kn,z_=new bn,B_=new U,mh=new U,Be=class{constructor(){this.list=[],this.stack=[new ie]}at(t,e,n,s,r){let o=new ie().makeRotationY(s||0).setPosition(t,e,n);return this.stack.push(this.stack[this.stack.length-1].clone().multiply(o)),r(this),this.stack.pop(),this}add(t,e,n=0,s=0,r=0,o=0,a=0,c=0,l=1){let h=t.index?t.toNonIndexed():t.clone();for(let d of Object.keys(h.attributes))d!=="position"&&d!=="normal"&&h.deleteAttribute(d);Array.isArray(l)?mh.set(...l):mh.setScalar(l),Gf.compose(B_.set(n,s,r),O_.setFromEuler(z_.set(o,a,c)),mh).premultiply(this.stack[this.stack.length-1]),h.applyMatrix4(Gf),Eo.set(e);let f=h.attributes.position.count,u=new Float32Array(f*3);for(let d=0;d<f;d++)u[d*3]=Eo.r,u[d*3+1]=Eo.g,u[d*3+2]=Eo.b;return h.setAttribute("color",new ze(u,3)),this.list.push(h),this}box(t,e,n,s,r,o,a,c=0,l=0,h=0){return this.add(new Bn(t,e,n),s,r,o,a,l,c,h)}rbox(t,e,n,s,r,o,a,c,l=0,h=0,f=0){return this.add(new wo(t,e,n,2,Math.min(s,t/2.01,e/2.01,n/2.01)),r,o,a,c,h,l,f)}cyl(t,e,n,s,r,o,a,c=14,l=0,h=0,f=0){return this.add(new pi(t,e,n,c),s,r,o,a,l,h,f)}ball(t,e,n,s,r,o=1,a=1){return this.add(new mo(t,a),e,n,s,r,0,0,0,o)}sph(t,e,n,s,r,o=1,a=18,c=12){return this.add(new wn(t,a,c),e,n,s,r,0,0,0,o)}geo(){let t=Vf(this.list);return this.list.forEach(e=>e.dispose()),this.list=[],t}mesh(t,e=!0,n=!0){let s=new ae(this.geo(),t);return s.castShadow=e,s.receiveShadow=n,s}},Tn=new gn({vertexColors:!0,roughness:.88}),Wf=new gn({vertexColors:!0,roughness:.5});function gi(i,t,e,n){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new lo(s);return r.colorSpace=nn,r.anisotropy=4,n&&(r.wrapS=r.wrapT=ss,r.repeat.set(...n)),r}var To=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};var Qt={oak:"#dcc6a2",oakD:"#c4a87e",cream:"#f1e9da",white:"#faf7f0",wall:"#f3ecdf",black:"#2b2927",steel:"#b9b3a7",ink:"#4b423b",green:"#7f9a72",greenD:"#5f7f5c",pink:"#e79aae",gold:"#c9a24e"},He=(i,t)=>t[i()*t.length|0],qr=(i,t)=>new Ze({map:gi(160,96,(e,n,s)=>{e.fillStyle=i,e.fillRect(0,0,n,s),t(e,n,s)}),toneMapped:!1}),Ao=(i,t)=>{i.fillStyle=t,i.fillRect(0,0,160,11)},$r={sheet:qr("#fbfbf7",i=>{Ao(i,"#6f9a7c"),i.strokeStyle="#cdd6cc";for(let t=22;t<96;t+=9)i.beginPath(),i.moveTo(0,t),i.lineTo(160,t),i.stroke();for(let t=24;t<160;t+=27)i.beginPath(),i.moveTo(t,13),i.lineTo(t,96),i.stroke();i.fillStyle="#7d8780";for(let t=0;t<34;t++)i.fillRect(28+t%5*27,25+(t/5|0)*9,8+t*7%13,3);i.fillStyle="#e9d9a8",i.fillRect(105,40,26,9)}),doc:qr("#d9d6cd",i=>{Ao(i,"#6d86a8"),i.fillStyle="#fff",i.fillRect(36,16,88,80),i.fillStyle="#8b8b88";for(let t=0;t<9;t++)i.fillRect(46,26+t*8,t%4===3?36:68,3)}),erp:qr("#eef0ef",i=>{Ao(i,"#8a7f74"),i.fillStyle="#d5dcd8",i.fillRect(0,11,34,85);for(let t=0;t<7;t++)i.fillStyle=t%2?"#fff":"#e4e9e5",i.fillRect(40,18+t*11,114,10),i.fillStyle="#7f8b85",i.fillRect(44,22+t*11,20+t*13%24,3),i.fillRect(112,22+t*11,30,3)}),shop:qr("#fff4ee",i=>{Ao(i,"#e8825f");let t=["#f2b8a4","#b9cfe0","#f3d58f","#c8dab8","#e4b7cf","#c9bfe2","#f0c1a0","#a9d3c9"];for(let e=0;e<8;e++){let n=8+e%4*37,s=17+(e/4|0)*40;i.fillStyle="#fff",i.fillRect(n,s,33,36),i.fillStyle=t[e],i.fillRect(n+3,s+3,27,21),i.fillStyle="#d95f43",i.fillRect(n+3,s+28,16,4)}}),video:qr("#1d1b22",i=>{let t=i.createLinearGradient(0,0,160,96);t.addColorStop(0,"#7fb6d9"),t.addColorStop(1,"#f2c0a8"),i.fillStyle=t,i.fillRect(6,5,148,76),i.fillStyle="#f6efe2",i.beginPath(),i.ellipse(80,62,30,24,0,0,7),i.fill(),i.beginPath(),i.arc(80,38,19,0,7),i.fill(),i.beginPath(),i.moveTo(63,30),i.lineTo(64,10),i.lineTo(77,22),i.moveTo(97,30),i.lineTo(96,10),i.lineTo(83,22),i.fill(),i.fillStyle="#40352f",i.beginPath(),i.arc(73,37,2.6,0,7),i.arc(87,37,2.6,0,7),i.fill(),i.fillStyle="#777",i.fillRect(6,86,148,4),i.fillStyle="#e25b4a",i.fillRect(6,86,62,4)}),off:new gn({color:"#1c1b1d",roughness:.35})},Xf=["sheet","doc","erp"];function Yr(i,t,e,n,s=1){i.cyl(.055*s,.045*s,.11*s,Qt.gold,t,e+.055*s,n,16);for(let r=0;r<8;r++){let o=r*2.4,a=(.16+r%3*.05)*s;i.add(new mi(.018*s,a,4),r%2?Qt.greenD:"#8fa562",t+Math.sin(o)*.022*s,e+.1*s+a/2,n+Math.cos(o)*.022*s,Math.cos(o)*.22,o,-Math.sin(o)*.22,[1,1,.45])}}function qf(i,t,e,n,s,r,o,a="#efe8da"){i.cyl(.15*r,.11*r,.2*r,a,e,n+.1*r,s,18);for(let c=0;c<14;c++){let l=t()*7,h=t();i.add(new mi(.035*r,.24*r,4),He(t,[Qt.greenD,Qt.green,"#6b8f6e"]),e+Math.sin(l)*.2*r,n+(.24+h*.14)*r,s+Math.cos(l)*.2*r,Math.cos(l)*1.1,0,-Math.sin(l)*1.1)}for(let c=0;c<40;c++){let l=c/40,h=c*2.4,f=Math.sqrt(1-(l*.95)**2)*.23*r;i.ball((.038+t()*.026)*r,He(t,o),e+Math.sin(h)*f,n+(.23+l*.24)*r,s+Math.cos(h)*f,[1,.8,1],1)}}var Ro=[["#c0304a","#b79ad6","#f4ecdf","#8d6cc0","#d9435a"],["#5b45a8","#7a5cc4","#f0a9bd","#c63a56","#fbeef0","#e2718f"],["#6a4bb5","#f3b9c6","#c34d9b","#e07ab8","#cfd98f","#8f6ccf"]],gh=["#8fa58c","#d9b48f","#e8dcc4","#a9a3b8","#c98b7b","#f7f2e6","#7d8ea3"],H_=[Pt.x0+.55,Te.z],V_=["#f2a7b8","#fdfaf2","#f3c53c","#8cc0a5","#f0935d","#6b5b95"];function G_(i,t,e,n){let s=To(n*77+13),r=.74;if(i.at(e.x,0,e.z,e.yaw,()=>{i.rbox(1.495,.035,.745,.012,Qt.oak,0,r-.018,0),i.box(1.46,.5,.02,Qt.white,0,.47,.34);for(let f of[-.72,.72])i.box(.035,.7,.62,"#e6dfd0",f,.36,0);i.rbox(.38,.56,.52,.02,Qt.white,.5,.32,.03);for(let f=0;f<3;f++)i.box(.36,.006,.01,"#cfc6b4",.5,.24+f*.17,-.232),i.box(.1,.014,.012,"#8d8578",.5,.2+f*.17,-.233);if(e.id==="-")return;let a=e.boss?0:(s()-.5)*.16,c=s()<.4?.09:0;if(e.mon={x:a,y:r+.29+c,z:.2},c){i.rbox(.62,.02,.24,.006,"#c08a55",a,r+.08,.2);for(let f of[-.29,.29])i.box(.02,.075,.22,"#c08a55",a+f,r+.038,.2)}i.cyl(.1,.11,.014,Qt.black,a,r+.01+c,.23,20),i.box(.045,.16,.03,Qt.black,a,r+.09+c,.25),i.rbox(.56,.345,.032,.01,Qt.black,a,e.mon.y,.222),i.rbox(.4,.018,.13,.006,"#353231",a,r+.01,-.13);for(let f=0;f<3;f++)i.box(.37,.004,.026,"#55504d",a,r+.02,-.165+f*.034);let l=He(s,["#f0b9ac","#bfcfb8","#d8c7e2","#e9d7b4"]);if(i.rbox(.2,.006,.18,.003,l,a+.34,r+.004,-.13,.15),i.rbox(.055,.03,.09,.014,He(s,["#f3b4c3","#3a3735","#fbf7ef"]),a+.34,r+.02,-.13),i.at(-.58,r,.12,.25,()=>{i.rbox(.19,.05,.2,.015,"#ece3cf",0,.025,0),i.rbox(.055,.04,.21,.018,"#e2d7bf",-.062,.07,0);for(let f=0;f<12;f++)i.box(.016,.006,.016,"#a99f8c",.018+f%3*.026,.053,-.05+(f/3|0)*.026)}),e.vacant)return;if(s()<.55&&Yr(i,.6,r,.24,.9+s()*.4),s()<.6){let f=He(s,["#fbf7ee","#e8b8a8","#a9bfa2","#c9d6e2"]);i.cyl(.038,.034,.085,f,.62,r+.043,-.08,16),i.add(new ki(.024,.007,6,12),f,.662,r+.045,-.08),i.cyl(.032,.032,.004,"#8b5e3c",.62,r+.08,-.08,14)}if(s()<.6)for(let f=0;f<4;f++)i.box(.03,.27,.2,He(s,["#f2dfa0","#f0a6b8","#fdfbf4","#a7c7a0","#d9d2c4"]),.42+f*.034+(s()<.5?.02:0),r+.135,.24,0,0,(s()-.5)*.1);if(s()<.65)for(let f=0;f<3;f++)i.box(.19,.003,.26,"#fdfcf7",-.42+s()*.03,r+.003+f*.004,-.15,(s()-.5)*.7);if(s()<.35&&(i.rbox(.05,.06,.13,.014,"#e0457b",.5,r+.03,-.24),i.cyl(.036,.036,.022,"#f7f0df",.5,r+.065,-.25,16,0,0,Math.PI/2)),s()<.4){i.cyl(.036,.034,.1,He(s,["#8fb0a4","#d7a08f","#38342f"]),-.36,r+.05,.22,14);for(let f=0;f<4;f++)i.cyl(.005,.005,.15,He(s,["#d9534f","#3b6ea5","#e2b13c","#3a3a3a"]),-.36+(s()-.5)*.03,r+.11,.22+(s()-.5)*.03,6,(s()-.5)*.4,0,(s()-.5)*.4)}let h=s()*4|0;for(let f=0;f<h;f++){let u=He(s,V_),d=a-.22+f*.14+s()*.04,g=e.mon.y+.173;i.ball(.022,u,d,g+.018,.222),i.ball(.018,u,d,g+.046,.222),i.ball(.007,u,d-.01,g+.064,.222,1,0),i.ball(.007,u,d+.01,g+.064,.222,1,0)}}),(e.id==="112"||e.id==="806")&&i.at(e.x,0,e.z,e.yaw,()=>qf(i,s,-.6,r,-.12,.72,Ro[0])),e.id==="-")return;let o=new ae(t,e.vacant?$r.off:$r.sheet);return o.position.set(e.x+Math.cos(e.yaw)*e.mon.x+Math.sin(e.yaw)*.204,e.mon.y,e.z-Math.sin(e.yaw)*e.mon.x+Math.cos(e.yaw)*.204),o.rotation.y=e.yaw+Math.PI,o}function W_(i,t,e){let n=To(e*31+5),s=n()<.65,r=s?"#38342f":"#a9a7a6",o=s?"#2c2926":"#77757a";i.at(t.sx,0,t.sz,t.yaw,()=>{for(let a=0;a<5;a++){let c=a*1.2566;i.box(.035,.025,.24,o,Math.sin(c)*.12,.06,Math.cos(c)*.12,c),i.ball(.026,"#1e1c1a",Math.sin(c)*.235,.028,Math.cos(c)*.235,1,0)}if(i.cyl(.026,.026,.32,o,0,.22,0,10),i.rbox(.44,.07,.42,.03,r,0,.42,.02),i.rbox(.4,.42,.05,.024,r,0,.73,-.2,0,-.08),i.box(.05,.3,.03,o,0,.52,-.22),n()<.45&&!t.vacant){let a=He(n,["#5d718c","#8c6f63","#d6c7ad","#4b4a4f","#a7857f","#7c8c78"]);i.rbox(.45,.32,.085,.035,a,0,.81,-.205,0,-.08)}})}function Yf(i){let t={walls:{},fps:new sn,screens:{},fade:[]},e=To(20261224),n=(A,O=i)=>(O.add(A),A),s=(A,O,y=.22)=>{let x=new Be,T=Tn.clone();T.transparent=!0,O(x),n(x.mesh(T)),t.fade.push({box:A,mat:T,min:y})},r=gi(256,256,A=>{A.fillStyle="#d8d0c3",A.fillRect(0,0,256,256);for(let O=0;O<2600;O++)A.fillStyle=e()<.5?"rgba(255,250,240,.16)":"rgba(120,104,88,.09)",A.fillRect(e()*256,e()*256,2,2);A.fillStyle="rgba(120,104,88,.05)",A.fillRect(0,0,128,128),A.fillRect(128,128,128,128),A.strokeStyle="rgba(120,104,88,.22)",A.lineWidth=1.5,A.strokeRect(0,0,128,128),A.strokeRect(128,128,128,128)},[(Pt.x1-Pt.x0)/1.4,(Pt.z1-Pt.z0)/1.4]),o=n(new ae(new mn(Pt.x1-Pt.x0,Pt.z1-Pt.z0),new gn({map:r,roughness:.92})));o.rotation.x=-Math.PI/2,o.position.set((Pt.x0+Pt.x1)/2,0,(Pt.z0+Pt.z1)/2),o.receiveShadow=!0;let a=new Be;a.box(Pt.x1-Pt.x0+.5,.35,Pt.z1-Pt.z0+.5,"#cbbda6",(Pt.x0+Pt.x1)/2,-.18,(Pt.z0+Pt.z1)/2),n(a.mesh(Tn,!1,!1));let c=new Be,l=new mn(.52,.305);hn.forEach((A,O)=>{let y=G_(c,l,A,O+1);y&&(t.screens[A.id]=y,n(y)),W_(c,A,O+1)});for(let A of ys){let O=A.z1-A.z0>A.x1-A.x0,y=O?A.z1-A.z0:A.x1-A.x0,x=Math.round(y/1.02),T=y/x;c.at((A.x0+A.x1)/2,0,(A.z0+A.z1)/2,O?Math.PI/2:0,()=>{c.box(y,xe-.09,.52,"#ece3d0",0,.06+(xe-.09)/2-.02,0),c.box(y-.06,.06,.46,"#8c8374",0,.03,0),c.rbox(y+.04,.045,.58,.012,"#fbf8f1",0,xe-.022,0);for(let D=0;D<x;D++)for(let B of[.262,-.262]){let N=-y/2+(D+.5)*T;if((D+(B>0?0:1))%3===0)for(let Q=0;Q<3;Q++)c.box(T-.03,.29,.012,"#f3ebda",N,.21+Q*.305,B),c.box(.13,.026,.016,Qt.black,N,.28+Q*.305,B);else for(let Q of[-1,1])c.box(T/2-.02,.9,.012,"#f3ebda",N+Q*T/4,.515,B),c.box(.024,.12,.016,Qt.black,N+Q*.045,.62,B)}})}{let A=(ys[2].x0+ys[2].x1)/2;Yr(c,A,xe,-1.4,1.6),c.rbox(.3,.2,.36,.02,"#c9a77c",A,xe+.1,-4.9,.08);for(let O=0;O<6;O++)c.box(.24,.3,.05,He(e,gh),A,xe+.15,-3.5+O*.056);c.rbox(.24,.03,.32,.006,"#fdfcf7",A,xe+.02,-2.4,.2)}let h=[],f=(A,O,y,x,T)=>{qf(c,e,A,xe,O,y,x,"#cfc4ae"),c.box(.008,.42*y,.008,"#8aa06d",A,xe+.6*y,O-.05),h.push([A,xe+.86*y,O-.05,T]);for(let D=0;D<9;D++)c.ball(.026*y,"#eab53a",A+.2*y+Math.sin(D)*.03,xe+(.3-D*.026)*y,O+.13*y+D%3*.03,[1,.7,1],0)};f(-1.15,0,1.25,Ro[1],0),f(-.15,0,1.15,Ro[2],1),f(-5.7,0,1.2,Ro[1],1),c.rbox(1.95,.02,.62,.006,"#cdb294",1.85,xe+.012,0);for(let A of[-.31,.31])c.box(1.95,.34,.012,"#c5a987",1.85,xe-.16,A);for(let A=0;A<4;A++){let O=1.12+A*.48;c.cyl(.17,.15,.014,"#fffdf7",O,xe+.03,0,22);for(let y=0;y<6;y++){let x=y*1.047;A%2?c.rbox(.055,.045,.055,.016,y%2?"#f3c7d0":"#fdf3e2",O+Math.sin(x)*.09,xe+.06,Math.cos(x)*.09,x):(c.cyl(.03,.022,.07,"#eef3ef",O+Math.sin(x)*.09,xe+.07,Math.cos(x)*.09,12),c.ball(.024,y%2?"#f0a63a":"#d9574a",O+Math.sin(x)*.09,xe+.11,Math.cos(x)*.09,1,0))}}c.rbox(.5,.02,.3,.01,"#e8dcc6",-7.6,xe+.012,0);for(let A=0;A<5;A++)c.box(.05,.3,.24,He(e,["#8fa58c","#c98b6b","#e4d3b0","#a7a2b5"]),-8.6+A*.056,xe+.15,0);Yr(c,-6.7,xe,0,1.6),c.rbox(.34,.2,.3,.02,"#c9a77c",-7.6,xe+.12,0);let u=qn.x1-qn.x0,d=(qn.x0+qn.x1)/2;s(qn,A=>{A.box(u,1.8,.7,"#efe7d8",d,.9,0),A.box(u,.012,.7,"#c9b99f",d,1.806,0),A.box(u+.03,.09,.73,"#cfc3ad",d,.045,0),A.rbox(.09,.14,.02,.01,"#fdfbf5",d+.1,1.3,.36)});let g=new Be;g.box(u,1.2,.7,"#efe7d8",d,2.41,0),n(g.mesh(Tn,!1),t.fps);let _=(A,O,y)=>O.at((A.x0+A.x1)/2,0,(A.z0+A.z1)/2,0,()=>y(A.x1-A.x0,A.z1-A.z0,A.h));Yo.forEach((A,O)=>_(A,c,(y,x,T)=>{let[D,B]=[["#a9b99f","#8fa286"],["#dcc7a6","#c4a987"]][O];c.rbox(y-.02,T-.12,x-.02,.03,D,0,(T-.12)/2,0),c.rbox(y,.13,x,.035,B,0,T-.065,0),c.rbox(y-.14,.06,.012,.005,"#5f5a52",0,T-.07,x/2)})),s(xr,A=>_(xr,A,(O,y,x)=>{A.rbox(O,x,y-.03,.025,"#eef0ea",0,x/2,-.01);let T=y/2-.025;A.box(O-.07,.32,.012,"#6a665f",0,.9,T),A.box(O-.07,.02,.07,Qt.steel,0,.75,T+.03);for(let[D,B]of[[-.07,"#c4573a"],[.07,"#8fb8c9"]])A.box(.03,.05,.05,"#dcdad2",D,1.01,T+.025),A.box(.034,.018,.02,B,D,1.045,T+.04);A.cyl(.032,.028,.075,"#fbf7ee",-.07,.8,T+.03,12),A.box(.2,.05,.008,"#a9bfa2",0,1.13,T+.002),A.box(O-.05,.008,.006,"#c6cac0",0,.66,T+.002)}),.05);let m=ei.x1-ei.x0,p=(ei.x0+ei.x1)/2,b=(ei.z0+ei.z1)/2;c.at(p,0,b,Math.PI,()=>{c.box(m,.86,.58,"#b9c4ae",0,.45,0),c.rbox(m+.02,.045,.62,.01,"#fbf7ee",0,.9,0);for(let A=0;A<4;A++){let O=(A-1.5)*m/4;c.box(m/4-.03,.72,.012,"#c5cfba",O,.46,-.295),c.box(.12,.014,.016,"#8a7f6d",O,.76,-.3)}c.rbox(.3,.38,.34,.03,"#46403b",-.05,1.11,.02),c.box(.22,.14,.03,"#d8d0c2",-.05,1.14,-.15),c.cyl(.035,.03,.07,"#fdfaf2",-.05,.97,-.17,14),c.cyl(.075,.09,.2,"#e9e2d4",.42,1.02,0,18),c.ball(.02,"#5c534a",.42,1.13,0);for(let A=0;A<5;A++)c.cyl(.036,.032,.08,He(e,["#e8b8a8","#a9bfa2","#fbf7ee","#c9d6e2"]),.75+A*.1,.965,A%2*.09,14);c.rbox(.56,.016,.4,.006,"#cfd3cd",-.85,.927,0),c.box(.46,.006,.3,"#8d948f",-.85,.935,0),c.cyl(.014,.014,.24,"#a9aeaa",-.85,1.05,.23,10),c.cyl(.012,.012,.17,"#a9aeaa",-.85,1.165,.15,10,Math.PI/2)}),s(_r,A=>_(_r,A,(O,y,x)=>{let T=y/2;for(let D of[-1,1])A.box(.03,x,y,"#ece3d0",D*(O/2-.015),x/2,0);A.box(O,x,.015,"#e0d6c0",0,x/2,-T+.008);for(let D of[.06,.52,.96,x-.015])A.box(O,.03,y,"#fbf8f1",0,D,0);for(let D of[-1,1])A.box(O/2-.03,.4,.014,"#f3ebda",D*(O/4-.005),.29,T-.004),A.box(.024,.11,.016,Qt.black,D*.05,.36,T+.006);A.rbox(.54,.3,.36,.015,"#f7f3ea",-.06,.69,.02),A.box(.35,.2,.01,"#3f3b3a",-.12,.69,.202),A.box(.09,.2,.01,"#d8d0c2",.13,.69,.202),A.cyl(.15,.14,.19,"#8fb39a",-.19,1.07,.03,24),A.cyl(.157,.157,.02,"#e6e6df",-.19,1.175,.03,24),A.ball(.022,Qt.ink,-.19,1.2,.03);for(let D of[-1,1])A.box(.03,.02,.07,Qt.ink,-.19+D*.16,1.1,.03);A.cyl(.075,.095,.24,"#f3efe6",.2,1.095,.03,18),A.ball(.018,Qt.ink,.2,1.225,.03),A.box(.03,.17,.03,Qt.ink,.31,1.11,.03);for(let D=0;D<4;D++)A.cyl(.05,.05,.13,["#c98b7b","#dcc7a6","#8fa58c","#a9a3b8"][D],-.26+D*.13,1.45,.02-D%2*.05,14);A.box(O,.02,y-.06,"#fbf8f1",0,1.375,-.02)}),.05),s(yr,A=>_(yr,A,(O,y,x)=>{let T=y/2-.02;A.rbox(O-.03,x,y-.04,.04,"#dfe5dc",0,x/2,0),A.box(O-.05,.012,.01,"#aeb8aa",0,1.15,T);for(let D of[1.38,.9])A.box(.02,.3,.03,"#98a294",-.28,D,T+.02);for(let[D,B,N]of[[.1,1.5,"#c98b7b"],[.2,1.42,"#d9b48f"],[.02,1.38,"#8fa58c"]])A.box(.05,.05,.012,N,D,B,T);A.box(.13,.17,.006,"#fdfbf4",.18,.93,T+.001)}),.05);let S=(A,O,y,x)=>{A.rbox(y,.22,.28,.012,"#d3b78f",O,.11,-.01,x),A.rbox(y+.012,.05,.292,.01,"#c4a87e",O,.2,-.01,x)},M=[A=>{S(A,-2.45,.42,.06),S(A,-1.97,.34,-.1),S(A,2.5,.46,-.04),Yr(A,.5,0,0,1.5)},A=>S(A,.5,.36,.08),A=>Yr(A,-.45,0,0,1.5),A=>{S(A,-1.35,.44,.05),S(A,1.1,.36,-.08)}];ca.forEach((A,O)=>s(A,y=>{let x=A.face?A.z1-A.z0:A.x1-A.x0,T=A.face?A.x1-A.x0:A.z1-A.z0,D=x/A.n,B=A.h,N=B*.44,it=T/2,Q=(B-N-.07)/2;y.at((A.x0+A.x1)/2,0,(A.z0+A.z1)/2,A.face,()=>{y.box(x-.04,.06,T-.05,"#8c8374",0,.03,0),y.box(x,N-.06,T-.03,"#ece3d0",0,(N+.06)/2,-.015),y.box(x,B-.06,.012,"#ece3d0",0,B/2+.03,-it+.006),y.box(x,B-N,.02,"#d3dfdc",0,(B+N)/2,-it+.022),y.rbox(x+.03,.045,T+.02,.012,"#fbf8f1",0,B-.022,0),y.box(x,.025,T-.03,"#f7f2e6",0,N+.012,-.015),y.box(x,.02,T-.08,"#f7f2e6",0,N+.02+Q,-.03);for(let rt=0;rt<=A.n;rt++)y.box(.03,B-.06,T-.02,"#f7f2e6",Math.max(-x/2+.015,Math.min(x/2-.015,-x/2+rt*D)),B/2+.02,-.01);for(let rt=0;rt<A.n;rt++){let kt=-x/2+(rt+.5)*D;for(let nt of[-1,1])y.box(D/2-.03,N-.12,.012,"#f3ebda",kt+nt*(D/4-.004),N/2+.03,it-.024+(nt>0?.008:0)),y.box(.024,.11,.016,Qt.black,kt+nt*.05,N/2+.06,it-.014);y.box(.024,B-N-.05,.02,"#fbf8f1",kt,(B+N)/2-.01,it-.02);for(let nt=0;nt<2;nt++){let pt=kt-D/2+.04,It=kt+D/2-.05-(e()<.4?e()*.3:0);for(;pt<It;){let _t=.045+e()*.025,ht=Q*(.76+e()*.16);y.box(_t-.006,ht,.24,He(e,gh),pt+_t/2,N+.03+nt*Q+ht/2,-.03),y.box(_t*.5,.05,.004,"#fdfbf4",pt+_t/2,N+.03+nt*Q+ht*.62,.092),pt+=_t}}}y.at(0,B,0,0,M[O])})},.05)),c.rbox(.7,.85,.6,.03,"#ece9e2",8.98,.43,-5.75),c.rbox(.66,.16,.56,.03,"#57534f",8.98,.93,-5.77),c.box(.3,.02,.12,"#8fb8c9",8.85,1.02,-5.55,0,.3),c.box(.42,.02,.3,"#fdfcf8",8.98,.62,-5.42),s(Yn,A=>A.at((Yn.x0+Yn.x1)/2,0,(Yn.z0+Yn.z1)/2,0,()=>{let O=Yn.z1-Yn.z0,y=Math.round(O/1.1),x=O/y;for(let T=0;T<5;T++)A.box(.36,.03,O,Qt.white,0,.06+T*.46,0);for(let T=0;T<=y;T++)A.box(.36,1.9,.03,Qt.white,0,.97,-O/2+T*x);for(let T=0;T<4;T++)for(let D=0;D<y;D++){if(e()<.3)continue;let B=-O/2+.08+D*x,N=3+(e()*9|0);for(let it=0;it<N;it++){let Q=.05+e()*.03,rt=.27+e()*.08;A.box(.24,rt,Q-.006,He(e,gh),-.02,.08+T*.46+rt/2,B+Q/2),B+=Q}}}));for(let A of $o){let O=(A.x0+A.x1)/2,y=(A.z0+A.z1)/2;c.cyl(.2,.15,.36,"#efe6d5",O,.18,y,20);for(let x=0;x<16;x++){let T=x*2.4,D=.5+x%5*.17,B=.1+x%4*.05;c.cyl(.008,.01,D,"#7a8f62",O+Math.sin(T)*B*.5,.34+D/2,y+Math.cos(T)*B*.5,5,Math.cos(T)*.22,0,-Math.sin(T)*.22),c.add(new wn(.12,8,6),He(e,[Qt.green,Qt.greenD,"#95ab80"]),O+Math.sin(T)*B*1.5,.36+D,y+Math.cos(T)*B*1.5,.5,T,0,[.75,.16,1.25])}}for(let[A,O,y,x]of[[...H_,.8,1.3],[Ne.x0+.44,(Ne.gate[0]+Ne.gate[1])/2,.56,.94]])c.rbox(y,.02,x,.01,"#a3b196",A,.012,O),c.rbox(y-.14,.022,x-.14,.01,"#b7c3aa",A,.013,O);n(c.mesh(Tn));let P=[["開幕誌慶","駿業興隆"],["開幕誌慶","大業日新"]].map(A=>new Ze({map:gi(160,128,O=>{O.fillStyle="#e08a72",O.fillRect(0,0,160,128),O.strokeStyle="#f7dcb4",O.lineWidth=3,O.strokeRect(7,7,146,114),O.fillStyle="#8c2318",O.font='700 32px "LXGW WenKai TC","DFKai-SB",serif',O.textAlign="center",O.fillText(A[0],80,54),O.fillText(A[1],80,98)})}));for(let[A,O,y,x]of h)for(let T of[0,Math.PI]){let D=n(new ae(new mn(.34,.27),P[x]));D.position.set(A,O,y),D.rotation.y=T}let R=new Be,C=new Be;for(let A of qo){let O=A.x1-A.x0,y=A.z1-A.z0,x=(A.x0+A.x1)/2,T=(A.z0+A.z1)/2;R.rbox(Math.max(O,.018)-(O>y?.03:.02),Un-.76,Math.max(y,.018)-(y>O?.03:.02),.009,"#ffffff",x,.76+(Un-.76)/2,T),C.box(O,.03,y,"#c9c5bc",x,.755,T)}n(R.mesh(new gn({color:"#c4dcd4",transparent:!0,opacity:.58,roughness:.35,vertexColors:!0,depthWrite:!1}),!1,!1)),n(C.mesh(Wf,!1));let I=Pt.x0,w=Pt.x1,v=Pt.z0,L=Pt.z1,V=Pt.h,G=w-I,$=(I+w)/2,j=(A,O)=>{let y=new sn,x=new Be;O(x,y),y.add(x.mesh(Tn,!1)),n(y),t.walls[A]=y},Z=new gn({color:"#dceaf0",transparent:!0,opacity:.16,roughness:.1,depthWrite:!1}),et="#cfc3ad",Y="#bdb6a8";j("n",A=>{A.box(G,V,.16,Qt.wall,$,V/2,v-.08),A.box(G,.09,.02,et,$,.045,v+.01),A.box(m,.62,.34,"#c5cfba",p,2.05,v+.17);for(let O=0;O<4;O++)A.box(m/4-.03,.56,.012,"#d2dac8",p+(O-1.5)*m/4,2.05,v+.345);A.rbox(1.12,1.1,.05,.02,"#cdb08a",-3.3,1.7,v+.02);for(let O=0;O<6;O++)A.box(.24,.3,.006,He(e,["#fdfbf4","#f7e6b5","#f2c7c1","#cfe0cf","#d5dcea"]),-3.63+O%3*.33,1.94-(O/3|0)*.46,v+.05,0,0,(e()-.5)*.16)});let at=Ne.x0,ct=Ne.z0,yt=at-I,Lt=(I+at)/2;j("s",(A,O)=>{A.box(yt,.6,.16,Qt.wall,Lt,.3,L+.08),A.rbox(yt,.04,.26,.01,"#e2d8c4",Lt,.61,L+.03),A.box(yt,.32,.16,Qt.wall,Lt,V-.16,L+.08),A.box(yt,.08,.1,Y,Lt,2.12,L+.06),A.box(yt,.06,.1,Y,Lt,.66,L+.06);let y=[I,(qn.x0+qn.x1)/2,at];for(let T of y)A.box(.5,2.1,.3,Qt.wall,T,1.66,L+.04);for(let T=0;T<2;T++){let D=y[T],B=y[T+1]-D,N=Math.round(B/1.3);for(let it=1;it<N;it++)A.box(.09,2.05,.12,Y,D+B*it/N,1.655,L+.06);for(let it=0;it<9;it++)A.box(.075,2.02,.02,it%2?"#8b857d":"#7b756d",D+B-.33-it*.07,1.65,L-.03,.5)}let x=new ae(new mn(yt,2.06),Z);x.rotation.y=Math.PI,x.position.set(Lt,1.68,L+.07),O.add(x)}),j("w",(A,O)=>{let y=Te.z-Te.w/2,x=Te.z+Te.w/2,T=Te.h;A.box(.16,V,y-v,Qt.wall,I-.08,V/2,(v+y)/2),A.box(.16,V,L-x,Qt.wall,I-.08,V/2,(x+L)/2),A.box(.16,V-T,Te.w,Qt.wall,I-.08,(V+T)/2,Te.z),A.box(.02,.09,y-v,et,I+.01,.045,(v+y)/2),A.box(.02,.09,L-x,et,I+.01,.045,(x+L)/2),A.box(.02,T,Te.w,"#f0dcb4",I-.15,T/2,Te.z);for(let N of[y,x])A.box(.2,T+.03,.07,"#8f8a80",I-.05,T/2,N);A.box(.24,.12,Te.w+.6,"#8f8a80",I-.01,T+.03,Te.z+.23),A.box(.2,.02,Te.w,"#a7a196",I-.05,.01,Te.z);let D=(N,it)=>{let Q=Te.w/2+.05;A.box(.03,T-.05,Q,"#cfe3e2",N,T/2,it);for(let rt of[-1,1])A.box(.045,T-.04,.05,"#b9b3a7",N,T/2,it+rt*(Q/2-.02));for(let rt of[.05,T-.06])A.box(.045,.09,Q,"#b9b3a7",N,rt,it);A.box(.034,.16,Q-.1,"#f6faf7",N,1.02,it)};D(I-.085,y+Te.w/4+.03),D(I-.03,x-Te.w/4+.3),A.cyl(.016,.016,.62,"#6f6a62",I+.02,1.1,Te.z+.36,10);let B=new ae(new Br(.09,28),new Ze({map:gi(96,96,N=>{N.fillStyle="#c4573a",N.fillRect(0,0,96,96),N.fillStyle="#fffaf0",N.font='700 58px "LXGW WenKai TC","DFKai-SB",serif',N.textAlign="center",N.textBaseline="middle",N.fillText("拉",48,51)})}));B.rotation.y=Math.PI/2,B.position.set(I+.012,1.42,Te.z+.52),O.add(B)}),j("e",(A,O)=>{A.box(.16,V,ct-v,Qt.wall,w+.08,V/2,(v+ct)/2),A.box(.02,.09,ct-v,et,w-.01,.045,(v+ct)/2),A.rbox(.05,1.1,2.1,.02,"#fdfcf8",w-.025,1.65,-3.65),A.box(.02,.04,2,"#b9b3a7",w-.06,1.1,-3.65);let y=new sn;y.position.set(w-.03,2.42,-.45),y.rotation.y=-Math.PI/2;let x=new Be;x.cyl(.3,.3,.05,"#b98e62",0,0,0,32,Math.PI/2),x.cyl(.265,.265,.056,"#fdfaf2",0,0,.001,32,Math.PI/2);for(let D=0;D<12;D++){let B=D*Math.PI/6;x.box(.012,D%3?.03:.05,.01,Qt.ink,Math.sin(B)*.225,Math.cos(B)*.225,.03,0,0,-B)}y.add(x.mesh(Tn,!1));let T=(D,B,N)=>{let it=new Be;it.box(B,D,.01,N,0,D/2-.02,.036);let Q=it.mesh(Tn,!1);return y.add(Q),Q};t.clock=[T(.14,.02,Qt.ink),T(.21,.013,"#b5653c")],O.add(y)});let $t=(A,O,y,x,T,D,B)=>{let N=new Be,it=new Be,Q=2.22,rt=V-.16;N.at(O,0,y,x,()=>{N.box(T,.16,.16,Qt.wall,T/2,V-.08,0),N.box(T,.06,.11,Y,T/2,rt-.03,0),N.box(T,.08,.12,Y,T/2,Q,0);for(let _t of D)N.box(.07,rt,.11,Y,_t,rt/2,0);for(let[_t,ht]of B?[[0,B[0]],[B[1],T]]:[[0,T]])N.box(ht-_t,.09,.11,Y,(_t+ht)/2,.045,0);if(B){let _t=B[1]-B[0]+.06,ht=B[1]+_t/2-.05;N.box(B[1]-B[0],.014,.12,"#a7a196",(B[0]+B[1])/2,.007,0);for(let Nt of[-1,1])N.box(.055,Q-.06,.035,"#a7a196",ht+Nt*(_t/2-.03),Q/2,.075);for(let Nt of[.05,Q-.08])N.box(_t,.08,.035,"#a7a196",ht,Nt,.075);N.cyl(.014,.014,.5,"#6f6a62",ht-_t/2+.03,1.08,.115,10)}for(let[_t,ht]of B?[[T-.12,-1]]:[[.12,1],[T-.3,-1]])for(let Nt=0;Nt<6;Nt++)N.cyl(.045,.055,rt-.1,Nt%2?"#f6efe2":"#ebe1cf",_t+ht*Nt*.075,rt/2,.14+Nt%2*.03,8);N.cyl(.014,.014,T-.1,"#b98e62",T/2,rt-.02,.15,8,0,0,Math.PI/2)}),it.at(O,0,y,x,()=>{it.box(T,rt-Q,.012,"#ffffff",T/2,(rt+Q)/2,0);for(let[_t,ht]of B?[[0,B[0]],[B[1],T]]:[[0,T]])it.box(ht-_t,Q,.012,"#ffffff",(_t+ht)/2,Q/2,0)});let kt=Tn.clone(),nt=Z.clone();kt.transparent=!0;let pt=n(N.mesh(kt,!1)),It=n(it.mesh(nt,!1,!1));t.fade.push({box:A,mat:kt,min:0,pane:pt},{box:A,mat:nt,min:0,max:Z.opacity,pane:It})},K=L-ct,W=w-at;$t(_s.w,at,ct,-Math.PI/2,K,[.03,Ne.gate[0]-ct,Ne.gate[1]-ct,2.65,3.85],Ne.gate.map(A=>A-ct)),$t(_s.n,w,ct,Math.PI,W,[.04,1.27,2.55,3.82]);let ut=gi(128,128,A=>{A.fillStyle="#c8b595",A.fillRect(0,0,128,128);for(let O=0;O<900;O++)A.fillStyle=e()<.5?"rgba(255,248,232,.14)":"rgba(104,82,56,.1)",A.fillRect(e()*128,e()*128,2,2);A.strokeStyle="rgba(96,76,52,.38)",A.lineWidth=2;for(let O of[0,64,128])A.beginPath(),A.moveTo(O,0),A.lineTo(O,128),A.moveTo(0,O),A.lineTo(128,O),A.stroke()},[W/.85,K/.85]),lt=n(new ae(new mn(W,K),new gn({map:ut,roughness:.95})));lt.rotation.x=-Math.PI/2,lt.position.set(at+W/2,.004,ct+K/2),lt.receiveShadow=!0;let Rt=(A,O,y,x,T)=>j(A,D=>D.at(O,0,y,x,()=>{let B=Math.round(T/.15);D.box(T,.16,.16,"#e2d8c4",T/2,.08,0),D.box(T,.03,.03,"#8f8a80",T/2,.26,0),D.rbox(T,.05,.09,.015,"#b98e62",T/2,1.1,0);for(let N=0;N<=B;N++)D.box(N%10?.016:.04,.92,N%10?.016:.04,"#8f8a80",N*T/B,.62,0)}));Rt("bs",at,L+.06,0,W),Rt("be",w+.06,ct,-Math.PI/2,K),t.ceil=new Ze({color:"#f4eee3"});for(let[A,O,y]of[[I,at,L],[at,w,ct]]){let x=new ae(new mn(O-A,y-v),t.ceil);x.rotation.x=Math.PI/2,x.position.set((A+O)/2,V,(v+y)/2),t.fps.add(x)}let Ut=t.lamp=new Ze({color:"#fffaf0",toneMapped:!1}),Wt=new Br(.1,20),le=new Ks(Wt,Ut,60),Zt=new ie().makeRotationX(Math.PI/2),ye=0;for(let A=0;A<10;A++)for(let O=0;O<6;O++){let y=I+1.1+A*2.05,x=v+1.1+O*2.1;y>at&&x>ct||(Zt.setPosition(y,V-.01,x),le.setMatrixAt(ye++,Zt))}le.count=ye,t.fps.add(le),t.fps.visible=!1,n(t.fps);let k=(A,O,y,x)=>gi(256,256,T=>{T.fillStyle=A,T.fillRect(0,0,256,256),T.strokeStyle=O,T.lineWidth=1;for(let D=0;D<256;D+=8)T.beginPath(),T.moveTo(0,D),T.lineTo(256,D),T.stroke();for(let D=0;D<256;D+=16)T.beginPath(),T.moveTo(D,0),T.lineTo(D,256),T.stroke();for(let[D,B]of[[34,40],[150,40],[34,168],[150,168]]){T.fillStyle=y,T.fillRect(D,B,70,58),T.fillStyle="rgba(255,255,255,.35)",T.fillRect(D+5,B+5,26,48),T.strokeStyle="#f5f2ec",T.lineWidth=3,T.strokeRect(D,B,70,58),T.lineWidth=1.6;for(let N=1;N<7;N++)T.beginPath(),T.moveTo(D+N*10,B),T.lineTo(D+N*10,B+58),T.stroke();T.beginPath(),T.moveTo(D,B+29),T.lineTo(D+70,B+29),T.stroke(),x&&(T.fillStyle=x,T.fillRect(D-5,B-9,80,9))}}),Re=(A,O,y,x,T,D,B,N,it)=>{A=A.clone(),A.wrapS=A.wrapT=ss,A.repeat.set(N,it);let Q=new ae(new Bn(T,D,B),new Ze({map:A}));Q.position.set(O,y,x),t.out.add(Q)};t.out=new sn,n(t.out);let qt=k("#ecd0d2","#e3c1c5","#a9bac1","#9dc0ae"),Jt=k("#c3b8d0","#b7abc6","#aab6c1","#94bcab"),Ct=k("#e8dac0","#ddcbad","#a8b2b6","#8db3a0");return Re(qt,-5.5,-1.5,15.7,7,14,4,2,4),Re(Jt,1,-1.5,15.3,6,15,4,2,4),Re(qt,7.4,-2,16.1,6,13,4,2,4),Re(Ct,16.5,-3,18.5,8,11,6,2,3),Re(Ct,-15,-3.4,17.7,9,9,6,3,3),Re(qt,20,-3,4.5,5,12,10,3,4),t}var Zr=.2,X_=i=>new gn({transparent:!0,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2,map:gi(256,200,t=>{t.lineCap=t.lineJoin="round",i(t)})}),Co="#3d2f29",An=(i,t,e,n=11,s=1.25)=>{i.fillStyle=Co,i.beginPath(),i.ellipse(t,e,n,n*s,0,0,7),i.fill(),i.fillStyle="#fff",i.beginPath(),i.arc(t+n*.3,e-n*.45,n*.32,0,7),i.fill()},xi=(i,t,e,n,s,r,o=5,a=Co)=>{i.strokeStyle=a,i.lineWidth=o,i.beginPath(),i.arc(t,e,n,s,r),i.stroke()},Rn=(i,t,e=5,n=Co)=>{i.strokeStyle=n,i.lineWidth=e,i.beginPath(),i.moveTo(t[0],t[1]);for(let s=2;s<t.length;s+=2)i.lineTo(t[s],t[s+1]);i.stroke()},xh=!1,Oi=(i,t="rgba(232,130,120,.42)")=>{i.globalAlpha=xh?.45:1,i.fillStyle=t;for(let e of[52,204])i.beginPath(),i.ellipse(e,122,19,12,0,0,7),i.fill();i.globalAlpha=1},q_=i=>{Rn(i,[62,68,82,62,100,66],8),Rn(i,[194,68,174,62,156,66],8)},Y_={work:i=>{Oi(i),An(i,82,92),An(i,174,92),xi(i,128,118,9,.3,2.84,4)},fun:i=>{Oi(i,"rgba(236,120,120,.55)"),xi(i,82,100,14,3.5,5.92,6),xi(i,174,100,14,3.5,5.92,6),i.fillStyle="#a8433d",i.beginPath(),i.arc(128,118,15,0,Math.PI),i.fill()},sleep:i=>{Oi(i),xi(i,82,90,14,.4,2.74,5),xi(i,174,90,14,.4,2.74,5),i.fillStyle="#b06a5c",i.beginPath(),i.ellipse(128,124,7,9,0,0,7),i.fill()},shock:i=>{for(let t of[80,176])i.fillStyle="#fff",i.beginPath(),i.arc(t,90,21,0,7),i.fill(),xi(i,t,90,21,0,7,4),i.fillStyle=Co,i.beginPath(),i.arc(t,90,6,0,7),i.fill();i.fillStyle="#7d3a34",i.beginPath(),i.ellipse(128,134,11,15,0,0,7),i.fill()},sad:i=>{Oi(i),An(i,82,98,10,1),An(i,174,98,10,1),Rn(i,[60,80,96,70]),Rn(i,[196,80,160,70]),xi(i,128,140,13,3.6,5.8,5),i.fillStyle="#9fd0e6",i.beginPath(),i.ellipse(64,122,7,11,0,0,7),i.fill()},angry:i=>{Oi(i,"rgba(226,90,70,.5)"),An(i,82,96),An(i,174,96),Rn(i,[58,66,102,82],8),Rn(i,[198,66,154,82],8),xi(i,128,142,14,3.5,5.92,6)},smug:i=>{Oi(i),An(i,90,94,9,1),An(i,182,94,9,1),Rn(i,[66,74,100,72],5),Rn(i,[160,72,194,74],5),i.fillStyle="#a8433d",i.beginPath(),i.ellipse(134,126,6,7,0,0,7),i.fill()},boss:i=>{Oi(i,"rgba(220,130,110,.35)"),An(i,82,94,9,1.1),An(i,174,94,9,1.1),Rn(i,[60,72,102,74],8,"#6d655f"),Rn(i,[196,72,154,74],8,"#6d655f"),xi(i,128,122,11,.4,2.74,5)},bossAngry:i=>{Oi(i,"rgba(226,80,60,.55)"),An(i,82,98,9,1.1),An(i,174,98,9,1.1),Rn(i,[56,64,104,84],10,"#6d655f"),Rn(i,[200,64,152,84],10,"#6d655f"),i.fillStyle="#7d2f2a",i.beginPath(),i.ellipse(128,136,17,12,0,0,7),i.fill(),i.fillStyle="#fff",i.fillRect(115,126,26,5)}},$f,Zf,Jf=new wn(Zr*1.012,22,16,Math.PI/2-.92,1.84,.92,1.42),sr=["短髮","側分","鮑伯","長髮","丸子頭","馬尾","平頭","捲髮","油頭","刺蝟頭","中分"],_h=sr.length,$_=[0,1,2,3,4,5,3,7],Z_=[6,1,8,0,9,10],yh=["#4a3d38","#3d3634","#5f4d44","#75604f","#544540","#8b7462","#9d968d","#7d463f"],Kr=["黑褐","黑色","棕色","栗色","深棕","奶茶","灰白","酒紅"],J_=["#f6d7bd","#f2cdb0","#eac19f","#f8dfca"],nr=(i,t)=>{let e=Jr(i),n=t?Z_:$_;return{h:n[e%n.length],c:(e>>3)%(t?5:6)}},Jr=i=>{let t=7;for(let e of String(i))t=t*31+e.charCodeAt(0)>>>0;return t^t>>>5};function K_(i,t,e,n){let s=Zr,r=n&&(t<2||t===6||t>7),o=(u,d,g,_,m,p)=>{let b=new wn(1,30,16,d,g,0,_),S=b.attributes.position,M=b.attributes.uv;for(let P=0;P<S.count;P++){let R=M.getX(P),C=p?9:Math.min(R,1-R)*g/.42,I=M.getY(P)*_/.34,w=Math.sqrt(Math.max(0,Math.min(1,C,I))),v=s*(.97+(u-.97)*w);S.setXYZ(P,S.getX(P)*v,S.getY(P)*v,S.getZ(P)*v)}b.computeVertexNormals(),i.add(b,e,0,0,0,m)},a=(u,d,g,_,m,p=0)=>o(u/s,0,Math.PI*2,m,p,!0),c=(u,d,g)=>o(d,Math.PI/2+g,Math.PI*2-g*2,u,0),l=(u,d=1.08,g=.9)=>{r?(c(1.66,Math.min(d,1.065),1.16),c(2.06,1.045,1.86)):c(u,d,g)},h=(u,d=.05,g=0)=>{for(let _ of[-1,1])i.ball(d,e,_*.163,.045-u*.5+g,.112,[.62,1+u*9,.85],2)},f=u=>{for(let[d,g,_,m,p,b,S]of u)i.add(new wn(m,14,10),e,d,g,_,0,d*3.2,S||0,[p,b,.5])};if(t===6){a(s*1.055,0,7,0,1.12,-.12),l(2,1.05,1.1);return}if(a(s*1.085,0,7,0,1.2,0),t===0&&(l(2.05),f([[-.09,.115,.15,.062,1.2,.75,.25],[0,.118,.172,.062,1.2,.75],[.09,.115,.15,.062,1.2,.75,-.25]])),t===1&&(l(2.05),f([[.06,.125,.155,.098,1.2,.62,-.3],[-.11,.118,.138,.066,.95,.85,.5]])),t===2&&(l(2.35,1.1,.86),h(.13,.058),f([[-.095,.1,.152,.062,1.1,.95],[0,.1,.176,.066,1.15,.95],[.095,.1,.152,.062,1.1,.95]])),t===3&&(l(2.3,1.1,.86),i.ball(.185,e,0,-.17,-.085,[1.04,1.25,.62],3),h(.19,.056),f([[.078,.122,.152,.086,1.15,.72,-.4],[-.09,.12,.148,.076,1.1,.78,.45]])),t===4&&(l(2.05),i.ball(.095,e,0,.222,-.05,1,3),i.add(new ki(.052,.016,8,18),"#d9a395",0,.172,-.04,1.35),f([[.07,.135,.15,.08,1.2,.5,-.35],[-.07,.135,.15,.08,1.2,.5,.35]])),t===5&&(l(2.05),i.ball(.05,e,0,.09,-.225,1,2),i.ball(.085,e,0,-.06,-.275,[.75,1.9,.7],3),i.ball(.024,"#8fa58c",0,.09,-.212,[1.6,1.6,1],2),f([[-.1,.112,.146,.058,1.1,.8,.2],[-.03,.115,.17,.056,1.1,.8],[.045,.115,.17,.056,1.1,.8],[.11,.112,.142,.056,1.1,.8,-.2]])),t===8&&(l(2.05),i.add(new wn(.13,22,14),e,0,.128,.052,-.4,0,0,[1.18,.62,1.12]),i.add(new wn(.075,18,12),e,.02,.176,.118,-.35,0,-.1,[1.5,.66,.85])),t===9){l(2.05);for(let[u,d,g]of[[-.3,.6,.72],[.02,.64,.78],[.34,.6,.7],[-.5,.78,.26],[-.14,.92,.36],[.2,.92,.34],[.52,.78,.24],[-.28,.92,-.16],[.08,.98,-.1],[.4,.88,-.2],[0,.82,-.55]]){let _=Math.hypot(u,d,g),m=.212/_;i.add(new mi(.066,.092,12),e,u*m,d*m,g*m,Math.atan2(g*.8,d),0,-Math.asin(u/_))}}if(t===10&&(l(2.1),f([[.088,.122,.142,.078,1.3,.68,-.62],[-.088,.122,.142,.078,1.3,.68,.62]])),t===7){l(2.1,1.05);for(let u=0;u<40;u++){let d=u/40,g=u*2.4,_=1-d*1.4,m=Math.sqrt(Math.max(0,1-_*_)),p=Math.cos(g)*m,b=Math.sin(g)*m;p>.42&&_<.5||i.ball(.054,e,b*.198,_*.198+.01,p*.198,1,1)}}}var on={};function j_(){let i=t=>{let e=new Be;return t(e),e.geo()};on.phone=i(t=>{t.rbox(.075,.14,.012,.008,"#3a3f4a",0,0,0),t.box(.063,.12,.004,"#a8dcef",0,0,-.008)}),on.bag=i(t=>{t.rbox(.13,.17,.06,.028,"#e9a13f",0,0,0),t.box(.1,.05,.064,"#fdf3dc",0,.01,0),t.box(.13,.014,.03,"#d98a2d",0,.085,0)}),on.cup=i(t=>{t.cyl(.036,.03,.08,"#fdf8ee",0,0,0,14),t.cyl(.03,.03,.004,"#7b4f34",0,.039,0,12)}),on.cake=i(t=>{t.cyl(.07,.06,.01,"#fffdf7",0,0,0,16),t.rbox(.06,.05,.06,.012,"#f6c9cf",0,.03,0),t.ball(.014,"#d2453f",0,.064,0)}),on.paper=i(t=>{t.box(.21,.016,.29,"#fdfcf8",0,0,0),t.box(.15,.002,.012,"#a9b0ab",0,.01,-.09),t.box(.15,.002,.012,"#a9b0ab",0,.01,-.06),t.box(.11,.002,.012,"#a9b0ab",-.02,.01,-.03)}),on.phones=i(t=>{t.add(new ki(Zr*1.13,.016,8,24,Math.PI),"#8f7fae",0,0,0);for(let e of[-1,1])t.cyl(.062,.062,.05,"#b6a6d2",e*Zr*1.08,-.005,0,18,0,0,Math.PI/2)})}var Q_={type:{lean:.16,hp:.1,l:[-1.12,.1,-.42],r:[-1.12,-.1,-.42]},phone:{lean:.04,hp:.42,l:[-.62,.05,-1.3],r:[-.75,-.3,-1.65]},snack:{lean:-.06,hp:-.04,l:[-.75,.28,-1.2],r:[-1.15,-.2,-1.75]},shop:{lean:.34,hp:0,hr:.1,l:[-1.25,.3,-1.6],r:[-1.2,-.1,-.3]},video:{lean:-.3,hp:.16,l:[-2.7,.75,-2.1],r:[-2.7,-.75,-2.1],th:-1.25,sh:.55},nap:{lean:.98,hp:-.3,hr:.75,hy:.5,l:[-1.9,.55,-.9],r:[-1.9,-.55,-.9],z:.05},chat:{lean:0,hp:0,l:[-.5,.35,-1.2],r:[-.8,-.4,-1.3]},hide:{lean:.2,hp:-.12,l:[-1.15,.12,-.5],r:[-1.15,-.12,-.5]},scold:{lean:.22,hp:.5,l:[-.55,.05,-.75],r:[-.55,-.05,-.75]},huff:{lean:-.1,hp:-.1,l:[-.75,-.3,-1.75],r:[-.85,.3,-1.7]},stand:{lean:0,hp:0,l:[.05,.14,-.15],r:[.05,-.14,-.15]},walk:{lean:.08,hp:0,l:[0,.16,-.5],r:[0,-.16,-.5]},sneak:{lean:.62,hp:-.4,l:[-1.25,.35,-1.5],r:[-1.25,-.35,-1.5],th:-1.05,sh:1.35,y:.43},grab:{lean:.22,hp:-.06,l:[.5,.4,-.6],r:[-1.62,.05,-.05]},wag:{lean:.1,hp:.12,l:[.35,.55,-1.5],r:[-1.35,-.1,-1.1]},eat:{lean:0,hp:.05,l:[-.8,.15,-1.15],r:[-1.1,-.15,-1.7]},sip:{lean:-.05,hp:-.1,l:[.05,.14,-.2],r:[-1.2,-.1,-1.7]},gaze:{lean:-.06,hp:-.14,l:[.55,.12,-.75],r:[.55,-.12,-.75]},carry:{lean:0,hp:0,l:[-.6,.1,-1.25],r:[-.6,-.1,-1.25]},cheer:{lean:-.1,hp:-.2,l:[-2.7,.35,-.3],r:[-2.7,-.35,-.3]}},t1={phone:"phone",snack:"snack",shop:"shop",video:"video",nap:"nap",chat:"chat",dessert:"eat",coffee:"sip",gaze:"gaze"},ir=class{constructor(t,e={},n=!1){let s=!n&&!!e.m,r=P=>Object.fromEntries(Object.entries(Y_).map(([R,C])=>[R,X_(I=>{xh=P,C(I),xh=!1,P&&["work","fun","sleep"].includes(R)&&q_(I)})]));this.faces=s?Zf||(Zf=r(!0)):$f||($f=r(!1)),on.phone||j_(),this.id=t,this.boss=n,this.root=new sn,this.t=Jr(t)%100/10,this.cur=null,this.px=null;let o=Jr(t),a=n?"#f0cbaa":J_[o%4],c=n?"#8d867e":yh[e.c??nr(t,s).c];this.look=e.h??nr(t,s).h;let l=["#b7c6d3","#eceff0","#bccabb"][o%3],h=n?"#6d5b4c":s?l:"#3b3a40",f=n?"#6d5b4c":s?l:"#fbf8f2",u=n?"#5a4b3f":s?"#3f434e":"#2f2e34",d="#fdfaf4",g=n?"#a8433d":s?["#5d6b86","#8a5a50","#5f7360"][o%3]:["#b98a7d","#8fa58c","#8b93ad","#c4a06a"][o%4],_=(P,R,C,I)=>{let w=new sn;return w.position.set(R,C,I),P.add(w),w},m=(P,R,C=!0)=>{let I=new Be;R(I);let w=I.mesh(Tn,C,!0);return P.add(w),w};this.hip=_(this.root,0,.6,0);let p=n?1.18:s?1.1:1;m(this.hip,P=>{if(P.add(new Fi(.135,.17,5,16),h,0,.17,0,0,0,0,[1.08*p,1,.86*p]),P.add(new pi(s?.132:.128,s?.126:.14,.1,18),u,0,.01,0,0,0,0,s?[1.13*p,1,.91*p]:[p,1,p]),s){let R=(C,I,w)=>new pi(C,I,w,4,1,!1,Math.PI/4);P.add(new pi(.134,.134,.02,18),"#3a2f29",0,.062,0,0,0,0,[1.13*p,1,.92*p]),P.box(.032,.023,.008,"#c9b98f",0,.062,.136),P.add(R(.02,.034,.12),g,0,.206,.128,0,0,0,[1,1,.3]),P.add(R(.034,.002,.026),g,0,.133,.128,0,0,0,[1,1,.3]),P.add(R(.016,.02,.07),g,0,.298,.117,-.42,0,0,[1,1,.3]),P.add(R(.024,.017,.026),g,0,.337,.098,-.5,0,0,[1,1,.6]);for(let C of[-1,1])P.rbox(.064,.034,.016,.007,d,C*.043,.345,.089,C*.5,-.72,C*-.5)}else P.add(new mi(.075,.2,3),d,0,.29,.075*p,Math.PI-.12,0,0,[1,1,.6]);P.cyl(.06,.07,.05,d,0,.375,0,14),P.cyl(.05,.05,.08,a,0,.4,0,12),n?P.add(new mi(.032,.2,4),g,0,.25,.132*p,.1,.78,0,[1,1,.5]):s||(P.ball(.022,g,.026,.345,.108,[1.3,.9,.6]),P.ball(.022,g,-.026,.345,.108,[1.3,.9,.6]))}),this.neck=_(this.hip,0,.42,0),this.head=_(this.neck,0,.17,.01),this.skull=m(this.head,P=>{P.sph(Zr,a,0,0,0,[1,.96,.96],24,16);for(let R of[-1,1])P.ball(.036,a,R*.196,-.02,.005,[.6,1,.8]);if(P.ball(.014,"#e2a78c",0,-.012,.198,1,1),K_(P,this.look,c,s),n||e.g){for(let R of[-.073,.073])P.add(new ki(.047,.007,6,20),"#4a4039",R,.012,.196,0,R*3);P.box(.05,.008,.008,"#4a4039",0,.018,.21)}}),this.face=new ae(Jf,this.faces.work),this.face.scale.set(1,.96,.96),this.head.add(this.face);let b=P=>{let R=_(this.hip,P*.155*p,.31,0);m(R,w=>w.add(new Fi(.047,.13,4,10),f,0,-.08,0),!1);let C=_(R,0,-.17,0);m(C,w=>{w.add(new Fi(.041,.11,4,10),f,0,-.065,0),w.ball(.047,a,0,-.165,0,1,2)},!1);let I=_(C,0,-.175,0);return{u:R,e:C,hand:I}};this.L=b(1),this.R=b(-1);let S=P=>{let R=_(this.root,P*.075*p,.6,0);m(R,I=>I.add(new Fi(.062*p,.2,4,10),u,0,-.13,0));let C=_(R,0,-.27,0);return m(C,I=>{I.add(new Fi(.052,.18,4,10),u,0,-.12,0),I.rbox(.09,.07,.17,.034,n?"#3b2d25":"#1f1e22",0,-.285,.035)}),{t:R,k:C}};this.l1=S(1),this.l2=S(-1);let M=(P,R,C,I,w,v=0,L=0)=>{let V=new ae(P,Tn);return V.position.set(C,I,w),V.rotation.set(v,L,0),V.visible=!1,R.add(V),V};this.pr={phone:M(on.phone,this.R.hand,0,-.05,.02,-2.9),snack:M(on.bag,this.L.hand,-.02,-.02,.05,1.9),coffee:M(on.cup,this.R.hand,0,-.03,.05,2.5),dessert:M(on.cake,this.L.hand,0,-.05,.03,1.75),video:M(on.phones,this.head,0,.03,0),paper:M(on.paper,this.hip,0,.17,.3,.12)},n&&this.root.scale.setScalar(1.1)}dispose(){this.root.traverse(t=>{t.isMesh&&t.geometry!==Jf&&!Object.values(on).includes(t.geometry)&&t.geometry.dispose()}),this.root.removeFromParent()}setFace(t){this.fk!==t&&(this.fk=t,this.face.material=this.faces[t])}update(t,e,n={}){this.t+=t;let s=this.t,r,o="work",a=e.state==="slack"?e.kind:null,c=e.sit;this.boss?(c=e.st==="sit",o=["scold","caught","chase","call","stare","lecture"].includes(e.st)||e.act>.3?"bossAngry":"boss",r=e.act>0&&e.st==="play"?"grab":e.act>0?"wag":c?"type":e.crouch?"sneak":e.v>.15?"walk":"stand"):a?(r=t1[a],o=a==="nap"?"sleep":"fun"):e.state==="hide"?(r=c?"hide":"stand",o="shock"):e.state==="scold"?(r="scold",o="sad"):e.state==="print"&&!(e.huff>0)?r="carry":e.huff>0?(r="huff",o="angry"):(r=c?"type":e.v>.15?"walk":"stand",e.smug>0&&(o="smug"),e.sweat>0&&(o="sad"),e.coughT>0&&(e.coughT-=t,o="smug")),n.pose&&(r=n.pose),n.face&&(o=n.face),this.setFace(o);for(let S in this.pr)this.pr[S].visible=a===S;this.pr.paper.visible=!!e.paper;let l=Q_[r],h={lean:l.lean,hp:l.hp,hy:l.hy||0,hr:l.hr||0,l0:l.l[0],l1:l.l[1],l2:l.l[2],r0:l.r[0],r1:l.r[1],r2:l.r[2],tL:c?l.th??-1.5:l.th??0,sL:c?l.sh??1.45:l.sh??0,tR:0,sR:0,y:c?.5:l.y??.6,z:c?.12+(l.z||0):0};h.tR=h.tL,h.sR=h.sL;let f=Math.sin;if(r==="type"&&(h.l2+=f(s*13)*.1,h.r2+=f(s*11+1)*.1,h.hp+=f(s*.8)*.04),r==="phone"&&(h.r2+=f(s*3)*.03,h.hr=f(s*.7)*.1),r==="snack"||r==="eat"){let S=f(s*3.2)*.5+.5;h.r0=-.85-S*.55,h.r2=-1.2-S*.95,h.hp+=f(s*12)*.025}if(r==="sip"){let S=Math.max(0,f(s*1.4));h.r2-=S*.5,h.hp-=S*.2}if(r==="video"&&(h.hr=f(s*4)*.09,h.lean+=f(s*2)*.02),r==="nap"&&(h.lean+=f(s*1.8)*.022),r==="shop"&&(h.r1+=f(s*2.4)*.07),r==="chat"&&(h.r2+=f(s*5)*.28,h.r0+=f(s*3.1)*.2,h.hp=f(s*4)*.08),r==="wag"&&(h.r2+=f(s*12)*.3,h.hp+=f(s*6)*.05),r==="stand"&&(h.y+=f(s*2)*.004),r==="cheer"&&(h.l1+=f(s*9)*.2,h.r1-=f(s*9)*.2,h.y+=Math.abs(f(s*7))*.05),r==="scold"&&(h.hp+=f(s*3)*.04),r==="walk"||r==="sneak"&&e.v>.1){this.ph=(this.ph||0)+t*(r==="walk"?4+e.v*2.6:6.5);let S=f(this.ph),M=r==="walk"?.62:.4;h.tL+=S*M,h.tR-=S*M,h.sL+=Math.max(0,-S)*.7+.08,h.sR+=Math.max(0,S)*.7+.08,r==="walk"&&(h.l0-=S*.55,h.r0+=S*.55),h.y+=Math.abs(Math.cos(this.ph))*.022}e.paper&&r!=="huff"&&(h.l0=h.r0=-.62,h.l1=.08,h.r1=-.08,h.l2=h.r2=-1.2),r==="hide"&&!n.still&&(h.hr=f(s*40)*.03);let u=this.cur||(this.cur={...h}),d=Math.min(1,t*(e.state==="hide"||r==="grab"?22:r==="type"||r==="walk"?14:9));for(let S in h)u[S]+=(h[S]-u[S])*d;let g=e.head||0;this.hy=(this.hy||0)+(g-(this.hy||0))*Math.min(1,t*12);let _=a==="nap"?0:this.hy;this.hip.position.set(0,u.y,u.z),this.hip.rotation.set(u.lean,_*.35,0),this.neck.rotation.set(u.hp,u.hy+_*.65,u.hr),this.L.u.rotation.set(u.l0,0,u.l1),this.L.e.rotation.x=u.l2,this.R.u.rotation.set(u.r0,0,u.r1),this.R.e.rotation.x=u.r2,this.l1.t.position.set(this.l1.t.position.x,u.y,u.z),this.l2.t.position.set(this.l2.t.position.x,u.y,u.z),this.l1.t.rotation.x=u.tL,this.l1.k.rotation.x=u.sL,this.l2.t.rotation.x=u.tR,this.l2.k.rotation.x=u.sR,this.px===null&&(this.px=e.x,this.pz=e.z,this.yaw=e.yaw);let m=Math.hypot(e.x-this.px,e.z-this.pz),p=m>.35?Math.min(1,t*9):1;this.px+=(e.x-this.px)*p,this.pz+=(e.z-this.pz)*p;let b=e.yaw-this.yaw;b=Math.atan2(Math.sin(b),Math.cos(b)),this.yaw+=b*Math.min(1,t*14),this.root.position.set(this.px,0,this.pz),this.root.rotation.y=this.yaw}};var Io={n:1e6,s:"gSszz2jfgIAdb+jDE3S4Sw==",v:"sI3d4XkaDY73e1IL",d:"oMFy+UzZMxt+UBJFzB4EQ2hgM1HM4tuVmmdGoEIvRgv0e5cDsVWgbUAdQnO/nRuIz5IwETn9Cfvscc1ZoHMO/flBxY+J2eXG4xqha495ccNIle/bALmPO7Xpq7GWa6/WASHD2qtt+Zp1HSZzXAgxq4zTbjtUIg5RF9RM9EjnWgmPSE16howTS1elcEBmQ3mc6cGHUlb549HAI+3Hhse00dWUn7ilc2Wr+YskzKJxwWE5Td9yyLnYzh5mA4E99Uruku3DJxCSL5a4IRALcUaaxTAgcWI6xKicbA70LrDe01bRConb/YEeN7y8WQuP5qDL9JT3ers2AExBIbuOZOzjuNMlId8xYJS5viqAqfpQZBDIYjhqeMcg5RJYsYQ3p7L4wFp9DOMh4ksEHskWW0CsBJK/hMwTDUevDFtA2FX6/Zeb4khE6g3EcsXYyNTZktUoMlckj7YER0GxJhLQhIsfc+4IbGM4eV1eEIR5Z2kTT4CR2GP8erCzLhaiEMMWw8Rb6gYHYfx6OvEbw978CKyT/198pSCNZPrbcoMIcKtdyAjKZKjyWKYBEDpi57BQaqHCt4KOgjaHyZW/ynYkTZecW/nkUK6qGq0GkgPnEb1PR6Y2DwB0GTfMPMuZb9yzSID5NtZNtSnj8uUXAkYzFk5n6q6mETxYS6HRVAf/OocnYHVwhsspE8xGJTdmnbwGDoWQjCAplYUpuWaFOT0oYocjr9JtiEs6Lx321+9+w+gH0zD7x3oMEdO8jPA4cUJGhdM7E6YwgwMTjwA8JfZsgKEEPKj6Yc7D2JYZwMc6oiF+vd+EcXHn6dtO27cnMLf2vU1riG/Vi15+9vOe/18RnNHpufUXbRoK47qhdHIY"};var Po=()=>globalThis.crypto.subtle,e1=i=>btoa(String.fromCharCode(...new Uint8Array(i))),Lo=i=>Uint8Array.from(atob(i),t=>t.charCodeAt(0));var n1=i=>String(i).normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]/gu,"");async function Kf(i,{n:t,s:e}){let n=await Po().importKey("raw",new TextEncoder().encode(n1(i)),"PBKDF2",!1,["deriveBits"]);return e1(await Po().deriveBits({name:"PBKDF2",hash:"SHA-256",salt:Lo(e),iterations:t},n,256))}var i1=(i,t)=>Po().importKey("raw",Lo(i),"AES-GCM",!1,[t]);async function vh(i,{v:t,d:e}){try{return JSON.parse(new TextDecoder().decode(await Po().decrypt({name:"AES-GCM",iv:Lo(t)},await i1(i,"decrypt"),Lo(e))))}catch{return null}}var jf="moyu-office.v1",s1=()=>{try{return JSON.parse(localStorage.getItem(jf))||{}}catch{return{}}},Gt={names:{},looks:{},days:{},bosses:{},tally:{},seat:null,sound:!0,best:0,seen:{},key:"",...s1()},Vn=()=>{try{localStorage.setItem(jf,JSON.stringify(Gt))}catch{}},hs=hn.filter(i=>!i.vacant&&!i.boss),Do={phone:"手機",snack:"零食",shop:"網拍",video:"影片",nap:"睡覺"};function Qf(i){let t={},e=[];for(let n of String(i).trim().split(/\s+/)){let s=sr.indexOf(n),r=Kr.indexOf(n),o=Qe.find(a=>Do[a]===n||Fe[a].n===n);e.length?/^[男女]生?$/.test(n)?t.m=n[0]==="男":s>=0?t.h=s:r>=0?t.c=r:n==="眼鏡"?t.g=!0:n==="沒戴眼鏡"?t.g=!1:o?t.f=o:e.push(n):e.push(n)}return t.n=e.join(" ").slice(0,8),t}var Mh=i=>Object.fromEntries(Object.entries(i&&typeof i=="object"?i:{}).map(([t,e])=>[t,Qf(e)])),Uo={},bh={},Sh=()=>!!Io&&!!globalThis.crypto?.subtle&&!Object.keys(Uo).length&&!Object.keys(bh).length;async function td(i,t=Io){let e=await Kf(i,t),n=await vh(e,t);return n&&(Uo=Mh(n),Gt.key=e,Vn()),!!n}async function ed(i=Io){if(!i||!Gt.key)return!1;let t=await vh(Gt.key,i);return t?Uo=Mh(t):(Gt.key="",Vn()),!!t}var nd=i=>{bh=Mh(i)},zi=i=>({...Uo[i],...bh[i]}),id=i=>{let t=Gt.looks[i];return typeof t=="number"?{h:t}:t||{}},us=i=>i in Gt.names?Gt.names[i]:zi(i).n||"",Cn=i=>i==="boss"?zi(i).n||"老闆":us(i)||`分機 ${i}`,rr=i=>i.replace("老闆",()=>Cn("boss")),sd=(i,t)=>({m:!1,...nr(i,t),g:!1,f:xa(i)}),fs=i=>{let t={...zi(i),...id(i)};return{...sd(i,t.m),...t}};function wh(i,t,e){let n=nr(i,t.m),s=nr(i,e),r={...t,m:e};for(let o of["h","c"])r[o]===n[o]&&(r[o]=s[o]);return r}function Eh(i,t,e){t=t.trim().slice(0,8),t===(zi(i).n||"")?delete Gt.names[i]:Gt.names[i]=t;let n={...sd(i,e.m),...zi(i)},s={};for(let r of["m","h","c","g","f"])e[r]!==n[r]&&(s[r]=e[r]);Object.keys(s).length?Gt.looks[i]=s:delete Gt.looks[i],Vn()}var No=()=>Object.fromEntries(hs.map(i=>[i.id,fs(i.id).f])),rd=()=>hs.map(({id:i})=>{let t={...zi(i),...id(i)};return[i,us(i),t.m?"男":zi(i).m?"女":"",sr[t.h],Kr[t.c],t.g===void 0?"":t.g?"眼鏡":zi(i).g?"沒戴眼鏡":"",Do[t.f]].filter(Boolean).join(" ")}).join(`
`);function ad(i){let t=0,e=new Set(hs.map(n=>n.id));for(let n of i.split(/\r?\n/)){let s=n.trim().match(/^(\d{3})[\s,，:：]+(\S.*)$/);if(!s||!e.has(s[1]))continue;let{n:r,...o}=Qf(s[2]);if(!r)continue;let a=fs(s[1]);Eh(s[1],r,{..."m"in o?wh(s[1],a,o.m):a,...o}),t++}return t}var r1={phone:'<rect x="6" y="2" width="12" height="20" rx="2" ry="2" /><path d="M12 18h.01" />',snack:'<path d="M11 17h.01" /><path d="M11.496 2c.324-.016.558.292.529.615a4 4 0 0 0 4.235 4.368.713.713 0 0 1 .758.757 4 4 0 0 0 4.366 4.237c.323-.03.63.204.614.527a10 10 0 0 1-2.915 6.566A1 1 0 1 1 4.93 4.918 10 10 0 0 1 11.496 2" /><path d="M12 12h.01" /><path d="M16 16h.01" /><path d="M16 3h.01" /><path d="M21 4h.01" /><path d="M21 8h.01" /><path d="M7 14h.01" /><path d="M9 8h.01" />',shop:'<path d="M16 10a4 4 0 0 1-8 0" /><path d="M3.103 6.034h17.794" /><path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" />',video:'<path d="M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z" /><path d="M12 17v4" /><path d="M8 21h8" /><rect x="2" y="3" width="20" height="14" rx="2" />',nap:'<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />',chat:'<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />',dessert:'<path d="M16 13H3" /><path d="M16 17H3" /><path d="m7.2 7.9-3.388 2.5A2 2 0 0 0 3 12.01V20a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-8.654c0-2-2.44-6.026-6.44-8.026a1 1 0 0 0-1.082.057L10.4 5.6" /><circle cx="9" cy="7" r="2" />',coffee:'<path d="M10 2v2" /><path d="M14 2v2" /><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" /><path d="M6 2v2" />',gaze:'<path d="M12 2v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="M20 12h2" /><path d="m19.07 4.93-1.41 1.41" /><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128" /><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6" />',sit:'<path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" /><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z" /><path d="M5 18v2" /><path d="M19 18v2" />',eye:'<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /><circle cx="12" cy="12" r="3" />',eyeoff:'<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49" /><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" /><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" /><path d="m2 2 20 20" />',pause:'<rect x="14" y="3" width="5" height="18" rx="1" /><rect x="5" y="3" width="5" height="18" rx="1" />',play:'<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />',foot:'<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0" /><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0" /><path d="M16 17h4" /><path d="M4 13h4" />',heart:'<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />',sound:'<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" /><path d="M16 9a5 5 0 0 1 0 6" /><path d="M19.364 18.364a9 9 0 0 0 0-12.728" />',mute:'<path d="M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z" /><path d="m16.5 14.5 5-5" /><path d="m16.5 9.5 5 5" />',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><path d="M16 3.128a4 4 0 0 1 0 7.744" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><circle cx="9" cy="7" r="4" />',x:'<path d="M18 6 6 18" /><path d="m6 6 12 12" />',back:'<path d="m12 19-7-7 7-7" /><path d="M19 12H5" />',again:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" />',grab:'<path d="M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2" /><path d="M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2" /><path d="M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8" /><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />',view:'<path d="M21 17v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2" /><path d="M21 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2" /><circle cx="12" cy="12" r="1" /><path d="M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0" />',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />',work:'<path d="M10 8h.01" /><path d="M12 12h.01" /><path d="M14 8h.01" /><path d="M16 12h.01" /><path d="M18 8h.01" /><path d="M6 8h.01" /><path d="M7 16h10" /><path d="M8 12h.01" /><rect width="20" height="16" x="2" y="4" rx="2" />',call:'<path d="M13 2a9 9 0 0 1 9 9" /><path d="M13 6a5 5 0 0 1 5 5" /><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />',paste:'<path d="M12 14h8" /><path d="M16 4h2a2 2 0 0 1 2 2v2.37" /><path d="m17 17 3-3-3-3" /><path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.37" /><rect x="8" y="2" width="8" height="4" rx="1" />',glasses:'<circle cx="6" cy="15" r="4" /><circle cx="18" cy="15" r="4" /><path d="M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2" /><path d="M2.5 13 5 7c.7-1.3 1.4-2 3-2" /><path d="M21.5 13 19 7c-.7-1.3-1.5-2-3-2" />',share:'<circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.59 13.51 6.83 3.98" /><path d="m15.41 6.51-6.82 3.98" />',crown:'<path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" /><path d="M5 21h14" />',hair:'<circle cx="6" cy="6" r="3" /><path d="M8.12 8.12 12 12" /><path d="M20 4 8.12 15.88" /><circle cx="6" cy="18" r="3" /><path d="M14.8 14.8 20 20" />',home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />',cash:'<rect width="20" height="12" x="2" y="6" rx="2" /><circle cx="12" cy="12" r="2" /><path d="M6 12h.01M18 12h.01" />',person:'<circle cx="12" cy="8" r="5" /><path d="M20 21a8 8 0 0 0-16 0" />',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />',walk:'<path d="M12 2v20" /><path d="m15 19-3 3-3-3" /><path d="m19 9 3 3-3 3" /><path d="M2 12h20" /><path d="m5 9-3 3 3 3" /><path d="m9 5 3-3 3 3" />'},te=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${r1[i]||""}</svg>`;var Th=i=>document.querySelector(i),Fo=class{constructor(){let t=this.canvas=Th("#c"),e=this.r=new co({canvas:t,antialias:!0,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=nh,e.toneMapping=ih,e.toneMappingExposure=1.02;let n=this.scene=new kr;n.background=new Dt("#dde8ea"),this.cam=new Oe(46,1,.08,80),this.hemi=new Vr("#ffffff","#e6dccd",2.35),this.sun=new Qs("#fff4e4",1.45),this.sun.position.set(4,13,9.7),this.sun.target.position.set(-1,0,.3),this.sun.castShadow=!0;let s=this.sun.shadow.camera;Object.assign(s,{left:-13,right:13,top:10,bottom:-10,near:1,far:32}),this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.025,this.sun.shadow.radius=4,this.fill=new Qs("#fff6ec",.75),this.fill.position.set(-7,6,-9.3),n.add(this.fill),this.torch=new yo("#fff1c9",0,11,.5,.6,1.1),n.add(this.hemi,this.sun,this.sun.target,this.torch,this.torch.target),this.W=Yf(n),this.people={},this.makePeople(),this.rig={yaw:2.4,pitch:.7,dist:6,x:0,y:1,z:0,ox:0,oz:0,look:0,fp:0},this.faces=[],this.fps=!1,this.dark=0,this.day=0,this.shake=0,this.dpr=Math.min(devicePixelRatio||1,2),this.slow=0,this.parts=[];let r=(o,a,c,l)=>{let h=new ae(new go(o,a,56),new Ze({color:c,transparent:!0,opacity:l,depthWrite:!1,toneMapped:!1}));return h.rotation.x=-Math.PI/2,h.position.y=.015,h.visible=!1,n.add(h),h};this.noise=r(.965,1,"#8b6f55",.4),this.mark=r(.4,.47,"#c4573a",.95),this.meRing=r(.3,.35,"#6f8f6c",.8),this.bits=new Ks(new mn(.09,.065),new Ze({side:Mn,toneMapped:!1}),60),this.bits.count=0,this.bits.frustumCulled=!1,n.add(this.bits),addEventListener("resize",()=>this.resize()),this.resize()}resize(){let t=innerWidth,e=innerHeight;this.w=t,this.h=e,this.r.setPixelRatio(this.dpr),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix()}makePeople(){let t=Th("#tags");t.textContent="";for(let n in this.people)this.people[n].dispose();this.tags={};for(let n of hs)this.addPerson(n.id);let e=this.people.boss=new ir("boss",{h:1},!0);this.scene.add(e.root),this.tag("boss")}addPerson(t){this.people[t]?.dispose();let e=this.people[t]=new ir(t,fs(t));this.scene.add(e.root),this.tags[t]?.el.remove(),this.tag(t)}tag(t){let e=document.createElement("div");e.className="tag",e.innerHTML='<i class="bub"></i><b></b>',e.lastChild.textContent=Cn(t),Th("#tags").append(e),this.tags[t]={el:e,bub:e.firstChild,name:e.lastChild,k:null,on:null}}setCone(t){if(this.cone&&(this.cone.removeFromParent(),this.cone.geometry.dispose(),this.cone=null),!t)return;let e=28,n=t*Math.PI/180,s=[],r=[],o=[];for(let c=0;c<=4;c++)for(let l=0;l<=e;l++){let h=-n+2*n*l/e,f=.35+c*1.55;if(s.push(Math.sin(h)*f,0,Math.cos(h)*f),r.push(1,1,1,[.5,.42,.3,.16,0][c]*Math.min(1,Math.min(l,e-l)/3+.35)),c<4&&l<e){let u=c*(e+1)+l;o.push(u,u+e+1,u+1,u+1,u+e+1,u+e+2)}}let a=new Ue;a.setAttribute("position",new jt(s,3)),a.setAttribute("color",new jt(r,4)),a.setIndex(o),this.cone=new ae(a,new Ze({vertexColors:!0,transparent:!0,depthWrite:!1,side:Mn,color:"#f2c24b",toneMapped:!1})),this.cone.position.y=.02,this.scene.add(this.cone)}burst(t,e){for(let n=0;n<26;n++){let s=Math.random()*7,r=1+Math.random()*2;this.parts.push({x:t,y:1.3,z:e,vx:Math.sin(s)*r,vy:2+Math.random()*2.4,vz:Math.cos(s)*r,r:Math.random()*7,s:4+Math.random()*8,t:1.3,c:["#fdfaf2","#e2b8a8","#c4573a","#a9bfa2","#f0d58c"][n%5]})}}screen(t,e,n){let s=this.v||(this.v=new U);return s.set(t,e,n).project(this.cam),{x:(s.x+1)/2*this.w,y:(1-s.y)/2*this.h,ok:s.z<1&&Math.abs(s.x)<1.1&&Math.abs(s.y)<1.15}}begin(t){let e=t.me,n=this.rig;n.yaw=e.yaw,[n.p0,n.dist]=t.mode==="staff"?this.w<this.h?[1.06,7.6]:[.8,6.4]:[.8,6.4],n.pitch=n.p0,n.ox=n.oz=0,n.x=e.x,n.z=e.z,n.y=1;for(let s in this.people)this.people[s].px=null,this.people[s].cur=null,this.people[s].head.visible=!0;this.setCone(t.mode==="staff"&&t.cfg.cone?t.cfg.fov:0),this.parts=[]}frame(t,e,n){let s=this.rig,r=e.me,o=e.boss,a=e.mode==="staff";this.time=(this.time||0)+t;for(let W of e.staff){this.people[W.id].update(t,W,n.party&&W.state!=="back"?{pose:"cheer",face:"fun"}:{});let lt=this.W.screens[W.id],Rt=this.dark>.5?"off":W.state==="slack"&&(W.kind==="shop"||W.kind==="video")&&W.sit&&!(W.me&&!e.me.sit)?W.kind:Xf[Jr(W.id)%3];lt.material!==$r[Rt]&&(lt.material=$r[Rt])}this.people.boss.update(t,o);let c=this.people[a?r.id:"boss"],l=this.fps&&!n.demo;if(s.fp+=((l?1:0)-s.fp)*Math.min(1,t*8),l&&s.fp>.995&&(s.fp=1),!l&&s.fp<.005&&(s.fp=0),n.demo)s.yaw+=t*.07,s.pitch=.6,s.dist=this.w<this.h?15:11.5,s.x=-1,s.z=.2,s.y=.6;else{let W=Math.min(1,t*7);if(s.x+=(c.px-s.x)*W,s.z+=(c.pz-s.z)*W,s.y+=((a&&r.sit?.95:1.05)-s.y)*W,n.moving>.2&&this.time-s.look>1.1&&!(a&&r.sit)){let ut=je(Math.atan2(n.mx,n.mz)-s.yaw);Math.abs(ut)<2.5&&(s.yaw=je(s.yaw+ut*t*(l?1.6:.95)*n.moving))}}let h=0,f=0;if(a&&r.sit&&!l&&!n.demo&&o.st!=="sit"){let W=Xt(o,r)||1,ut=pe(1.3-W/8,0,1)*Math.min(1.3,W*.4)/W;h=(o.x-r.x)*ut,f=(o.z-r.z)*ut}{let W=Math.min(1,t*1.7);s.ox+=(h-s.ox)*W,s.oz+=(f-s.oz)*W}let u=s.x+s.ox,d=s.z+s.oz;this.shake=Math.max(0,this.shake-t*2.6);let g=this.shake*this.shake*.12,_=this.w<this.h&&!n.demo?1.22:1,m=s.dist*_*(n.zoom||1),p=Math.cos(s.pitch),b=Math.sin(s.pitch),S=Math.sin(s.yaw),M=Math.cos(s.yaw),P=[u-S*m*p,s.y+m*b,d-M*m*p],R=a&&r.sit?1.16:o.crouch&&!a?1:1.42,C=s.fp*s.fp*(3-2*s.fp),I=[c.px+S*.1,R,c.pz+M*.1],w=s.pitch-.62,v=this.cam;v.position.set(P[0]+(I[0]-P[0])*C+(Math.random()-.5)*g,P[1]+(I[1]-P[1])*C+(Math.random()-.5)*g,P[2]+(I[2]-P[2])*C),v.lookAt(u*(1-C)+(I[0]+S*3)*C,s.y*(1-C)+(I[1]-Math.tan(pe(w,-.7,.9))*3)*C,d*(1-C)+(I[2]+M*3)*C);let L=(this.w<this.h?60:44)+C*(this.w<this.h?18:22);Math.abs(v.fov-L)>.05&&(v.fov=L,v.updateProjectionMatrix()),c.head.visible=C<.75,this.W.fps.visible=C>.6;for(let W of this.W.fade){let ut=v.position,lt=C<.5&&(W.pane?ua(W.box,ut.x,ut.z,0,n.demo?u:c.px,n.demo?d:c.pz,0):!n.demo&&[1.25,.35].some(Rt=>ua(W.box,ut.x,ut.z,ut.y,c.px,c.pz,Rt)));W.mat.opacity+=((lt?W.min:W.max||1)-W.mat.opacity)*Math.min(1,t*9),W.pane&&(W.pane.visible=W.mat.opacity>.02)}let V=.25,G=v.position,$=this.W.walls;$.n.visible=G.z>Pt.z0+V,$.s.visible=G.z<Pt.z1-V,$.w.visible=G.x>Pt.x0+V,$.e.visible=G.x<Pt.x1-V,$.bs.visible=$.s.visible,$.be.visible=$.e.visible;let j=this.day=1-e.left/Math.max(e.len,e.left),Z=this.dark+=((e.dark?1:0)-this.dark)*Math.min(1,t*(e.dark?14:5)),et=this.L||(this.L={a:new Dt("#d9e7ec"),b:new Dt("#f0d6bf"),d:new Dt("#4a4e63"),s0:new Dt("#fff5e8"),s1:new Dt("#ffc795"),l0:new Dt("#fffaf0"),l1:new Dt("#5d5b63"),c0:new Dt("#f4eee3"),c1:new Dt("#4b4a55")}),Y=Math.max(0,j*1.7-.7);this.scene.background.copy(et.a).lerp(et.b,Y).lerp(et.d,Z*.85),this.sun.color.copy(et.s0).lerp(et.s1,Y),this.sun.intensity=1.45*(1-Z*.93),this.fill.intensity=.75*(1-Z),this.hemi.intensity=2.35-Y*.25-Z*1.8,this.W.lamp.color.copy(et.l0).lerp(et.l1,Z),this.W.ceil.color.copy(et.c0).lerp(et.c1,Z),this.torch.intensity=Z*46,this.torch.position.set(this.people.boss.px,1.35,this.people.boss.pz);let at=o.yaw+(o.head||0);this.torch.target.position.set(o.x+Math.sin(at)*4,.4,o.z+Math.cos(at)*4);let ct=9+j*9;this.W.clock[0].rotation.z=-(ct%12)*Math.PI/6,this.W.clock[1].rotation.z=-(ct%1)*Math.PI*2;let yt=this.people.boss;this.noise.visible=!a&&!n.demo&&o.noise>.4,this.noise.visible?(this.nr=(this.nr||0)+(o.noise-(this.nr||0))*Math.min(1,t*8),this.noise.scale.setScalar(Math.max(.1,this.nr)),this.noise.position.set(yt.px,.015,yt.pz)):this.nr=0;let Lt=!a&&!n.demo&&e.target;if(this.mark.visible=!!Lt,Lt&&(this.mark.position.set(Lt.x,.02,Lt.z),this.mark.scale.setScalar(1+Math.sin(this.time*7)*.05)),this.meRing.visible=a&&!l,a&&this.meRing.position.set(c.px,.016,c.pz),this.cone){let W=["scold","caught","lecture"].includes(o.st);this.cone.visible=!W&&o.st!=="sit",this.cone.position.set(yt.px,.02,yt.pz),this.cone.rotation.y=o.yaw+o.head,this.cone.material.color.set(e.seen&&e.sus>.05?"#e0523a":"#f2c24b")}let $t=this.M||(this.M=new Ce),K=this.col||(this.col=new Dt);this.parts=this.parts.filter(W=>(W.t-=t)>0),this.parts.slice(0,60).forEach((W,ut)=>{W.vy-=7*t,W.x+=W.vx*t,W.y=Math.max(.02,W.y+W.vy*t),W.z+=W.vz*t,W.y>.03&&(W.r+=W.s*t),$t.position.set(W.x,W.y,W.z),$t.rotation.set(W.r,W.r*.7,0),$t.scale.setScalar(Math.min(1,W.t*3)),$t.updateMatrix(),this.bits.setMatrixAt(ut,$t.matrix),this.bits.setColorAt(ut,K.set(W.c))}),this.bits.count=Math.min(60,this.parts.length),this.bits.instanceMatrix.needsUpdate=!0,this.bits.instanceColor&&(this.bits.instanceColor.needsUpdate=!0),this.r.render(this.scene,v),this.labels(e,n),this.adapt(t)}setFaces(t){for(let e of this.faces)e.p.dispose();if(!this.fs){let e=this.fs=new kr;e.background=new Dt("#e3e8d8");let n=new Qs("#fff4e4",1.7);n.position.set(-1.5,3,3),e.add(new Vr("#ffffff","#e6dccd",2.5),n),this.fcam=new Oe(27,1,.1,10),this.fcam.position.set(0,1.42,2.15),this.fcam.lookAt(0,1.13,0)}this.faces=t.filter(e=>e.cv).map(e=>({...e,x:e.cv.getContext("2d"),p:new ir(e.id,e.look||fs(e.id)),t:0}))}drawFaces(t){if(!this.faces.length)return;if(!this.faces[0].cv.isConnected){this.setFaces([]);return}let e=this.r;for(let n of this.faces){n.t+=t;let s=Math.min(n.cv.width,this.canvas.height,this.canvas.width),r=s/this.dpr;n.p.update(t,{state:"work",sit:!1,x:0,z:0,v:0,yaw:Math.sin(n.t*.9)*.45,...n.e},n.o||{}),this.fs.add(n.p.root),e.setViewport(0,0,r,r),e.setScissor(0,0,r,r),e.setScissorTest(!0),e.render(this.fs,this.fcam),n.p.root.removeFromParent(),n.x.drawImage(this.canvas,0,this.canvas.height-s,s,s,0,0,n.cv.width,n.cv.height)}e.setScissorTest(!1),e.setViewport(0,0,this.w,this.h)}labels(t,e){let n=t.me,s=t.mode==="staff",r=t.boss,o=(l,h,f,u,d,g)=>{let _=this.tags[l],m=!!(f||d),p=this.people[l],b=null;m&&(b=this.screen(p.px,(h.sit?1.5:1.72)+(l==="boss"?.16:0),p.pz),b.ok?g&&g.startsWith("say")&&b.x>0&&b.x<this.w&&(b.x=pe(b.x,70,this.w-70)):b=null);let S=b?1:0;if(_.on!==S&&(_.on=S,_.el.style.display=b?"":"none"),!b)return;_.el.style.transform=`translate(${b.x.toFixed(1)}px,${b.y.toFixed(1)}px)`;let M=(f||"")+(g||"");_.k!==M&&(_.k=M,_.bub.className=`bub ${g||""}`,_.bub.innerHTML=f?f[0]==="!"?`<em>${f.slice(1)}</em>`:te(f):"",_.bub.hidden=!f),_.sn!==d&&(_.sn=d,_.name.hidden=!d);let P=u?Math.round(u*24):0;_.g!==P&&(_.g=P,_.bub.style.setProperty("--p",P/24))};for(let l of t.staff){let h=null,f=0,u="",d=!1,g=Xt(l,n);l.coughT>0?(h="!咳咳",u="say"):l.sayT>0&&l.sayT<=l.sayMax&&!e.demo?(h=`!${l.say}`,u=l.huff>0?"say bad":"say"):l.state==="hide"?(h="!！",u="pop"):l.state==="slack"&&l.kind&&(e.demo?h=l.kind:s?l===n?(h=l.kind,u="me"):g<6&&(h=l.kind,u="dim"):g<9&&(g<1.9||t.exposed(l))&&(h=l.kind,f=Math.min(1,l.aware),u=f>.6?"hot":"")),e.demo||(d=s?l!==n&&g<2.6:l===t.target||g<2.7),l.me&&s&&(d=!1),o(l.id,l,h,f,d,u)}let a=null,c="";s&&!e.demo&&(r.sayT>0&&r.sayT<=r.sayMax?(a=`!${r.say}`,c="say bad"):r.st==="lecture"?(a="!進度呢",c="say bad"):r.st==="stare"?(a="!？",c="pop"):r.st==="call"&&(a="!找你",c="say bad")),o("boss",r,a,0,s&&!e.demo,c)}adapt(t){document.hidden||t>.2||(this.avg=(this.avg||.016)*.97+t*.03,this.avg>.027&&this.dpr>1?(this.slow+=t,this.slow>2.5&&(this.dpr=Math.max(1,this.dpr-.35),this.slow=0,this.avg=.016,this.resize())):this.slow=0)}};var ue,ds,ar,or,od,Ah,ko=0,Bi=0,jr=0,Rh=!0,Me=()=>ue.currentTime;function ps(){if(!ue){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;ue=new i,ds=ue.createGain(),ds.connect(ue.destination),ar=ue.createGain(),ar.gain.value=.55,ar.connect(ds),or=ue.createGain(),or.gain.value=.16,or.connect(ds);let t=ue.createBuffer(1,ue.sampleRate,ue.sampleRate),e=t.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1;od=t,ds.gain.value=Rh?1:0}ue.state==="suspended"&&ue.resume()}var Ch=i=>{Rh=i,ds&&ds.gain.setTargetAtTime(i?1:0,Me(),.02)},cd=i=>{ue&&(i?ue.suspend():ue.resume())};function he(i,t,e,n,s="sine",r=null,o=ar){let a=ue.createOscillator(),c=ue.createGain();a.type=s,a.frequency.setValueAtTime(i,t),r&&a.frequency.exponentialRampToValueAtTime(r,t+e),c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(n,t+.006),c.gain.exponentialRampToValueAtTime(1e-4,t+e),a.connect(c).connect(o),a.start(t),a.stop(t+e+.02)}function In(i,t,e,n,s=1,r="bandpass",o=ar){let a=ue.createBufferSource(),c=ue.createBiquadFilter(),l=ue.createGain();a.buffer=od,a.loop=!0,c.type=r,c.frequency.value=n,c.Q.value=s,l.gain.setValueAtTime(e,i),l.gain.exponentialRampToValueAtTime(1e-4,i+t),a.connect(c).connect(l).connect(o),a.start(i,Math.random()),a.stop(i+t+.02)}var a1={step:(i=1)=>{let t=Me();In(t,.07,.25*i,420+Math.random()*160,1.2),he(110,t,.06,.16*i,"sine",60)},key:(i=1)=>In(Me(),.025,.05*i,2400+Math.random()*1500,2),grab:()=>In(Me(),.14,.2,900,.8),catch:(i=1)=>{let t=Me();he(150,t,.16,.7,"sine",55),In(t,.09,.5,700,.7),[0,4,7,12].forEach((e,n)=>he(523*2**((e+Math.min(i-1,5)*2)/12),t+.07+n*.06,.32,.17,"triangle"))},wrong:()=>{let i=Me();he(210,i,.2,.22,"square",170),he(160,i+.17,.34,.22,"square",105)},alert:(i=1)=>{let t=Me();he(880,t,.09,.14*i,"triangle",1320)},cough:()=>{let i=Me();for(let t of[0,.2])In(i+t,.11,.55,850,1.4),he(230,i+t,.09,.16,"sawtooth",150)},slack:()=>he(520,Me(),.08,.09,"sine",700),hide:()=>he(600,Me(),.07,.07,"sine",380),strike:()=>{let i=Me();he(140,i,.3,.8,"sine",45),In(i,.16,.6,500,.6),[392,370,349,330].forEach((t,e)=>he(t,i+.18+e*.17,e===3?.7:.2,.17,"sawtooth"))},ring:()=>{let i=Me();for(let t=0;t<2;t++)for(let e=0;e<10;e++)he(e%2?1180:960,i+t*.75+e*.045,.045,.12,"square")},dark:()=>{let i=Me();he(200,i,.9,.3,"sawtooth",32),In(i,.06,.5,1800,1)},light:()=>{let i=Me();In(i,.05,.4,2200,1),he(120,i,.4,.12,"sawtooth",240)},tea:()=>{let i=Me();[784,988,1175].forEach((t,e)=>he(t,i+e*.12,.5,.15,"sine"))},bell:()=>{let i=Me();[659,523,587,392].forEach((t,e)=>{he(t,i+e*.42,1.1,.2,"sine"),he(t*2.01,i+e*.42,.6,.05,"sine")})},win:()=>{let i=Me();[523,659,784,1047,784,1047].forEach((t,e)=>he(t,i+e*.12,.35,.18,"triangle"))},lose:()=>{let i=Me();[440,392,349,294].forEach((t,e)=>he(t,i+e*.2,.4,.16,"triangle"))},cue:({k:i,v:t,pan:e})=>{let n=Me(),s=ue.createStereoPanner?ue.createStereoPanner():ue.createGain();if(s.pan&&(s.pan.value=e),s.connect(ar),i==="snack"||i==="dessert")for(let r=0;r<4;r++)In(n+r*.12,.05,.85*t,2600+r%2*900,1.6,"bandpass",s);else if(i==="nap")In(n,.5,.28*t,380,2.2,"bandpass",s),he(92,n,.5,.2*t,"sawtooth",70,s),In(n+.7,.45,.16*t,1100,1.6,"bandpass",s);else if(i==="phone")he(1319,n,.16,.16*t,"sine",null,s),he(1047,n+.13,.3,.16*t,"sine",null,s);else if(i==="coffee")for(let r=0;r<5;r++)he(260+r%3*70,n+r*.09,.07,.16*t,"sine",420,s);else for(let r=0;r<4;r++)he(620-r*40,n+r*.1,.07,.2*t,"triangle",760-r*40,s)},tap:()=>he(660,Me(),.05,.08,"sine",820)},_e=(i,t)=>{ue&&Rh&&ue.state==="running"&&a1[i](t)},o1=[0,null,7,null,3,null,7,10,-2,null,5,null,2,null,5,8],c1=[12,null,null,15,null,19,null,null,10,null,14,null,null,17,null,15,null,12,null,null,7,null,10,null,null,14,null,10,null,null,5,null],Ih=i=>{jr=i};function cr(i){clearInterval(Ah),Ah=null,!(!i||!ue)&&(Bi=Me()+.1,Ah=setInterval(()=>{if(ue.state!=="running")return;Bi<Me()-1&&(Bi=Me()+.05);let t=.235-jr*.045;for(;Bi<Me()+.25;){let e=o1[ko%16],n=c1[ko%32];e!==null&&he(110*2**(e/12),Bi,.24,.6,"triangle",null,or),n!==null&&jr<.7&&he(220*2**(n/12),Bi,.3,.32,"sine",null,or),jr>.3&&In(Bi,.03,.3*jr,6500,1,"highpass",or),ko++,Bi+=t*(ko%2?1.12:.88)}},60))}var Tt=(i,t=document)=>t.querySelector(i),ea=(i,t=document)=>[...t.querySelectorAll(i)],Pn=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),ia=Tt("#hud"),lr=Tt("#screen"),we=Tt("#sheet"),Qr=Tt("#pad"),Oo=Tt("#stick"),zo=document.documentElement,gd=matchMedia("(pointer:coarse)").matches;gd?zo.classList.add("touch"):zo.classList.add("keys");var Mt,st,ta=null,gs="home",Kt=null,cn=!1,xn=0,hr=1,ld=0,Et={sx:0,sy:0,keys:new Set,sneak:!1,shift:!1,grab:!1,hold:null,ctx:!1},h1=[[Nn.x,Nn.mid-Nn.x],[Nn.mid,Nn.x+Nn.w-Nn.mid]];function Fh(i,t="button"){return`<div class="chart">${h1.map(([e,n])=>`<div class="half" style="--w:${n}">${hn.filter(s=>s.chart[0]>=e&&s.chart[0]<e+n).map(s=>{let[r,o,a,c]=s.chart,l=i(s)||{},h=`left:${(r-e)/n*100}%;top:${(o-Nn.y)/Nn.h*100}%;width:${a/n*100}%;height:${c/Nn.h*100}%`,f=s.vacant||s.boss||t!=="button"?"div":"button";return`<${f} class="seat ${s.tall?"tall":""} ${s.vacant?"none":""} ${s.boss?"boss":""} ${l.cls||""}" style="${h}" ${f==="button"?`data-seat="${s.id}" aria-label="${Pn(Cn(s.id))}"`:""}>${s.boss?`<b>${Pn(Cn("boss"))}</b>`:s.id==="-"?"":`<i>${s.id}</i>`}${s.vacant||s.boss?"":`<b>${Pn(us(s.id))}</b>`}${l.html||""}</${f}>`}).join("")}</div>`).join("")}</div>`}var Bo=i=>`<canvas class="face" data-face="${i}" width="220" height="220" aria-hidden="true"></canvas>`,xd=i=>i==="nap"?{o:{pose:"stand",face:"sleep"}}:{e:{state:"slack",kind:i}};function u1(){let i=hs.map(t=>[t.id,Gt.tally[t.id]||0]).filter(t=>t[1]).sort((t,e)=>e[1]-t[1]).slice(0,3);return i.length<3?"":`<div class="rank"><h3>${te("crown")}摸魚榜</h3><div>${i.map(([t,e])=>`<div>${Bo(t)}<b>${Pn(Cn(t))}</b><small>被抓 ${e} 次</small></div>`).join("")}</div></div>`}var hd=()=>`<section class="pay"><h3>${te("cash")}今日薪水排名</h3><ol>${st.payroll().map(({pay:i,ids:t},e)=>`<li${i<bs.day?' class="cut"':""}><div><small>第 ${e+1} 名</small><b>${i} 元</b></div><span>${t.map(n=>`<i class="${us(n)?"":"no"}${n===st.me.id?" me":""}">${Pn(us(n)||n)}</i>`).join("")}</span></li>`).join("")}</ol></section>`,Ho=i=>[0,1,2].map(t=>te("star").replace("<svg",`<svg class="${t<i?"on":""}"`)).join(""),kh={home:()=>`<section class="home"><h1>摸魚辦公室</h1><div class="cells two"><button data-go="boss"><em>抓偷懶</em><b>${Pn(rr("當老闆"))}</b></button><button data-go="staff"><em>偷偷摸魚</em><b>當員工</b></button></div><div class="row"><button class="pill" data-go="roster">${te("users")}名單</button>${Sh()?`<button class="pill" data-act="pass">${te("lock")}輸入密語</button>`:""}<button class="pill" data-act="sound" aria-label="聲音">${te(Gt.sound?"sound":"mute")}</button></div></section>`,boss:()=>Ph("今天星期幾",`<div class="cells days">${Ms.map((i,t)=>{let e=Gt.days[t]||{};return`<button data-day="${t}"><em>${i.n}</em><b>${i.over?"不限":`抓 ${i.goal} 個`}</b><small>${i.note}</small><span class="st">${i.over?e.best?`<small>最多 ${e.best} 個</small>`:"":Ho(e.stars||0)}</span></button>`}).join("")}</div>${u1()}`),staff:()=>Ph("坐哪一格",`<div class="cells seg">${ma.map((i,t)=>`<button data-boss="${t}" class="${t===(Gt.lv||0)?"on":""}" aria-pressed="${t===(Gt.lv||0)}"><b>${Pn(rr(i.n))}</b><small>${i.note}</small><span class="st">${Ho((Gt.bosses[t]||{}).stars||0)}</span></button>`).join("")}</div><div class="scroll">${Fh(i=>({cls:i.id===Gt.seat?"on":""}))}</div><button class="go" data-act="work" ${Gt.seat?"":"disabled"}>${Gt.seat?`${Pn(Cn(Gt.seat))} 上班`:"先選座位"}</button>`),roster:()=>Ph("名單",`<div class="scroll">${Fh(()=>({}))}</div>${Sh()?`<div class="foot"><button class="go" data-act="pass">${te("lock")}輸入密語</button></div>`:""}`,`<button class="pill" data-act="paste">${te("paste")}貼上</button><button class="pill" data-act="copy">${te("copy")}複製</button>`)},Ph=(i,t,e="")=>`<section class="page"><div class="head"><button class="ic" data-act="back" aria-label="返回">${te("back")}</button><h2>${i}</h2>${e}</div><div class="body">${t}</div></section>`;function Hi(i){gs=i;let t=Tt(".scroll",lr)?.scrollLeft;lr.innerHTML=kh[i]?kh[i]():"";let e=Tt(".scroll",lr);if(e){let n=Tt(".seat.on",e);e.scrollLeft=t??(n?n.parentNode.offsetLeft+n.offsetLeft-e.clientWidth/2+n.offsetWidth/2:0)}Mt.setFaces(ea("[data-face]",lr).map(n=>({cv:n,id:n.dataset.face}))),Id()}function fr(i,t){we.innerHTML=`<div class="card ${t?"wide":""}" role="dialog" aria-modal="true">${i}</div>`,we.hidden=!1}var Go=()=>{we.hidden=!0,we.innerHTML=""},yi=i=>{history.pushState({s:i},"",`#${i}`)};function _d(i){yi(i),yd(i)}function yd(i){if(i==="play"){Kt?bd():history.back();return}if(i==="pause"){Kt&&!xn?d1():history.back();return}if(["edit","paste","pass"].includes(i)){history.back();return}Go(),Kt&&f1(),kh[i]||(i="home"),Hi(i)}addEventListener("popstate",i=>{let t=i.state?.s||"home";if(!we.hidden&&t==="roster"){Go(),Hi("roster");return}yd(t)});function vd(i,t,e){Kt={mode:i,level:t,seat:e},xn=0,cn=!1,hr=1,ta=null,Go(),lr.innerHTML="",gs="play",st=new ws({mode:i,level:t,seat:e,favs:No()}),Object.assign(Et,{sneak:!1,shift:!1,grab:!1,hold:null,ctx:!1,sx:0,sy:0}),Et.keys.clear(),Mt.begin(st),ia.hidden=!1,Oh=5,Tt("#lids").className="",Td(!0),_1(),zh(),Vo={},ps(),cr(!0),_e("bell");let n=!Gt.seen[i];Gt.seen[i]=1,Vn(),ms(rr(n?i==="boss"?"從背後靠近，躡腳就不會被聽到":"按住摸魚，老闆來了就放開":`${st.cfg.n}　${st.cfg.note}`),n?4200:2200)}function Md(i,t,e){yi("pause"),yi("play"),vd(i,t,e)}function f1(){Kt=null,cn=!1,xn=0,ia.hidden=!0,cr(!1),Tt("#vig").style.opacity=0,Tt("#lids").className="",Sd()}function d1(){cn=!0,Et.hold=null,Et.ctx=!1,Et.keys.clear(),Et.sx=Et.sy=0,cr(!1),Tt("#lids").className="",fr(`<h2>休息一下</h2><div class="btns"><button class="go" data-act="resume">${te("play")}繼續</button><button class="go alt" data-act="again">${te("again")}重來</button><button class="go alt" data-act="quit">${te("home")}離開</button></div>`)}function bd(){cn=!1,Go(),ps(),cr(!0)}function p1(){var o,a,c,l;let i=st.over,t=Kt.mode==="boss",e=st.cfg;cr(!1);let n,s={};if(t){let h=(o=Gt.days)[a=Kt.level]||(o[a]={}),f=e.over&&st.caught>(h.best||0),u={},d=null;h.best=Math.max(h.best||0,st.caught),h.stars=Math.max(h.stars||0,i.stars);for(let g of st.log)u[g.id]=(u[g.id]||0)+1,Gt.tally[g.id]=(Gt.tally[g.id]||0)+1,(!d||u[g.id]>u[d])&&(d=g.id),g.id===d&&(s=xd(g.kind));Vn(),n=`<h2>${i.why==="hearts"?"冤枉太多人了":e.over?f?"新紀錄":"下班":i.win?"準時下班":"沒抓夠"}</h2>${e.over?"":`<div class="stars">${Ho(i.stars)}</div>`}<div class="nums"><div><b>${st.caught}</b>抓到</div><div><b>${st.wrong}</b>冤枉</div><div><b>${st.score}</b>分數</div></div>${hd()}${d&&u[d]>1?`<div class="king">${Bo(d)}<div><small>今日摸魚王</small><b>${Pn(Cn(d))}</b></div><em>${u[d]} 次</em></div>`:""}${Fh(g=>({html:u[g.id]?`<em>${u[g.id]>1?u[g.id]:"抓"}</em>`:""}),"div")}`}else{let h=(c=Gt.bosses)[l=Kt.level]||(c[l]={});h.stars=Math.max(h.stars||0,i.stars),Vn();let f=Object.entries(st.funBy).sort((u,d)=>d[1]-u[1]).slice(0,4);s=i.win?{o:{pose:"cheer",face:"fun"}}:i.why==="strikes"?{e:{state:"scold"}}:{e:{sweat:1}},n=`${Bo(st.me.id)}<h2>${i.win?"摸魚成功":i.why==="strikes"?"被請去會議室":"今天太認真了"}</h2><div class="stars">${Ho(i.stars)}</div>${hd()}${f.length?`<div class="list">${f.map(([u,d])=>`<div>${te(u)}${Fe[u].n}<b>${Math.round(d)}</b></div>`).join("")}</div>`:""}`}let r=t&&i.win&&!e.over&&Kt.level<Ms.length-1;_e(i.win?"win":"lose"),history.replaceState({s:"result"},"","#result"),fr(`<button class="ic share" data-act="share" aria-label="分享">${te("share")}</button>${n}<div class="btns h">${r?`<button class="go full" data-act="next">${Ms[Kt.level+1].n}</button>`:""}<button class="go ${r?"alt":""}" data-act="again">${te("again")}再一次</button><button class="go alt" data-act="quit">${te("home")}離開</button></div>`,t),Tt(".card",we).classList.toggle("mine",!t),Mt.setFaces(ea("[data-face]",we).map(h=>({cv:h,id:h.dataset.face,...s})))}async function m1(){let i=location.protocol==="https:"?location.origin+location.pathname:"https://graceyiyo-cloud.github.io/moyu-office/",t=st.cfg,e=Kt.mode==="boss"?`我在摸魚辦公室${t.n}抓到 ${st.caught} 個人偷懶，換你試試`:st.over.win?`我在${t.n}眼皮底下摸魚成功，換你試試`:`我摸魚被${t.n}抓到了，換你試試`;try{navigator.share?await navigator.share({text:e,url:i}):(await navigator.clipboard.writeText(`${e}
${i}`),ur("已複製，可以貼到 LINE"))}catch(n){n.name!=="AbortError"&&ur("無法分享")}}function Sd(){st=new ws({mode:"boss",level:0,favs:No()}),ta=new br(st,.7),Mt.fps=!1,Mt.begin(st),Mt.rig.yaw=2.7}var Vo={},ud;function ms(i,t=1800){let e=Tt("#toast");e.textContent=i,e.classList.add("on"),clearTimeout(ud),ud=setTimeout(()=>e.classList.remove("on"),t)}var Oh=-9;function _i(i,t){Gt.seen[i]||st.t<Oh||Tt("#toast").classList.contains("on")||(Oh=st.t+7,Gt.seen[i]=1,Vn(),ms(t,3400))}function wd(i,t=34){let e=Mt.h<520?90:176,n=Mt.h<520?90:Mt.w<Mt.h?250:130,s=(Mt.h-e-n)/2;return{x:Mt.w/2-Math.sin(i)*(Mt.w/2-t),y:e+s-Math.cos(i)*s}}var Ed=i=>je(Math.atan2(i.x-st.me.x,i.z-st.me.z)-Mt.rig.yaw);function g1(i,t){let e=st.byId[i.id],n=Xt(e,st.me),s=Mt.screen(t.px,1.75,t.pz),r=s.ok&&s.x>20&&s.x<Mt.w-20&&s.y>110&&s.y<Mt.h-120,o=Ed(e);if(_e("cue",{k:i.kind,v:pe(1.1-n/10,.12,1),pan:pe(-Math.sin(o),-1,1)*.8}),r&&(n<1.9||st.exposed(e))||ea(".cue").length>2)return;let a=r?{x:pe(s.x,50,Mt.w-50),y:s.y}:wd(o,54),c=document.createElement("div");for(let l=0;l<3;l++)ea(".cue").some(h=>Math.abs(h.offsetLeft-a.x)<104&&Math.abs(h.offsetTop-a.y)<28)&&(a.y+=a.y<Mt.h/2?30:-30);c.className="cue",c.textContent=lu[i.kind],c.style.cssText=`left:${a.x}px;top:${a.y}px;font-size:${Math.round(26-n)}px`,ia.prepend(c),setTimeout(()=>c.remove(),1500),r||_i("cue","聽到聲音了，往那邊找")}function x1(){let i=st.me,t=zo.classList.contains("keys")&&!gd;if(Kt.mode==="boss"){let e=st.staff.find(n=>n.state==="slack"&&Xt(n,i)<7&&st.exposed(n)&&Mt.screen(n.x,1.4,n.z).ok);e&&_i("icon","有圖示就是在偷懶，靠近按抓"),e&&e.aware>.45&&!i.crouch&&_i("ring","圈圈滿了就會收手，試試躡腳"),st.staff.some(n=>(n.state==="print"||n.paper)&&Xt(n,i)<3.5)&&_i("print","去影印的人在做事，不能抓")}else st.sus>.18&&i.state==="slack"&&_i("seen","被看到了，先放開"),i.state==="slack"&&(st.fresh[i.kind]??1)<tn.stale+.08&&_i("stale","同一招膩了，換一個"),st.work<24&&_i("work","工作條快沒了，放開做點事"),st.strikes&&st.boss.st==="stare"&&_i("glare",rr("等老闆走開再摸")),st.t>18&&i.sit&&st.sus<.05&&_i("stand",t?"按方向鍵可以離開座位":"推搖桿可以離開座位")}function _1(){let i=st.cfg;ia.dataset.m=Kt.mode,Tt("#goal").innerHTML=Kt.mode==="staff"?'<div class="meters"><div class="f"><span>摸魚</span><u><s></s></u></div><div class="w"><span>工作</span><u><s></s></u></div></div>':i.over?'<div class="count">抓到<b>0</b>個</div>':`<div class="stamps">${Array.from({length:i.goal},(t,e)=>`<i>${e+1}</i>`).join("")}</div>`,Tt("#eye").innerHTML=te("eye"),Tt("#eye").hidden=!0,Tt("#warn").innerHTML=te("foot")}function zh(){Tt("#lives").innerHTML=Kt.mode==="boss"?[0,1,2].map(i=>te("heart").replace("<svg",`<svg class="${i<st.hearts?"on":""}"`)).join(""):[0,1,2].map(i=>`<i class="slip ${i<st.strikes?"on":""}">${i<st.strikes?"警":""}</i>`).join("")}var na="";function Td(i){let t=Kt.mode==="boss"?"boss":st.me.sit&&!st.ctxOn?"sit":"up";t===na&&!i||(na=t,Qr.className=t==="boss"?"":`staff ${t}`,ia.classList.toggle("sit",t==="sit"),Qr.innerHTML=t==="boss"?`<button class="act" data-k="sneak" aria-pressed="false">${te("foot")}躡腳<kbd>Shift</kbd></button><button class="act big idle" data-k="grab">${te("grab")}抓<kbd>空白鍵</kbd></button>`:t==="sit"?`<div class="acts">${Qe.map((e,n)=>`<button class="act" data-hold="${e}">${te(e)}${{phone:"手機",snack:"零食",shop:"網拍",video:"影片",nap:"睡覺"}[e]}<u><s></s></u><kbd>${n+1}</kbd></button>`).join("")}</div>`:'<button class="act big ctx" data-k="ctx" disabled></button>',Vo.ctx=null)}var Je=(i,t,e)=>{Vo[i]!==t&&(Vo[i]=t,e(t))};function fd(i,t,e,n){let s=document.createElement("div");s.className="seal",s.style.transform=`translate(${e}px,${n}px)`,s.innerHTML=`<b>${i}</b><i>${t}</i><i>薪水 −${bs.cut}</i>`,document.body.append(s),setTimeout(()=>s.remove(),960)}function y1(i,t){let e=st.len,n=1-st.left/Math.max(e,st.left),s=Math.floor((9+n*9)*12)*5;if(Je("t",st.cfg.over?Math.ceil(st.left):s,r=>{Tt("#clock b").textContent=st.cfg.over?`${r} 秒`:`${String(r/60|0).padStart(2,"0")}:${String(r%60).padStart(2,"0")}`}),Je("d",Math.round(n*200),r=>{Tt("#clock s").style.transform=`scaleX(${r/200})`}),Je("late",st.left<12,r=>Tt("#clock").classList.toggle("late",r)),Kt.mode==="boss")Je("n",st.caught,r=>{st.cfg.over?Tt("#goal b").textContent=r:[...Tt(".stamps").children].forEach((o,a)=>{a<r&&!o.classList.contains("on")&&(o.className="on new",o.textContent="抓")})}),Je("tg",!!st.target,r=>Tt("[data-k=grab]").classList.toggle("idle",!r)),Je("sn",Et.sneak||Et.shift,r=>{let o=Tt("[data-k=sneak]");o.classList.toggle("on",r),o.setAttribute("aria-pressed",r)});else{Td();let r=st.fun/st.cfg.goal;Je("f",Math.round(r*300),u=>{Tt(".f s").style.transform=`scaleX(${u/300})`}),Je("w",Math.round(st.work),u=>{Tt(".w s").style.transform=`scaleX(${u/100})`,Tt(".w").classList.toggle("low",u<22)});let o=st.sus;if(Je("e",o>.02||st.boss.st==="stare",u=>{Tt("#eye").hidden=!u}),Je("s",Math.round(o*40),u=>{Tt("#eye").style.setProperty("--p",u/40),Tt("#vig").style.opacity=Math.max(0,u/40-.15)}),na==="sit")for(let u of Qe){let d=Math.round(((st.fresh[u]??1)-tn.stale)/(1-tn.stale)*20);Je(`k${u}`,d,()=>{Tt(`[data-hold=${u}] s`).style.transform=`scaleX(${d/20})`}),Je(`h${u}`,Et.hold===u,g=>Tt(`[data-hold=${u}]`).classList.toggle("down",g))}if(na==="up"){let u=st.ctxOn||st.ctx;Je("ctx",u?u.kind+u.n:"-",()=>{let d=Tt("[data-k=ctx]");d.disabled=!u,d.innerHTML=u?`${te(u.kind)}${u.n}<kbd>空白鍵</kbd>`:te("walk")})}Je("lid",st.me.state==="slack"&&st.me.kind==="nap",u=>{Tt("#lids").className=u?"on":""});let a=st.boss,c=Xt(a,st.me),l=Mt.screen(Mt.people.boss.px,1.2,Mt.people.boss.pz),h=Tt("#warn"),f=c<7.5&&a.st!=="sit"&&!(l.ok&&l.x>0&&l.x<Mt.w&&l.y>0&&l.y<Mt.h);if(Je("wn",f,u=>{h.hidden=!u}),f){let u=wd(Ed(a));h.style.transform=`translate(${u.x}px,${u.y}px) scale(${1.15-c*.05})`,h.style.opacity=pe(1.3-c/8,.35,1)}}}var Lh=i=>{try{navigator.vibrate?.(i)}catch{}};function v1(){for(let i of st.events.splice(0)){if(!Kt)continue;let t=i.id&&Mt.people[i.id],e=t&&Mt.screen(t.px,1.1,t.pz),n=t?pe(1.2-Math.hypot(t.px-st.me.x,t.pz-st.me.z)/9,0,1):1;if(i.t==="catch"&&(_e("catch",i.combo),Lh(45),Mt.burst(t.px,t.pz),Mt.shake=.8,hr=.25,fd(i.combo>1?`連抓 ${i.combo}`:"抓到",`${Pn(Cn(i.id))}　+${i.pts}`,pe(e.x,105,Mt.w-105),pe(e.y,190,Mt.h-220))),i.t==="wrong"&&(_e("wrong"),Lh([30,40,30]),Mt.shake=.5,zh(),ms(`${Cn(i.id)}${i.out?"只是路過":"在認真工作"}`)),i.t==="cue"&&g1(i,t),i.t==="miss"&&_e("grab"),i.t==="alert"&&n>.1&&_e("alert",n),i.t==="cough"&&n>.1&&_e("cough"),i.t==="slack"&&_e("slack"),i.t==="npc"&&(_e("catch",1),ms(`${Cn(i.id)}被抓了，趁現在`)),i.t==="strike"&&(_e("strike"),Lh([80,50,120]),Mt.shake=1.2,Et.hold=null,Et.ctx=!1,zh(),fd("抓到了",i.why==="away"?"打分機找不到人":`警告 ${i.n}／3`,Mt.w/2,Mt.h*.42)),i.t==="call"&&(_e("ring"),ms(rr("工作沒進度，老闆來找你了"),2600)),i.t==="lecture"&&ms("好險，有在位子上"),i.t==="sit"&&(Et.ctx=!1,_e("hide")),i.t==="event"){let s={tea:["下午茶來了","點心收走了"],dark:["停電了","電來了"]}[i.type];ms(s[i.on?0:1],2400),_e(i.type==="dark"?i.on?"dark":"light":"tea")}i.t==="end"&&(xn=1.7,Et.hold=null,Et.ctx=!1,_e("bell"))}}var Dh=0,Uh=0,dd=0;function Ad(i){requestAnimationFrame(Ad);let t=Math.min(.05,(i-ld)/1e3||.016);if(ld=i,Mt.drawFaces(t),cn){document.hidden||Mt.r.render(Mt.scene,Mt.cam);return}let e=0,n=0;if(hr+=(1-hr)*Math.min(1,t*4),ta){st.step(t,ta.input(t)),st.events.length=0,st.over&&(st=new ws({mode:"boss",level:0,favs:No()}),ta=new br(st,.7)),Mt.frame(t,st,{demo:!0});return}if(Kt){if(xn){if((xn-=t)<=0){xn=.001,cn=!0,p1();return}}else{let s=Et.keys,r=Et.sx+(s.has("d")?1:0)-(s.has("a")?1:0),o=Et.sy+(s.has("w")?1:0)-(s.has("s")?1:0),a=Mt.rig.yaw;e=Math.sin(a)*o-Math.cos(a)*r,n=Math.cos(a)*o+Math.sin(a)*r,s.has("q")&&(Mt.rig.yaw+=t*2.2),s.has("e")&&(Mt.rig.yaw-=t*2.2);let c={mx:e,mz:n,sneak:Et.sneak||Et.shift,grab:Et.grab,hold:Et.hold,ctx:Et.ctx};st.step(t*hr,c),Et.grab=!1,v1(),M1(t)}Mt.frame(t,st,{mx:e,mz:n,moving:Math.min(1,Math.hypot(e,n)),zoom:.86+.14*hr,party:xn&&st.over.win&&Kt.mode==="staff"}),Kt&&(y1(),xn||x1())}}function M1(i){let t=st.me,e=st.boss;if(t.v>.4&&(Dh+=t.v*i,Dh>.72&&(Dh=0,_e("step",e.crouch?.12:.55))),Kt.mode==="staff"){let n=Xt(e,t);e.v>.3&&(Uh+=e.v*i,Uh>.7&&(Uh=0,n<9&&_e("step",1.5*(1-n/9)+.1))),Ih(pe(Math.max(st.sus*1.4,n<5&&e.st!=="sit"?.5:0),0,1))}else Ih(st.left<14?.8:st.staff.some(n=>n.aware>.5&&Xt(n,e)<4)?.45:0);(dd-=i)<0&&(dd=.05+Math.random()*.28,_e("key",.5))}function b1(){let i=Mt.canvas,t=new Map,e=0,n=(a,c)=>{let l=c.clientX-a.x,h=c.clientY-a.y,f=Math.hypot(l,h),u=46;f>u&&(a.x+=l*(1-u/f)*.6,a.y+=h*(1-u/f)*.6,l*=u/f,h*=u/f),Et.sx=Math.abs(l)<5?0:l/u,Et.sy=Math.abs(h)<5?0:-h/u,Oo.style.cssText=`left:${a.x-58}px;top:${a.y-58}px;bottom:auto`,Oo.firstChild.style.transform=`translate(${l}px,${h}px)`};i.addEventListener("pointerdown",a=>{if(ps(),!Kt||cn)return;i.setPointerCapture(a.pointerId);let c=a.pointerType!=="mouse"&&a.clientX<innerWidth*.5&&![...t.values()].some(h=>h.k==="s"),l={k:c?"s":"l",x:a.clientX,y:a.clientY};t.set(a.pointerId,l),c&&n(l,a)}),i.addEventListener("pointermove",a=>{let c=t.get(a.pointerId);if(!c)return;if(c.k==="s"){n(c,a);return}let l=Mt.rig,h=[...t.values()].filter(g=>g.k==="l"),f=a.clientX-c.x,u=a.clientY-c.y;if(c.x=a.clientX,c.y=a.clientY,h.length===2){let g=Math.hypot(h[0].x-h[1].x,h[0].y-h[1].y);e&&(l.dist=pe(l.dist*e/g,3,11)),e=g;return}let d=.0058;l.yaw=je(l.yaw-f*d*(Mt.fps?.8:1)),l.pitch=pe(l.pitch+u*d*.7,Mt.fps?.1:.22,1.3),l.look=Mt.time});let s=a=>{let c=t.get(a.pointerId);c&&(t.delete(a.pointerId),e=0,c.k==="s"&&(Et.sx=Et.sy=0,Oo.style.cssText="",Oo.firstChild.style.transform=""))};for(let a of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(a,s);i.addEventListener("wheel",a=>{Kt&&!cn&&(Mt.rig.dist=pe(Mt.rig.dist*(1+Math.sign(a.deltaY)*.09),3,11))},{passive:!0}),addEventListener("contextmenu",a=>{a.target.closest(".field")||a.preventDefault()}),Qr.addEventListener("pointerdown",a=>{let c=a.target.closest(".act");if(!(!c||c.disabled||cn||xn)){if(a.preventDefault(),ps(),c.dataset.k==="sneak"){Et.sneak=!Et.sneak;return}try{c.setPointerCapture(a.pointerId)}catch{}c.classList.add("down"),c.dataset.hold?Et.hold=c.dataset.hold:c.dataset.k==="grab"?Et.grab=!0:Et.ctx=!0}});let r=a=>{let c=a.target.closest?.(".act");c?.classList.remove("down"),c?.dataset.hold&&Et.hold===c.dataset.hold&&(Et.hold=null,_e("hide")),c?.dataset.k==="ctx"&&(Et.ctx=!1)};for(let a of["pointerup","pointercancel","lostpointercapture"])Qr.addEventListener(a,r);addEventListener("pointerup",()=>{!Et.keyCtx&&na==="up"&&!Tt(".act.down",Qr)&&(Et.ctx=!1)});let o={ArrowUp:"w",ArrowDown:"s",ArrowLeft:"a",ArrowRight:"d",KeyW:"w",KeyA:"a",KeyS:"s",KeyD:"d",KeyQ:"q",KeyE:"e"};addEventListener("keydown",a=>{if(a.target.closest?.(".field"))return;if(a.code==="Escape"){gs==="play"&&Kt&&!xn&&!cn?history.back():Kt&&cn&&!st.over?Hh("resume"):(gs!=="home"||!we.hidden)&&history.back();return}if(!Kt||cn||xn)return;if(zo.classList.add("keys"),o[a.code]){Et.keys.add(o[a.code]),a.preventDefault();return}if(a.repeat){a.code==="Space"&&a.preventDefault();return}a.code.startsWith("Shift")&&(Et.shift=!0),a.code==="KeyC"&&(Et.sneak=!Et.sneak),a.code==="KeyV"&&Rd(),a.code==="Space"&&(a.preventDefault(),Kt.mode==="boss"?Et.grab=!0:(Et.ctx=!0,Et.keyCtx=!0));let c=+a.code.replace("Digit","");Kt.mode==="staff"&&c>=1&&c<=5&&(Et.hold=Qe[c-1])}),addEventListener("keyup",a=>{o[a.code]&&Et.keys.delete(o[a.code]),a.code.startsWith("Shift")&&(Et.shift=!1),a.code==="Space"&&(Et.ctx=!1,Et.keyCtx=!1);let c=+a.code.replace("Digit","");c&&Et.hold===Qe[c-1]&&(Et.hold=null,_e("hide"))}),addEventListener("blur",()=>{Et.keys.clear(),Et.shift=!1,Et.hold=null,Et.ctx=!1}),document.addEventListener("visibilitychange",()=>{cd(document.hidden),document.hidden&&Kt&&!cn&&!xn&&(cn=!0,history.back())})}function Rd(){Mt.fps=!Mt.fps;let i=Mt.rig;Mt.fps?(i.pitch=.62,i.yaw=st.me.yaw):i.pitch=i.p0,i.look=Mt.time}var Ee=null;function S1(i){Ee={...fs(i),id:i},yi("edit"),fr(`${Bo(i)}<input class="field" maxlength="8" placeholder="分機 ${i}" value="${Pn(us(i))}" aria-label="分機 ${i} 的姓名"><div class="who" role="group" aria-label="角色"><button data-who="0">女生</button><button data-who="1">男生</button></div><div class="hair"><button class="ic" data-hair="-1" aria-label="上一個髮型">${te("back")}</button><span></span><button class="ic flip" data-hair="1" aria-label="下一個髮型">${te("back")}</button><button class="ic specs" data-specs="1" aria-label="眼鏡">${te("glasses")}</button></div><div class="tones">${yh.map((t,e)=>`<button data-tone="${e}" aria-label="${Kr[e]}" style="--c:${t}"></button>`).join("")}</div><div class="favs"><span>最愛</span>${Qe.map(t=>`<button data-fav="${t}">${te(t)}${Do[t]}</button>`).join("")}</div><button class="go" data-act="done">儲存</button>`),Tt(".card",we).classList.add("edit"),Cd()}function Cd(){let i=(t,e)=>ea(t,we).forEach(n=>{let s=e(n.dataset);n.classList.toggle("on",s),n.setAttribute("aria-pressed",s)});Tt(".hair span",we).textContent=sr[Ee.h],i("[data-who]",t=>t.who==="1"===Ee.m),i("[data-tone]",t=>+t.tone===Ee.c),i("[data-specs]",()=>!!Ee.g),i("[data-fav]",t=>t.fav===Ee.f),Mt.setFaces([{cv:Tt(".face",we),id:Ee.id,look:{...Ee},...xd(Ee.f)}])}function w1(){yi("pass"),fr('<h2>輸入密語</h2><input class="field" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="done" aria-label="密語" aria-describedby="no"><p id="no" role="alert"></p><button class="go" data-act="unlock">解鎖</button>'),Tt(".card",we).classList.add("key");let i=Tt(".field",we);i.oninput=()=>{i.classList.remove("bad"),Tt("#no").textContent=""},i.onkeydown=t=>{t.key==="Enter"&&!t.isComposing&&(t.preventDefault(),Hh("unlock"))},i.focus()}async function E1(){let i=Tt(".field",we),t=Tt(".go",we);if(t.disabled)return;if(!i.value.trim()){i.focus();return}t.disabled=!0;let e=await td(i.value).catch(()=>!1);t.disabled=!1,e?(Kt||Mt.makePeople(),i.isConnected?history.back():Kt||Hi(gs),ur("已顯示姓名")):i.isConnected&&(i.classList.remove("bad"),i.offsetWidth,i.classList.add("bad"),Tt("#no").textContent="密語不對",i.focus(),i.select())}async function Hh(i){if(ps(),_e("tap"),(i==="back"||i==="quit")&&(i==="quit"?history.go(st.over?-2:-1):history.back()),i==="sound"&&(Gt.sound=!Gt.sound,Vn(),Ch(Gt.sound),Hi("home")),i==="work"&&Gt.seat&&Md("staff",Gt.lv||0,Gt.seat),i==="resume"&&(yi("play"),bd()),i==="again"||i==="next"){let t=Kt;history.state?.s==="pause"?yi("play"):history.replaceState({s:"play"},"","#play"),vd(t.mode,t.level+(i==="next"?1:0),t.seat)}if(i==="done"&&(Eh(Ee.id,Tt(".field",we).value,Ee),Mt.addPerson(Ee.id),history.back()),i==="share"&&m1(),i==="pass"&&w1(),i==="unlock"&&E1(),i==="copy"){let t=rd();try{await navigator.clipboard.writeText(t),ur("已複製")}catch{yi("paste"),fr(`<h2>名單</h2><textarea class="field" readonly>${Pn(t)}</textarea>`),Tt(".field",we).select()}}if(i==="paste"&&(yi("paste"),fr('<h2>貼上名單</h2><textarea class="field" placeholder="111 王小明&#10;112 陳小美" aria-label="名單"></textarea><button class="go" data-act="import">套用</button>'),Tt(".field",we).focus()),i==="import"){let t=ad(Tt(".field",we).value);if(!t){Tt(".field",we).focus(),ur("每行一位：分機 空格 姓名");return}Mt.makePeople(),history.back(),ur(`已更新 ${t} 位`)}}var pd;function ur(i){let t=Tt("#note");t||(t=document.createElement("div"),t.id="note",t.setAttribute("role","status"),t.style.cssText="position:fixed;left:50%;bottom:calc(26px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);background:var(--ink);color:var(--paper);padding:9px 18px 10px;border-radius:13px;z-index:9;white-space:nowrap",document.body.append(t)),t.textContent=i,t.hidden=!1,clearTimeout(pd),pd=setTimeout(()=>{t.hidden=!0},2e3)}addEventListener("click",i=>{let t=i.target.closest("button");if(!t)return;let e=t.dataset;e.act?Hh(e.act):e.go?(ps(),_e("tap"),_d(e.go)):e.day?Md("boss",+e.day):e.boss?(Gt.lv=+e.boss,Vn(),Hi("staff")):e.seat?(_e("tap"),gs==="roster"?S1(e.seat):(Gt.seat=e.seat,Vn(),Hi("staff"))):e.who||e.hair||e.tone||e.specs||e.fav?(e.who&&(Ee=wh(Ee.id,Ee,e.who==="1")),e.hair&&(Ee.h=(Ee.h+ +e.hair+_h)%_h),e.tone&&(Ee.c=+e.tone),e.specs&&(Ee.g=!Ee.g),e.fav&&(Ee.f=e.fav),_e("tap"),Cd()):t.id==="bPause"?history.back():t.id==="bView"&&Rd()});var md=Tt('script[src*="?v="]')?.src.split("?v=")[1],Bh=!1;function Id(){if(!(!Bh||gs!=="home"||Kt||!we.hidden)){Bh=!1;try{if(Date.now()-(sessionStorage.moyuRenew||0)<2e4)return;sessionStorage.moyuRenew=Date.now(),location.reload()}catch{}}}async function Nh(){if(!(location.protocol!=="https:"||!md||document.hidden))try{let i=await(await fetch("index.html",{cache:"no-cache"})).text();i.includes("?v=")&&!i.includes(`?v=${md}`)&&(Bh=!0,Id())}catch{}}var T1=()=>new Promise(i=>{if(location.protocol!=="file:"&&!["localhost","127.0.0.1"].includes(location.hostname))return i();let t=document.createElement("script");t.src="roster.local.js",t.onload=()=>{nd(window.MOYU_ROSTER),i()},t.onerror=()=>i(),document.head.append(t)});(async()=>{await T1(),await ed(),Ch(Gt.sound),Tt("#bView").innerHTML=te("view"),Tt("#bPause").innerHTML=te("pause");try{Mt=new Fo}catch{lr.innerHTML='<section class="home"><h1>摸魚辦公室</h1><div class="pill">這個瀏覽器無法顯示 3D，請改用 Chrome</div></section>';return}Sd(),b1();let i=history.state?.s||location.hash.slice(1);history.state?.s&&i!=="home"?["play","result"].includes(i)?history.go(-2):["pause","edit","paste","pass"].includes(i)?history.back():Hi(i):["boss","staff","roster"].includes(i)?(history.replaceState({s:"home"},"","#home"),_d(i)):(history.replaceState({s:"home"},"","#home"),Hi("home")),requestAnimationFrame(Ad),"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("sw.js").catch(()=>{}),Nh(),addEventListener("focus",Nh),document.addEventListener("visibilitychange",Nh),window.__moyu={get sim(){return st},view:Mt,inp:Et,get game(){return Kt}}})();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

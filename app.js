(()=>{var of=Object.defineProperty;var lf=(i,t)=>{for(var e in t)of(i,e,{get:t[e],enumerable:!0})};var xn=["QB","RB","FB","WR","TE","OT","OG","C","EDGE","DT","LB","CB","S","K","P"],br={QB:"Quarterback",RB:"Running back",FB:"Fullback",WR:"Wide receiver",TE:"Tight end",OT:"Tackle",OG:"Guard",C:"Center",EDGE:"Edge rusher",DT:"Defensive tackle",LB:"Linebacker",CB:"Cornerback",S:"Safety",K:"Kicker",P:"Punter"},Et=(i,t,e)=>i<t?t:i>e?e:i,us=class{constructor(t){this.s=t>>>0}r(){let t=this.s=this.s+1831565813>>>0;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}n(){return Math.sqrt(-2*Math.log(this.r()+1e-9))*Math.cos(6.28318*this.r())}i(t,e){return t+Math.floor(this.r()*(e-t+1))}pick(t){return t[Math.floor(this.r()*t.length)]}w(t,e){let n=0;for(let r of t)n+=e(r);let s=this.r()*n;for(let r of t)if(s-=e(r),s<=0)return r;return t[t.length-1]}},On=(i,t)=>{let e=Math.imul(i^2654435769,2654435761)^Math.imul(t+77,1597334677);return e^=e>>>15,e=Math.imul(e,2246822519),e^=e>>>13,(e>>>0)/4294967296},Gh={spd:"Pace",acc:"Acceleration",str:"Strength",agi:"Agility",awr:"Awareness",sta:"Stamina",thp:"Throw power",tas:"Short accuracy",tad:"Deep accuracy",dec:"Decisions",poi:"Pocket poise",cth:"Hands",rte:"Route running",rel:"Release",btk:"Break tackle",elu:"Elusiveness",vis:"Vision",pbk:"Pass block",rbk:"Run block",psr:"Pass rush",rst:"Run stopping",tak:"Tackling",man:"Man coverage",zon:"Zone coverage",bsk:"Ball skills",kpw:"Kick power",kac:"Kick accuracy"},Wl={QB:["thp","tas","tad","dec","poi","awr"],RB:["vis","btk","elu","cth","pbk","awr"],FB:["rbk","pbk","btk","cth","vis","awr"],WR:["rte","cth","rel","elu","bsk","awr"],TE:["cth","rte","rbk","pbk","btk","awr"],OT:["pbk","rbk","awr"],OG:["pbk","rbk","awr"],C:["pbk","rbk","awr"],EDGE:["psr","rst","tak","awr"],DT:["psr","rst","tak","awr"],LB:["tak","rst","zon","man","psr","awr"],CB:["man","zon","bsk","tak","awr"],S:["zon","man","tak","bsk","awr"],K:["kpw","kac"],P:["kpw","kac"]},cf={QB:[66,60,70],RB:[86,64,86],FB:[70,76,66],WR:[89,52,86],TE:[73,72,70],OT:[45,86,50],OG:[45,88,50],C:[47,85,52],EDGE:[75,79,72],DT:[54,89,55],LB:[78,72,74],CB:[90,50,88],S:[86,59,82],K:[55,45,50],P:[56,46,50]},zh={thp:30,tas:30,tad:28,dec:35,poi:35,cth:38,rte:25,rel:25,btk:35,elu:35,vis:35,pbk:28,rbk:32,psr:25,rst:30,tak:30,man:22,zon:25,bsk:28,kpw:20,kac:18,awr:50},Cn={QB:[["Pocket",{thp:4,tas:4,dec:3,poi:4,spd:-12}],["Dual threat",{spd:14,elu:22,btk:14,tas:-4,poi:-2}],["Gunslinger",{thp:9,tad:7,dec:-7}]],RB:[["Power",{btk:9,str:10,spd:-4,elu:-6,cth:-6}],["Elusive",{elu:8,spd:4,acc:4,btk:-6}],["Receiving",{cth:14,rte:20,pbk:6,btk:-5}]],WR:[["Deep threat",{spd:5,rel:3,rte:-4,cth:-3}],["Possession",{cth:6,rte:4,str:6,spd:-5}],["Slot",{rte:5,elu:6,agi:5,str:-8}],["After catch",{elu:10,btk:12,rte:-4}]],TE:[["Receiving",{cth:7,rte:9,spd:5,rbk:-12,pbk:-10}],["Blocking",{rbk:12,pbk:10,cth:-9,rte:-11,spd:-6}],["Complete",{}]],OT:[["Pass protector",{pbk:5,rbk:-5,agi:4}],["Road grader",{rbk:6,pbk:-5,str:4}],["Balanced",{}]],EDGE:[["Speed rusher",{psr:5,spd:5,acc:4,str:-6,rst:-8}],["Power rusher",{psr:2,str:6,rst:3,spd:-4}],["Run defender",{rst:8,tak:4,psr:-8}]],DT:[["Nose",{rst:7,str:5,psr:-10,spd:-5}],["Penetrator",{psr:7,acc:6,rst:-5}],["Balanced",{}]],LB:[["Thumper",{tak:5,rst:7,str:6,man:-10,zon:-6}],["Coverage",{zon:7,man:7,spd:4,rst:-6}],["Blitzer",{psr:16,rst:2,zon:-5,man:-5}]],CB:[["Man cover",{man:5,rel:0,zon:-5,spd:2}],["Zone cover",{zon:6,man:-5,awr:3}],["Ball hawk",{bsk:8,tak:-6}]],S:[["Box",{tak:8,rst:16,str:6,man:-4,zon:-5}],["Free",{zon:6,spd:3,tak:-5}],["Ball hawk",{bsk:9,tak:-5}]]};Cn.OG=Cn.C=Cn.OT;Cn.FB=[["Lead blocker",{}]];Cn.K=Cn.P=[["Specialist",{}]];function Bn(i){if(i._a&&i._o===i.o&&i._g===i.ag)return i._a;let t=i.pos,e={},n=cf[t],s=Cn[t][i.ar%Cn[t].length][1],r=i.o-70,a=0,o=()=>On(i.id,++a)-.5,l=i.f40?Et(99-(i.f40-428)*.55,30,99):n[0]+o()*14+r*.12,c=Math.max(0,i.ag-(t==="QB"?33:29));e.spd=(i.f40?l*.7+n[0]*.3:l)-c*1.3,e.str=n[1]+o()*14+r*.15,e.agi=n[2]+o()*12+r*.15-c,e.acc=e.spd+o()*10,e.sta=78+o()*24-c;for(let h in zh)e[h]=zh[h]+o()*14;for(let h of Wl[t])e[h]=i.o+o()*13;e.awr=i.o*.8+12+Math.min(10,(i.ag-22)*1.2)+o()*8;for(let h in s)e[h]=(e[h]||40)+s[h];for(let h in e)e[h]=Et(Math.round(e[h]),10,99);return Object.defineProperty(i,"_a",{value:e,writable:!0,enumerable:!1,configurable:!0}),Object.defineProperty(i,"_o",{value:i.o,writable:!0,enumerable:!1,configurable:!0}),Object.defineProperty(i,"_g",{value:i.ag,writable:!0,enumerable:!1,configurable:!0}),e}var si={QB:[["Pocket passer",{},["tas","poi","dec"]],["Game manager",{risk:-.5},["dec","awr","tas"]],["Gunslinger",{risk:.6,deep:.5},["thp","tad","poi"]],["Dual threat",{scr:1},["spd","elu","tas"]]],RB:[["Workhorse",{load:.25},["vis","btk","sta"]],["Slasher",{bounce:.5},["spd","elu","vis"]],["Bruiser",{bounce:-.5,pow:4},["btk","str","vis"]],["Receiving back",{tgt:.35},["cth","rte","elu"]]],FB:[["Lead blocker",{},["rbk","str","awr"]]],WR:[["Balanced",{},["rte","cth","spd"]],["Deep threat",{deep:1},["spd","rel","bsk"]],["Possession",{deep:-1,hands:3},["cth","rte","str"]],["Number one",{tgt:.4},["rte","cth","rel"]]],TE:[["Balanced",{},["cth","rbk","rte"]],["Receiving end",{tgt:.3},["cth","rte","spd"]],["Inline blocker",{tgt:-.5,blk:4},["rbk","pbk","str"]]],OT:[["Balanced",{},["pbk","rbk","awr"]],["Pass set first",{pb:3,rb:-4},["pbk","agi","awr"]],["Fire off the ball",{pb:-4,rb:4},["rbk","str","acc"]]],EDGE:[["Balanced",{},["psr","rst","awr"]],["Speed rush",{pr:4,rs:-6,wide:1},["psr","spd","acc"]],["Set the edge",{pr:-4,rs:5,contain:1},["rst","str","tak"]]],DT:[["Balanced",{},["psr","rst","str"]],["Two-gap nose",{pr:-6,rs:6},["rst","str","awr"]],["Penetrate",{pr:5,rs:-4},["psr","acc","agi"]]],LB:[["Balanced",{},["tak","awr","zon"]],["Downhill",{run:.35},["rst","tak","acc"]],["Coverage first",{run:-.35},["zon","man","spd"]]],CB:[["Balanced",{},["man","zon","awr"]],["Press",{press:1},["man","str","acc"]],["Off and read",{press:-1,read:1},["zon","bsk","awr"]],["Gamble",{gam:1},["bsk","spd","acc"]]],S:[["Balanced",{},["zon","tak","awr"]],["Play the box",{box:1},["tak","rst","str"]],["Center field",{box:-1},["zon","spd","bsk"]],["Robber",{gam:1},["bsk","awr","acc"]]],K:[["Kicker",{},["kac","kpw","kac"]]],P:[["Punter",{},["kpw","kac","kpw"]]]};si.OG=si.C=si.OT;var Vh=(i,t)=>{let e=Bn(i),n=si[i.pos][t]?.[2]||[];return n.length?e[n[0]]*.5+e[n[1]]*.3+e[n[2]]*.2:50};var Is=(i,t,e,n,s,r)=>({p:[i,t,e,n,s],gun:r}),Ls={Spread:{per:"11",...Is([-.3,-19],[-1.2,20],[-1.2,-11],[-.8,5.2],[-5.2,2.4],1)},Trips:{per:"11",...Is([-.3,-20],[-1.2,20],[-1.2,13],[-.8,5.4],[-5.2,-2.2],1)},Empty:{per:"11",...Is([-.3,-21],[-1,21],[-1.2,-12],[-1.2,8],[-1.2,14],1)},Singleback:{per:"12",...Is([-.3,-17],[-1.2,17],[-.8,-5.2],[-.8,5.2],[-6.8,0],0)},"I-Form":{per:"21",...Is([-.3,-17],[-1.2,17],[-4.2,0],[-.8,5.2],[-7,0],0)},"Goal line":{per:"22",...Is([-.8,-5.2],[-1.2,14],[-3.8,1],[-.8,5.2],[-6.5,0],0)}},_n=(...i)=>({w:i}),Hi=(...i)=>({w:i,stop:1}),Pa={go:_n([45,0]),seam:_n([8,.5],[45,1.5]),slant:_n([3.5,0],[14,9]),out:_n([10,0],[10.5,-14]),quickout:_n([5,0],[5.5,-12]),in:_n([13,0],[13.5,24]),dig:_n([16,0],[16.5,24]),curl:Hi([12.5,0],[10.5,1.5]),hitch:Hi([6.5,0],[5.5,.5]),post:_n([13,0],[40,11]),corner:_n([12,0],[25,-13]),cross:_n([5,2],[11,34]),drag:_n([2.5,2],[4,32]),flat:_n([1,-3],[3,-14]),comeback:Hi([16,0],[13.5,-3]),wheel:_n([2,-7],[8,-9],[40,-9]),stick:Hi([6,0],[6,-2.5]),over:_n([9,2],[18,32]),check:Hi([3.5,1],[4.5,3]),sit:Hi([4.5,1],[4.5,3]),fade:_n([5,-1.5],[45,-3]),screen:Hi([-2.5,-7],[-2,-10]),bubble:Hi([-1.5,-3.5],[-1,-5]),block:null},ze=(i,t,e,n,s,r={})=>({n:i,f:t,k:"pass",r:e,drop:n,t:s,...r}),ri=(i,t,e,n,s,r={})=>({n:i,f:t,k:"run",gap:e,style:n,t:s,...r}),ai=[ri("Inside zone","Spread",1.2,"zone","in"),ri("Outside zone","Singleback",5.5,"wide","out"),ri("Power","I-Form",3,"gap","in"),ri("Counter","Singleback",-3.2,"gap","in"),ri("Draw","Trips",.3,"draw","in"),ri("Toss","I-Form",8,"wide","out"),ri("Dive","Goal line",1,"gap","short"),ri("QB sneak","Goal line",.4,"sneak","short"),ri("Read option","Spread",1.5,"read","in"),ri("Trap","Singleback",-1,"zone","in"),ze("Slants","Spread",["slant","slant","flat","flat","check"],1.1,"quick"),ze("Stick","Trips",["hitch","fade","flat","stick","check"],1.2,"quick"),ze("Quick outs","Empty",["quickout","quickout","seam","stick","flat"],1.2,"quick"),ze("Hitches","Spread",["hitch","hitch","seam","sit","flat"],1.2,"quick"),ze("Mesh","Trips",["drag","corner","drag","curl","wheel"],1.7,"short"),ze("Curl flat","Spread",["curl","curl","flat","sit","flat"],1.8,"short"),ze("Shallow cross","Spread",["dig","go","drag","curl","flat"],2,"short"),ze("Spacing","Empty",["hitch","hitch","sit","sit","flat"],1.4,"short"),ze("Smash","Spread",["hitch","hitch","corner","corner","check"],2,"medium"),ze("Levels","Trips",["in","drag","sit","flat","check"],2.1,"medium"),ze("Flood","Trips",["post","go","out","flat","check"],2.2,"medium"),ze("Dagger","Spread",["dig","go","seam","drag","flat"],2.4,"medium"),ze("Drive","Singleback",["go","in","drag","corner","check"],2,"medium"),ze("Four verticals","Spread",["fade","fade","seam","seam","check"],2.5,"deep"),ze("Mills","Singleback",["post","dig","block","over","check"],2.6,"deep"),ze("Post wheel","Trips",["go","post","cross","wheel","check"],2.6,"deep"),ze("PA boot","Singleback",["go","comeback","cross","flat","block"],2.4,"medium",{pa:1,boot:1}),ze("PA deep shot","I-Form",["post","go","block","over","block"],2.8,"deep",{pa:1}),ze("PA crossers","I-Form",["over","post","flat","cross","block"],2.3,"medium",{pa:1}),ze("PA goal line","Goal line",["corner","fade","flat","drag","block"],1.7,"short",{pa:1}),ze("RB screen","Trips",["go","go","block","block","screen"],1.5,"screen",{scr:1}),ze("Bubble screen","Spread",["slant","block","bubble","block","check"],.6,"screen",{scr:1}),ze("Hail Mary","Trips",["go","go","go","go","check"],3.4,"hail")],Ds=Object.fromEntries(ai.map((i,t)=>[i.n,t])),Ns={"4-3":["EDGE","DT","DT","EDGE","LB","LB","LB","CB","CB","S","S"],"3-4":["EDGE","DT","DT","DT","EDGE","LB","LB","CB","CB","S","S"],Nickel:["EDGE","DT","DT","EDGE","LB","LB","CB","CB","CB","S","S"],Dime:["EDGE","DT","DT","EDGE","LB","CB","CB","CB","CB","S","S"],"Goal line":["EDGE","DT","DT","DT","EDGE","LB","LB","LB","CB","CB","S"]},Hh=["Cover 1","Cover 2","Cover 3","Cover 4","2-Man","Tampa 2","Cover 0"],Wh=["None","Linebacker","Nickel","Safety","All out"];var $e=.1,ge=53.33,hf={11:["WR","WR","WR","TE","RB"],12:["WR","WR","TE","TE","RB"],21:["WR","WR","FB","TE","RB"],22:["TE","WR","FB","TE","RB"]},uf=i=>6.5+i*.03,df=i=>5+i*.045,$l=i=>hf[Ls[i].per],jt={stance:0,run:1,block:2,throw:3,catch:4,tackle:5,down:6,cele:7,idle:8,drop:9,kick:10};function Xl(i){let t=i.rng,e=i.play,n=Ls[e.f],s=i.x0,r=i.by??ge/2,a=e.flip?-1:1,o=22,l=[],c=new Float32Array(o),h=new Float32Array(o),u=new Float32Array(o),d=new Float32Array(o),f=new Uint8Array(o),g=new Int8Array(o).fill(-1),y=new Float32Array(o),m=new Float32Array(o),x=[...i.off,...i.def],b=x.map(Bn),w=x.map($=>i.eff($)),T=x.map($=>.86+.14*Et(($.e??100)/85,0,1)),R=b.map(($,ut)=>uf($.spd)*T[ut]*(i.wet?.97:1)),S=b.map(($,ut)=>df(($.acc+$.agi)/2)*T[ut]*(i.wet?.93:1)),p=$=>($<11?i.om:i.dm)||0,v=($,ut)=>(70+(b[$][ut]-70)*.72)*T[$]+p($),I=($,ut,Lt)=>{c[$]=ut,h[$]=Et(Lt,1.2,ge-1.2)},P=!n.gun;I(0,s-(P?1.4:5.2),r),[-3.3,-1.65,0,1.65,3.3].forEach(($,ut)=>I(1+ut,s-(ut===2?.6:1),r+$*a*a)),n.p.forEach(($,ut)=>I(6+ut,s+$[0],r+$[1]*a));let z=e.k==="pass"?e.r:null,V=$=>h[$]<r?1:-1,F=Ns[i.dc.front],L=[],X=new Set,K=11,Y=0,W=[],H=[],j=[],dt=[];F.forEach(($,ut)=>{let Lt=K+ut;$==="EDGE"||$==="DT"?dt.push(Lt):$==="LB"?W.push(Lt):$==="CB"?H.push(Lt):j.push(Lt)});let Z=dt.length;dt.forEach(($,ut)=>{let Lt=w[$].wide?1.2:0,A=(Z===4?[-5,-1.4,1.7,5]:[-6,-3,0,3,6])[ut];I($,s+1,r+A+Math.sign(A)*(Math.abs(A)>4?Lt:0))});let Ft=i.dc.front==="3-4"?1:0;W.forEach(($,ut)=>I($,s+4.3,r+(W.length===3?[-5.5,0,5.5]:W.length===2?[-3.2,3.2]:[0])[ut]));let tt=[6,7,8,9,10].slice().sort(($,ut)=>Math.abs(h[ut]-r)-Math.abs(h[$]-r)),bt=$=>i.dc.press+(w[$].press||0)*.4>.5,Nt=[6,7];H.forEach(($,ut)=>{let Lt=ut<2?Nt[ut]:ut===2?8:9,A=bt($);I($,s+(A?1.6:6),h[Lt]+V(Lt)*.5)});let Gt=i.dc.cov==="Cover 1"||i.dc.cov==="Cover 3"||i.dc.cov==="Cover 0";j.forEach(($,ut)=>{let Lt=w[$].box||0;ut===0&&(Gt||Lt>0)||i.dc.front==="Goal line"?I($,s+(6.5-Lt),r+(Gt?6:9)):I($,s+13-Lt*1.5,Gt?r:r+(ut?-10:10))});let St=i.dc.blitz,qt=[];St==="Linebacker"&&W.length&&qt.push(W[t.i(0,W.length-1)]),St==="Nickel"&&qt.push(H[2]??W[W.length-1]),St==="Safety"&&qt.push(j[0]),St==="All out"&&qt.push(...W.slice(0,2),j[0]),qt.forEach($=>X.add($));let Ue=[...dt],Vt=-1;Ft&&Z===5&&(Vt=dt[t.r()<.5?0:4],Ue.splice(Ue.indexOf(Vt),1));let ae={},Ce={},ce=[...H,...j,...W,...Vt>=0?[Vt]:[]].filter($=>!X.has($)),we=i.dc.cov,ke=["Cover 1","2-Man","Cover 0"].includes(we),ln=($,ut,Lt,A)=>{ae[$]={z:1,x:s+ut,y:Lt,deep:A}};if(ke){let $=we==="Cover 1"?1:we==="2-Man"?2:0,ut=j.filter(lt=>!X.has(lt)).slice(-$||99).slice(0,$);ut.forEach((lt,Q)=>ln(lt,we==="Cover 1"?21:16,we==="Cover 1"?ge/2:Q?14:39,1));let Lt=ce.filter(lt=>!ut.includes(lt)),A=[...tt],it=[...H.filter(lt=>Lt.includes(lt)),...j.filter(lt=>Lt.includes(lt)),...W.filter(lt=>Lt.includes(lt)),Vt].filter(lt=>Lt.includes(lt));[6,7,8,9,10].forEach(lt=>{let Q=-1,_=1e9;for(let E of it)if(!ae[E]){let k=Math.abs(h[E]-h[lt])+(W.includes(E)&&lt<9?9:0)+(H.includes(E)&&lt>8?5:0);k<_&&(_=k,Q=E)}Q>=0&&(ae[Q]={m:lt},Ce[lt]=Q)}),it.forEach(lt=>{ae[lt]||ln(lt,6,r+(h[lt]<r?-4:4))})}else{let $,ut;we==="Cover 3"?($=[[17,8.5],[17,ge-8.5],[18,ge/2]],ut=[[7,20],[7,33],[6,8],[6,45],[8,26.6]]):we==="Cover 4"?($=[[14,7],[14,ge-7],[13,19.5],[13,33.8]],ut=[[7,26.6],[6,12],[6,41],[8,20]]):($=[[16,39],[16,14]],ut=[[5,5.5],[5,ge-5.5],[9,18],[9,35],we==="Tampa 2"?[15,26.6]:[9,26.6],[6,12]]);let Lt=[...ce],A=(it,lt,Q,_)=>{let E=-1,k=1e9;for(let G of Lt){let U=Math.abs(h[G]-lt)+Math.abs(c[G]-s-it)*.6+(Q.includes(G)?0:14);U<k&&(k=U,E=G)}E>=0&&(Lt.splice(Lt.indexOf(E),1),ln(E,it,lt,_))};$.forEach(it=>A(it[0],it[1],we==="Cover 3"?it[1]===ge/2?j:H:we==="Cover 4"&&(it[1]<10||it[1]>43)?H:j,1)),ut.forEach(it=>Lt.length&&A(it[0],it[1],[...W,...H],0)),Lt.forEach(it=>ln(it,8,r))}let me=[...Ue,...X],Sn=[],Ye=[],Oe={x:c[0],y:h[0],z:1},Wt=0,oe="pre",N=0,He=null,It=null,De=0,xt=null,Xe=!1,$t=1,Zt=null,C=null,M=()=>{let $=new Int16Array(o*2);for(let ut=0;ut<o;ut++)$[ut*2]=c[ut]*100,$[ut*2+1]=h[ut]*100;Sn.push([$,f.slice()]),Ye.push([Oe.x,Oe.y,Oe.z,Wt])};M();for(let $=0;$<4;$++)M();let B=($,ut,Lt,A=1)=>{if(y[$]>0){y[$]-=$e,u[$]*=.6,d[$]*=.6,c[$]+=u[$]*$e,h[$]+=d[$]*$e;return}let it=ut-c[$],lt=Lt-h[$],Q=Math.hypot(it,lt)||1e-6,_=Math.min(R[$]*A,Q*3.2),E=it/Q*_-u[$],k=lt/Q*_-d[$],G=Math.hypot(E,k),U=S[$]*$e*1.6;G>U&&(E*=U/G,k*=U/G),u[$]+=E,d[$]+=k,c[$]+=u[$]*$e,h[$]+=d[$]*$e,f[$]!==jt.block&&(f[$]=jt.run)},ot=($,ut)=>Math.hypot(c[$]-c[ut],h[$]-h[ut]),et=new Int8Array(o).fill(-1),ht=e.k==="run",_t=[1,2,3,4,5];ht?[6,7,8,9].forEach($=>_t.push($)):[8,9,10].forEach($=>{(!z[$-6]||z[$-6]==="block")&&_t.push($)});let rt=r+(e.gap||0)*a;{let $=ht?[...me,...W.filter(A=>!X.has(A)),...H,...j].filter(A=>A!==Vt||1):[...me],ut={},Lt=[..._t].sort((A,it)=>ht?(A>5)-(it>5):0);for(let A of[...me].filter(it=>c[it]<s+7).sort((it,lt)=>Math.abs(h[lt]-r)-Math.abs(h[it]-r))){let it=-1,lt=ht?4.6:7.5;for(let Q of _t){if(et[Q]>=0||Q===6&&c[6]<s-3)continue;let _=Math.abs(h[A]-h[Q])+(Q>5&&!ht?2.2:0)+(c[Q]<s-3?2:0);_<lt&&(lt=_,it=Q)}it>=0&&(et[it]=A,ut[A]=1)}for(let A of ht?Lt:_t){if(et[A]>=0)continue;let it=-1,lt=1e9;for(let Q of $){if(ut[Q])continue;let _=Math.abs(h[Q]-h[A])+Math.abs(c[Q]-c[A])*(ht?.55:.2)+(ht?Math.abs(h[Q]-rt)*.12:0);_<lt&&(lt=_,it=Q)}it>=0&&(ht||lt<7.5)&&(et[A]=it,ut[it]=1)}if(e.scr){for(let A of _t)if(A>5&&A<10){let it=-1,lt=14;for(let Q of[...H,...j,...W])if(!ut[Q]){let _=ot(A,Q);_<lt&&(lt=_,it=Q)}it>=0&&(et[A]>=0&&(ut[et[A]]=0),et[A]=it,ut[it]=1)}}if(!ht){for(let A of _t)if(et[A]<0){let it=-1,lt=1e9;for(let Q of me){let _=Math.abs(h[Q]-h[A])-b[Q].psr*.02;_<lt&&(lt=_,it=Q)}et[A]=it}}}let st=new Int8Array(o),vt={};z&&[6,7,8,9,10].forEach($=>{let ut=Pa[z[$-6]];if(!ut||et[$]>=0)return;let Lt=V($),A=(w[$].deep||0)*.6*(ut.w[0][0]>4?1:0);vt[$]={w:ut.w.map(it=>[Math.max(-3,it[0]+A)+s,Et(h[$]+it[1]*Lt,2,ge-2)]),stop:ut.stop,hold:0},e.f!=="Empty"&&$===10&&(vt[$].hold=.5)});let Dt=e.scr,D=e.t==="hail";for(let $ of H){let ut=ae[$]?.m;if(ut&&vt[ut]&&bt($)){let Lt=(v($,"man")+v($,"str")*.5-v(ut,"rel")-v(ut,"str")*.5)/60;vt[ut].hold+=Et(.22+Lt*.4+t.n()*.15,0,.9),t.r()<.18-Lt*.2&&(y[$]=.35)}}let nt=[],pt=$=>Et(.42-(b[$].awr-60)*.006,.15,.6),yt=e.drop+(P?.25:0)+(e.pa?.3:0),Tt=s-(P?e.t==="quick"?4.5:7:e.t==="quick"?6:7.6),Rt=e.boot?1:0,Xt=(v(0,"dec")+v(0,"awr"))/2,ft=yt-.15,ne=0,Ot=!1,At=-1,te=0,We=(w[0].risk||0)+(i.ot.risk||0),cn=[6,7,8,9,10].filter($=>vt[$]),Ai=ht?e.style==="sneak"?.1:e.style==="draw"?.9:P?.65:.4:99,ls=!1;e.style==="read"&&(ls=t.r()<.12+Math.max(0,b[0].spd-68)*.013+(w[0].scr?.08:0));let vr=e.pa?.3+.3*(1-Xt/150):e.style==="draw"?.5:0,Aa=($,ut)=>{let Lt=g[$];g[$]=-1;for(let A=0;A<o;A++)g[A]===$&&(g[A]=-1);f[$]=jt.run,Lt>=0&&(et[Lt]=-1,y[Lt]=.35,f[Lt]=jt.run,g[Lt]=-1)},Ea=($,ut)=>{let Lt=vt[$];if(!Lt)return[c[$]+u[$]*ut,h[$]+d[$]*ut];let A=c[$],it=h[$],lt=st[$],Q=R[$]*.93*ut;for(;lt<Lt.w.length&&Q>0;){let _=Lt.w[lt][0]-A,E=Lt.w[lt][1]-it,k=Math.hypot(_,E);k>Q?(A+=_/k*Q,it+=E/k*Q,Q=0):(A=Lt.w[lt][0],it=Lt.w[lt][1],Q-=k+(lt<Lt.w.length-1?1.3:0),lt++)}return lt>=Lt.w.length&&!Lt.stop&&(A+=u[$]*Q/R[$],it+=d[$]*Q/R[$]),[A,it]},Ei=()=>19+v(0,"thp")*.075,Mr=$=>{let ut=.4,Lt,A;for(let _=0;_<3;_++){[Lt,A]=Ea($,ut);let E=Math.hypot(Lt-c[0],A-h[0]);ut=E/(Ei()*(E>22?.86:E<9?.85:1))+.12}let it=Math.hypot(Lt-c[0],A-h[0]);if(Lt>109||A<1||A>ge-1)return null;let lt=9,Q=9;for(let _=K;_<o;_++){if(g[_]>=0&&_!==Vt)continue;let E=Math.hypot(c[_]+u[_]*.25-Lt,h[_]+d[_]*.25-A)-Math.max(0,ut-.42)*R[_]*.8;if(E<Q&&(lt=Math.min(lt,E),Q=E),it>8){let k=((c[_]-c[0])*(Lt-c[0])+(h[_]-h[0])*(A-h[0]))/(it*it);if(k>.25&&k<.8){let G=Math.hypot(c[0]+k*(Lt-c[0])-c[_],h[0]+k*(A-h[0])-h[_]),U=it>24?4:0;G<1.7&&!U&&(lt-=1.8-G)}}}return{i:$,fx:Lt,fy:A,ft:ut,d:it,mg:lt}},Rs=($,ut)=>{let Lt=te>0?1:0,A=$.d<14?v(0,"tas"):v(0,"tad")*.75+v(0,"tas")*.25,it=(.2+$.d*.025+Math.max(0,$.d-13)*.036)*(1.55-A/125)*(1+Lt*(.75-v(0,"poi")/190))*(i.wind?1+i.wind*.012*($.d>15):1)*(Math.hypot(u[0],d[0])>3.5?1.2:1);ut&&(it=0);let lt=$.fx+t.n()*it,Q=$.fy+t.n()*it*.8;He={x:c[0],y:h[0],tx:lt,ty:Q,t:0,T:$.ft,d:$.d,to:$.i,away:ut},xt={to:$.i,air:lt-s,mg:$.mg,pr:Lt,t:N},f[0]=jt.throw,Wt=-1,oe="air",l.push([N,"throw",$.i,ut?1:0])},Ri=($,ut)=>{oe==="air"&&(u[$]*=ut>0?He.d>18?.4:.45:.3,d[$]*=.5),Wt=$,$t=ut,oe="run",Zt=c[$]},Cs=()=>h[Wt]<=.3||h[Wt]>=ge-.3,Ra=170;for(let $=0;$<Ra&&!It;$++){N+=$e,nt.push([c.slice(),h.slice()]);let ut=oe;oe==="pre"&&(oe="drop");let Lt=N;for(let A of _t){let it=et[A];if(it<0){if(oe==="run"&&$t>0){let Q=-1,_=9;for(let E=K;E<o;E++)if(g[E]<0&&y[E]<=0){let k=ot(A,E)+Math.hypot(c[E]-c[Wt],h[E]-h[Wt])*.3;k<_&&(_=k,Q=E)}Q>=0&&_<7?ot(A,Q)<1.1&&t.r()<.4?(et[A]=Q,g[Q]=A,g[A]=Q,f[A]=f[Q]=jt.block):B(A,c[Q],h[Q],.9):B(A,c[A]+4,h[A],.6)}else oe==="run"&&$t<0?B(A,c[Wt]-3,h[Wt]):oe!=="run"&&A<6?B(A,s-2.6,h[A],.3):B(A,c[A]+1,h[A],.4);continue}if(g[A]===it){f[A]=f[it]=jt.block;continue}if(ot(A,it)<1.25&&y[A]<=0&&y[it]<=0){g[A]=it,g[it]<0&&(g[it]=A);continue}if(ht){let Q=c[it]-.4,_=h[it];B(A,Q,_,.92)}else Dt&&A>5&&A<10?B(A,c[it]-.6,h[it],.8):B(A,Math.min(s-1.6,(c[it]+c[0]*.35)/1.35),(h[it]*2+h[0])/3+(h[A]-h[0])*.12,.75)}for(let A=K;A<o;A++){let it=g[A];if(it<0||g[it]!==A&&g[A]<0)continue;let lt=0;for(let _ of _t)g[_]===A&&lt++;if(!lt){g[A]=-1;continue}let Q;if(ht||oe==="run"){let _=v(A,"rst")*.7+v(A,"str")*.3+(w[A].rs||0)-(v(it,"rbk")*.7+v(it,"str")*.3+(w[it].rb||0)+(w[it].blk||0));Q=(A>=K+Z?.044:.0165)*Math.exp(_/26)*(lt>1?.45:1)*(e.style==="wide"?1.7:e.style==="gap"?1.35:1)*(e.style==="draw"&&N<Ai?.35:1),Wt>=0&&ot(A,Wt)<2.2&&(Q*=2.4);let E=Et(-_*.032+(P?.5:1.35),-1,2)*$e;c[A]+=E,c[it]+=E;let k=e.style==="wide"?Math.sign(e.gap*a)*.8*$e:0;h[it]+=k,h[A]+=k}else{let _=v(A,"psr")*.75+v(A,"acc")*.15+v(A,"str")*.1+(w[A].pr||0)-(v(it,"pbk")*.8+v(it,"str")*.1+v(it,"awr")*.1+(w[it].pb||0)+(w[it].blk||0));Q=(it>5?.028:.0122)*Math.exp(Et(_,-30,24)/30)*(lt>1?.38:1)*(N<.7?.35:1)*(Dt?1.5:1);let E=Et(.55+_*.018,.1,1.3)*$e,k=c[0]-c[A],G=h[0]-h[A],U=Math.hypot(k,G)||1,at=Math.abs(h[A]-r)>3.5?.6:1;for(let ct of _t)g[ct]===A&&(c[ct]+=k/U*E,h[ct]+=G/U*E*at);c[A]+=k/U*E,h[A]+=G/U*E*at}t.r()<Q&&(Aa(A,it),!ht&&oe==="drop"&&l.push([N,"beat",A,it]))}if(oe==="drop")if(ht)if(e.style==="sneak")B(0,s+4,r+.3),N>.15&&Ri(0,1);else{B(0,s-(P?4:5.4),r+(e.style==="wide"?1.4:.8)*Math.sign(e.gap*a||1),.6);let A=10;if(B(A,c[0]-.3,h[0]+.3,N<.2?.5:.9),N>=Ai&&(ot(0,A)<1.8||N>Ai+.6)){if(Xe=!0,ls)Ri(0,1),l.push([N,"keep",0]);else if(Ri(A,1),l.push([N,"hand",A]),i.dbg){let it="";for(let lt of me)it+=x[lt].pos+" x"+(c[lt]-s).toFixed(1)+" y"+(h[lt]-r).toFixed(1)+" eng"+g[lt]+" asgBy"+_t.filter(Q=>et[Q]===lt)+"; ";console.log(it)}}}else{f[0]=jt.drop;let A=[];for(let E of me)g[E]<0&&A.push([ot(E,0),E]);A.sort((E,k)=>E[0]-k[0]);let it=A[0]?A[0][0]:9,lt=0;for(let E of me)ot(E,0)<2.6&&lt++;te=it<3.3||lt>1?te+$e:0;let Q=e.boot?s-6.5:Tt,_=e.boot?r+9*a*Math.min(1,N/2):r;if(Ot){let E=s+8,k=h[0]+(h[0]<r?-3:3);B(0,E,k,1),c[0]>s-.5&&(Ri(0,1),l.push([N,"scramble",0]))}else if(it<3.5&&N>.9){let E=A[0][1],k=(b[0].agi+b[0].spd)/2,G=c[0]-c[E],U=h[0]-h[E],at=it||1;B(0,c[0]+G/at*2+.8,h[0]+U/at*3,.45+k*.003)}else B(0,Q,_,N<yt?.62:.28);if(it<1.15){let E=A[0][1],k=Et(.5+(v(E,"tak")-(b[0].agi*.5+b[0].btk*.3+b[0].spd*.2))/130,.25,.88);m[E]<=0&&(t.r()<k?(At=E,It={t:"sack"},f[E]=jt.tackle,f[0]=jt.down):(m[E]=1,y[E]=.7,f[E]=jt.tackle))}if(!It&&!Ot&&N>=ft){ft+=.28-(Xt-60)*.0015,ne++;let k=cn.map((U,at)=>{let ct=Mr(U);if(!ct||Dt&&z[U-6]!=="screen"&&z[U-6]!=="bubble")return null;let mt=at<=ne?0:1.1,Mt=t.n()*(1.5-Xt/90)*.8,kt=ct.mg+Mt,zt=1/(1+Math.exp(-(kt*1.15+.55)))*(1-Math.max(0,ct.d-9)*.0165),Yt=Et(ct.fx-s,-4,24)+4.2+(kt>4?3.5:0),Pt=i.togo||10,se=(i.down===3&&ct.fx-s>=Pt?3:0)+(i.down===4?ct.fx-s>=Pt?14:-8:0),Te=1+(i.ot.deep||0)*(ct.d>16?.26:-.12)+(w[0].deep||0)*(ct.d>16?.25:0);return{...ct,v:zt*(Yt*Te+se)*(1+(w[U].tgt||0)*.35+(v(U,"cth")-70)*.004)-(1-zt)*(kt<.6?5.2-We*2.4:1.4)-mt}}).filter(Boolean).sort((U,at)=>at.v-U.v)[0],G=Dt?-9:D?N>3.2?-50:50:5.6-ne*.33+(te>0?-1.9:0)-(N>3.4?1.8:0)-(N>4.2?3:0)-(i.ot.quick||0)*.8;if(k&&k.v>G&&it>1.2)Rs(k);else if(te>.15||N>4){let U=(b[0].spd-50)*.011+(w[0].scr?.16:0);t.r()<U*(N>2?1:.4)*.55&&c[0]<s?Ot=!0:it<2.4&&t.r()<.32+Xt*.003&&N>1.6&&i.down<4?Rs({i:k?k.i:cn[0]??6,fx:s+4,fy:h[0]<r?-3:ge+3,ft:1,d:20,mg:9},!0):k&&N>5.2&&Rs(k)}}}for(let A of[6,7,8,9,10]){let it=vt[A];if(!(!it||A===Wt)){if(oe==="run"&&Wt<11){let lt=-1,Q=8;for(let _=K;_<o;_++)if(g[_]<0){let E=ot(A,_);E<Q&&(Q=E,lt=_)}lt>=0?Q<1.1&&g[A]<0&&y[lt]<=0&&t.r()<.3?(g[lt]=A,g[A]=lt,et[A]=lt,_t.includes(A)||_t.push(A)):g[A]<0&&B(A,c[lt],h[lt],.85):B(A,c[A]+5*$t,h[A],.7);continue}if(oe==="run"){B(A,c[Wt]-1.5,h[Wt]);continue}if(He&&He.to===A&&!He.away){B(A,He.tx,He.ty,1.04);continue}if(it.hold>0){it.hold-=$e,B(A,c[A]+.3,h[A],.25);continue}if(st[A]<it.w.length){let lt=it.w[st[A]],Q=Math.hypot(lt[0]-c[A],lt[1]-h[A]),_=st[A]===it.w.length-1;if(Q<(_?.5:1.1)){if(st[A]++,!_){let E=.72+v(A,"rte")*.0026;u[A]*=E,d[A]*=E}}else{let E=(lt[0]-c[A])/Q,k=(lt[1]-h[A])/Q,G=_&&it.stop?Q:6;B(A,c[A]+E*G,h[A]+k*G)}}else it.stop?B(A,c[A]-.2,h[A]+(oe==="drop"&&N>3.5?Math.sin(A+N)*2:0),.35):B(A,c[A]+u[A],Et(h[A]+d[A],2,ge-2))}}oe!=="drop"&&Wt!==0&&(f[0]=f[0]===jt.throw&&xt&&N-xt.t<.5?jt.throw:jt.idle,Wt>=11&&B(0,c[Wt]-3,h[Wt],.9)),oe!=="drop"&&ht&&Wt!==10&&!_t.includes(10)&&B(10,c[10]+3,h[10]+2,.6);for(let A=K;A<o;A++){if(m[A]>0&&(m[A]-=$e),g[A]>=0||A===Wt)continue;let it=pt(A);if(oe==="run"){if(Wt>=11){let ct=-1,mt=7;for(let Mt=0;Mt<11;Mt++){let kt=ot(A,Mt);kt<mt&&(mt=kt,ct=Mt)}ct>=0&&mt>1?B(A,c[ct],h[ct],.8):B(A,c[A]-3,h[A],.6),ct>=0&&mt<1.2&&t.r()<.12&&(y[ct]=.5);continue}let Q=R[A],_=ot(A,Wt),E=Et(_/(Q+3),0,1.6),k=c[Wt]+u[Wt]*E,G=h[Wt]+d[Wt]*E;ae[A]?.deep&&c[Wt]<c[A]-7&&(k=Math.max(k,c[A]-5),G=(G+h[A])/2);let at=ht?Ai+it+(j.includes(A)?.3:.08)-(w[A].run||0)*.35+vr*0:0;if(ht&&N<at&&!me.includes(A)){B(A,c[A]-.3,h[A],.3);continue}w[A].contain&&c[Wt]<s+1&&Math.abs(h[Wt]-r)<4&&(k=s-1,G=r+Math.sign(h[A]-r)*5),B(A,k,G);continue}if(oe==="air"){let Q=He,_=Q.T-Q.t;if(N-xt.t>it*.8&&!Q.away&&Math.hypot(Q.tx-c[A],Q.ty-h[A])<R[A]*(_+.5)+2.5){B(A,Q.tx,Q.ty,1);continue}if(ae[A]?.m===Q.to){B(A,c[Q.to]+u[Q.to]*.2,h[Q.to]+d[Q.to]*.2,1);continue}if(ae[A]?.m){let k=ae[A].m;B(A,c[k],h[k],.8)}else B(A,Q.tx,Q.ty,.7);continue}if(me.includes(A)){let Q=ht?N<Ai:!1;w[A].contain&&!ht&&Math.abs(h[A]-h[0])<3&&c[A]>c[0]+2?B(A,c[0]+1,h[0]+Math.sign(h[A]-r)*2.5):_t.some(_=>et[_]===A&&g[_]!==A&&ot(_,A)<4)?B(A,c[0]+(c[A]-c[0])*.3,h[A]*.8+h[0]*.2,.7):B(A,c[0],h[0],1);continue}let lt=ae[A];if(vr&&N<vr+.35&&(W.includes(A)||lt?.deep&&t.r()<.5)&&N>.2){B(A,c[A]-1.5,h[A],.5+(w[A].run||0)*.4);continue}if(ht&&N<Ai+.2){B(A,c[A]+(lt?.deep?.8:0),h[A],.3);continue}if(lt?.m){let Q=lt.m,_=v(A,"man")*.7+v(A,"agi")*.3,E=Et(Math.round((.37-(_-60)*.008+(v(Q,"rte")-72)*.007+t.n()*.05)/$e),1,8),k=nt[Math.max(0,nt.length-1-E)],G=c[Q]-k[0][Q],U=h[Q]-k[1][Q],at=k[0][Q]+G*.45,ct=k[1][Q]+U*.45,mt=Et(c[A]-c[Q],-1,3.2);c[Q]<c[A]-1.3&&c[Q]-s<9?B(A,mt>2.9&&u[Q]<9&&c[A]-c[Q]>4.2?c[A]+.6:c[Q]+u[Q]*.75+1.6,ct+V(Q)*.5,.97):B(A,at+(mt>0?.6:.1),ct+V(Q)*.35,1);continue}if(lt){let Q=lt.x,_=lt.y,E=-1,k=lt.deep?14:8;for(let U of cn){let at=Math.hypot(c[U]+u[U]*.4-lt.x,(h[U]+d[U]*.4-lt.y)*(lt.deep?1.15:1));at<k&&(k=at,E=U)}let G=Et((v(A,"zon")-35)/65,.1,1);if(lt.deep){let U=0;for(let at of cn)Math.abs(h[at]-_)<13&&(U=Math.max(U,c[at]+u[at]*.5));Q=Math.max(Q,U+5),E>=0&&(_+=(h[E]+d[E]*.4-_)*(.35+.35*G)),B(A,Q,_,Q>c[A]+3?.98:.8)}else E>=0&&N>1&&(Q+=(c[E]+1-Q)*(.35+.5*G),_+=(h[E]+d[E]*.3-_)*(.45+.5*G)),B(A,Q,_,.86)}}if(oe==="air"){let A=He;A.t+=$e;let it=Math.min(1,A.t/A.T),lt=A.d>10?A.d*A.d*.0062+.6:.35;if(Oe={x:A.x+(A.tx-A.x)*it,y:A.y+(A.ty-A.y)*it,z:1.9+(1.4-1.9)*it+4*lt*it*(1-it)*(A.away?.7:1)},it>=1)if(A.away||A.ty<0||A.ty>ge||A.tx>110)It={t:"inc",away:A.away};else{let Q=A.to,_=Math.hypot(c[Q]-A.tx,h[Q]-A.ty),E=[];for(let at=K;at<o;at++){let ct=Math.hypot(c[at]-A.tx,h[at]-A.ty);ct<2.1&&y[at]<=0&&E.push([ct,at])}E.sort((at,ct)=>at[0]-ct[0]);let k=0;E.forEach(([at,ct],mt)=>{k+=(1-at/2.1)*(.62+(v(ct,"bsk")*.5+v(ct,"man")*.5-65)*.009)*(mt?.45:1)});let G=1+v(Q,"spd")*.002+v(Q,"cth")*.007,U=_>G+.9?0:(.965-(99-v(Q,"cth"))*.0042+(w[Q].hands||0)*.004)*(1-Math.max(0,_-.9)*.42);if(U*=1-Et(k*(.6-(v(Q,"bsk")+v(Q,"str")-110)*.002),0,.88),A.d>18&&(U*=.84),i.wet&&(U*=.95),D&&(U*=.45),t.r()<U)f[Q]=jt.catch,Ri(Q,1),Oe.z=1.3,l.push([N,"catch",Q,k]),xt.ct=k,c[Q]>=100?It={t:"td"}:E[0]&&E[0][0]<1.1&&t.r()<.62&&(It={t:"tackle",by:E[0][1]},f[E[0][1]]=jt.tackle);else{let at=0,ct=-1;if(E.length&&(ct=E[0][1],at=Et((.135+(v(ct,"bsk")-65)*.0035+(w[ct].gam?.04:0))*(1-E[0][0]/2.3)*(_>1.6?2:1)*(D?.6:1),0,.5)),ct>=0&&t.r()<at){l.push([N,"int",ct]),Ri(ct,-1),xt.int=ct;for(let mt=0;mt<o;mt++)g[mt]=-1,et[mt]=-1}else It={t:"inc",pd:ct>=0&&k>.35?ct:-1,drop:k<.15&&_<1.2},f[Q]=jt.catch}}}if(oe==="run"&&!It&&Wt>=0){let A=Wt,it=$t,lt=it>0?[11,22]:[0,11],Q=-1e9,_=0,E=ht&&!xt&&c[A]<s+.5&&it>0,k=v(A,"vis");for(let U=-7;U<=7;U++){let at=U*.2,ct=Math.cos(at)*it,mt=Math.sin(at),Mt=Math.cos(at)*3.2,kt=c[A]+ct*2.6,zt=h[A]+mt*2.6;(zt<1.5||zt>ge-1.5)&&(Mt-=c[A]>95?1:3);for(let Yt=lt[0];Yt<lt[1];Yt++){if(y[Yt]>0)continue;let Pt=c[Yt]+u[Yt]*.25-c[A],se=h[Yt]+d[Yt]*.25-h[A],Te=Pt*ct+se*mt;if(Te<-1||Te>9)continue;let be=Math.abs(Pt*mt-se*ct),Se=g[Yt]>=0?.34:1,Qe=g[Yt]>=0?1.3:2.4;be<Qe&&(Mt-=Se*(1-be/Qe)*(9.5-Te)*.52)}if(E){let Yt=rt-h[A],Pt=Math.atan2(Yt,Math.max(1.5,s+1-c[A]));Mt-=Math.abs(at*it-Pt)*(e.style==="wide"?1.5:2.1-(w[A].bounce||0))}Mt+=t.n()*(1.15-k/110),Mt>Q&&(Q=Mt,_=at)}let G=E?.9:xt?.87:.935;if(B(A,c[A]+Math.cos(_)*it*5,h[A]+Math.sin(_)*5,G),Oe={x:c[A]+.2*it,y:h[A],z:1.1},it>0?c[A]>=100:c[A]<=0)It={t:it>0?"td":"dtd"};else if(Cs())It={t:"oob"};else for(let U=lt[0];U<lt[1]&&!It;U++){if(m[U]>0||y[U]>0)continue;let at=ot(U,A),ct=g[U]>=0;if(at>(ct?.85:1.25))continue;let mt=Math.max(v(A,"btk")+(w[A].pow||0),v(A,"elu"))*.6+v(A,"spd")*.1+v(A,"btk")*.3,Mt=(ct?.12:.74)+(v(U,"tak")-mt)/115,kt=0;for(let zt=lt[0];zt<lt[1];zt++)zt!==U&&ot(zt,A)<2&&kt++;if(Mt+=kt*.09,C||(C=c[A]),t.r()<Et(Mt,.06,.97)){It={t:"tackle",by:U},f[U]=jt.tackle;let zt=[];for(let Pt=lt[0];Pt<lt[1];Pt++)Pt!==U&&ot(Pt,A)<1.6&&zt.push(Pt);It.ast=zt[0];let Yt=Et(.55+(v(A,"str")+v(A,"btk")-v(U,"str")-v(U,"tak"))*.012+t.r()*.9,0,2)*(ct?.6:1);c[A]+=it*Yt}else m[U]=.9,ct||(y[U]=.75,f[U]=jt.tackle),u[A]*=.55,d[A]*=.55,l.push([N,"miss",U,A])}}else oe==="drop"&&(Oe={x:c[0]+.2,y:h[0]+.2,z:1.3});M()}It||(It={t:Wt>=0&&oe==="run"?"tackle":"inc",by:-1});let ie={end:It.t,x:s,by:r,play:e.n,kind:e.k,def:i.dc,ev:l,t:N,thrown:xt,off:i.off,df:i.def,pressure:!!xt?.pr||It.t==="sack"},Ps=$=>x[$];if(It.t==="sack"?(ie.yds=Math.min(0,c[0]-s),ie.sack=x[At],ie.x=c[0]):xt?.int!=null?(ie.int=x[xt.int],ie.x=Et(c[Wt],0,109),ie.yds=0,ie.tackler=It.by>=0?x[It.by]:null,ie.target=x[xt.to],ie.iy=Zt,ie.itd=It.t==="dtd"):It.t==="inc"?(ie.yds=0,ie.x=s,ie.pd=It.pd>=0?x[It.pd]:null,ie.drop=It.drop,ie.away=It.away,ie.target=It.away?null:x[xt?.to??6]):(ie.car=x[Wt],ie.x=Math.min(c[Wt],100),ie.yds=ie.x-s,ie.pass=!!xt,ie.tackler=It.by>=0?x[It.by]:null,ie.ast=It.ast!=null?x[It.ast]:null,ie.td=It.t==="td",ie.oob=It.t==="oob",ie.scr=Ot&&!xt,ie.yac=xt?ie.x-Zt:0,ie.keep=ls),ie.x<=0&&!ie.td&&!ie.int&&(ie.saf=!0),It.t==="tackle"&&!ie.int||It.t==="sack"){let $=It.t==="sack"?0:Wt,ut=(It.t==="sack"?.085:.0125)*(1+(70-v($,"awr"))*.012)*(i.wet?1.4:1);if(t.r()<ut){ie.fum=x[$];let Lt=t.r()<.48;ie.flost=Lt,ie.ff=It.t==="sack"?ie.sack:ie.tackler}}for(let $=0;$<9;$++){for(let ut=0;ut<o;ut++)u[ut]*=.7,d[ut]*=.7,c[ut]+=u[ut]*$e,h[ut]+=d[ut]*$e,It.t==="tackle"&&(ut===Wt||ut===It.by)||It.t==="sack"&&(ut===0||ut===At)?f[ut]=jt.down:(It.t==="td"||It.t==="dtd")&&ut<11==(It.t==="td")&&$>2?f[ut]=jt.cele:It.t!=="td"&&f[ut]!==jt.down&&(f[ut]=jt.idle);It.t==="inc"?Oe.z=Math.max(.15,Oe.z-.35):Wt>=0&&oe==="run"&&(Oe={x:c[Wt],y:h[Wt],z:.5}),M()}return ie.tape={T:Sn,B:Ye,players:x},ie.by=Et(h[Wt>=0&&oe==="run"?Wt:0],23.6,29.7),ie}function $h(i){let t=i.rng,e=22,n=new Float32Array(e),s=new Float32Array(e),r=new Uint8Array(e),a=[],o=[],l=[...i.kick,...i.ret],c=l.map(Bn),h=i.x0,u=i.type==="ko",d=c[0].kpw,f=c[0].kac,g=u?62+d*.13+t.n()*4.5:36.5+d*.115+t.n()*5+(i.wind||0)*.02*t.n(),y=h+g,m=Et(ge/2+t.n()*11,3,ge-3),x=u?3.9+d*.003:4+d*.007+t.n()*.25,b=u?i.tb:80,w=!u&&t.r()<.005;for(let W=0;W<11;W++)n[W]=W?u?h-1:h-.5:u?h-7:h-14,s[W]=W?u?W*4.85:ge/2+(W<3?(W*2-3)*21:(W-6.5)*2.2):ge/2;for(let W=11;W<22;W++)W===11?(n[W]=Et(y-1,0,99),s[W]=ge/2):(n[W]=h+(u?W<17?14:30:W<18?1.2:9),s[W]=u?((W-12)%5+1)*8.8:ge/2+(W-16.5)*(W>18?6:2.4));let T=W=>6.4+c[W].spd*.029,R={x:h,y:ge/2,z:.2},S=0,p=0,v=-1,I=null,P=!1,z=new Float32Array(e),V=new Int8Array(e).fill(-1),F=u?.9:1.9,L=()=>{let W=new Int16Array(44);for(let H=0;H<e;H++)W[H*2]=n[H]*100,W[H*2+1]=s[H]*100;a.push([W,r.slice()]),o.push([R.x,R.y,R.z,v])},X=(W,H,j,dt=1)=>{let Z=H-n[W],Ft=j-s[W],tt=Math.hypot(Z,Ft)||1,bt=Math.min(tt,T(W)*dt*$e);n[W]+=Z/tt*bt,s[W]+=Ft/tt*bt,r[W]=jt.run};for(let W=0;W<4;W++)L();let K=!1;for(let W=0;W<150&&!I;W++){if(S+=$e,S<F)u?X(0,h,ge/2,.7):R={x:Math.max(h-13.5,h-S*20),y:ge/2,z:1.2};else if(p===0&&(p=1,r[0]=jt.kick,w)){I={x:h-9,blk:1},L();break}if(p===1){let H=Math.min(1,(S-F)/x);if(R={x:h-(u?0:13)+(y-h+(u?0:13))*H,y:ge/2+(m-ge/2)*H,z:.5+4*H*(1-H)*(u?21:24)},H>=1)if(y>=(u?103+t.r()*4:99))K=!0,I={x:100,tb:1};else if(!u&&y>88&&t.r()<.5+f*.003)I={x:Math.min(99,y+t.r()*3),down:1};else{p=2,v=11;let j=99;for(let dt=1;dt<11;dt++)j=Math.min(j,Math.hypot(n[dt]-y,s[dt]-m));!u&&(j<7.5||t.r()<.25)&&(P=!0,I={x:y,fair:1}),n[11]=Math.min(y,99.5),s[11]=m}}if(S>=F||!u)for(let H=1;H<11;H++){if(z[H]>0){z[H]-=$e;continue}if(!u&&S<(H<3?.3:2))continue;let j=v>=0?n[11]:Math.min(y,96),dt=v>=0?s[11]:m+(H-5.5)*2.4,Z=1;for(let Ft=12;Ft<22;Ft++)Math.hypot(n[H]-n[Ft],s[H]-s[Ft])<1.4&&z[Ft]<=0&&(Z=.25,r[H]=r[Ft]=jt.block,t.r()<.08&&(z[Ft]=1.2));X(H,j,dt,Z)}for(let H=12;H<22;H++){if(z[H]>0){z[H]-=$e;continue}let j=1+(H-12);p===2&&n[j]>n[H]+2?X(H,n[H]-2,s[H],.7):X(H,n[j]+1.2,s[j],p===2?.9:u&&n[j]<n[H]-14?.2:.75)}if(p<2&&X(11,Math.min(y,99.5),m,.9),p===2&&!I){let H=0,j=-1e9;for(let dt=-5;dt<=5;dt++){let Z=dt*.25,Ft=Math.cos(Z)*3;for(let bt=0;bt<11;bt++){if(z[bt]>0)continue;let Nt=n[bt]-n[11],Gt=s[bt]-s[11],St=-Nt*Math.cos(Z)+Gt*Math.sin(Z),qt=Math.abs(Nt*Math.sin(Z)+Gt*Math.cos(Z));St>-1&&St<10&&qt<2.6&&(Ft-=(1-qt/2.6)*(10-St)*.4)}Ft+=t.n()*.5;let tt=s[11]+Math.sin(Z)*3;(tt<2||tt>ge-2)&&(Ft-=4),Ft>j&&(j=Ft,H=Z)}if(X(11,n[11]-Math.cos(H)*5,s[11]+Math.sin(H)*5,.95),R={x:n[11],y:s[11],z:1.1},n[11]<=0)I={x:0,td:1};else if(s[11]<.5||s[11]>ge-.5)I={x:n[11]};else for(let dt=0;dt<11&&!I;dt++)z[dt]<=0&&Math.hypot(n[dt]-n[11],s[dt]-s[11])<1.3&&(t.r()<Et((dt?.66:.4)+(c[dt].tak-c[11].elu)/200,.3,.95)?(I={x:n[11],by:dt},r[dt]=jt.tackle,r[11]=jt.down):z[dt]=1.4)}L()}I=I||{x:v>=0?n[11]:y};for(let W=0;W<6;W++)L();let Y=I.tb?b:I.x;return{kick:i.type,x:h,spot:Y,end:I,dist:I.tb&&!u?100-h:I.blk?0:Math.min(g,100-h),ret:v>=0&&!P?Et(y-I.x,-5,109):null,returner:l[11],kicker:l[0],tackler:I.by>=0?l[I.by]:null,t:S,blk:I.blk,tape:{T:a,B:o,players:l}}}function Xh(i){let t=i.rng,e=100-i.x0+17,n=Bn(i.k),s=2.45+(n.kac-70)*.035-Math.max(0,e-28)*.083+(n.kpw-70)*.022*Math.max(0,(e-40)/12)-(i.wind||0)*.018*Math.max(0,(e-30)/15)-(i.wet?.25:0)+(i.y<2005?-.15:i.y>2017?.2:0),r=52+(n.kpw-50)*.32,a=1/(1+Math.exp(-s));e>r&&(a*=Math.exp(-(e-r)*.35)),i.pat&&(a=i.x0>95?.988:.955+(n.kac-75)*.0015);let o=t.r()<a,l=!o&&t.r()<.16,c=22,h=[],u=[],d=new Float32Array(c),f=new Float32Array(c),g=new Uint8Array(c),y=[i.k,...i.off.slice(1,11),...i.def];for(let w=0;w<11;w++)d[w]=w?i.x0-1:i.x0-9.5,f[w]=ge/2+(w?(w-5.5)*1.5:1.5);d[10]=i.x0-7,f[10]=ge/2-.2;for(let w=11;w<22;w++)d[w]=i.x0+(w<20?1:6),f[w]=ge/2+(w-15)*1.5;let m=o?t.n()*1.1:(3.6+t.r()*3)*(t.r()<.5?-1:1),x=!o&&e>r+3,b;for(let w=0;w<44;w++){let T=w*$e;if(T<1.3)b={x:i.x0-Math.min(7,T*14),y:ge/2,z:T<.5?.8:.2},T>.7&&(d[0]+=.4,f[0]-=.25,g[0]=jt.run);else{let S=Math.min(1.15,(T-1.3)/2.2);g[0]=jt.kick;let p=e*(x?.85:1);b={x:i.x0-7+p*S,y:ge/2+m*S,z:Math.max(.1,.2+4*(e*.2+2.5)*S*(1.18-S)*.8)},l&&S>.05&&(b={x:i.x0+1,y:ge/2,z:1})}for(let S=11;S<22;S++)T>.4&&T<1.4&&(d[S]-=.12,g[S]=jt.block);for(let S=1;S<10;S++)T>.4&&(g[S]=jt.block);let R=new Int16Array(44);for(let S=0;S<c;S++)R[S*2]=d[S]*100,R[S*2+1]=f[S]*100;h.push([R,g.slice()]),u.push([b.x,b.y,b.z,-1])}return{fg:1,good:o,blk:l,d:e,p:a,x:i.x0,t:4,kicker:i.k,pat:i.pat,tape:{T:h,B:u,players:y}}}var Sr=["gp","pc","pa","py","ptd","pi","sk","ra","ry","rtd","tg","rc","rey","retd","fum","tk","sck","int","pd","ff","fgm","fga","xpm","xpa","pn","pny","snp","rt"],Ht=Object.fromEntries(Sr.map((i,t)=>[i,t])),Pn={"West Coast":{f:{Spread:3,Trips:2,Singleback:3,"I-Form":1,Empty:1},ps:58,dp:30},Spread:{f:{Spread:5,Trips:3,Empty:1,Singleback:1},ps:60,dp:45},"Air Raid":{f:{Spread:4,Trips:4,Empty:3},ps:64,dp:50},Vertical:{f:{Spread:2,Trips:3,Singleback:3,"I-Form":1},ps:58,dp:72},"Power run":{f:{"I-Form":5,Singleback:3,Spread:1,Trips:1},ps:50,dp:50},"Wide zone":{f:{Singleback:5,"I-Form":3,Spread:1,Trips:1},ps:51,dp:55}},wn={"4-3 Zone":{fr:"4-3",man:22},"4-3 Man":{fr:"4-3",man:55},"3-4 Pressure":{fr:"3-4",man:45,bl:38},"3-4 Zone":{fr:"3-4",man:25},"Tampa 2":{fr:"4-3",man:10,t2:1},"Nickel base":{fr:"Nickel",man:35}},ql=(i,t,e=2026)=>({os:i,ds:t,ps:Pn[i].ps-(e<2008?2:0),dp:Pn[i].dp,tp:50,ag:e<2010?15:e<2018?25:50,man:wn[t].man,bl:wn[t].bl||24,pr:30,roles:{},depth:{}}),ff={QB:["WR"],RB:["FB","WR"],FB:["TE","RB"],WR:["TE","RB"],TE:["FB","WR","OT"],OT:["OG","C"],OG:["C","OT"],C:["OG","OT"],EDGE:["LB","DT"],DT:["EDGE"],LB:["EDGE","S"],CB:["S","WR"],S:["CB","LB"],K:["P","QB"],P:["K","QB"]},Wi=(i,t)=>{let e=i.pl.filter(s=>s.pos===t),n=i.tac.depth[t];if(e.sort((s,r)=>r.o-s.o),n){let s=new Map(n.map((r,a)=>[r,a]));e.sort((r,a)=>(s.get(r.id)??99)-(s.get(a.id)??99))}return e},Ia=i=>!i.inj,La=class{constructor(t,e,n){this.t=[t,e],this.rng=new us(n.seed),this.y=n.y,this.po=n.playoff,this.dome=n.dome,this.neutral=n.neutral;let s=this.rng.r(),r=n.week||1;this.wx=n.dome?"Dome":s<.13?r>13&&this.rng.r()<.45?"Snow":"Rain":s<.3?"Wind":s<.6?"Cloud":"Clear",this.night=this.rng.r()<.25,this.wind=this.wx==="Wind"?12+this.rng.r()*14:this.rng.r()*7,this.wet=this.wx==="Rain"||this.wx==="Snow",this.sc=[0,0],this.q=1,this.clk=900,this.to=[3,3],this.lines=[[0,0,0,0],[0,0,0,0]],this.st=[new Map,new Map],this.ts=[0,1].map(()=>({pl:0,yd:0,py:0,ry:0,fd:0,to:0,sk:0,td3:[0,0],pen:0,py2:0,top:0,dr:0})),this.log=[],this.mod=[0,0].map((a,o)=>Et(((this.t[o].mor??65)-65)*.07,-2,2)+(o===0&&!n.neutral?1.1:0)),this.shout=[0,0],this.shT=[0,0],this.shUsed=[{},{}],this.last=[[],[]],this.kr=this.rng.r()<.5?0:1,this.rec1=this.kr,this.poss=this.kr,this.mode="ko",this.koBy=1-this.kr,this.dn=1,this.tg=10,this.x=25,this.by=26.6,this.over=!1,this.runClk=!1,this.warn=!1,this.inj=[],this.n=0,this.otP=[0,0];for(let a of[0,1])this.t[a].pl.forEach(o=>{o.e=100}),this.cache={}}stat(t,e,n,s=1){if(!e)return;let r=this.st[t].get(e.id);r||(r=new Float32Array(Sr.length),r[0]=1,r[Ht.rt]=6,this.st[t].set(e.id,r)),r[Ht[n]]+=s}rate(t,e,n){e&&this.stat(t,e,"rt",n)}pick(t,e,n,s){let r=this.t[t],a=[],o=Wi(r,e).filter(c=>Ia(c)&&!s.has(c));if(["DT","EDGE","RB"].includes(e)){let c=u=>-h.get(u)*3.2-(u.e<86?(86-u.e)*.8:0),h=new Map(o.map((u,d)=>[u,d]));if(o=[...o].sort((u,d)=>c(d)-c(u)),e==="RB"&&o.length>1){let u=si.RB[r.tac.roles[o[0].id]??-1]?.[1].load||0,d=this.rng.r();if(d>.6+u*.8){let f=o.length>2&&d>.93?2:1;o=[o[f],...o.filter((g,y)=>y!==f)]}}else if(o.length>n&&this.rng.r()<.42){let u=this.rng.i(0,n-1);o=[...o.slice(0,u),...o.slice(u+1,n+1),o[u],...o.slice(n+1)]}}for(let c of o){if(a.length>=n)break;a.push(c),s.add(c)}for(let c of ff[e]){if(a.length>=n)break;for(let h of Wi(r,c)){if(a.length>=n)break;Ia(h)&&!s.has(h)&&(a.push(h),s.add(h))}}if(a.length<n)for(let c of r.pl)a.length<n&&!s.has(c)&&(a.push(c),s.add(c));return a}off(t,e){let n=new Set,s=$l(e),r=this.pick(t,"QB",1,n),a=this.pick(t,"OT",2,n),o=this.pick(t,"OG",2,n),l=this.pick(t,"C",1,n),c=s==="22"?["TE","WR","FB","TE","RB"]:s==="21"?["WR","WR","FB","TE","RB"]:s==="12"?["WR","WR","TE","TE","RB"]:["WR","WR","WR","TE","RB"],h={};for(let d of new Set(c))h[d]=this.pick(t,d,c.filter(f=>f===d).length,n);let u=c.map((d,f)=>d==="TE"&&s==="12"?f===3?h.TE[0]:h.TE[1]:h[d].shift());return[r[0],a[0],o[0],l[0],o[1],a[1],...u]}def(t,e){let n=new Set,s=Ns[e],r={};for(let a of["EDGE","DT","LB","CB","S"])r[a]=this.pick(t,a,s.filter(o=>o===a).length,n);return r.EDGE&&r.EDGE,s.map(a=>r[a].shift())}eff(t){let e=this.t[t].tac.roles;return n=>{let s=e[n.id]??0;return(si[n.pos][s]||si[n.pos][0])[1]}}aiOff(){let t=this.poss,e=this.t[t].tac,n=this.rng,s=this.sc[t]-this.sc[1-t],r=this.q>=4&&this.clk<420,a=(this.q===2||this.q>=4)&&this.clk<120,o=Pn[e.os];if((this.q===4||this.q===5)&&this.clk<12&&s<0&&s<-3&&this.x<62||this.q===2&&this.clk<7&&this.x>30&&this.x<55)return{p:Ds["Hail Mary"]};let l=e.ps;this.dn===1?l-=6:this.dn===2?l+=this.tg>7?9:this.tg<4?-9:0:l=this.tg>6?93:this.tg>3?85:this.tg>1.5?58:26,this.x>97&&(l=Math.min(l,46)),r&&s>0&&(l-=Math.min(45,(420-this.clk)/420*28+s*1.6)),r&&s<0&&(l+=Math.min(40,-s*2+10)),a&&s<=0&&this.x<90&&(l=Math.max(l,90)),this.q===4&&s>13&&(l-=20),this.q===4&&s<-13&&(l+=20);let c=n.r()*100<l,h=this.tg<=1.5,u=ai.map((d,f)=>{if(d.n==="Hail Mary"||d.k==="pass"!==c)return[f,0];let g=o.f[d.f]||.25;if(d.f==="Goal line"?g=h||this.x>96?6:0:this.x>97&&d.t==="deep"&&(g=0),d.k==="pass"){let y={quick:18,short:32,medium:58,deep:88,screen:30}[d.t];g*=Math.exp(-Math.pow((y-e.dp-(this.tg>9&&this.dn>1?14:0)+(this.tg<4?16:0))/30,2)),d.t==="screen"&&(g*=.75),d.pa&&(g*=this.dn<3&&!a?1.3:.1),100-this.x<16&&d.t==="deep"&&(g*=.2),this.dn>=3&&this.tg>12&&(g*=d.t==="deep"||d.t==="medium"?1.6:.4)}else d.style==="read"&&(g*=Bn(this.qb||{pos:"QB",id:1,o:60,ar:0,ag:25}).spd>70?1.6:.15),d.style==="sneak"&&(g=this.tg<=1.2?5:0),d.style==="draw"&&(g*=this.tg>7?1.4:.4),h&&d.t==="out"&&(g*=.4);return g*=Math.pow(.6,this.last[t].filter(y=>y===f).length),[f,g]});return{p:n.w(u,d=>d[1])[0],flip:n.r()<.5}}aiDef(t){let e=1-this.poss,n=this.t[e].tac,s=this.rng,r=$l(t||"Spread"),a=wn[n.ds].fr,o=r==="22"?"Goal line":r==="11"?"Nickel":a==="Nickel"?"4-3":a;r==="11"&&this.dn>=3&&this.tg>6&&(o="Dime"),this.x>97&&(o=r==="11"?"4-3":"Goal line");let l=n.man+(this.tg<4?15:0)-(this.tg>12?15:0),c=s.r()*100<l?s.r()<.68?"Cover 1":s.r()<.7?"2-Man":"Cover 0":wn[n.ds].t2&&s.r()<.6?"Tampa 2":s.pick(["Cover 3","Cover 3","Cover 2","Cover 4"]),h=n.bl+(this.dn===3&&this.tg>4?10:0),u=s.r()*100<h?s.w([["Linebacker",5],["Nickel",2],["Safety",2],["All out",n.bl>45?1.5:.4]],d=>d[1])[0]:"None";return{front:o,cov:o==="Goal line"?s.r()<.5?"Cover 1":"Cover 3":c,blitz:u,press:n.pr/100*(s.r()<.8?1.2:.5)}}four(){let t=this.poss,e=this.tg,n=this.x,s=this.sc[t]-this.sc[1-t],r=this.t[t].tac.ag/100,a=this.q>=4&&this.clk<200,o=100-n+17,l=this.y<2010?52:55;if(a&&s<0){if(s>=-3&&o<=l+2)return"fg";if(s<-3||o>l+2)return this.clk<130||e<4?"go":"punt"}return this.q===2&&this.clk<15&&o<=l+4?"fg":n>50&&e<=1+r*2.6&&this.rng.r()<.25+r&&!(s>=0&&s<=3&&a)?"go":o<=l?"fg":n>60&&e<4+r*3||n>40&&e<1.3&&this.rng.r()<r*.6?"go":"punt"}need(){return this.over?null:this.mode==="ko"?{k:"ko"}:this.mode==="pat"?{k:"pat",i:this.poss}:{k:this.dn===4?"4th":"play",i:this.poss}}sub(t,e){for(let n of e)n.e=Math.max(35,n.e-(n.pos==="QB"||n.pos[0]==="O"||n.pos==="C"?.12:["RB","EDGE","DT"].includes(n.pos)?2.1:.42)*(1.5-Bn(n).sta/160)*(this.t[t].tac.tp>70?1.2:1));for(let n of this.t[t].pl)n.e<100&&(n.e=Math.min(100,n.e+(e.includes(n)?.08:.85)))}say(t,e){let n={q:this.q,c:Math.max(0,Math.round(this.clk)),k:t,i:this.poss,s:[...this.sc],...e};return this.log.push(n),n}score(t,e){this.sc[t]+=e,this.lines[t][Math.min(this.q-1,4)]=(this.lines[t][Math.min(this.q-1,4)]||0)+e}flipB(t){this.poss=1-this.poss,this.x=Et(t,1,99),this.dn=1,this.tg=Math.min(10,100-this.x),this.ts[this.poss].dr++,this.runClk=!1,this.otP[this.poss]++}tick(t){this.clk-=t,this.ts[this.poss].top+=t}periodEnd(){if(this.clk>0||this.mode==="pat")return;let t=this.q;if(t<4){if(this.q++,this.clk=900,this.runClk=!1,t===2){this.half=!0,this.poss=1-this.rec1,this.koBy=this.rec1,this.mode="ko",this.to=[3,3];for(let e of this.t)e.pl.forEach(n=>n.e=Math.min(100,n.e+18))}return}if(this.sc[0]!==this.sc[1]||t>=5&&!this.po){this.over=!0;return}if(this.q++,this.clk=this.po||this.y<2017?900:600,this.to=[2,2],t===4||t%2===0){let e=this.rng.r()<.5?0:1;this.koBy=1-e,this.poss=e,this.mode="ko",this.otP=[0,0]}}otCheck(t){if(this.q<5||this.over||this.sc[0]===this.sc[1])return;let e=this.po&&this.y>=2022||this.y>=2025;if(t==="saf"||t==="dtd"||this.otP[0]&&this.otP[1]&&this.otDone){this.over=!0;return}let n=this.otP[0]+this.otP[1]<=1;if(this.y<2010||this.y<2012&&!this.po){this.over=!0;return}if(t==="td"&&!e){this.over=!0;return}n||(this.over=!0)}step(t,e){let n=this.rng;this.n++,this.half=!1;let s=this.poss,r=1-s;for(let Z of[0,1])this.shT[Z]>0&&--this.shT[Z]===0&&(this.shout[Z]=0);if(this.mode==="ko")return this.kick("ko");if(this.mode==="pat")return this.pat(t);let a=t;if(this.dn===4&&!(a&&(a.go||a.p!=null))){let Z=this.four();Z!=="go"&&(a={go:Z})}if(a?.go==="punt")return this.kick("punt");if(a?.go==="fg")return this.fg(!1);let o=this.sc[s]-this.sc[r];if(!t&&this.q===4&&o>0&&this.clk<(3-this.dn+1)*40-this.to[r]*38&&this.dn<4){let Z=this.off(s,"Singleback")[0];this.stat(s,Z,"ra"),this.stat(s,Z,"ry",-1),this.tick(Math.min(this.clk,this.to[r]>0?(this.to[r]--,3):41)),this.dn++,this.tg+=1,this.x=Math.max(1,this.x-1);let Ft=this.say("kneel",{p:Z});return this.periodEnd(),{log:Ft}}(this.qb===void 0||this.qbT!==s)&&(this.qb=this.pick(s,"QB",1,new Set)[0],this.qbT=s),(!a||a.p==null)&&(a=this.aiOff());let l=ai[a.p],c=e||this.aiDef(l.f);if(n.r()<.017){let Z=n.r()<.68,Ft=Z?this.off(s,l.f):this.def(r,c.front),tt=Z?Ft[n.i(1,5)]:Ft[n.i(0,3)];return Z?(this.x=Math.max(1,this.x-Math.min(5,this.x/2)),this.tg+=5):(this.x=Math.min(99,this.x+Math.min(5,(100-this.x)/2)),this.tg-=5,this.tg<=0&&(this.dn=1,this.tg=Math.min(10,100-this.x),this.ts[s].fd++)),this.ts[Z?s:r].pen++,this.ts[Z?s:r].py2+=5,this.runClk=!1,{log:this.say("pen",{p:tt,who:Z?s:r,t:Z?"False start":"Offside"})}}let u=this.off(s,l.f),d=this.def(r,c.front),f=this.last[s].filter(Z=>Z===a.p).length;this.last[s].push(a.p),this.last[s].length>14&&this.last[s].shift();let g=this.t[s].tac,y=this.mod[s]+this.shout[s],m=this.mod[r]+this.shout[r]+f*1.3,x=this.eff(s),b=this.eff(r),w=new Set(u),T=this.x,R=this.tg,S=this.dn,p=Xl({off:u,def:d,play:{...l,flip:a.flip},dc:c,x0:this.x,by:this.by,rng:n,ot:{deep:(g.dp-50)/50,risk:this.q===4&&this.sc[s]-this.sc[r]<-7?.5:0,quick:0},eff:Z=>w.has(Z)?x(Z):b(Z),om:y,dm:m,wet:this.wet,wind:this.wind,down:this.dn,togo:this.tg});for(let Z of u)this.stat(s,Z,"snp");for(let Z of d)this.stat(r,Z,"snp");this.sub(s,u),this.sub(r,d),this.by=p.by;let v=this.ts[s];v.pl++;let I=n.r(),P=null;I<.022&&p.end!=="sack"&&(p.yds>3||p.td)?P={t:"Holding",who:s,p:u[n.i(1,5)]}:p.thrown&&p.end==="inc"&&p.thrown.air>6&&I<.075?P={t:"Pass interference",who:r,p:d[n.i(d.length-4,d.length-1)],spot:Math.min(99,T+p.thrown.air)}:p.pass&&I>.985&&(P={t:"Roughing the passer",who:r,p:d[0],add:15});let z=P&&!P.add;if(P&&this.ts[P.who].pen++,z){let Z;return P.who===s?(Z=Math.min(10,this.x/2),this.x-=Z,this.tg+=Z):(Z=P.spot-T,this.x=P.spot,this.dn=1,this.tg=Math.min(10,100-this.x),v.fd++),this.ts[P.who].py2+=Z,this.tick(p.t),this.runClk=!1,this.periodEnd(),{r:p,log:this.say("flag",{f:P.t,p:P.p,who:P.who,yd:Math.round(Z)})}}let V=Math.round(p.yds),F=u[0],L={pl:l.n,yd:V,x:Math.round(T),dn:S,tg:Math.round(R),dc:c,miss:p.ev.filter(Z=>Z[1]==="miss").length},X=Et(p.x,0,100),K=p.end,Y=u.slice(1,6),W=!1,H=!1,j=()=>{H=!0,this.score(s,6),this.mode="pat",this.tdq=1};if(K==="sack"){this.stat(s,F,"sk"),this.stat(r,p.sack,"sck"),this.stat(r,p.sack,"tk"),this.rate(r,p.sack,.55),this.rate(s,F,-.12),v.sk++,v.py+=V,v.yd+=V;let Z=[...p.ev].reverse().find(Ft=>Ft[1]==="beat");Z&&this.rate(s,p.tape.players[Z[3]],-.35),L.k="sack",L.p=F,L.d=p.sack}else if(p.int)this.stat(s,F,"pa"),this.stat(s,F,"pi"),this.stat(s,p.target,"tg"),this.stat(r,p.int,"int"),this.rate(r,p.int,.95),this.rate(s,F,-.6),v.to++,L.k="int",L.p=F,L.d=p.int,L.w=p.target,p.itd&&(H=!0,L.td=1);else if(K==="inc")this.stat(s,F,"pa"),p.target&&this.stat(s,p.target,"tg"),p.pd&&(this.stat(r,p.pd,"pd"),this.rate(r,p.pd,.22)),p.drop&&this.rate(s,p.target,-.2),this.rate(s,F,-.05),W=!0,L.k="inc",L.p=F,L.w=p.target,L.d=p.pd,L.drop=p.drop,L.away=p.away;else{let Z=p.car;if(p.pass)this.stat(s,F,"pa"),this.stat(s,F,"pc"),this.stat(s,F,"py",V),this.stat(s,Z,"tg"),this.stat(s,Z,"rc"),this.stat(s,Z,"rey",V),v.py+=V,this.rate(s,F,.02+V*.012+(p.td?.35:0)),this.rate(s,Z,.05+V*.02+(p.td?.5:0)),p.td&&(this.stat(s,F,"ptd"),this.stat(s,Z,"retd")),L.k="pass",L.p=F,L.w=Z,L.yac=Math.round(p.yac);else{this.stat(s,Z,"ra"),this.stat(s,Z,"ry",V),v.ry+=V,p.td&&this.stat(s,Z,"rtd"),this.rate(s,Z,(V-3.6)*.035+(p.td?.4:0));for(let Ft of Y)this.rate(s,Ft,(V-3.5)*.012);L.k="run",L.p=Z,L.scr=p.scr,V<=0&&p.tackler&&this.rate(r,p.tackler,.2)}v.yd+=V,p.tackler&&(this.stat(r,p.tackler,"tk"),this.rate(r,p.tackler,V<4?.09:.02),p.ast&&this.stat(r,p.ast,"tk",.5),L.d=p.tackler),W=p.oob&&(this.clk<120&&this.q===2||this.clk<300&&this.q>=4)}if(p.thrown&&!p.pressure)for(let Z of Y)this.rate(s,Z,.018);if(this.tick(p.t),this.runClk=!W,this.po,n.r()<.0075){let Z=n.pick([...u.slice(1),...d,F]),Ft=w.has(Z)?s:r,tt=n.r()<.45?0:n.r()<.6?n.i(1,3):n.r()<.75?n.i(3,8):n.i(9,20);Z.inj=tt+1,Z.injN=n.pick(["Hamstring","Ankle sprain","Knee sprain","Concussion","Shoulder","Groin","Calf","Ribs"]),this.inj.push([Ft,Z,tt]),L.inj=[Z,tt]}if(p.fum&&!p.td&&!H&&(this.stat(s,p.fum,"fum"),this.rate(s,p.fum,-.5),p.ff&&(this.stat(r,p.ff,"ff"),this.rate(r,p.ff,.5)),L.fum=p.fum,L.lost=p.flost,L.ff=p.ff),p.saf&&!p.itd){L.saf=1,this.score(r,2),this.koBy=s,this.poss=r,this.mode="ko",this.free=1;let Z=this.say(L.k,L);return this.otCheck("saf"),this.periodEnd(),{r:p,log:Z}}if(p.itd){this.poss=r,this.score(r,6),this.mode="pat";let Z=this.say(L.k,{...L,i:s});return this.otCheck("dtd"),{r:p,log:Z}}if(p.int){let Z=this.say(L.k,L);return this.flipB(100-p.x),p.x>=100&&(this.x=20,this.tg=10),this.otAfter(),this.periodEnd(),{r:p,log:Z}}if(p.td){L.td=1,v.fd++,j();let Z=this.say(L.k,L);return this.q>=5&&this.y<2025&&this.otCheck("td"),{r:p,log:Z}}if(L.lost){v.to++;let Z=this.say(L.k,L);return this.flipB(100-X),this.otAfter(),this.periodEnd(),{r:p,log:Z}}this.x=Et(X,1,99),this.tg=R-(this.x-T),S===3&&(v.td3[1]++,this.tg<=0&&v.td3[0]++),P?.add&&(this.x=Math.min(99,this.x+Math.min(15,(100-this.x)/2)),this.tg=0,this.ts[r].py2+=15,L.rough=1),this.tg<=.05?(this.dn=1,this.tg=Math.min(10,100-this.x),v.fd++,L.fd=1):this.dn++;let dt=this.say(L.k,L);return this.dn>4?(dt.tod=1,this.flipB(100-this.x),this.otAfter()):this.between(),this.periodEnd(),{r:p,log:dt}}between(){let t=this.poss,e=1-t;if(!this.runClk)return;let n=this.sc[t]-this.sc[e],s=this.q===2||this.q>=4;if((this.q===2||this.q===4)&&this.clk<=120&&!this["w"+this.q]){this["w"+this.q]=1;return}let a=43-this.t[t].tac.tp*.12+this.rng.r()*4;if((s&&this.clk<130&&n<=0||this.q>=4&&n<-8&&this.clk<480)&&(a=this.clk<130?12:17),this.q>=4&&n>0&&this.clk<360&&(a=38),s&&this.clk<115){if(n<=0&&n>=-16&&this.to[t]>0&&this.clk>3&&(this.x>40||this.q===4)){this.to[t]--,this.runClk=!1;return}if(n>0&&n<=8&&this.q===4&&this.to[e]>0){this.to[e]--,this.runClk=!1;return}}let o=this.clk;this.tick(Math.min(a,this.clk)),o>120&&this.clk<120&&(this.q===2||this.q===4)&&!this["w"+this.q]&&(this["w"+this.q]=1,this.clk=120)}otAfter(){this.q<5||this.over||this.sc[0]!==this.sc[1]&&this.otP[0]&&this.otP[1]&&(this.over=!0)}kick(t){let e=this.rng,n=t==="ko",s=n?this.koBy:this.poss,r=1-s,a=new Set,o=new Set,l=this.pick(s,n?"K":"P",1,a)[0],c=(x,b,w)=>{let T=this.t[x].pl.filter(R=>Ia(R)&&!b.has(R)&&["LB","S","CB","WR","RB","TE","FB"].includes(R.pos)).sort((R,S)=>R.o-S.o);return T.slice(-22,-22+w).concat(T).slice(0,w)},h=this.t[r].pl.filter(x=>Ia(x)&&["WR","RB","CB"].includes(x.pos)).map(x=>[x,Bn(x).spd+Bn(x).elu*.6-(x.o>84?30:0)]).sort((x,b)=>b[1]-x[1])[0][0];o.add(h);let u=this.y>=2024?this.y>=2025?35:30:this.y>=2016?25:20,d=n?this.free?20:this.y<2011?30:35:this.x,f=$h({type:t,kick:[l,...c(s,a,10)],ret:[h,...c(r,o,10)],x0:d,tb:n?100-u:80,rng:e,wind:this.wind});this.free=0,this.poss=r;let g={kp:l,rr:h,dist:Math.round(f.dist),ret:f.ret==null?null:Math.round(f.ret),tb:f.end.tb,fair:f.end.fair,blk:f.blk,k:t,i:s};n||(this.stat(s,l,"pn"),this.stat(s,l,"pny",f.dist),this.rate(s,l,(f.dist-(f.ret||0)-41)*.03));let y=100-f.spot;this.clk-=n&&f.end.tb?0:f.t,this.mode="play",this.dn=1,this.runClk=!1,this.by=26.6,this.x=Et(y,1,99),this.tg=Math.min(10,100-this.x),this.ts[r].dr++,this.otP[r]++,f.end.td&&(g.td=1,this.score(r,6),this.mode="pat",this.rate(r,h,1.5));let m=this.say(t,g);return f.end.td?this.otCheck("dtd"):this.otAfter(),this.periodEnd(),{r:f,log:m}}fg(t){let e=this.poss,n=new Set,s=this.pick(e,"K",1,n)[0],r=t?this.y<2015?98:85:this.x,a=Xh({k:s,off:this.off(e,"Singleback"),def:this.def(1-e,"4-3"),x0:r,rng:this.rng,wind:this.wind,wet:this.wet,y:this.y,pat:t});if(t)return this.stat(e,s,"xpa"),a.good?(this.stat(e,s,"xpm"),this.score(e,1)):this.rate(e,s,-.5),{r:a,log:this.say("xp",{kp:s,good:a.good})};if(this.stat(e,s,"fga"),this.rate(e,s,a.good?a.d>45?.8:.4:-.8),this.tick(4),this.runClk=!1,a.good){this.stat(e,s,"fgm"),this.score(e,3);let l=this.say("fg",{kp:s,good:1,d:Math.round(a.d)});return this.koBy=e,this.mode="ko",this.otCheck("fg"),this.periodEnd(),{r:a,log:l}}let o=this.say("fg",{kp:s,good:0,d:Math.round(a.d),blk:a.blk});return this.flipB(Math.max(20,100-this.x+7)),this.otAfter(),this.periodEnd(),{r:a,log:o}}two(){let t=this.sc[this.poss]-this.sc[1-this.poss];return(this.q===4||this.q===2&&0)&&this.clk<600&&[-2,-5,-10,1,5,-13,-16].includes(t)}pat(t){let e=this.poss;if(this.q>=5&&this.sc[0]!==this.sc[1]&&this.y<2025)return this.over=!0,{log:this.say("note",{t:"Game over"})};let n;if(t?.go==="2"||t?.p!=null||!t&&this.two()){let s=[this.x,this.dn,this.tg,this.clk];this.x=98,this.dn=4,this.tg=2;let r=t?.p!=null?t:this.aiOff(),a=ai[r.p],o=this.off(e,a.f),l=this.def(1-e,"4-3"),c=new Set(o),h=this.eff(e),u=this.eff(1-e),d=Xl({off:o,def:l,play:{...a,flip:r.flip},dc:this.aiDef(a.f),x0:98,by:26.6,rng:this.rng,ot:{},eff:f=>c.has(f)?h(f):u(f),om:this.mod[e]+this.shout[e],dm:this.mod[1-e]+this.shout[1-e],wet:this.wet,wind:this.wind,down:4,togo:2});d.td&&this.score(e,2),n={r:d,log:this.say("2pt",{good:!!d.td,p:o[0]})}}else n=this.fg(!0);return this.koBy=e,this.poss=1-e,this.mode="ko",this.q>=5&&this.otAfter(),this.periodEnd(),n}doShout(t,e){let n=this.sc[t]-this.sc[1-t],s=this.rng,r={Encourage:n<=0?1:.4,"Demand more":n<0?.8:n>10?.2:.5,Praise:n>0?1:-.4,"Calm down":n<0&&this.q>=3?.8:this.q>=4&&n>0?.7:.1,"Fire up":this.q===1||this.q===4?.8:.4,Focus:n>7?.9:.3,Berate:n<-10?.5:-.7}[e]??0,a=this.shUsed[t][e]=(this.shUsed[t][e]||0)+1,o=(r*2.4+s.n()*.8)/Math.sqrt(a);return this.shout[t]=Et(o,-2.5,3),this.shT[t]=14,this.shout[t]}run(){for(;!this.over&&this.n<400;)this.step();return this}best(){let t=null,e=-1;for(let n of[0,1])for(let[s,r]of this.st[n])r[Ht.rt]>e&&(e=r[Ht.rt],t=[n,s]);return t}};var Xi={ARI:["Arizona","Cardinals","#97233f","#f2c14e"],ATL:["Atlanta","Falcons","#a71930","#c9ced1"],BAL:["Baltimore","Ravens","#3b2a86","#c9a227"],BUF:["Buffalo","Bills","#00418f","#d8283a"],CAR:["Carolina","Panthers","#0085ca","#c3c9cd"],CHI:["Chicago","Bears","#1c2c52","#e0632b"],CIN:["Cincinnati","Bengals","#e8501e","#1a1a1a"],CLE:["Cleveland","Browns","#5a2d12","#ff5a1f"],DAL:["Dallas","Cowboys","#14396d","#b9c2ca"],DEN:["Denver","Broncos","#f0531c","#0c2a50"],DET:["Detroit","Lions","#0077b6","#b9c2ca"],GB:["Green Bay","Packers","#1f4a38","#ffb81c"],HOU:["Houston","Texans","#0b2545","#c8283c"],IND:["Indianapolis","Colts","#0f3f8c","#e8edf2"],JAX:["Jacksonville","Jaguars","#006d7c","#d6a532"],KC:["Kansas City","Chiefs","#d11f38","#ffbf2b"],LV:["Las Vegas","Raiders","#262a2e","#b5bcc1"],LAC:["Los Angeles","Chargers","#0a80c4","#ffc421"],LA:["Los Angeles","Rams","#14409a","#ffd000"],MIA:["Miami","Dolphins","#008e97","#fb6a1c"],MIN:["Minnesota","Vikings","#53308f","#ffc62f"],NE:["New England","Patriots","#12284b","#c8203a"],NO:["New Orleans","Saints","#2a2620","#d3bc8d"],NYG:["New York","Giants","#143a8a","#c02032"],NYJ:["New York","Jets","#17603f","#eef2f0"],PHI:["Philadelphia","Eagles","#06505a","#aab4b8"],PIT:["Pittsburgh","Steelers","#23272b","#ffb612"],SF:["San Francisco","49ers","#b01818","#b99a5b"],SEA:["Seattle","Seahawks","#10294f","#6fc22e"],TB:["Tampa Bay","Buccaneers","#c81324","#3c3630"],TEN:["Tennessee","Titans","#3f86d1","#12284b"],WAS:["Washington","Commanders","#5f1a22","#ffb612"]},pf={STL:"LA",SD:"LAC",OAK:"LV"},mf=i=>pf[i]||i,wr=(i,t)=>{let[e,n]=Xi[i];return i==="LA"&&t<2016&&(e="St. Louis"),i==="LAC"&&t<2017&&(e="San Diego"),i==="LV"&&t<2020&&(e="Oakland"),i==="WAS"&&(n=t<2020?"Redskins":t<2022?"Football Team":n),[e,n]},Zl=(i,t)=>i==="LA"?t<2016?"STL":"LAR":i==="LAC"&&t<2017?"SD":i==="LV"&&t<2020?"OAK":i,qh={"AFC East":["BUF","MIA","NE","NYJ"],"AFC North":["BAL","CIN","CLE","PIT"],"AFC South":["HOU","IND","JAX","TEN"],"AFC West":["DEN","KC","LV","LAC"],"NFC East":["DAL","NYG","PHI","WAS"],"NFC North":["CHI","DET","GB","MIN"],"NFC South":["ATL","CAR","NO","TB"],"NFC West":["ARI","LA","SF","SEA"]},gf={"AFC East":["BUF","IND","MIA","NE","NYJ"],"AFC Central":["BAL","CIN","CLE","JAX","PIT","TEN"],"AFC West":["DEN","KC","LV","LAC","SEA"],"NFC East":["ARI","DAL","NYG","PHI","WAS"],"NFC Central":["CHI","DET","GB","MIN","TB"],"NFC West":["ATL","CAR","NO","LA","SF"]},Da=i=>i<2002?gf:qh,Ee={h:null,buf:null,people:null,s:{}};async function Yh(i,t){Ee.buf=i;let e=new DataView(i),n=e.getUint32(0,!0);Ee.h=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,n))),Ee.o=4+n,Ee.inf=t,Ee.people=await Zh("people"),Ee.years=Object.keys(Ee.h).filter(s=>s!=="people").map(Number)}var Zh=async i=>JSON.parse(await Ee.inf(new Uint8Array(Ee.buf,Ee.o+Ee.h[i][0],Ee.h[i][1])));async function $i(i){if(!Ee.h[i])return null;let t=Object.keys(Ee.s);if(!Ee.s[i]){t.length>1&&delete Ee.s[t[0]];let e=await Zh(i),n=0;e.ix=new Map,e.r[0].forEach((s,r)=>{n+=s,e.ix.set(n,r)}),e.t=e.t.map(mf),Ee.s[i]=e}return Ee.s[i]}var xf={n:0,by:1,col:2,h:3,w:4,dy:5,rd:6,pk:7,f40:8,pos:9,peak:10,pa:11},ds=(i,t)=>Ee.people.c[xf[t]][i],_f=i=>Ee.people.coll[ds(i,"col")]||"",yf={QB:.215,WR:.12,EDGE:.14,OT:.092,CB:.092,DT:.095,S:.068,LB:.066,OG:.074,C:.056,TE:.058,RB:.052,FB:.012,K:.02,P:.013},Fs=(i,t)=>{let e=Et((i.o-57)/40,0,1),n=i.ag>31&&i.pos!=="QB"&&i.pos[0]!=="K"?Math.max(.35,1-(i.ag-31)*.17):i.ag>36?.7:1,s=yf[i.pos];return i.pos==="QB"&&t.y<2012&&(s=.145),Math.max(.0033,s*Math.pow(e,2.5)*n)*t.cap},Yl=(i,t)=>(i?.034*Math.exp(-(i-1)/20)+.0036+.004*Math.exp(-i/70):.0032)*t.cap,qn=i=>.0032*i.cap,Ze=i=>i.c?i.c.s+i.c.b:0,oi=i=>{let t=e=>Math.round(On(i.id,900+e)*19+1);return{amb:t(1),pro:t(2),loy:t(3),tmp:t(4),led:Et(Math.round(On(i.id,905)*12+(i.ag-22)*.6+(i.o-60)*.1),1,20)}},Tr=i=>{let t=oi(i);return t.pro>16&&t.led>13?"Model pro":t.led>15?"Natural leader":t.tmp<5&&t.amb>14?"Volatile":t.amb>16?"Driven":t.pro<5?"Easily distracted":t.loy>16?"Loyal":t.tmp>15?"Level-headed":t.pro>13?"Professional":"Balanced"};var vf=()=>Ee.people.c[0],Us=class i{constructor(){this.T=[],this.P=new Map}get rng(){return this._r||(this._r=new us(this.seed))}t(t){return this.T.find(e=>e.ab===t)}name(t,e){let n=this.T[t],[s,r]=wr(n.ab,this.y);return e?s+" "+r:r}ab(t){return Zl(this.T[t].ab,this.y)}roster(t){return this.T[t].pl}human(t){return this.hum.includes(t)}async create(t,e,n,s){this.v=1,this.y=t,this.hist=n,this.seed=s,this.hum=[];let r=await $i(t);this.cap=r.cap,this.wk=1,this.phase="reg",this.inbox=[],this.news=[],this.log=[],this.hof=[],this.champs=[];let a=Object.keys(Pn),o=Object.keys(wn);this.T=r.t.map((c,h)=>({ab:c,pl:[],mor:65,coach:r.coach[h],tac:ql(t<2010?this.rng.pick(["West Coast","Power run","Wide zone","Vertical","West Coast"]):this.rng.pick(a),this.rng.pick(t<2010?["4-3 Zone","4-3 Man","Tampa 2","3-4 Pressure","4-3 Zone"]:o),t),dead:0,dead2:0,rec:[0,0,0,0,0],streak:0,fan:60,own:65,hist:[]})),this.FA=[];let l=r.r;for(let[c,h]of r.ix){let u=this.mk(c,t);u.pos=xn[l[2][h]],u.no=l[3][h],u.o=l[4][h],u.pt=Math.max(u.o,l[5][h]),t>=2024&&u.ag<27&&(u.pt=Math.max(u.pt,Et(Math.round(u.o+(27-u.ag)*3.2*On(c,31)+(u.pk&&u.pk<40?3:0)),u.o,97))),this.arch(u);let d=l[8][h];d.length&&(u.cs=[[t-1,...d]]);let f=l[6][h],g=l[7][h],y=l[1][h];if(y>=0){let m=f/1e3*this.cap,x=t-u.dy,b=Et(g||(x<4?4-x:1+Math.floor(On(c,7)*3.6)),1,6);f||(m=x<4&&u.pk?Yl(u.pk,this):x<4?qn(this):Fs(u,this)*.62),u.c={y:b,s:m*.72,b:m*.28},u.t=y,this.T[y].pl.push(u)}else u.t=-1,this.FA.push(u);this.P.set(c,u)}for(let c of this.T){this.fill(c);let h=c.pl.reduce((d,f)=>d+Ze(f),0),u=this.cap*(.86+On(c.ab.charCodeAt(0),c.ab.charCodeAt(1))*.1);if(h>u){let d=qn(this),f=(u-d*c.pl.length)/(h-d*c.pl.length);for(let g of c.pl){let y=Ze(g),m=d+(y-d)*f;g.c.s*=m/y,g.c.b*=m/y}}}this.FA=this.FA.filter(c=>c.o>54).sort((c,h)=>h.o-c.o).slice(0,260);for(let c of[...this.P.keys()])this.P.get(c).t<0&&!this.FA.includes(this.P.get(c))&&this.P.delete(c);this.picks=[];for(let c=1;c<=3;c++)this.addPicks(t+c);return this.setSched(r),await this.nextClass(),this.hum=[this.T.findIndex(c=>c.ab===e)],this.know={},this.short=[],this.focus="",this.goal(),this.msg("Welcome",`You're the new head coach and general manager of the ${this.name(this.hum[0],1)}. The owner expects you to ${this.goalT}. Start by checking your game plan and depth chart.`),this}mk(t,e){let n=s=>ds(t,s);return{id:t,n:n("n"),by:n("by"),ag:e-n("by"),h:n("h"),w:n("w"),dy:n("dy"),rd:n("rd"),pk:n("pk"),f40:n("f40"),pos:xn[n("pos")],o:60,pt:60,mor:62+Math.round(On(t,8)*16),t:-1,e:100,inj:0,ar:0}}arch(t){let e=Cn[t.pos];t.ar=Math.floor(On(t.id,77)*e.length),t.pos==="QB"&&t.f40&&(t.ar=t.f40<465?1:t.ar===1?0:t.ar),t.pos==="WR"&&t.f40&&(t.ar=t.f40<440?0:t.w<190?2:t.ar),t.pos==="RB"&&(t.ar=t.w>222?0:t.w<205?On(t.id,3)<.5?1:2:t.ar)}col(t){return t.id<1e6?_f(t.id):t.col||""}fill(t){let e={QB:2,RB:3,FB:0,WR:5,TE:3,OT:3,OG:3,C:2,EDGE:4,DT:4,LB:5,CB:5,S:4,K:1,P:1};for(let n in e){let s=t.pl.filter(r=>r.pos===n).length;for(;s<e[n];){let r=this.FA.findIndex(o=>o.pos===n),a;r>=0?a=this.FA.splice(r,1)[0]:a=this.gen(n,46+this.rng.i(0,8),23+this.rng.i(0,4)),a.c={y:1,s:qn(this),b:0},a.t=this.T.indexOf(t),t.pl.push(a),this.P.set(a.id,a),s++}}}gen(t,e,n){this.gid=(this.gid||1e6)+1;let s=this.rng,r=vf(),a=r[s.i(0,r.length-1)].split(" "),o=r[s.i(0,r.length-1)].split(" "),l={id:this.gid,n:a[0]+" "+o.slice(1).join(" "),by:this.y-n,ag:n,h:{QB:75,WR:73,CB:71,OT:78,TE:77,RB:70,EDGE:76}[t]||74,w:{QB:220,WR:200,CB:193,OT:312,OG:315,C:304,TE:250,RB:212,FB:245,EDGE:262,DT:305,LB:236,S:206,K:195,P:210}[t]+s.i(-9,9),dy:this.y,rd:0,pk:0,f40:0,pos:t,o:e,pt:e,mor:70,t:-1,e:100,inj:0,no:s.i(1,99),col:Ee.people.coll[s.i(1,260)]};return this.arch(l),l}async nextClass(){let t=this.y+1,e=this.rng;if(this.cls=[],t<=Math.max(...Ee.years)){let n=await $i(t),s=Ee.people.c[0].length;for(let r=0;r<s;r++){if(ds(r,"dy")!==t||this.P.has(r))continue;let a=ds(r,"pk"),o=ds(r,"peak");if(!a&&o<62)continue;let l=this.mk(r,t),c=n.ix.get(r);c!=null&&(l.pos=xn[n.r[2][c]]),l.no=c!=null?n.r[3][c]:e.i(1,99);let h=this.hist==="real";l.pt=h?o:Et(Math.round(o*.5+(82-(a||230)*.085)*.5+e.n()*7),50,98),l.o=c!=null&&h?n.r[4][c]:Et(l.pt-e.i(5,16),46,84),l.o=Math.min(l.o,l.pt),this.arch(l),l.br=(a||240+e.r()*60)+e.n()*Math.min(14,(a||200)*.12),this.cls.push(l)}}else{let n=["QB",12,"RB",20,"FB",2,"WR",36,"TE",16,"OT",24,"OG",18,"C",8,"EDGE",30,"DT",24,"LB",28,"CB",34,"S",22,"K",3,"P",3];for(let s=0;s<n.length;s+=2)for(let r=0;r<n[s+1];r++){let a=this.gen(n[s],60,e.i(20,23));a.ag=e.i(21,24),a.by=t-a.ag,a.dy=t;let o=Math.pow(e.r(),2.1);a.pt=Math.round(Et(58+o*38+e.n()*2,50,98)),a.o=Et(a.pt-e.i(6,17),46,83),a.f40=0;let l={QB:1.12,EDGE:1.06,OT:1.05,CB:1.03,WR:1.03,K:.72,P:.7,FB:.75,C:.96,RB:.96}[a.pos]||1;a._v=(a.pt*.62+a.o*.38)*l+e.n()*5.2,this.cls.push(a)}this.cls.sort((s,r)=>r._v-s._v),this.cls.forEach((s,r)=>{s.br=r+1,delete s._v})}this.cls.sort((n,s)=>n.br-s.br).forEach((n,s)=>n.br=s+1)}addPicks(t){this.T.forEach((e,n)=>{for(let s=1;s<=7;s++)this.picks.push({y:t,r:s,o:n,h:n})})}setSched(t,e){this.sch=[];for(let[n,s,r,a]of t.s){let o=h=>e?e[t.t[h]]:t.t[h],l=this.T.findIndex(h=>h.ab===o(s)),c=this.T.findIndex(h=>h.ab===o(r));l<0||c<0||this.sch.push({w:n,a:l,h:c,d:a===1})}this.nw=Math.max(...this.sch.map(n=>n.w))}msg(t,e,n={}){this.inbox.unshift({id:this.mid=(this.mid||0)+1,y:this.y,w:this.wk,ph:this.phase,t,b:e,...n}),this.inbox.length>80&&(this.inbox.length=80)}str(t){let e=this.T[t].pl.filter(o=>!o.inj),n={QB:1,RB:1,WR:3,TE:1,OT:2,OG:2,C:1,EDGE:2,DT:2,LB:3,CB:3,S:2},s={QB:4.2,WR:1,OT:1.1,EDGE:1.3,CB:1.1,RB:.8},r=0,a=0;for(let o in n)e.filter(l=>l.pos===o).sort((l,c)=>c.o-l.o).slice(0,n[o]).forEach(l=>{let c=s[o]||.9;r+=l.o*c,a+=c});return r/a}goal(){let t=this.hum[0],e=[...this.T.keys()].sort((n,s)=>this.str(s)-this.str(n)).indexOf(t)+1;this.goalN=e<=5?12:e<=12?10:e<=21?8:e<=27?6:4,this.goalT=e<=5?"go deep in the playoffs":e<=12?"make the playoffs":e<=21?"finish with a winning record":e<=27?`win at least ${this.goalN} games`:"show clear signs of progress"}capUsed(t){return this.T[t].pl.reduce((e,n)=>e+Ze(n),0)+this.T[t].dead}room(t){return this.cap-this.capUsed(t)}standings(t){let e=t?Da(this.y)[t].map(s=>this.T.findIndex(r=>r.ab===s)).filter(s=>s>=0):[...this.T.keys()],n=s=>(s.rec[0]+s.rec[2]*.5)/Math.max(1,s.rec[0]+s.rec[1]+s.rec[2]);return e.sort((s,r)=>n(this.T[r])-n(this.T[s])||this.T[r].rec[3]-this.T[r].rec[4]-(this.T[s].rec[3]-this.T[s].rec[4]))}game(t){return this.sch.find(e=>e.w===this.wk&&(e.a===t||e.h===t)&&e.hs==null)}mkGame(t){let e=new La(this.T[t.h],this.T[t.a],{seed:Math.floor(this.rng.r()*4e9),y:this.y,week:t.w,playoff:t.po,dome:t.d,neutral:t.sb});for(let n of[t.h,t.a])this.human(n)&&(e.mod[n===t.h?0:1]+=this.talkB||0);return this.talkB=0,e}finish(t,e){t.hs=e.sc[0],t.as=e.sc[1];let n=this.T[t.a],s=this.T[t.h],r=t.hs-t.as;t.po||(s.rec[3]+=t.hs,s.rec[4]+=t.as,n.rec[3]+=t.as,n.rec[4]+=t.hs,r>0?(s.rec[0]++,n.rec[1]++):r<0?(n.rec[0]++,s.rec[1]++):(n.rec[2]++,s.rec[2]++)),[[s,0,r],[n,1,-r]].forEach(([o,l,c])=>{o.streak=c>0?Math.max(1,o.streak+1):c<0?Math.min(-1,o.streak-1):0,o.mor=Et(o.mor+(c>0?3.2:c<0?-3:0)+(65-o.mor)*.08,20,95),o.fan=Et(o.fan+(c>0?1.6:-1.5),5,99);for(let h of o.pl){let u=e.st[l].get(h.id);if(u){if(!t.po){h.ss||(h.ss=new Array(Sr.length).fill(0));for(let d=0;d<Sr.length;d++)h.ss[d]+=u[d]}h.lr=Et(Math.round((u[Ht.rt]+(c>0?.25:-.15))*10)/10,3,10),h.fr=[...(h.fr||[]).slice(-4),h.lr]}else h.lr=0;if(this.human(this.T.indexOf(o))){let d=oi(h),f=Wi(o,h.pos).indexOf(h),g=h.o>=78?1:h.o>=70?.5:0,y=u?u[Ht.snp]>25:0;h.mor=Et(h.mor+(c>0?1.6:c<0?-1.3:0)+(h.inj?0:g&&!y?-1.6*g*(d.amb/10):.3)+(h.lr>=7.5?1.2:h.lr&&h.lr<5.2?-.8:0)+(66-h.mor)*.03,5,100)}}});let a=e.best();if(a){let o=this.P.get(a[1]);o&&(t.mv=o.id)}t.ot=e.q>4;for(let[o,l,c]of e.inj){l.inj=c>0?c:0;let h=o?t.a:t.h;this.human(h)&&c>0&&this.msg(`${l.n} injured`,`${l.injN}. Expected to miss ${c} week${c>1?"s":""}.`,{p:l.id})}}async simOthers(t){let e=this.sch.filter(s=>s.w===this.wk&&s.hs==null&&!this.human(s.a)&&!this.human(s.h)),n=0;for(let s of e)this.finish(s,this.mkGame(s).run()),t&&t(++n/e.length),n%2===0&&await new Promise(r=>setTimeout(r))}async endWeek(){let t=this.rng;for(let r of this.inbox)r.a==="press"&&(r.dn=1);for(let r of this.T)for(let a of r.pl)a.inj>0&&a.inj--;for(let r of this.FA)r.inj>0&&r.inj--;let e=this.hum[0],n=this.T[e],s=this.sch.filter(r=>r.w===this.wk&&(r.a===e||r.h===e)&&r.hs!=null)[0];if(s){let r=s.h===e?s.hs:s.as,a=s.h===e?s.as:s.hs;n.own=Et(n.own+(r>a?2:-2.2)*(n.rec[0]+n.rec[1]>8?1.2:.8),0,100),this.press(s,r,a)}if(this.train(1),this.scoutWeek(1),this.lockerEvents(),this.phase==="reg"){for(let r=0;r<this.T.length;r++)!this.human(r)&&t.r()<.18&&this.aiSign(r);this.wk<=this.nw-7&&t.r()<.28&&this.aiOffer()}if(this.phase==="reg"){if(this.wk>=this.nw){this.startPO();return}this.wk++,this.game(e)||this.msg("Bye week","No game this week. Injured players get an extra week to recover."),n.own<18&&n.rec[0]+n.rec[1]>8&&!this.fired&&(this.fired=1)}else this.nextPO()}seeds(){let t=this.y,e=Da(t),n={};for(let s of["AFC","NFC"]){let r=Object.keys(e).filter(h=>h.startsWith(s)),a=r.map(h=>this.standings(h)[0]),o=this.standings().filter(h=>r.some(u=>e[u].includes(this.T[h].ab))),l=o.filter(h=>a.includes(h)),c=o.filter(h=>!a.includes(h));n[s]=[...l,...c].slice(0,t>=2020?7:6)}return n}startPO(){this.phase="po",this.sd=this.seeds(),this.alive={},this.wk++,this.awards();let t=this.y>=2020?1:2;for(let e in this.sd){let n=this.sd[e];this.alive[e]=n.map((r,a)=>({t:r,s:a+1}));let s=this.alive[e].slice(t);for(;s.length;)this.sch.push({w:this.wk,h:s.shift().t,a:s.pop().t,po:1,d:!1})}this.round=1,this.poCheck()}poCheck(){let t=this.hum[0],e=Object.values(this.alive).flat().some(n=>n.t===t);this.round===1&&this.msg(e?"You made the playoffs":"Season over",e?`You finished ${this.T[t].rec.slice(0,2).join("-")} and earned a seed. Win and keep going.`:`You finished ${this.T[t].rec.slice(0,2).join("-")} and missed the playoffs.`)}nextPO(){let t=this.wk,e=this.sch.filter(s=>s.w===t),n=new Set(e.map(s=>s.hs>s.as?s.a:s.h));for(let s in this.alive)this.alive[s]=this.alive[s].filter(r=>!n.has(r.t));if(this.round===4){let s=e[0],r=s.hs>s.as?s.h:s.a;this.champ=r,this.champs.push([this.y,this.T[r].ab,this.T[s.hs>s.as?s.a:s.h].ab,Math.max(s.hs,s.as),Math.min(s.hs,s.as),s.mv]),this.msg("Champions",`The ${this.name(r,1)} win the title, ${Math.max(s.hs,s.as)}-${Math.min(s.hs,s.as)}.`+(this.human(r)?" That's you.":"")),this.startOff();return}if(this.round++,this.wk++,this.round<4)for(let s in this.alive){let r=[...this.alive[s]].sort((a,o)=>a.s-o.s);for(;r.length;)this.sch.push({w:this.wk,h:r.shift().t,a:r.pop().t,po:1,d:!1})}else this.sch.push({w:this.wk,h:this.alive.AFC[0].t,a:this.alive.NFC[0].t,po:1,sb:1,d:this.rng.r()<.5})}awards(){let t=this.T.flatMap(l=>l.pl).filter(l=>l.ss),e={QB:l=>l.ss[Ht.py]/25+l.ss[Ht.ptd]*6-l.ss[Ht.pi]*5+l.ss[Ht.ry]/10+this.T[l.t].rec[0]*5,RB:l=>(l.ss[Ht.ry]+l.ss[Ht.rey])/10+(l.ss[Ht.rtd]+l.ss[Ht.retd])*5,D:l=>l.ss[Ht.sck]*8+l.ss[Ht.int]*11+l.ss[Ht.pd]*2.4+l.ss[Ht.tk]*.55+l.ss[Ht.ff]*5},n=(l,c)=>l.length?l.reduce((h,u)=>c(u)>c(h)?u:h):null,s=t.filter(l=>["RB","WR","TE"].includes(l.pos)),r=t.filter(l=>["EDGE","DT","LB","CB","S"].includes(l.pos)),a=t.filter(l=>l.pos==="QB"),o=t.filter(l=>l.dy===this.y);this.aw=[["Most valuable player",n(a,e.QB)],["Offensive player",n(s,e.RB)],["Defensive player",n(r,e.D)],["Rookie of the year",n(o.filter(l=>l.pos!=="K"),l=>l.pos==="QB"?e.QB(l)*.8:["RB","WR","TE"].includes(l.pos)?e.RB(l)*1.25:e.D(l)*1.7)]].filter(l=>l[1]).map(l=>[l[0],l[1].id]);for(let[l,c]of this.aw){let h=this.P.get(c);(h.hon??=[]).push([this.y,l])}}startOff(){this.phase="resign";let t=this.hum[0],e=this.T[t],n=e.rec[0];e.own=Et(e.own+(n-this.goalN)*4+(this.champ===t?35:0),0,100);let s=[...this.T.keys()].sort((o,l)=>this.standings().indexOf(l)-this.standings().indexOf(o)),r=new Set(Object.values(this.sd).flat());this.dorder=[...s.filter(o=>!r.has(o)),...s.filter(o=>r.has(o)&&o!==this.champ),this.champ];for(let o of this.T)o.hist.push([this.y,...o.rec.slice(0,3),this.T.indexOf(o)===this.champ?"Champions":r.has(this.T.indexOf(o))?"Playoffs":""]);let a=e.pl.filter(o=>o.c.y<=1&&o.o>=66).length;this.msg("Offseason",`${a} regular${a===1?"":"s"} on expiring deals. Re-sign anyone you want to keep before free agency opens.`),e.own<20&&(this.fired=1)}demand(t,e){let n=oi(t),s=this.T[e],r=1.02+(n.amb-10)*.012-(n.loy-10)*.012*(t.t===e?1:0)+(t.t===e?(65-t.mor)*.004:0)-(s.rec[0]-8)*.008+(t.cold||0)*.08;t.ag>31&&(r*=.95);let a=t.ag>=33?1:t.ag>=30?2:t.o>=80?4:3;return{apy:Math.max(qn(this),Fs(t,this)*r),yr:a}}offer(t,e,n){let s=this.demand(t,e),r=n.apy/s.apy*(1+(n.gt-40)*.0022)*(1-Math.abs(n.yr-s.yr)*.025);return n.apy*(.72+.28)>this.room(e)+(t.t===e?Ze(t):0)+.001?{ok:0,txt:"You don't have the cap space for that."}:t.t===e&&t.mor<22&&r<1.35?{ok:0,txt:`${t.n} is unhappy here and won't discuss it.`}:(t.neg=(t.neg||0)+1,r>=.995?{ok:1}:t.neg>5?(t.cold=1,{ok:0,txt:"His agent has ended talks for now.",end:1}):{ok:0,txt:r>.93?"Close. A little more and he signs.":r>.8?"His agent wants a better number.":"His agent called that offer insulting.",v:r})}sign(t,e,n){let s=Et(n.gt??40,0,90)/100,r=n.apy*s*.8;t.t>=0&&t.t!==e&&(this.T[t.t].pl=this.T[t.t].pl.filter(o=>o!==t));let a=this.FA.indexOf(t);a>=0&&this.FA.splice(a,1),t.c={y:n.yr,s:n.apy-r,b:r},t.t!==e&&(this.T[e].pl.push(t),t.no=t.no||this.rng.i(1,99)),t.t=e,t.neg=0,t.cold=0,t.mor=Et(t.mor+8,0,100),t.ext=1,delete t.exp,this.P.set(t.id,t)}cutCost(t){let e=t.c.b*t.c.y;return{dead:e,save:Ze(t)-e}}cut(t){let e=this.T[t.t];e.dead+=t.c.b*t.c.y,e.pl=e.pl.filter(s=>s!==t);let n=oi(t).led>14||t.o>82;if(this.human(t.t)&&n){for(let s of e.pl)s.mor=Et(s.mor-2.5,0,100);this.msg("Locker room reacts",`Players are upset that ${t.n} was released.`)}t.t=-1,t.c=null,t.o>50?this.FA.push(t):this.P.delete(t.id),this.FA.sort((s,r)=>r.o-s.o)}restructure(t){let e=(t.c.s-qn(this))*.8;return t.c.y<2||e<=0?0:(t.c.s-=e,t.c.b+=e/t.c.y,t.c.rs=(t.c.rs||0)+e/t.c.y,e-e/t.c.y)}async advanceOff(){let t=this.hum[0];if(this.phase==="resign"){for(let e=0;e<this.T.length;e++)if(!this.human(e)){let n=this.T[e].pl.filter(s=>s.c.y<=1).sort((s,r)=>r.o-s.o);for(let s of n){let r=this.demand(s,e),a=s.o>=90?.92:s.o>=80?.66:s.o>=70?.5:.38,o=this.room(e)+this.T[e].pl.filter(l=>l.c.y<=1).reduce((l,c)=>l+Ze(c),0);this.rng.r()<a&&r.apy<o*.45&&s.ag<35+(s.pos==="QB"?4:0)&&this.sign(s,e,{apy:r.apy,yr:r.yr+1,gt:45})}}await this.rollYear(),this.phase="fa",this.faR=1,this.msg("Free agency is open","Four rounds of bidding. Make offers now and players choose at the end of each round.");return}if(this.phase==="fa"){if(this.faRound(),this.faR++,this.faR>4){for(let e of this.FA)e.bids=null;this.phase="predraft",this.scoutWeek(6),this.msg("Combine results are in","Workouts, medicals and interviews have sharpened your scouting reports. Set your draft board.")}else this.scoutWeek(2);return}if(this.phase==="predraft"){this.phase="draft",this.setupDraft();return}if(this.phase==="draft"&&this.dp>=this.dl.length){this.endDraft(),this.phase="camp",this.train(5),this.msg("Training camp","Rosters have a limit of 69 (53 active and 16 practice squad). Get under it before Week 1.");return}this.phase==="camp"&&await this.kickoff()}async rollYear(){let t=this.rng,e=this.y+1,n=await $i(e),s=this.cap,r=this.hist==="real";for(let o of this.T){o.dead=o.dead2,o.dead2=0;let l=[];for(let c of o.pl){if(this.archive(c),c.c.y--,c.ag++,this.age1(c,n,r)){c.c.y>0&&(o.dead+=c.c.b*c.c.y*.5),this.retire(c);continue}c.c.y<=0?(c.c=null,c.t=-1,c.last=o.ab,this.FA.push(c)):l.push(c)}o.pl=l}this.FA=this.FA.filter(o=>((o.c===null||o.t===-1)&&o.last&&o._aged,!0));for(let o of[...this.FA])o.last||(o.ag++,(this.age1(o,n,r)||o.o<50)&&(this.FA.splice(this.FA.indexOf(o),1),this.P.delete(o.id)));for(let o of this.FA)delete o.last;this.y=e,this.cap=n?n.cap:Math.round(s*1.07*10)/10;let a=this.cap/s;if(a>1.12||a<.95)for(let o of this.T)for(let l of o.pl){let c=1+(a-1)*.35;l.c.s*=c}this.addPicks(e+3),this.picks=this.picks.filter(o=>o.y>=e),n&&n.t.length>this.T.length&&this.expand(n),this.FA.sort((o,l)=>l.o-o.o);for(let o of this.T)o.pr=[...o.rec];this.cls.forEach(o=>o.ag=e-o.by)}retire(t){((t.hon||[]).length>1||t.o>85)&&this.hof.push([t.n,t.pos,this.y,(t.hon||[]).length]),this.human(t.t)&&t.o>68&&this.msg(`${t.n} retires`,`The ${br[t.pos].toLowerCase()} calls it a career at ${t.ag-1}.`),this.P.delete(t.id)}age1(t,e,n){let s=this.rng;t.inj=0,t.fr=[],t.e=100;let r={QB:29,RB:25,FB:27,WR:26,TE:27,OT:28,OG:28,C:28,EDGE:27,DT:28,LB:26,CB:26,S:27,K:31,P:31}[t.pos],a=e&&t.id<1e6?e.ix.get(t.id):null,o=(this.human(t.t)&&this.T[t.t].tr||0)*.6+(t.ss&&t.ss[Ht.snp]>400?.6:-.2)+(oi(t).pro-10)*.06,l=t.ag<=r?(t.pt-t.o)*(.24+s.r()*.22)+s.n()*1.5+o:-(t.ag-r)*(t.pos==="QB"?.42:t.pos==="K"||t.pos==="P"?.15:.5)*(.4+s.r())+s.n()*1.4+o*.6;n&&a!=null?(t.o=Et(Math.round(e.r[4][a]*.75+(t.o+l)*.25),40,99),t.pt=Math.max(t.o,e.r[5][a])):(n&&e&&t.id<1e6&&(l-=3),t.o=Et(Math.round(t.o+l),38,99),t.pt=t.ag>r?t.o:Math.max(t.o,t.pt+Math.round(s.n()*1.5)));let c=t.pos==="QB"?39:t.pos==="K"||t.pos==="P"?43:35;return n&&a!=null?t.ag>=c+3:t.ag>=c?s.r()<.5+(t.ag-c)*.15:t.ag>=31&&t.o<66?s.r()<.4:t.ag>26&&t.o<52?s.r()<.35:n&&e&&t.id<1e6&&t.ag>30?s.r()<.5:!1}archive(t){if(!t.ss)return;let e=t.ss.map(s=>Math.round(s*2)/2),n=s=>e[Ht[s]];(t.cs??=[]).push([this.y,n("pa"),n("pc"),n("py"),n("ptd"),n("pi"),n("ra"),n("ry"),n("rtd"),n("rc"),n("rey"),n("retd"),n("tk"),0,n("sck")*2,n("int"),n("pd"),n("fgm"),n("fga"),n("gp")]),t.ss=null}expand(t){let e=t.t.find(r=>!this.t(r));if(!e)return;let n={ab:e,pl:[],mor:65,coach:t.coach[t.t.indexOf(e)],tac:ql("West Coast","3-4 Zone",this.y),dead:0,dead2:0,rec:[0,0,0,0,0],streak:0,fan:75,own:65,hist:[]},s=this.T.length;for(let r of this.T){let a=[...r.pl].sort((o,l)=>l.o-o.o).slice(26,36);for(let o of a.slice(0,2))r.pl=r.pl.filter(l=>l!==o),o.t=s,n.pl.push(o)}this.T.push(n);for(let r=this.y;r<=this.y+3;r++)for(let a=1;a<=7;a++)this.picks.push({y:r,r:a,o:s,h:s});this.dorder.unshift(s),this.fill(n),this.msg("Expansion",`The ${this.name(s,1)} join the league and stock their roster from every other team.`)}need(t,e){let n={QB:1,RB:1,FB:.3,WR:3,TE:1,OT:2,OG:2,C:1,EDGE:2,DT:2,LB:3,CB:3,S:2,K:1,P:1}[e],s=this.T[t].pl.filter(a=>a.pos===e).sort((a,o)=>o.o-a.o),r=0;for(let a=0;a<Math.ceil(n);a++)r+=Math.max(0,82-(s[a]?.o??45));return r/Math.ceil(n)}faRound(){let t=this.rng,e=this.hum[0],n=this.FA.filter(s=>s.o>=58).slice(0,this.faR===1?90:200);for(let s of n){let r=this.demand(s,(s.lt??0)%this.T.length),a=Fs(s,this),o=[];if(s.bids){let d=s.bids.apy*(1+(s.bids.gt-40)*.002)*(1+(this.T[e].rec[0]-8)*.012);s.bids.apy<=this.room(e)+.01&&this.T[e].pl.length<90&&o.push([e,d,s.bids])}let l=[...this.T.keys()].filter(d=>!this.human(d)&&this.room(d)>a*.9&&this.T[d].pl.length<74).map(d=>[d,this.need(d,s.pos)+t.r()*7]).sort((d,f)=>f[1]-d[1]).slice(0,3),c=this.faR===1?s.o>=78?.9:.35:.55;if(t.r()<c)for(let[d,f]of l)f>6&&o.push([d,a*(.84+f*.011+t.r()*.14-(this.faR-1)*.09),null]);if(!o.length)continue;o.sort((d,f)=>f[1]-d[1]);let h=o[0],u=Math.max(qn(this),this.demand(s,h[0]).apy*(1-this.faR*.09));if(h[1]<u){s.bids&&this.msg(`${s.n} turns you down`,"He's waiting for better offers. The price usually falls each round.",{p:s.id}),s.bids=null;continue}if(h[2])this.sign(s,e,h[2]),this.msg(`${s.n} signs`,`${h[2].yr} years at $${h[2].apy.toFixed(1)}M a year.`,{p:s.id});else{s.bids&&this.msg(`${s.n} signs elsewhere`,`He chose the ${this.name(h[0])} at about $${h[1].toFixed(1)}M a year.`),s.bids=null;let d=this.demand(s,h[0]);this.sign(s,h[0],{apy:Math.max(qn(this),h[1]),yr:d.yr,gt:40})}}for(let s of this.FA)s.bids=null}aiSign(t){let e=this.T[t],n=["QB","RB","WR","TE","OT","OG","EDGE","DT","LB","CB","S","K"].map(a=>[a,this.need(t,a)]).sort((a,o)=>o[1]-a[1])[0][0],s=this.FA.find(a=>a.pos===n),r=e.pl.filter(a=>a.pos===n).sort((a,o)=>o.o-a.o)[0];if(s&&this.room(t)>Fs(s,this)&&(!r||s.o>r.o-4)){if(e.pl.length>=69){let a=[...e.pl].sort((o,l)=>o.o-l.o).find(o=>o.pos!=="K"&&o.pos!=="P");this.cut(a)}this.sign(s,t,{apy:Math.max(qn(this),Fs(s,this)*.7),yr:1,gt:10})}}pickNo(t){let e=this.T.length,n=this.dorder?this.dorder.indexOf(t.o):-1,s=t.y===this.y&&this.phase!=="reg"&&this.phase!=="po"&&n>=0?n:this.estPos(t.o);return(t.r-1)*e+s+1}estPos(t){return Math.round(Et([...this.T.keys()].sort((e,n)=>this.str(e)-this.str(n)).indexOf(t)*.6+this.T.length*.2,0,this.T.length-1))}setupDraft(){let t=this.T.length;this.dl=[];for(let e=1;e<=7;e++)for(let n of this.dorder){let s=this.picks.find(r=>r.y===this.y&&r.r===e&&r.o===n);s&&this.dl.push(s)}this.dp=0,this.dn=[]}score(t,e){return(330-t.br)*.24+(t.br<40?(40-t.br)*.55:0)+this.need(e,t.pos)*({QB:.95,K:.05,P:.05,FB:.1,C:.5,OG:.6,S:.7}[t.pos]??.75)*(t.br<70?1:.7)+On(t.id,e)*9}draftPick(t){let e=this.dl[this.dp],n=this.dp+1;this.cls.splice(this.cls.indexOf(t),1),t.pkN=n,t.dy=this.y,t.c={y:4,s:Yl(n,this)*.6,b:Yl(n,this)*.4},t.t=e.h,t.mor=74,t.nw=1,t.no||(t.no=this.rng.i(1,99)),this.T[e.h].pl.push(t),this.P.set(t.id,t),this.dn.push([n,e.r,e.h,t.id,t.br]),this.dp++}autoPick(){let t=this.dl[this.dp].h,e=null,n=-1e9;for(let s of this.cls.slice(0,Math.min(this.cls.length,40))){let r=this.score(s,t);r>n&&(n=r,e=s)}this.draftPick(e)}onClock(){return this.phase==="draft"&&this.dp<this.dl.length&&this.human(this.dl[this.dp].h)}endDraft(){this.cls.slice(0,170).forEach(t=>{t.c=null,t.t=-1,t.ag=this.y-t.by,t.o>=50&&(this.FA.push(t),this.P.set(t.id,t))}),this.FA.sort((t,e)=>e.o-t.o);for(let t=0;t<this.T.length;t++)if(!this.human(t)){let e=this.FA.filter(n=>n.dy===this.y).sort(()=>this.rng.r()-.5).slice(0,4);for(let n of e)this.T[t].pl.length<80&&this.sign(n,t,{apy:qn(this),yr:3,gt:0})}this.picks=this.picks.filter(t=>t.y>this.y)}async kickoff(){let t=this.rng;for(let n=0;n<this.T.length;n++){let s=this.T[n];if(this.human(n))this.fill(s);else for(this.fill(s);s.pl.length>69||this.room(n)<0&&s.pl.length>54;){let r=[...s.pl].sort((a,o)=>this.room(n)<0?Ze(o)/Math.max(4,o.o-50)-Ze(a)/Math.max(4,a.o-50):a.o-o.o).filter(a=>s.pl.filter(o=>o.pos===a.pos).length>({QB:2,K:1,P:1,WR:5,LB:5,CB:5,OT:3,OG:3,C:1,FB:0}[a.pos]??3)&&(this.room(n)>=0||a.o<88));if(!r.length)break;this.cut(r[0])}s.rec=[0,0,0,0,0],s.streak=0,s.mor=Et(65+(s.mor-65)*.4,40,85)}let e=await $i(this.y);if(e)this.setSched(e);else{let n=await $i(Math.max(...Ee.years)),s=qh,r={};for(let a of["AFC","NFC"]){let o=Object.keys(s).filter(c=>c.startsWith(a)),l=[...o].sort(()=>t.r()-.5);o.forEach((c,h)=>{let u=[...s[c]],d=[...s[l[h]]].sort(()=>t.r()-.5);u.forEach((f,g)=>r[f]=d[g])})}this.setSched(n,r)}for(let n of this.T)for(let s of n.pl)s.lr=0,s.nw=0,s.ext=0;this.wk=1,this.phase="reg",this.champ=null,this.know=Object.fromEntries(Object.entries(this.know).filter(([n])=>this.P.has(+n))),this.short=[],this.pressN=0,await this.nextClass(),this.goal(),this.msg(`${this.y} season`,`Week 1 is here. The owner expects you to ${this.goalT}.`)}pval(t,e){let n=t.ag,s={QB:1.75,EDGE:1.2,OT:1.15,WR:1.12,CB:1.1,DT:1,LB:.78,S:.75,TE:.75,OG:.75,C:.65,RB:.62,FB:.1,K:.08,P:.06}[t.pos],r={QB:34,K:40,P:40,RB:26}[t.pos]||29,a=t.o+(t.ag<26?(t.pt-t.o)*.45:0),o=Math.pow(Et((a-56)/40,0,1),2.7)*3300*s*(n>r?Math.max(.15,1-(n-r)*.2):n<25?1.12:1),l=(Fs(t,this)-Ze(t))/this.cap;return o*=Et(1+l*7*(t.c?Math.min(3,t.c.y)/3:.3),.25,1.5),e!=null&&(o*=1+(this.need(e,t.pos)-8)*.012),Math.max(2,o)}kval(t){let e=this.pickNo(t);return(2500*Math.exp(-e/17)+560*Math.exp(-e/62)+6)*Math.pow(.82,Math.max(0,t.y-this.y-(this.phase==="reg"||this.phase==="po"?1:0)))}trade(t,e,n,s,r){let a=(m,x)=>[...m.p.map(w=>this.pval(w,x)),...m.k.map(w=>this.kval(w))].sort((w,T)=>T-w).reduce((w,T,R)=>w+T*(R===0?1:Math.pow(.88,R)),0),o=a(n,e),l=a(s,e),c=l>0?o/(l*1.06+8):o>0?9:0,h=m=>m.p.reduce((x,b)=>x+Ze(b),0),u=m=>m.p.reduce((x,b)=>x+b.c.b*b.c.y,0),d=h(n)-u(n)-s.p.reduce((m,x)=>m+x.c.s,0),f=h(s)-u(s)-n.p.reduce((m,x)=>m+x.c.s,0),g="";if(this.room(t)+d<0?g="This would put you over the cap.":this.room(e)+f<0?g=`The ${this.name(e)} can't fit it under the cap.`:this.phase==="reg"&&this.wk>Math.max(9,this.nw-7)?g="The trade deadline has passed.":this.phase==="po"&&(g="No trades during the playoffs."),r)return{r:c,why:g};if(g||c<1)return{ok:0,why:g||"They turned it down."};let y=(m,x,b)=>{for(let w of m.p){let T=this.T[x];T.dead+=w.c.b*w.c.y,T.pl=T.pl.filter(R=>R!==w),w.c.b=0,w.t=b,this.T[b].pl.push(w),w.mor=Et(w.mor*.5+34,0,100),w.trd=0}for(let w of m.k)w.h=b};if(y(n,t,e),y(s,e,t),this.human(t)){for(let m of n.p)if(oi(m).led>13&&m.o>75)for(let x of this.T[t].pl)x.mor=Et(x.mor-2,0,100)}return this.news.unshift([this.y,this.wk,`${this.ab(t)} send ${this.desc(n)} to ${this.ab(e)} for ${this.desc(s)}`]),this.news.length>40&&(this.news.length=40),{ok:1}}kn(t){return`${t.y} round ${t.r}`+(t.o!==t.h?` (from ${this.ab(t.o)})`:"")}desc(t){return[...t.p.map(e=>e.n),...t.k.map(e=>this.kn(e))].join(", ")||"nothing"}aiOffer(){let t=this.hum[0],e=this.rng,n=this.T[t].pl.filter(s=>s.o>=70&&s.c).sort(()=>e.r()-.5);for(let s of n){let r=[...this.T.keys()].filter(u=>u!==t&&this.need(u,s.pos)>11&&this.room(u)>Ze(s));if(!r.length)continue;let a=e.pick(r),o=this.pval(s,a),l=this.picks.filter(u=>u.h===a).sort((u,d)=>this.kval(d)-this.kval(u)),c=[],h=0;for(let u of l)h+this.kval(u)<o*.98&&c.length<3&&(c.push(u),h+=this.kval(u));if(!(h<o*.72)){this.msg(`${this.name(a)} want ${s.n}`,`They're offering ${c.map(u=>this.kn(u)).join(", ")}.`,{a:"trade",from:a,p:s.id,k:c.map(u=>[u.y,u.r,u.o]),act:1});return}}}kno(t){return t.t===this.hum[0]?100:this.know[t.id]??(t.t>=0||!this.cls.includes(t)?Math.min(80,46+(t.o-60)*.8):t.br<33?22:t.br<100?14:7)}est(t,e="o"){let n=this.kno(t),s=t[e];if(n>=97)return[s,s];let r=(1-n/100)*(e==="pt"?13:9),a=(On(t.id,e==="pt"?51:52)-.5)*r*1.5,o=Et(s+a,40,99);return[Math.round(Math.max(35,o-r*.55)),Math.round(Math.min(99,o+r*.55))]}scoutWeek(t){let e=t*46,n=(o,l)=>{let c=this.kno(o);c<100&&(this.know[o.id]=Math.min(100,c+l))},s=this.short.map(o=>this.cls.find(l=>l.id===o)||this.P.get(o)).filter(Boolean),r=Math.min(16*t,e*.75/Math.max(1,s.length));for(let o of s)n(o,r),e-=r;let a=this.cls.filter(o=>!this.focus||this.focus.split(",").includes(o.pos)).slice(0,this.focus?28:60);for(let o of a)n(o,Math.max(0,e)/a.length*2.2)}train(t){let e=this.T[this.hum[0]],n=e.trn||"Balanced";if(e.tr=n==="Player development"?1.5:n==="Balanced"?.7:0,n==="Match preparation"&&(this.talkB=(this.talkB||0)+.5),n==="Recovery")for(let s of e.pl)s.inj>1&&this.rng.r()<.3&&s.inj--}lockerEvents(){let t=this.rng,e=this.hum[0],n=this.T[e],s=this.leaders();n.mor=Et(n.mor*.7+n.pl.slice().sort((r,a)=>a.o-r.o).slice(0,30).reduce((r,a)=>r+a.mor,0)/30*.3,10,95);for(let r of n.pl)if(r.prom&&this.wk>r.prom.w&&this.phase==="reg"&&((r.prom.k==="play"?(r.ss?.[Ht.snp]||0)-r.prom.v>60:r.ext)?r.mor=Et(r.mor+10,0,100):(r.mor=Et(r.mor-20,0,100),this.msg(`${r.n} feels let down`,"You didn't keep the promise you made him.",{p:r.id})),r.prom=null),r.mor<34&&!r.prom&&r.o>=72&&(!r.cmp||this.wk-r.cmp>4)&&t.r()<.4){r.cmp=this.wk;let a=(r.ss?.[Ht.snp]||0)<this.wk*20,o=r.c.y<=1&&r.o>=78?"contract":a?"play":"losing";this.msg(`${r.n} wants to talk`,{contract:"He wants a new deal before his contract runs out.",play:"He thinks he should be playing more.",losing:"He came here to win and is losing faith."}[o],{a:"talk",p:r.id,why:o,act:1})}}leaders(){return[...this.T[this.hum[0]].pl].map(t=>[t,oi(t).led*3+t.o*.6+(this.y-t.dy)*1.5]).sort((t,e)=>e[1]-t[1]).map(t=>t[0])}talk(t,e,n){let s=oi(t),r=this.rng,a=0,o="";return n==="promise"?(t.prom={k:e==="contract"?"ext":"play",w:this.wk+4,v:t.ss?.[Ht.snp]||0},a=12,o="He takes you at your word. Keep it within four weeks."):n==="explain"?(a=(s.pro+s.tmp-18)*.9+r.n()*3,o=a>0?"He understands and appreciates the honesty.":"He heard you, but he isn't convinced."):n==="praise"?(a=t.lr>=6.8?6:s.pro>12?-1:2,o=a>3?"He walks out lifted.":"He doesn't think he has earned it."):n==="push"?(a=s.amb>11&&s.tmp>8?5:-6,o=a>0?"He likes the challenge.":"He reacts badly to being called out."):n==="firm"&&(a=s.tmp>12?1:-11,o=a>0?"He accepts it.":"He storms out."),t.mor=Et(t.mor+a,0,100),t.tk=this.y*100+this.wk,o}teamTalk(t,e){let n=this.hum[0],s=this.rng,r=this.T[n],a=t.f,o=0,l=0;for(let h of r.pl.slice(0,60)){let u=oi(h),d=a+(u.pro-10)*.05+(t.h&&u.tmp<7?-1:0)+s.n()*.5;d>.3?o++:d<-.3&&l++,h.mor=Et(h.mor+Et(d,-1.5,1.5),0,100)}let c=r.pl.length;return{g:o,b:l,v:Et((o-l)/c*2.2,-2,2)}}press(t,e,n){let s=[],r=e>n,a=this.hum[0],o=this.T[a],l=this.P.get(t.mv),c=o.pl.filter(h=>h.lr&&h.lr<5.2&&h.o>72).sort((h,u)=>h.lr-u.lr)[0];r&&e-n>=17?s.push({q:"A dominant win. Is this team a contender?",a:[["We can beat anyone.",{mor:1.5,own:-1,fan:2}],["One week at a time.",{mor:.3}],["We still made too many mistakes.",{mor:-1,pro:1}]]}):!r&&n-e>=17?s.push({q:"That got out of hand. What went wrong?",a:[["That's on me.",{mor:2,own:-1.5}],["The players know it wasn't good enough.",{mor:-2,own:1}],["We were beaten by a better team.",{mor:0,fan:-2}]]}):s.push(r?{q:"A tight one. What got you over the line?",a:[["Character in that locker room.",{mor:2}],["The game plan worked.",{mor:-.5,own:1}],["Some luck, honestly.",{mor:-1,fan:1}]]}:{q:"So close. How do you respond?",a:[["I'm proud of the effort.",{mor:2}],["Close isn't good enough here.",{mor:-1,own:1,pro:1}],["The officials didn't help.",{mor:1,own:-2,fan:2}]]}),c?s.push({q:`${c.n} had a rough day. Is his place in question?`,p:c.id,a:[["He has my full backing.",{p:7}],["Everyone competes for their job.",{p:-3,pro:1}],["He has to be better.",{p:-9,own:.5}]]}):l&&l.t===a&&s.push({q:`${l.n} was outstanding. How good can he be?`,p:l.id,a:[["Among the best in the league.",{p:7}],["He's doing his job.",{p:0}],["He can still improve a lot.",{p:-1,pro:1}]]}),o.streak<=-3&&s.push({q:"That's another loss. Do you feel your job is at risk?",a:[["I'm only thinking about next week.",{own:1}],["I believe in what we're building.",{mor:1.5}],["That's a question for the owner.",{own:-3}]]}),this.msg("Press conference","Reporters are waiting for you after the game.",{a:"press",qs:s,act:1})}answer(t,e){let n=this.T[this.hum[0]];if(e.mor)for(let s of n.pl)s.mor=Et(s.mor+e.mor,0,100);if(e.own&&(n.own=Et(n.own+e.own,0,100)),e.fan&&(n.fan=Et(n.fan+e.fan,0,100)),e.p!=null&&t.p){let s=this.P.get(t.p);s&&(s.mor=Et(s.mor+e.p,0,100))}if(e.pro)for(let s of n.pl)oi(s).pro>13&&(s.mor=Et(s.mor+1,0,100))}save(){let t=n=>{let s={};for(let r in n){let a=n[r];a==null||a===0||a===""||r==="e"&&a===100||Array.isArray(a)&&!a.length||(s[r]=typeof a=="number"?Math.round(a*1e3)/1e3:a)}if(n.id<1e6)for(let r of["n","h","w","dy","rd","f40"])(r!=="dy"||n.dy===ds(n.id,"dy"))&&delete s[r];return n.c&&(s.c={y:n.c.y,s:+n.c.s.toFixed(3),b:+n.c.b.toFixed(3)}),s},e={...this};return delete e._r,e.rs=this.rng.s,delete e.P,e.T=this.T.map(n=>({...n,pl:n.pl.map(t)})),e.FA=this.FA.map(t),e.cls=this.cls.map(t),this.dl&&(e.dl=this.dl.map(n=>this.picks.indexOf(n))),JSON.stringify(e)}static load(t){let e=JSON.parse(t),n=new i,s=r=>({...r.id<1e6?n.mk0(r.id):{},mor:0,o:60,pt:60,e:100,inj:0,ar:0,no:0,pk:0,rd:0,f40:0,...r,ag:r.ag,t:r.t??0});Object.assign(n,e),n._r=new us(1),n._r.s=e.rs,n.T=e.T.map((r,a)=>({...r,pl:r.pl.map(o=>({...s(o),t:a}))})),n.FA=e.FA.map(r=>({...s(r),t:-1})),n.cls=e.cls.map(r=>({...s(r),t:-1}));for(let r of n.T)for(let a of r.pl)n.P.set(a.id,a);for(let r of n.FA)n.P.set(r.id,r);return e.dl&&(n.dl=e.dl.map(r=>n.picks[r]).filter(Boolean)),n}mk0(t){let e=n=>ds(t,n);return{n:e("n"),h:e("h"),w:e("w"),dy:e("dy"),rd:e("rd"),pk:e("pk"),f40:e("f40"),by:e("by"),pos:xn[e("pos")]}}};var Dh={};lf(Dh,{V:()=>J,art:()=>Kd,dbg:()=>d_,open:()=>Ch,say:()=>Eh});var Au=0,Rc=1,Eu=2;var sa=1,Ru=2,or=3,ns=0,bn=1,Hn=2,Ms=0,lr=1,Cc=2,Pc=3,Ic=4,Cu=5;var bs=100,Pu=101,Iu=102,Lu=103,Du=104,Nu=200,Fu=201,Uu=202,ku=203,Lc=204,Dc=205,Ou=206,Bu=207,zu=208,Gu=209,Vu=210,Hu=211,Wu=212,$u=213,Xu=214,ho=0,uo=1,fo=2,js=3,po=4,mo=5,go=6,xo=7,ra=0,qu=1,Yu=2,vi=0,Nc=1,Fc=2,Uc=3,kc=4,Oc=5,Bc=6,zc=7;var Gc=300,Bi=301,is=302,aa=303,oa=304,_o=1e3,hi=1001,yo=1002,Ge=1003,Vo=1004;var Vc=1005;var vn=1006,Zu=1007;var Ss=1008;var Tn=1009,Hc=1010,Wc=1011,cr=1012,Ho=1013,ti=1014,Un=1015,ei=1016,Wo=1017,$o=1018,ws=1020,$c=35902,Xc=35899,qc=1021,Yc=1022,ni=1023,di=1026,Mi=1027,Xo=1028,qo=1029,ss=1030,Yo=1031;var Zo=1033,la=33776,ca=33777,ha=33778,ua=33779,Jo=35840,Ko=35841,jo=35842,Qo=35843,tl=36196,el=37492,nl=37496,il=37488,sl=37489,da=37490,rl=37491,al=37808,ol=37809,ll=37810,cl=37811,hl=37812,ul=37813,dl=37814,fl=37815,pl=37816,ml=37817,gl=37818,xl=37819,_l=37820,yl=37821,vl=36492,Ml=36494,bl=36495,Sl=36283,wl=36284,fa=36285,Tl=36286;var Lr=2300,vo=2301,lo=2302,vc=2303,Mc=2400,bc=2401,Sc=2402;var Ju=3200;var pa=0,Ku=1,zi="",rn="srgb",Dr="srgb-linear",Nr="linear",Me="srgb";var co=7680;var ju=519,Qu=512,td=513,ed=514,Zc=515,nd=516,id=517,Jc=518,Kc=519,sd=35044,jc=35048;var Qc="300 es",Gn=2e3,Qs=2001;function Mf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var bf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(bf.Float16Array=Float16Array);function Sf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rd(){let i=Fr("canvas");return i.style.display="block",i}var Jh={},tr=null;function th(...i){let t="THREE."+i.shift();tr?tr("log",t,...i):console.log(t,...i)}function ad(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=ad(i);let t="THREE."+i.shift();if(tr)tr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=ad(i);let t="THREE."+i.shift();if(tr)tr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ui(...i){let t=i.join(" ");t in Jh||(Jh[t]=!0,Kt(...i))}function od(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ld={[ho]:ho,[fo]:go,[po]:po,[js]:mo,[uo]:uo,[go]:fo,[xo]:xo,[mo]:js},fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jl=Math.PI/180,Mo=180/Math.PI;function ma(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function wf(i,t){return(i%t+t)%t}function Kl(i,t,e){return(1-e)*i+e*t}function Al(i){return Math.pow(2,Math.floor(Math.log2(i)))}function eh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=eh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Af(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=eh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ah=class ah{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ah.prototype.isVector2=!0;var re=ah,pi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(u!==y||l!==d||c!==f||h!==g){let m=l*d+c*f+h*g+u*y;m<0&&(d=-d,f=-f,g=-g,y=-y,m=-m);let x=1-o;if(m<.9995){let b=Math.acos(m),w=Math.sin(b);x=Math.sin(x*b)/w,o=Math.sin(o*b)/w,l=l*x+d*o,c=c*x+f*o,h=h*x+g*o,u=u*x+y*o}else{l=l*x+d*o,c=c*x+f*o,h=h*x+g*o,u=u*x+y*o;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},oh=class oh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return jl.copy(this).projectOnVector(t),this.sub(jl)}reflect(t){return this.sub(jl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};oh.prototype.isVector3=!0;var q=oh,jl=new q,Kh=new pi,lh=class lh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],y=s[0],m=s[3],x=s[6],b=s[1],w=s[4],T=s[7],R=s[2],S=s[5],p=s[8];return r[0]=a*y+o*b+l*R,r[3]=a*m+o*w+l*S,r[6]=a*x+o*T+l*p,r[1]=c*y+h*b+u*R,r[4]=c*m+h*w+u*S,r[7]=c*x+h*T+u*p,r[2]=d*y+f*b+g*R,r[5]=d*m+f*w+g*S,r[8]=d*x+f*T+g*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ql.makeScale(t,e)),this}rotate(t){return ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ql.makeRotation(-t)),this}translate(t,e){return ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ql.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};lh.prototype.isMatrix3=!0;var ee=lh,Ql=new ee,jh=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qh=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ef(){let i={enabled:!0,workingColorSpace:Dr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Me&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Me&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?Nr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Dr]:{primaries:t,whitePoint:n,transfer:Nr,toXYZ:jh,fromXYZ:Qh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:jh,fromXYZ:Qh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var de=Ef();function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ks,bo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ks===void 0&&(ks=Fr("canvas")),ks.width=t.width,ks.height=t.height;let s=ks.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ks}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ni(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ni(e[n]/255)*255):e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rf=0,er=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=ma(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(tc(s[a].image)):r.push(tc(s[a]))}else r=tc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function tc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var Cf=0,ec=new q,Mn=class i extends fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hi,s=hi,r=vn,a=Ss,o=ni,l=Tn,c=i.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=ma(),this.name="",this.source=new er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ec).x}get height(){return this.source.getSize(ec).y}get depth(){return this.source.getSize(ec).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _o:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case yo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _o:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case yo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Gc;Mn.DEFAULT_ANISOTROPY=1;var ch=class ch{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=fe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],y=l[2],m=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,T=(f+1)/2,R=(x+1)/2,S=(h+d)/4,p=(u+y)/4,v=(g+m)/4;return w>T&&w>R?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=S/n,r=p/n):T>R?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=S/s,r=v/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=p/r,s=v/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-y)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ch.prototype.isVector4=!0;var Pe=ch,So=class extends fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new er(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends So{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ur=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wo=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Go=class Go{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,y,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,y,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=g,x[11]=y,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Go().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),a=1/Os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-y*c,e[9]=-o*l,e[2]=y-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,y=c*u;e[0]=d+y*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=y+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,y=c*u;e[0]=d-y*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=y-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,y=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=y-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-y*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pf,t,If)}lookAt(t,e,n){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),qi.crossVectors(n,In),qi.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),qi.crossVectors(n,In)),qi.normalize(),Na.crossVectors(In,qi),s[0]=qi.x,s[4]=Na.x,s[8]=In.x,s[1]=qi.y,s[5]=Na.y,s[9]=In.y,s[2]=qi.z,s[6]=Na.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],y=n[6],m=n[10],x=n[14],b=n[3],w=n[7],T=n[11],R=n[15],S=s[0],p=s[4],v=s[8],I=s[12],P=s[1],z=s[5],V=s[9],F=s[13],L=s[2],X=s[6],K=s[10],Y=s[14],W=s[3],H=s[7],j=s[11],dt=s[15];return r[0]=a*S+o*P+l*L+c*W,r[4]=a*p+o*z+l*X+c*H,r[8]=a*v+o*V+l*K+c*j,r[12]=a*I+o*F+l*Y+c*dt,r[1]=h*S+u*P+d*L+f*W,r[5]=h*p+u*z+d*X+f*H,r[9]=h*v+u*V+d*K+f*j,r[13]=h*I+u*F+d*Y+f*dt,r[2]=g*S+y*P+m*L+x*W,r[6]=g*p+y*z+m*X+x*H,r[10]=g*v+y*V+m*K+x*j,r[14]=g*I+y*F+m*Y+x*dt,r[3]=b*S+w*P+T*L+R*W,r[7]=b*p+w*z+T*X+R*H,r[11]=b*v+w*V+T*K+R*j,r[15]=b*I+w*F+T*Y+R*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],y=t[7],m=t[11],x=t[15],b=l*f-c*d,w=o*f-c*u,T=o*d-l*u,R=a*f-c*h,S=a*d-l*h,p=a*u-o*h;return e*(y*b-m*w+x*T)-n*(g*b-m*R+x*S)+s*(g*w-y*R+x*p)-r*(g*T-y*S+m*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],y=t[13],m=t[14],x=t[15],b=e*o-n*a,w=e*l-s*a,T=e*c-r*a,R=n*l-s*o,S=n*c-r*o,p=s*c-r*l,v=h*y-u*g,I=h*m-d*g,P=h*x-f*g,z=u*m-d*y,V=u*x-f*y,F=d*x-f*m,L=b*F-w*V+T*z+R*P-S*I+p*v;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/L;return t[0]=(o*F-l*V+c*z)*X,t[1]=(s*V-n*F-r*z)*X,t[2]=(y*p-m*S+x*R)*X,t[3]=(d*S-u*p-f*R)*X,t[4]=(l*P-a*F-c*I)*X,t[5]=(e*F-s*P+r*I)*X,t[6]=(m*T-g*p-x*w)*X,t[7]=(h*p-d*T+f*w)*X,t[8]=(a*V-o*P+c*v)*X,t[9]=(n*P-e*V-r*v)*X,t[10]=(g*S-y*T+x*b)*X,t[11]=(u*T-h*S-f*b)*X,t[12]=(o*I-a*z-l*v)*X,t[13]=(e*z-n*I+s*v)*X,t[14]=(y*w-g*R-m*b)*X,t[15]=(h*R-u*w+d*b)*X,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,y=a*h,m=a*u,x=o*u,b=l*c,w=l*h,T=l*u,R=n.x,S=n.y,p=n.z;return s[0]=(1-(y+x))*R,s[1]=(f+T)*R,s[2]=(g-w)*R,s[3]=0,s[4]=(f-T)*S,s[5]=(1-(d+x))*S,s[6]=(m+b)*S,s[7]=0,s[8]=(g+w)*p,s[9]=(m-b)*p,s[10]=(1-(d+y))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Os.set(s[0],s[1],s[2]).length(),o=Os.set(s[4],s[5],s[6]).length(),l=Os.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Yn.copy(this);let c=1/a,h=1/o,u=1/l;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,e.setFromRotationMatrix(Yn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Gn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===Gn)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Qs)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Gn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===Gn)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===Qs)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Go.prototype.isMatrix4=!0;var _e=Go,Os=new q,Yn=new _e,Pf=new q(0,0,0),If=new q(1,1,1),qi=new q,Na=new q,In=new q,tu=new _e,eu=new pi,mi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eu.setFromEuler(this),this.setFromQuaternion(eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Lf=0,nu=new q,Bs=new pi,Ci=new _e,Fa=new q,Ar=new q,Df=new q,Nf=new pi,iu=new q(1,0,0),su=new q(0,1,0),ru=new q(0,0,1),au={type:"added"},Ff={type:"removed"},zs={type:"childadded",child:null},nc={type:"childremoved",child:null},ic=!0,sc=!0,Ke=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=ma(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new q,e=new mi,n=new pi,s=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new ee}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=ic,this.matrixWorldAutoUpdate=sc,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(iu,t)}rotateY(t){return this.rotateOnAxis(su,t)}rotateZ(t){return this.rotateOnAxis(ru,t)}translateOnAxis(t,e){return nu.copy(t).applyQuaternion(this.quaternion),this.position.add(nu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(iu,t)}translateY(t){return this.translateOnAxis(su,t)}translateZ(t){return this.translateOnAxis(ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fa.copy(t):Fa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Ar,Fa,this.up):Ci.lookAt(Fa,Ar,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(Ci),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(au),zs.child=t,this.dispatchEvent(zs),zs.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ff),nc.child=t,this.dispatchEvent(nc),nc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(au),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,t,Df),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,Nf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ic}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ic=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sc=t}};Ke.DEFAULT_UP=new q(0,1,0);var _s=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Uf={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _s,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _s,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _s,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),x=this._getHandJoint(c,y);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Uf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _s;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},fs={h:0,s:0,l:0};function rc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=wf(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=rc(a,r,t+1/3),this.g=rc(a,r,t),this.b=rc(a,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=cd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return de.workingToColorSpace(dn.copy(this),t),Math.round(fe(dn.r*255,0,255))*65536+Math.round(fe(dn.g*255,0,255))*256+Math.round(fe(dn.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(dn.copy(this),e);let n=dn.r,s=dn.g,r=dn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=rn){de.workingToColorSpace(dn.copy(this),t);let e=dn.r,n=dn.g,s=dn.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zn),t.getHSL(fs),Zn.s===0&&(Zn.h=fs.h),fs.s===0&&(fs.h=Zn.h);let n=Kl(Zn.h,fs.h,e),s=Kl(Zn.s,fs.s,e),r=Kl(Zn.l,fs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Qt;Qt.NAMES=cd;var Or=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Qt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Br=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Jn=new q,Pi=new q,ac=new q,Ii=new q,Gs=new q,Vs=new q,ou=new q,oc=new q,lc=new q,cc=new q,hc=new Pe,uc=new Pe,dc=new Pe,zr=class i{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Jn.subVectors(t,e),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Jn.subVectors(s,e),Pi.subVectors(n,e),ac.subVectors(t,e);let a=Jn.dot(Jn),o=Jn.dot(Pi),l=Jn.dot(ac),c=Pi.dot(Pi),h=Pi.dot(ac),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(a,Ii.y),l.addScaledVector(o,Ii.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return hc.setScalar(0),uc.setScalar(0),dc.setScalar(0),hc.fromBufferAttribute(t,e),uc.fromBufferAttribute(t,n),dc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(hc,r.x),a.addScaledVector(uc,r.y),a.addScaledVector(dc,r.z),a}static isFrontFacing(t,e,n,s){return Jn.subVectors(n,e),Pi.subVectors(t,e),Jn.cross(Pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),Jn.cross(Pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Gs.subVectors(s,n),Vs.subVectors(r,n),oc.subVectors(t,n);let l=Gs.dot(oc),c=Vs.dot(oc);if(l<=0&&c<=0)return e.copy(n);lc.subVectors(t,s);let h=Gs.dot(lc),u=Vs.dot(lc);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Gs,a);cc.subVectors(t,r);let f=Gs.dot(cc),g=Vs.dot(cc);if(g>=0&&f<=g)return e.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Vs,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return ou.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(ou,o);let x=1/(m+y+d);return a=y*x,o=d*x,e.copy(n).addScaledVector(Gs,a).addScaledVector(Vs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gi=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Kn):Kn.fromBufferAttribute(r,a),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ua.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ua.copy(n.boundingBox)),Ua.applyMatrix4(t.matrixWorld),this.union(Ua)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Er),ka.subVectors(this.max,Er),Hs.subVectors(t.a,Er),Ws.subVectors(t.b,Er),$s.subVectors(t.c,Er),!fc(kf,Hs,Ws,$s,ka)))return!1;Yi.subVectors(Ws,Hs),Zi.subVectors($s,Ws),ps.subVectors(Hs,$s);let e=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-ps.z,ps.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,ps.z,0,-ps.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-ps.y,ps.x,0];return fc(e,Hs,Ws,$s,ka)?(Oa.crossVectors(Yi,Zi),e=[Oa.x,Oa.y,Oa.z],fc(e,Hs,Ws,$s,ka)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Li=[new q,new q,new q,new q,new q,new q,new q,new q],Kn=new q,Ua=new gi,Hs=new q,Ws=new q,$s=new q,Yi=new q,Zi=new q,ps=new q,Er=new q,ka=new q,Oa=new q,ms=new q,kf=[1,0,0,0,1,0,0,0,1];function fc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ms.fromArray(i,r);let o=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=t.dot(ms),c=e.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Je=new q,Ba=new re,Of=0,Dn=class extends fi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Of++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sd,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=t!==void 0?eh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ba.fromBufferAttribute(this,e),Ba.applyMatrix3(t),this.setXY(e,Ba.x,Ba.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Tf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Af(t,this.array)}};var Gr=class extends Dn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Vr=class extends Dn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Re=class extends Dn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Bf=new gi,Rr=new q,pc=new q,Fi=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Bf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rr.subVectors(t,this.center);let e=Rr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Rr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rr.copy(t.center).add(pc)),this.expandByPoint(Rr.copy(t.center).sub(pc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zf=0,zn=new _e,mc=new Ke,Xs=new q,Ln=new gi,Cr=new gi,li=new q,za=new q,Ga=new q,fn=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=ma(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mf(t)?Vr:Gr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,n){return zn.makeTranslation(t,e,n),this.applyMatrix4(zn),this}scale(t,e,n){return zn.makeScale(t,e,n),this.applyMatrix4(zn),this}lookAt(t){return mc.lookAt(t),mc.updateMatrix(),this.applyMatrix4(mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Re(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(za.addVectors(this.boundingBox.min,Ln.min),Ga.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(za),this.boundingBox.expandByPoint(Ga)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Cr.setFromBufferAttribute(o),this.morphTargetsRelative?(za.addVectors(Ln.min,Cr.min),Ga.addVectors(Ln.max,Cr.max),Ln.expandByPoint(za),Ln.expandByPoint(Ga)):(Ln.expandByPoint(Cr.min),Ln.expandByPoint(Cr.max))}Ln.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)li.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(li));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)li.fromBufferAttribute(o,c),l&&(Xs.fromBufferAttribute(t,c),li.add(Xs)),s=Math.max(s,n.distanceToSquared(li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Dn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new q,l[I]=new q;let h=new q,u=new q,d=new q,f=new re,g=new re,y=new re,m=new q,x=new q;function b(I,P,z){c[I]=c[P]=c[z]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,z),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,P),y.fromBufferAttribute(r,z),u.sub(h),d.sub(h),g.sub(f),y.sub(f);let V=1/(g.x*y.y-y.x*g.y);isFinite(V)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(d,-g.y).multiplyScalar(V),x.copy(d).multiplyScalar(g.x).addScaledVector(u,-y.x).multiplyScalar(V),o[I].add(m),o[P].add(m),o[z].add(m),l[I].add(x),l[P].add(x),l[z].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,P=w.length;I<P;++I){let z=w[I],V=z.start,F=z.count;for(let L=V,X=Math.min(t.count,V+F);L<X;L+=3)b(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let T=new q,R=new q,S=new q,p=new q;function v(I){S.fromBufferAttribute(s,I),p.copy(S);let P=o[I];T.copy(P),T.sub(S.multiplyScalar(S.dot(P))).normalize(),T.lengthSq()===0&&(Math.abs(p.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(p,T).normalize()),R.crossVectors(p,P);let V=R.dot(l[I])<0?-1:1;a.setXYZW(I,T.x,T.y,T.z,V)}for(let I=0,P=n.count;I<P;++I)c[I]&&v(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Dn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new q,r=new q,a=new q,o=new q,l=new q,c=new q,h=new q,u=new q;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),y=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)li.fromBufferAttribute(t,e),li.normalize(),t.setXYZ(e,li.x,li.y,li.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let x=0;x<h;x++)d[g++]=c[f++]}return new Dn(d,h,u)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var gc=new q,Gf=new q,Vf=new ee,jn=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=gc.subVectors(n,e).cross(Gf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(gc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Vf.getNormalMatrix(t),s=this.coplanarPoint(gc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Hf=0,xi=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=ma(),this.name="",this.type="Material",this.blending=lr,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lc,this.blendDst=Dc,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=co,this.stencilZFail=co,this.stencilZPass=co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new jn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new re().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Di=new q,xc=new q,Va=new q,Ha=new q,Hr=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Di.copy(this.origin).addScaledVector(this.direction,e),Di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xc.copy(t).add(e).multiplyScalar(.5),Va.copy(e).sub(t).normalize(),Ha.copy(this.origin).sub(xc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Va),o=Ha.dot(this.direction),l=-Ha.dot(Va),c=Ha.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(xc).addScaledVector(Va,d),f}intersectSphere(t,e){if(t.radius<0)return null;Di.subVectors(t.center,this.origin);let n=Di.dot(this.direction),s=Di.dot(Di)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Di)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,g=e.x-a.x,y=e.y-a.y,m=e.z-a.z,x=n.x-a.x,b=n.y-a.y,w=n.z-a.z,T=Math.abs(l),R=Math.abs(c),S=Math.abs(h),p,v,I,P,z,V,F,L,X,K,Y,W;if(T>=R&&T>=S?(I=l,V=u,X=g,W=x,l>=0?(p=c,v=h,P=d,z=f,F=y,L=m,K=b,Y=w):(p=h,v=c,P=f,z=d,F=m,L=y,K=w,Y=b)):R>=S?(I=c,V=d,X=y,W=b,c>=0?(p=h,v=l,P=f,z=u,F=m,L=g,K=w,Y=x):(p=l,v=h,P=u,z=f,F=g,L=m,K=x,Y=w)):(I=h,V=f,X=m,W=w,h>=0?(p=l,v=c,P=u,z=d,F=g,L=y,K=x,Y=b):(p=c,v=l,P=d,z=u,F=y,L=g,K=b,Y=x)),I===0)return null;let H=p/I,j=v/I,dt=1/I,Z=P-H*V,Ft=z-j*V,tt=F-H*X,bt=L-j*X,Nt=K-H*W,Gt=Y-j*W,St=Nt*bt-Gt*tt,qt=Z*Gt-Ft*Nt,Ue=tt*Ft-bt*Z;if(s){if(St<0||qt<0||Ue<0)return null}else if((St<0||qt<0||Ue<0)&&(St>0||qt>0||Ue>0))return null;let Vt=St+qt+Ue;if(Vt===0)return null;let ae=dt*(St*V+qt*X+Ue*W);return(Vt>0?ae<0:ae>0)?null:this.at(ae/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_i=class extends xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=ra,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},lu=new _e,gs=new Hr,Wa=new Fi,cu=new q,$a=new q,Xa=new q,qa=new q,hu=new q,uu=new q,du=new q,Ya=new re,Za=new re,Ja=new re,_c=new Pe,Ka=new Pe,fu=new q,ja=new q,Be=class extends Ke{constructor(t=new fn,e=new _i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ka.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(_c.fromBufferAttribute(a[c],e),o?Ka.addScaledVector(_c,u):Ka.addScaledVector(_c.sub(n),u))}n.add(Ka)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(r),gs.copy(t.ray).recast(t.near),!(Wa.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Wa,cu)===null||gs.origin.distanceToSquared(cu)>(t.far-t.near)**2))&&(lu.copy(r).invert(),gs.copy(t.ray).applyMatrix4(lu),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let m=d[g],x=a[m.materialIndex],b=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let T=b,R=w;T<R;T+=3){let S=o.getX(T),p=o.getX(T+1),v=o.getX(T+2);s=Qa(this,x,t,n,c,h,u,S,p,v),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=g,x=y;m<x;m+=3){let b=o.getX(m),w=o.getX(m+1),T=o.getX(m+2);s=Qa(this,a,t,n,c,h,u,b,w,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let m=d[g],x=a[m.materialIndex],b=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let T=b,R=w;T<R;T+=3){let S=T,p=T+1,v=T+2;s=Qa(this,x,t,n,c,h,u,S,p,v),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=g,x=y;m<x;m+=3){let b=m,w=m+1,T=m+2;s=Qa(this,a,t,n,c,h,u,b,w,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Wf(i,t,e,n,s,r,a,o){let l;if(t.side===bn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ns,o),l===null)return null;ja.copy(o),ja.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ja);return c<e.near||c>e.far?null:{distance:c,point:ja.clone(),object:i}}function Qa(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,$a),i.getVertexAttribute("position",l,Xa),i.getVertexAttribute("position",c,qa);let h=Wf(i,t,e,n,$a,Xa,qa,fu);if(h){let u=new q;zr.getBarycoord(fu,$a,Xa,qa,u),s&&(i.getVertexAttribute("uv",o,Ya),i.getVertexAttribute("uv",l,Za),i.getVertexAttribute("uv",c,Ja),h.uv=new re().addScaledVector(Ya,u.x).addScaledVector(Za,u.y).addScaledVector(Ja,u.z)),r&&(i.getVertexAttribute("uv1",o,Ya),i.getVertexAttribute("uv1",l,Za),i.getVertexAttribute("uv1",c,Ja),h.uv1=new re().addScaledVector(Ya,u.x).addScaledVector(Za,u.y).addScaledVector(Ja,u.z)),a&&(i.getVertexAttribute("normal",o,hu),i.getVertexAttribute("normal",l,uu),i.getVertexAttribute("normal",c,du),h.normal=new q().addScaledVector(hu,u.x).addScaledVector(uu,u.y).addScaledVector(du,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new q,materialIndex:0};zr.getNormal($a,Xa,qa,d.normal),h.face=d,h.barycoord=u}return h}var Wr=class extends Mn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ge,h=Ge,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $r=class extends Dn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qs=new _e,pu=new _e,to=[],mu=new gi,$f=new _e,Pr=new Be,Ir=new Fi,ir=class extends Be{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $r(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$f)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),mu.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(mu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),Ir.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Ir)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Pr.geometry=this.geometry,Pr.material=this.material,Pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(n),t.ray.intersectsSphere(Ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qs),pu.multiplyMatrices(n,qs),Pr.matrixWorld=pu,Pr.raycast(t,to);for(let a=0,o=to.length;a<o;a++){let l=to[a];l.instanceId=r,l.object=this,e.push(l)}to.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new $r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wr(new Float32Array(s*this.count),s,this.count,Xo,Un));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},xs=new Fi,Xf=new re(.5,.5),eo=new q,Ki=class{constructor(t=new jn,e=new jn,n=new jn,s=new jn,r=new jn,a=new jn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],y=r[9],m=r[10],x=r[11],b=r[12],w=r[13],T=r[14],R=r[15];if(s[0].setComponents(c-a,f-h,x-g,R-b).normalize(),s[1].setComponents(c+a,f+h,x+g,R+b).normalize(),s[2].setComponents(c+o,f+u,x+y,R+w).normalize(),s[3].setComponents(c-o,f-u,x-y,R-w).normalize(),n)s[4].setComponents(l,d,m,T).normalize(),s[5].setComponents(c-l,f-d,x-m,R-T).normalize();else if(s[4].setComponents(c-l,f-d,x-m,R-T).normalize(),e===Gn)s[5].setComponents(c+l,f+d,x+m,R+T).normalize();else if(e===Qs)s[5].setComponents(l,d,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){xs.center.set(0,0,0);let e=Xf.distanceTo(t.center);return xs.radius=.7071067811865476+e,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(eo.x=s.normal.x>0?t.max.x:t.min.x,eo.y=s.normal.y>0?t.max.y:t.min.y,eo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(eo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gu=new _e,To=class i{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];gu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ki),n[s].setFromProjectionMatrix(gu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ki),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var sr=class extends xi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},xu=new _e,wc=new Hr,no=new Fi,io=new q,Xr=class extends Ke{constructor(t=new fn,e=new sr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(s),no.radius+=r,t.ray.intersectsSphere(no)===!1)return;xu.copy(s).invert(),wc.copy(t.ray).applyMatrix4(xu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,y=f;g<y;g++){let m=c.getX(g);io.fromBufferAttribute(u,m),_u(io,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,y=f;g<y;g++)io.fromBufferAttribute(u,g),_u(io,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _u(i,t,e,n,s,r,a){let o=wc.distanceSqToPoint(i);if(o<e){let l=new q;wc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var qr=class extends Mn{constructor(t=[],e=Bi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ys=class extends Mn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ui=class extends Mn{constructor(t,e,n=ti,s,r,a,o=Ge,l=Ge,c,h=di,u=1){if(h!==di&&h!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Yr=class extends Ui{constructor(t,e=ti,n=Bi,s,r,a=Ge,o=Ge,l,c=di){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Zr=class extends Mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ki=class i extends fn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(u,2));function g(y,m,x,b,w,T,R,S,p,v,I){let P=T/p,z=R/v,V=T/2,F=R/2,L=S/2,X=p+1,K=v+1,Y=0,W=0,H=new q;for(let j=0;j<K;j++){let dt=j*z-F;for(let Z=0;Z<X;Z++){let Ft=Z*P-V;H[y]=Ft*b,H[m]=dt*w,H[x]=L,c.push(H.x,H.y,H.z),H[y]=0,H[m]=0,H[x]=S>0?1:-1,h.push(H.x,H.y,H.z),u.push(Z/p),u.push(1-j/v),Y+=1}}for(let j=0;j<v;j++)for(let dt=0;dt<p;dt++){let Z=d+dt+X*j,Ft=d+dt+X*(j+1),tt=d+(dt+1)+X*(j+1),bt=d+(dt+1)+X*j;l.push(Z,Ft,bt),l.push(Ft,tt,bt),W+=6}o.addGroup(f,W,I),f+=W,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Jr=class i extends fn{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,g=n*2+r,y=s+1,m=new q,x=new q;for(let b=0;b<=g;b++){let w=0,T=0,R=0,S=0;if(b<=n){let I=b/n,P=I*Math.PI/2;T=-h-t*Math.cos(P),R=t*Math.sin(P),S=-t*Math.cos(P),w=I*u}else if(b<=n+r){let I=(b-n)/r;T=-h+I*e,R=t,S=0,w=u+I*d}else{let I=(b-n-r)/n,P=I*Math.PI/2;T=h+t*Math.sin(P),R=t*Math.cos(P),S=t*Math.sin(P),w=u+d+I*u}let p=Math.max(0,Math.min(1,w/f)),v=0;b===0?v=-.5/s:b===g&&(v=.5/s);for(let I=0;I<=s;I++){let P=I/s,z=P*Math.PI*2,V=Math.sin(z),F=Math.cos(z);x.x=-R*F,x.y=T,x.z=R*V,o.push(x.x,x.y,x.z),m.set(-R*F,S,R*V),m.normalize(),l.push(m.x,m.y,m.z),c.push(P+v,p)}if(b>0){let I=(b-1)*y;for(let P=0;P<s;P++){let z=I+P,V=I+P+1,F=b*y+P,L=b*y+P+1;a.push(z,V,F),a.push(V,L,F)}}}this.setIndex(a),this.setAttribute("position",new Re(o,3)),this.setAttribute("normal",new Re(l,3)),this.setAttribute("uv",new Re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Kr=class i extends fn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new q,h=new re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Re(a,3)),this.setAttribute("normal",new Re(o,3)),this.setAttribute("uv",new Re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ji=class i extends fn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,y=[],m=n/2,x=0;b(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Re(u,3)),this.setAttribute("normal",new Re(d,3)),this.setAttribute("uv",new Re(f,2));function b(){let T=new q,R=new q,S=0,p=(e-t)/n;for(let v=0;v<=r;v++){let I=[],P=v/r,z=P*(e-t)+t;for(let V=0;V<=s;V++){let F=V/s,L=F*l+o,X=Math.sin(L),K=Math.cos(L);R.x=z*X,R.y=-P*n+m,R.z=z*K,u.push(R.x,R.y,R.z),T.set(X,p,K).normalize(),d.push(T.x,T.y,T.z),f.push(F,1-P),I.push(g++)}y.push(I)}for(let v=0;v<s;v++)for(let I=0;I<r;I++){let P=y[I][v],z=y[I+1][v],V=y[I+1][v+1],F=y[I][v+1];(t>0||I!==0)&&(h.push(P,z,F),S+=3),(e>0||I!==r-1)&&(h.push(z,V,F),S+=3)}c.addGroup(x,S,0),x+=S}function w(T){let R=g,S=new re,p=new q,v=0,I=T===!0?t:e,P=T===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,m*P,0),d.push(0,P,0),f.push(.5,.5),g++;let z=g;for(let V=0;V<=s;V++){let L=V/s*l+o,X=Math.cos(L),K=Math.sin(L);p.x=I*K,p.y=m*P,p.z=I*X,u.push(p.x,p.y,p.z),d.push(0,P,0),S.x=X*.5+.5,S.y=K*.5*P+.5,f.push(S.x,S.y),g++}for(let V=0;V<s;V++){let F=R+V,L=z+V;T===!0?h.push(L,L+1,F):h.push(L+1,L,F),v+=3}c.addGroup(x,v,T===!0?1:2),x+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Vn=class i extends fn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],y=[],m=[];for(let x=0;x<h;x++){let b=x*d-a;for(let w=0;w<c;w++){let T=w*u-r;g.push(T,-b,0),y.push(0,0,1),m.push(w/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let b=0;b<o;b++){let w=b+c*x,T=b+c*(x+1),R=b+1+c*(x+1),S=b+1+c*x;f.push(w,T,S),f.push(T,R,S)}this.setIndex(f),this.setAttribute("position",new Re(g,3)),this.setAttribute("normal",new Re(y,3)),this.setAttribute("uv",new Re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Qn=class i extends fn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new q,d=new q,f=[],g=[],y=[],m=[];for(let x=0;x<=n;x++){let b=[],w=x/n,T=a+w*o,R=t*Math.cos(T),S=Math.sqrt(t*t-R*R),p=0;x===0&&a===0?p=.5/e:x===n&&l===Math.PI&&(p=-.5/e);for(let v=0;v<=e;v++){let I=v/e,P=s+I*r;u.x=-S*Math.cos(P),u.y=R,u.z=S*Math.sin(P),g.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),m.push(I+p,1-w),b.push(c++)}h.push(b)}for(let x=0;x<n;x++)for(let b=0;b<e;b++){let w=h[x][b+1],T=h[x][b],R=h[x+1][b],S=h[x+1][b+1];(x!==0||a>0)&&f.push(w,T,S),(x!==n-1||l<Math.PI)&&f.push(T,R,S)}this.setIndex(f),this.setAttribute("position",new Re(g,3)),this.setAttribute("normal",new Re(y,3)),this.setAttribute("uv",new Re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var rr=class i extends fn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new q,f=new q,g=new q;for(let y=0;y<=n;y++){let m=a+y/n*o;for(let x=0;x<=s;x++){let b=x/s*r;f.x=(t+e*Math.cos(m))*Math.cos(b),f.y=(t+e*Math.cos(m))*Math.sin(b),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(b),d.y=t*Math.sin(b),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(x/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let x=(s+1)*y+m-1,b=(s+1)*(y-1)+m-1,w=(s+1)*(y-1)+m,T=(s+1)*y+m;l.push(x,b,T),l.push(b,w,T)}this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ts(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(yu(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(yu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function pn(i){let t={};for(let e=0;e<i.length;e++){let n=Ts(i[e]);for(let s in n)t[s]=n[s]}return t}function yu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function qf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var hd={clone:Ts,merge:pn},Yf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yi=class extends xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yf,this.fragmentShader=Zf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ts(t.uniforms),this.uniformsGroups=qf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new _e().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ao=class extends yi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var vs=class extends xi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Qt(16777215),this.specular=new Qt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pa,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=ra,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Oi=class extends xi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pa,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=ra,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Eo=class extends xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ro=class extends xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ys(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function so(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Qi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Co=class extends Qi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mc,endingEnd:Mc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case bc:r=t,o=2*e-n;break;case Sc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case bc:a=t,l=2*n-e;break;case Sc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),y=g*g,m=y*g,x=-d*m+2*d*y-d*g,b=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*g+1,w=(-1-f)*m+(1.5+f)*y+.5*g,T=f*m-f*y;for(let R=0;R!==o;++R)r[R]=x*a[h+R]+b*a[c+R]+w*a[l+R]+T*a[u+R];return r}},Po=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Io=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Lo=class extends Qi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),y=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*g;return r}let d=o*2,f=t-1;for(let g=0;g!==o;++g){let y=a[c+g],m=a[l+g],x=f*d+g*2,b=u[x],w=u[x+1],T=t*d+g*2,R=h[T],S=h[T+1],p=Kf(n,e,b,R,s);r[g]=ud(p,y,w,S,m)}return r}};function ud(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Jf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Kf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=ud(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Jf(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Fn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ys(e,this.TimeBufferType),this.values=Ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ys(t.times,Array),values:Ys(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),so(t.settings)&&(n.settings={inTangents:Ys(t.settings.inTangents,Array),outTangents:Ys(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Io(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Lo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Lr:e=this.InterpolantFactoryMethodDiscrete;break;case vo:e=this.InterpolantFactoryMethodLinear;break;case lo:e=this.InterpolantFactoryMethodSmooth;break;case vc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lr;case this.InterpolantFactoryMethodLinear:return vo;case this.InterpolantFactoryMethodSmooth:return lo;case this.InterpolantFactoryMethodBezier:return vc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;so(this.settings)&&(vu(this.settings.inTangents,t),vu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;so(this.settings)&&(Mu(this.settings.inTangents,t),Mu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Sf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===lo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let y=e[u+g];if(y!==e[d+g]||y!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,so(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Mu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=vo;var ts=class extends Fn{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Lr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};Do.prototype.ValueTypeName="color";var No=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};No.prototype.ValueTypeName="number";var Fo=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)pi.slerpFlat(r,0,a,c-o,a,c,l);return r}},jr=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Fo(this.times,this.values,this.getValueSize(),t)}};jr.prototype.ValueTypeName="quaternion";jr.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Fn{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Lr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};Uo.prototype.ValueTypeName="vector";var ko=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dd=new ko,Oo=class{constructor(t){this.manager=t!==void 0?t:dd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Oo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qr=class extends Ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ta=class extends Qr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},yc=new _e,bu=new q,Su=new q,Bo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ki,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;bu.setFromMatrixPosition(t.matrixWorld),e.position.copy(bu),Su.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Su),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){yc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(yc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Qs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(yc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ro=new q,ao=new pi,ci=new q,ea=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ro,ao,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ro,ao,ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ro,ao,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ro,ao,ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ji=new q,wu=new re,Tu=new re,yn=class extends ea{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Mo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mo*2*Math.atan(Math.tan(Jl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,wu,Tu),e.subVectors(Tu,wu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var na=class extends ea{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Tc=class extends Bo{constructor(){super(new na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ia=class extends Qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new Tc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Zs=-90,Js=1,ar=class extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Zs,Js,t,e);s.layers=this.layers,this.add(s);let r=new yn(Zs,Js,t,e);r.layers=this.layers,this.add(r);let a=new yn(Zs,Js,t,e);a.layers=this.layers,this.add(a);let o=new yn(Zs,Js,t,e);o.layers=this.layers,this.add(o);let l=new yn(Zs,Js,t,e);l.layers=this.layers,this.add(l);let c=new yn(Zs,Js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},zo=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ih="\\[\\]\\.:\\/",jf=new RegExp("["+ih+"]","g"),sh="[^"+ih+"]",Qf="[^"+ih.replace("\\.","")+"]",tp=/((?:WC+[\/:])*)/.source.replace("WC",sh),ep=/(WCOD+)?/.source.replace("WCOD",Qf),np=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sh),ip=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sh),sp=new RegExp("^"+tp+ep+np+ip+"$"),rp=["material","materials","bones","map"],oo=["__proto__","constructor","prototype"],Ac=class{constructor(t,e,n){let s=n||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jf,"")}static parseTrackName(t){let e=sp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);rp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(oo.includes(n)||oo.includes(e.objectIndex)||oo.includes(s)||oo.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=Ac;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $_=new Float32Array(1);var hh=class hh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};hh.prototype.isMatrix2=!0;var Ec=hh;function rh(i,t,e,n){let s=ap(n);switch(e){case qc:return i*t;case Xo:return i*t/s.components*s.byteLength;case qo:return i*t/s.components*s.byteLength;case ss:return i*t*2/s.components*s.byteLength;case Yo:return i*t*2/s.components*s.byteLength;case Yc:return i*t*3/s.components*s.byteLength;case ni:return i*t*4/s.components*s.byteLength;case Zo:return i*t*4/s.components*s.byteLength;case la:case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ko:case Qo:return Math.max(i,16)*Math.max(t,8)/4;case Jo:case jo:return Math.max(i,8)*Math.max(t,8)/2;case tl:case el:case il:case sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nl:case da:case rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ol:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case dl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case fl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case vl:case Ml:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Sl:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fa:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ap(i){switch(i){case Tn:case Hc:return{byteLength:1,components:1};case cr:case Wc:case ei:return{byteLength:2,components:1};case Wo:case $o:return{byteLength:2,components:4};case ti:case Ho:case Un:return{byteLength:4,components:1};case $c:case Xc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Nd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function lp(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let y=d[f],m=d[g];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++f,d[f]=m)}d.length=f+1;for(let g=0,y=d.length;g<y;g++){let m=d[g];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var cp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hp=`#ifdef USE_ALPHAHASH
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
#endif`,up=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,gp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xp=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,_p=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bp=`#ifdef USE_IRIDESCENCE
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
#endif`,Sp=`#ifdef USE_BUMPMAP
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
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Lp=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Dp=`vec3 transformedNormal = objectNormal;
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
#endif`,Np=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Op="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Gp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,$p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Jp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,tm=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,im=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,am=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,om=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_m=`#if defined( USE_POINTS_UV )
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
#endif`,ym=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wm=`#ifdef USE_MORPHTARGETS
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
#endif`,Tm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Am=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Em=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Im=`#ifdef USE_NORMALMAP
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
#endif`,Lm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Um=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,km=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Xm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,qm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zm=`#ifdef USE_SKINNING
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
#endif`,Jm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Km=`#ifdef USE_SKINNING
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
#endif`,jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ng=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ig=`#ifdef USE_TRANSMISSION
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,og=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cg=`uniform sampler2D t2D;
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ug=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`#include <common>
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
}`,mg=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,gg=`#define DISTANCE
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
}`,xg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`uniform float scale;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,bg=`#include <common>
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
}`,Sg=`uniform vec3 diffuse;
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
}`,wg=`#define LAMBERT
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
}`,Tg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Ag=`#define MATCAP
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
}`,Eg=`#define MATCAP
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
}`,Rg=`#define NORMAL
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
}`,Cg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Pg=`#define PHONG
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
}`,Ig=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Lg=`#define STANDARD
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
}`,Dg=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Ng=`#define TOON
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
}`,Fg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Ug=`uniform float size;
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
}`,kg=`uniform vec3 diffuse;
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
}`,Og=`#include <common>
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
}`,Bg=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,zg=`uniform float rotation;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:cp,alphahash_pars_fragment:hp,alphamap_fragment:up,alphamap_pars_fragment:dp,alphatest_fragment:fp,alphatest_pars_fragment:pp,aomap_fragment:mp,aomap_pars_fragment:gp,batching_pars_vertex:xp,batching_vertex:_p,begin_vertex:yp,beginnormal_vertex:vp,bsdfs:Mp,iridescence_fragment:bp,bumpmap_pars_fragment:Sp,clipping_planes_fragment:wp,clipping_planes_pars_fragment:Tp,clipping_planes_pars_vertex:Ap,clipping_planes_vertex:Ep,color_fragment:Rp,color_pars_fragment:Cp,color_pars_vertex:Pp,color_vertex:Ip,common:Lp,defaultnormal_vertex:Dp,displacementmap_pars_vertex:Np,displacementmap_vertex:Fp,emissivemap_fragment:Up,emissivemap_pars_fragment:kp,colorspace_fragment:Op,colorspace_pars_fragment:Bp,envmap_fragment:zp,envmap_common_pars_fragment:Gp,envmap_pars_fragment:Vp,envmap_pars_vertex:Hp,envmap_physical_pars_fragment:tm,envmap_vertex:Wp,fog_vertex:$p,fog_pars_vertex:Xp,fog_fragment:qp,fog_pars_fragment:Yp,gradientmap_pars_fragment:Zp,lightmap_pars_fragment:Jp,lights_lambert_fragment:Kp,lights_lambert_pars_fragment:jp,lights_pars_begin:Qp,lights_toon_fragment:em,lights_toon_pars_fragment:nm,lights_phong_fragment:im,lights_phong_pars_fragment:sm,lights_physical_fragment:rm,lights_physical_pars_fragment:am,lights_fragment_begin:om,lights_fragment_maps:lm,lights_fragment_end:cm,lightprobes_pars_fragment:hm,logdepthbuf_fragment:um,logdepthbuf_pars_fragment:dm,logdepthbuf_pars_vertex:fm,logdepthbuf_vertex:pm,map_fragment:mm,map_pars_fragment:gm,map_particle_fragment:xm,map_particle_pars_fragment:_m,metalnessmap_fragment:ym,metalnessmap_pars_fragment:vm,morphinstance_vertex:Mm,morphcolor_vertex:bm,morphnormal_vertex:Sm,morphtarget_pars_vertex:wm,morphtarget_vertex:Tm,normal_fragment_begin:Am,normal_fragment_maps:Em,normal_pars_fragment:Rm,normal_pars_vertex:Cm,normal_vertex:Pm,normalmap_pars_fragment:Im,clearcoat_normal_fragment_begin:Lm,clearcoat_normal_fragment_maps:Dm,clearcoat_pars_fragment:Nm,iridescence_pars_fragment:Fm,opaque_fragment:Um,packing:km,premultiplied_alpha_fragment:Om,project_vertex:Bm,dithering_fragment:zm,dithering_pars_fragment:Gm,roughnessmap_fragment:Vm,roughnessmap_pars_fragment:Hm,shadowmap_pars_fragment:Wm,shadowmap_pars_vertex:$m,shadowmap_vertex:Xm,shadowmask_pars_fragment:qm,skinbase_vertex:Ym,skinning_pars_vertex:Zm,skinning_vertex:Jm,skinnormal_vertex:Km,specularmap_fragment:jm,specularmap_pars_fragment:Qm,tonemapping_fragment:tg,tonemapping_pars_fragment:eg,transmission_fragment:ng,transmission_pars_fragment:ig,uv_pars_fragment:sg,uv_pars_vertex:rg,uv_vertex:ag,worldpos_vertex:og,background_vert:lg,background_frag:cg,backgroundCube_vert:hg,backgroundCube_frag:ug,cube_vert:dg,cube_frag:fg,depth_vert:pg,depth_frag:mg,distance_vert:gg,distance_frag:xg,equirect_vert:_g,equirect_frag:yg,linedashed_vert:vg,linedashed_frag:Mg,meshbasic_vert:bg,meshbasic_frag:Sg,meshlambert_vert:wg,meshlambert_frag:Tg,meshmatcap_vert:Ag,meshmatcap_frag:Eg,meshnormal_vert:Rg,meshnormal_frag:Cg,meshphong_vert:Pg,meshphong_frag:Ig,meshphysical_vert:Lg,meshphysical_frag:Dg,meshtoon_vert:Ng,meshtoon_frag:Fg,points_vert:Ug,points_frag:kg,shadow_vert:Og,shadow_frag:Bg,sprite_vert:zg,sprite_frag:Gg},_a=class extends Nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ki(5,5,5),r=new yi({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:Ms});r.uniforms.tEquirect.value=e;let a=new Be(s,r),o=e.minFilter;return e.minFilter===Ss&&(e.minFilter=vn),new ar(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Cl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ar(1,10,null),this._boxMesh=new Be(new ki(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Bi||t.mapping===is?(this._cubemapMaterial===null&&(this._cubemapMaterial=pd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Pl(i,t,e){return new _a(i,{minFilter:Ss,generateMipmaps:t,type:ei,colorSpace:Dr,depthBuffer:e})}function ur(i,t,e){return new yi({name:i,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:bn,blending:Ms,depthTest:!1,depthWrite:!1})}function fd(i){return ur(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function pd(i){return ur(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Vg=256,md=256,Hg=512,fh=class{constructor(t){this._cubeMapGenerator=new Cl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Al(6/r),16),Vg),o=Math.min(2*a,md),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Pl(a,!1,!1),n.texture.minFilter=vn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Wg());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Bi||t.mapping===is?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Al(s),md),Hg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Pl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Wg(){return ur("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ct={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Si={basic:{uniforms:pn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:pn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:pn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:pn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:pn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Qt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:pn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:pn([Ct.points,Ct.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:pn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:pn([Ct.common,Ct.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:pn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:pn([Ct.sprite,Ct.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:pn([Ct.common,Ct.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:pn([Ct.lights,Ct.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Si.physical={uniforms:pn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var El={r:0,b:0,g:0},$g=new _e,Fd=new ee;Fd.set(-1,0,0,0,1,0,0,0,1);function Xg(i,t,e,n,s,r){let a=new Qt(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,g=null;function y(R){let S=R.isScene===!0?R.background:null;if(S&&S.isTexture){let p=S.mapping;(p===Bi||p===is||p===aa||p===oa)&&R.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(R):S=t.get(S)}return S}function m(R){let S=R.background,p=f.get(R);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(R,p));let v=R.backgroundBlurriness;if(p.texture!==S||p.version!==S.pmremVersion||p.blurriness!==v){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new fh(i)),p.renderTarget=g.fromTexture(S,v,p.renderTarget),p.texture!==S&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),S.addEventListener("dispose",p.onTextureDispose),p.texture=S),p.version=S.pmremVersion,p.blurriness=v}return p.renderTarget.texture}function x(R){let S=!1,p=y(R);p===null?w(a,o):p&&p.isColor&&(w(p,1),S=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(R,S){let p=y(S);p&&p.isCubeTexture?(c===void 0&&(c=new Be(new ki(1,1,1),new yi({name:"BackgroundCubeMaterial",uniforms:Ts(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($g.makeRotationFromEuler(S.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fd),c.material.toneMapped=de.getTransfer(p.colorSpace)!==Me,(h!==p||u!==p.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Be(new Vn(2,2),new yi({name:"BackgroundMaterial",uniforms:Ts(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=de.getTransfer(p.colorSpace)!==Me,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function w(R,S){R.getRGB(El,nh(i)),e.buffers.color.setClear(El.r,El.g,El.b,S,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(R,S=1){a.set(R),o=S,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,w(a,o)},render:x,addToRenderList:b,dispose:T}}function qg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(z,V,F,L,X){let K=!1,Y=u(z,L,F,V);r!==Y&&(r=Y,c(r.object)),K=f(z,L,F,X),K&&g(z,L,F,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,T(z,V,F,L),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(z){return i.bindVertexArray(z)}function h(z){return i.deleteVertexArray(z)}function u(z,V,F,L){let X=L.wireframe===!0,K=n[V.id];K===void 0&&(K={},n[V.id]=K);let Y=z.isInstancedMesh===!0?z.id:0,W=K[Y];W===void 0&&(W={},K[Y]=W);let H=W[F.id];H===void 0&&(H={},W[F.id]=H);let j=H[X];return j===void 0&&(j=d(l()),H[X]=j),j}function d(z){let V=[],F=[],L=[];for(let X=0;X<e;X++)V[X]=0,F[X]=0,L[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:F,attributeDivisors:L,object:z,attributes:{},index:null}}function f(z,V,F,L){let X=r.attributes,K=V.attributes,Y=0,W=F.getAttributes();for(let H in W)if(W[H].location>=0){let dt=X[H],Z=K[H];if(Z===void 0&&(H==="instanceMatrix"&&z.instanceMatrix&&(Z=z.instanceMatrix),H==="instanceColor"&&z.instanceColor&&(Z=z.instanceColor)),dt===void 0||dt.attribute!==Z||Z&&dt.data!==Z.data)return!0;Y++}return r.attributesNum!==Y||r.index!==L}function g(z,V,F,L){let X={},K=V.attributes,Y=0,W=F.getAttributes();for(let H in W)if(W[H].location>=0){let dt=K[H];dt===void 0&&(H==="instanceMatrix"&&z.instanceMatrix&&(dt=z.instanceMatrix),H==="instanceColor"&&z.instanceColor&&(dt=z.instanceColor));let Z={};Z.attribute=dt,dt&&dt.data&&(Z.data=dt.data),X[H]=Z,Y++}r.attributes=X,r.attributesNum=Y,r.index=L}function y(){let z=r.newAttributes;for(let V=0,F=z.length;V<F;V++)z[V]=0}function m(z){x(z,0)}function x(z,V){let F=r.newAttributes,L=r.enabledAttributes,X=r.attributeDivisors;F[z]=1,L[z]===0&&(i.enableVertexAttribArray(z),L[z]=1),X[z]!==V&&(i.vertexAttribDivisor(z,V),X[z]=V)}function b(){let z=r.newAttributes,V=r.enabledAttributes;for(let F=0,L=V.length;F<L;F++)V[F]!==z[F]&&(i.disableVertexAttribArray(F),V[F]=0)}function w(z,V,F,L,X,K,Y){Y===!0?i.vertexAttribIPointer(z,V,F,X,K):i.vertexAttribPointer(z,V,F,L,X,K)}function T(z,V,F,L){y();let X=L.attributes,K=F.getAttributes(),Y=V.defaultAttributeValues;for(let W in K){let H=K[W];if(H.location>=0){let j=X[W];if(j===void 0&&(W==="instanceMatrix"&&z.instanceMatrix&&(j=z.instanceMatrix),W==="instanceColor"&&z.instanceColor&&(j=z.instanceColor)),j!==void 0){let dt=j.normalized,Z=j.itemSize,Ft=t.get(j);if(Ft===void 0)continue;let tt=Ft.buffer,bt=Ft.type,Nt=Ft.bytesPerElement,Gt=bt===i.INT||bt===i.UNSIGNED_INT||j.gpuType===Ho;if(j.isInterleavedBufferAttribute){let St=j.data,qt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,Ue=j.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let Vt=0;Vt<H.locationSize;Vt++)x(H.location+Vt,St.meshPerAttribute);z.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Vt=0;Vt<H.locationSize;Vt++)m(H.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Vt=0;Vt<H.locationSize;Vt++)w(H.location+Vt,Z/H.locationSize,bt,dt,qt*Nt,(Ue+Z/H.locationSize*Vt)*Nt,Gt)}else{if(j.isInstancedBufferAttribute){for(let St=0;St<H.locationSize;St++)x(H.location+St,j.meshPerAttribute);z.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let St=0;St<H.locationSize;St++)m(H.location+St);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let St=0;St<H.locationSize;St++)w(H.location+St,Z/H.locationSize,bt,dt,Z*Nt,Z/H.locationSize*St*Nt,Gt)}}else if(Y!==void 0){let dt=Y[W];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(H.location,dt);break;case 3:i.vertexAttrib3fv(H.location,dt);break;case 4:i.vertexAttrib4fv(H.location,dt);break;default:i.vertexAttrib1fv(H.location,dt)}}}}b()}function R(){I();for(let z in n){let V=n[z];for(let F in V){let L=V[F];for(let X in L){let K=L[X];for(let Y in K)h(K[Y].object),delete K[Y];delete L[X]}}delete n[z]}}function S(z){if(n[z.id]===void 0)return;let V=n[z.id];for(let F in V){let L=V[F];for(let X in L){let K=L[X];for(let Y in K)h(K[Y].object),delete K[Y];delete L[X]}}delete n[z.id]}function p(z){for(let V in n){let F=n[V];for(let L in F){let X=F[L];if(X[z.id]===void 0)continue;let K=X[z.id];for(let Y in K)h(K[Y].object),delete K[Y];delete X[z.id]}}}function v(z){for(let V in n){let F=n[V],L=z.isInstancedMesh===!0?z.id:0,X=F[L];if(X!==void 0){for(let K in X){let Y=X[K];for(let W in Y)h(Y[W].object),delete Y[W];delete X[K]}delete F[L],Object.keys(F).length===0&&delete n[V]}}}function I(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:P,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfObject:v,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function Yg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Zg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==ni&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let v=p===ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==Tn&&p!==Un&&!v&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:T,maxSamples:R,samples:S}}function Jg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new jn,o=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,x=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,w=b*4,T=x.clippingState||null;l.value=T,T=h(g,d,w,f);for(let R=0;R!==w;++R)T[R]=e[R];x.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let x=f+y*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<x)&&(m=new Float32Array(x));for(let w=0,T=f;w!==y;++w,T+=4)a.copy(u[w]).applyMatrix4(b,o),a.normal.toArray(m,T),m[T+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var gd=256,Kg=3,jg=20,Ud=256,kd=16,Qg=3,t0=new q,e0=new Qt,Il=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Cl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=t0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(e0));let m=new ar(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(gd,Al(t))}_fromTexture(t,e){t.mapping===Bi||t.mapping===is?this._setSize(t.image.length===0?gd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Pl(t,!1,!1),n=Math.log2(t)-Kg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=n0(),this._integrationMaterial=i0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/kd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Qg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ud*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=s0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function n0(){return ur("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ud}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function i0(){return ur("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function s0(){return ur("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function r0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===aa||f===oa)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let y=new _a(g.height);return y.fromEquirectangularTexture(i,d),t.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===aa||f===oa,y=f===Bi||f===is;if(g||y){let m=e.get(d),x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new Il(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let b=d.image;return g&&b&&b.height>0||y&&b&&l(b)?(n===null&&(n=new Il(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===aa?d.mapping=Bi:f===oa&&(d.mapping=is),d}function l(d){let f=0,g=6;for(let y=0;y<g;y++)d[y]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function a0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ui("WebGLRenderer: "+n+" extension not supported."),s}}}function o0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let m in y)t.update(y[m],i.ARRAY_BUFFER)}function u(g){let y=g.index,m=g.attributes.position,x=0;if(m===void 0)return;let b=y!==null?y.count:m.count-1,w=m.count>=65535?Vr:Gr,T=new w(Math.ceil(b/3)*6,1),R=T.array;if(y!==null){let p=y.array;x=y.version;for(let v=0,I=0;v<b;v+=3){let P=p[v+0],z=p[v+1],V=p[v+2];R[I++]=P,R[I++]=z,R[I++]=z,R[I++]=V,R[I++]=V,R[I++]=P}}else{x=m.version;for(let p=0,v=0;p<b;p+=3){let I=p+0,P=p+1,z=p+2;R[v++]=I,R[v++]=P,R[v++]=P,R[v++]=z,R[v++]=z,R[v++]=I}}T.version=x;let S=r.get(g);S&&t.remove(S),r.set(g,T)}function d(g){let y=r.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function l0(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let y=0;for(let m=0;m<f;m++)y+=d[m];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function c0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function h0(i,t,e){let n=new WeakMap,s=new Pe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let I=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),y===!0&&(w=3);let T=o.attributes.position.count*w,R=1;T>t.maxTextureSize&&(R=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let S=new Float32Array(T*R*4*u),p=new Ur(S,T,R,u);p.type=Un,p.needsUpdate=!0;let v=w*4;for(let P=0;P<u;P++){let z=m[P],V=x[P],F=b[P],L=T*R*4*P;for(let X=0;X<z.count;X++){let K=X*v;f===!0&&(s.fromBufferAttribute(z,X),S[L+K+0]=s.x,S[L+K+1]=s.y,S[L+K+2]=s.z,S[L+K+3]=0),g===!0&&(s.fromBufferAttribute(V,X),S[L+K+4]=s.x,S[L+K+5]=s.y,S[L+K+6]=s.z,S[L+K+7]=0),y===!0&&(s.fromBufferAttribute(F,X),S[L+K+8]=s.x,S[L+K+9]=s.y,S[L+K+10]=s.z,S[L+K+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:p,size:new re(T,R)},n.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function u0(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var d0={[Nc]:"LINEAR_TONE_MAPPING",[Fc]:"REINHARD_TONE_MAPPING",[Uc]:"CINEON_TONE_MAPPING",[kc]:"ACES_FILMIC_TONE_MAPPING",[Bc]:"AGX_TONE_MAPPING",[zc]:"NEUTRAL_TONE_MAPPING",[Oc]:"CUSTOM_TONE_MAPPING"};function f0(i,t,e,n,s,r){let a=new Nn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new fn;h.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Re([0,2,0,0,2,0],2));let u=new Ao({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Be(h,u),f=new na(-1,1,1,-1,0,1),g=null,y=null,m=!1,x,b=null,w=[],T=!1,R=performance.now();this.setSize=function(S,p){a.setSize(S,p),o!==null&&o.setSize(S,p),l!==null&&l.setSize(S,p);for(let v=0;v<w.length;v++){let I=w[v];I.setSize&&I.setSize(S,p)}},this.setEffects=function(S){w=S,T=w.length>0&&w[0].isRenderPass===!0;let p=a.width,v=a.height;w.length>0&&o===null&&(o=new Nn(p,v,{type:ei,depthBuffer:!1,stencilBuffer:!1}),l=new Nn(p,v,{type:ei,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&w.some(P=>P.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Ui(p,v),r===!0&&(c.format=Mi,c.type=ws)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let P=0;P<w.length;P++){let z=w[P];z.setSize&&z.setSize(p,v),I&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(S,p){if(m||S.toneMapping===vi&&w.length===0)return!1;if(b=p,p!==null){let v=p.width,I=p.height;(a.width!==v||a.height!==I)&&this.setSize(v,I)}return T===!1&&S.setRenderTarget(a),x=S.toneMapping,S.toneMapping=vi,!0},this.hasRenderPass=function(){return T},this.end=function(S){S.toneMapping=x,m=!0;let p=performance.now(),v=(p-R)/1e3;R=p;let I=a,P=o;for(let z=0;z<w.length;z++){let V=w[z];V.enabled!==!1&&(V.render(S,P,I,v),V.needsSwap!==!1&&(I=P,P=P===o?l:o))}if(g!==S.outputColorSpace||y!==S.toneMapping){g=S.outputColorSpace,y=S.toneMapping,u.defines={},de.getTransfer(g)===Me&&(u.defines.SRGB_TRANSFER="");let z=d0[y];z&&(u.defines[z]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(b),S.render(d,f),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Od=new Mn,Bd=new Ui(1,1),zd=new Yr(1),Gd=new Ur,Vd=new wo,Hd=new qr,xd=[],_d=[],yd=new Float32Array(16),vd=new Float32Array(9),Md=new Float32Array(4);function dr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=xd[s];if(r===void 0&&(r=new Float32Array(s),xd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function en(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Dl(i,t){let e=_d[t];e===void 0&&(e=new Int32Array(t),_d[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function p0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function m0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2fv(this.addr,t),nn(e,t)}}function g0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;i.uniform3fv(this.addr,t),nn(e,t)}}function x0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4fv(this.addr,t),nn(e,t)}}function _0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Md.set(n),i.uniformMatrix2fv(this.addr,!1,Md),nn(e,n)}}function y0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;vd.set(n),i.uniformMatrix3fv(this.addr,!1,vd),nn(e,n)}}function v0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;yd.set(n),i.uniformMatrix4fv(this.addr,!1,yd),nn(e,n)}}function M0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function b0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2iv(this.addr,t),nn(e,t)}}function S0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3iv(this.addr,t),nn(e,t)}}function w0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4iv(this.addr,t),nn(e,t)}}function T0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function A0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2uiv(this.addr,t),nn(e,t)}}function E0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3uiv(this.addr,t),nn(e,t)}}function R0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4uiv(this.addr,t),nn(e,t)}}function Nl(i){return i.version===0&&(i.compareFunction=Kc,i.needsUpdate=!0),i}function C0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Nl(Bd):r=Od,e.setTexture2D(t||r,s)}function P0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vd,s)}function I0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Nl(zd):r=Hd,e.setTextureCube(t||r,s)}function L0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Gd,s)}function D0(i){switch(i){case 5126:return p0;case 35664:return m0;case 35665:return g0;case 35666:return x0;case 35674:return _0;case 35675:return y0;case 35676:return v0;case 5124:case 35670:return M0;case 35667:case 35671:return b0;case 35668:case 35672:return S0;case 35669:case 35673:return w0;case 5125:return T0;case 36294:return A0;case 36295:return E0;case 36296:return R0;case 35678:case 36198:case 36298:case 36306:case 35682:return C0;case 35679:case 36299:case 36307:return P0;case 35680:case 36300:case 36308:case 36293:return I0;case 36289:case 36303:case 36311:case 36292:return L0}}function N0(i,t){i.uniform1fv(this.addr,t)}function F0(i,t){let e=dr(t,this.size,2);i.uniform2fv(this.addr,e)}function U0(i,t){let e=dr(t,this.size,3);i.uniform3fv(this.addr,e)}function k0(i,t){let e=dr(t,this.size,4);i.uniform4fv(this.addr,e)}function O0(i,t){let e=dr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function B0(i,t){let e=dr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function z0(i,t){let e=dr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function G0(i,t){i.uniform1iv(this.addr,t)}function V0(i,t){i.uniform2iv(this.addr,t)}function H0(i,t){i.uniform3iv(this.addr,t)}function W0(i,t){i.uniform4iv(this.addr,t)}function $0(i,t){i.uniform1uiv(this.addr,t)}function X0(i,t){i.uniform2uiv(this.addr,t)}function q0(i,t){i.uniform3uiv(this.addr,t)}function Y0(i,t){i.uniform4uiv(this.addr,t)}function Z0(i,t,e){let n=this.cache,s=t.length,r=Dl(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Nl(Bd):a=Od;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function J0(i,t,e){let n=this.cache,s=t.length,r=Dl(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Vd,r[a])}function K0(i,t,e){let n=this.cache,s=t.length,r=Dl(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Nl(zd):a=Hd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function j0(i,t,e){let n=this.cache,s=t.length,r=Dl(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Gd,r[a])}function Q0(i){switch(i){case 5126:return N0;case 35664:return F0;case 35665:return U0;case 35666:return k0;case 35674:return O0;case 35675:return B0;case 35676:return z0;case 5124:case 35670:return G0;case 35667:case 35671:return V0;case 35668:case 35672:return H0;case 35669:case 35673:return W0;case 5125:return $0;case 36294:return X0;case 36295:return q0;case 36296:return Y0;case 35678:case 36198:case 36298:case 36306:case 35682:return Z0;case 35679:case 36299:case 36307:return J0;case 35680:case 36300:case 36308:case 36293:return K0;case 36289:case 36303:case 36311:case 36292:return j0}}var ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=D0(e.type)}},mh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Q0(e.type)}},gh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},uh=/(\w+)(\])?(\[|\.)?/g;function bd(i,t){i.seq.push(t),i.map[t.id]=t}function tx(i,t,e){let n=i.name,s=n.length;for(uh.lastIndex=0;;){let r=uh.exec(n),a=uh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){bd(e,c===void 0?new ph(o,i,t):new mh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new gh(o),bd(e,u)),e=u}}}var hr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);tx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Sd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ex=37297,nx=0;function ix(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var wd=new ee;function sx(i){de._getMatrix(wd,de.workingColorSpace,i);let t=`mat3( ${wd.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case Nr:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Td(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ix(i.getShaderSource(t),o)}else return r}function rx(i,t){let e=sx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ax={[Nc]:"Linear",[Fc]:"Reinhard",[Uc]:"Cineon",[kc]:"ACESFilmic",[Bc]:"AgX",[zc]:"Neutral",[Oc]:"Custom"};function ox(i,t){let e=ax[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Rl=new q;function lx(){de.getLuminanceCoefficients(Rl);let i=Rl.x.toFixed(4),t=Rl.y.toFixed(4),e=Rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function hx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ux(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function xa(i){return i!==""}function Ad(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ed(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function xh(i){return i.replace(dx,fx)}function fx(i,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return xh(e)}var px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rd(i){return i.replace(px,mx)}function mx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var gx={[sa]:"SHADOWMAP_TYPE_PCF",[or]:"SHADOWMAP_TYPE_VSM"};function xx(i){return gx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _x={[is]:"ENVMAP_MODE_REFRACTION"};function yx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":_x[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var vx={[ra]:"ENVMAP_BLENDING_MULTIPLY",[qu]:"ENVMAP_BLENDING_MIX",[Yu]:"ENVMAP_BLENDING_ADD"};function Mx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":vx[i.combine]||"ENVMAP_BLENDING_NONE"}function bx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=xx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=yx(e),u=Mx(e),d=cx(e),f=hx(r),g=s.createProgram(),y,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(xa).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(xa).join(`
`),m.length>0&&(m+=`
`)):(y=[Cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),m=[Cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?le.tonemapping_pars_fragment:"",e.toneMapping!==vi?ox("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,rx("linearToOutputTexel",e.outputColorSpace),lx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xa).join(`
`)),a=xh(a),a=Ad(a,e),a=Ed(a,e),o=xh(o),o=Ad(o,e),o=Ed(o,e),a=Rd(a),o=Rd(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===Qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=x+y+a,w=x+m+o,T=Sd(s,s.VERTEX_SHADER,b),R=Sd(s,s.FRAGMENT_SHADER,w);s.attachShader(g,T),s.attachShader(g,R),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(P){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(g)||"",V=s.getShaderInfoLog(T)||"",F=s.getShaderInfoLog(R)||"",L=z.trim(),X=V.trim(),K=F.trim(),Y=!0,W=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,T,R);else{let H=Td(s,T,"vertex"),j=Td(s,R,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+H+`
`+j)}else L!==""?Kt("WebGLProgram: Program Info Log:",L):(X===""||K==="")&&(W=!1);W&&(P.diagnostics={runnable:Y,programLog:L,vertexShader:{log:X,prefix:y},fragmentShader:{log:K,prefix:m}})}s.deleteShader(T),s.deleteShader(R),p=new hr(s,g),v=ux(s,g)}let p;this.getUniforms=function(){return p===void 0&&S(this),p};let v;this.getAttributes=function(){return v===void 0&&S(this),v};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,ex)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=R,this}var Sx=0,_h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new yh(t),e.set(t,n)),n}},yh=class{constructor(t){this.id=Sx++,this.code=t,this.usedTimes=0}};function wx(i){return i===ss||i===da||i===fa}function Tx(i,t,e,n,s,r){let a=new kr,o=new _h,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function g(p,v,I,P,z,V){let F=P.fog,L=z.geometry,X=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?P.environment:null,K=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,Y=t.get(p.envMap||X,K),W=d[p.type],H=n.precision;p.precision!==null&&(H=n.getMaxPrecision(p.precision),H!==p.precision&&Kt("WebGLProgram.getParameters:",p.precision,"not supported, using",H,"instead."));let j=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,dt=j!==void 0?j.length:0,Z=0;L.morphAttributes.position!==void 0&&(Z=1),L.morphAttributes.normal!==void 0&&(Z=2),L.morphAttributes.color!==void 0&&(Z=3);let Ft,tt,bt,Nt;if(W){let At=Si[W];Ft=At.vertexShader,tt=At.fragmentShader}else{Ft=p.vertexShader,tt=p.fragmentShader;let At=o.getVertexShaderStage(p),te=o.getFragmentShaderStage(p);o.update(p,At,te),bt=At.id,Nt=te.id}let Gt=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),qt=z.isInstancedMesh===!0,Ue=z.isBatchedMesh===!0,Vt=!!p.map,ae=!!p.matcap,Ce=!!Y,ce=Ce&&Y.isPMREMTexture===!0,we=!!p.aoMap,ke=!!p.lightMap,ln=!!p.bumpMap&&p.wireframe===!1,me=!!p.normalMap,Sn=!!p.displacementMap,Ye=!!p.emissiveMap,Oe=!!p.metalnessMap,Wt=!!p.roughnessMap,oe=p.anisotropy>0,N=p.clearcoat>0,He=p.diffuseRoughness>0,It=p.dispersion>0,De=p.retroreflectivity>0,xt=p.iridescence>0,Xe=p.sheen>0,$t=p.transmission>0,Zt=oe&&!!p.anisotropyMap,C=N&&!!p.clearcoatMap,M=N&&!!p.clearcoatNormalMap,B=N&&!!p.clearcoatRoughnessMap,ot=He&&!!p.diffuseRoughnessMap,et=xt&&!!p.iridescenceMap,ht=xt&&!!p.iridescenceThicknessMap,_t=Xe&&!!p.sheenColorMap,rt=Xe&&!!p.sheenRoughnessMap,st=!!p.specularMap,vt=!!p.specularColorMap,Dt=!!p.specularIntensityMap,D=$t&&!!p.transmissionMap,nt=$t&&!!p.thicknessMap,pt=!!p.gradientMap,yt=!!p.alphaMap,Tt=p.alphaTest>0,Rt=!!p.alphaHash,Xt=!!p.extensions,ft=vi;p.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(ft=i.toneMapping);let ne=ce?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Ot={shaderID:W,shaderType:p.type,shaderName:p.name,vertexShader:Ft,fragmentShader:tt,defines:p.defines,customVertexShaderID:bt,customFragmentShaderID:Nt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:H,batching:Ue,batchingColor:Ue&&z._colorsTexture!==null,instancing:qt,instancingColor:qt&&z.instanceColor!==null,instancingMorph:qt&&z.morphTexture!==null,outputColorSpace:Gt===null?i.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Vt,matcap:ae,envMap:Ce,envMapMode:Ce&&Y.mapping,envMapPMREM:ce,envMapMaxLod:ce?ne.length-1:null,envMapSize:ce?ne[0].width:null,aoMap:we,lightMap:ke,bumpMap:ln,normalMap:me,displacementMap:Sn,emissiveMap:Ye,normalMapObjectSpace:me&&p.normalMapType===Ku,normalMapTangentSpace:me&&p.normalMapType===pa,packedNormalMap:me&&p.normalMapType===pa&&wx(p.normalMap.format),metalnessMap:Oe,roughnessMap:Wt,anisotropy:oe,anisotropyMap:Zt,clearcoat:N,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:B,diffuseRoughness:He,diffuseRoughnessMap:ot,dispersion:It,retroreflection:De,iridescence:xt,iridescenceMap:et,iridescenceThicknessMap:ht,sheen:Xe,sheenColorMap:_t,sheenRoughnessMap:rt,specularMap:st,specularColorMap:vt,specularIntensityMap:Dt,transmission:$t,transmissionMap:D,thicknessMap:nt,gradientMap:pt,opaque:p.transparent===!1&&p.blending===lr&&p.alphaToCoverage===!1,alphaMap:yt,alphaTest:Tt,alphaHash:Rt,combine:p.combine,mapUv:Vt&&f(p.map.channel),aoMapUv:we&&f(p.aoMap.channel),lightMapUv:ke&&f(p.lightMap.channel),bumpMapUv:ln&&f(p.bumpMap.channel),normalMapUv:me&&f(p.normalMap.channel),displacementMapUv:Sn&&f(p.displacementMap.channel),emissiveMapUv:Ye&&f(p.emissiveMap.channel),metalnessMapUv:Oe&&f(p.metalnessMap.channel),roughnessMapUv:Wt&&f(p.roughnessMap.channel),anisotropyMapUv:Zt&&f(p.anisotropyMap.channel),clearcoatMapUv:C&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:rt&&f(p.sheenRoughnessMap.channel),specularMapUv:st&&f(p.specularMap.channel),specularColorMapUv:vt&&f(p.specularColorMap.channel),specularIntensityMapUv:Dt&&f(p.specularIntensityMap.channel),transmissionMapUv:D&&f(p.transmissionMap.channel),thicknessMapUv:nt&&f(p.thicknessMap.channel),alphaMapUv:yt&&f(p.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(me||oe),vertexNormals:!!L.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!L.attributes.uv&&(Vt||yt),fog:!!F,useFog:p.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||L.attributes.normal===void 0&&me===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:St,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:Z,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:Vt&&p.map.isVideoTexture===!0&&de.getTransfer(p.map.colorSpace)===Me,decodeVideoTextureEmissive:Ye&&p.emissiveMap.isVideoTexture===!0&&de.getTransfer(p.emissiveMap.colorSpace)===Me,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Hn,flipSided:p.side===bn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Xt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&p.extensions.multiDraw===!0||Ue)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function y(p){let v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(let I in p.defines)v.push(I),v.push(p.defines[I]);return p.isRawShaderMaterial===!1&&(m(v,p),x(v,p)),v.push(p.customProgramCacheKey),v.join()}function m(p,v){p.push(v.precision),p.push(v.outputColorSpace),p.push(v.envMapMode),p.push(v.envMapPMREM),p.push(v.envMapMaxLod),p.push(v.envMapSize),p.push(v.mapUv),p.push(v.alphaMapUv),p.push(v.lightMapUv),p.push(v.aoMapUv),p.push(v.bumpMapUv),p.push(v.normalMapUv),p.push(v.displacementMapUv),p.push(v.emissiveMapUv),p.push(v.metalnessMapUv),p.push(v.roughnessMapUv),p.push(v.anisotropyMapUv),p.push(v.clearcoatMapUv),p.push(v.clearcoatNormalMapUv),p.push(v.clearcoatRoughnessMapUv),p.push(v.diffuseRoughnessMapUv),p.push(v.iridescenceMapUv),p.push(v.iridescenceThicknessMapUv),p.push(v.sheenColorMapUv),p.push(v.sheenRoughnessMapUv),p.push(v.specularMapUv),p.push(v.specularColorMapUv),p.push(v.specularIntensityMapUv),p.push(v.transmissionMapUv),p.push(v.thicknessMapUv),p.push(v.combine),p.push(v.fogExp2),p.push(v.sizeAttenuation),p.push(v.morphTargetsCount),p.push(v.numSunLights),p.push(v.numDirLights),p.push(v.numPointLights),p.push(v.numSpotLights),p.push(v.numSpotLightMaps),p.push(v.numHemiLights),p.push(v.numRectAreaLights),p.push(v.numSunLightShadows),p.push(v.numDirLightShadows),p.push(v.numPointLightShadows),p.push(v.numSpotLightShadows),p.push(v.numSpotLightShadowsWithMaps),p.push(v.numLightProbeGrids),p.push(v.shadowMapType),p.push(v.toneMapping),p.push(v.numClippingPlanes),p.push(v.numClipIntersection),p.push(v.depthPacking)}function x(p,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function b(p){let v=d[p.type],I;if(v){let P=Si[v];I=hd.clone(P.uniforms)}else I=p.uniforms;return I}function w(p,v){let I=h.get(v);return I!==void 0?++I.usedTimes:(I=new bx(i,v,p,s),c.push(I),h.set(v,I)),I}function T(p){if(--p.usedTimes===0){let v=c.indexOf(p);c[v]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function R(p){o.remove(p)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:b,acquireProgram:w,releaseProgram:T,releaseShaderCache:R,programs:c,dispose:S}}function Ax(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ex(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Pd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Id(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,y,m,x){let b=i[t];return b===void 0?(b={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:x},i[t]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=g,b.materialVariant=a(d),b.groupOrder=y,b.renderOrder=d.renderOrder,b.z=m,b.group=x),t++,b}function l(d,f,g,y,m,x,b){b.reversedDepth===!0&&(m=-m);let w=o(d,f,g,y,m,x);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):e.push(w)}function c(d,f,g,y,m,x){let b=o(d,f,g,y,m,x);g.transmission>0?n.unshift(b):g.transparent===!0?s.unshift(b):e.unshift(b)}function h(d,f){e.length>1&&e.sort(d||Ex),n.length>1&&n.sort(f||Pd),s.length>1&&s.sort(f||Pd)}function u(){for(let d=t,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Rx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Id,i.set(n,[a])):s>=r.length?(a=new Id,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Cx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new Qt};break;case"SpotLight":e={position:new q,direction:new q,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function Px(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ix=0;function Lx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Dx(i){let t=new Cx,e=Px(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new q,r=new _e,a=new _e;function o(c){let h=0,u=0,d=0,f=0,g=0,y=0,m=0,x=0,b=0,w=0,T=0,R=0,S=0,p=0,v=0,I=0;c.sort(Lx);for(let z=0,V=c.length;z<V;z++){let F=c[z],L=F.color,X=F.intensity,K=F.distance,Y=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===ss?Y=F.shadow.map.texture:Y=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=L.r*X,u+=L.g*X,d+=L.b*X;else if(F.isSunLight){let W=t.get(F);if(W.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let H=F.shadow,j=e.get(F);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[g]=j,n.sunShadowMap[g]=Y;let dt=H.getViewportCount();for(let Z=0;Z<dt;Z++)n.sunShadowMatrix[y+Z]=H.getMatrix(Z),n.sunShadowCascade[y+Z]=H._cascadeData[Z];y+=dt,g++}n.sun[f]=W,f++}else if(F.isDirectionalLight){let W=t.get(F);if(W.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let H=F.shadow,j=e.get(F);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=Y,n.directionalShadowMatrix[m]=F.shadow.matrix,R++}n.directional[m]=W,m++}else if(F.isSpotLight){let W=t.get(F);W.position.setFromMatrixPosition(F.matrixWorld),W.color.copy(L).multiplyScalar(X),W.distance=K,W.coneCos=Math.cos(F.angle),W.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),W.decay=F.decay,n.spot[b]=W;let H=F.shadow;if(F.map&&(n.spotLightMap[v]=F.map,v++,H.updateMatrices(F),F.castShadow&&I++),n.spotLightMatrix[b]=H.matrix,F.castShadow){let j=e.get(F);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,n.spotShadow[b]=j,n.spotShadowMap[b]=Y,p++}b++}else if(F.isRectAreaLight){let W=t.get(F);W.color.copy(L).multiplyScalar(X),W.halfWidth.set(F.width*.5,0,0),W.halfHeight.set(0,F.height*.5,0),n.rectArea[w]=W,w++}else if(F.isPointLight){let W=t.get(F);if(W.color.copy(F.color).multiplyScalar(F.intensity),W.distance=F.distance,W.decay=F.decay,F.castShadow){let H=F.shadow,j=e.get(F);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,j.shadowCameraNear=H.camera.near,j.shadowCameraFar=H.camera.far,n.pointShadow[x]=j,n.pointShadowMap[x]=Y,n.pointShadowMatrix[x]=F.shadow.matrix,S++}n.point[x]=W,x++}else if(F.isHemisphereLight){let W=t.get(F);W.skyColor.copy(F.color).multiplyScalar(X),W.groundColor.copy(F.groundColor).multiplyScalar(X),n.hemi[T]=W,T++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==x||P.spotLength!==b||P.rectAreaLength!==w||P.hemiLength!==T||P.numSunShadows!==g||P.numDirectionalShadows!==R||P.numPointShadows!==S||P.numSpotShadows!==p||P.numSpotMaps!==v)&&(n.sun.length=f,n.directional.length=m,n.spot.length=b,n.rectArea.length=w,n.point.length=x,n.hemi.length=T,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+v-I,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=I,P.sunLength=f,P.directionalLength=m,P.pointLength=x,P.spotLength=b,P.rectAreaLength=w,P.hemiLength=T,P.numSunShadows=g,P.numDirectionalShadows=R,P.numPointShadows=S,P.numSpotShadows=p,P.numSpotMaps=v,n.version=Ix++)}function l(c,h){let u=0,d=0,f=0,g=0,y=0,m=0,x=h.matrixWorldInverse;for(let b=0,w=c.length;b<w;b++){let T=c[b];if(T.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(T.matrixWorld),R.direction.transformDirection(x),u++}else if(T.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),d++}else if(T.isSpotLight){let R=n.spot[g];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),g++}else if(T.isRectAreaLight){let R=n.rectArea[y];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(x),a.identity(),r.copy(T.matrixWorld),r.premultiply(x),a.extractRotation(r),R.halfWidth.set(T.width*.5,0,0),R.halfHeight.set(0,T.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),y++}else if(T.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(x),f++}else if(T.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(T.matrixWorld),R.direction.transformDirection(x),m++}}}return{setup:o,setupView:l,state:n}}function Ld(i){let t=new Dx(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Nx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ld(i),t.set(s,[o])):r>=a.length?(o=new Ld(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Fx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ux=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,kx=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],Ox=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Dd=new _e,ga=new q,dh=new q;function Bx(i,t,e){let n=new Ki,s=new re,r=new re,a=new Pe,o=new Eo,l=new Ro,c={},h=e.maxTextureSize,u={[ns]:bn,[bn]:ns,[Hn]:Hn},d=new yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:Fx,fragmentShader:Ux}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new fn;g.setAttribute("position",new Dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Be(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sa;let x=this.type;this.render=function(S,p,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Ru&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sa);let I=i.getRenderTarget(),P=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Ms),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let F=x!==this.type;F&&p.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(X=>X.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,X=S.length;L<X;L++){let K=S[L],Y=K.shadow;if(Y===void 0){Kt("WebGLShadowMap:",K,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let W=Y.getFrameExtents();s.multiply(W),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,Y.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=H,Y.map===null||F===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===or){if(K.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Nn(s.x,s.y,{format:ss,type:ei,minFilter:vn,magFilter:vn,generateMipmaps:!1}),Y.map.texture.name=K.name+".shadowMap",Y.map.depthTexture=new Ui(s.x,s.y,Un),Y.map.depthTexture.name=K.name+".shadowMapDepth",Y.map.depthTexture.format=di,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Ge,Y.map.depthTexture.magFilter=Ge}else K.isPointLight?(Y.map=new _a(s.x),Y.map.depthTexture=new Yr(s.x,ti)):(Y.map=new Nn(s.x,s.y),Y.map.depthTexture=new Ui(s.x,s.y,ti)),Y.map.depthTexture.name=K.name+".shadowMap",Y.map.depthTexture.format=di,this.type===sa?(Y.map.depthTexture.compareFunction=H?Jc:Zc,Y.map.depthTexture.minFilter=vn,Y.map.depthTexture.magFilter=vn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Ge,Y.map.depthTexture.magFilter=Ge);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let j=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();K.isPointLight!==!0&&Y.updateMatrices(K,v);let dt=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:v.layers;for(let Z=0;Z<j;Z++){let Ft=Y.getCamera(Z);if(K.isPointLight){let tt=Y.camera,bt=Y.matrix,Nt=K.distance||tt.far;Nt!==tt.far&&(tt.far=Nt,tt.updateProjectionMatrix()),ga.setFromMatrixPosition(K.matrixWorld),tt.position.copy(ga),dh.copy(tt.position),dh.add(kx[Z]),tt.up.copy(Ox[Z]),tt.lookAt(dh),tt.updateMatrixWorld(),bt.makeTranslation(-ga.x,-ga.y,-ga.z),Dd.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Dd,tt.coordinateSystem,tt.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,Z),i.clear();else{Z===0&&(i.setRenderTarget(Y.map),i.clear());let tt=Y.getViewport(Z);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),V.viewport(a)}n=Y.getFrustum(Z),T(p,v,Ft,K,dt,this.type)}Y.isPointLightShadow!==!0&&this.type===or&&b(Y,v),Y.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(I,P,z)};function b(S,p){let v=t.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Nn(s.x,s.y,{format:ss,type:ei}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(p,null,v,d,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(p,null,v,f,y,null)}function w(S,p,v,I){let P=null,z=v.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(z!==void 0)P=z;else if(P=v.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let V=P.uuid,F=p.uuid,L=c[V];L===void 0&&(L={},c[V]=L);let X=L[F];X===void 0&&(X=P.clone(),L[F]=X,p.addEventListener("dispose",R)),P=X}if(P.visible=p.visible,P.wireframe=p.wireframe,I===or?P.side=p.shadowSide!==null?p.shadowSide:p.side:P.side=p.shadowSide!==null?p.shadowSide:u[p.side],P.alphaMap=p.alphaMap,P.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,P.map=p.map,P.clipShadows=p.clipShadows,P.clippingPlanes=p.clippingPlanes,P.clipIntersection=p.clipIntersection,P.displacementMap=p.displacementMap,P.displacementScale=p.displacementScale,P.displacementBias=p.displacementBias,P.wireframeLinewidth=p.wireframeLinewidth,P.linewidth=p.linewidth,v.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let V=i.properties.get(P);V.light=v}return P}function T(S,p,v,I,P,z){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&z===or)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,S.matrixWorld);let L=t.update(S),X=S.material;if(Array.isArray(X)){let K=L.groups;for(let Y=0,W=K.length;Y<W;Y++){let H=K[Y],j=X[H.materialIndex];if(j&&j.visible){let dt=w(S,j,I,z);S.onBeforeShadow(i,S,p,v,L,dt,H),i.renderBufferDirect(v,null,L,dt,S,H),S.onAfterShadow(i,S,p,v,L,dt,H)}}}else if(X.visible){let K=w(S,X,I,z);S.onBeforeShadow(i,S,p,v,L,K,null),i.renderBufferDirect(v,null,L,K,S,null),S.onAfterShadow(i,S,p,v,L,K,null)}}let F=S.children;for(let L=0,X=F.length;L<X;L++)T(F[L],p,v,I,P,z)}function R(S){S.target.removeEventListener("dispose",R);for(let v in c){let I=c[v],P=S.target.uuid;P in I&&(I[P].dispose(),delete I[P])}}}function zx(i,t){function e(){let D=!1,nt=new Pe,pt=null,yt=new Pe(0,0,0,0);return{setMask:function(Tt){pt!==Tt&&!D&&(i.colorMask(Tt,Tt,Tt,Tt),pt=Tt)},setLocked:function(Tt){D=Tt},setClear:function(Tt,Rt,Xt,ft,ne){ne===!0&&(Tt*=ft,Rt*=ft,Xt*=ft),nt.set(Tt,Rt,Xt,ft),yt.equals(nt)===!1&&(i.clearColor(Tt,Rt,Xt,ft),yt.copy(nt))},reset:function(){D=!1,pt=null,yt.set(-1,0,0,0)}}}function n(){let D=!1,nt=!1,pt=null,yt=null,Tt=null;return{setReversed:function(Rt){if(nt!==Rt){let Xt=t.get("EXT_clip_control");Rt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),nt=Rt;let ft=Tt;Tt=null,this.setClear(ft)}},getReversed:function(){return nt},setTest:function(Rt){Rt?St(i.DEPTH_TEST):qt(i.DEPTH_TEST)},setMask:function(Rt){pt!==Rt&&!D&&(i.depthMask(Rt),pt=Rt)},setFunc:function(Rt){if(nt&&(Rt=ld[Rt]),yt!==Rt){switch(Rt){case ho:i.depthFunc(i.NEVER);break;case uo:i.depthFunc(i.ALWAYS);break;case fo:i.depthFunc(i.LESS);break;case js:i.depthFunc(i.LEQUAL);break;case po:i.depthFunc(i.EQUAL);break;case mo:i.depthFunc(i.GEQUAL);break;case go:i.depthFunc(i.GREATER);break;case xo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=Rt}},setLocked:function(Rt){D=Rt},setClear:function(Rt){Tt!==Rt&&(Tt=Rt,nt&&(Rt=1-Rt),i.clearDepth(Rt))},reset:function(){D=!1,pt=null,yt=null,Tt=null,nt=!1}}}function s(){let D=!1,nt=null,pt=null,yt=null,Tt=null,Rt=null,Xt=null,ft=null,ne=null;return{setTest:function(Ot){D||(Ot?St(i.STENCIL_TEST):qt(i.STENCIL_TEST))},setMask:function(Ot){nt!==Ot&&!D&&(i.stencilMask(Ot),nt=Ot)},setFunc:function(Ot,At,te){(pt!==Ot||yt!==At||Tt!==te)&&(i.stencilFunc(Ot,At,te),pt=Ot,yt=At,Tt=te)},setOp:function(Ot,At,te){(Rt!==Ot||Xt!==At||ft!==te)&&(i.stencilOp(Ot,At,te),Rt=Ot,Xt=At,ft=te)},setLocked:function(Ot){D=Ot},setClear:function(Ot){ne!==Ot&&(i.clearStencil(Ot),ne=Ot)},reset:function(){D=!1,nt=null,pt=null,yt=null,Tt=null,Rt=null,Xt=null,ft=null,ne=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],y=null,m=!1,x=null,b=null,w=null,T=null,R=null,S=null,p=null,v=new Qt(0,0,0),I=0,P=!1,z=null,V=null,F=null,L=null,X=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,W=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(H)[1]),Y=W>=1):H.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),Y=W>=2);let j=null,dt={},Z=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),tt=new Pe().fromArray(Z),bt=new Pe().fromArray(Ft);function Nt(D,nt,pt,yt){let Tt=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(D,Rt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<pt;Xt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(nt+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return Rt}let Gt={};Gt[i.TEXTURE_2D]=Nt(i.TEXTURE_2D,i.TEXTURE_2D,1),Gt[i.TEXTURE_CUBE_MAP]=Nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[i.TEXTURE_2D_ARRAY]=Nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Gt[i.TEXTURE_3D]=Nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),St(i.DEPTH_TEST),a.setFunc(js),me(!1),Sn(Rc),St(i.CULL_FACE),ke(Ms);function St(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function qt(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Ue(D,nt){return D===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===nt&&d[i.READ_FRAMEBUFFER]===nt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,nt),d[i.DRAW_FRAMEBUFFER]=nt,d[i.READ_FRAMEBUFFER]=nt,!0):d[D]===nt?!1:(i.bindFramebuffer(D,nt),d[D]=nt,!0)}function Vt(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),d[D]||null}function ae(D,nt){let pt=g,yt=!1;if(D){pt=f.get(nt),pt===void 0&&(pt=[],f.set(nt,pt));let Tt=D.textures;if(pt.length!==Tt.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,Xt=Tt.length;Rt<Xt;Rt++)pt[Rt]=i.COLOR_ATTACHMENT0+Rt;pt.length=Tt.length,yt=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,yt=!0);yt&&i.drawBuffers(pt)}function Ce(D){return y!==D?(i.useProgram(D),y=D,!0):!1}let ce={[bs]:i.FUNC_ADD,[Pu]:i.FUNC_SUBTRACT,[Iu]:i.FUNC_REVERSE_SUBTRACT};ce[Lu]=i.MIN,ce[Du]=i.MAX;let we={[Nu]:i.ZERO,[Fu]:i.ONE,[Uu]:i.SRC_COLOR,[Lc]:i.SRC_ALPHA,[Vu]:i.SRC_ALPHA_SATURATE,[zu]:i.DST_COLOR,[Ou]:i.DST_ALPHA,[ku]:i.ONE_MINUS_SRC_COLOR,[Dc]:i.ONE_MINUS_SRC_ALPHA,[Gu]:i.ONE_MINUS_DST_COLOR,[Bu]:i.ONE_MINUS_DST_ALPHA,[Hu]:i.CONSTANT_COLOR,[Wu]:i.ONE_MINUS_CONSTANT_COLOR,[$u]:i.CONSTANT_ALPHA,[Xu]:i.ONE_MINUS_CONSTANT_ALPHA};function ke(D,nt,pt,yt,Tt,Rt,Xt,ft,ne,Ot){if(D===Ms){m===!0&&(qt(i.BLEND),m=!1);return}if(m===!1&&(St(i.BLEND),m=!0),D!==Cu){if(D!==x||Ot!==P){if((b!==bs||R!==bs)&&(i.blendEquation(i.FUNC_ADD),b=bs,R=bs),Ot)switch(D){case lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cc:i.blendFunc(i.ONE,i.ONE);break;case Pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ic:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",D);break}else switch(D){case lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Pc:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ic:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",D);break}w=null,T=null,S=null,p=null,v.set(0,0,0),I=0,x=D,P=Ot}return}Tt=Tt||nt,Rt=Rt||pt,Xt=Xt||yt,(nt!==b||Tt!==R)&&(i.blendEquationSeparate(ce[nt],ce[Tt]),b=nt,R=Tt),(pt!==w||yt!==T||Rt!==S||Xt!==p)&&(i.blendFuncSeparate(we[pt],we[yt],we[Rt],we[Xt]),w=pt,T=yt,S=Rt,p=Xt),(ft.equals(v)===!1||ne!==I)&&(i.blendColor(ft.r,ft.g,ft.b,ne),v.copy(ft),I=ne),x=D,P=!1}function ln(D,nt){D.side===Hn?qt(i.CULL_FACE):St(i.CULL_FACE);let pt=D.side===bn;nt&&(pt=!pt),me(pt),D.blending===lr&&D.transparent===!1?ke(Ms):ke(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let yt=D.stencilWrite;o.setTest(yt),yt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Oe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?St(i.SAMPLE_ALPHA_TO_COVERAGE):qt(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(D){z!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),z=D)}function Sn(D){D!==Au?(St(i.CULL_FACE),D!==V&&(D===Rc?i.cullFace(i.BACK):D===Eu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qt(i.CULL_FACE),V=D}function Ye(D){D!==F&&(Y&&i.lineWidth(D),F=D)}function Oe(D,nt,pt){D?(St(i.POLYGON_OFFSET_FILL),(L!==nt||X!==pt)&&(L=nt,X=pt,a.getReversed()&&(nt=-nt,pt=-pt),i.polygonOffset(nt,pt))):qt(i.POLYGON_OFFSET_FILL)}function Wt(D){D?St(i.SCISSOR_TEST):qt(i.SCISSOR_TEST)}function oe(D){D===void 0&&(D=i.TEXTURE0+K-1),j!==D&&(i.activeTexture(D),j=D)}function N(D,nt,pt){pt===void 0&&(j===null?pt=i.TEXTURE0+K-1:pt=j);let yt=dt[pt];yt===void 0&&(yt={type:void 0,texture:void 0},dt[pt]=yt),(yt.type!==D||yt.texture!==nt)&&(j!==pt&&(i.activeTexture(pt),j=pt),i.bindTexture(D,nt||Gt[D]),yt.type=D,yt.texture=nt)}function He(){let D=dt[j];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function It(){try{i.compressedTexImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function De(){try{i.compressedTexImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function xt(){try{i.texSubImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function Xe(){try{i.texSubImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function $t(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function Zt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function C(){try{i.texStorage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function M(){try{i.texStorage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function B(){try{i.texImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function ot(){try{i.texImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function et(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function ht(D,nt){u[D]!==nt&&(i.pixelStorei(D,nt),u[D]=nt)}function _t(D){tt.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),tt.copy(D))}function rt(D){bt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),bt.copy(D))}function st(D,nt){let pt=c.get(nt);pt===void 0&&(pt=new WeakMap,c.set(nt,pt));let yt=pt.get(D);yt===void 0&&(yt=i.getUniformBlockIndex(nt,D.name),i.uniformBlockBinding(nt,yt,yt),pt.set(D,yt))}function vt(D,nt,pt){let Tt=c.get(nt).get(D);l[Tt]!==pt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Tt,pt),l[Tt]=pt)}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,dt={},d={},l={},f=new WeakMap,g=[],y=null,m=!1,x=null,b=null,w=null,T=null,R=null,S=null,p=null,v=new Qt(0,0,0),I=0,P=!1,z=null,V=null,F=null,L=null,X=null,tt.set(0,0,i.canvas.width,i.canvas.height),bt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:St,disable:qt,bindFramebuffer:Ue,getBoundFramebuffer:Vt,drawBuffers:ae,useProgram:Ce,setBlending:ke,setMaterial:ln,setFlipSided:me,setCullFace:Sn,setLineWidth:Ye,setPolygonOffset:Oe,setScissorTest:Wt,activeTexture:oe,bindTexture:N,unbindTexture:He,compressedTexImage2D:It,compressedTexImage3D:De,texImage2D:B,texImage3D:ot,pixelStorei:ht,getParameter:et,updateUBOMapping:st,uniformBlockBinding:vt,texStorage2D:C,texStorage3D:M,texSubImage2D:xt,texSubImage3D:Xe,compressedTexSubImage2D:$t,compressedTexSubImage3D:Zt,scissor:_t,viewport:rt,reset:Dt}}function Gx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,y=new FinalizationRegistry(C=>g.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,M){return m?new OffscreenCanvas(C,M):Fr("canvas")}function b(C,M,B){let ot=1,et=Zt(C);if((et.width>B||et.height>B)&&(ot=B/Math.max(et.width,et.height)),ot<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ht=Math.floor(ot*et.width),_t=Math.floor(ot*et.height);d===void 0&&(d=x(ht,_t));let rt=M?x(ht,_t):d;return rt.width=ht,rt.height=_t,rt.getContext("2d").drawImage(C,0,0,ht,_t),Kt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ht+"x"+_t+")."),rt}else return"data"in C&&Kt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function w(C){return C.type===Un&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function T(C){i.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,M,B,ot,et,ht=!1){if(C!==null){if(i[C]!==void 0)return i[C];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let _t;ot&&(_t=t.get("EXT_texture_norm16"),_t||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=M;if(M===i.RED&&(B===i.FLOAT&&(rt=i.R32F),B===i.HALF_FLOAT&&(rt=i.R16F),B===i.UNSIGNED_BYTE&&(rt=i.R8),B===i.UNSIGNED_SHORT&&_t&&(rt=_t.R16_EXT),B===i.SHORT&&_t&&(rt=_t.R16_SNORM_EXT)),M===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(rt=i.R8UI),B===i.UNSIGNED_SHORT&&(rt=i.R16UI),B===i.UNSIGNED_INT&&(rt=i.R32UI),B===i.BYTE&&(rt=i.R8I),B===i.SHORT&&(rt=i.R16I),B===i.INT&&(rt=i.R32I)),M===i.RG&&(B===i.FLOAT&&(rt=i.RG32F),B===i.HALF_FLOAT&&(rt=i.RG16F),B===i.UNSIGNED_BYTE&&(rt=i.RG8),B===i.UNSIGNED_SHORT&&_t&&(rt=_t.RG16_EXT),B===i.SHORT&&_t&&(rt=_t.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(rt=i.RG8UI),B===i.UNSIGNED_SHORT&&(rt=i.RG16UI),B===i.UNSIGNED_INT&&(rt=i.RG32UI),B===i.BYTE&&(rt=i.RG8I),B===i.SHORT&&(rt=i.RG16I),B===i.INT&&(rt=i.RG32I)),M===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),B===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),B===i.UNSIGNED_INT&&(rt=i.RGB32UI),B===i.BYTE&&(rt=i.RGB8I),B===i.SHORT&&(rt=i.RGB16I),B===i.INT&&(rt=i.RGB32I)),M===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),B===i.UNSIGNED_INT&&(rt=i.RGBA32UI),B===i.BYTE&&(rt=i.RGBA8I),B===i.SHORT&&(rt=i.RGBA16I),B===i.INT&&(rt=i.RGBA32I)),M===i.RGB&&(B===i.UNSIGNED_SHORT&&_t&&(rt=_t.RGB16_EXT),B===i.SHORT&&_t&&(rt=_t.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),M===i.RGBA){let st=ht?Nr:de.getTransfer(et);B===i.FLOAT&&(rt=i.RGBA32F),B===i.HALF_FLOAT&&(rt=i.RGBA16F),B===i.UNSIGNED_BYTE&&(rt=st===Me?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&_t&&(rt=_t.RGBA16_EXT),B===i.SHORT&&_t&&(rt=_t.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function p(C,M){let B;return C?M===null||M===ti||M===ws?B=i.DEPTH24_STENCIL8:M===Un?B=i.DEPTH32F_STENCIL8:M===cr&&(B=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ti||M===ws?B=i.DEPTH_COMPONENT24:M===Un?B=i.DEPTH_COMPONENT32F:M===cr&&(B=i.DEPTH_COMPONENT16),B}function v(C,M){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ge&&C.minFilter!==vn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function I(C){let M=new WeakRef(C);n.get(C).__ref=M,g.add(M),y.register(C,M,M)}function P(C){let M=n.get(C).__ref;M!==void 0&&(g.delete(M),y.unregister(M))}function z(C){F(C.target)}function V(C){L(C.target)}function F(C){C.removeEventListener("dispose",z),P(C),K(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function L(C){C.removeEventListener("dispose",V),P(C),W(C)}function X(){for(let C of g){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?L(M):F(M))}g.clear(),u.clear()}function K(C){let M=n.get(C);if(M.__webglInit===void 0)return;let B=C.source,ot=f.get(B);if(ot){let et=ot[M.__cacheKey];et.usedTimes--,et.usedTimes===0&&Y(C),Object.keys(ot).length===0&&f.delete(B)}n.remove(C)}function Y(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let B=C.source,ot=f.get(B);delete ot[M.__cacheKey],a.memory.textures--}function W(C){let M=n.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let B=C.depthTexture;if(B&&B.renderTarget===C&&F(B),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(M.__webglFramebuffer[et]))for(let ht=0;ht<M.__webglFramebuffer[et].length;ht++)i.deleteFramebuffer(M.__webglFramebuffer[et][ht]);else i.deleteFramebuffer(M.__webglFramebuffer[et]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[et])}else{if(Array.isArray(M.__webglFramebuffer))for(let et=0;et<M.__webglFramebuffer.length;et++)i.deleteFramebuffer(M.__webglFramebuffer[et]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let et=0;et<M.__webglColorRenderbuffer.length;et++)M.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[et]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ot=C.textures;for(let et=0,ht=ot.length;et<ht;et++){let _t=n.get(ot[et]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),a.memory.textures--),n.remove(ot[et])}n.remove(C)}let H=0;function j(){H=0}function dt(){return H}function Z(C){H=C}function Ft(){let C=H;return C>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,C}function tt(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function bt(C,M){let B=n.get(C);if(C.isVideoTexture&&Xe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&B.__version!==C.version){let ot=C.image;if(ot===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{ke(B,C,M);return}}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+M)}function Nt(C,M){let B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){ke(B,C,M);return}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+M)}function Gt(C,M){let B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){ke(B,C,M);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+M)}function St(C,M){let B=n.get(C);if(C.version>0&&B.__version!==C.version){ln(B,C,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+M)}let qt={[_o]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[yo]:i.MIRRORED_REPEAT},Ue={[Ge]:i.NEAREST,[Vo]:i.NEAREST_MIPMAP_NEAREST,[Vc]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[Zu]:i.LINEAR_MIPMAP_NEAREST,[Ss]:i.LINEAR_MIPMAP_LINEAR},Vt={[Qu]:i.NEVER,[Kc]:i.ALWAYS,[td]:i.LESS,[Zc]:i.LEQUAL,[ed]:i.EQUAL,[Jc]:i.GEQUAL,[nd]:i.GREATER,[id]:i.NOTEQUAL};function ae(C,M){let B=M.magFilter,ot=M.minFilter;if(M.type===Un&&M.format!==di&&M.format!==Mi&&t.has("OES_texture_float_linear")===!1&&((B!==Ge||ot!==Ge&&ot!==Vo)&&ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=Ge,ot=ot!==Ge&&ot!==vn&&M.mipmaps.length>0?Vo:Ge),i.texParameteri(C,i.TEXTURE_WRAP_S,qt[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,qt[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,qt[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Ue[B]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Ue[ot]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Vt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ge||M.minFilter!==Vc&&M.minFilter!==Ss||M.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ce(C,M){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",z),I(M));let ot=M.source,et=f.get(ot);et===void 0&&(et={},f.set(ot,et));let ht=tt(M);if(ht!==C.__cacheKey){et[ht]===void 0&&(et[ht]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),et[ht].usedTimes++;let _t=et[C.__cacheKey];_t!==void 0&&(et[C.__cacheKey].usedTimes--,_t.usedTimes===0&&Y(M)),C.__cacheKey=ht,C.__webglTexture=et[ht].texture}return B}function ce(C,M,B){return Math.floor(Math.floor(C/B)/M)}function we(C,M,B,ot){let ht=C.updateRanges;if(ht.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,B,ot,M.data);else{ht.sort((Dt,D)=>Dt.start-D.start);let _t=0;for(let Dt=1;Dt<ht.length;Dt++){let D=ht[_t],nt=ht[Dt],pt=D.start+D.count,yt=ce(nt.start,M.width,4),Tt=ce(D.start,M.width,4);nt.start<=pt+1&&yt===Tt&&ce(nt.start+nt.count-1,M.width,4)===yt?D.count=Math.max(D.count,nt.start+nt.count-D.start):(++_t,ht[_t]=nt)}ht.length=_t+1;let rt=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Dt=0,D=ht.length;Dt<D;Dt++){let nt=ht[Dt],pt=Math.floor(nt.start/4),yt=Math.ceil(nt.count/4),Tt=pt%M.width,Rt=Math.floor(pt/M.width),Xt=yt,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(i.TEXTURE_2D,0,Tt,Rt,Xt,ft,B,ot,M.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,rt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function ke(C,M,B){let ot=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ot=i.TEXTURE_3D);let et=Ce(C,M),ht=M.source;e.bindTexture(ot,C.__webglTexture,i.TEXTURE0+B);let _t=n.get(ht);if(ht.version!==_t.__version||et===!0){if(e.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ft=de.getPrimaries(de.workingColorSpace),ne=M.colorSpace===zi?null:de.getPrimaries(M.colorSpace),Ot=M.colorSpace===zi||ft===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let st=b(M.image,!1,s.maxTextureSize);st=$t(M,st);let vt=r.convert(M.format,M.colorSpace),Dt=r.convert(M.type),D=S(M.internalFormat,vt,Dt,M.normalized,M.colorSpace,M.isVideoTexture);ae(ot,M);let nt,pt=M.mipmaps,yt=M.isVideoTexture!==!0,Tt=_t.__version===void 0||et===!0,Rt=ht.dataReady,Xt=v(M,st);if(M.isDepthTexture)D=p(M.format===Mi,M.type),Tt&&(yt?e.texStorage2D(i.TEXTURE_2D,1,D,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,D,st.width,st.height,0,vt,Dt,null));else if(M.isDataTexture)if(pt.length>0){yt&&Tt&&e.texStorage2D(i.TEXTURE_2D,Xt,D,pt[0].width,pt[0].height);for(let ft=0,ne=pt.length;ft<ne;ft++)nt=pt[ft],yt?Rt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,nt.width,nt.height,vt,Dt,nt.data):e.texImage2D(i.TEXTURE_2D,ft,D,nt.width,nt.height,0,vt,Dt,nt.data);M.generateMipmaps=!1}else yt?(Tt&&e.texStorage2D(i.TEXTURE_2D,Xt,D,st.width,st.height),Rt&&we(M,st,vt,Dt)):e.texImage2D(i.TEXTURE_2D,0,D,st.width,st.height,0,vt,Dt,st.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){yt&&Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,D,pt[0].width,pt[0].height,st.depth);for(let ft=0,ne=pt.length;ft<ne;ft++)if(nt=pt[ft],M.format!==ni)if(vt!==null)if(yt){if(Rt)if(M.layerUpdates.size>0){let Ot=rh(nt.width,nt.height,M.format,M.type);for(let At of M.layerUpdates){let te=nt.data.subarray(At*Ot/nt.data.BYTES_PER_ELEMENT,(At+1)*Ot/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,At,nt.width,nt.height,1,vt,te)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,nt.width,nt.height,st.depth,vt,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,D,nt.width,nt.height,st.depth,0,nt.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?Rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,nt.width,nt.height,st.depth,vt,Dt,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,D,nt.width,nt.height,st.depth,0,vt,Dt,nt.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{yt&&Tt&&e.texStorage2D(i.TEXTURE_2D,Xt,D,pt[0].width,pt[0].height);for(let ft=0,ne=pt.length;ft<ne;ft++)nt=pt[ft],M.format!==ni?vt!==null?yt?Rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,nt.width,nt.height,vt,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,D,nt.width,nt.height,0,nt.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?Rt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,nt.width,nt.height,vt,Dt,nt.data):e.texImage2D(i.TEXTURE_2D,ft,D,nt.width,nt.height,0,vt,Dt,nt.data)}else if(M.isDataArrayTexture)if(yt){if(Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,D,st.width,st.height,st.depth),Rt)if(M.layerUpdates.size>0){let ft=rh(st.width,st.height,M.format,M.type);for(let ne of M.layerUpdates){let Ot=st.data.subarray(ne*ft/st.data.BYTES_PER_ELEMENT,(ne+1)*ft/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,st.width,st.height,1,vt,Dt,Ot)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,vt,Dt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,st.width,st.height,st.depth,0,vt,Dt,st.data);else if(M.isData3DTexture)yt?(Tt&&e.texStorage3D(i.TEXTURE_3D,Xt,D,st.width,st.height,st.depth),Rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,vt,Dt,st.data)):e.texImage3D(i.TEXTURE_3D,0,D,st.width,st.height,st.depth,0,vt,Dt,st.data);else if(M.isFramebufferTexture){if(Tt)if(yt)e.texStorage2D(i.TEXTURE_2D,Xt,D,st.width,st.height);else{let ft=st.width,ne=st.height;for(let Ot=0;Ot<Xt;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,D,ft,ne,0,vt,Dt,null),ft>>=1,ne>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ft=i.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==ft){ft.appendChild(st),u.add(M),ft.onpaint=te=>{let We=te.changedElements;for(let cn of u)We.includes(cn.image)&&(cn.needsUpdate=!0)},ft.requestPaint();return}let ne;try{ne=ft.getElementImageDefaultSize(st)}catch(te){if(te.name!=="InvalidStateError")throw te;ft.requestPaint();return}let Ot=Math.ceil(ne.width),At=Math.ceil(ne.height);if(Ot===0||At===0)return;(Tt||C.__width!==Ot||C.__height!==At)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ot,At,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Ot,C.__height=At),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,st,{width:Ot,height:At}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pt.length>0){if(yt&&Tt){let ft=Zt(pt[0]);e.texStorage2D(i.TEXTURE_2D,Xt,D,ft.width,ft.height)}for(let ft=0,ne=pt.length;ft<ne;ft++)nt=pt[ft],yt?Rt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,vt,Dt,nt):e.texImage2D(i.TEXTURE_2D,ft,D,vt,Dt,nt);M.generateMipmaps=!1}else if(yt){if(Tt){let ft=Zt(st);e.texStorage2D(i.TEXTURE_2D,Xt,D,ft.width,ft.height)}Rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Dt,st)}else e.texImage2D(i.TEXTURE_2D,0,D,vt,Dt,st);w(M)&&M.mipmapsAutoUpdate===!0&&T(ot),_t.__version=ht.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function ln(C,M,B){if(M.image.length!==6)return;let ot=Ce(C,M),et=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+B);let ht=n.get(et);if(et.version!==ht.__version||ot===!0){e.activeTexture(i.TEXTURE0+B);let _t=de.getPrimaries(de.workingColorSpace),rt=M.colorSpace===zi?null:de.getPrimaries(M.colorSpace),st=M.colorSpace===zi||_t===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let vt=M.isCompressedTexture||M.image[0].isCompressedTexture,Dt=M.image[0]&&M.image[0].isDataTexture,D=[];for(let At=0;At<6;At++)!vt&&!Dt?D[At]=b(M.image[At],!0,s.maxCubemapSize):D[At]=Dt?M.image[At].image:M.image[At],D[At]=$t(M,D[At]);let nt=D[0],pt=r.convert(M.format,M.colorSpace),yt=r.convert(M.type),Tt=S(M.internalFormat,pt,yt,M.normalized,M.colorSpace),Rt=M.isVideoTexture!==!0,Xt=ht.__version===void 0||ot===!0,ft=et.dataReady,ne=v(M,nt);ae(i.TEXTURE_CUBE_MAP,M);let Ot;if(M.isDepthTexture){if(Tt=p(M.format===Mi,M.type),Xt)if(Rt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Tt,nt.width,nt.height);else for(let At=0;At<6;At++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Tt,nt.width,nt.height,0,pt,yt,null)}else if(vt){Rt&&Xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Tt,nt.width,nt.height);for(let At=0;At<6;At++){Ot=D[At].mipmaps;for(let te=0;te<Ot.length;te++){let We=Ot[te];M.format!==ni?pt!==null?Rt?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,te,0,0,We.width,We.height,pt,We.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,te,Tt,We.width,We.height,0,We.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,te,0,0,We.width,We.height,pt,yt,We.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,te,Tt,We.width,We.height,0,pt,yt,We.data)}}}else{if(Ot=M.mipmaps,Rt&&Xt){Ot.length>0&&ne++;let At=Zt(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Tt,At.width,At.height)}for(let At=0;At<6;At++)if(Dt){Rt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,D[At].width,D[At].height,pt,yt,D[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Tt,D[At].width,D[At].height,0,pt,yt,D[At].data);for(let te=0;te<Ot.length;te++){let cn=Ot[te].image[At].image;Rt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,te+1,0,0,cn.width,cn.height,pt,yt,cn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,te+1,Tt,cn.width,cn.height,0,pt,yt,cn.data)}}else{Rt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,pt,yt,D[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Tt,pt,yt,D[At]);for(let te=0;te<Ot.length;te++){let We=Ot[te];Rt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,te+1,0,0,pt,yt,We.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,te+1,Tt,pt,yt,We.image[At])}}}w(M)&&M.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),ht.__version=et.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function me(C,M,B,ot,et,ht){let _t=r.convert(B.format,B.colorSpace),rt=r.convert(B.type),st=S(B.internalFormat,_t,rt,B.normalized,B.colorSpace),vt=n.get(M),Dt=n.get(B);if(Dt.__renderTarget=M,!vt.__hasExternalTextures){let D=Math.max(1,M.width>>ht),nt=Math.max(1,M.height>>ht);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,ht,st,D,nt,M.depth,0,_t,rt,null):e.texImage2D(et,ht,st,D,nt,0,_t,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),xt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,et,Dt.__webglTexture,0,De(M)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,et,Dt.__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Sn(C,M,B){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let ot=M.depthTexture,et=ot&&ot.isDepthTexture?ot.type:null,ht=p(M.stencilBuffer,et),_t=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De(M),ht,M.width,M.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,De(M),ht,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ht,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,C)}else{let ot=M.textures;for(let et=0;et<ot.length;et++){let ht=ot[et],_t=r.convert(ht.format,ht.colorSpace),rt=r.convert(ht.type),st=S(ht.internalFormat,_t,rt,ht.normalized,ht.colorSpace);xt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De(M),st,M.width,M.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,De(M),st,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,st,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ye(C,M,B){let ot=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(M.depthTexture);et.__renderTarget=M;let ht=ot?M.depthTexture.image[0]:M.depthTexture.image;(!et.__webglTexture||ht.width!==M.width||ht.height!==M.height)&&(ht.width=M.width,ht.height=M.height,M.depthTexture.needsUpdate=!0),ot?St(M.depthTexture,0):bt(M.depthTexture,0);let _t=et.__webglTexture,rt=De(M),st=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,vt=M.depthTexture.format===Mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===di)xt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,st,_t,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,vt,st,_t,0);else if(M.depthTexture.format===Mi)xt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,st,_t,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,vt,st,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Oe(C){let M=n.get(C),B=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let ot=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ot){let et=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ot.removeEventListener("dispose",et)};ot.addEventListener("dispose",et),M.__depthDisposeCallback=et}M.__boundDepthTexture=ot}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(B)for(let ot=0;ot<6;ot++)Ye(M.__webglFramebuffer[ot],C,ot);else C.texture.mipmaps.length>0?Ye(M.__webglFramebuffer[0],C,0):Ye(M.__webglFramebuffer,C,0);else if(B){M.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ot]),M.__webglDepthbuffer[ot]===void 0)M.__webglDepthbuffer[ot]=i.createRenderbuffer(),Sn(M.__webglDepthbuffer[ot],C,!1);else{let et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=M.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ht)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Sn(M.__webglDepthbuffer,C,!1);else{let et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(C,M,B){let ot=n.get(C);M!==void 0&&me(ot.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Oe(C)}function oe(C){let M=C.texture,B=n.get(C),ot=n.get(M);C.addEventListener("dispose",V),I(C);let et=C.textures,ht=C.isWebGLCubeRenderTarget===!0,_t=et.length>1;if(_t||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=M.version,a.memory.textures++),ht){B.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(M.mipmaps.length>0){B.__webglFramebuffer[rt]=[];for(let st=0;st<M.mipmaps.length;st++)B.__webglFramebuffer[rt][st]=i.createFramebuffer()}else B.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(M.mipmaps.length>0){B.__webglFramebuffer=[];for(let rt=0;rt<M.mipmaps.length;rt++)B.__webglFramebuffer[rt]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(_t)for(let rt=0,st=et.length;rt<st;rt++){let vt=n.get(et[rt]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&xt(C)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let rt=0;rt<et.length;rt++){let st=et[rt];B.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[rt]);let vt=r.convert(st.format,st.colorSpace),Dt=r.convert(st.type),D=S(st.internalFormat,vt,Dt,st.normalized,st.colorSpace,C.isXRRenderTarget===!0),nt=De(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,D,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,B.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Sn(B.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),ae(i.TEXTURE_CUBE_MAP,M);for(let rt=0;rt<6;rt++)if(M.mipmaps.length>0)for(let st=0;st<M.mipmaps.length;st++)me(B.__webglFramebuffer[rt][st],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,st);else me(B.__webglFramebuffer[rt],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);w(M)?T(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let rt=0,st=et.length;rt<st;rt++){let vt=et[rt],Dt=n.get(vt),D=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,Dt.__webglTexture),ae(D,vt),me(B.__webglFramebuffer,C,vt,i.COLOR_ATTACHMENT0+rt,D,0),w(vt)&&T(D)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(rt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,ot.__webglTexture),ae(rt,M),M.mipmaps.length>0)for(let st=0;st<M.mipmaps.length;st++)me(B.__webglFramebuffer[st],C,M,i.COLOR_ATTACHMENT0,rt,st);else me(B.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,rt,0);w(M)?T(rt):M.mipmaps.length>0&&i.texParameteri(rt,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Oe(C)}function N(C){let M=C.textures;for(let B=0,ot=M.length;B<ot;B++){let et=M[B];if(w(et)&&et.mipmapsAutoUpdate===!0){let ht=R(C),_t=n.get(et).__webglTexture;e.bindTexture(ht,_t),T(ht),e.unbindTexture()}}}let He=[];function It(C){if(C.samples>0){if(xt(C)===!1){let M=C.textures,B=C.width,ot=C.height,et=i.COLOR_BUFFER_BIT,ht=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(C),rt=M.length>1;if(rt)for(let vt=0;vt<M.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let vt=0;vt<M.length;vt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[vt]);let Dt=n.get(M[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Dt,0)}i.blitFramebuffer(0,0,B,ot,0,0,B,ot,et,i.NEAREST),l===!0&&(He.length=0,He.push(i.COLOR_ATTACHMENT0+vt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&He.push(ht),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,He))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let vt=0;vt<M.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[vt]);let Dt=n.get(M[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,Dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function De(C){return Math.min(s.maxSamples,C.samples)}function xt(C){let M=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Xe(C){let M=a.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function $t(C,M){let B=C.colorSpace,ot=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==Dr&&B!==zi&&(de.getTransfer(B)===Me?(ot!==ni||et!==Tn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",B)),M}function Zt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ft,this.resetTextureUnits=j,this.getTextureUnits=dt,this.setTextureUnits=Z,this.setTexture2D=bt,this.setTexture2DArray=Nt,this.setTexture3D=Gt,this.setTextureCube=St,this.rebindTextures=Wt,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=me,this.useMultisampledRTT=xt,this.dispose=X}function Vx(i,t){function e(n,s=zi){let r,a=de.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===Wo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$o)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hc)return i.BYTE;if(n===Wc)return i.SHORT;if(n===cr)return i.UNSIGNED_SHORT;if(n===Ho)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===ei)return i.HALF_FLOAT;if(n===qc)return i.ALPHA;if(n===Yc)return i.RGB;if(n===ni)return i.RGBA;if(n===di)return i.DEPTH_COMPONENT;if(n===Mi)return i.DEPTH_STENCIL;if(n===Xo)return i.RED;if(n===qo)return i.RED_INTEGER;if(n===ss)return i.RG;if(n===Yo)return i.RG_INTEGER;if(n===Zo)return i.RGBA_INTEGER;if(n===la||n===ca||n===ha||n===ua)if(a===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jo||n===Ko||n===jo||n===Qo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tl||n===el||n===nl||n===il||n===sl||n===da||n===rl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tl||n===el)return a===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===il)return r.COMPRESSED_R11_EAC;if(n===sl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===da)return r.COMPRESSED_RG11_EAC;if(n===rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===_l||n===yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===al)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ol)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ll)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ul)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ml)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_l)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vl||n===Ml||n===bl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===vl)return a===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sl||n===wl||n===fa||n===Tl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Hx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wx=`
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

}`,vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Zr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new yi({vertexShader:Hx,fragmentShader:Wx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Be(new Vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mh=class extends fi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,y=typeof XRWebGLBinding<"u",m=new vh,x={},b=e.getContextAttributes(),w=null,T=null,R=[],S=[],p=new re,v=null,I=null,P=new yn;P.viewport=new Pe;let z=new yn;z.viewport=new Pe;let V=[P,z],F=new zo,L=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let bt=R[tt];return bt===void 0&&(bt=new nr,R[tt]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function(tt){let bt=R[tt];return bt===void 0&&(bt=new nr,R[tt]=bt),bt.getGripSpace()},this.getHand=function(tt){let bt=R[tt];return bt===void 0&&(bt=new nr,R[tt]=bt),bt.getHandSpace()};function K(tt){let bt=S.indexOf(tt.inputSource);if(bt===-1)return;let Nt=R[bt];Nt!==void 0&&(Nt.update(tt.inputSource,tt.frame,c||a),Nt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function Y(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",W);for(let tt=0;tt<R.length;tt++){let bt=S[tt];bt!==null&&(S[tt]=null,R[tt].disconnect(bt))}L=null,X=null,m.reset();for(let tt in x)delete x[tt];if(t.setRenderTarget(w),f=null,d=null,u=null,s=null,T=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(p.width,p.height,!1),I!==null){let tt=I.camera;tt.fov=I.fov,tt.zoom=I.zoom,tt.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",W),b.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Nt=null,Gt=null,St=null;b.depth&&(St=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Nt=b.stencil?Mi:di,Gt=b.stencil?ws:ti);let qt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(qt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new Nn(d.textureWidth,d.textureHeight,{format:ni,type:Tn,depthTexture:new Ui(d.textureWidth,d.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,Nt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Nt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Nt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new Nn(f.framebufferWidth,f.framebufferHeight,{format:ni,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ft.setContext(s),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(tt){for(let bt=0;bt<tt.removed.length;bt++){let Nt=tt.removed[bt],Gt=S.indexOf(Nt);Gt>=0&&(S[Gt]=null,R[Gt].disconnect(Nt))}for(let bt=0;bt<tt.added.length;bt++){let Nt=tt.added[bt],Gt=S.indexOf(Nt);if(Gt===-1){for(let qt=0;qt<R.length;qt++)if(qt>=S.length){S.push(Nt),Gt=qt;break}else if(S[qt]===null){S[qt]=Nt,Gt=qt;break}if(Gt===-1)break}let St=R[Gt];St&&St.connect(Nt)}}function H(tt,bt){bt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(bt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let bt=tt.near,Nt=tt.far;m.texture!==null&&(m.depthNear>0&&(bt=m.depthNear),m.depthFar>0&&(Nt=m.depthFar)),F.near=z.near=P.near=bt,F.far=z.far=P.far=Nt,(L!==F.near||X!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),L=F.near,X=F.far),F.layers.mask=tt.layers.mask|6,P.layers.mask=F.layers.mask&-5,z.layers.mask=F.layers.mask&-3;let Gt=tt.parent,St=F.cameras;H(F,Gt);for(let qt=0;qt<St.length;qt++)H(St[qt],Gt);F.projectionMatrix.copy(P.projectionMatrix),F.projectionMatrixInverse.copy(P.projectionMatrixInverse),I===null&&tt.isPerspectiveCamera&&(I={camera:tt,fov:tt.fov,zoom:tt.zoom}),j(tt,F,Gt)};function j(tt,bt,Nt){Nt===null?tt.matrix.copy(bt.matrixWorld):(tt.matrix.copy(Nt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(bt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(bt.projectionMatrix),tt.projectionMatrixInverse.copy(bt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Mo*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(tt){l=tt,d!==null&&(d.fixedFoveation=tt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=tt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(tt){return x[tt]};let dt=null;function Z(tt,bt){if(h=bt.getViewerPose(c||a),g=bt,h!==null){let Nt=h.views;f!==null&&(t.setRenderTargetFramebuffer(T,f.framebuffer),t.setRenderTarget(T));let Gt=!1;Nt.length!==F.cameras.length&&(F.cameras.length=0,Gt=!0);for(let Vt=0;Vt<Nt.length;Vt++){let ae=Nt[Vt],Ce=null;if(f!==null)Ce=f.getViewport(ae);else{let we=u.getViewSubImage(d,ae);Ce=we.viewport,Vt===0&&(t.setRenderTargetTextures(T,we.colorTexture,we.depthStencilTexture),t.setRenderTarget(T))}let ce=V[Vt];ce===void 0&&(ce=new yn,ce.layers.enable(Vt),ce.viewport=new Pe,V[Vt]=ce),ce.matrix.fromArray(ae.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(ae.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),Vt===0&&(F.matrix.copy(ce.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Gt===!0&&F.cameras.push(ce)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let Vt=u.getDepthInformation(Nt[0]);Vt&&Vt.isValid&&Vt.texture&&m.init(Vt,s.renderState)}if(St&&St.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let Vt=0;Vt<Nt.length;Vt++){let ae=Nt[Vt].camera;if(ae){let Ce=x[ae];Ce||(Ce=new Zr,x[ae]=Ce);let ce=u.getCameraImage(ae);Ce.sourceTexture=ce}}}}for(let Nt=0;Nt<R.length;Nt++){let Gt=S[Nt],St=R[Nt];Gt!==null&&St!==void 0&&St.update(Gt,bt,c||a)}dt&&dt(tt,bt),bt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:bt}),g=null}let Ft=new Nd;Ft.setAnimationLoop(Z),this.setAnimationLoop=function(tt){dt=tt},this.dispose=function(){}}},$x=new _e,Wd=new ee;Wd.set(-1,0,0,0,1,0,0,0,1);function Xx(i,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,nh(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,b,w,T){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),u(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),d(m,x),x.isMeshPhysicalMaterial&&f(m,x,T)):x.isMeshMatcapMaterial?(r(m,x),g(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),y(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?l(m,x,b,w):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===bn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===bn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let b=t.get(x),w=b.envMap,T=b.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4($x.makeRotationFromEuler(T)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Wd),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,b,w){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*b,m.scale.value=w*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function d(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function f(m,x,b){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===bn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,x){x.matcap&&(m.matcap.value=x.matcap)}function y(m,x){let b=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qx(i,t,e,n){let s={},r={};function a(b,w){let T=w.program;n.uniformBlockBinding(b,T,s[b.id])}function o(b,w){let T=s[b.id];T===void 0&&(g(b),T=l(b),s[b.id]=T,b.addEventListener("dispose",m));let R=w.program;n.updateUBOMapping(b,R);let S=t.render.frame;r[b.id]!==S&&(c(b),r[b.id]=S)}function l(b){let w=i.createBuffer(),T=b.__size,R=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,T,R),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(b){let w=s[b.id],T=b.uniforms,R=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let S=0,p=T.length;S<p;S++){let v=T[S];if(Array.isArray(v))for(let I=0,P=v.length;I<P;I++)h(v[I],S,I,R);else h(v,S,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,w,T,R){if(d(b,w,T,R)===!0){let S=b.__offset,p=b.value;if(Array.isArray(p)){let v=0;for(let I=0;I<p.length;I++){let P=p[I],z=y(P,!0);u(P,b.__data,v),v+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,b.__data)}}function u(b,w,T){typeof b=="number"||typeof b=="boolean"?w[T]=b:b.isMatrix3?(w[T]=b.elements[0],w[T+1]=b.elements[1],w[T+2]=b.elements[2],w[T+3]=0,w[T+4]=b.elements[3],w[T+5]=b.elements[4],w[T+6]=b.elements[5],w[T+7]=0,w[T+8]=b.elements[6],w[T+9]=b.elements[7],w[T+10]=b.elements[8],w[T+11]=0):ArrayBuffer.isView(b)?w.set(b.subarray(0,w.length-T),T):b.toArray(w,T)}function d(b,w,T,R){let S=b.value,p=w+"_"+T;if(Array.isArray(S)){R[p]===void 0&&(R[p]=[]);let v=R[p],I=!1;for(let P=0;P<S.length;P++)f(S[P],v,P)===!0&&(I=!0);return I}return f(S,R,p)}function f(b,w,T){if(w[T]===void 0)return typeof b=="number"||typeof b=="boolean"?w[T]=b:ArrayBuffer.isView(b)?w[T]=b.slice():w[T]=b.clone(),!0;{let R=w[T];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return w[T]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(R.equals(b)===!1)return R.copy(b),!0}}return!1}function g(b){let w=b.uniforms,T=0,R=16;for(let p=0,v=w.length;p<v;p++){let I=Array.isArray(w[p])?w[p]:[w[p]];for(let P=0,z=I.length;P<z;P++){let V=I[P],F=Array.isArray(V.value)?V.value:[V.value],L=Array.isArray(w[p])||Array.isArray(V.value),X=T;for(let Y=0,W=F.length;Y<W;Y++){let H=F[Y],j=y(H,L),dt=T%R,Z=dt%j.boundary,Ft=dt+Z;T+=Z,Ft!==0&&R-Ft<j.storage&&(T+=R-Ft),Y===0&&(X=T),T+=j.storage}let K=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new K((T-X)/Float32Array.BYTES_PER_ELEMENT),V.__offset=X}}let S=T%R;return S>0&&(T+=R-S),b.__size=T,b.__cache={},this}function y(b,w){let T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=16,T.storage=48):b.isMatrix4?(T.boundary=16,T.storage=64):b.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(T.boundary=16,T.storage=b.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",b),w===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(b){let w=b.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function x(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:x}}var Yx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bi=null;function Zx(){return bi===null&&(bi=new Wr(Yx,16,16,ss,ei),bi.name="DFG_LUT",bi.minFilter=vn,bi.magFilter=vn,bi.wrapS=hi,bi.wrapT=hi,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}var Ll=class{constructor(t={}){let{canvas:e=rd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Tn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=f,m=new Set([Zo,Yo,qo]),x=new Set([Tn,ti,cr,ws,Wo,$o]),b=new Uint32Array(4),w=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,S=null,p=[],v=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,z=!1,V=null,F=null,L=null,X=null;this._outputColorSpace=rn;let K=0,Y=0,W=null,H=-1,j=null,dt=new Pe,Z=new Pe,Ft=null,tt=new Qt(0),bt=0,Nt=e.width,Gt=e.height,St=1,qt=null,Ue=null,Vt=new Pe(0,0,Nt,Gt),ae=new Pe(0,0,Nt,Gt),Ce=!1,ce=new Ki,we=new To,ke=!1,ln=!1,me=new _e,Sn=new q,Ye=new Pe,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function oe(){return W===null?St:1}let N=n;function He(_,E){return e.getContext(_,E)}let It,De,xt,Xe,$t,Zt,C,M,B,ot,et,ht,_t,rt,st,vt,Dt,D,nt,pt,yt,Tt,Rt;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",At,!1),N===null){let E="webgl2";if(N=He(E,_),N===null)throw He(E)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(_){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Jt("WebGLRenderer: "+_.message),_}function Xt(){It=new a0(N),It.init(),yt=new Vx(N,It),De=new Zg(N,It,t,yt),xt=new zx(N,It),De.reversedDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),F=N.createFramebuffer(),L=N.createFramebuffer(),X=N.createFramebuffer(),Xe=new c0(N),$t=new Ax,Zt=new Gx(N,It,xt,$t,De,yt,Xe),C=new r0(P),M=new lp(N),Tt=new qg(N,M),B=new o0(N,M,Xe,Tt),ot=new u0(N,B,M,Tt,Xe),D=new h0(N,De,Zt),st=new Jg($t),et=new Tx(P,C,It,De,Tt,st),ht=new Xx(P,$t),_t=new Rx,rt=new Nx(It),Dt=new Xg(P,C,xt,ot,g,l),vt=new Bx(P,ot,De),Rt=new qx(N,Xe,De,xt),nt=new Yg(N,It,Xe),pt=new l0(N,It,Xe),Xe.programs=et.programs,P.capabilities=De,P.extensions=It,P.properties=$t,P.renderLists=_t,P.shadowMap=vt,P.state=xt,P.info=Xe}y!==Tn&&(I=new f0(y,e.width,e.height,o,s,r));let ft=new Mh(P,N);this.xr=ft,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let _=It.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=It.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(_){_===void 0||_===St||(St=_,this.setSize(Nt,Gt,!1))},this.getSize=function(_){return _.set(Nt,Gt)},this.setSize=function(_,E,k=!0){if(ft.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}Nt=_,Gt=E,e.width=Math.floor(_*St),e.height=Math.floor(E*St),k===!0&&(e.style.width=_+"px",e.style.height=E+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,_,E)},this.getDrawingBufferSize=function(_){return _.set(Nt*St,Gt*St).floor()},this.setDrawingBufferSize=function(_,E,k){Nt=_,Gt=E,St=k,e.width=Math.floor(_*k),e.height=Math.floor(E*k),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,_,E)},this.setEffects=function(_){if(y===Tn){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let E=0;E<_.length;E++)if(_[E].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(dt)},this.getViewport=function(_){return _.copy(Vt)},this.setViewport=function(_,E,k,G){_.isVector4?Vt.set(_.x,_.y,_.z,_.w):Vt.set(_,E,k,G),xt.viewport(dt.copy(Vt).multiplyScalar(oe()).round())},this.getScissor=function(_){return _.copy(ae)},this.setScissor=function(_,E,k,G){_.isVector4?ae.set(_.x,_.y,_.z,_.w):ae.set(_,E,k,G),xt.scissor(Z.copy(ae).multiplyScalar(oe()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(_){xt.setScissorTest(Ce=_)},this.setOpaqueSort=function(_){qt=_},this.setTransparentSort=function(_){Ue=_},this.getClearColor=function(_){return _.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(_=!0,E=!0,k=!0){let G=0;if(_){let U=!1;if(W!==null){let at=W.texture.format;U=m.has(at)}if(U){let at=W.texture.type,ct=x.has(at),mt=Dt.getClearColor(),Mt=Dt.getClearAlpha(),kt=mt.r,zt=mt.g,Yt=mt.b;ct?(b[0]=kt,b[1]=zt,b[2]=Yt,b[3]=Mt,N.clearBufferuiv(N.COLOR,0,b)):(w[0]=kt,w[1]=zt,w[2]=Yt,w[3]=Mt,N.clearBufferiv(N.COLOR,0,w))}else G|=N.COLOR_BUFFER_BIT}E&&(G|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(G|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&N.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),V=_},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",At,!1),I!==null&&I.dispose(),Dt.dispose(),_t.dispose(),rt.dispose(),Zt.dispose(),$t.dispose(),C.dispose(),ot.dispose(),B.dispose(),Tt.dispose(),Rt.dispose(),et.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Aa),ft.removeEventListener("sessionend",Ea),Ei.stop()};function ne(_){_.preventDefault(),th("WebGLRenderer: Context Lost."),z=!0}function Ot(){th("WebGLRenderer: Context Restored."),z=!1;let _=Xe.autoReset,E=vt.enabled,k=vt.autoUpdate,G=vt.needsUpdate,U=vt.type;Xt(),Xe.autoReset=_,vt.enabled=E,vt.autoUpdate=k,vt.needsUpdate=G,vt.type=U}function At(_){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function te(_){let E=_.target;E.removeEventListener("dispose",te),We(E)}function We(_){cn(_),$t.remove(_)}function cn(_){let E=$t.get(_).programs;E!==void 0&&(E.forEach(function(k){et.releaseProgram(k)}),(_.isShaderMaterial||_.isNodeMaterial)&&et.releaseShaderCache(_))}this.renderBufferDirect=function(_,E,k,G,U,at){E===null&&(E=Oe);let ct=U.isMesh&&U.matrixWorld.determinantAffine()<0,mt=A(_,E,k,G,U);xt.setMaterial(G,ct);let Mt=k.index,kt=1;if(G.wireframe===!0){if(Mt=B.getWireframeAttribute(k),Mt===void 0)return;kt=2}let zt=k.drawRange,Yt=k.attributes.position,Pt=zt.start*kt,se=(zt.start+zt.count)*kt;at!==null&&(Pt=Math.max(Pt,at.start*kt),se=Math.min(se,(at.start+at.count)*kt)),Mt!==null?(Pt=Math.max(Pt,0),se=Math.min(se,Mt.count)):Yt!=null&&(Pt=Math.max(Pt,0),se=Math.min(se,Yt.count));let Te=se-Pt;if(Te<0||Te===1/0)return;Tt.setup(U,G,mt,k,Mt);let be,Se=nt;if(Mt!==null&&(be=M.get(Mt),Se=pt,Se.setIndex(be)),U.isMesh)G.wireframe===!0?(xt.setLineWidth(G.wireframeLinewidth*oe()),Se.setMode(N.LINES)):Se.setMode(N.TRIANGLES);else if(U.isLine){let Qe=G.linewidth;Qe===void 0&&(Qe=1),xt.setLineWidth(Qe*oe()),U.isLineSegments?Se.setMode(N.LINES):U.isLineLoop?Se.setMode(N.LINE_LOOP):Se.setMode(N.LINE_STRIP)}else U.isPoints?Se.setMode(N.POINTS):U.isSprite&&Se.setMode(N.TRIANGLES);if(U.isBatchedMesh)if(It.get("WEBGL_multi_draw"))Se.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Qe=U._multiDrawStarts,Bt=U._multiDrawCounts,gn=U._multiDrawCount,ye=Mt?M.get(Mt).bytesPerElement:1,cs=$t.get(G).currentProgram.getUniforms();for(let hn=0;hn<gn;hn++)cs.setValue(N,"_gl_DrawID",hn),Se.render(Qe[hn]/ye,Bt[hn])}else if(U.isInstancedMesh)Se.renderInstances(Pt,Te,U.count);else if(k.isInstancedBufferGeometry){let Qe=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Bt=Math.min(k.instanceCount,Qe);Se.renderInstances(Pt,Te,Bt)}else Se.render(Pt,Te)};function Ai(_,E,k,G){V!==null&&_.isNodeMaterial&&V.setObject(G,_),ke===!0&&st.setState(_,k,!1),_.transparent===!0&&_.side===Hn&&_.forceSinglePass===!1?(_.side=bn,_.needsUpdate=!0,Ps(_,E,G),_.side=ns,_.needsUpdate=!0,Ps(_,E,G),_.side=Hn):Ps(_,E,G)}this.compile=function(_,E,k=null){k===null&&(k=_),V!==null&&V.renderStart(_,E,k),S=rt.get(k),S.init(E),v.push(S),k.traverseVisible(function(U){U.isLight&&U.layers.test(E.layers)&&(S.pushLight(U),U.castShadow&&S.pushShadow(U))}),_!==k&&_.traverseVisible(function(U){U.isLight&&U.layers.test(E.layers)&&(S.pushLight(U),U.castShadow&&S.pushShadow(U))}),S.setupLights(),V!==null&&V.updateLights(S.state.lightsArray),ln=this.localClippingEnabled,ke=st.init(this.clippingPlanes,ln),ke===!0&&st.setGlobalState(this.clippingPlanes,E),V!==null&&vt.render(S.state.shadowsArray,k,E);let G=new Set;return _.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let at=U.material;if(at)if(Array.isArray(at))for(let ct=0;ct<at.length;ct++){let mt=at[ct];Ai(mt,k,E,U),G.add(mt)}else Ai(at,k,E,U),G.add(at)}),S=v.pop(),V!==null&&V.renderEnd(),G},this.compileAsync=function(_,E,k=null){let G=this.compile(_,E,k);return new Promise(U=>{function at(){if(G.forEach(function(ct){let Mt=$t.get(ct).currentProgram;(Mt===void 0||Mt.isReady())&&G.delete(ct)}),G.size===0){U(_);return}setTimeout(at,10)}It.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let ls=null;function vr(_){ls&&ls(_)}function Aa(){Ei.stop()}function Ea(){Ei.start()}let Ei=new Nd;Ei.setAnimationLoop(vr),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(_){ls=_,ft.setAnimationLoop(_),_===null?Ei.stop():Ei.start()},ft.addEventListener("sessionstart",Aa),ft.addEventListener("sessionend",Ea),this.render=function(_,E){if(E!==void 0&&E.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;V!==null&&V.renderStart(_,E);let k=ft.enabled===!0&&ft.isPresenting===!0,G=I!==null&&(W===null||k)&&I.begin(P,W);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),E.parent===null&&E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(E),E=ft.getCamera()),_.isScene===!0&&_.onBeforeRender(P,_,E,W),S=rt.get(_,v.length),S.init(E),S.state.textureUnits=Zt.getTextureUnits(),v.push(S),me.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),E.isArrayCamera?we.setFromArrayCamera(E):ce.setFromProjectionMatrix(me,Gn,E.reversedDepth),ln=this.localClippingEnabled,ke=st.init(this.clippingPlanes,ln),R=_t.get(_,p.length),R.init(),p.push(R),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let ct=P.xr.getDepthSensingMesh();ct!==null&&Mr(ct,E,-1/0,P.sortObjects)}Mr(_,E,0,P.sortObjects),R.finish(),V!==null&&V.updateLights(S.state.lightsArray),P.sortObjects===!0&&R.sort(qt,Ue),Wt=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Wt&&Dt.addToRenderList(R,_),this.info.autoReset===!0&&this.info.reset(),ke===!0&&st.beginShadows();let U=S.state.shadowsArray;if(vt.render(U,_,E),ke===!0&&st.endShadows(),(G&&I.hasRenderPass())===!1){let ct=R.opaque,mt=R.transmissive;if(S.setupLights(),E.isArrayCamera){let Mt=E.cameras;if(mt.length>0)for(let kt=0,zt=Mt.length;kt<zt;kt++){let Yt=Mt[kt];Ri(ct,mt,_,Yt)}Wt&&Dt.render(_);for(let kt=0,zt=Mt.length;kt<zt;kt++){let Yt=Mt[kt];Rs(R,_,Yt,Yt.viewport)}}else mt.length>0&&Ri(ct,mt,_,E),Wt&&Dt.render(_),Rs(R,_,E)}W!==null&&Y===0&&(Zt.updateMultisampleRenderTarget(W),Zt.updateRenderTargetMipmap(W)),G&&I.end(P),_.isScene===!0&&_.onAfterRender(P,_,E),Tt.resetDefaultState(),H=-1,j=null,v.pop(),v.length>0?(S=v[v.length-1],Zt.setTextureUnits(S.state.textureUnits),ke===!0&&st.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,p.pop(),p.length>0?R=p[p.length-1]:R=null,V!==null&&V.renderEnd()};function Mr(_,E,k,G){if(_.visible===!1)return;if(_.layers.test(E.layers)){if(_.isGroup)k=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(E);else if(_.isLight)S.pushLight(_),_.castShadow&&S.pushShadow(_);else if(_.isSprite){let ct=E.isArrayCamera?we:ce;if(!_.frustumCulled||_.intersectsFrustum(ct)){G&&Ye.setFromMatrixPosition(_.matrixWorld).applyMatrix4(me);let mt=ot.update(_),Mt=_.material;Mt.visible&&R.push(_,mt,Mt,k,Ye.z,null,E)}}else if(_.isMesh||_.isLine||_.isPoints){let ct=E.isArrayCamera?we:ce;if(!_.frustumCulled||_.intersectsFrustum(ct)){let mt=ot.update(_),Mt=_.material;if(G&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Ye.copy(_.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Ye.copy(mt.boundingSphere.center)),Ye.applyMatrix4(_.matrixWorld).applyMatrix4(me)),Array.isArray(Mt)){let kt=mt.groups;for(let zt=0,Yt=kt.length;zt<Yt;zt++){let Pt=kt[zt],se=Mt[Pt.materialIndex];se&&se.visible&&R.push(_,mt,se,k,Ye.z,Pt,E)}}else Mt.visible&&R.push(_,mt,Mt,k,Ye.z,null,E)}}}let at=_.children;for(let ct=0,mt=at.length;ct<mt;ct++)Mr(at[ct],E,k,G)}function Rs(_,E,k,G){let{opaque:U,transmissive:at,transparent:ct}=_;S.setupLightsView(k),ke===!0&&st.setGlobalState(P.clippingPlanes,k),G&&xt.viewport(dt.copy(G)),U.length>0&&Cs(U,E,k),at.length>0&&Cs(at,E,k),ct.length>0&&Cs(ct,E,k),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Ri(_,E,k,G){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){let Pt=It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new Nn(1,1,{generateMipmaps:!0,type:Pt?ei:Tn,minFilter:Ss,samples:Math.max(4,De.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let at=S.state.transmissionRenderTarget[G.id],ct=G.viewport||dt;at.setSize(ct.z*P.transmissionResolutionScale,ct.w*P.transmissionResolutionScale);let mt=P.getRenderTarget(),Mt=P.getActiveCubeFace(),kt=P.getActiveMipmapLevel();P.setRenderTarget(at),P.getClearColor(tt),bt=P.getClearAlpha(),bt<1&&P.setClearColor(16777215,.5),P.clear(),Wt&&Dt.render(k);let zt=P.toneMapping;P.toneMapping=vi;let Yt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),ke===!0&&st.setGlobalState(P.clippingPlanes,G),Cs(_,k,G),Zt.updateMultisampleRenderTarget(at),Zt.updateRenderTargetMipmap(at),It.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let se=0,Te=E.length;se<Te;se++){let be=E[se],{object:Se,geometry:Qe,material:Bt,group:gn}=be;if(Bt.side===Hn&&Se.layers.test(G.layers)){let ye=Bt.side;Bt.side=bn,Bt.needsUpdate=!0,Ra(Se,k,G,Qe,Bt,gn),Bt.side=ye,Bt.needsUpdate=!0,Pt=!0}}Pt===!0&&(Zt.updateMultisampleRenderTarget(at),Zt.updateRenderTargetMipmap(at))}P.setRenderTarget(mt,Mt,kt),P.setClearColor(tt,bt),Yt!==void 0&&(G.viewport=Yt),P.toneMapping=zt}function Cs(_,E,k){let G=E.isScene===!0?E.overrideMaterial:null;for(let U=0,at=_.length;U<at;U++){let ct=_[U],{object:mt,geometry:Mt,group:kt}=ct,zt=ct.material;zt.allowOverride===!0&&G!==null&&(zt=G),mt.layers.test(k.layers)&&Ra(mt,E,k,Mt,zt,kt)}}function Ra(_,E,k,G,U,at){V!==null&&U.isNodeMaterial&&V.setObject(_,U),_.onBeforeRender(P,E,k,G,U,at),_.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),U.onBeforeRender(P,E,k,G,_,at),U.transparent===!0&&U.side===Hn&&U.forceSinglePass===!1?(U.side=bn,U.needsUpdate=!0,P.renderBufferDirect(k,E,G,U,_,at),U.side=ns,U.needsUpdate=!0,P.renderBufferDirect(k,E,G,U,_,at),U.side=Hn):P.renderBufferDirect(k,E,G,U,_,at),_.onAfterRender(P,E,k,G,U,at)}function ie(_){let E=0;for(let k of _)k.texture!==null&&E++;return E}function Ps(_,E,k){E.isScene!==!0&&(E=Oe);let G=$t.get(_),U=S.state.lights,at=S.state.shadowsArray,ct=U.state.version,mt=et.getParameters(_,U.state,at,E,k,S.state.lightProbeGridArray),Mt=et.getProgramCacheKey(mt),kt=G.programs;G.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,G.fog=E.fog;let zt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;G.envMap=C.get(_.envMap||G.environment,zt),G.envMapRotation=G.environment!==null&&_.envMap===null?E.environmentRotation:_.envMapRotation,kt===void 0&&(_.addEventListener("dispose",te),kt=new Map,G.programs=kt,G.programVariants=new Map);let Yt=kt.get(Mt);if(Yt!==void 0){if(G.currentProgram===Yt&&G.lightsStateVersion===ct)return Lt(_,mt),Yt}else mt.uniforms=et.getUniforms(_),V!==null&&_.isNodeMaterial&&V.build(_,k,mt),_.onBeforeCompile(mt,P),Yt=et.acquireProgram(mt,Mt),kt.set(Mt,Yt),G.uniforms=mt.uniforms;let Pt=G.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Pt.clippingPlanes=st.uniform),Lt(_,mt),G.needsLights=lt(_),G.lightsStateVersion=ct,G.needsLights&&(Pt.ambientLightColor.value=U.state.ambient,Pt.sunLights.value=U.state.sun,Pt.sunLightShadows.value=U.state.sunShadow,Pt.directionalLights.value=U.state.directional,Pt.directionalLightShadows.value=U.state.directionalShadow,Pt.spotLights.value=U.state.spot,Pt.spotLightShadows.value=U.state.spotShadow,Pt.rectAreaLights.value=U.state.rectArea,Pt.ltc_1.value=U.state.rectAreaLTC1,Pt.ltc_2.value=U.state.rectAreaLTC2,Pt.pointLights.value=U.state.point,Pt.pointLightShadows.value=U.state.pointShadow,Pt.hemisphereLights.value=U.state.hemi,Pt.sunShadowMatrix.value=U.state.sunShadowMatrix,Pt.sunShadowCascade.value=U.state.sunShadowCascade,Pt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Pt.spotLightMatrix.value=U.state.spotLightMatrix,Pt.spotLightMap.value=U.state.spotLightMap,Pt.pointShadowMatrix.value=U.state.pointShadowMatrix),G.numLightProbeGrids=ie(S.state.lightProbeGridArray),G.currentProgram=Yt,G.uniformsList=null,Yt}function $(_,E,k,G,U){let at=$t.get(_),ct=at.currentProgram.id+","+G+","+U,mt=at.programVariants.get(ct);return mt===void 0?(mt=Ps(_,E,k),at.programVariants.set(ct,mt)):(at.currentProgram=mt,at.uniformsList=null,at.outputColorSpace=G,at.toneMapping=U),mt}function ut(_){if(_.uniformsList===null){let E=_.currentProgram.getUniforms();_.uniformsList=hr.seqWithValue(E.seq,_.uniforms)}return _.uniformsList}function Lt(_,E){let k=$t.get(_);k.outputColorSpace=E.outputColorSpace,k.batching=E.batching,k.batchingColor=E.batchingColor,k.instancing=E.instancing,k.instancingColor=E.instancingColor,k.instancingMorph=E.instancingMorph,k.skinning=E.skinning,k.morphTargets=E.morphTargets,k.morphNormals=E.morphNormals,k.morphColors=E.morphColors,k.morphTargetsCount=E.morphTargetsCount,k.numClippingPlanes=E.numClippingPlanes,k.numIntersection=E.numClipIntersection,k.vertexAlphas=E.vertexAlphas,k.vertexTangents=E.vertexTangents,k.toneMapping=E.toneMapping}function A(_,E,k,G,U){E.isScene!==!0&&(E=Oe),Zt.resetTextureUnits();let at=E.fog,ct=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?E.environment:null,mt=W===null?P.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:de.workingColorSpace,Mt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,kt=C.get(G.envMap||ct,Mt),zt=G.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Yt=!!k.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Pt=!!k.morphAttributes.position,se=!!k.morphAttributes.normal,Te=!!k.morphAttributes.color,be=vi;G.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(be=P.toneMapping);let Se=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Qe=Se!==void 0?Se.length:0,Bt=$t.get(G),gn=S.state.lights;if(ke===!0&&(ln===!0||_!==j)){let Ne=_===j&&G.id===H;st.setState(G,_,Ne)}let ye=!1,cs=!1;G.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==gn.state.version||U.isBatchedMesh&&Bt.batching===!1||!U.isBatchedMesh&&Bt.batching===!0||U.isBatchedMesh&&Bt.batchingColor===!0&&U._colorsTexture===null||U.isBatchedMesh&&Bt.batchingColor===!1&&U._colorsTexture!==null||U.isInstancedMesh&&Bt.instancing===!1||!U.isInstancedMesh&&Bt.instancing===!0||U.isSkinnedMesh&&Bt.skinning===!1||!U.isSkinnedMesh&&Bt.skinning===!0||U.isInstancedMesh&&Bt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Bt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Bt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Bt.instancingMorph===!1&&U.morphTexture!==null||Bt.envMap!==kt||G.fog===!0&&Bt.fog!==at||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==st.numPlanes||Bt.numIntersection!==st.numIntersection)||Bt.vertexAlphas!==zt||Bt.vertexTangents!==Yt||Bt.morphTargets!==Pt||Bt.morphNormals!==se||Bt.morphColors!==Te||Bt.morphTargetsCount!==Qe||Bt.numLightProbeGrids!==ie(S.state.lightProbeGridArray)?ye=!0:(Bt.outputColorSpace!==mt||Bt.toneMapping!==be)&&(cs=!0):(ye=!0,Bt.__version=G.version);let hn=Bt.currentProgram;(ye===!0||cs===!0)&&(hn=cs===!0?$(G,E,U,mt,be):Ps(G,E,U),V&&G.isNodeMaterial&&V.onUpdateProgram(G,hn,Bt));let Ca=!1,Vi=!1,hs=!1,xe=hn.getUniforms(),sn=Bt.uniforms;if(xt.useProgram(hn.program)&&(Ca=!0,Vi=!0,hs=!0),G.id!==H&&(H=G.id,Vi=!0),Ca||j!==_){xt.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),xe.setValue(N,"projectionMatrix",_.projectionMatrix),xe.setValue(N,"viewMatrix",_.matrixWorldInverse);let tn=xe.map.cameraPosition;tn!==void 0&&tn.setValue(N,Sn.setFromMatrixPosition(_.matrixWorld)),De.logarithmicDepthBuffer&&xe.setValue(N,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&xe.setValue(N,"isOrthographic",_.isOrthographicCamera===!0),j!==_&&(j=_,Vi=!0,hs=!0)}if(Bt.needsLights&&(gn.state.sunShadowMap.length>0&&xe.setValue(N,"sunShadowMap",gn.state.sunShadowMap,Zt),gn.state.directionalShadowMap.length>0&&xe.setValue(N,"directionalShadowMap",gn.state.directionalShadowMap,Zt),gn.state.spotShadowMap.length>0&&xe.setValue(N,"spotShadowMap",gn.state.spotShadowMap,Zt),gn.state.pointShadowMap.length>0&&xe.setValue(N,"pointShadowMap",gn.state.pointShadowMap,Zt)),U.isSkinnedMesh){xe.setOptional(N,U,"bindMatrix"),xe.setOptional(N,U,"bindMatrixInverse");let Ne=U.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),xe.setValue(N,"boneTexture",Ne.boneTexture,Zt))}U.isBatchedMesh&&(xe.setOptional(N,U,"batchingTexture"),xe.setValue(N,"batchingTexture",U._matricesTexture,Zt),xe.setOptional(N,U,"batchingIdTexture"),xe.setValue(N,"batchingIdTexture",U._indirectTexture,Zt),xe.setOptional(N,U,"batchingColorTexture"),U._colorsTexture!==null&&xe.setValue(N,"batchingColorTexture",U._colorsTexture,Zt));let Xn=k.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&D.update(U,k,hn),(Vi||Bt.receiveShadow!==U.receiveShadow)&&(Bt.receiveShadow=U.receiveShadow,xe.setValue(N,"receiveShadow",U.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&E.environment!==null&&(sn.envMapIntensity.value=E.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=Zx()),Vi){if(xe.setValue(N,"toneMappingExposure",P.toneMappingExposure),Bt.needsLights&&it(sn,hs),at&&G.fog===!0&&ht.refreshFogUniforms(sn,at),ht.refreshMaterialUniforms(sn,G,St,Gt,S.state.transmissionRenderTarget[_.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let Ne=T,tn=0;for(let ii of S.state.lightProbeGridArray)ii.texture!==null&&(Ne.textures[tn]=ii.texture,Ne.min[tn]=ii.boundingBox.min,Ne.max[tn]=ii.boundingBox.max,Ne.resolution[tn]=ii.resolution,Ne.intensity[tn]=ii.intensity,tn++);for(let ii in Ne)Ne[ii].length=tn;sn.probesSH.value=Ne.textures,sn.probesMin.value=Ne.min,sn.probesMax.value=Ne.max,sn.probesResolution.value=Ne.resolution,sn.probesIntensity.value=Ne.intensity}hr.upload(N,ut(Bt),sn,Zt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(hr.upload(N,ut(Bt),sn,Zt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&xe.setValue(N,"center",U.center),xe.setValue(N,"modelViewMatrix",U.modelViewMatrix),xe.setValue(N,"normalMatrix",U.normalMatrix),xe.setValue(N,"modelMatrix",U.matrixWorld),G.uniformsGroups!==void 0){let Ne=G.uniformsGroups;for(let tn=0,ii=Ne.length;tn<ii;tn++){let Bh=Ne[tn];Rt.update(Bh,hn),Rt.bind(Bh,hn)}}return hn}function it(_,E){_.ambientLightColor.needsUpdate=E,_.sunLights.needsUpdate=E,_.sunLightShadows.needsUpdate=E,_.directionalLights.needsUpdate=E,_.directionalLightShadows.needsUpdate=E,_.pointLights.needsUpdate=E,_.pointLightShadows.needsUpdate=E,_.spotLights.needsUpdate=E,_.spotLightShadows.needsUpdate=E,_.rectAreaLights.needsUpdate=E,_.hemisphereLights.needsUpdate=E}function lt(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(_,E,k){let G=$t.get(_);G.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),$t.get(_.texture).__webglTexture=E,$t.get(_.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:k,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,E){let k=$t.get(_);k.__webglFramebuffer=E,k.__useDefaultFramebuffer=E===void 0},this.setRenderTarget=function(_,E=0,k=0){W=_,K=E,Y=k;let G=null,U=!1,at=!1;if(_){let mt=$t.get(_);if(mt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(N.FRAMEBUFFER,mt.__webglFramebuffer),dt.copy(_.viewport),Z.copy(_.scissor),Ft=_.scissorTest,xt.viewport(dt),xt.scissor(Z),xt.setScissorTest(Ft),H=-1;return}else if(mt.__webglFramebuffer===void 0)Zt.setupRenderTarget(_);else if(mt.__hasExternalTextures)Zt.rebindTextures(_,$t.get(_.texture).__webglTexture,$t.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let zt=_.depthTexture;if(mt.__boundDepthTexture!==zt){if(zt!==null&&$t.has(zt)&&(_.width!==zt.image.width||_.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(_)}}let Mt=_.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(at=!0);let kt=$t.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(kt[E])?G=kt[E][k]:G=kt[E],U=!0):_.samples>0&&Zt.useMultisampledRTT(_)===!1?G=$t.get(_).__webglMultisampledFramebuffer:Array.isArray(kt)?G=kt[k]:G=kt,dt.copy(_.viewport),Z.copy(_.scissor),Ft=_.scissorTest}else dt.copy(Vt).multiplyScalar(St).round(),Z.copy(ae).multiplyScalar(St).round(),Ft=Ce;if(k!==0&&(G=F),xt.bindFramebuffer(N.FRAMEBUFFER,G)&&xt.drawBuffers(_,G),xt.viewport(dt),xt.scissor(Z),xt.setScissorTest(Ft),U){let mt=$t.get(_.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+E,mt.__webglTexture,k)}else if(at){let mt=E;for(let Mt=0;Mt<_.textures.length;Mt++){let kt=$t.get(_.textures[Mt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Mt,kt.__webglTexture,k,mt)}}else if(_!==null&&k!==0){let mt=$t.get(_.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,mt.__webglTexture,k)}H=-1};function Q(_){let E=$t.get(_);return(E.__readFormat!==_.format||E.__readType!==_.type)&&(E.__readFormat=_.format,E.__readType=_.type,E.__formatReadable=De.textureFormatReadable(_.format),E.__typeReadable=De.textureTypeReadable(_.type)),E}this.readRenderTargetPixels=function(_,E,k,G,U,at,ct,mt=0){if(!(_&&_.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=$t.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ct!==void 0&&(Mt=Mt[ct]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let kt=xt.getBoundFramebuffer(N.READ_FRAMEBUFFER);xt.bindFramebuffer(N.READ_FRAMEBUFFER,Mt);try{let zt=_.textures[mt],Yt=zt.format,Pt=zt.type;_.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+mt);let se=Q(zt);if(se.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}E>=0&&E<=_.width-G&&k>=0&&k<=_.height-U&&N.readPixels(E,k,G,U,yt.convert(Yt),yt.convert(Pt),at)}finally{xt.bindFramebuffer(N.READ_FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(_,E,k,G,U,at,ct,mt=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=$t.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ct!==void 0&&(Mt=Mt[ct]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(E>=0&&E<=_.width-G&&k>=0&&k<=_.height-U){let kt=xt.getBoundFramebuffer(N.READ_FRAMEBUFFER);xt.bindFramebuffer(N.READ_FRAMEBUFFER,Mt);let zt=_.textures[mt],Yt=zt.format,Pt=zt.type;_.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+mt);let se=Q(zt);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Te),N.bufferData(N.PIXEL_PACK_BUFFER,at.byteLength,N.STREAM_READ),N.readPixels(E,k,G,U,yt.convert(Yt),yt.convert(Pt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(N.READ_FRAMEBUFFER,kt);let be=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await od(N,be,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Te),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,at),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Te),N.deleteSync(be),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,E=null,k=0){let G=Math.pow(2,-k),U=Math.floor(_.image.width*G),at=Math.floor(_.image.height*G),ct=E!==null?E.x:0,mt=E!==null?E.y:0;Zt.setTexture2D(_,0),xt.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,k,0,0,ct,mt,U,at),xt.unbindTexture()},this.copyTextureToTexture=function(_,E,k=null,G=null,U=0,at=0){let ct,mt,Mt,kt,zt,Yt,Pt,se,Te,be=_.isCompressedTexture?_.mipmaps[at]:_.image;if(k!==null)ct=k.max.x-k.min.x,mt=k.max.y-k.min.y,Mt=k.isBox3?k.max.z-k.min.z:1,kt=k.min.x,zt=k.min.y,Yt=k.isBox3?k.min.z:0;else{let xe=Math.pow(2,-U);ct=Math.floor(_.width*xe),mt=Math.floor(_.height*xe),_.isDataArrayTexture?Mt=be.depth:_.isData3DTexture?Mt=Math.floor(be.depth*xe):Mt=1,kt=0,zt=0,Yt=0}G!==null?(Pt=G.x,se=G.y,Te=G.z):(Pt=0,se=0,Te=0);let Se=yt.convert(E.format),Qe=yt.convert(E.type),Bt;E.isData3DTexture?(Zt.setTexture3D(E,0),Bt=N.TEXTURE_3D):E.isDataArrayTexture||E.isCompressedArrayTexture?(Zt.setTexture2DArray(E,0),Bt=N.TEXTURE_2D_ARRAY):(Zt.setTexture2D(E,0),Bt=N.TEXTURE_2D),xt.activeTexture(N.TEXTURE0),xt.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,E.flipY),xt.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),xt.pixelStorei(N.UNPACK_ALIGNMENT,E.unpackAlignment);let gn=xt.getParameter(N.UNPACK_ROW_LENGTH),ye=xt.getParameter(N.UNPACK_IMAGE_HEIGHT),cs=xt.getParameter(N.UNPACK_SKIP_PIXELS),hn=xt.getParameter(N.UNPACK_SKIP_ROWS),Ca=xt.getParameter(N.UNPACK_SKIP_IMAGES);xt.pixelStorei(N.UNPACK_ROW_LENGTH,be.width),xt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,be.height),xt.pixelStorei(N.UNPACK_SKIP_PIXELS,kt),xt.pixelStorei(N.UNPACK_SKIP_ROWS,zt),xt.pixelStorei(N.UNPACK_SKIP_IMAGES,Yt);let Vi=_.isDataArrayTexture||_.isData3DTexture,hs=E.isDataArrayTexture||E.isData3DTexture;if(_.isDepthTexture){let xe=$t.get(_),sn=$t.get(E),Xn=$t.get(xe.__renderTarget),Ne=$t.get(sn.__renderTarget);xt.bindFramebuffer(N.READ_FRAMEBUFFER,Xn.__webglFramebuffer),xt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let tn=0;tn<Mt;tn++)Vi&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,$t.get(_).__webglTexture,U,Yt+tn),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,$t.get(E).__webglTexture,at,Te+tn)),N.blitFramebuffer(kt,zt,kt+ct,zt+mt,Pt,se,Pt+ct,se+mt,N.DEPTH_BUFFER_BIT,N.NEAREST);xt.bindFramebuffer(N.READ_FRAMEBUFFER,null),xt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(U!==0||_.isRenderTargetTexture||$t.has(_)){let xe=$t.get(_),sn=$t.get(E);xt.bindFramebuffer(N.READ_FRAMEBUFFER,L),xt.bindFramebuffer(N.DRAW_FRAMEBUFFER,X);for(let Xn=0;Xn<Mt;Xn++)Vi?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,xe.__webglTexture,U,Yt+Xn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,xe.__webglTexture,U),hs?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,sn.__webglTexture,at,Te+Xn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,sn.__webglTexture,at),U!==0?N.blitFramebuffer(kt,zt,kt+ct,zt+mt,Pt,se,Pt+ct,se+mt,N.COLOR_BUFFER_BIT,N.NEAREST):hs?N.copyTexSubImage3D(Bt,at,Pt,se,Te+Xn,kt,zt,ct,mt):N.copyTexSubImage2D(Bt,at,Pt,se,kt,zt,ct,mt);xt.bindFramebuffer(N.READ_FRAMEBUFFER,null),xt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else hs?_.isDataTexture||_.isData3DTexture?N.texSubImage3D(Bt,at,Pt,se,Te,ct,mt,Mt,Se,Qe,be.data):E.isCompressedArrayTexture?N.compressedTexSubImage3D(Bt,at,Pt,se,Te,be.width,be.height,Mt,Se,be.data):N.texSubImage3D(Bt,at,Pt,se,Te,ct,mt,Mt,Se,Qe,be):_.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,at,Pt,se,ct,mt,Se,Qe,be.data):_.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,at,Pt,se,be.width,be.height,Se,be.data):N.texSubImage2D(N.TEXTURE_2D,at,Pt,se,ct,mt,Se,Qe,be);xt.pixelStorei(N.UNPACK_ROW_LENGTH,gn),xt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ye),xt.pixelStorei(N.UNPACK_SKIP_PIXELS,cs),xt.pixelStorei(N.UNPACK_SKIP_ROWS,hn),xt.pixelStorei(N.UNPACK_SKIP_IMAGES,Ca),at===0&&E.generateMipmaps===!0&&E.mipmapsAutoUpdate===!0&&N.generateMipmap(Bt),xt.unbindTexture()},this.initRenderTarget=function(_){$t.get(_).__webglFramebuffer===void 0&&Zt.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Zt.setTextureCube(_,0):_.isData3DTexture?Zt.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Zt.setTexture2DArray(_,0):Zt.setTexture2D(_,0),xt.unbindTexture()},this.resetState=function(){K=0,Y=0,W=null,xt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var An=53.33,ya=Math.PI*2,kn=(i,t,e)=>i+(t-i)*e,rs=i=>{let t=new Qt(i);return t.r*.3+t.g*.59+t.b*.11},bh=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,e},Fl=class{constructor(t){this.el=t;let e=this.r=new Ll({canvas:t,antialias:!0,powerPreference:"high-performance"});e.outputColorSpace=rn,e.setPixelRatio(Math.min(2,devicePixelRatio||1)),this.s=new Br,this.cam=new yn(32,1.6,.5,400),this.mode="TV",this.cp=new q(0,20,48),this.cl=new q,this.numT={},this.o=new Ke}resize(){let t=this.el.clientWidth,e=this.el.clientHeight;!t||!e||this._w===t&&this._h===e||(this._w=t,this._h=e,this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix())}setup(t){this.info=t;let e=this.s;e.clear(),this.numT={};let n=t.night||t.dome,s=t.dome?"#1b1e24":t.night?"#0a1020":t.wx==="Clear"?"#7fb4e0":"#a9b4bd";e.background=new Qt(s),e.fog=new Or(s,130,300),e.add(new ta(n?"#c6d6ff":"#ffffff","#39502f",n?1.5:1.7));let r=new ia(n?"#eef3ff":"#fff2d8",n?1.7:2.1);r.position.set(-40,70,50),e.add(r),e.add(this.field(t)),this.stands(t),this.posts(),this.lines(),this.players(),(t.wx==="Rain"||t.wx==="Snow")&&this.weather(t.wx)}field(t){let e=bh(2048,1024),n=e.getContext("2d"),s=h=>(h+70)/140*2048,r=h=>(h+35)/70*1024,a=t.wx==="Snow";n.fillStyle=a?"#b9c7bb":"#2f6b34",n.fillRect(0,0,2048,1024);for(let h=-10;h<110;h+=10)n.fillStyle=a?h/10%2?"#c4d0c7":"#b7c6ba":h/10%2?"#357a3b":"#2e6d34",n.fillRect(s(h-50),r(-26.67),s(h-40)-s(h-50),r(26.67)-r(-26.67));for(let h=0;h<9e3;h++)n.fillStyle=`rgba(${a?"255,255,255":"10,40,10"},${Math.random()*.1})`,n.fillRect(Math.random()*2048,Math.random()*1024,2,2);let o=(h,u)=>{n.fillStyle=u.c1,n.fillRect(s(h),r(-26.67),s(h+10)-s(h),r(26.67)-r(-26.67)),n.save(),n.translate(s(h+5),512),n.rotate(h<0?-Math.PI/2:Math.PI/2),n.fillStyle=Math.abs(rs(u.c2)-rs(u.c1))>.2?u.c2:"#fff",n.textAlign="center",n.textBaseline="middle";let d=104;for(n.font=`900 ${d}px Impact,"Arial Narrow",sans-serif`;n.measureText(u.n.toUpperCase()).width>600&&d>40;)d-=4,n.font=`900 ${d}px Impact,"Arial Narrow",sans-serif`;n.fillText(u.n.toUpperCase(),0,4),n.restore()};o(-60,t.home),o(50,t.away),n.fillStyle=n.strokeStyle="#f4f7f2",n.lineWidth=16,n.strokeRect(s(-60.6),r(-27.2),s(60.6)-s(-60.6),r(27.2)-r(-27.2));for(let h=-50;h<=50;h+=5)n.fillRect(s(h)-1.6,r(-26.67),Math.abs(h)===50?7:3.2,r(26.67)-r(-26.67));for(let h=-49;h<50;h++)if(h%5)for(let u of[-26,-3.08,3.08,25.3])n.fillRect(s(h)-1,r(u),2.2,10);n.font='900 62px Impact,"Arial Narrow",sans-serif',n.textAlign="center",n.textBaseline="middle";for(let h=-40;h<=40;h+=10){let u=50-Math.abs(h);for(let d of[-1,1]){n.save(),n.translate(s(h),r(d*16.5)),d<0&&n.rotate(Math.PI);let f=String(u);n.fillText(f[0],-22,0),n.fillText(f[1],22,0),n.restore()}}let l=new ys(e);l.colorSpace=rn,l.anisotropy=8;let c=new Be(new Vn(140,70),new Oi({map:l}));return c.rotation.x=-Math.PI/2,c}stands(t){let e=bh(512,128),n=e.getContext("2d");n.fillStyle="#23262d",n.fillRect(0,0,512,128);let s=[t.home.c1,t.home.c2,t.home.c1,"#d9d9d9","#4a4f58","#8b6f5a",t.away.c1];for(let l=0;l<128;l+=5)for(let c=0;c<512;c+=4)Math.random()<.1||(n.fillStyle=s[Math.random()*s.length|0],n.globalAlpha=.55+Math.random()*.45,n.fillRect(c,l+1,3,3.4));n.globalAlpha=1;let r=l=>{let c=new ys(e);return c.colorSpace=rn,c.wrapS=c.wrapT=1e3,c.repeat.set(l/26,1.6),new _i({map:c,side:Hn,color:t.night?"#8b93a8":"#cdd0d4"})},a=(l,c,h,u,d,f,g)=>{let y=new Be(new Vn(l,g),r(l)),m=new Ke;m.position.set(c,f,h),m.rotation.y=u,y.rotation.x=-Math.PI/2+.52,y.position.set(0,0,-g/2),m.add(y),this.s.add(m);let x=new Be(new Vn(l,2.4),new Oi({color:t.home.c1}));x.position.set(0,-g*0+-.2,.05),m.add(x)};for(let[l,c,h]of[[1.2,0,26],[15.5,21,28]])a(150+c*1.4,0,-36-c,0,0,l,h),a(74+c*1.6,-74-c,0,Math.PI/2,0,l,h),a(74+c*1.6,74+c,0,-Math.PI/2,0,l,h);a(150,0,36,Math.PI,0,1.2,12);let o=new Be(new Vn(400,300),new Oi({color:"#3a3f45"}));if(o.rotation.x=-Math.PI/2,o.position.y=-.08,this.s.add(o),!t.dome)for(let l of[-66,66])for(let c of[-78]){let h=new Be(new ji(.5,.7,52),new Oi({color:"#6c737c"}));h.position.set(l,26,c);let u=new Be(new ki(13,6,.6),new _i({color:t.night?"#ffffff":"#cfd4d8"}));u.position.set(l,54,c),this.s.add(h,u)}}posts(){let t=new vs({color:"#ffd21f",shininess:60});for(let e of[-1,1]){let n=new Ke,s=(a,o,l,c,h,u)=>{let d=new Be(new ji(a,a,o,8),t);d.position.set(l,c,h),u&&(d.rotation.x=Math.PI/2),n.add(d)};s(.16,3.3,e*62,1.65,0),s(.12,6.17,e*60.6,3.33,0,1),s(.1,10,e*60.6,8.3,-3.08),s(.1,10,e*60.6,8.3,3.08);let r=new Be(new ji(.13,.13,1.5,8),t);r.rotation.z=Math.PI/2,r.position.set(e*61.3,3.3,0),n.add(r),this.s.add(n)}}lines(){let t=e=>{let n=new Be(new Vn(.32,An),new _i({color:e,transparent:!0,opacity:.85}));return n.rotation.x=-Math.PI/2,n.position.y=.03,n.visible=!1,this.s.add(n),n};this.los=t("#2c6bff"),this.fdl=t("#ffe100")}weather(t){let e=t==="Snow"?1500:1100,n=new Float32Array(e*3);for(let r=0;r<e;r++)n[r*3]=(Math.random()-.5)*110,n[r*3+1]=Math.random()*34,n[r*3+2]=(Math.random()-.5)*90;let s=new fn;s.setAttribute("position",new Dn(n,3)),this.pt=new Xr(s,new sr({color:t==="Snow"?"#ffffff":"#b9cbe0",size:t==="Snow"?.22:.12,transparent:!0,opacity:.75})),this.ps=t==="Snow"?4:26,this.s.add(this.pt)}players(){let t=(d,f)=>{let g=new ir(d,f?new vs({shininess:90,specular:"#777777"}):new Oi,22);g.instanceMatrix.setUsage(jc),g.frustumCulled=!1;for(let y=0;y<22;y++)g.setColorAt(y,new Qt("#fff"));return this.s.add(g),g},e=(d,f)=>{let g=new Jr(d,f,3,8);return g.translate(0,-f/2,0),g},n=new ji(.27,.2,.62,10);n.scale(1,1,.68),n.translate(0,.31,0);let s=new Qn(.3,12,8);s.scale(1.22,.52,.8);let r=new Qn(.175,14,12);r.scale(1,1.06,1.16);let a=new Qn(.2,10,8);a.scale(1.1,.8,.85);let o=new rr(.125,.018,5,12,Math.PI*1.1);o.rotateX(Math.PI/2),o.rotateY(Math.PI*-.05);let l=new Qn(.14,8,8),c=new ki(.13,.1,.3);c.translate(0,-.02,.07);let h=new rr(.182,.022,5,18);h.rotateY(Math.PI/2),h.scale(1,1.07,1.16),this.pa={tor:t(n),pad:t(s),hel:t(r,1),stripe:t(h),face:t(l),mask:t(o),hip:t(a),uaL:t(e(.085,.22)),uaR:t(e(.085,.22)),faL:t(e(.066,.22)),faR:t(e(.066,.22)),haL:t(new Qn(.075,6,6)),haR:t(new Qn(.075,6,6)),thL:t(e(.125,.34)),thR:t(e(.125,.34)),shL:t(e(.085,.36)),shR:t(e(.085,.36)),ftL:t(c),ftR:t(c)},this.sh=new ir(new Kr(.62,14),new _i({color:"#000",transparent:!0,opacity:.3,depthWrite:!1}),23),this.sh.frustumCulled=!1,this.s.add(this.sh),this.rig=[];for(let d=0;d<22;d++){let f=()=>new Ke,g={root:f(),hip:f(),tor:f(),pad:f(),neck:f()};g.root.add(g.hip),g.hip.add(g.tor),g.tor.add(g.pad),g.tor.add(g.neck),g.pad.position.y=.52,g.neck.position.y=.8;for(let[m,x]of[["L",1],["R",-1]]){let b=g["ua"+m]=f(),w=g["fa"+m]=f(),T=g["ha"+m]=f(),R=g["th"+m]=f(),S=g["sh"+m]=f(),p=g["ft"+m]=f();b.position.set(x*.32,.52,0),w.position.y=-.29,T.position.y=-.3,g.tor.add(b),b.add(w),w.add(T),R.position.set(x*.12,-.03,0),S.position.y=-.43,p.position.y=-.45,g.hip.add(R),R.add(S),S.add(p)}let y=()=>{let m=new Be(new Vn(.34,.34),new _i({transparent:!0,depthWrite:!1}));return g.tor.add(m),m};g.n1=y(),g.n1.position.set(0,.36,.21),g.n1.rotation.x=.12,g.n2=y(),g.n2.position.set(0,.36,-.21),g.n2.rotation.set(-.12,Math.PI,0,"YXZ"),g.hd=0,g.ph=Math.random()*6,this.s.add(g.root),this.rig.push(g)}let u=new Qn(.17,12,10);u.scale(.66,.66,1.15),this.ball=new Be(u,new vs({color:"#7a3f1d",shininess:30})),this.s.add(this.ball)}num(t,e){let n=t+e;if(this.numT[n])return this.numT[n];let s=bh(96,96),r=s.getContext("2d");r.fillStyle=e,r.font='900 84px Impact,"Arial Narrow",sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillText(t,48,52);let a=new ys(s);return a.colorSpace=rn,this.numT[n]=a}load(t,e){this.t=t,this.o2=e;let n=this.info.home,s=this.info.away,r=c=>c?{j:n.c1,n:rs(n.c1)>.55?"#111":"#fff",p:rs(n.c2)>.6?n.c2:"#e9ebee",h:rs(n.c1)<.03&&rs(n.c2)>.2?n.c2:n.c1,s:n.c2}:{j:"#f4f5f6",n:rs(s.c1)>.6?"#222":s.c1,p:rs(s.c1)>.55?"#dfe2e6":s.c1,h:s.c1,s:s.c2},a=[r(e.offHome),r(!e.offHome)],o=new Qt;for(let c=0;c<22;c++){let h=a[c<11?0:1],u=t.players[c],d=this.rig[c],f=(m,x)=>this.pa[m].setColorAt(c,o.set(x));for(let m of["tor","pad","uaL","uaR"])f(m,h.j);for(let m of["hip","thL","thR"])f(m,h.p);f("hel",h.h),f("stripe",h.s),f("mask","#cfd3d8"),f("face","#15171b");for(let m of["faL","faR"])f(m,h.s);for(let m of["haL","haR"])f(m,"#f2f2f2");for(let m of["shL","shR"])f(m,"#f2f2f2");for(let m of["ftL","ftR"])f(m,"#1a1a1a");d.n1.material.map=d.n2.material.map=this.num(u?.no||0,h.n);let g=(u?.w||220)/220,y=(u?.h||74)/74;d.root.scale.set(.86+.24*g-.02,y*1.06,.86+.24*g),d.hd=(c<11?1:-1)*e.dir*Math.PI/2,d.lx=null}for(let c in this.pa)this.pa[c].instanceColor.needsUpdate=!0;let l=c=>e.dir*(c-50);this.los.visible=e.los!=null,e.los!=null&&(this.los.position.x=l(e.los)),this.fdl.visible=e.fd!=null&&e.fd<100,e.fd!=null&&(this.fdl.position.x=l(e.fd)),this.fx=l(t.B[0][0]),this.fz=0,this.cut=1,this.tt=0}get len(){return this.t?(this.t.T.length-1)/10:0}frame(t,e){let n=this.t;if(!n)return;let s=Math.min(n.T.length-1.001,t*10),r=Math.max(0,Math.floor(s)),a=s-r,o=n.T[r],l=n.T[r+1]||o,c=this.o2.dir,h=Math.min(1,e*9);for(let w=0;w<22;w++){let T=this.rig[w],R=kn(o[0][w*2],l[0][w*2],a)/100,S=kn(o[0][w*2+1],l[0][w*2+1],a)/100,p=(l[0][w*2]-o[0][w*2])/10,v=(l[0][w*2+1]-o[0][w*2+1])/10,I=Math.hypot(p,v),P=o[1][w],z=c*(R-50),V=c*(S-An/2);T.root.position.set(z,0,V);let F=T.hd,L=(w<11?1:-1)*c*Math.PI/2,K=(((P===jt.block||P===jt.drop||P===jt.stance||P===jt.throw?L:I>1.4?Math.atan2(c*p,c*v):F)-F+Math.PI)%ya+ya)%ya-Math.PI;T.hd=F+K*h,T.root.rotation.y=T.hd,T.ph+=I*e*2.05,this.pose(T,P,I,w,t,h,n.players[w]?.pos)}let u=n.B[r],d=n.B[r+1]||u,f=kn(u[0],d[0],a),g=kn(u[1],d[1],a),y=kn(u[2],d[2],a);this.ball.position.set(c*(f-50),Math.max(.12,y),c*(g-An/2));let m=u[3];if(m>=0&&m<22){let w=this.rig[m].haR;this.rig[m].root.updateMatrixWorld(!0),w.getWorldPosition(this.ball.position)}else{let w=c*(d[0]-u[0]),T=c*(d[1]-u[1]);(w||T)&&this.ball.rotation.set(-(d[2]-u[2])*.8,Math.atan2(w,T),t*22,"YXZ")}let x=new _e,b=this.pa;for(let w=0;w<22;w++){let T=this.rig[w];T.root.updateMatrixWorld(!0);let R=(p,v)=>b[p].setMatrixAt(w,v.matrixWorld);R("tor",T.tor),R("pad",T.pad),R("hel",T.neck),R("stripe",T.neck),x.copy(T.neck.matrixWorld).multiply(this.fm||(this.fm=new _e().makeTranslation(0,-.05,.075))),b.face.setMatrixAt(w,x),x.copy(T.neck.matrixWorld).multiply(this.mm||(this.mm=new _e().makeTranslation(0,-.07,.1))),b.mask.setMatrixAt(w,x),R("hip",T.hip);for(let p of["L","R"])for(let v of["ua","fa","ha","th","sh","ft"])R(v+p,T[v+p]);this.o.position.set(T.root.position.x+.15,.02,T.root.position.z-.1),this.o.rotation.set(-Math.PI/2,0,0);let S=T.hip.position.y<.5?1.5:1;this.o.scale.set(S,S,1),this.o.updateMatrix(),this.sh.setMatrixAt(w,this.o.matrix)}this.o.position.set(this.ball.position.x,.021,this.ball.position.z),this.o.scale.set(.35,.35,1),this.o.updateMatrix(),this.sh.setMatrixAt(22,this.o.matrix),this.sh.instanceMatrix.needsUpdate=!0;for(let w in b)b[w].instanceMatrix.needsUpdate=!0;if(this.pt){let w=this.pt.geometry.attributes.position;for(let T=0;T<w.count;T++){let R=w.getY(T)-this.ps*e;R<0&&(R+=34),w.setY(T,R)}w.needsUpdate=!0,this.pt.position.x=this.fx}this.camera(e,c),this.resize(),this.r.render(this.s,this.cam)}pose(t,e,n,s,r,a,o){let l={hy:.93,lean:0,roll:0,aL:.25,aR:.25,oL:.14,oR:.14,eL:-.5,eR:-.5,tL:0,tR:0,kL:.1,kR:.1,hx:0,nk:0},c=Math.sin(t.ph),h=["OT","OG","C","DT","EDGE"].includes(o);if(e===jt.stance)h?(l.hy=.66,l.lean=.95,l.tL=-1.15,l.tR=-.75,l.kL=1.35,l.kR=1.45,l.aR=-.25,l.aL=-.9,l.eR=0,l.eL=-1.1,l.nk=-.75):(l.lean=.42,l.tL=-.45,l.tR=-.1,l.kL=.6,l.kR=.5,l.hy=.86,l.aL=l.aR=-.15,l.nk=-.3);else if(e===jt.block){let f=Math.sin(r*9+s)*.12;l.hy=.8,l.lean=.38,l.tL=-.62+f*2,l.tR=-.35-f*2,l.kL=.85,l.kR=.8,l.aL=-1.4+f,l.aR=-1.4-f,l.eL=l.eR=-.55,l.nk=-.25}else if(e===jt.throw)l.lean=.18,l.aR=-2.7,l.eR=-.25,l.aL=-.5,l.tL=-.5,l.tR=.35,l.kL=.3;else if(e===jt.catch)l.aL=l.aR=-2.1,l.eL=l.eR=-.5,l.lean=-.05,l.tL=-.3*c,l.tR=.3*c;else if(e===jt.tackle)l.hy=.5,l.lean=1.15,l.tL=.35,l.tR=.1,l.kL=.5,l.kR=.7,l.aL=l.aR=-1.75,l.eL=l.eR=-.3,l.nk=-.7;else if(e===jt.down)l.hy=.2,l.lean=1.5,l.tL=.15,l.tR=-.2,l.kL=.25,l.kR=.6,l.aL=-2.4,l.aR=-.7,l.nk=-.3;else if(e===jt.cele)l.hy=.93+Math.abs(Math.sin(r*6+s))*.22,l.aL=l.aR=-2.9,l.oL=l.oR=.35,l.eL=l.eR=-.15;else if(e===jt.kick)l.tR=-1.35,l.kR=.1,l.tL=.15,l.lean=-.2,l.aL=-.7,l.aR=.6;else if(e===jt.drop){let f=Math.min(1,n/4);l.hy=.9,l.lean=.05,l.tL=-.25+c*.45*f,l.tR=-.1-c*.45*f,l.kL=.35,l.kR=.35,l.aL=l.aR=-.95,l.eL=l.eR=-1.75}else{let f=Math.min(1,n/8),g=Math.min(1,n/1.2);l.hy=.93-.07*f+Math.abs(Math.cos(t.ph))*.05*f,l.lean=.08+.27*f,l.tL=-c*1*f-.12*g,l.tR=c*1*f-.12*g,l.kL=.2+Math.max(0,Math.cos(t.ph))*1.45*f,l.kR=.2+Math.max(0,-Math.cos(t.ph))*1.45*f,l.aL=c*1.05*f,l.aR=-c*1.05*f,l.eL=l.eR=-.35-1.05*f,l.nk=-.15*f}let u=t.c||(t.c={...l}),d=Math.min(1,a*1.7);for(let f in l){let g=(f[0]==="t"||f[0]==="k"||f==="aL"||f==="aR")&&e===jt.run;u[f]+=(l[f]-u[f])*(g?Math.min(1,d*2.2):d)}t.hip.position.y=u.hy,t.tor.rotation.x=u.lean,t.neck.rotation.x=u.nk;for(let[f,g]of[["L",1],["R",-1]])t["ua"+f].rotation.set(u["a"+f]-u.lean*.4,0,g*u["o"+f]),t["fa"+f].rotation.x=u["e"+f],t["th"+f].rotation.x=u["t"+f],t["sh"+f].rotation.x=u["k"+f],t["ft"+f].rotation.x=-u["t"+f]*.35-u["k"+f]*.35}camera(t,e){let n=this.ball.position,s=this.cut?1:Math.min(1,t*2.6);this.fx=kn(this.fx,n.x+e*2.5,this.cut?1:Math.min(1,t*2.4)),this.fz=kn(this.fz,n.z*.55,s);let r=this.fx,a=this.fz,o=new q,l=new q,c=this.cam.aspect<1.2,h=30;this.mode==="TV"?(o.set(r*.94,16.5,44),l.set(r,0,a*.8-1),h=c?40:21):this.mode==="Skycam"?(o.set(r-e*17,8.2,a),l.set(r+e*9,0,a),h=c?58:44):this.mode==="All-22"?(o.set(r-e*30,24,0),l.set(r+e*7,0,0),h=c?62:44):this.mode==="Sideline"?(o.set(r-e*3,2.1,31),l.set(r+e*1.5,1.2,a),h=c?46:32):(o.set(r+e*22,3,a+7),l.set(r,1,a),h=c?46:34),this.cp.lerp(o,s),this.cl.lerp(l,s),this.cut=0,this.cam.position.copy(this.cp),this.cam.lookAt(this.cl),Math.abs(this.cam.fov-h)>.01&&(this.cam.fov=h,this.cam.updateProjectionMatrix())}dispose(){this.r.dispose()}};function $d(i,t,e,n){let s=i.getContext("2d"),r=Math.min(2,devicePixelRatio||1),a=i.clientWidth,o=i.clientHeight;if(!a||!o)return;(i.width!==Math.round(a*r)||i.height!==Math.round(o*r))&&(i.width=a*r,i.height=o*r),s.setTransform(r,0,0,r,0,0);let l=n.dir,c=Math.min(t.T.length-1.001,e*10),h=Math.max(0,Math.floor(c)),u=c-h,d=t.T[h],f=t.T[h+1]||d,g=t.B[h],y=t.B[h+1]||g,m=Math.max(o/(An+3),a/44),x=kn(g[1],y[1],u);n.cy=n.cy==null?x:n.cy+(x-n.cy)*.1;let b=o/m,w=b>=An+3?An/2:Math.max(b/2-1.5,Math.min(An+1.5-b/2,n.cy)),T=kn(g[0],y[0],u),R=a/m,S=n.cx=n.cx==null?T:n.cx+(T-n.cx)*.12,p=Math.max(-12+R/2,Math.min(112-R/2,S)),v=L=>a/2+l*(L-p)*m,I=L=>o/2+l*(L-w)*m;s.fillStyle="#24582b",s.fillRect(0,0,a,o);for(let L=-10;L<110;L+=10){s.fillStyle=L<0||L>=100?L<0===n.offHome?n.home.c1:n.away.c1:L/10%2?"#2b6733":"#2f6f38";let X=v(L),K=v(L+10);s.fillRect(Math.min(X,K),I(l>0?0:An),Math.abs(K-X)+.6,An*m)}s.fillStyle="rgba(255,255,255,.55)";for(let L=0;L<=100;L+=5)s.fillRect(v(L)-.6,I(l>0?0:An),L%10?1:1.6,An*m);s.font=`700 ${Math.round(m*2.6)}px system-ui`,s.textAlign="center",s.textBaseline="middle";for(let L=10;L<100;L+=10)for(let X of[7,An-7])s.fillText(50-Math.abs(L-50),v(L),I(X));let P=(L,X)=>{s.fillStyle=X,s.fillRect(v(L)-1.3,I(l>0?0:An),2.6,An*m)};n.los!=null&&P(n.los,"#5b8dff"),n.fd!=null&&n.fd<100&&P(n.fd,"#ffe100");let z=Math.max(7,m*.95);s.font=`700 ${Math.round(z*1.05)}px system-ui`;for(let L=0;L<22;L++){let X=v(kn(d[0][L*2],f[0][L*2],u)/100),K=I(kn(d[0][L*2+1],f[0][L*2+1],u)/100),Y=L<11===n.offHome;s.beginPath(),s.arc(X,K,z,0,ya),s.fillStyle=Y?n.home.c1:"#f2f3f5",s.fill(),s.lineWidth=1.6,s.strokeStyle=Y?"#fff":n.away.c1,s.stroke(),s.fillStyle=Y?"#fff":"#16181d",s.fillText(t.players[L]?.no||"",X,K+.5)}let V=kn(g[1],y[1],u),F=kn(g[2],y[2],u);s.beginPath(),s.ellipse(v(T),I(V)-F*m*.35,z*.62,z*.42,.4,0,ya),s.fillStyle="#a3541f",s.fill(),s.strokeStyle="#fff",s.lineWidth=1,s.stroke()}var he=i=>document.querySelector(i),Ut=i=>String(i??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Xd,Ae=i=>{let t=he("#toast");t.textContent=i,t.style.display="block",clearTimeout(Xd),Xd=setTimeout(()=>t.style.display="none",3200)},fr=i=>{let t=parseInt(i.slice(1),16);return(t>>16)*.299+(t>>8&255)*.587+(t&255)*.114>165?"#141414":"#fff"},Jx=()=>new Promise((i,t)=>{let e=indexedDB.open("sunday-manager",1);e.onupgradeneeded=()=>e.result.createObjectStore("s"),e.onsuccess=()=>i(e.result),e.onerror=()=>t(e.error)}),va=async(i,t)=>{let e=await Jx();return new Promise((n,s)=>{let r=e.transaction("s",i),a=t(r.objectStore("s"));r.oncomplete=()=>n(a.result),r.onerror=()=>s(r.error),r.onabort=()=>s(r.error)})},Sh=async i=>typeof CompressionStream>"u"?new Blob([i]):new Response(new Blob([i]).stream().pipeThrough(new CompressionStream("gzip"))).blob(),wh=async i=>{let t=new Uint8Array(await i.slice(0,2).arrayBuffer());return t[0]===31&&t[1]===139?new Response(i.stream().pipeThrough(new DecompressionStream("gzip"))).text():i.text()},qd=async(i,t,e)=>{let n=await(await Sh(e)).arrayBuffer();return await va("readwrite",s=>s.put({meta:t,b:n},i)),n.byteLength},Th=async i=>{let t=await va("readonly",e=>e.get(i));return t&&wh(new Blob([t.b]))},Yd=i=>va("readwrite",t=>t.delete(i)),Zd=async()=>{let i=await va("readonly",e=>e.getAllKeys()),t=await va("readonly",e=>e.getAll());return i.map((e,n)=>({k:e,...t[n].meta,z:t[n].b.byteLength})).sort((e,n)=>n.at-e.at)};var J={},Wn,gt,qe,an,kl=0,Ah=0,En=null,Jd=null,Kx=JSON.parse((()=>{try{return localStorage.sm_opt||"{}"}catch{return"{}"}})()),ve=Object.assign({hl:"Dynamic",cam:"TV",sp:1,co:!1,cd:!1},Kx),Ul=()=>{try{localStorage.sm_opt=JSON.stringify(ve)}catch{}},Ma=i=>i?Ut(i.n):"",Ie=i=>i?Ut(i.n.split(" ").slice(1).join(" ")||i.n):"",Gi=i=>Ut(Wn.name(i?qe.a:qe.h)),jx=(i,t)=>i===50?"midfield":i<50?`the ${Gi(t)} ${Math.max(1,Math.round(i))}`:`the ${Gi(1-t)} ${Math.max(1,Math.round(100-i))}`;function Eh(i){let t=i.i,e=s=>`${Math.abs(s)} yard${Math.abs(s)===1?"":"s"}`,n="";switch(i.k){case"run":n=i.scr?`${Ie(i.p)} escapes and runs for ${e(i.yd)}`:i.yd>=15?`${Ie(i.p)} bursts through for ${e(i.yd)}`:i.yd>0?`${Ie(i.p)} runs for ${e(i.yd)}`:i.yd===0?`${Ie(i.p)} is stopped for no gain`:`${Ie(i.p)} loses ${e(i.yd)}`,!i.td&&i.d&&(n+=i.yd<=0?`, met by ${Ie(i.d)}`:`. ${Ie(i.d)} makes the tackle`);break;case"pass":n=`${Ie(i.p)} to ${Ie(i.w)} for ${i.yd<0?"a loss of ":""}${e(i.yd)}`,i.yac>=12&&(n+=`, ${i.yac} of them after the catch`),i.miss>1&&(n+=`, breaking ${i.miss} tackles`);break;case"inc":n=i.away?`${Ie(i.p)} throws it away`:i.drop?`${Ie(i.w)} drops it`:i.d?`${Ie(i.d)} breaks up the pass to ${Ie(i.w)}`:`${Ie(i.p)} can't connect with ${Ie(i.w)}`;break;case"sack":n=`${Ie(i.d)} sacks ${Ie(i.p)} for a loss of ${e(i.yd)}`;break;case"int":n=`Intercepted! ${Ie(i.d)} picks off ${Ie(i.p)}`;break;case"pen":n=`${i.t}, ${Ma(i.p)} (${Gi(i.who)}). Five yards`;break;case"flag":n=`Flag: ${i.f.toLowerCase()} on ${Ma(i.p)} (${Gi(i.who)}), ${e(i.yd)}`;break;case"kneel":n=`${Ie(i.p)} takes a knee`;break;case"ko":n=i.td?`${Ie(i.rr)} takes the kickoff all the way back`:i.tb?"Kickoff, touchback":`${Ie(i.rr)} returns the kickoff ${e(i.ret||0)}`;break;case"punt":n=i.blk?"The punt is blocked!":i.td?`${Ie(i.rr)} returns the punt for a touchdown`:`${Ie(i.kp)} punts ${e(i.dist)}`+(i.tb?", touchback":i.fair?", fair catch":i.ret!=null?`, returned ${i.ret}`:", downed");break;case"fg":n=`${Ie(i.kp)} ${i.good?"is good":i.blk?"has it blocked":"misses"} from ${i.d}`;break;case"xp":n=i.good?"Extra point is good":"The extra point is no good";break;case"2pt":n=i.good?"Two-point try is good":"Two-point try fails";break;default:n=i.t||""}return i.td&&(n+=". Touchdown!"),i.saf&&(n+=". Safety!"),i.fum&&(n+=`. Fumble by ${Ie(i.fum)}, ${i.lost?"recovered by the defense":"and they keep it"}`),i.rough&&(n+=". Roughing the passer adds more"),i.tod?n+=". Turnover on downs":i.fd&&!i.td&&(n+=". First down"),i.inj&&(n+=`. ${Ma(i.inj[0])} is hurt`),n}var Rh=(i,t)=>`${i>4?"OT":"Q"+i} ${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`,Ol=["","1st","2nd","3rd","4th"];function Kd(i,t){let e=Ls[i.f],n=2.05,s=l=>60+(t?-l:l)*n,r=l=>46-l*1.75,a="",o=[[e.gun?-5.2:-1.4,0],...[-3.3,-1.65,0,1.65,3.3].map(l=>[-.8,l]),...e.p];if(i.k==="pass")i.r.forEach((l,c)=>{let h=Pa[l],u=e.p[c];if(!h)return;let d=u[1]<0?1:-1,f=`M${s(u[1])} ${r(u[0])}`;h.w.forEach(g=>{let y=Math.max(-26,Math.min(26,u[1]+g[1]*d));f+=`L${s(y)} ${r(Math.min(25,g[0]))}`}),a+=`<path d="${f}" fill="none" stroke="${c===0?"#ffe100":"#fff"}" stroke-width="1.7" stroke-linejoin="round"/>`});else{let l=i.style==="sneak"?[-1.4,0]:e.p[4];a+=`<path d="M${s(l[1])} ${r(l[0])}L${s(i.gap)} ${r(-.5)}L${s(i.gap*1.25)} ${r(13)}" fill="none" stroke="#ffe100" stroke-width="2.2"/>`}return`<svg viewBox="0 0 120 62" aria-hidden="true"><path d="M4 46H116" stroke="#ffffff66"/>${a}${o.map((l,c)=>`<circle cx="${s(l[1])}" cy="${r(l[0])}" r="2.4" fill="${c===0?"#fff":"#cfe0d2"}"/>`).join("")}</svg>`}function Ch(i,t,e,n){Wn=i,qe=t,gt=e,an=Wn.human(qe.h)?0:1,Jd=n,J.tab="play",J.wait=null,J.live=0,J.fin=0,J.hq=0,J.lt=null,J.pend=0,J.pause=0,J.p=null,J.log=[],J.f="Suggested",J.flip=0,J.D={front:"Nickel",cov:"Cover 3",blitz:"None",press:.3},J.auto=0,he("#m").classList.add("on");let s=r=>{let a=Wn.T[r?qe.a:qe.h],o=Xi[a.ab];return{n:Wn.name(r?qe.a:qe.h),c1:o[2],c2:o[3],ab:Wn.ab(r?qe.a:qe.h)}};J.t=[s(0),s(1)],he("#m").innerHTML='<div class="sb" id="sb"></div><div class="vw"><canvas id="c3"></canvas><canvas id="c2"></canvas><div class="cap" id="cap" aria-live="polite"></div></div><div class="tools" id="tl"></div><div class="mr"><div class="mt" id="mt"></div><div id="mb"></div></div>';try{En=new Fl(he("#c3")),En.setup({home:J.t[0],away:J.t[1],wx:gt.wx,night:gt.night||qe.sb,dome:qe.d}),En.mode=ve.cam}catch(r){En=null,console.warn(r),Ae("3D isn't available on this device, so games use the 2D view.")}cancelAnimationFrame(kl),Ah=performance.now(),kl=requestAnimationFrame(jd),Ih("pre")}function Qx(){cancelAnimationFrame(kl),En?.dispose(),En=null,he("#m").classList.remove("on"),he("#m").innerHTML=""}function jd(i){kl=requestAnimationFrame(jd);let t=Math.min(.05,(i-Ah)/1e3);Ah=i;let e=J.p;if(!e)return;J.pause||(e.time+=t*e.rate);let n=he("#c3");if(n&&(n.style.visibility=e.d3?"visible":"hidden",he("#c2").style.visibility=e.d3?"hidden":"visible",e.d3?En.frame(Math.min(e.time,e.len),t*(J.pause?0:e.rate)):$d(he("#c2"),e.tape,Math.min(e.time,e.len),e.o),e.time>=e.len+(e.hold||0)&&!e.done)){e.done=1;let s=e.end;e.end=null,s&&s()}}var t_=i=>{let t=i.log;if(!i.r)return 0;let n=0;if(t.td||t.k==="int"||t.lost||t.saf||t.blk)n=10;else if(t.k==="fg")n=6;else if(t.k==="xp")n=1;else if(t.k==="2pt")n=8;else{let s=t.yd||0;n=s>=30?8.5:s>=18?6:s>=12?3.5:1,t.k==="sack"&&(n=Math.max(n,5.5)),t.dn===4&&(n+=4),t.dn===3&&(n+=1),t.x>85&&(n+=1.5),(t.k==="ko"||t.k==="punt")&&(n=(t.ret||0)>30?6:.5),t.k==="inc"&&t.d&&(n+=1)}return gt.q>=4&&Math.abs(gt.sc[0]-gt.sc[1])<=8&&(n+=gt.clk<150?6:2.5),n},e_=i=>{if(!En||!i.r)return!1;let t=t_(i);return ve.hl==="Every play"?!0:ve.hl==="Extended"?t>=3.4:ve.hl==="Key"?t>=6:ve.hl==="Dynamic"?t>=(Math.abs(gt.sc[0]-gt.sc[1])>16&&gt.q>2?8:5.2):!1};function Ph(){if(J.live)return;let i=gt.poss,t=n=>`<div class="t" style="background:${J.t[n].c1};color:${fr(J.t[n].c1)}"><span>${Ut(J.t[n].ab)}${i===n&&gt.mode==="play"?" \u25CF":""}</span><b>${gt.sc[n]}</b></div>`,e=gt.over?"Final":Rh(gt.q,gt.clk);he("#sb").innerHTML=t(1)+`<div class="c">${e}<small>${gt.over?"":gt.mode==="play"?`${Ol[gt.dn]} & ${gt.tg>=100-gt.x-.5?"goal":Math.max(1,Math.round(gt.tg))}`:gt.mode==="pat"?"Try":"Kickoff"}</small><small>${gt.over||gt.mode!=="play"?"":gt.x<=50?`${Ut(J.t[i].ab)} ${Math.max(1,Math.round(gt.x))}`:`${Ut(J.t[1-i].ab)} ${Math.max(1,Math.round(100-gt.x))}`}</small></div>`+t(0)}var As=i=>{he("#cap").innerHTML=i};function as(){let i=(t,e,n)=>`<button data-m="${t}" class="${n?"on":""}">${e}</button>`;he("#tl").innerHTML=gt.over?"":(J.tk||J.wait?"":i("pause",J.pause?"Resume":"Pause",J.pause))+(J.p&&!J.p.done?i("skip","Skip play"):"")+i("sp",ve.sp+"\xD7 speed")+(J.lt?i("rep","Replay"):"")+i("cam","Camera: "+ve.cam)+i("hl","Highlights: "+ve.hl)+i("simq","To end of quarter")+i("sim","Sim to end")}var n_=[["play","Calls"],["tac","Tactics"],["sh","Shouts"],["st","Stats"],["log","Log"]];function i_(){he("#mt").innerHTML=n_.map(([i,t])=>`<button data-m="tab:${i}" class="${J.tab===i?"on":""}">${t}</button>`).join("")}var pr=(i,t,e)=>`<div class="ch">${t.map(n=>`<button data-m="${i}:${n}" class="${n===e?"on":""}">${n}</button>`).join("")}</div>`;function je(){i_(),Ph(),as();let i=he("#mb");if(J.tk)return i.innerHTML=a_();if(gt.over&&!J.live&&J.fin)return i.innerHTML=o_();let t=J.tab,e=Wn.T[an?qe.a:qe.h],n=e.tac,s="";if(t==="play"){let a=J.wait;if(s=`<div class="ctl"><button data-m="co"><span>Offense</span>${ve.co?"I call plays":"Coordinator"}</button><button data-m="cd"><span>Defense</span>${ve.cd?"I call plays":"Coordinator"}</button></div>`,!a)s+=`<p class="dim">${ve.co||ve.cd?"Your next call comes up when it's your turn.":"Your coordinators are calling the game from your tactics. Switch either side above to call plays yourself."}</p>`+s_();else if(a.k==="def"){let o=J.D;s+=`<h2>${Ol[gt.dn]} & ${Math.round(gt.tg)||1}: defense</h2><p class="dim sm">They're in ${Ls[ai[a.oc.p].f].per} personnel.</p><h3>Front</h3>${pr("dfr",Object.keys(Ns),o.front)}<h3 style="margin-top:12px">Coverage</h3>${pr("dcv",Hh,o.cov)}<h3 style="margin-top:12px">Blitz</h3>${pr("dbl",Wh,o.blitz)}<h3 style="margin-top:12px">Corners</h3>${pr("dpr",["Off","Mixed","Press"],o.press<.2?"Off":o.press>.6?"Press":"Mixed")}<div class="row" style="margin-top:16px"><button class="b g" style="flex:1" data-m="dgo">Run this defense</button><button class="b s" data-m="dco">Coordinator</button></div>`}else{let o=gt.dn===4&&gt.mode==="play",l=gt.mode==="pat";s+=`<div class="row sp" style="margin-bottom:9px"><h2>${l?"After the touchdown":`${Ol[gt.dn]} & ${Math.round(gt.tg)||1} at ${jx(gt.x,gt.poss)}`}</h2><button class="b s" data-m="flip">Flip${J.flip?" \u2713":""}</button></div>`,o&&(s+=`<div class="row" style="margin-bottom:11px"><button class="b s" data-m="go:punt">Punt</button><button class="b s" data-m="go:fg">Field goal (${Math.round(117-gt.x)})</button></div>`),l&&(s+='<div class="row" style="margin-bottom:11px"><button class="b" data-m="go:xp">Kick</button><span class="dim">or pick a play to go for two</span></div>'),s+=`<div class="ch hs">${["Suggested","Run","Quick","Short","Medium","Deep","Play action","Screen"].map(u=>`<button data-m="f:${u}" class="${J.f===u?"on":""}">${u}</button>`).join("")}</div>`;let h=u=>J.f==="Run"?u.k==="run":J.f==="Play action"?u.pa:J.f==="Suggested"?a.sg.includes(Ds[u.n]):u.t===J.f.toLowerCase()&&!u.pa||J.f==="Deep"&&u.t==="hail";s+=`<div class="pg">${ai.filter(h).map(u=>`<button data-m="call:${Ds[u.n]}">${Kd(u,J.flip)}${u.n}<br><span class="dim sm">${u.f}</span></button>`).join("")}</div>`}}else if(t==="tac"){let a=(o,l,c,h)=>`<label class="sm" for="r${o}">${l}</label><input id="r${o}" type="range" min="0" max="100" value="${n[o]}" data-s="${o}"><div class="row sp dim sm" style="margin:-4px 0 10px"><span>${c}</span><span>${h}</span></div>`;s=`<h3>Offense</h3>${pr("os",Object.keys(Pn),n.os)}<div style="height:12px"></div>${a("ps","Run or pass","Run","Pass")}${a("dp","Passing depth","Short","Deep")}${a("tp","Tempo","Milk the clock","Hurry up")}${a("ag","Fourth downs","Kick","Go for it")}<h3>Defense</h3>${pr("ds",Object.keys(wn),n.ds)}<div style="height:12px"></div>${a("man","Coverage","Zone","Man")}${a("bl","Blitz","Rarely","Often")}${a("pr","Corners","Off","Press")}`}else if(t==="sh"){let a=gt.shT[an];s=`<p class="dim">Shouts lift or hurt your team for about 14 plays. The same one works less each time.</p>${a>0?`<p class="${gt.shout[an]>0?"good":"bad"}">${gt.shout[an]>1?"The team responded well.":gt.shout[an]>0?"A small lift.":"That didn't land."} ${a} plays left.</p>`:""}<div class="pg" style="grid-template-columns:1fr 1fr">${["Encourage","Demand more","Praise","Calm down","Fire up","Focus","Berate"].map(o=>`<button data-m="sh:${o}" style="padding:15px 12px;font-size:15px" ${a>8?"disabled":""}>${o}</button>`).join("")}</div>`}else t==="st"?s=J.live&&i._k==="st"?i.innerHTML:Qd():s=J.log.slice(-90).reverse().map(a=>`<div class="lg ${a.b?"k":""}"><span class="dim sm">${a.c}</span> ${a.t}</div>`).join("");let r=i._k===t?i.scrollTop:0;i.innerHTML=s,i._k=t,i.scrollTop=J.wait&&t==="play"?0:r}var s_=()=>J.log.slice(-7).reverse().map(i=>`<div class="lg ${i.b?"k":""}"><span class="dim sm">${i.c}</span> ${i.t}</div>`).join("");function Qd(){let i=gt.ts,t=(s,r)=>`<div class="cmp"><b>${r(i[1],1)}</b><span class="dim">${s}</span><b>${r(i[0],0)}</b></div>`,e=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`,n=t("Total yards",s=>Math.round(s.yd))+t("Passing",s=>Math.round(s.py))+t("Rushing",s=>Math.round(s.ry))+t("First downs",s=>s.fd)+t("Third downs",s=>s.td3.join("/"))+t("Turnovers",s=>s.to)+t("Sacks allowed",s=>s.sk)+t("Penalties",s=>s.pen)+t("Possession",s=>e(s.top));for(let s of[an,1-an]){let r=Wn.T[s?qe.a:qe.h],a=new Map(r.pl.map(c=>[c.id,c])),o=[...gt.st[s]].map(([c,h])=>[a.get(c),h]).filter(c=>c[0]),l=(c,h,u)=>o.filter(d=>d[1][Ht[c]]>0).sort((d,f)=>f[1][Ht[c]]-d[1][Ht[c]]).slice(0,u).map(([d,f])=>`<div class="li" style="min-height:0;padding:6px 0"><span class="g">${Ma(d)}</span><span class="sm">${h(f)}</span><b class="ov ${f[Ht.rt]>=7.5?"good":f[Ht.rt]<5.3?"bad":""}">${Math.max(3,Math.min(10,f[Ht.rt])).toFixed(1)}</b></div>`).join("");n+=`<h3 style="margin:16px 0 4px">${Gi(s)}</h3>`+l("pa",c=>`${c[Ht.pc]}/${c[Ht.pa]}, ${Math.round(c[Ht.py])} yds, ${c[Ht.ptd]} TD, ${c[Ht.pi]} INT`,1)+l("ra",c=>`${c[Ht.ra]} for ${Math.round(c[Ht.ry])}${c[Ht.rtd]?`, ${c[Ht.rtd]} TD`:""}`,2)+l("rey",c=>`${c[Ht.rc]} for ${Math.round(c[Ht.rey])}${c[Ht.retd]?`, ${c[Ht.retd]} TD`:""}`,4)+l("tk",c=>`${c[Ht.tk]} tackles${c[Ht.sck]?`, ${c[Ht.sck]} sacks`:""}${c[Ht.int]?`, ${c[Ht.int]} INT`:""}`,4)}return n}var tf={pre:[["Let's set the tone early.",.8],["No pressure. Go enjoy it.",.5],["I expect a win today.",.4,1],["Trust the game plan.",.6]],up:[["Great half. Keep your foot down.",1],["Don't get complacent.",.7],["It isn't over. Focus.",.5],["We can do much better.",-.5,1]],down:[["We're still in this.",.9],["I believe in you.",.7],["That wasn't good enough.",.3,1],["You've let everyone down.",-.9,1]],win:[["Outstanding. Enjoy this one.",1],["Good win. Back to work Monday.",.6],["We got away with one.",-.4]],lose:[["Heads up. We go again.",.8],["That's on me.",.7],["That was unacceptable.",-.6,1]]};function Ih(i){J.tk=i,J.p=J.p||null,je(),i==="full"&&As(`Final: ${Gi(1)} ${gt.sc[1]}, ${Gi(0)} ${gt.sc[0]}`),i==="pre"&&(As(`${Ut(gt.wx==="Dome"?"Indoors":gt.wx)}${gt.wx==="Wind"?`, ${Math.round(gt.wind)} mph`:""}. ${Gi(1)} at ${Gi(0)}.`),r_())}function r_(){let i=ai[Ds["Inside zone"]],t=gt.off(gt.poss,i.f),e=gt.def(1-gt.poss,"Nickel"),n=[],s=new Uint8Array(22);s.fill(8);let r=new Int16Array(44);for(let o=0;o<22;o++)r[o*2]=(o<11?44:56)*100,r[o*2+1]=(8+o%11*3.7)*100;n.push([r,s],[r,s]);let a={T:n,B:[[50,26.6,.15,-1],[50,26.6,.15,-1]],players:[...t,...e]};Lh(a,!!En,{los:null,fd:null},null,1),J.p.len=1e9}var a_=()=>{let i=J.tk,t=gt.sc[an]-gt.sc[1-an],e=i==="pre"?"pre":i==="half"?t>=0?"up":"down":t>0?"win":"lose";return`<h2>${i==="pre"?"Before kickoff":i==="half"?"Half-time team talk":"Full-time team talk"}</h2><p class="dim">What do you tell the players?</p>${tf[e].map((n,s)=>`<button class="li" data-m="talk:${e}:${s}"><span class="g"><b>\u201C${n[0]}\u201D</b></span></button>`).join("")}`},o_=()=>{let i=gt.best(),t=i&&Wn.P.get(i[1]),e=gt.sc[an]-gt.sc[1-an];return`<h1>${e>0?"You win":e<0?"You lose":"Tie game"}, ${Math.max(...gt.sc)}-${Math.min(...gt.sc)}</h1><p class="dim">Player of the match: ${Ma(t)}.</p><button class="b w" data-m="done" style="margin-bottom:14px">Continue</button>${Qd()}`};function Lh(i,t,e,n,s,r){let a=e.i??gt.poss,o=e.q??gt.q,c={dir:a===0==(o%2===1)?1:-1,offHome:a===0,los:e.los,fd:e.fd,home:J.t[0],away:J.t[1]};t&&En.load(i,c),J.p={tape:i,d3:t,o:c,time:0,len:(i.T.length-1)/10,rate:s,end:n,hold:r}}function mr(){if(!gt||J.tk)return;if(gt.over){h_();return}if(gt.half&&J.hq!==gt.q){J.hq=gt.q,Ih("half");return}let i=gt.need();J.wait=null;let t=i.i===an;if(ve.co&&t&&(i.k==="play"||i.k==="4th"||i.k==="pat")){let e=new Set,n=gt.rng.s;for(let s=0;s<30&&e.size<8;s++)e.add(gt.aiOff().p);gt.rng.s=n,J.wait={k:"off",sg:[...e]},J.tab="play",je();return}if(ve.cd&&!t&&i.k==="play"){let e=gt.aiOff(),n=gt.aiDef(ai[e.p].f);J.D={...n},J.wait={k:"def",oc:e},J.tab="play",je();return}gr()}function gr(i,t){J.wait=null;let e={i:gt.poss,q:gt.q,x:gt.x,tg:gt.tg,m:gt.mode,c:Rh(gt.q,Math.max(0,gt.clk))},n=gt.step(i,t),s=n.log,r=Eh(s),a=s.td||s.k==="int"||s.lost||s.k==="fg"&&s.good||s.saf,o={t:r,c:e.c,b:a};J.live=1;let l=()=>{J.live=0,J.log.push(o),As(r),Ph(),as(),(J.tab!=="tac"&&J.tab!=="play"||J.tab==="play")&&je(),clearTimeout(J.to),J.to=setTimeout(ef,J.quick?0:(s.td||s.k==="int"?1900:900)/ve.sp)};if(n.r?.tape&&ve.hl!=="Commentary"){let c=e_(n),h=e.m==="play"&&!["ko","punt","fg","xp"].includes(s.k);s.pl?As(h?`${Ol[s.dn]} & ${s.tg||1}. ${Ut(s.pl)}`:""):As(s.k==="fg"?`${s.d}-yard field goal`:s.k==="punt"?"Punt":s.k==="ko"?"Kickoff":"");let u={i:e.i,q:e.q,los:s.k==="ko"||s.k==="xp"?null:e.x,fd:h?e.x+e.tg:null};s.k==="ko"&&(u.i=s.i),J.lt={tape:n.r.tape,m:u,t:r},Lh(n.r.tape,c,u,l,(c?1:2.6)*ve.sp,c?.5:.05),l_()}else J.p&&(J.p.done=1),l()}var l_=()=>{as(),c_(),J.tab==="play"&&!J.wait&&he("#mb").innerHTML&&je()},c_=()=>{};function ef(){if(J.pause){J.pend=1;return}mr()}function h_(){J.fin?je():(J.fin=1,Ih("full"))}function u_(i){if(clearTimeout(J.to),J.p){let t=J.p.end;J.p.end=null,J.p.done=1,J.live&&t&&(t(),clearTimeout(J.to))}for(J.wait=null,J.tk=J.tk==="pre"?null:J.tk;!gt.over&&!i();){let t=Rh(gt.q,Math.max(0,gt.clk)),e=gt.step().log;J.log.push({t:Eh(e),c:t,b:e.td||e.k==="int"})}}document.addEventListener("click",i=>{let t=i.target.closest("[data-m]");if(!t||t.disabled)return;let[e,n,s]=t.dataset.m.split(":"),r=Wn.T[an?qe.a:qe.h];if(e==="tab")J.tab=n,je();else if(e==="pause")J.pause=!J.pause,as(),!J.pause&&J.pend&&(J.pend=0,mr());else if(e==="skip")J.p&&!J.p.done&&(J.p.time=J.p.len+9);else if(e==="sp")ve.sp=ve.sp===1?2:ve.sp===2?4:ve.sp===4?.5:1,J.p&&J.p.len<1e8&&(J.p.rate=(J.p.d3?1:2.6)*ve.sp),Ul(),as();else if(e==="cam"){let a=["TV","Skycam","All-22","Sideline","End zone"];ve.cam=a[(a.indexOf(ve.cam)+1)%a.length],En&&(En.mode=ve.cam),Ul(),as()}else if(e==="hl"){let a=["Dynamic","Every play","Extended","Key","2D only","Commentary"];ve.hl=a[(a.indexOf(ve.hl)+1)%a.length],Ul(),as()}else if(e==="rep"){if(J.lt){clearTimeout(J.to);let a=J.p&&!J.p.done?J.p.end:null;Lh(J.lt.tape,!!En,J.lt.m,()=>{As(J.lt.t),a?a():!J.wait&&!J.tk&&(J.to=setTimeout(ef,500))},.6,.3),As("Replay"),as()}}else if(e==="sim"||e==="simq"){let a=gt.q;if(u_(e==="sim"?()=>!1:()=>gt.q!==a||gt.half),J.tk&&!gt.over)return je();J.hq=gt.half?void 0:J.hq,mr(),Ph()}else if(e==="co"||e==="cd")ve[e]=!ve[e],Ul(),J.wait&&(J.wait=null,mr()),je();else if(e==="flip")J.flip=!J.flip,je();else if(e==="f")J.f=n,je();else if(e==="call")gr({p:+n,flip:J.flip});else if(e==="go")gr(n==="xp"?{go:"xp"}:{go:n});else if(e==="dfr")J.D.front=n,je();else if(e==="dcv")J.D.cov=n,je();else if(e==="dbl")J.D.blitz=n,je();else if(e==="dpr")J.D.press={Off:0,Mixed:.4,Press:.9}[n],je();else if(e==="dgo")gr(J.wait.oc,{...J.D});else if(e==="dco")gr(J.wait.oc);else if(e==="os")r.tac.os=n,r.tac.ps=Pn[n].ps,r.tac.dp=Pn[n].dp,je();else if(e==="ds")r.tac.ds=n,r.tac.man=wn[n].man,r.tac.bl=wn[n].bl||24,je();else if(e==="sh"){let a=gt.doShout(an,n);Ae(a>1?"The team responds.":a>0?"A small lift.":"That didn't land well."),je()}else if(e==="talk"){let a=tf[n][+s],o=Wn.teamTalk({f:a[1],h:a[2]},gt);Ae(`${o.g} players react well${o.b?`, ${o.b} badly`:""}.`),J.tk!=="full"&&(gt.mod[an]=Math.max(-3,Math.min(3.5,gt.mod[an]+o.v*.7))),J.tk=null,gt.over?je():(je(),mr())}else if(e==="done"){let a=gt,o=qe;Qx(),Jd(a,o),gt=null}});document.addEventListener("input",i=>{let t=i.target.dataset?.s;t&&gt&&he("#m").classList.contains("on")&&(Wn.T[an?qe.a:qe.h].tac[t]=+i.target.value)});var d_=()=>({G:gt,V:J,opt:ve,view:En,next:mr,run:gr});var O=null,xr=null,wt={tab:"home",sub:{},sel:null},pe=()=>O.hum[0],Le=()=>O.T[pe()],Ve=i=>i>=.995?`$${i.toFixed(1)}M`:`$${Math.round(i*1e3)}K`,nf=i=>i>=85?"good":i>=72?"":i>=62?"mid":"bad",yr=i=>i.rec[0]+"-"+i.rec[1]+(i.rec[2]?"-"+i.rec[2]:""),f_={home:"M3 11 12 4l9 7v9h-6v-6H9v6H3z",squad:"M8 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 9c0-4 3-7 7-7s7 3 7 7zM17 11a3 3 0 1 0 0-6zm1 2c3 0 5 3 5 7h-5z",tac:"M4 4l5 5M9 4 4 9M17 17a3 3 0 1 0 .1 0M7 20c0-7 9-4 9-13m0 0-3 3m3-3 3 3",rec:"M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zm5-2 6 6",lg:"M7 4h10v5a5 5 0 0 1-10 0zM7 6H3c0 4 2 5 4 5m10-5h4c0 4-2 5-4 5m-5 3v4m-4 2h8"},p_=[["home","Home"],["squad","Squad"],["tac","Tactics"],["rec","Recruit"],["lg","League"]],Bl={squad:[["pl","Players"],["dep","Depth chart"],["cap","Cap"],["room","Locker room"],["trn","Training"]],tac:[["plan","Game plan"],["roles","Roles"]],rec:[["draft","Draft"],["fa","Free agents"],["trade","Trades"],["short","Shortlist"]],lg:[["tab","Standings"],["sch","Schedule"],["ld","Leaders"],["news","News"],["hist","History"]]},Oh=()=>({reg:`Week ${O.wk}, ${O.y}`,po:`${O.y} ${["","Wild card","Divisional","Conference title","Championship"][O.round]}`,resign:`${O.y} offseason: contracts`,fa:`${O.y} free agency, round ${O.faR}`,predraft:`${O.y} draft preparation`,draft:`${O.y} draft`,camp:`${O.y} training camp`})[O.phase],on={y:2026,ab:"KC",hist:"real"};async function _r(){document.documentElement.style.setProperty("--c1","#1c5a35"),document.documentElement.style.setProperty("--c2","#fff");let i=await Zd().catch(()=>[]),t=await $i(on.y);t.t.includes(on.ab)||(on.ab="KC"),he("#app").innerHTML=`<div class="start"><div><h1>Sunday Manager</h1><p style="font-size:18px">Pick a season from 1999 to 2026. Real rosters, real schedules and the real draft classes still to come.</p>
 ${i.length?`<div class="card"><h2 style="margin-bottom:4px">Your saves</h2>${i.map(e=>`<div class="li"><button class="g" data-a="load:${e.k}"><b>${Ut(e.team)}</b><br><span class="dim sm">${Ut(e.ph)}. ${Ut(e.rec)}. ${Math.round(e.z/1024)} KB</span></button><button class="b s" data-a="export:${e.k}">Export</button><button class="x" aria-label="Delete save" data-a="delsave:${e.k}">\xD7</button></div>`).join("")}</div>`:""}
 <div class="card"><h2 style="margin-bottom:10px">New game</h2><label class="sm" for="yr">Season</label><select id="yr" data-c="year" style="margin-bottom:12px">${[...Ee.years].reverse().map(e=>`<option ${e===on.y?"selected":""}>${e}</option>`).join("")}</select><p class="sm" style="margin-bottom:5px">Team</p><div class="tg">${[...t.t].sort().map(e=>`<button data-a="team:${e}" class="${e===on.ab?"on":""}" style="background:${Xi[e][2]};color:${fr(Xi[e][2])}">${Zl(e,on.y)}</button>`).join("")}</div><p style="margin:10px 0 14px"><b>${Ut(wr(on.ab,on.y).join(" "))}</b></p><p class="sm" style="margin-bottom:5px">How careers unfold</p><div class="ch"><button data-a="hist:real" class="${on.hist==="real"?"on":""}">Like real life</button><button data-a="hist:open" class="${on.hist==="open"?"on":""}">Anything can happen</button></div><p class="dim sm" style="margin:9px 0 14px">${on.hist==="real"?"Players develop much as they really did, up to 2026. After that, everything is new.":"Real players and draft classes, but their careers can go differently."}</p><button class="b w" data-a="newgame">Start in ${on.y}</button></div><button class="b s" data-a="import" style="color:#141414;background:#fff">Import a save</button></div></div>`}var Nh=Promise.resolve(),$n=()=>{if(!O)return;let i=O.save(),t=xr,e={team:O.name(pe(),1),ph:Oh(),rec:yr(Le()),at:Date.now()};return Nh=Nh.then(()=>qd(t,e,i)).catch(()=>Ae("Couldn't save. Your phone may be out of storage.")),Nh};function zl(){let i=Xi[Le().ab],t=document.documentElement.style;t.setProperty("--c1",i[2]),t.setProperty("--c2",i[3]),t.setProperty("--on",fr(i[2])),wt.tab="home",he("#app").innerHTML='<header id="h"></header><main id="mn"><div class="in" id="in"></div></main><nav id="nv"></nav>',ue()}function ue(i){if(!O)return;let t=he("#mn")?.scrollTop,e=(O.phase==="reg"||O.phase==="po")&&O.game(pe()),n=wt.sub[wt.tab]||Bl[wt.tab]&&Bl[wt.tab][0][0],s=O.fired?"Choose a new job":e?"Play":O.phase==="reg"||O.phase==="po"?"Continue":O.phase==="draft"?O.dp>=O.dl.length?"Finish":"Draft":"Continue";he("#h").innerHTML=`<div class="hd"><div><h1>${Ut(O.name(pe()))}</h1><small>${Ut(yr(Le()))}. ${Ut(Oh())}</small></div><button class="b" data-a="go">${s}</button></div>${Bl[wt.tab]?`<div class="sub">${Bl[wt.tab].map(([a,o])=>`<button data-a="sub:${a}" class="${a===n?"on":""}">${o}</button>`).join("")}</div>`:""}`;let r=O.inbox.filter(a=>a.act&&!a.dn).length;he("#nv").innerHTML=p_.map(([a,o])=>`<button data-a="tab:${a}" class="${wt.tab===a?"on":""}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="${f_[a]}"/></svg>${o}${a==="home"&&r?` (${r})`:""}</button>`).join(""),he("#in").innerHTML=(kh[n||wt.tab]||kh.home)(),he("#mn").scrollTop=i?t:0}var Uh=i=>{let t=Xi[O.T[i].ab];return`<div class="crest" style="background:${t[2]};color:${fr(t[2])};border-color:${t[3]}">${O.ab(i)}</div>`},wa=i=>{let[t,e]=O.est(i);return t===e?`<span class="ov ${nf(t)}">${t}</span>`:`<span class="ov ${nf((t+e)/2)}" style="font-size:13px">${t}-${e}</span>`},wi=(i,t="",e="p")=>`<button class="li" data-a="${e}:${i.id}"><span class="pos">${i.pos}</span><span class="g"><b>${Ut(i.n)}</b>${i.inj?` <span class="bad sm">Out ${i.inj}w</span>`:""}<br><span class="dim sm">${t}</span></span>${wa(i)}</button>`,Ti=i=>i>=80?["Delighted","good"]:i>=62?["Happy","good"]:i>=45?["Fine",""]:i>=30?["Unsettled","mid"]:["Unhappy","bad"],ba=(i,t,e)=>`<div class="ch hs">${t.map(n=>`<button data-a="${i}:${n}" class="${n===e?"on":""}">${n||"All"}</button>`).join("")}</div>`,kh={home(){let i=pe(),t=Le(),e="",n=(O.phase==="reg"||O.phase==="po")&&O.game(i);if(O.fired&&(e+=`<div class="card"><h2>You've been dismissed</h2><p>The owner has lost patience. Choose a new team to carry on.</p><button class="b" data-a="go">See openings</button></div>`),n){let r=n.h===i?n.a:n.h,a=O.T[r];e+=`<div class="card"><div class="vs"><div>${Uh(n.a)}<div class="big">${Ut(O.name(n.a))}</div><span class="dim sm">${yr(O.T[n.a])}</span></div><div class="dim">${n.sb?"vs":"at"}</div><div>${Uh(n.h)}<div class="big">${Ut(O.name(n.h))}</div><span class="dim sm">${yr(O.T[n.h])}</span></div></div><p class="dim sm" style="text-align:center;margin:12px 0">They run ${Ut(a.tac.os)} on offense and ${Ut(a.tac.ds)} on defense.</p><div class="row"><button class="b" style="flex:1" data-a="play">Go to match</button><button class="b s" data-a="quick">Instant result</button></div></div>`}else["reg","po"].includes(O.phase)||(e+=`<div class="card"><h2>${Ut(Oh())}</h2><p>${{resign:"Re-sign players whose contracts are ending, restructure deals to free up cap space, or release anyone you no longer need.",fa:"Make offers under Recruit. Players choose at the end of the round.",predraft:"Finish scouting, trade picks and shortlist the players you want.",draft:"The draft is under way.",camp:`Set your roster for Week 1. You have ${t.pl.length} players and the limit is 69.`}[O.phase]}</p>${O.phase==="resign"?kh.exp():""}</div>`);let s=(r,a)=>`<div style="flex:1"><div class="row sp sm"><span>${r}</span><b>${Math.round(a)}</b></div><div class="bar"><i style="width:${a}%"></i></div></div>`;return e+=`<div class="card"><div class="row" style="gap:18px">${s("Owner",t.own)}${s("Team spirit",t.mor)}${s("Fans",t.fan)}</div><p class="dim sm" style="margin:10px 0 0">The owner wants you to ${Ut(O.goalT)}.</p></div>`,e+='<h2 style="margin:18px 0 4px">Inbox</h2>'+O.inbox.slice(0,25).map(r=>`<button class="li" data-a="msg:${r.id}"><span class="g"><b>${Ut(r.t)}</b>${r.act&&!r.dn?' <span class="mid sm">Needs a reply</span>':""}<br><span class="dim sm">${Ut(r.b)}</span></span></button>`).join(""),e+`<div class="row" style="margin-top:18px"><button class="b s" data-a="menu">Main menu</button><button class="b s" data-a="export:${xr}">Export save</button></div>`},exp(){let i=Le().pl.filter(t=>t.c.y<=1).sort((t,e)=>e.o-t.o);return i.length?i.slice(0,30).map(t=>wi(t,`Age ${t.ag}. Wants about ${Ve(O.demand(t,pe()).apy)}`)).join(""):'<p class="dim">Everyone is under contract.</p>'},pl(){let i=wt.f||"",t=Le().pl.filter(e=>!i||e.pos===i).sort((e,n)=>i?n.o-e.o:xn.indexOf(e.pos)-xn.indexOf(n.pos)||n.o-e.o);return ba("f",["",...xn],i)+`<p class="dim sm">${Le().pl.length} players. The limit during the season is 69.</p>`+t.map(e=>wi(e,`${e.ag} years old. ${e.lr?`Last match ${e.lr.toFixed(1)}. `:""}<span class="${Ti(e.mor)[1]}">${Ti(e.mor)[0]}</span>`)).join("")},dep(){let i={QB:1,RB:1,FB:1,WR:3,TE:1,OT:2,OG:2,C:1,EDGE:2,DT:2,LB:3,CB:3,S:2,K:1,P:1};return'<p class="dim sm">Tap the arrow to move a player up. Linemen and backs rotate as they tire.</p>'+xn.map(t=>{let e=Wi(Le(),t);return e.length?`<div class="card"><h3>${br[t]}</h3>${e.map((n,s)=>`<div class="li"><span class="pos">${s<i[t]?"Starter":"#"+(s+1)}</span><button class="g" data-a="p:${n.id}"><b>${Ut(n.n)}</b>${n.inj?` <span class="bad sm">Out ${n.inj}w</span>`:""}</button>${wa(n)}${s?`<button class="x" aria-label="Move ${Ut(n.n)} up" data-a="up:${n.id}">\u2191</button>`:'<span class="x"></span>'}</div>`).join("")}</div>`:""}).join("")+'<button class="b s" data-a="autodep">Reset to best available</button>'},cap(){let i=pe(),t=Le(),e=O.capUsed(i),n=[...t.pl].sort((a,o)=>Ze(o)-Ze(a)),s={};for(let a of t.pl)s[a.pos]=(s[a.pos]||0)+Ze(a);let r=Math.max(...Object.values(s));return`<div class="card"><h2 class="${O.room(i)<0?"bad":""}">${O.room(i)<0?Ve(-O.room(i))+" over the cap":Ve(O.room(i))+" in cap space"}</h2><p class="dim sm">Cap ${Ve(O.cap)}. Committed ${Ve(e)}, including ${Ve(t.dead)} for players no longer here.</p>${Object.entries(s).sort((a,o)=>o[1]-a[1]).map(([a,o])=>`<div class="row sm" style="margin:5px 0"><span style="width:44px">${a}</span><div class="bar" style="flex:1"><i style="width:${o/r*100}%"></i></div><span style="width:62px;text-align:right">${Ve(o)}</span></div>`).join("")}</div>`+n.map(a=>wi(a,`${Ve(Ze(a))} this year. ${a.c.y} year${a.c.y>1?"s":""} left`)).join("")},room(){let i=O.leaders(),t=Le(),e=[...t.pl].filter(n=>n.mor<45).sort((n,s)=>n.mor-s.mor);return`<div class="card"><h2>Team spirit: ${Ti(t.mor)[0].toLowerCase()}</h2><p class="dim sm">Results, playing time, contracts, promises and what you say all move morale. Leaders pull others with them.</p></div><div class="cols"><div class="card"><h3>Leaders</h3>${i.slice(0,5).map(n=>wi(n,`${Tr(n)}. <span class="${Ti(n.mor)[1]}">${Ti(n.mor)[0]}</span>`)).join("")}</div><div class="card"><h3>Unhappy players</h3>${e.length?e.slice(0,12).map(n=>wi(n,`${Tr(n)}. <span class="${Ti(n.mor)[1]}">${Ti(n.mor)[0]}</span>${n.prom?". You made him a promise":""}`)).join(""):'<p class="dim">Nobody right now.</p>'}</div></div>`},trn(){let i=Le().trn||"Balanced";return'<h2 style="margin-bottom:8px">Weekly focus</h2>'+[["Balanced","A bit of everything."],["Match preparation","A small lift in the next match."],["Player development","Players improve more over the offseason."],["Recovery","Injured players can come back sooner."]].map(([t,e])=>`<button class="li" data-a="trn:${t}"><span class="g"><b>${t}</b><br><span class="dim sm">${e}</span></span>${i===t?'<b class="good">Selected</b>':""}</button>`).join("")+'<h2 style="margin:20px 0 4px">Rising players</h2>'+Le().pl.filter(t=>t.pt-t.o>=5&&t.ag<27).sort((t,e)=>e.pt-t.pt).slice(0,12).map(t=>wi(t,`${t.ag} years old. Could reach the ${Math.floor(t.pt/5)*5}s`.replace(/(\d5)s/,"mid-$1s").replace(/mid-(\d)5s/,"mid-$10s"))).join("")},plan(){let i=Le().tac,t=(n,s,r,a)=>`<label for="s${n}"><b>${s}</b></label><input id="s${n}" type="range" min="0" max="100" value="${i[n]}" data-t="${n}"><div class="row sp dim sm" style="margin:-4px 0 12px"><span>${r}</span><span>${a}</span></div>`,e={"West Coast":"Short, timed throws to backs and receivers.",Spread:"Three receivers and space everywhere.","Air Raid":"Throw on almost every down.",Vertical:"Attack deep and make them cover the whole field.","Power run":"Two backs, pulling guards and play action.","Wide zone":"Stretch runs that set up boots.","4-3 Zone":"Four rushers and seven men watching the ball.","4-3 Man":"Match up and trust your corners.","3-4 Pressure":"Five on the line and frequent blitzes.","3-4 Zone":"Disguise who rushes and who drops.","Tampa 2":"Two deep safeties and a linebacker down the middle.","Nickel base":"Five defensive backs on most downs."};return`<div class="cols"><div class="card"><h2 style="margin-bottom:9px">Offense</h2><div class="ch">${Object.keys(Pn).map(n=>`<button data-a="os:${n}" class="${i.os===n?"on":""}">${n}</button>`).join("")}</div><p class="dim sm" style="margin:10px 0 14px">${e[i.os]}</p>${t("ps","Run or pass","Run","Pass")}${t("dp","Passing depth","Short","Deep")}${t("tp","Tempo","Milk the clock","Hurry up")}${t("ag","Fourth downs","Kick","Go for it")}</div><div class="card"><h2 style="margin-bottom:9px">Defense</h2><div class="ch">${Object.keys(wn).map(n=>`<button data-a="ds:${n}" class="${i.ds===n?"on":""}">${n}</button>`).join("")}</div><p class="dim sm" style="margin:10px 0 14px">${e[i.ds]}</p>${t("man","Coverage","Zone","Man")}${t("bl","Blitz","Rarely","Often")}${t("pr","Corners","Off","Press")}</div></div>`},roles(){let i={QB:1,RB:2,WR:3,TE:2,OT:2,OG:2,C:1,EDGE:2,DT:2,LB:3,CB:3,S:2};return'<p class="dim sm">A role changes what a player does on the field. Fit shows how well his attributes suit it.</p>'+Object.keys(i).map(t=>Wi(Le(),t).slice(0,i[t]).map(e=>{let n=Le().tac.roles[e.id]??0;return`<div class="li"><span class="pos">${t}</span><button class="g" data-a="p:${e.id}"><b>${Ut(e.n)}</b></button><select data-c="role:${e.id}" aria-label="Role for ${Ut(e.n)}" style="width:56%">${si[t].map((s,r)=>`<option value="${r}" ${r===n?"selected":""}>${s[0]}, fit ${Math.round(Vh(e,r))}</option>`).join("")}</select></div>`}).join("")).join("")},draft(){if(O.phase==="draft")return m_();let i=wt.df||"",t=O.cls.filter(e=>!i||e.pos===i).slice(0,wt.dn||60);return`<div class="card"><h2>${O.y+(["predraft","fa"].includes(O.phase)?0:1)} draft class</h2><p class="dim sm">Ratings are ranges until your scouts know a player. Shortlisted players get most of their time.</p><label class="sm" for="foc">Scouts focus on</label><select id="foc" data-c="focus">${[["","Everyone"],["QB","Quarterbacks"],["RB,FB","Running backs"],["WR,TE","Receivers"],["OT,OG,C","Offensive line"],["EDGE,DT","Pass rushers and tackles"],["LB","Linebackers"],["CB,S","Defensive backs"]].map(([e,n])=>`<option value="${e}" ${O.focus===e?"selected":""}>${n}</option>`).join("")}</select></div>`+ba("df",["",...xn],i)+t.map(Vl).join("")+(O.cls.length>t.length?'<button class="b s w" data-a="more">Show more</button>':"")+`<h2 style="margin:20px 0 6px">Your picks</h2><p>${O.picks.filter(e=>e.h===pe()).sort((e,n)=>e.y-n.y||e.r-n.r).map(e=>Ut(O.kn(e))).join("<br>")||"None."}</p>`},fa(){let i=wt.ff||"",t=O.FA.filter(e=>!i||e.pos===i).slice(0,70);return`<p>${Ve(O.room(pe()))} in cap space.</p>`+ba("ff",["",...xn],i)+(t.map(e=>wi(e,`${e.ag} years old. About ${Ve(O.demand(e,pe()).apy)}${e.bids?`. <span class="good">You offered ${Ve(e.bids.apy)}</span>`:""}`)).join("")||'<p class="dim">Nobody available here.</p>')},trade(){let i=wt.tr||(wt.tr={w:null,a:[],b:[],ka:[],kb:[]}),e=`<label class="sm" for="tw">Trade with</label><select id="tw" data-c="tw" style="margin-bottom:12px"><option value="">Choose a team</option>${O.T.map((h,u)=>u).filter(h=>h!==pe()).sort((h,u)=>O.name(h,1).localeCompare(O.name(u,1))).map(h=>`<option value="${h}" ${i.w===h?"selected":""}>${Ut(O.name(h,1))}</option>`).join("")}</select>`;if(i.w==null)return e+'<p class="dim">Pick a team, or open any player from another team and choose Trade for him.</p>';let n=h=>h.map(u=>O.P.get(u)).filter(Boolean),s=(h,u)=>O.picks.filter(d=>d.h===u&&h.includes(Ta(d))),r={p:n(i.a),k:s(i.ka,pe())},a={p:n(i.b),k:s(i.kb,i.w)},o=O.trade(pe(),i.w,r,a,1),l=(h,u,d,f)=>`<div class="card"><h3>${h}</h3>${u.p.map(g=>`<div class="li"><span class="pos">${g.pos}</span><span class="g"><b>${Ut(g.n)}</b><br><span class="dim sm">${g.ag} years old. ${Ve(Ze(g))} for ${g.c.y}y</span></span>${wa(g)}<button class="x" aria-label="Remove" data-a="trm:${f}:${g.id}">\xD7</button></div>`).join("")}${u.k.map(g=>`<div class="li"><span class="g"><b>${Ut(O.kn(g))}</b></span><button class="x" aria-label="Remove" data-a="trk:${f}:${Ta(g)}">\xD7</button></div>`).join("")}<button class="b s w" data-a="tadd:${f}" style="margin-top:8px">Add</button></div>`,c=Et(o.r*50,0,100);return e+`<div class="cols">${l("You send",r,pe(),"a")}${l(`${Ut(O.name(i.w))} send`,a,i.w,"b")}</div><div class="card"><div class="row sp"><b>${!r.p.length&&!r.k.length&&!a.p.length&&!a.k.length?"Build an offer":o.r>=1?"They would accept this":o.r>.85?"Close. Add a little more":o.r>.6?"They want more":"Not interested"}</b></div><div class="bar" style="margin:9px 0 12px"><i style="width:${c}%"></i></div>${o.why?`<p class="bad sm">${Ut(o.why)}</p>`:""}<button class="b w" data-a="tgo" ${o.r<1||o.why?"disabled":""}>Make the trade</button></div>`},short(){let i=O.short.map(t=>O.cls.find(e=>e.id===t)||O.P.get(t)).filter(Boolean);return i.length?i.map(t=>O.cls.includes(t)?Vl(t):wi(t,t.t>=0?Ut(O.name(t.t)):"Free agent")).join(""):'<p class="dim">Shortlist players from their profile. Your scouts will focus on them.</p>'},tab(){let i=Da(O.y);return`<div class="cols">${Object.keys(i).map(t=>`<div class="card"><h3>${t}</h3><table><tr><th>Team</th><th>W</th><th>L</th><th>T</th><th>PF</th><th>PA</th></tr>${O.standings(t).map(e=>{let n=O.T[e].rec;return`<tr class="${e===pe()?"me":""}"><td><button data-a="tm:${e}">${Ut(O.name(e))}</button></td>${n.map(s=>`<td>${s}</td>`).join("")}</tr>`}).join("")}</table></div>`).join("")}</div>`},sch(){let i=wt.sw||"My team",t=Math.max(...O.sch.map(r=>r.w)),e=wt.wk||Math.min(O.wk,t),n=r=>`<div class="li"><span class="pos">${r.po?"Playoff":"Wk "+r.w}</span><span class="g">${Ut(O.name(r.a))} ${r.sb?"vs":"at"} ${Ut(O.name(r.h))}</span><b class="nw">${r.hs==null?"":`${r.as}-${r.hs}${r.ot?" OT":""}`}</b></div>`,s=ba("sw",["My team","Every game"],i);return i==="My team"?s+O.sch.filter(r=>r.a===pe()||r.h===pe()).map(n).join(""):s+`<div class="row sp" style="margin-bottom:8px"><button class="b s" data-a="wk:${Math.max(1,e-1)}">Earlier</button><b>Week ${e}</b><button class="b s" data-a="wk:${Math.min(t,e+1)}">Later</button></div>`+O.sch.filter(r=>r.w===e).map(n).join("")},ld(){let i=O.T.flatMap(t=>t.pl).filter(t=>t.ss);return i.length?`<div class="cols">${[["Passing yards","py"],["Passing touchdowns","ptd"],["Rushing yards","ry"],["Receiving yards","rey"],["Tackles","tk"],["Sacks","sck"],["Interceptions","int"],["Field goals","fgm"]].map(([t,e])=>`<div class="card"><h3>${t}</h3>${i.filter(n=>n.ss[Ht[e]]>0).sort((n,s)=>s.ss[Ht[e]]-n.ss[Ht[e]]).slice(0,8).map(n=>`<button class="li" style="min-height:44px" data-a="p:${n.id}"><span class="pos">${O.ab(n.t)}</span><span class="g ${n.t===pe()?"good":""}"><b>${Ut(n.n)}</b></span><b>${+n.ss[Ht[e]].toFixed(1)}</b></button>`).join("")}</div>`).join("")}</div>`:'<p class="dim">Leaders appear once games have been played.</p>'},news(){return O.news.length?O.news.map(i=>`<div class="lg"><span class="dim sm">${i[0]}, week ${i[1]}</span><br>${Ut(i[2])}</div>`).join(""):'<p class="dim">Trades around the league show up here.</p>'},hist(){let i=O.aw||[];return`<div class="card"><h3>Champions</h3>${O.champs.length?O.champs.slice().reverse().map(t=>`<div class="lg">${t[0]}: <b>${Ut(wr(t[1],t[0]).join(" "))}</b> beat ${Ut(wr(t[2],t[0])[1])} ${t[3]}-${t[4]}</div>`).join(""):'<p class="dim">No season finished yet.</p>'}</div>${i.length?`<div class="card"><h3>Latest awards</h3>${i.map(t=>`<div class="lg">${Ut(t[0])}: <b>${Ut(O.P.get(t[1])?.n||"")}</b></div>`).join("")}</div>`:""}<div class="card"><h3>Your seasons</h3>${Le().hist.length?Le().hist.slice().reverse().map(t=>`<div class="lg">${t[0]}: ${t[1]}-${t[2]}${t[3]?"-"+t[3]:""}${t[4]?`. ${Ut(t[4])}`:""}</div>`).join(""):'<p class="dim">Your first season is still being written.</p>'}</div>`}},Ta=i=>`${i.y}-${i.r}-${i.o}`,Vl=i=>{let[t,e]=O.est(i,"pt");return`<button class="li" data-a="p:${i.id}"><span class="pos">${i.br}<br>${i.pos}</span><span class="g"><b>${Ut(i.n)}</b>${O.short.includes(i.id)?' <span class="good sm">Shortlisted</span>':""}<br><span class="dim sm">${O.col(i)?Ut(O.col(i))+". ":""}Ceiling ${t===e?t:t+"-"+e}</span></span>${wa(i)}</button>`};function m_(){let i=O.dl[O.dp],t=O.onClock(),e=wt.df||"",n=`<div class="card">${i?`<h2>Pick ${O.dp+1}, round ${i.r}</h2><p>${t?"You're on the clock.":`${Ut(O.name(i.h,1))} are picking.`}</p><div class="row wrap">${t?'<button class="b s" data-a="dauto">Pick for me</button>':'<button class="b" data-a="dnext">Next pick</button><button class="b s" data-a="dsim">To my pick</button>'}</div>`:'<h2>The draft is over</h2><p>Undrafted players are now free agents.</p><button class="b" data-a="go">Go to camp</button>'}</div>`,s=O.dl.map((r,a)=>[r,a]).filter(([r,a])=>a>=O.dp&&O.human(r.h)).slice(0,8);return n+=`<p class="dim sm">Your picks: ${s.map(([r,a])=>a+1).join(", ")||"none left"}</p>`,i&&(n+=ba("df",["",...xn],e)+O.cls.filter(r=>!e||r.pos===e).slice(0,40).map(r=>t?`<div class="row" style="gap:6px"><div style="flex:1">${Vl(r)}</div><button class="b" data-a="dpick:${r.id}">Draft</button></div>`:Vl(r)).join("")),n+='<h2 style="margin:18px 0 4px">Picks so far</h2>'+O.dn.slice().reverse().slice(0,60).map(r=>{let a=O.P.get(r[3]);return a?`<button class="li" data-a="p:${a.id}"><span class="pos">${r[0]}</span><span class="g ${O.human(r[2])?"good":""}"><b>${Ut(a.n)}</b><br><span class="dim sm">${Ut(O.name(r[2]))}, ${a.pos}</span></span></button>`:""}).join(""),n}var os=i=>{he("#sheet>div").innerHTML=i,he("#sheet>div").scrollTop=0,he("#sheet").classList.add("on")},Rn=()=>he("#sheet").classList.remove("on"),Es=(i,t="")=>`<div class="row sp"><div><h1>${i}</h1>${t}</div><button class="x" aria-label="Close" data-a="shut">\xD7</button></div>`,mn=i=>O.P.get(+i)||O.cls.find(t=>t.id===+i);function Gl(i){let t=mn(i);if(!t)return;wt.sel=t.id;let e=Bn(t),n=O.kno(t),s=t.t===pe(),r=O.cls.includes(t),a=y=>(n>=97,e[y]/5),o=n>=97?0:(1-n/100)*3.4,l=y=>{let m=Et(Math.round(e[y]/5),1,20),x=m,b=m>=16?"good":m>=12?"":m>=8?"mid":"bad";if(o>.6){let w=((t.id*31+y.charCodeAt(0)*7+y.charCodeAt(2))%7/7-.5)*o*1.2,T=Et(Math.round(m+w-o/2),1,20),R=Et(Math.round(m+w+o/2),1,20);x=T===R?T:T+"-"+R}return`<div><span>${Gh[y]}</span><b class="${b}">${x}</b></div>`},c=[...Wl[t.pos],"spd","acc","str","agi","sta"],[h,u]=O.est(t,"pt"),d=Es(Ut(t.n),`<span class="dim">${br[t.pos]}${t.t>=0?", "+Ut(O.name(t.t)):r?", draft prospect":", free agent"}${t.no&&t.t>=0?", #"+t.no:""}</span>`);d+=`<div class="row" style="margin:12px 0;gap:20px"><div>${wa(t).replace('class="ov','style="font-size:30px" class="ov')}<br><span class="dim sm">Rating</span></div><div class="sm">${t.ag} years old, ${Math.floor(t.h/12)}'${t.h%12}", ${t.w} lb<br>${O.col(t)?Ut(O.col(t))+"<br>":""}${t.dy?t.pkN||t.pk&&!r?`Drafted ${t.dy}, pick ${t.pkN||t.pk}`:r?`Ranked ${t.br} in the class`:`Undrafted, ${t.dy}`:""}</div></div>`,d+=`<p class="sm">${Cn[t.pos][t.ar%Cn[t.pos].length][0]}. ${t.ag<27||r?`Ceiling ${h===u?h:h+"-"+u}. `:""}${s?`${Tr(t)}, <span class="${Ti(t.mor)[1]}">${Ti(t.mor)[0].toLowerCase()}</span>.`:`Scouted ${Math.round(n)}%.`}</p><div class="card"><h3>Attributes</h3><div class="at">${c.map(l).join("")}</div></div>`;let f=[];if(s?f.push(["neg","Offer contract"],["talkto","Talk"],["shop","Trade him"],["restr","Restructure"],["cut","Release"]):r?f.push(["sl",O.short.includes(t.id)?"Remove from shortlist":"Shortlist"]):t.t>=0?f.push(["tfor","Trade for him"],["sl",O.short.includes(t.id)?"Remove from shortlist":"Shortlist"]):f.push(["neg",O.phase==="fa"?"Make an offer":"Sign"],["sl",O.short.includes(t.id)?"Remove from shortlist":"Shortlist"]),d+=`<div class="row wrap" style="margin-bottom:12px">${f.map(([y,m],x)=>`<button class="b ${x?"s":""}" data-a="${y}:${t.id}">${m}</button>`).join("")}</div>`,t.c){let y=O.cutCost(t);d+=`<div class="card"><h3>Contract</h3><p>${Ve(Ze(t))} against the cap this year, ${t.c.y} year${t.c.y>1?"s":""} left.</p>${s?`<p class="dim sm" style="margin:0">Releasing him leaves ${Ve(y.dead)} in dead money and ${y.save>=0?"saves "+Ve(y.save):"costs an extra "+Ve(-y.save)} this year.</p>`:""}</div>`}t.hon&&(d+=`<div class="card"><h3>Honors</h3>${t.hon.map(y=>`${y[0]} ${Ut(y[1])}`).join("<br>")}</div>`);let g=[...t.cs||[]];if(t.ss){let y=t.ss,m=x=>Math.round(y[Ht[x]]*2)/2;g.push([O.y,m("pa"),m("pc"),m("py"),m("ptd"),m("pi"),m("ra"),m("ry"),m("rtd"),m("rc"),m("rey"),m("retd"),m("tk"),0,m("sck")*2,m("int"),m("pd"),m("fgm"),m("fga")])}if(g.length){let y={QB:[["Cmp",2],["Att",1],["Yds",3],["TD",4],["Int",5],["Rush",7]],RB:[["Att",6],["Yds",7],["TD",8],["Rec",9],["Yds",10]],WR:[["Rec",9],["Yds",10],["TD",11]],K:[["FG",17],["Att",18]],D:[["Tkl",12],["Sack",14],["Int",15],["PD",16]]},m=y[t.pos]||(t.pos==="TE"?y.WR:t.pos==="FB"?y.RB:["EDGE","DT","LB","CB","S"].includes(t.pos)?y.D:null);m&&(d+=`<div class="card sc"><h3>Career</h3><table><tr><th>Season</th>${m.map(x=>`<th>${x[0]}</th>`).join("")}</tr>${g.slice().reverse().map(x=>`<tr><td>${x[0]}</td>${m.map(b=>{let w=x[b[1]]||0;return b[1]===14&&(w/=2),b[1]===12&&(w+=x[13]||0),`<td>${Math.round(w*10)/10}</td>`}).join("")}</tr>`).join("")}</table></div>`)}os(d)}function g_(i){let t=mn(i),e=O.demand(t,pe()),n=wt.of&&wt.of.id===t.id?wt.of:wt.of={id:t.id,apy:+e.apy.toFixed(2),yr:e.yr,gt:40},s=O.cap>150?.1:.05,r=+qn(O).toFixed(2);os(Es("Contract offer",`<span class="dim">${Ut(t.n)}, ${t.pos}, ${t.ag} years old</span>`)+`<p style="margin-top:12px">His agent is asking for about <b>${Ve(e.apy)}</b> a year for ${e.yr} year${e.yr>1?"s":""}. You have ${Ve(O.room(pe())+(t.t===pe()?Ze(t):0))} to work with.</p><div class="card"><label for="oa"><b>Per year</b> <span id="oav">${Ve(n.apy)}</span></label><input id="oa" type="range" min="${r}" max="${Math.max(e.apy*1.8,r*3).toFixed(2)}" step="${s/2}" value="${n.apy}" data-o="apy"><label for="oy"><b>Years</b> <span id="oyv">${n.yr}</span></label><input id="oy" type="range" min="1" max="6" value="${n.yr}" data-o="yr"><label for="og"><b>Guaranteed</b> <span id="ogv">${n.gt}%</span></label><input id="og" type="range" min="0" max="90" step="5" value="${n.gt}" data-o="gt"><p class="dim sm" style="margin:6px 0 0">Guarantees win players over, but leave dead money if you move on early.</p></div><p id="ot" role="status"></p><button class="b w" data-a="oput:${t.id}">Send offer</button>`)}function sf(i,t){let e=mn(i);os(Es("Talk to "+Ut(e.n),`<span class="dim">${Tr(e)}, ${Ti(e.mor)[0].toLowerCase()}</span>`)+(t?`<p style="margin-top:12px">${{contract:"\u201CI want to know my future is here. Can we get a deal done?\u201D",play:"\u201CI should be on the field more. What do I have to do?\u201D",losing:"\u201CI came here to win. Where is this going?\u201D"}[t]}</p>`:'<p style="margin-top:12px" class="dim">You can have one conversation with a player each week.</p>')+(t?[...t!=="losing"?[["promise",t==="contract"?"I'll get you a new deal.":"You'll play more. I promise."]]:[],["explain","Let me explain how I see it."],["firm","That's not up for discussion."]]:[["praise","You've been playing well."],["push","I need more from you."],["explain","I want you to know where you stand."]]).map(([n,s])=>`<button class="li" data-a="say:${e.id}:${t||""}:${n}"><span class="g"><b>\u201C${s}\u201D</b></span></button>`).join(""))}function rf(i){let t=i.at||0,e=i.qs[t];if(!e){i.dn=1,Rn(),ue(1);return}os(Es("Press conference",`<span class="dim">Question ${t+1} of ${i.qs.length}</span>`)+`<h2 style="margin:18px 0 8px">\u201C${Ut(e.q)}\u201D</h2>`+e.a.map((n,s)=>`<button class="li" data-a="ans:${i.id}:${s}"><span class="g"><b>${Ut(n[0])}</b></span></button>`).join(""))}function x_(i){let t=wt.tr,e=i==="a"?pe():t.w,n=i==="a"?t.a:t.b,s=i==="a"?t.ka:t.kb;os(Es(i==="a"?"Offer from your team":"Ask for")+`<h3 style="margin:12px 0 2px">Draft picks</h3>${O.picks.filter(r=>r.h===e&&!s.includes(Ta(r))).sort((r,a)=>r.y-a.y||r.r-a.r).map(r=>`<button class="li" style="min-height:44px" data-a="tk:${i}:${Ta(r)}"><span class="g"><b>${Ut(O.kn(r))}</b></span></button>`).join("")}<h3 style="margin:16px 0 2px">Players</h3>${[...O.T[e].pl].filter(r=>!n.includes(r.id)).sort((r,a)=>a.o-r.o).map(r=>wi(r,`${r.ag} years old. ${Ve(Ze(r))} for ${r.c.y}y`,"tp:"+i)).join("")}`)}function __(i){let t=O.T[i];os(Es(Ut(O.name(i,1)),`<span class="dim">${yr(t)}. ${Ut(t.coach||"")}</span>`)+`<p style="margin-top:10px">${Ut(t.tac.os)} offense, ${Ut(t.tac.ds)} defense. ${Ve(O.room(i))} in cap space.</p>`+[...t.pl].sort((e,n)=>xn.indexOf(e.pos)-xn.indexOf(n.pos)||n.o-e.o).map(e=>wi(e,`${e.ag} years old`)).join(""))}var Sa=0,af=async(i,t)=>{if(!Sa){Sa=1,os(`<h2>${i}</h2><div class="bar" style="margin:14px 0 8px"><i id="pb" style="width:4%"></i></div>`),await new Promise(e=>setTimeout(e,30));try{await t(e=>{let n=he("#pb");n&&(n.style.width=e*100+"%")})}catch(e){console.error(e),Ae("Something went wrong: "+e.message)}Sa=0,Rn(),ue()}},Fh=()=>af("Playing the other games",async i=>{await O.simOthers(i),await O.endWeek(),await $n()}),Hl={tab(i){wt.tab=i,ue()},sub(i){wt.sub[wt.tab]=i,ue()},f(i){wt.f=i,ue()},df(i){wt.df=i,wt.dn=60,ue(1)},ff(i){wt.ff=i,ue()},sw(i){wt.sw=i,ue()},wk(i){wt.wk=+i,ue(1)},more(){wt.dn=(wt.dn||60)+80,ue(1)},p(i){Gl(i)},shut:Rn,tm(i){__(+i)},team(i){on.ab=i,_r()},hist(i){on.hist=i,_r()},async newgame(){let i=he("[data-a=newgame]");i.disabled=1,i.textContent="Setting up the league",await new Promise(t=>setTimeout(t,30)),O=await new Us().create(on.y,on.ab,on.hist,Math.floor(Math.random()*4e9)),xr="s"+Date.now(),await $n(),zl()},async load(i){let t=await Th(i);if(!t)return Ae("That save could not be opened.");O=Us.load(t),xr=i,await $i(O.y),zl()},async delsave(i){if(wt.dl!==i)return wt.dl=i,Ae("Tap \xD7 again to delete this save for good.");await Yd(i),_r()},async export(i){O&&i===xr&&await $n();let t=await Th(i),e=await Sh(t),n=document.createElement("a"),s=new File([e],`sunday-manager-${Date.now()}.save`,{type:"application/octet-stream"});if(navigator.canShare?.({files:[s]})&&/iP|Android/.test(navigator.userAgent)){try{await navigator.share({files:[s]})}catch{}return}n.href=URL.createObjectURL(e),n.download=s.name,n.click()},import(){let i=document.createElement("input");i.type="file",i.onchange=async()=>{try{let t=await wh(i.files[0]);O=Us.load(t),xr="s"+Date.now(),await $n(),zl()}catch{Ae("That file isn't a Sunday Manager save.")}},i.click()},async menu(){await $n(),O=null,_r()},go(){if(O.fired)return y_();if(O.phase==="reg"||O.phase==="po")return O.game(pe())?Hl.play():Fh();if(O.phase==="draft"&&O.dp<O.dl.length)return wt.tab="rec",wt.sub.rec="draft",ue();if(O.phase==="camp"){let t=Le();if(t.pl.length>69)return Ae(`Release ${t.pl.length-69} more player${t.pl.length>70?"s":""} before Week 1.`);if(O.room(pe())<0)return Ae("You're over the salary cap. Release or restructure players first.")}let i=O.phase;af(i==="camp"?"Starting the season":"Moving on",async()=>{await O.advanceOff(),O.phase==="draft"||O.phase==="fa"||O.phase==="predraft"?(wt.tab="rec",wt.sub.rec=O.phase==="fa"?"fa":"draft"):wt.tab="home",await $n()})},play(){let i=O.game(pe());if(!i)return;O.room(pe())<-.01&&O.phase==="reg"&&O.wk;let t=O.mkGame(i);Ch(O,i,t,(e,n)=>{O.finish(n,e),Fh()})},quick(){let i=O.game(pe()),t=O.mkGame(i).run();O.finish(i,t),Ae(`${O.ab(i.a)} ${t.sc[1]}, ${O.ab(i.h)} ${t.sc[0]}`),Fh()},msg(i){let t=O.inbox.find(e=>e.id===+i);if(t){if(t.act&&!t.dn){if(t.a==="press")return rf(t);if(t.a==="talk")return!mn(t.p)||mn(t.p).t!==pe()?(t.dn=1,ue(1)):(wt.mt=t,sf(t.p,t.why));if(t.a==="trade")return t.dn=1,mn(t.p)?.t===pe()?(wt.tr={w:t.from,a:[t.p],b:[],ka:[],kb:t.k.map(n=>n.join("-"))},wt.tab="rec",wt.sub.rec="trade",ue()):Ae("That offer is no longer available.")}t.p&&mn(t.p)&&Gl(t.p)}},ans(i,t){let e=O.inbox.find(s=>s.id===+i),n=e.qs[e.at||0];O.answer(n,n.a[+t][1]),e.at=(e.at||0)+1,rf(e)},talkto(i){if(mn(i).tk===O.y*100+O.wk)return Ae("You already spoke this week.");sf(i)},say(i,t,e){let n=mn(i),s=O.talk(n,t,e);wt.mt&&(wt.mt.dn=1,wt.mt=null),Rn(),Ae(s),ue(1)},up(i){let t=mn(i),e=Le(),n=Wi(e,t.pos).map(r=>r.id),s=n.indexOf(t.id);[n[s-1],n[s]]=[n[s],n[s-1]],e.tac.depth[t.pos]=n,ue(1)},autodep(){Le().tac.depth={},ue(1)},trn(i){Le().trn=i,ue(1)},os(i){let t=Le().tac;t.os=i,t.ps=Pn[i].ps,t.dp=Pn[i].dp,ue(1)},ds(i){let t=Le().tac;t.ds=i,t.man=wn[i].man,t.bl=wn[i].bl||24,ue(1)},sl(i){i=+i,O.short=O.short.includes(i)?O.short.filter(t=>t!==i):[...O.short,i],Gl(i),ue(1)},neg(i){if(mn(i).cold)return Ae("His agent isn't taking calls right now.");wt.of=null,g_(i)},oput(i){let t=mn(i),e={apy:+wt.of.apy,yr:+wt.of.yr,gt:+wt.of.gt};if(O.phase==="fa"&&t.t<0)return e.apy>O.room(pe())?he("#ot").textContent="You don't have the cap space for that.":(t.bids=e,Rn(),Ae("Offer sent. He decides at the end of the round."),ue(1));if(t.t<0&&O.phase==="reg"&&Le().pl.length>=69)return he("#ot").textContent="Your roster is full. Release someone first.";let n=O.offer(t,pe(),e);n.ok?(O.sign(t,pe(),e),Rn(),Ae(`${t.n} signs for ${e.yr} year${e.yr>1?"s":""}.`),ue(1),$n()):(he("#ot").textContent=n.txt,n.end&&setTimeout(Rn,1200))},cut(i){let t=mn(i);if(wt.ct!==t.id)return wt.ct=t.id,Ae("Tap Release again to confirm.");O.cut(t),wt.ct=0,Rn(),Ae(`${t.n} has been released.`),ue(1)},restr(i){let t=mn(i);if(t.c.y<2)return Ae("He needs at least two years left to restructure.");let e=O.restructure(t);if(!e)return Ae("There's no salary left to convert.");Ae(`Saved ${Ve(e)} this year. It moves to later years.`),Gl(i),ue(1)},shop(i){wt.tr={w:wt.tr?.w??null,a:[+i],b:[],ka:[],kb:[]},Rn(),wt.tab="rec",wt.sub.rec="trade",ue()},tfor(i){let t=mn(i);wt.tr={w:t.t,a:[],b:[+i],ka:[],kb:[]},Rn(),wt.tab="rec",wt.sub.rec="trade",ue()},tadd(i){x_(i)},tp(i,t){(i==="a"?wt.tr.a:wt.tr.b).push(+t),Rn(),ue(1)},tk(i,t){(i==="a"?wt.tr.ka:wt.tr.kb).push(t),Rn(),ue(1)},trm(i,t){let e=i==="a"?"a":"b";wt.tr[e]=wt.tr[e].filter(n=>n!==+t),ue(1)},trk(i,t){let e=i==="a"?"ka":"kb";wt.tr[e]=wt.tr[e].filter(n=>n!==t),ue(1)},tgo(){let i=wt.tr,t=(n,s,r)=>({p:n.map(mn).filter(Boolean),k:O.picks.filter(a=>a.h===r&&s.includes(Ta(a)))}),e=O.trade(pe(),i.w,t(i.a,i.ka,pe()),t(i.b,i.kb,i.w));e.ok?(Ae("Trade completed."),wt.tr=null,$n()):Ae(e.why),ue()},dnext(){O.autoPick(),ue(1)},dsim(){for(;O.dp<O.dl.length&&!O.onClock();)O.autoPick();$n(),ue()},dauto(){O.autoPick(),ue()},dpick(i){let t=O.cls.find(e=>e.id===+i);t&&O.onClock()&&(O.draftPick(t),Ae(`You drafted ${t.n}.`),$n(),ue())},job(i){O.hum=[+i],O.fired=0,O.T[+i].own=60,O.know={},O.short=[],O.goal(),O.msg("New job",`Welcome to ${O.name(+i,1)}. The owner expects you to ${O.goalT}.`),Rn(),$n(),zl()}};function y_(){let i=O.standings().reverse().filter(t=>t!==pe()).slice(0,5);os(Es("Teams looking for a coach")+i.map(t=>`<button class="li" data-a="job:${t}">${Uh(t).replace("margin:0 auto 6px","margin:0")}<span class="g"><b>${Ut(O.name(t,1))}</b><br><span class="dim sm">${yr(O.T[t])}</span></span></button>`).join(""))}document.addEventListener("click",i=>{if(i.target.id==="sheet"&&!Sa)return Rn();let t=i.target.closest("[data-a]");if(!t||t.disabled)return;let[e,...n]=t.dataset.a.split(":");Hl[e]&&Promise.resolve(Hl[e](...n)).catch(s=>{console.error(s),Ae("Something went wrong: "+s.message)})});document.addEventListener("change",i=>{let t=i.target.dataset?.c;if(!t)return;let e=i.target.value,[n,s]=t.split(":");n==="year"?(on.y=+e,_r()):n==="focus"?O.focus=e:n==="tw"?(wt.tr={w:e===""?null:+e,a:wt.tr?.a||[],b:[],ka:wt.tr?.ka||[],kb:[]},ue(1)):n==="role"&&(Le().tac.roles[s]=+e)});document.addEventListener("input",i=>{let t=i.target.dataset||{};t.t&&O&&(Le().tac[t.t]=+i.target.value),t.o&&wt.of&&(wt.of[t.o]=+i.target.value,he("#oav").textContent=Ve(wt.of.apy),he("#oyv").textContent=wt.of.yr,he("#ogv").textContent=wt.of.gt+"%")});document.addEventListener("visibilitychange",()=>{document.hidden&&O&&!he("#m").classList.contains("on")&&!Sa&&$n()});(async()=>{try{let i=await(await fetch("eras.bin")).arrayBuffer();await Yh(i,async t=>new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text()),await _r(),navigator.storage?.persist?.()}catch(i){console.error(i),he("#app").innerHTML=`<div class="start"><div><h1>Sunday Manager</h1><p>The game data didn't load. Check your connection and open the page again. iOS 16.4 or later is needed.</p></div></div>`}"serviceWorker"in navigator&&(location.protocol==="https:"||location.hostname==="localhost")&&navigator.serviceWorker.register("sw.js")})();location.hash==="#test"&&(window.__sm={get W(){return O},A:Hl,M:Dh,U:wt,draw:ue,S:Ht});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

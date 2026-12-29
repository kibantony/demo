(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={people:{usual:1e5,min:1e3,max:13e4,step:1e3},seed:{usual:1987,min:0,max:999999,step:1},start:{usual:7.4,min:0,max:168,step:0},pigeons:{usual:4e3,min:0,max:2e4,step:100},squirrels:{usual:96,min:0,max:1e3,step:4},rats:{usual:1200,min:0,max:1e4,step:100},feeders:{usual:3,min:0,max:5,step:1},dogs:{usual:14,min:0,max:100,step:1},jobless:{usual:6,min:0,max:100,step:1},outgoing:{usual:50,min:0,max:100,step:1},sporty:{usual:42,min:0,max:100,step:1},parties:{usual:1,min:0,max:5,step:.5},controlled:{usual:55,min:0,max:100,step:1},hotheaded:{usual:35,min:0,max:100,step:1}},t=Object.keys(e),n=new Set([`start`,`parties`]),r=()=>Object.fromEntries(t.map(t=>[t,e[t].usual]));function i(t,r){let{usual:i,min:a,max:o}=e[t];return Number.isFinite(r)?Math.min(o,Math.max(a,n.has(t)?r:Math.round(r))):i}function a(e){let n=new URLSearchParams(e),a=r();for(let e of t){let t=n.get(e)?.trim();t&&(a[e]=i(e,Number(t)))}return a}function o(n,r){let i=new URLSearchParams(r);for(let r of t)n[r]===e[r].usual?i.delete(r):i.set(r,String(Math.round(n[r]*1e3)/1e3));let a=i.toString();return a?`?${a}`:``}var s,c,l,u,d,f,p,m;function h(e){s=e.people,c=e.dogs/100,l=e.pigeons,u=e.squirrels,d=e.rats,f=l+u+d,p=e.feeders,m=e.parties}h(r());var g=e=>e>=s,_=262144,v=4.2,y=3.2,b={SLEEP:0,WASH:1,EAT_HOME:2,RELAX:3,WORK:4,CAFE:5,RESTAURANT:6,BAR:7,PARTY:8,JOG:9,GYM:10,PARK:11,SHOP:12,STROLL:13,DOG:14,CYCLE:15,YOGA:16,BALL:17,PICNIC:18,READ:19,PLAY:20,CHESS:21,BROWSE:22,VISIT:23,HOBBY:24,WORKOUT:25,FEED:26,TABLE_TENNIS:27,FRISBEE:28,BOULES:29,MUSIC:30,CINEMA:31,CONCERT:32,MUSEUM:33,LIBRARY:34,MATCH:35,MARKET:36,FAIR:37,SIGHTS:38},x=new Set([b.JOG,b.STROLL,b.DOG,b.CYCLE]),S={HOME:0,OFFICE:1,CAFE:2,RESTAURANT:3,BAR:4,SHOP:5,GYM:6,SCHOOL:7,HOSPITAL:8,WORKSHOP:9,PARK:10,CINEMA:11,CONCERT_HALL:12,MUSEUM:13,LIBRARY:14,STADIUM:15,FAIR:16,SIGHT:17},C=e=>e===S.PARK||e>=S.STADIUM,w={CHESS:1,TABLE_TENNIS:2,BOULES:4,PITCH:8,PLAYGROUND:16},T={INSIDE:0,LEAVING:1,STREET:2,APPROACH:3,ENTERING:4},E={STAND:0,WALK:1,RUN:2,SIT:3,LIE:4,TALK:5,DRINK:6,EXERCISE:7,CYCLE:8,GROUND:9,YOGA:10,ARGUE:11,SHOVE:12,FIGHT:13,PADDLE:14,THROW:15,BOWL:16,SUN:17,CHEER:18,PHOTO:19},D={ONE_MORE:64,LIE_IN:65,SKIP_WORK:66,LEAVE_EARLY:67,SNAP:72,ARGUE:73,SHOVE:74,HIT:75,WALK_AWAY:80,APOLOGISE:81,COMFORT:82,STEP_IN:83,WORRY:88,REGRET:89,REPLAY:90,DAYDREAM:91,LOOK_FORWARD:92},O={BODY:0,ANGER:1,FEAR:2,SADNESS:3,JOY:4,STRESS:5,MEMORY:6,SOMEONE:7,DUTY:8,DRINK:9,TIRED:10,CONSCIENCE:11,BOREDOM:12},k={NONE:0,ACT:1,LATER:2,WANDER:3,CONTROL:4,DUTY:5,CONSCIENCE:6,FEAR:7},A={SNAP:1,ARGUE:2,SHOVE:3,FIGHT:4,APOLOGISE:5,COMFORT:6,STEP_IN:7},j={BUMPED:1,SNAPPED:2,ARGUED:3,SHOVED:4,HIT:5,APOLOGY:6,COMFORTED:7,SAW_FIGHT:8,GOOD_TALK:9,HELD_BACK:10,FOE_NEAR:11,I_SNAPPED:16,I_ARGUED:17,I_SHOVED:18,I_HIT:19,SKIPPED:20,HELPED:21},M={CONTROL:0,TEMPER:1,AGGRESSION:2,CONSCIENCE:3,WORRY:4},N={PECK:0,FLY:1,PERCH:2,CROWN:3,DOWN:4,UP:5,FORAGE:6,DIG:7,CARRY:8,BOLT:9,BEG:10,HIDDEN:11,SCURRY:12,SNIFF:13,RETURN:14,FLEE:15},P=[{verb:`Sleeping`,going:`Heading home to bed`,icon:`💤`,group:0},{verb:`Getting washed and dressed`,going:`Heading home to freshen up`,icon:`🚿`,group:2},{verb:`Eating at home`,going:`Heading home to eat`,icon:`🍳`,group:1},{verb:`Relaxing at home`,going:`Heading home`,icon:`🏠`,group:2},{verb:`Working`,listed:`At work or school`,going:`Going to work`,icon:`💼`,group:3},{verb:`Having coffee and a bite`,going:`Going to a café`,icon:`☕`,group:1},{verb:`Eating out`,going:`Going out to eat`,icon:`🍝`,group:1},{verb:`Out for drinks`,going:`Going to a bar`,icon:`🍺`,group:4},{verb:`At a house party`,going:`Going to a party`,icon:`🎉`,group:4},{verb:`Out jogging`,going:`Heading out for a jog`,icon:`🏃`,group:5},{verb:`Working out`,listed:`Working out at the gym`,going:`Going to the gym`,icon:`💪`,group:5},{verb:`Relaxing`,listed:`Relaxing in the park`,going:`Going to relax`,icon:`🌳`,group:6},{verb:`Buying groceries`,going:`Going to buy groceries`,icon:`🛒`,group:6},{verb:`Out for a walk`,going:`Heading out for a walk`,icon:`🚶`,group:6},{verb:`Walking the dog`,going:`Taking the dog out`,icon:`🐕`,group:6},{verb:`Out cycling`,going:`Heading out on the bike`,icon:`🚲`,group:5},{verb:`Doing yoga`,going:`Going to do yoga`,icon:`🧘`,group:5},{verb:`Playing football`,going:`Going to play football`,icon:`⚽`,group:5},{verb:`Having a picnic`,going:`Going to have a picnic`,icon:`🧺`,group:6},{verb:`Reading`,listed:`Reading in the park`,going:`Going to read`,icon:`📖`,group:6},{verb:`Playing tag`,going:`Going to play`,icon:`🛝`,group:6},{verb:`Playing chess`,going:`Going to play chess`,icon:`♟️`,group:6},{verb:`Shopping`,going:`Going shopping`,icon:`🛍️`,group:6},{verb:`Visiting a friend`,going:`Going to see a friend`,icon:`🫖`,group:4},{verb:`Busy with a hobby`,going:`Heading home to a hobby`,icon:`🎨`,group:2},{verb:`Working out at home`,going:`Heading home to work out`,icon:`🤸`,group:5},{verb:`Feeding the animals`,going:`Going to feed the animals`,icon:`🥜`,group:6},{verb:`Playing table tennis`,going:`Going to play table tennis`,icon:`🏓`,group:5},{verb:`Playing frisbee`,going:`Going to play frisbee`,icon:`🥏`,group:5},{verb:`Playing boules`,going:`Going to play boules`,icon:`🎳`,group:6},{verb:`Enjoying live music`,going:`Going to where the music is`,icon:`🎸`,group:6},{verb:`Watching a film`,going:`Going to the cinema`,icon:`🎬`,group:4},{verb:`Listening to a concert`,going:`Going to a concert`,icon:`🎤`,group:4},{verb:`Looking at the exhibits`,going:`Going to the museum`,icon:`🖼️`,group:6},{verb:`Reading`,listed:`Reading at the library`,going:`Going to the library`,icon:`📚`,group:6},{verb:`Watching the match`,going:`Going to the match`,icon:`🏟️`,group:4},{verb:`At the farmers’ market`,going:`Going to the farmers’ market`,icon:`🥕`,group:6},{verb:`At the street fair`,going:`Going to the street fair`,icon:`🎡`,group:6},{verb:`Seeing the sights`,going:`Going to see the sights`,icon:`📸`,group:6}],F=[{name:`Sleep`,color:`#338ced`},{name:`Food`,color:`#e76624`},{name:`Home`,color:`#00a888`},{name:`Work & school`,color:`#d28e05`},{name:`Social life`,color:`#e24d8b`},{name:`Exercise`,color:`#0aac23`},{name:`Out & about`,color:`#9887ef`}],I=[`home`,`office`,`café`,`restaurant`,`bar`,`shop`,`gym`,`school`,`hospital`,`workshop`,`park`,`cinema`,`concert hall`,`museum`,`library`,`stadium`,`street fair`,`sight`];function ee(){let e=[`const POPULATION = ${s}u;`,`const FRIEND_SLOTS = 8u;`,`const NEAR_VENUES = 8u;`,`const CELL_SIZE = ${3 .toFixed(1)};`,`const HASH_SIZE = ${_}u;`,`const ACTIVITY_COUNT = 39u;`,`const PLACE_KIND_COUNT = 18u;`,`const DOG_OWNERS = ${c.toFixed(4)};`,`const DOG_MIN_AGE = 12u;`,`const PIGEONS = ${l}u;`,`const SQUIRRELS = ${u}u;`,`const RATS = ${d}u;`,`const ANIMALS = ${f}u;`,`const FEEDERS = ${p}u;`,`const PARTIES = ${m.toFixed(4)};`,`const GROUND_FLOOR_H = ${v.toFixed(2)};`,`const FLOOR_H = ${y.toFixed(2)};`];for(let[t,n]of Object.entries(b))e.push(`const ACT_${t} = ${n}u;`);for(let[t,n]of Object.entries(S))e.push(`const KIND_${t} = ${n}u;`);for(let[t,n]of Object.entries(T))e.push(`const MODE_${t} = ${n}u;`);for(let[t,n]of Object.entries(E))e.push(`const POSE_${t} = ${n}u;`);for(let[t,n]of Object.entries(N))e.push(`const DO_${t} = ${n}u;`);for(let[t,n]of Object.entries({THINK:D,FROM:O,VERDICT:k,DEED:A,EVENT:j,TRAIT:M,HAS:w}))for(let[r,i]of Object.entries(n))e.push(`const ${t}_${r} = ${i}u;`);return e.push(`const ACTIVITY_COLOR = array<vec3f, 39>(${P.map(e=>function(e){return`vec3f(${[1,3,5].map(t=>{let n=parseInt(e.slice(t,t+2),16)/255;return(n<=.04045?n/12.92:((n+.055)/1.055)**2.4).toFixed(4)}).join(`, `)})`}(F[e.group].color)).join(`, `)});`),e.join(`
`)+`
`}var te=class{s;constructor(e){this.s=e>>>0}next(){let e=this.s=this.s+0x6d2b79f5>>>0;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e){return Math.floor(this.next()*e)}chance(e){return this.next()<e}pick(e){return e[this.int(e.length)]}weighted(e){let t=this.next()*e.reduce((e,t)=>e+t,0);for(let n=0;n<e.length;n++)if((t-=e[n])<0)return n;return e.length-1}gauss(){return Math.sqrt(-2*Math.log(1-this.next()))*Math.cos(2*Math.PI*this.next())}shuffle(e){for(let t=e.length-1;t>0;t--){let n=this.int(t+1),r=e[t];e[t]=e[n],e[n]=r}return e}};function L(e){let t=Math.imul(e^e>>>16,0x7feb352d)>>>0;return((t=Math.imul(t^t>>>15,0x846ca68b)>>>0)^t>>>16)>>>0}function R(e){return L(e>>>0)/4294967296}function ne(e,t){return R((Math.imul(e,0x9e3779b1)^L(t+0x51ed270b>>>0))>>>0)}var z=S,B=(e,t,n,r,i,a)=>({title:e,kind:t,start:n,len:r,days:i,share:a}),re=[B(`Retired`,-1,0,0,0,0),B(`Between jobs`,-1,0,0,0,0),B(`Freelancer`,-1,10,6,31,0),B(`Pupil`,z.SCHOOL,8,6.5,31,0),B(`Barista`,z.CAFE,6.5,8,127,3),B(`Pastry chef`,z.CAFE,5,8,62,1),B(`Café waiter`,z.CAFE,11,8,124,2),B(`Line cook`,z.RESTAURANT,10,8,62,2),B(`Chef`,z.RESTAURANT,14,9,62,1),B(`Waiter`,z.RESTAURANT,11,7,124,2),B(`Evening waiter`,z.RESTAURANT,16,7,127,2),B(`Dishwasher`,z.RESTAURANT,16.5,7,124,1),B(`Bartender`,z.BAR,17,8.5,124,3),B(`Sommelier`,z.BAR,18,7,62,1),B(`Bouncer`,z.BAR,19,7,124,1),B(`Bar pianist`,z.BAR,19,5,124,1),B(`Shop assistant`,z.SHOP,9,8,62,3),B(`Shopkeeper`,z.SHOP,8.5,9.5,31,1),B(`Florist`,z.SHOP,8,8,62,1),B(`Bookseller`,z.SHOP,10,9,62,1),B(`Butcher`,z.SHOP,7,8,31,1),B(`Optician`,z.SHOP,9,8,31,1),B(`Hairdresser`,z.SHOP,10,8,62,1),B(`Personal trainer`,z.GYM,6.5,8,31,2),B(`Yoga teacher`,z.GYM,14,7,31,1),B(`Teacher`,z.SCHOOL,7.6,8,31,8),B(`Head teacher`,z.SCHOOL,7.2,9,31,1),B(`School caretaker`,z.SCHOOL,6.5,8,31,1),B(`Nurse`,z.HOSPITAL,6.5,9,127,5),B(`Late-shift nurse`,z.HOSPITAL,14,9,127,3),B(`Night nurse`,z.HOSPITAL,22,9,127,2),B(`Doctor`,z.HOSPITAL,7.5,10,31,3),B(`Surgeon`,z.HOSPITAL,7,10,31,1),B(`Paramedic`,z.HOSPITAL,20,10,127,1),B(`Radiographer`,z.HOSPITAL,8,8,31,1),B(`Machinist`,z.WORKSHOP,6,8,31,3),B(`Welder`,z.WORKSHOP,6,8,31,2),B(`Cabinetmaker`,z.WORKSHOP,7,8.5,31,2),B(`Night-shift operator`,z.WORKSHOP,22,8,31,2),B(`Brewer`,z.WORKSHOP,7,8,31,1),B(`Printer`,z.WORKSHOP,14,8,31,1),B(`Accountant`,z.OFFICE,8.5,8.5,31,4),B(`Software developer`,z.OFFICE,9.8,8,31,5),B(`Architect`,z.OFFICE,9,9.5,31,2),B(`Lawyer`,z.OFFICE,8.5,10.5,31,3),B(`Paralegal`,z.OFFICE,8.5,8.5,31,2),B(`Graphic designer`,z.OFFICE,9.5,8,31,2),B(`Journalist`,z.OFFICE,10,9,31,2),B(`Civil servant`,z.OFFICE,7.5,8,31,5),B(`Translator`,z.OFFICE,9,7,31,1),B(`Insurance broker`,z.OFFICE,8.5,8.5,31,2),B(`Call-centre agent`,z.OFFICE,12,8,127,2),B(`Office cleaner`,z.OFFICE,18,6,31,2),B(`Night watch`,z.OFFICE,22,8,31,1),B(`Researcher`,z.OFFICE,9.5,8.5,31,2),B(`Recruiter`,z.OFFICE,9,8,31,1),B(`Product manager`,z.OFFICE,9.2,9,31,2),B(`Projectionist`,z.CINEMA,13.5,9.5,127,1),B(`Usher`,z.CINEMA,15.5,7.5,124,2),B(`Sound engineer`,z.CONCERT_HALL,15,8,124,1),B(`Cloakroom attendant`,z.CONCERT_HALL,16,7,124,1),B(`Museum guard`,z.MUSEUM,9.5,8.7,62,3),B(`Curator`,z.MUSEUM,9,8,62,1),B(`Librarian`,z.LIBRARY,8.7,8,62,2),B(`Library assistant`,z.LIBRARY,12,8.2,31,1),B(`Groundskeeper`,z.STADIUM,8,8,62,1)],V=e=>[-e[1],e[0]],H=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),U=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n],W=(e,t)=>{let n=H(e,t)||1;return[(t[0]-e[0])/n,(t[1]-e[1])/n]};function G(e){let t=0;for(let n=0;n<e.length;n++){let r=e[n],i=e[(n+1)%e.length];t+=r[0]*i[1]-i[0]*r[1]}return t/2}function ie(e){return e.reduce((t,n,r)=>t+H(n,e[(r+1)%e.length]),0)}function K(e){let t=G(e);if(Math.abs(t)<.001)return[e.reduce((e,t)=>e+t[0],0)/e.length,e.reduce((e,t)=>e+t[1],0)/e.length];let[n,r]=e[0],i=0,a=0;for(let t=0;t<e.length;t++){let o=e[t],s=e[(t+1)%e.length],c=(o[0]-n)*(s[1]-r)-(s[0]-n)*(o[1]-r);i+=(o[0]+s[0]-2*n)*c,a+=(o[1]+s[1]-2*r)*c}return[n+i/(6*t),r+a/(6*t)]}function ae(e,t,n){let r=n[0]-t[0],i=n[1]-t[1],a=Math.min(1,Math.max(0,((e[0]-t[0])*r+(e[1]-t[1])*i)/(r*r+i*i||1)));return Math.sqrt((t[0]+r*a-e[0])**2+(t[1]+i*a-e[1])**2)}function oe(e,t){let[n,r]=t,i=!1,a=1/0;for(let t=0,o=e.length-1;t<e.length;o=t++){let s=e[t][0],c=e[t][1],l=e[o][0]-s,u=e[o][1]-c;c>r!=c+u>r&&n<l*(r-c)/u+s&&(i=!i);let d=l*l+u*u,f=d>0?Math.min(1,Math.max(0,((n-s)*l+(r-c)*u)/d)):0,p=s+l*f-n,m=c+u*f-r;a=Math.min(a,p*p+m*m)}return i?Math.sqrt(a):-Math.sqrt(a)}function se(e){let t=Math.min(...e.map(e=>e[0])),n=Math.max(...e.map(e=>e[0])),r=Math.min(...e.map(e=>e[1])),i=Math.max(...e.map(e=>e[1])),a=K(e),o=oe(e,a),s=Math.max(n-t,i-r)/8;for(let s=0;s<=8;s++)for(let c=0;c<=8;c++){let l=[t+(n-t)*s/8,r+(i-r)*c/8],u=oe(e,l);u>o&&(o=u,a=l)}for(;s>.4;s*=.6)for(let t=0;t<8;t++){let n=[a[0]+Math.cos(t*.785)*s,a[1]+Math.sin(t*.785)*s],r=oe(e,n);r>o&&(o=r,a=n)}return{at:a,r:o}}function ce(e){let t=1/0,n={u:[1,0],u0:0,u1:0,v0:0,v1:0};for(let r=0;r<e.length;r++){let i=W(e[r],e[(r+1)%e.length]),a=t=>{let n=e.map(e=>e[0]*t[0]+e[1]*t[1]);return[Math.min(...n),Math.max(...n)]},o=a(i),s=a(V(i)),c=(o[1]-o[0])*(s[1]-s[0]);c>=t||(t=c,s[1]-s[0]>o[1]-o[0]&&(i=V(i),[o,s]=[s,a(V(i))]),n={u:i,u0:o[0],u1:o[1],v0:s[0],v1:s[1]})}return n}function le(e){let{at:t}=se(e),n={at:t,axis:[1,0],hx:1,hz:1};for(let r=0;r<e.length;r++){if(H(e[r],e[(r+1)%e.length])<1)continue;let i=W(e[r],e[(r+1)%e.length]),a=V(i),o=(n,r)=>[[-1,-1],[1,-1],[1,1],[-1,1]].every(([o,s])=>oe(e,[t[0]+i[0]*n*o+a[0]*r*s,t[1]+i[1]*n*o+a[1]*r*s])>0),s=1,c=1;for(let e=!0,t=!0;e||t;)e&&(o(s+1,c)?s++:e=!1),t&&(o(s,c+1)?c++:t=!1);Math.min(s,c)*3+Math.max(s,c)>Math.min(n.hx,n.hz)*3+Math.max(n.hx,n.hz)&&(n={at:t,axis:i,hx:s,hz:c})}return n}function ue(e,t,n,r){let i=t[0]-e[0],a=t[1]-e[1],o=r[0]-n[0],s=r[1]-n[1],c=i*s-a*o;return Math.abs(c)<1e-9?null:{t:((n[0]-e[0])*s-(n[1]-e[1])*o)/c,s:((n[0]-e[0])*a-(n[1]-e[1])*i)/c}}var q={DOWNTOWN:0,OLD_TOWN:1,INNER:2,OUTER:3,PARK:4},de=13,et=7,tt=8,nt=18,rt=1265,it=6e3,at=27,ot={[q.DOWNTOWN]:{area:7600,stray:.05,half:6.5},[q.OLD_TOWN]:{area:4700,stray:.2,half:4.4},[q.INNER]:{area:8200,stray:.07,half:6},[q.OUTER]:{area:9800,stray:.09,half:6},[q.PARK]:{area:10500,stray:.03,half:6}},st=class e{points=[];faces=[];owner=new Map;half=new Map;static key(e,t){return e*65536+t}faceAt(t,n){return this.owner.get(e.key(t,n))??-1}halfWidth(t,n){return this.half.get(e.key(Math.min(t,n),Math.max(t,n)))??6}setHalf(t,n,r){this.half.set(e.key(Math.min(t,n),Math.max(t,n)),r)}poly(e){return this.faces[e].map(e=>this.points[e])}add(e){return this.points.push(e)-1}addFace(e){let t=this.faces.push(e)-1;return this.claim(t),t}claim(t){let n=this.faces[t];n.forEach((r,i)=>this.owner.set(e.key(r,n[(i+1)%n.length]),t))}cornerOn(t,n,r,i=at){let a=H(r,this.points[t]),o=H(r,this.points[n]);if(Math.min(a,o)<i)return a<o?t:n;let s=this.add(r),c=this.halfWidth(t,n);for(let[r,i]of[[t,n],[n,t]]){let t=this.faceAt(r,i);if(t<0)continue;this.owner.delete(e.key(r,i));let n=this.faces[t];n.splice(n.indexOf(r)+1,0,s),this.claim(t)}return this.setHalf(t,s,c),this.setHalf(s,n,c),s}cut(e,t,n){let r=this.faces[e],i=r.indexOf(t[0]),a=r.indexOf(t[t.length-1]),o=(e,t)=>{let n=[r[e]];for(;e!==t;)e=(e+1)%r.length,n.push(r[e]);return n},s=t.slice(1,-1);this.faces[e]=[...o(i,a),...[...s].reverse()],this.claim(e);for(let e=1;e<t.length;e++)this.setHalf(t[e-1],t[e],n);return this.addFace([...o(a,i),...s])}cornerNear(e){let t=1/0,n=[0,0];this.eachEdge((r,i)=>{let a=ae(e,this.points[r],this.points[i]);a<t&&(t=a,n=[r,i])});let[r,i]=n,a=this.points[r],o=W(a,this.points[i]),s=(e[0]-a[0])*o[0]+(e[1]-a[1])*o[1];return this.cornerOn(r,i,[a[0]+o[0]*s,a[1]+o[1]*s])}eachEdge(e){for(let t of this.faces)for(let n=0;n<t.length;n++){let r=t[n],i=t[(n+1)%t.length];(r<i||this.faceAt(i,r)<0)&&e(r,i)}}road(e,t,n){let r=[e],i=this.points[e];for(let e of t)for(let t=0;t<40;t++){let t={t:1/0,a:0,b:0};if(this.eachEdge((n,a)=>{if(n===r[0]||a===r[0])return;let o=ue(i,e,this.points[n],this.points[a]);o&&o.t>1e-4&&o.t<=1&&o.s>=0&&o.s<=1&&o.t<t.t&&(t={t:o.t,a:n,b:a})}),t.t>1){if(H(this.points[r[r.length-1]],e)<at)break;r.push(this.add(e)),i=e;break}let a=this.cornerOn(t.a,t.b,U(i,e,t.t));for(;r.length>1&&H(this.points[r[r.length-1]],this.points[a])<at;)r.pop();let o=U(this.points[r[r.length-1]],this.points[a],.5),s=this.faces.findIndex((e,t)=>e.includes(r[0])&&e.includes(a)&&oe(this.poly(t),o)>0);s>=0&&a!==r[0]&&this.cut(s,[...r,a],n),r=[a],i=this.points[a]}}};function ct(e){let t=new st,n=()=>e.range(0,Math.PI*2),[r,i,a,o,s]=[n(),n(),n(),n(),n()],c=e=>{let t=Math.abs(e)<1400?e:Math.sign(e)*(1400+(Math.abs(e)-1400)*.3);return[-150+78*Math.sin(t/340+r)+30*Math.sin(t/150+i),e]},l=(e,t)=>{let n=V(W(c(e-5),c(e+5))),r=c(e);return[r[0]-n[0]*nt*t,r[1]-n[1]*nt*t]},u=e=>rt*(1+.06*Math.sin(2*e+a)+.045*Math.sin(3*e+o)+.025*Math.sin(5*e+s)),d=[c(0)[0]+240,0],f=e=>Math.hypot(e[0],e[1])<u(Math.atan2(e[1],e[0])),p=[-1010,-770,-500,-245,5,255,505,775,1015].map(t=>t+e.range(-22,22)),m=0,h=0;for(;f(c(m));)m-=5;for(;f(c(h));)h+=5;let g=[m];for(let e of[...p,h]){let t=g[g.length-1],n=Math.max(1,Math.round((e-t)/85));for(let r=1;r<=n;r++)g.push(t+(e-t)*r/n)}let _=e=>g.map(n=>t.add(l(n,e))),v=_(-1),y=_(1),b=(e,n,r)=>{let i=Math.atan2(t.points[e][1],t.points[e][0]),a=Math.atan2(t.points[n][1],t.points[n][0])-i;a*r<0&&(a+=r*Math.PI*2);let o=Math.round(Math.abs(a)*rt/88);return Array.from({length:o-1},(e,n)=>{let r=i+a*(n+1)/o;return t.add([Math.cos(r)*u(r),Math.sin(r)*u(r)])})},x=g.length-1,S=b(y[0],y[x],1),C=b(v[x],v[0],1);t.addFace([y[0],...S,y[x],...y.slice(1,x).reverse()]),t.addFace([...v,...C]);for(let e of[0,1]){let n=t.faces[e];n.forEach((e,r)=>t.setHalf(e,n[(r+1)%n.length],et))}for(let e of[v,y])for(let n=0;n<x;n++)t.setHalf(e[n],e[n+1],tt);let w=p.map(e=>g.indexOf(e)),T=w.map(e=>v[e]),E=w.map(e=>y[e]),D=(e,r,i,a)=>{let o=e=>[Math.atan2(t.points[e][1]-d[1],t.points[e][0]-d[0]),H(t.points[e],d)],[s,c]=o(e),[l,u]=o(r),f=l-s;f*a<0&&(f+=a*Math.PI*2);let p=n(),m=Math.round(Math.abs(f)*i/85),h=[];for(let e=1;e<m;e++){let t=Math.abs(f)*e/m,n=Math.abs(f)-t,r=s+f*e/m,a=i*(1+.05*Math.sin(r*3+p))+(c-i)*Math.exp(-t/.32)+(u-i)*Math.exp(-n/.32);h.push([d[0]+Math.cos(r)*a,d[1]+Math.sin(r)*a])}let g=(e,n)=>{let r=w.find(t=>v[t]===e||y[t]===e),i=W(t.points[v[r]===e?y[r]:v[r]],t.points[e]);return[t.points[e][0]+i[0]*n,t.points[e][1]+i[1]*n]},[_,b]=[g(e,62),g(r,62)],x=h.filter(n=>[_,b,t.points[e],t.points[r]].every(e=>H(n,e)>60));t.road(e,[_,...x,b,g(r,-9)],de)},O=(e,t,r=18)=>{let i=[],a=e,o=n();for(let e of t){let t=Math.max(1,Math.round(H(a,e)/85)),n=V(W(a,e));for(let s=1;s<=t;s++){let c=U(a,e,s/t),l=s===t?0:Math.sin(o+s*.7)*r*Math.sin(s/t*Math.PI);i.push([c[0]+n[0]*l,c[1]+n[1]*l])}a=e,o+=1.7}return i},k=(e,t)=>{let n=e*Math.PI/180;return[d[0]+Math.cos(n)*t,d[1]+Math.sin(n)*t]},A=rt*1.6;D(E[2],E[6],500,1),D(T[2],T[6],640,-1),D(E[1],E[7],835,1),D(T[1],T[7],930,-1);let j=()=>e.range(-4,4),M=(e,n,r=de)=>t.road(e,O(t.points[e],n),r);M(E[4],[d,k(3+j(),500),k(8+j(),A)]),M(E[3],[k(-62,220),k(-34+j(),500),k(-30+j(),A)]),M(E[5],[k(62,220),k(37+j(),500),k(41+j(),A)]),M(T[4],[k(181+j(),640),k(184+j(),A)]),M(T[3],[k(203+j(),640),k(208+j(),A)]),M(T[5],[k(158+j(),640),k(153+j(),A)]),M(t.cornerNear(k(-84+j(),1190)),[k(-86,500),k(-88,160),k(30,9),k(91,160),k(87,500),k(84+j(),A)]);for(let[e,n]of[[-60,500],[62,500],[-9,835],[23,835],[132,930],[228,930],[-46,835],[74,835]])M(t.cornerNear(k(e+j(),n)),[k(e+j(),A)],n>800?8:de);for(let[e,n]of[[E[0],1],[E[8],1],[T[0],-1],[T[8],-1]])M(e,[[t.points[e][0]+n*1500,t.points[e][1]*.93]],8);let N=t.faces.map((e,n)=>{let r=se(t.poly(n)).at,i=H(r,d);return r[0]<c(r[1])[0]?i<690?q.OLD_TOWN:i<930?q.INNER:q.OUTER:i<540?q.DOWNTOWN:i<835?q.INNER:q.OUTER}),P=k(-46,660),F=-1;N.forEach((e,n)=>{e===q.INNER&&oe(t.poly(n),P)>0&&(F=n)}),F>=0&&(N[F]=q.PARK);let I=t.faces.map((e,t)=>t);for(;I.length;){let n=I.pop(),r=lt(t,n,ot[N[n]],e);r<0||(N[r]=N[n],I.push(n,r))}t.faces.forEach((e,n)=>e.forEach((r,i)=>{let a=e[(i+1)%e.length],o=t.faceAt(a,r);N[n]===q.PARK&&o>=0&&N[o]===q.PARK&&t.setHalf(r,a,3.2)}));let[ee,te,L]=[n(),n(),n()],R=([e,t])=>{let n=Math.min(1,Math.max(0,(2200-Math.abs(t))/800));return[e+n*(17*Math.sin(t/175+ee)+9*Math.sin((e+t)/110+te)),t+n*(17*Math.sin(e/165+L)+9*Math.sin((e-t)/120+ee))]},ne=(e,n)=>{let r=[];for(let t=-6e3;t<m-40;t+=60)r.push(R(l(t,e)));for(let e of n)r.push(R(t.points[e]));for(let t=h+60;t<=it;t+=60)r.push(R(l(t,e)));return r},z=(e,n)=>{let r=new Map;for(let e of t.faces)e.forEach((n,i)=>{let a=e[(i+1)%e.length];t.faceAt(a,n)<0&&r.set(n,a)});let i=[e];for(let t=e;t!==n;)i.push(t=r.get(t));return i},B={west:ne(-1,z(v[0],v[x])),east:ne(1,z(y[x],y[0]).reverse())};return t.points=t.points.map(R),{points:t.points,faces:t.faces.map((e,t)=>({loop:e,fabric:N[t]})),faceAt:(e,n)=>t.faceAt(e,n),halfWidth:(e,n)=>t.halfWidth(e,n),bridges:w.map((e,t)=>({west:T[t],east:E[t]})),banks:B,center:R(d)}}function lt(e,t,n,r){let i=e.poly(t),a=e.faces[t],o=G(i),s=n.area*r.range(.8,1.25);if(o<s*1.4)return-1;let c=ce(i),l=c.u1-c.u0,u=i.length,d=0,f=null;for(let e=0;e<16;e++){let t=.5+r.range(-.1,.1)*(1+e/6),a=r.gauss()*n.stray*(1+e/8),s=e%3==2&&l<1.35*(c.v1-c.v0),p=s?V(c.u):c.u,m=s?c.v0+(c.v1-c.v0)*t:c.u0+l*t,h=s?(c.u0+c.u1)/2:(c.v0+c.v1)/2,g=[p[0]*m+V(p)[0]*h*(s?-1:1),p[1]*m+V(p)[1]*h*(s?-1:1)],_=Math.atan2(V(p)[1],V(p)[0])+a,v=[Math.cos(_),Math.sin(_)],y=[];for(let e=0;e<u;e++){let t=ue(g,[g[0]+v[0],g[1]+v[1]],i[e],i[(e+1)%u]);t&&t.s>=0&&t.s<1&&y.push({t:t.t,edge:e})}y.sort((e,t)=>e.t-t.t);let b=-1;for(let e=0;e+1<y.length;e+=2)(b<0||y[e+1].t-y[e].t>y[b+1].t-y[b].t)&&(b=e);if(b<0)continue;let x=e=>{let t=[g[0]+v[0]*e.t,g[1]+v[1]*e.t],n=i[e.edge],r=i[(e.edge+1)%u];if(Math.min(H(t,n),H(t,r))>=at)return{edge:e.edge,at:t,corner:-1};let a=H(t,n)<H(t,r)?e.edge:(e.edge+1)%u;return{edge:e.edge,at:i[a],corner:a}},S=x(y[b]),C=x(y[b+1]),w=(e,t)=>{let n=[e.at],r=e.corner>=0?e.corner+1:e.edge+1,a=t.corner>=0?t.corner:(t.edge+1)%u;for(let e=r%u,t=0;e!==a&&t<u;e=(e+1)%u,t++)n.push(i[e]);return n.push(t.at),n};if(H(S.at,C.at)<at)continue;let T=[w(S,C),w(C,S)],E=1;for(let e of T){if(e.length<3){E=0;break}let t=G(e),n=4*Math.PI*t/ie(e)**2;E*=Math.max(0,Math.min(n,.72))*Math.min(1,t/o*2.6)*ut(e)}E*=1+.12*(Number(S.corner>=0)+Number(C.corner>=0));for(let e of T)E>d&&se(e).r<15&&(E*=.2);E>d&&(d=E,f=[S,C])}if(!f||d<.1&&o<s*2.2||d<.02)return-1;let p=f.map(e=>e.corner>=0?a[e.corner]:-1),m=f.map(e=>[a[e.edge],a[(e.edge+1)%u]]),h=f.map((t,n)=>p[n]>=0?p[n]:e.cornerOn(m[n][0],m[n][1],t.at,0));return oe(e.poly(t),U(f[0].at,f[1].at,.5))<5?-1:e.cut(t,h,o>13e4?8:o>45e3?Math.max(n.half,6.8):n.half)}function ut(e){let t=Math.PI;for(let n of[0,e.length-1]){let r=W(e[n],e[(n+1)%e.length]),i=W(e[n],e[(n+e.length-1)%e.length]);t=Math.min(t,Math.acos(Math.max(-1,Math.min(1,r[0]*i[0]+r[1]*i[1]))))}return Math.min(1,Math.max(.02,(t-.6)/.7))}function dt(e){let{points:t}=e,n=e.faces.map((e,t)=>({...e,id:t,order:0}));for(let e of n){let[n,r]=K(e.loop.map(e=>t[e]));e.order=rn(Math.floor((n+1600)/25),Math.floor((r+1600)/25))}n.sort((e,t)=>e.order-t.order);let r=[],i=new Map,a=0;for(let o of n){let n=o.loop.length,s=o.loop.map(e=>t[e]),c=o.loop.map((t,r)=>e.halfWidth(t,o.loop[(r+1)%n])),l=nn(s,c),u=G(l),d=u>60?se(l):{at:K(s),r:0};i.set(o.id,r.length),r.push({corners:l,first:a,street:c,quay:o.loop.map((t,r)=>en(e,t,o.loop[(r+1)%n])),x:d.at[0],z:d.at[1],r:d.r,area:Math.max(0,u),fabric:o.fabric,use:o.fabric===q.PARK?`park`:d.r<8?`green`:`perimeter`}),a+=n}let o=new Float32Array(a*4),s=new Int32Array(a*4).fill(-1),c=new Float32Array(a*4),l=new Float32Array(a*4),u=new Uint32Array(a),d=(t,n)=>t<0?-1:r[i.get(t)].first+e.faces[t].loop.indexOf(n),f=new Map,p=new Map,m=e=>[o[e*4],o[e*4+1]];n.forEach((n,i)=>{let a=r[i],c=n.loop.length;a.corners.forEach((r,m)=>{let h=a.first+m,g=t[n.loop[m]];o.set([r[0],r[1],g[0]-r[0],g[1]-r[1]],h*4),u[h]=i,s[h*4]=a.first+(m+c-1)%c,s[h*4+1]=a.first+(m+1)%c;let _=e.faceAt(n.loop[m],n.loop[(m+c-1)%c]),v=e.faceAt(n.loop[(m+1)%c],n.loop[m]);s[h*4+2]=d(_,n.loop[m]),s[h*4+3]=d(v,n.loop[m]),_<0&&f.set(n.loop[m],h),v<0&&p.set(n.loop[m],h);let y=e=>{let[r,i]=[a.corners[e],a.corners[(e+1)%c]],o=H(r,i)>.5?W(r,i):W(t[n.loop[e]],t[n.loop[(e+1)%c]]);return[o[1],-o[0]]};l.set([...y((m+c-1)%c),...y(m)],h*4)})});let h=[];for(let{west:n,east:r}of e.bridges){let[e,i]=[t[n],t[r]],a=W(e,i),o=V(a),c=4;for(let[t,a,l,u]of[[f.get(n),p.get(r),2,3],[p.get(n),f.get(r),3,2]]){s[t*4+l]=a,s[a*4+u]=t;for(let[n,r]of[[t,e],[a,i]])c=Math.max(c,.88*Math.abs((m(n)[0]-r[0])*o[0]+(m(n)[1]-r[1])*o[1])+.6)}h.push({x:(e[0]+i[0])/2,z:(e[1]+i[1])/2,ax:a[0],az:a[1],hx:H(e,i)/2+1.5,hz:c})}for(let e=0;e<a*4;e++)s[e]>=0&&(c[e]=H(m(e>>2),m(s[e])));return{blocks:r,bridges:h,nodeCount:a,nodePos:o,nodeNbr:s,nodeLen:c,nodeNormal:l,nodeBlock:u}}function en(e,t,n){if(e.faceAt(n,t)>=0)return!1;let[r,i]=[e.points[t],e.points[n]],a=[(r[0]+i[0])/2,(r[1]+i[1])/2];return Math.abs(tn(e.banks.west,a[1])-a[0])<6||Math.abs(tn(e.banks.east,a[1])-a[0])<6}function tn(e,t){let n=0,r=e.length-1;for(;r-n>1;){let i=n+r>>1;e[i][1]<=t?n=i:r=i}let[i,a]=[e[n],e[r]];return i[0]+(a[0]-i[0])*(t-i[1])/(a[1]-i[1]||1)}function nn(e,t){let n=e.length,r=e.map((t,r)=>W(t,e[(r+1)%n])),i=e.map((e,n)=>[e[0]-r[n][1]*t[n],e[1]+r[n][0]*t[n]]),a=e.map(()=>!0),o=(n,a,o)=>{let s=r[n][0]*r[a][1]-r[n][1]*r[a][0];if(Math.abs(s)<.2){let i=(t[n]+t[a])/2,s=[r[n][0]+r[a][0],r[n][1]+r[a][1]],c=Math.hypot(s[0],s[1])||1;return[e[o][0]-s[1]/c*i,e[o][1]+s[0]/c*i]}let c=ue(i[n],[i[n][0]+r[n][0],i[n][1]+r[n][1]],i[a],[i[a][0]+r[a][0],i[a][1]+r[a][1]]);return[i[n][0]+r[n][0]*c.t,i[n][1]+r[n][1]*c.t]};for(let t=0;;t++){let t=[];for(let e=0;e<n;e++){let r=(e+n-1)%n,i=e;for(;!a[r]&&r!==i;)r=(r+n-1)%n;for(;!a[i]&&i!==r;)i=(i+1)%n;t.push(o(r,i,e))}let i=-1,s=1;for(let e=0;e<n;e++){let o=t[(e+1)%n],c=(o[0]-t[e][0])*r[e][0]+(o[1]-t[e][1])*r[e][1];a[e]&&c<s&&(s=c,i=e)}if(i<0)return t;if(a.filter(Boolean).length<=3){let t=K(e);return e.map(()=>[...t])}a[i]=!1}}function rn(e,t){let n=0;for(let r=64;r>0;r>>=1){let i=+((e&r)>0),a=+((t&r)>0);n+=r*r*(3*i^a),a===0&&(i===1&&(e=127-e,t=127-t),[e,t]=[t,e])}return n}var an={rows:7,seats:58,first:16.5,depth:.8,pitch:.62,step:.4},on=e=>({x:Math.min(e-3,28),z:14});function sn(e){let[t,n]=[e&1?-1:1,e&2?-1:1];return{x:(6.8+3.8*(e>>2))*t,z:8.6*n,front:-n}}function cn(e){let t=e&1?-1:1;return{x:((e>>1)-2.5)*5.2,z:1.35*t,front:t}}var ln={u:.62,v:1,first:2.8},un=(e,t,n)=>({nx:Math.min(24,Math.floor((2*e-2.2)/ln.u)),nz:Math.min(10,Math.floor((2*t-ln.first-n)/ln.v))});function dn(e,t,n,r){let i=new Uint32Array(e.length*18*8),a=Array.from({length:18},()=>[]);for(let e of t)a[e.kind].push(e);return e.forEach((e,o)=>{let s=e.first*r;for(let e=S.CAFE;e<18;e++){let r=[],c=[];for(let i of a[e]){let a=Math.min(n[s+i.nodeA]/4+i.distA,n[s+i.nodeB]/4+i.distB),o=e===S.PARK||e===S.STADIUM?r.findIndex(e=>t[e].block===i.block):-1;if(o>=0){if(c[o]<=a)continue;r.splice(o,1),c.splice(o,1)}else if(r.length===8&&a>=c[7])continue;let l=r.length;for(;l>0&&c[l-1]>a;)l--;r.splice(l,0,i.id),c.splice(l,0,a),r.length>8&&(r.pop(),c.pop())}for(let t=0;t<8;t++)i[(o*18+e)*8+t]=r[t%r.length]}}),i}function er(e,t){let n=Math.ceil((t.x1-t.x0)/44),r=Math.ceil((t.z1-t.z0)/44),i=new Uint32Array(n*r);for(let r=0;r<i.length;r++){let a=t.x0+(r%n+.5)*44,o=t.z0+(Math.floor(r/n)+.5)*44,s=1/0;for(let t of e){let e=Math.sqrt((t.x-a)**2+(t.z-o)**2)-t.r;e<s&&(s=e,i[r]=(t.first|t.corners.length<<24)>>>0)}}return{x0:t.x0,z0:t.z0,cell:44,cols:n,rows:r,corners:i}}function tr(e,t,n){let r=new Int32Array(e*4),i=0;for(let e=0;e<r.length;e++)i=Math.max(i,r[e]=Math.max(1,Math.round(n[e]*4)));let a=i+1,o=new Uint16Array(e*e).fill(65535),s=new Int32Array(e),c=Array.from({length:a},()=>[]);for(let n=0;n<e;n++){s.fill(1<<28),s[n]=0,c[0].push(n);let i=1;for(let e=0;i>0;e++){let n=c[e%a];for(;n.length;){let o=n.pop();if(i--,s[o]===e)for(let n=o*4;n<o*4+4;n++){let o=t[n];if(o<0)continue;let l=e+r[n];l<s[o]&&(s[o]=l,c[l%a].push(o),i++)}}}for(let t=0;t<e;t++)o[n*e+t]=Math.min(65535,s[t])}return o}function nr(e){let t=(e.d0+e.d1)/2,n=e.a+e.k0*t,r=e.e-e.k1*t,i=Math.max(.01,(r-n)/2),a=(n+r)/2;return{x:e.o[0]+e.t[0]*a-e.t[1]*t,z:e.o[1]+e.t[1]*a+e.t[0]*t,ax:e.t[0],az:e.t[1],hx:i,hz:(e.d1-e.d0)/2,skewS:(e.k0+e.k1)/(2*i),skewM:(e.k0-e.k1)/2}}function rr(e,t,n){let r=t+n*(e.skewM-e.skewS*t);return[e.x+e.ax*r-e.az*n,e.z+e.az*r+e.ax*n]}function ir(e,t,n){let r=t-e.x,i=n-e.z,a=i*e.ax-r*e.az;return[(r*e.ax+i*e.az-e.skewM*a)/Math.max(1-e.skewS*a,.001),a]}var ar=e=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([t,n])=>rr(e,e.hx*t,e.hz*n));function or(e,t){let n=1/0;for(let r of[e,t])for(let i=0;i<r.length;i++){let[a,o]=r[i],[s,c]=r[(i+1)%r.length],l=Math.hypot(s-a,c-o);if(l<1e-6)continue;let u=-(c-o)/l,d=(s-a)/l,f=e=>e.map(e=>e[0]*u+e[1]*d),[p,m]=[f(e),f(t)];if((n=Math.min(n,Math.min(Math.max(...p),Math.max(...m))-Math.max(Math.min(...p),Math.min(...m))))<0)return n}return n}var sr={[S.CAFE]:[0,28],[S.RESTAURANT]:[28,36],[S.BAR]:[64,28],[S.SHOP]:[92,28],[S.GYM]:[120,8],[S.CINEMA]:[128,8],[S.CONCERT_HALL]:[136,8],[S.MUSEUM]:[144,8],[S.LIBRARY]:[152,8]};function cr(e,t,n){let r=e.dist[t.nodeA*e.nodeCount+n.nodeA]/4;return t.nodeA===n.nodeA?Math.abs(t.distA-n.distA):r}var lr=e=>e>10;function ur(e){let t=ct(e),n=dt(t),{blocks:r,nodeCount:i,nodeNbr:a,nodeLen:o}=n,s={x:t.center[0],z:t.center[1]},c=e=>Math.hypot(e.x-s.x,e.z-s.z);dr(r,s,e);let l=[],u=[],d=(t,n,i,a,o,s,c,u,d,f,p=0)=>{let m=r[n],h=m.corners.length,[g,_]=[m.corners[i],m.corners[(i+1)%h]],v=W(g,_),y=t===S.HOME?10:t===S.SCHOOL?2.6:t===S.OFFICE||t===S.HOSPITAL?4.2:t===S.WORKSHOP?3.4:3,b=e=>Math.max(1,(t===S.HOME?Math.round:Math.floor)((2*e-.6)/y)),x=b(a.hx),C=b(a.hz),w=sr[t],T={...a,id:l.length,kind:t,baseY:s,floorH:c,floors:u,doorX:g[0]+v[0]*o+v[1]*.9,doorZ:g[1]+v[1]*o-v[0]*.9,nodeA:m.first+i,nodeB:m.first+(i+1)%h,distA:o,distB:H(g,_)-o,nx:x,nz:C,capacity:t===S.PARK?Math.round(m.area/25):f?Math.round(a.hx*a.hz*4/3.2):x*C*u,block:n,building:d,open:f,gate:p,sign:w?w[0]+e.int(w[1]):0,facilities:0};return l.push(T),T},f=(t,n,r,i,a,o,s)=>{let c=u.length,l=e.chance(.5)?1:-1,f=nr(r),p=r.e-r.a,m=(r.a+r.e)/2,h=-1,g=[],_,b,x=Math.min(r.d1,15),S=r.a+Math.max(0,r.k0*x),C=r.e-Math.max(0,r.k1*x);if(o>=0&&C-S>7.5){let s=C-S>27?e.range(15,21):C-S,u=l>0?S:C-s,w=u+s,T={o:r.o,t:r.t};h=d(o,t,n,nr({...T,a:u,e:w,k0:0,k1:0,d0:0,d1:x}),u+s*(.5-.12*l),0,v,1,c,!0).id,_=d(i,t,n,f,m+.42*l*p,v,y,a-1,c,!1).id,b=v+(a-1)*y,g=[{...r,d0:x},{...T,a:r.a,e:u,k0:r.k0,k1:0,d0:0,d1:x},{...T,a:w,e:r.e,k0:0,k1:r.k1,d0:0,d1:x}].filter(e=>e.d1-e.d0>.1&&nr(e).hx>.06)}else _=d(i,t,n,f,m+.1*l*p,0,y,a,c,!1).id,b=a*y;u.push({plot:r,shape:f,outline:ar(f),height:b+.9,style:s,venue:h,rest:g,upper:_})},p=[S.CAFE,S.RESTAURANT,S.BAR,S.SHOP,S.GYM],m=[.2,.25,.28,.22,.05],h=t=>e.chance(t)?p[e.weighted(m)]:-1,g=Object.values(w),_=g.flatMap((e,t)=>g.slice(t+1).map(t=>e|t)),b=e.int(_.length),x=0,C=0;r.forEach((t,n)=>{let r=c(t);if(t.use!==`green`){if(t.use===`park`||t.use===`plaza`||t.use===`stadium`){let r=le(t.corners),i={x:r.at[0],z:r.at[1],ax:r.axis[0],az:r.axis[1],hx:r.hx,hz:r.hz,skewS:0,skewM:0},a=t.use===`park`?_[b++*7%_.length]:t.use===`plaza`&&x++%2==0?w.BOULES:0,o=ei(t);for(let r=0;r<4;r++){let{k:s,length:c}=o[r%Math.min(4,o.length)],l=d(t.use===`stadium`?S.STADIUM:S.PARK,n,s,i,c*e.range(r<o.length?.35:.1,r<o.length?.65:.25),0,100,1,-1,!0,r);l.sign=t.use===`plaza`?1:t.use===`stadium`?C:0,l.facilities=a,t.use===`stadium`&&(l.capacity=2*an.rows*an.seats)}t.use===`stadium`&&C++}else if(t.use===`school`||t.use===`hospital`){let e=t.use===`school`,{k:r}=ei(t)[0],i=ri(t,r,Math.min(t.r*.95,e?34:40),3);f(n,r,i,e?S.SCHOOL:S.HOSPITAL,e?4:9,-1,e?1:2)}else if(t.use===`workshop`){let e=[];for(let{k:r,length:i}of ei(t)){if(e.length===2||i<34)break;let a=ri(t,r,Math.min(t.r*.8,30),2),o=ar(nr(a));e.some(e=>or(e,o)>-8)||(e.push(o),f(n,r,a,S.WORKSHOP,3,-1,4))}}else if(t.use===`towers`){let i=Math.min(t.r*.9,e.range(24,31));for(let{k:a,plot:o}of ii(t,i,[26,36],5,0,e)){let t=Math.max(0,1-r/420),i=Math.round(e.range(6,11)+t*t*e.range(4,30)),s=e.chance(.62);f(n,a,o,s?S.OFFICE:S.HOME,i,h(.9),s?e.chance(.7)?3:2:e.pick([0,2,3]))}}else{let i=t.fabric===q.OLD_TOWN,a=Math.max(0,1-r/1100),o=i?4.6:4.2+a*2.8,s=Math.max(.03,.5*a*a)*(i?.5:1);for(let{k:r,plot:c}of ii(t,Math.min(t.r*.95,e.range(13,16)),i?[11,17]:[15,21],0,.03,e)){let l=.07+a*.27+(lr(t.street[r])?.24:0)+(t.quay[r]?.2:0)+(i?.08:0),u=Math.max(3,Math.round(o+e.gauss()*1.1)),d=e.chance(s);f(n,r,c,d?S.OFFICE:S.HOME,u,h(l),e.weighted(d?[.2,.3,.3,.2]:i?[.7,.3,0,0]:[.5,.35,.15,0]))}}}});let T=new Set,E=(e,t,n,r,i)=>{let a=t*2.39996+r,o=r*Math.sqrt((t+.4)/n),[c,l]=[s.x+Math.cos(a)*o,s.z+Math.sin(a)*o],u=e=>Math.hypot(i(e)[0]-c,i(e)[1]-l);return e.reduce((e,t)=>!e||u(t)<u(e)?t:e,void 0)};for(let[e,t,n]of[[S.CINEMA,6,850],[S.CONCERT_HALL,4,700],[S.MUSEUM,8,800],[S.LIBRARY,8,900]])for(let r=0;r<t;r++){let i=E(l.filter(e=>e.kind>=S.CAFE&&e.kind<=S.SHOP&&e.hx>7.4&&e.hz>6.4&&!T.has(e.block)),r,t,n,e=>[e.x,e.z]);if(!i)break;T.add(i.block),i.kind=e,i.sign=sr[e][0]+r,e===S.MUSEUM?i.capacity=90:e===S.LIBRARY?i.capacity=Math.min(64,4*Math.floor((2*i.hx-2)/3)*Math.floor((2*i.hz-5)/3)):(Object.assign(i,un(i.hx,i.hz,e===S.CINEMA?3:5)),i.capacity=i.nx*i.nz)}let D=(e,t,n,i,a,o)=>{let s=r[e],[c,l]=[s.corners[t],s.corners[(t+1)%s.corners.length]],u=W(c,l),f=H(c,l)/2,p={x:c[0]+u[0]*f+u[1]*i,z:c[1]+u[1]*f-u[0]*i,ax:-u[0],az:-u[1],hx:a,hz:o,skewS:0,skewM:0},m=d(n,e,t,p,f,0,100,1,-1,!0);return T.add(e),m},O=r.flatMap((e,t)=>e.use===`perimeter`||e.use===`towers`?ei(e).map(n=>({...n,bi:t,b:e})):[]),k=({b:e,k:t})=>{let[n,r]=[e.corners[t],e.corners[(t+1)%e.corners.length]];return[(n[0]+r[0])/2,(n[1]+r[1])/2]};for(let e=0;e<4;e++){let t=E(O.filter(e=>lr(e.b.street[e.k])&&!e.b.quay[e.k]&&e.length>42&&!T.has(e.bi)),e,4,700,k);t&&Object.assign(D(t.bi,t.k,S.FAIR,t.b.street[t.k],16,4),{sign:e,capacity:240})}let A=r.filter(e=>e.use===`park`).sort((e,t)=>t.area-e.area).slice(0,4);for(let e of l.filter(e=>e.kind===S.PARK&&e.gate===0)){let t=r[e.block],n=A.includes(t);if(t.use!==`plaza`&&!n)continue;let i=e.nodeA-t.first;Object.assign(d(S.SIGHT,e.block,i,{...e,hx:9,hz:9},e.distA,0,100,1,-1,!0),{sign:n?2:0,capacity:n?40:200})}for(let e=0;e<12;e++){let t=E(O.filter(e=>e.b.quay[e.k]&&e.length>24&&!T.has(e.bi)),e,12,950,k);t&&Object.assign(D(t.bi,t.k,S.SIGHT,t.b.street[t.k]-2.6,5,1.6),{sign:1,capacity:25})}let j=tr(i,a,o),M=t.points.map(e=>e[0]),N=t.points.map(e=>e[1]),P={x0:Math.min(...M),x1:Math.max(...M),z0:Math.min(...N),z1:Math.max(...N)},F=r.filter(e=>e.fabric===q.PARK),I=e=>F.reduce((t,n)=>t+e(n)*n.area,0)/F.reduce((e,t)=>e+t.area,0);return{...n,plan:t,places:l,buildings:u,dist:j,near:dn(r,l,j,i),map:er(r,P),bounds:P,center:s,park:F.length?{x:I(e=>e.x),z:I(e=>e.z)}:s}}function dr(e,t,n){let r=e=>e.use===`perimeter`,i=e=>ei(e)[0].length,a=(n,a,o,s,c=0)=>{let l=t.x+Math.cos(a*Math.PI/180)*o,u=t.z+Math.sin(a*Math.PI/180)*o,d=null,f=1/0;for(let t of e){if(!r(t))continue;let e=Math.hypot(t.x-l,t.z-u)+Math.max(0,s-t.r)*45+Math.max(0,c-i(t))*12;e<f&&(f=e,d=t)}d&&(d.use=n)};a(`plaza`,n.range(0,360),40,33);for(let[e,t]of[[75,470],[178,420],[250,730]])a(`plaza`,e+n.range(-10,10),t,32);for(let e=0;e<11;e++)a(`park`,20+e*137.5,330+74*e,35);for(let[e,t]of[[130,330],[10,640],[200,900]])a(`hospital`,e+n.range(-15,15),t,34,75);for(let[e,t]of[[300,620],[112,760]])a(`stadium`,e,t,38);let o=0;for(let t=0;o<18&&t<6e3;t++){let a=e[n.int(e.length)],s=360-t*.05;!r(a)||a.r<28||i(a)<72-t*.005||e.some(e=>e.use===`school`&&Math.hypot(e.x-a.x,e.z-a.z)<s)||(a.use=`school`,o++)}for(let i of e){if(!r(i))continue;let e=Math.hypot(i.x-t.x,i.z-t.z);i.fabric===q.DOWNTOWN&&i.r>20&&(e<285||e<420&&n.chance(.35))?i.use=`towers`:e>860&&i.x>t.x+150&&i.z>t.z+150&&i.r>20&&n.chance(.42)&&(i.use=`workshop`)}}function ei(e){return e.corners.map((t,n)=>({k:n,length:H(t,e.corners[(n+1)%e.corners.length])})).sort((e,t)=>t.length-e.length).filter((e,t)=>t===0||e.length>14)}var ti=e=>1/Math.tan(e);function ni(e,t){let n=e.corners.length,[r,i,a]=[e.corners[(t+n-1)%n],e.corners[t],e.corners[(t+1)%n]];return(Math.atan2(r[1]-i[1],r[0]-i[0])-Math.atan2(a[1]-i[1],a[0]-i[0])+Math.PI*4)%(Math.PI*2)}function ri(e,t,n,r){let i=e.corners.length,[a,o]=[e.corners[t],e.corners[(t+1)%i]],s=t=>{let r=ni(e,t);return r<2.6?Math.max(0,ti(r))*n:0};return{o:a,t:W(a,o),a:r+s(t),e:H(a,o)-r-s((t+1)%i),k0:0,k1:0,d0:0,d1:n}}function ii(e,t,n,r,i,a){let o=e.corners.length,s=e.corners.map((t,n)=>H(t,e.corners[(n+1)%o])),c=e.corners.map((t,n)=>ni(e,n)),l=s.map(e=>e>11),u=2.45,d=n=>{let i=e.corners[n],a=e.corners[(n+1)%o],[d,f]=[c[n],c[(n+1)%o]],p=l[(n+o-1)%o],m=d>u?{a:r/2,k0:ti(d/2)}:{a:p?(t+r)/Math.sin(d):0,k0:ti(d)},h=f>u?{e:s[n]-r/2,k1:ti(f/2)}:{e:s[n],k1:ti(f)},g={o:i,t:W(i,a),...m,...h,d0:0,d1:t},_=g.e-g.a;return _>8&&_-(Math.max(0,g.k0)+Math.max(0,g.k1))*t>5?g:null};for(let e=!0;e;){e=!1;for(let t=0;t<o;t++)l[t]&&!d(t)&&(l[t]=!1,e=!0)}let f=[],p=[];for(let e=0;e<o;e++){if(!l[e])continue;let o=d(e),s=o.e-o.a,c=Math.max(0,o.k0)*t+6,u=Math.max(0,o.k1)*t+6,m=Math.max(1,Math.round((s+r)/(a.range(n[0],n[1])+r)));for(;m>1&&s/m<Math.max(c,u)-s/m*.14&&c+u+(m-2)*n[0]*.8>s;)m--;let h=[o.a];for(let e=1;e<m;e++)h.push(o.a+s*(e+(r?0:a.range(-.14,.14)))/m);if(h.push(o.e),m>1){h[1]=Math.max(h[1],o.a+c),h[m-1]=Math.min(h[m-1],o.e-u);for(let e=2;e<m-1;e++)h[e]=h[1]+(h[m-1]-h[1])*(e-1)/(m-2)}for(let t=0;t<m;t++){let n={...o,a:h[t]+(t>0?r/2:0),e:h[t+1]-(t<m-1?r/2:0),k0:t===0?o.k0:0,k1:t===m-1?o.k1:0};if(n.e-n.a<5||a.chance(i))continue;let s=ar(nr(n));p.some(e=>or(e,s)>.6)||(p.push(s),f.push({k:e,plot:n}))}}return f}var ai=`Ada Aisha Alma Amir Anja Anton Arda Astrid Aylin Bela Benno Bilal Bruno Carla Cem Chiara Clara Daan Dana Dario Deniz Dilan Edda Eduardo Ela Elif Emil Emine Enzo Erik Esra Eva Ewa Farid Fatma Felix Femke Finn Frida Gerd Greta Hana Hannes Hasan Helga Hugo Ida Ilse Imani Ines Ingrid Isa Ivo Jakob Jana Jin Joao Jonas Joon Jule Kaan Karim Karla Kaya Kemal Kenji Kira Klaus Kofi Lara Lars Leila Lena Leon Levi Lina Linh Lotte Luca Luis Magda Mai Malik Mara Marek Marta Mats Maya Mehmet Mia Mila Milan Mina Mira Moritz Nadia Naomi Nele Nico Nils Nina Noor Nuri Oda Olga Omar Oskar Otto Paula Pavel Petra Pia Priya Quentin Rafael Raj Rana Rasmus Rita Robin Rosa Ruben Ruth Sadia Sami Sanne Sara Selin Sina Sofia Sora Stefan Sunita Svea Tariq Tessa Theo Tilda Timo Tomas Uli Uma Ute Valentin Vera Viktor Wanda Wei Wilma Yara Yasin Yusuf Yuki Zeynep Zoe Zofia`.split(` `),oi=`Abel Adler Ahmadi Albrecht Arslan Aydin Bach Baran Bauer Becker Berg Bianchi Blum Bosch Brandt Braun Busch Celik Conti Costa Demir Dietz Dinh Dogan Ebert Eder Engel Ernst Falk Fink Fischer Fontaine Frank Fuchs Gallo Garcia Geiger Graf Gross Haas Hahn Hansen Hartmann Heinz Hoang Hofer Horn Huber Ilić Ivanova Jansen Jung Kaiser Kaplan Kaya Keller Khan Kim Klein Koch Kowalski Kraus Krüger Kurz Lang Lehmann Lindner Lorenz Ludwig Maier Marek Martin Mendes Meyer Moreau Moser Müller Nagy Nakamura Neumann Nguyen Novak Okafor Osei Otto Özturk Patel Pereira Peters Pohl Popescu Rahimi Reuter Richter Ricci Romano Rossi Roth Sahin Sato Sauer Schäfer Schmidt Schneider Schubert Schulz Seidel Silva Singh Sommer Stark Stein Suzuki Tanaka Thoma Tran Ulrich Vega Vogel Voss Wagner Walter Weber Weiss Winkler Winter Wolf Yılmaz Zeller Ziegler Zimmermann`.split(` `);function si(e,t){let n=ai[Math.floor(R(e*7+13)*ai.length)],r=R(t*11+5)<.75;return`${n} ${oi[Math.floor(R(r?t*3+1:e*5+2)*oi.length)]}`}var ci=`Café Lumen|Kaffeewerk|Morgenrot|The Daily Grind|Café Anouk|Milk & Ink|Zweites Frühstück|Café Orbit|Bohne|Little Finch|Café Paloma|Hörnchen|Drip|Café Matisse|Sieben Uhr|Café Nord|Krume|Slow Pour|Café Velvet|Crumb & Co|Café Iris|Röstwerk|Teestube|Sunny Side|Café Zeitlos|Ofenwarm|Café Miró|First Cup`.split(`|`),li=`Trattoria Nonna|Golden Wok|Zum Hirschen|Mezze House|Saigon Garden|Osteria Blu|Ramen Kazoku|Taverna Delos|La Cantina|Bistro Margaux|Das Wirtshaus|Spice Route|Pho 88|Pasta Fresca|Anatolia Grill|Sushi Umi|Noodle Bar|Casa Verde|Zur Linde|The Copper Pot|Kebab Haus|Bombay Table|Trattoria Luna|Fischerstube|Gasthaus Krone|Seoul Kitchen|Petit Jardin|El Farolito|Kartoffelkeller|Pizzeria Etna|Green Fork|Beirut Express|Löwenbräu Hof|Addis Table|Knödel & Co|Tapas Sur`.split(`|`),ui=`The Brass Owl|Nachtigall|Zum Anker|Bar Basso|Velvet Room|Last Tram|Kupferkessel|The Quiet Pint|Mondschein|Blue Hour|Zur Glocke|Bar Centrale|The Crooked Hat|Sperrstunde|Neon Fox|Kellerbar|Bar Tausend|Hopfenhaus|The Snug|Goldfisch|Late Shift|Schwarzer Kater|Bar Amalfi|Tipsy Heron|Feierabend|Half Moon|Der Letzte Gast|Copper & Rye`.split(`|`),di=`Blumen Vogel|Buchhandlung Roth|Corner Market|Optik Klar|Metzgerei Huber|Salon Schnitt|Papeterie|Radhaus|Obst & Gemüse|Vinyl Revival|Spielwaren Max|Haus & Garten|Second Skin|Naturkost|Elektro Stern|Schuhwerk|Tee Kontor|Käse Laden|Fadenspiel|Apotheke|Drogerie Plus|Foto Winkel|Uhren Zeller|Kiosk 24|Wollstube|Schlüsseldienst|Antik & Alt|Zoohandlung`.split(`|`),ea=`Kraftwerk Gym|Iron Yard|Puls Fitness|The Climbing Hall|Balance Studio|Box Club|Fit am Fluss|Turnhalle`.split(`|`),ta=`Odeon|Lichtspiele|Kino Capitol|Filmpalast|Rex|The Projector|Kino Babylon|Astoria`.split(`|`),na=`Tonhalle|Philharmonie|Stadthalle|The Red Room|Musikhaus|Konzertsaal|Halle 9|Schallwerk`.split(`|`),ra=`Kunsthalle|Stadtmuseum|Museum of Maps|Naturkunde|Neue Galerie|Museum am Fluss|Technikum|Design Museum`.split(`|`),ia=`Stadtbibliothek|Lesesaal|Bücherhalle|Library East|Library West|Alte Bibliothek|Reading Room|Bibliothek Süd`.split(`|`),aa=[...ci,...li,...ui,...di,...ea,...ta,...na,...ra,...ia];if(aa.length!==160)throw Error(`Expected 160 sign names, have ${aa.length}`);var oa=0xffffffff,sa=(e,t,n)=>(e|t<<8|n<<24)>>>0,ca=(e,t)=>(e&131071|Math.round(t*32767)<<17)>>>0;function la(t,n,r){let{places:i}=t,a=s,o=new Uint8Array(a),c=new Uint8Array(a),l=new Uint32Array(a),u=new Uint32Array(a),d=new Uint32Array(a).fill(oa),f=new Uint32Array(a),p=new Uint32Array(a),m=[],h=[];for(let e of i)if(e.kind===S.HOME)for(let t=0;t<e.floors;t++)for(let n=0;n<e.nx*e.nz;n++)h.push([e.id,t,n]);n.shuffle(h);let g=[.36,.33,.14,.13,.04],_=g.reduce((e,t,n)=>e+t*(n+1),0),v=Math.max(0,a/h.length-_+.03),y=0,x=0,C=[];for(;y<a;){if(x>=h.length)throw Error(`Not enough flats: ${h.length} for ${a} people`);let e=n.weighted(g)+1+Math.floor(v)+ +!!n.chance(v%1);e=Math.min(e,8,a-y),C.push({flat:h[x++],size:e}),y+=e}C.sort((e,t)=>i[e.flat[0]].block-i[t.flat[0]].block||e.flat[0]-t.flat[0]||e.flat[1]-t.flat[1]),y=0;for(let e of C){let t=m.length;m.push(y);let r=e.size===1?`single`:e.size===2?n.chance(.75)?`couple`:`flatmates`:n.chance(.6)?`family`:`flatmates`,i=r===`family`?n.range(30,52):r===`flatmates`?n.range(20,34):n.range(21,84);for(let a=0;a<e.size;a++,y++){p[y]=t,l[y]=e.flat[0],u[y]=sa(e.flat[1],e.flat[2],a);let s=e.size===3&&n.chance(.3)?1:2;o[y]=Math.min(95,Math.round(r===`family`&&a>=s?n.range(6,18.4):Math.max(19,i+n.range(-4,4))))}}let w=e=>re.map((e,t)=>({jb:e,i:t})).filter(({jb:t,i:n})=>n>3&&t.kind===e),D=(e,t)=>{let r=w(e.kind),i=r.map(e=>e.jb.share),a=e.nx*e.nz,o=[];for(let s=0;s<t;s++){let t=r[n.weighted(i)].i;o.push({place:e.id,job:t,slot:sa(s%e.floors,Math.floor(s/e.floors)%a,s&255)})}return o},O=[],k=[],A=[];for(let e of i)e.kind===S.CAFE?O.push(...D(e,5)):e.kind===S.RESTAURANT?O.push(...D(e,9)):e.kind===S.BAR||e.kind===S.SHOP?O.push(...D(e,6)):e.kind===S.GYM?O.push(...D(e,5)):e.kind===S.CINEMA||e.kind===S.CONCERT_HALL||e.kind===S.LIBRARY?O.push(...D(e,7)):e.kind===S.MUSEUM?O.push(...D(e,10)):e.kind===S.STADIUM&&e.gate===0?O.push(...D(e,4)):e.kind===S.SCHOOL?(O.push(...D(e,60)),A.push({p:e,taken:60})):e.kind===S.HOSPITAL?O.push(...D(e,Math.round(e.capacity*.7))):e.kind===S.WORKSHOP?k.push(...D(e,Math.round(e.capacity*.8))):e.kind===S.OFFICE&&k.push(...D(e,Math.round(e.capacity*.85)));n.shuffle(O),n.shuffle(k);let j=Math.min(1,a/e.people.usual);O.length=Math.ceil(O.length*j),k.length=Math.ceil(k.length*j);let M=[];for(let e=0;e<a;e++)if(o[e]<=18){c[e]=3;let n=i[l[e]],r=A[0],a=1/0;for(let e of A){let i=e.taken>=e.p.capacity*.95?2e3:0,o=cr(t,n,e.p)+i;o<a&&(a=o,r=e)}let o=r.taken++,s=r.p.nx*r.p.nz;d[e]=r.p.id,f[e]=sa(o%r.p.floors,Math.floor(o/r.p.floors)%s,o&255)}else o[e]>=67?c[e]=0:n.chance(r.jobless/100)?c[e]=1:n.chance(.07)?c[e]=2:M.push(e);n.shuffle(M);let N=(e,r,a)=>{let o=i[l[r]],s=-1,u=1/0;for(let r=0;r<a;r++){let r=n.int(e.length),a=cr(t,o,i[e[r].place]);a<u&&(u=a,s=r)}let p=e[s];e[s]=e[e.length-1],e.pop(),c[r]=p.job,d[r]=p.place,f[r]=p.slot};for(let e of M)O.length?N(O,e,6):k.length?N(k,e,6):c[e]=n.chance(.6)?2:1;let P=new ArrayBuffer(a*64),F=new Uint32Array(P),I=new Float32Array(P),ee=new ArrayBuffer(a*128),te=new Uint32Array(ee),L=new Float32Array(ee),R=(e=.5)=>Math.min(1,Math.max(0,e+n.gauss()*.22)),ne=da(o,r);for(let e=0;e<a;e++){let t=re[c[e]],a=t.len>0,s=c[e]===3?n.range(-.05,.05):n.gauss()*.3,p=a?(t.start+s+24)%24:0,m=o[e]<=18?7.2:o[e]>66?6.5+n.gauss()*.7:7.6+n.gauss()*1,h=7.7+n.gauss()*.5+(o[e]<=18?1.5:0),g=m;if(a){p<12.5&&(g=Math.min(m,p-n.range(1,2.4)));let e=p+t.len;e>22.5&&(g=e+n.range(.8,1.8)+h)}g=(g+24)%24;let _=(g-h+48)%24,v=e*16;F[v]=l[e],F[v+1]=u[e],F[v+2]=d[e],F[v+3]=f[e],I[v+4]=p,I[v+5]=t.len,I[v+6]=g,I[v+7]=_,I[v+8]=R(r.outgoing/100),I[v+9]=R(r.sporty/100*(o[e]>66?25/42:1)),I[v+10]=R(),I[v+11]=R(),F[v+12]=c[e]|o[e]<<8|t.days<<16,F[v+13]=ua(ne[e]),F[v+14]=n.int(0xffffffff),I[v+15]=(o[e]>66?1.1:o[e]<12?1.2:1.42)+n.gauss()*.12;let y=e*32,[x,S,C]=to(i[l[e]],u[e]);L[y]=x,L[y+1]=S,L[y+2]=C,L[y+6]=n.next(),L[y+8]=n.range(.1,.35),L[y+9]=n.range(.25,.5),L[y+10]=n.range(.5,.8),L[y+11]=n.next(),L[y+12]=n.range(.1,.7),L[y+13]=n.range(.1,.6),L[y+14]=n.next(),te[y+16]=b.SLEEP,te[y+17]=T.INSIDE,te[y+18]=l[e],te[y+19]=l[e],te[y+20]=u[e],L[y+23]=n.range(0,60),te[y+24]=oa,L[y+28]=n.range(.2,.9),te[y+30]=n.int(0xffffffff),te[y+31]=E.LIE}return{profiles:P,people:ee,minds:eo(a),friends:no(a,d,p,m,i.length,n),age:o,job:c,home:l,work:d,household:p,householdStart:m}}var ua=e=>e.reduce((e,t,n)=>e|Math.round(t*63)<<6*n,0)>>>0;function da(e,t){let n=new te(t.seed+77),r=e=>Math.min(1,Math.max(0,e+n.gauss()*.2));return Array.from(e,e=>{let n=[];return n[M.CONTROL]=r(t.controlled/100+(e<20?-.15:e>60?.06:0)),n[M.TEMPER]=r(t.hotheaded/100),n[M.AGGRESSION]=r(.28+(e>15&&e<32?.06:0)),n[M.CONSCIENCE]=r(.6),n[M.WORRY]=r(.4),n})}function eo(e){let t=new ArrayBuffer(e*176),n=new Float32Array(t),r=new Uint32Array(t);for(let t=0;t<e;t++){let e=t*176/4;n[e+3]=.4,n[e+4]=.15,n[e+5]=.85,r[e+10]=131071,n[e+11]=-1e6;for(let t=0;t<4;t++)r[e+16+t*2]=r[e+32+t*2]=oa}return t}function to(e,t){let n=t&255,r=t>>>8&65535,i=(2*e.hx-.6)/e.nx,a=(2*e.hz-.6)/e.nz,[o,s]=rr(e,.3-e.hx+(r%e.nx+.5)*i,.3-e.hz+(Math.floor(r/e.nx)+.5)*a);return[o,e.baseY+n*e.floorH,s]}function no(e,t,n,r,i,a){let o=new Uint32Array(e*8).fill(oa),s=new Uint8Array(e),c=(e,t)=>{for(let n=0;n<s[e];n++)if((o[e*8+n]&131071)===t)return!0;return!1},l=(e,t,n)=>{e===t||c(e,t)||s[e]>=8||s[t]>=8||(o[e*8+s[e]++]=ca(t,Math.min(1,Math.max(.05,n+a.gauss()*.1))),o[t*8+s[t]++]=ca(e,Math.min(1,Math.max(.05,n+a.gauss()*.1))))};for(let t=0;t<e;t++){let e=r[n[t]];for(let n=e;n<t;n++)l(t,n,.85)}let u=Array.from({length:i},()=>[]);for(let n=0;n<e;n++)t[n]!==0xffffffff&&u[t[n]].push(n);for(let e of u)for(let t=0;t<e.length;t++)for(let n=0;n<2;n++)a.chance(.7)&&l(e[t],e[(t+1+a.int(Math.min(24,e.length)))%e.length],.45);for(let t=0;t<e;t++){let n=4+a.int(4);for(let r=0;r<6&&s[t]<n;r++){let n=a.chance(.75)?t+Math.round(a.gauss()*150):a.int(e);l(t,(n%e+e)%e,.4)}}return o}function ro(e,t,n=0){let r=new Float32Array(t,n*128,32),i=new Uint32Array(t,n*128,32);return{id:e,x:r[0],y:r[1],z:r[2],homesick:r[7],tired:r[8],hunger:r[9],unwashed:r[10],restless:r[11],lonely:r[12],bored:r[13],errands:r[14],activity:i[16],mode:i[17],place:i[18],dest:i[19],node:i[21],goalNode:i[22],partner:i[24]===0xffffffff?null:i[24],trip:i[26],duty:r[27],dog:r[28],think:r[23],deed:i[31]>>>8,pose:i[31]&255,seat:i[20]>>>8&65535}}var io=[`the column on the square`,`the view over the river`,`the fountain`];function ao(e,t,n){if(n&&t===n.home)return`home`;if(n&&t===n.work)return`work, at a ${I[e.places[t].kind]}`;let r=e.places[t];return r.kind>=S.CAFE&&r.kind<=S.GYM||r.kind>=S.CINEMA&&r.kind<=S.LIBRARY?aa[r.sign]:r.kind===S.SIGHT?io[r.sign]:r.kind===S.PARK?r.sign===1?`the square`:`the park`:r.kind===S.HOME?`a flat`:`the ${I[r.kind]}`}var oo=[`Painting`,`Playing the guitar`,`Baking a cake`,`Building a model railway`,`Knitting`,`Repotting the plants`,`Practising the piano`,`Writing a novel`,`Fixing an old radio`,`Doing a jigsaw`,`Sorting stamps`,`Sewing`,`Reading a novel`,`Leafing through magazines`],so=(e,t)=>t.age[e]>=12&&ne(e,777)<c;function co(e,t){let n=e.places[t];return n.kind===S.HOME?``:n.kind===S.PARK?n.sign===1?` on the square`:` in the park`:` at ${ao(e,t)}`}var lo=new Set([b.MATCH,b.MARKET,b.FAIR]),uo={[b.CHESS]:{watching:`Watching a game of chess`,waiting:`Waiting for someone to play chess with`},[b.TABLE_TENNIS]:{watching:`Watching the table tennis`,waiting:`Waiting for someone to play table tennis with`},[b.FRISBEE]:{watching:``,waiting:`Waiting for someone to play frisbee with`},[b.BOULES]:{watching:``,waiting:`Waiting for someone to play boules with`}},es=60,ts=832,ns={[b.MATCH]:{verb:`Playing in the match`,going:`Going to play in the match`},[b.CONCERT]:{verb:`On stage`,going:`Going to play a concert`},[b.MARKET]:{verb:`Keeping a stall at the farmers’ market`,going:`Going to set up a stall at the market`},[b.FAIR]:{verb:`Keeping a stall at the street fair`,going:`Going to set up a stall at the fair`}},rs=9;function is(e,t,n){let r={home:n.home[e.id],work:n.work[e.id]},i={...P[e.activity],...e.seat>=ts?ns[e.activity]:void 0};if(e.activity===b.FEED&&(e.mode===T.INSIDE||e.partner===null)){let n=as(e,t)?`the squirrels`:`the pigeons`;return`${e.mode===T.INSIDE?`Feeding`:`Going to feed`} ${n}${co(t,e.dest)}`}if(e.mode!==T.INSIDE){if(e.partner!==null)return`Stopped to chat with a friend`;if(e.activity===b.WORK&&n.job[e.id]===3)return`On the way to school`;if(x.has(e.activity))return e.mode===T.STREET?i.verb:i.going;if(e.dest===r.home||e.dest===r.work)return i.going;let a=t.places[e.dest];return e.activity===b.SIGHTS?`Going to see ${ao(t,e.dest)}`:lo.has(e.activity)?i.going:a.kind===S.PARK?i.going+co(t,e.dest):a.kind===S.HOME?i.going:`${i.going}: ${ao(t,e.dest)}`}if(e.activity===b.WORK){if(n.job[e.id]===3)return`In class`;if(n.job[e.id]===2)return e.place===r.home?`Working from home`:`Working from ${ao(t,e.place)}`}if(e.activity===b.MUSIC)return(e.seat%rs===0?`Playing the guitar`:e.partner===null?`Waiting for the music`:`Listening to someone play the guitar`)+co(t,e.place);let a=uo[e.activity];if(a&&(e.seat>=es||e.partner===null))return(e.seat>=es?a.watching:a.waiting)+co(t,e.place);if(e.activity===b.SIGHTS)return`${e.pose===E.PHOTO?`Taking a picture of`:`Admiring`} ${ao(t,e.place)}`;if(lo.has(e.activity))return i.verb;if(e.pose===E.SUN)return`Lying in the sun${co(t,e.place)}`;if(e.activity===b.HOBBY)return`${oo[Math.floor(ne(e.id,71)*oo.length)]} at home`;let o=e.place===r.home||e.activity===b.WORK?``:co(t,e.place);return e.activity===b.PARTY?e.place===r.home?`Hosting a house party`:i.verb:i.verb+o}var as=(e,t)=>t.places[e.dest].sign!==1&&ne(e.id,(e.trip&65535)+31337)<.35;function os(e,t){let n=t.job[e.id]===3,r=e.activity===b.WORK&&e.mode===T.INSIDE,i=[{key:`hunger`,label:`Hungry`,thought:`I’m hungry.`,value:e.hunger},{key:`tired`,label:`Tired`,thought:e.activity===b.RELAX?`I’m tired and want to go home.`:`I’m tired. Time for bed.`,value:e.tired},{key:`home`,label:`Wants to go home`,thought:e.tired>.45?`I’m tired and want to go home.`:`I want to go home.`,value:e.homesick},{key:`lonely`,label:`Lonely`,thought:`I’d like some company.`,value:e.lonely},{key:`bored`,label:`Bored`,thought:`I could do with some fun.`,value:e.bored},{key:`restless`,label:`Restless`,thought:`I need to move.`,value:e.restless},{key:`unwashed`,label:`Needs a wash`,thought:`I could use a shower.`,value:e.unwashed},{key:`errands`,label:`Errands`,thought:`I still have shopping to do.`,value:e.errands}];return so(e.id,t)&&i.push({key:`dog`,label:`Dog wants out`,thought:`The dog needs a walk.`,value:e.dog}),re[t.job[e.id]].len>0&&i.unshift({key:`duty`,label:n?`School`:`Work`,value:e.duty,thought:r?n?`Lesson time.`:`I have work to do.`:n?`I have to go to school.`:`I have to go to work.`}),i}function ss(e,t){let n=e=>t.find(t=>t.key===e)??null,r=(e,t)=>(n(e)?.value??0)>(n(t)?.value??0)?n(e):n(t);switch(e.activity){case b.SLEEP:return n(`tired`);case b.WASH:return n(`unwashed`);case b.EAT_HOME:case b.CAFE:case b.RESTAURANT:return n(`hunger`);case b.WORK:return n(`duty`);case b.JOG:case b.GYM:case b.CYCLE:case b.YOGA:case b.WORKOUT:return n(`restless`);case b.DOG:return n(`dog`);case b.STROLL:case b.BALL:case b.PLAY:case b.TABLE_TENNIS:case b.FRISBEE:return r(`bored`,`restless`);case b.READ:case b.HOBBY:case b.BROWSE:case b.FEED:case b.CINEMA:case b.MUSEUM:case b.LIBRARY:case b.SIGHTS:return n(`bored`);case b.MARKET:return r(`errands`,`bored`);case b.SHOP:return n(`errands`);case b.BAR:case b.PARTY:case b.PARK:case b.PICNIC:case b.CHESS:case b.VISIT:case b.BOULES:case b.MUSIC:case b.CONCERT:case b.MATCH:case b.FAIR:return r(`lonely`,`bored`);default:return e.mode===T.INSIDE?null:r(`home`,`tired`)}}function cs(e,t){let n=t.places[e.dest],r=[[e.x,e.z]];if(e.mode===T.APPROACH)return[...r,[n.doorX,n.doorZ]];if(e.mode!==T.STREET)return[];let i=t.nodeCount,a=.12+.76*ne(e.id,e.trip),o=e=>[t.nodePos[e*4]+t.nodePos[e*4+2]*a,t.nodePos[e*4+1]+t.nodePos[e*4+3]*a],s=e.node;r.push(o(s));for(let n=0;s!==e.goalNode&&n<200;n++){let n=t.dist[s*i+e.goalNode],a=e.goalNode,c=1/0;for(let r=0;r<4;r++){let o=t.nodeNbr[s*4+r];if(o<0||t.dist[o*i+e.goalNode]>=n)continue;let l=t.nodeLen[s*4+r]+t.dist[o*i+e.goalNode]/4+9*ne(e.id+Math.imul(e.trip,131071)>>>0,o);l<c&&(c=l,a=o)}s=a,r.push(o(s))}return x.has(e.activity)||r.push([n.doorX,n.doorZ]),r}var ls=e=>e.slice(1).reduce((t,n,r)=>t+Math.hypot(n[0]-e[r][0],n[1]-e[r][1]),0);function us(e,t,n){let r=new Float32Array(e.profiles,t*64,16),i=re[e.job[t]];if(!i.len)return i.title;let a=e=>`${String(Math.floor(e)%24).padStart(2,`0`)}:${String(Math.floor(e%1*60)).padStart(2,`0`)}`,o=e.work[t]===0xffffffff?``:ao({places:n},e.work[t]),s=o&&e.job[t]!==3?` at ${o}`:``;return`${i.title}${s}, ${a(r[4])} to ${a(r[4]+i.len)}`}var ds=0xffffffff,ec=220;function tc(e,t,n){let{sites:r,parkStart:i,parks:a}=nc(e,t),o=r.length,s=new Map;for(let e of a){s.set(e.block,r.length);let t=(t,n)=>rr(e,t*e.hx,n*e.hz);r.push({corners:[t(-1,-1),t(1,-1),t(1,1),t(-1,1)],y:.01,day:0,night:0,block:e.block})}let c=new Float32Array(r.length*16),l=new Uint32Array(c.buffer);return r.forEach((e,t)=>{let n=t*16,[r,o,s,u]=e.corners;c.set([...r,...o,...s,...u,e.y,e.day,e.night],n),l[n+11]=e.block;let d=a.map(e=>({block:e.block,far:Math.hypot(e.x-r[0],e.z-r[1])-Math.max(e.hx,e.hz)})).filter(e=>e.far<ec).sort((e,t)=>e.far-t.far);for(let e=0;e<2;e++)l[n+12+e]=d[e]?i.get(d[e].block):ds;c.set([Math.max(.1,H(r,o)),Math.max(.1,H(r,u))],n+14)}),{sites:c,siteCount:o,animals:rc(e,t,r,o,a,s,n),heights:ic(e,t)}}function nc(e,t){let n=[],r=e.places.filter(e=>e.kind===S.PARK&&e.gate===0),i=new Map(r.map(e=>[e.block,e])),a=new Map,o=e.blocks.map(()=>[]);e.buildings.forEach((t,n)=>o[e.places[t.upper].block].push(n));let s=e.blocks.map(()=>[]);for(let n of t.bins)s[e.places[n.place].block].push([n.x,n.z]);return e.blocks.forEach((r,c)=>{let l=i.get(c);if(l){a.set(c,n.length);for(let e=0;e<9;e++){if(e===4)continue;let[t,r]=[e%3-1,Math.floor(e/3)-1],i=(e,n)=>rr(l,(t+e*.46)*l.hx*2/3,(r+n*.46)*l.hz*2/3);n.push({corners:[i(-1,-1),i(1,-1),i(1,1),i(-1,1)],y:.01,day:l.sign===1?1.5:1,night:0,block:c})}}r.corners.forEach((t,i)=>{let a=r.corners.length,o=r.corners[(i+1)%a],l=H(t,o);if(l<10)return;let u=t=>{let n=(r.first+t)*4;return[e.nodePos[n]+e.nodePos[n+2],e.nodePos[n+1]+e.nodePos[n+3]]},[d,f]=[u(i),u((i+1)%a)],p=Math.max(1,Math.round(l/18)),m=(e,n)=>U(U(t,o,e),U(d,f,e),n);for(let e=0;e<p;e++){let[t,r]=[(e+.05)/p,(e+.95)/p],i=m((t+r)/2,0),a=s[c].some(e=>H(e,i)<14);n.push({corners:[m(t,.2),m(r,.2),m(r,.85),m(t,.85)],y:.01,day:a?.75:.3,night:0,block:c})}});for(let e of o[c]){let[r,i,a,o,s]=t.perches.subarray(e*6,e*6+5);n.push({corners:[[r,i],[a,o],[a,o],[r,i]],y:s,day:.28,night:1,block:c})}}),{sites:n,parkStart:a,parks:r}}function rc(e,t,n,r,i,a,o){let s=new Float32Array(Math.max(1,f)*28),c=new Uint32Array(s.buffer),p=(e,t,n,r,i,a,l,u)=>{let d=e*28;s.set([...n,o.range(-3,3),...n,0,0,0,0,u,...r,0],d),c.set([t,i,a,ds],d+16),s.set([...l,0,u],d+20),c[d+15]=o.int(2**32)};for(let e=0;e<l;){let t=Math.min(l-e,o.chance(.82)?1+o.int(2):5+o.int(14)),i=o.int(r);for(let e=0;e<40&&n[i].day<o.range(.3,1.6);e++)i=o.int(r);let a=n[i],s=U(U(a.corners[0],a.corners[1],.5),U(a.corners[3],a.corners[2],.5),.5);for(let n=0;n<t;n++)p(e+n,a.night>0?N.PERCH:N.PECK,[s[0],a.y,s[1]],[0,0,0],i,e,[0,o.range(0,90),0,0],o.range(0,3));e+=t}let{trees:m}=t,h=i.filter(e=>e.sign!==1).map(e=>({p:e,trees:[]}));for(let t=0;t<m.length;t+=4)for(let n of h){let[r,i]=ir(n.p,m[t],m[t+1]);if(Math.abs(r)<n.p.hx-1&&Math.abs(i)<n.p.hz-1&&oe(e.blocks[n.p.block].corners,[m[t],m[t+1]])>2){n.trees.push(t);break}}h.forEach(e=>o.shuffle(e.trees));let g=h.flatMap(e=>e.trees.map((t,n)=>({t,rank:n,site:a.get(e.p.block)}))).sort((e,t)=>e.rank-t.rank);for(let e=0;e<u;e++){let t=g[e%g.length],n=[m[t.t],0,m[t.t+1]];p(l+e,N.CROWN,[n[0],3,n[2]],n,t.site,l+e,[m[t.t+2],0,0,0],o.range(0,30))}let _=e.buildings.filter(e=>e.venue<0);for(let n=0;n<d;n++){let r,i,a,s,c;if(t.bins.length&&o.chance(.75)){let n=o.pick(t.bins);({x:r,z:i,ax:a,az:s}=n),c=e.places[n.place]}else{let t=o.pick(_);c=e.places[t.upper],{ax:a,az:s}=c,[r,i]=rr(t.shape,o.pick([-1,1])*t.shape.hx*.8,.3-t.shape.hz)}let d=c.distA+(r-c.doorX)*a+(i-c.doorZ)*s,f=-Math.min(15,Math.max(0,d-.6)),m=Math.min(15,Math.max(0,c.distA+c.distB-d-.6)),h=[r,0,i];p(l+u+n,N.HIDDEN,h,h,c.id,l+u+n,[a,s,f,m],o.range(0,20))}return s}function ic(e,t){let{bounds:n}=e,[r,i]=[n.x0-20,n.z0-20],a=Math.ceil((n.x1+20-r)/2),o=Math.ceil((n.z1+20-i)/2),s=new Uint8Array(a*o),c=(e,t,n,c,l)=>{let u=Math.min(255,Math.ceil(c));for(let c=Math.max(0,Math.floor((t-n-i)/2));c<=Math.min(o-1,(t+n-i)/2);c++)for(let t=Math.max(0,Math.floor((e-n-r)/2));t<=Math.min(a-1,(e+n-r)/2);t++)s[c*a+t]<u&&l(r+(t+.5)*2,i+(c+.5)*2)&&(s[c*a+t]=u)};e.buildings.forEach((e,n)=>{let r=e.shape,i=Math.max(...e.outline.map(e=>H(e,[r.x,r.z])));c(r.x,r.z,i+1,t.perches[n*6+5],(e,t)=>{let[n,i]=ir(r,e,t);return Math.abs(n)<r.hx+.8&&Math.abs(i)<r.hz+.8})});for(let e=0;e<t.trees.length;e+=4){let[n,r,i]=t.trees.subarray(e,e+3);c(n,r,2*i,7.2*i,(e,t)=>Math.hypot(e-n,t-r)<2*i)}return{x0:r,z0:i,cell:2,cols:a,rows:o,data:s}}var ac=0xffffffff,oc=255,sc=[{name:`Pigeons`,states:[{label:`On the ground`,of:[N.PECK]},{label:`In the air`,of:[N.FLY]},{label:`On roofs`,of:[N.PERCH]}]},{name:`Squirrels`,states:[{label:`On the ground`,of:[N.FORAGE,N.DIG,N.CARRY,N.BEG]},{label:`In trees`,of:[N.CROWN,N.DOWN,N.UP]},{label:`Running away`,of:[N.BOLT]}]},{name:`Rats`,states:[{label:`Out and about`,of:[N.SCURRY,N.SNIFF,N.RETURN]},{label:`Hiding`,of:[N.HIDDEN]},{label:`Running away`,of:[N.FLEE]}]}],cc=e=>e<l?`pigeon`:e<l+u?`squirrel`:`rat`;function lc(e,t,n=0){let r=new Float32Array(t,n*28*4,28),i=new Uint32Array(t,n*28*4,28);return{id:e,kind:cc(e),x:r[0],y:r[1],z:r[2],vel:[r[8],r[9],r[10]],timer:r[11],homeX:r[12],carrying:r[13]>.5,homeZ:r[14],state:i[16],site:i[17],leader:i[18],feeder:i[19]===ac?null:i[19],more:[r[20],r[21],r[22],r[23]],fear:r[24],wait:r[25]}}function uc(e,t){let n=t.animals,r=new Uint32Array(n.buffer,n.byteOffset,n.length),i=cc(e),a=(t,n)=>r[n*28+t]===r[e*28+t],o=[];for(let t=0;t*28<n.length;t++)t!==e&&cc(t)===i&&(i===`pigeon`?a(18,t):i===`squirrel`?a(17,t):a(12,t)&&a(14,t))&&o.push(t);return o}var dc=(e,t)=>new Uint32Array(t.animals.buffer,t.animals.byteOffset)[e*28+18];function el(e){let t=R(e+5e3);switch(cc(e)){case`pigeon`:return`${t<.45?`Blue-grey`:t<.72?`Chequered`:t<.86?`Black`:t<.93?`White`:`Reddish`} pigeon`;case`squirrel`:return t<.6?`Red squirrel`:`Grey squirrel`;default:return t<.5?`Dark brown rat`:`Brown rat`}}function tl(e,t,n){return e.kind===`pigeon`?t===0?`Keeps to itself`:t===1?`One of a pair`:`${e.leader===e.id?`Leads`:`Belongs to`} a flock of ${t+1}`:e.kind===`squirrel`?`Lives in a tree in the park, ${Math.round(e.more[0]*7.2)} m tall`:`Lives ${nl(e,n)?`behind the bins of ${ao(n,e.site)}`:`in a hole in a wall`}`}var nl=(e,t)=>t.places[e.site].open;function rl(e,t,n){let r=e.site*16;if(n.sites[r+8]>2)return`roof`;let{use:i}=t.blocks[new Uint32Array(n.sites.buffer,n.sites.byteOffset)[r+11]];return i===`park`?`park`:i===`plaza`?`square`:`street`}var il={roof:`on a roof`,park:`in the park`,square:`on the square`,street:`on the street`},al={roof:`a roof`,park:`the park`,square:`the square`,street:`the street`};function ol(e,t){return e.kind===`pigeon`?e.state===N.PERCH&&(t<5.3+1.2*R(e.leader)||t>20+.9*R(e.leader)):e.state===N.CROWN&&(t<6||t>20.3)}var sl=e=>e.state===N.FLY&&e.more[0]<=0&&e.fear>.7;function cl(e,t,n,r){switch(e.state){case N.PECK:return`${e.feeder===null?`Pecking about`:`Eating crumbs`} ${il[rl(e,t,n)]}`;case N.FLY:return sl(e)?`Getting out of someone’s way`:e.feeder===null?e.more[0]>0?e.leader===e.id?`Circling over the city`:`Flying with the flock`:`Flying to ${al[rl(e,t,n)]}`:`Flying to someone with bread`;case N.PERCH:return ol(e,r)?`Asleep on a roof`:`Sitting on a roof`;case N.CROWN:return ol(e,r)?`Asleep up in its tree`:`Up in its tree`;case N.DOWN:return`Climbing down`;case N.UP:return e.carrying?`Carrying a nut up its tree`:`Climbing up its tree`;case N.FORAGE:return`Off to look for nuts`;case N.DIG:return`Digging for nuts`;case N.CARRY:return e.carrying?`Taking a nut home`:`Going home for the night`;case N.BOLT:return`Running for its tree`;case N.BEG:return`Begging for nuts`;case N.HIDDEN:return nl(e,t)?`Hiding behind the bins`:`Hiding in its hole`;case N.SCURRY:return`Scurrying along the wall`;case N.SNIFF:return`Sniffing about`;case N.RETURN:return e.carrying?`Taking food home`:`Going home`;default:return`Running home to hide`}}function ll(e){return e.state===N.FLY?`${Math.round(e.y)} m up at ${Math.round(Math.hypot(...e.vel)*3.6)} km/h`:e.kind===`pigeon`||e.state===N.HIDDEN||e.state===N.CROWN?``:e.state===N.UP||e.state===N.DOWN?`${e.y.toFixed(1)} m up`:`${Math.round(Math.hypot(e.x-e.homeX,e.z-e.homeZ))} m from home`}function ul(e,t){let n=e=>Math.min(1,Math.max(0,e)),r={key:`fear`,label:`Nervous`,thought:e.fear>.9?`Too close!`:`Keep an eye on that one.`,value:n(e.fear)};if(e.kind===`pigeon`){let[,,,i]=e.more,a=i<0?1+i/Math.max(e.wait,1):1-i/(60+180*R(e.id+11));return[{key:`hunger`,label:`Wants crumbs`,thought:e.feeder===null?`There must be a crumb here somewhere.`:`Bread!`,value:n(a)},r,{key:`leave`,label:e.leader===e.id?`Wants to move on`:`Flock wants to move on`,thought:`Time to be somewhere else.`,value:n(1-t.more[1]/oc)}]}let i=e.state===N.CROWN||e.state===N.DIG||e.state===N.BEG||e.state===N.HIDDEN||e.state===N.SNIFF;return[r,{key:`patience`,label:`Impatient`,thought:e.state===N.CROWN||e.state===N.HIDDEN?`Is it safe to go out?`:e.state===N.BEG?`That one has nuts.`:e.kind===`rat`?`Something smells good.`:`There was a nut here somewhere.`,value:i&&e.wait>0?n(1-e.timer/e.wait):0}]}function dl(e,t,n){let r=e=>t.find(t=>t.key===e),i=e=>({thought:r(e).thought,top:r(e)});if(ol(e,n))return{thought:`Asleep.`,top:null};if(sl(e)||e.state===N.BOLT||e.state===N.FLEE)return{thought:`Too close!`,top:r(`fear`)};if(e.kind===`pigeon`)return e.feeder===null?e.fear>.7&&e.state===N.PECK?i(`fear`):e.state===N.FLY?i(`leave`):e.more[3]<0?{thought:`So full.`,top:null}:e.state===N.PECK?i(`hunger`):{thought:`Nothing gets past me up here.`,top:null}:i(`hunger`);switch(e.state){case N.CROWN:case N.HIDDEN:return e.fear>.3?{thought:`Someone is out there.`,top:r(`fear`)}:i(`patience`);case N.DIG:case N.BEG:case N.SNIFF:return i(`patience`);case N.UP:return e.carrying?{thought:`This one is for later.`,top:null}:e.fear>.3?i(`fear`):{thought:`Home at last.`,top:null};case N.CARRY:case N.RETURN:return{thought:e.carrying?`This one is for later.`:`That’s enough for now.`,top:null};default:return{thought:e.kind===`rat`?`What’s that smell?`:`Now, where are the nuts?`,top:null}}}var eu=e=>e.kind===`pigeon`&&e.leader===e.id?`Leads the flock. `:``;async function tu(){if(!navigator.gpu)throw Error(`This browser has no WebGPU. Use a current Chrome, Edge or Safari.`);let e=await navigator.gpu.requestAdapter({powerPreference:`high-performance`});if(!e)throw Error(`WebGPU is available but no graphics adapter was found.`);let t=e.features.has(`timestamp-query`),n=await e.requestDevice({requiredFeatures:t?[`timestamp-query`]:[],requiredLimits:{maxStorageBuffersPerShaderStage:Math.min(10,e.limits.maxStorageBuffersPerShaderStage)}});return n.addEventListener(`uncapturederror`,e=>console.error(`WebGPU:`,e.error.message)),{device:n,format:navigator.gpu.getPreferredCanvasFormat(),timestamps:t}}function nu(e,t,...n){let r=[ee(),...n].join(`
`),i=e.createShaderModule({label:t,code:r});return i.getCompilationInfo().then(e=>{let n=r.split(`
`);for(let r of e.messages)r.type===`error`&&console.error(`${t}:${r.lineNum}: ${r.message}
  ${n[r.lineNum-1]?.trim()}`)}),i}function ru(e,t,n,r){let i=Math.max(16,n.byteLength+3&-4),a=e.createBuffer({label:t,size:i,usage:r|GPUBufferUsage.COPY_DST});if(n.byteLength%4){let e=ArrayBuffer.isView(n)?new Uint8Array(n.buffer,n.byteOffset,n.byteLength):new Uint8Array(n),t=new Uint8Array(i);t.set(e),n=t}return e.queue.writeBuffer(a,0,n),a}var iu=(e,t)=>(Math.round(e*32767)&65535|Math.round(t*32767)<<16)>>>0;async function au(e,t,n,r){let i=e.createBuffer({size:n.length*r,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),a=e.createCommandEncoder();n.forEach((e,n)=>a.copyBufferToBuffer(t,e*r,i,n*r,r)),e.queue.submit([a.finish()]),await i.mapAsync(GPUMapMode.READ);let o=i.getMappedRange().slice(0);return i.destroy(),o}async function ou(e,t,n=0,r=t.size-n){let i=e.createBuffer({size:r,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),a=e.createCommandEncoder();a.copyBufferToBuffer(t,n,i,0,r),e.queue.submit([a.finish()]),await i.mapAsync(GPUMapMode.READ);let o=i.getMappedRange().slice(0);return i.destroy(),o}var su=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],cu=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],J=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],lu=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],uu=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],du=e=>Math.hypot(e[0],e[1],e[2]),ed=e=>J(e,1/(du(e)||1)),td=(e,t,n)=>Math.min(n,Math.max(t,e)),nd=(e,t,n)=>e+(t-e)*n,rd=(e,t,n)=>{let r=td((n-e)/(t-e),0,1);return r*r*(3-2*r)};function id(e,t){let n=new Float32Array(16);for(let r=0;r<4;r++)for(let i=0;i<4;i++){let a=0;for(let n=0;n<4;n++)a+=e[n*4+i]*t[r*4+n];n[r*4+i]=a}return n}function ad(e,t,n){let r=1/Math.tan(e/2);return new Float32Array([r/t,0,0,0,0,r,0,0,0,0,0,-1,0,0,n,0])}function od(e,t,n,r){let i=1/(n-r);return new Float32Array([1/e,0,0,0,0,1/t,0,0,0,0,i,0,0,0,n*i,1])}function sd(e,t,n){let r=ed(J(t,-1)),i=ed(uu(n,r)),a=uu(r,i);return new Float32Array([i[0],a[0],r[0],0,i[1],a[1],r[1],0,i[2],a[2],r[2],0,-lu(i,e),-lu(a,e),-lu(r,e),1])}var cd=[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],ld=e=>`${String(Math.floor(e)%24).padStart(2,`0`)}:${String(Math.floor(e%1*60)).padStart(2,`0`)}`,ud=131071,dd=e=>e===ud?null:e;function ef(e,t=0){let n=new Float32Array(e,t*176,44),r=new Uint32Array(e,t*176,44),i=(e,t)=>[0,1,2,3].filter(t=>r[e+t*2]!==oa).map(i=>{let a=r[e+i*2],o=n[e+i*2+1];return{kind:a&255,source:a>>>8&15,about:dd(a>>>12&ud),verdict:a>>>29,strength:t?0:o,time:t?o:0}}),a=e=>[r[40+e]&65535,r[40+e]>>>16],[[o,s],[c,l],[u,d],[f,p]]=[a(0),a(1),a(2),a(3)];return{anger:n[0],fear:n[1],sadness:n[2],joy:n[3],stress:n[4],willpower:n[5],drink:n[6],thoughts:i(16,!1).sort((e,t)=>t.strength-e.strength),memories:[0,1,2,3].filter(e=>r[24+e*2]!==0).map(e=>{let t=r[24+e*2];return{who:dd(t&ud),event:t>>>17&31,feeling:((t>>>22)-512)/511,time:n[25+e*2]}}),recent:i(32,!0),noticed:r[8]>>>17?{who:dd(r[8]&ud),event:r[8]>>>17,time:n[9]}:null,quarrel:r[10]>>>17?{who:dd(r[10]&ud),rung:r[10]>>>17,time:n[11]}:null,given:r[14]?{kind:r[14],until:n[15]}:null,deedUntil:n[12],coolUntil:n[13],tally:{snapped:o,argued:s,shoved:c,fought:l,shirked:u,resisted:d,gaveIn:f,madeUp:p}}}function tf(e){let t=[[e.anger>.6?`furious`:`annoyed`,e.anger>.18?1+e.anger:0],[e.fear>.5?`frightened`:`uneasy`,e.fear>.28?1+e.fear:0],[e.sadness>.5?`sad`:`a little down`,e.sadness>.34?.5+e.sadness:0],[e.stress>.65?`stressed`:`tense`,e.stress>.42?.4+e.stress:0],[e.drink>.55?`drunk`:`tipsy`,e.drink>.18?.8+e.drink:0],[`self-control worn thin`,e.willpower<.35?1-e.willpower:0],[e.joy>.62?`cheerful`:`content`,e.joy>.46&&e.anger<.18&&e.fear<.28?.2+e.joy:0]].filter(([,e])=>e>0).sort((e,t)=>t[1]-e[1]).slice(0,3).map(([e])=>e).join(`, `)||`calm`;return t[0].toUpperCase()+t.slice(1)}var Y=b,nf={[Y.SLEEP]:`Time for bed.`,[Y.WASH]:`I could use a shower.`,[Y.EAT_HOME]:`I should have something to eat at home.`,[Y.CAFE]:`A coffee and a bite would be nice.`,[Y.RESTAURANT]:`I feel like eating out.`,[Y.BAR]:`I could do with a drink.`,[Y.PARTY]:`There’s a party tonight.`,[Y.JOG]:`I need a run.`,[Y.GYM]:`I should go to the gym.`,[Y.PARK]:`I’d like to sit in the park for a while.`,[Y.SHOP]:`I’m out of milk again.`,[Y.STROLL]:`A walk would do me good.`,[Y.DOG]:`The dog needs a walk.`,[Y.CYCLE]:`I feel like getting the bike out.`,[Y.YOGA]:`Some yoga would loosen me up.`,[Y.BALL]:`Is anyone playing football?`,[Y.PICNIC]:`It’s a day for a picnic.`,[Y.READ]:`I want to get on with my book.`,[Y.PLAY]:`I want to go and play!`,[Y.CHESS]:`I fancy a game of chess.`,[Y.BROWSE]:`I feel like going shopping.`,[Y.VISIT]:`I could drop in on a friend.`,[Y.HOBBY]:`I could get on with my hobby.`,[Y.WORKOUT]:`A few exercises, right here.`,[Y.FEED]:`The birds will be waiting for me.`,[Y.TABLE_TENNIS]:`Anyone up for table tennis?`,[Y.FRISBEE]:`Let’s throw a frisbee around.`,[Y.BOULES]:`I fancy a round of boules.`,[Y.MUSIC]:`A bit of music would be nice.`,[Y.CINEMA]:`There’s a film I want to see.`,[Y.CONCERT]:`I’d love to hear some live music.`,[Y.MUSEUM]:`I could look in at the museum.`,[Y.LIBRARY]:`I should go to the library.`,[Y.MATCH]:`There’s a match on today!`,[Y.MARKET]:`The farmers’ market is on.`,[Y.FAIR]:`Let’s have a look at the street fair.`,[Y.SIGHTS]:`I could go and see the sights.`},rf=[`Did I lock the door?`,`I’m sure I’ve forgotten something.`,`What if it all goes wrong?`,`I’ll never get everything done.`,`Did I say something stupid earlier?`],af=[`Imagine living by the sea.`,`I wonder where that pigeon is going.`,`What would I do with a million?`,`That tune won’t leave my head.`,`If I could be anyone for a day…`,`I should learn to play the cello.`],of=(e,t)=>e===null?`someone`:si(e,t.household[e]).split(` `)[0];function sf(e,t){switch(e.event){case j.SNAPPED:return`The way ${t} spoke to me!`;case j.ARGUED:return`I should have had the last word with ${t}.`;case j.SHOVED:return`${t} actually pushed me.`;case j.HIT:return`I still can’t believe ${t} hit me.`;case j.APOLOGY:return`It was decent of ${t} to say sorry.`;case j.COMFORTED:return`${t} was so kind to me.`;case j.SAW_FIGHT:return`I keep seeing that fight.`;case j.GOOD_TALK:return`It was good to talk to ${t}.`;case j.HELPED:return`I’m glad I was there for ${t}.`;case j.SKIPPED:return`Did anyone notice I wasn’t there?`;default:return`I can’t get that business with ${t} out of my head.`}}function cf(e,{pop:t,person:n,mind:r,time:i}){let a=of(e.about,t),o=t.job[n.id]===3,s=t=>t[Math.floor(ne(n.id,Math.floor((e.time||i)/600))*t.length)],c=n.mode===T.INSIDE&&n.place===t.home[n.id];switch(e.kind){case Y.WORK:return o?`I have to go to school.`:`I have to get to work.`;case Y.RELAX:return c?`I just want to put my feet up.`:`I want to go home.`;case D.ONE_MORE:return`One more won’t hurt.`;case D.LIE_IN:return`Just five more minutes.`;case D.SKIP_WORK:return o?`What if I skipped school today?`:`What if I just didn’t go in today?`;case D.LEAVE_EARLY:return o?`Nobody would miss me in the last lesson.`:`Would anyone notice if I left now?`;case D.SNAP:return`${a} is getting on my nerves.`;case D.ARGUE:return`I’m going to tell ${a} what I think.`;case D.SHOVE:return`One more word and I’ll push ${a}.`;case D.HIT:return`I could hit ${a}.`;case D.WALK_AWAY:return`This isn’t worth it. I’m off.`;case D.APOLOGISE:return`I should say sorry to ${a}.`;case D.COMFORT:return`${a} looks unhappy.`;case D.STEP_IN:return`Somebody has to stop them.`;case D.WORRY:return s(rf);case D.REGRET:return e.about===null?`I should have gone in.`:`I shouldn’t have treated ${a} like that.`;case D.REPLAY:{let t=r.memories.filter(t=>t.who===e.about).sort((e,t)=>Math.abs(t.feeling)-Math.abs(e.feeling))[0];return t?sf(t,a):`I wonder how ${a} is.`}case D.DAYDREAM:return s(af);case D.LOOK_FORWARD:{let e=Math.floor(i/86400)%7;return e===3||e===4?`Nearly the weekend.`:i/3600%24<15?`This could be a good day.`:`${cd[(e+1)%7]} will be better still.`}default:return nf[e.kind]??`Hm.`}}function lf(e,{pop:t,person:n}){let r=of(e.about,t);switch(e.source){case O.ANGER:return e.about===null?`anger`:`anger at ${r}`;case O.FEAR:return`fear`;case O.SADNESS:return`sadness`;case O.JOY:return`a good mood`;case O.STRESS:return`stress`;case O.MEMORY:return`a memory`;case O.SOMEONE:return`seeing ${r}`;case O.DUTY:return`the thought of work`;case O.DRINK:return`drink`;case O.TIRED:return`tiredness`;case O.CONSCIENCE:return`conscience`;case O.BOREDOM:return`boredom`;default:{let r=ss({...n,activity:e.kind},os(n,t));return{hunger:`hunger`,tired:`tiredness`,home:`missing home`,lonely:`loneliness`,bored:`boredom`,restless:`restlessness`,unwashed:`feeling grubby`,errands:`an empty fridge`,dog:`the dog`,duty:re[t.job[n.id]].len>0?`duty`:`habit`}[r?.key??``]??`wanting some peace`}}}function uf(e){switch(e.verdict){case k.ACT:return`did it`;case k.LATER:return`not now`;case k.CONTROL:return`resisted`;case k.DUTY:return`duty came first`;case k.CONSCIENCE:return`it felt wrong`;case k.FEAR:return`didn’t dare`;default:return``}}function df(e){switch(e.verdict){case k.LATER:return`put off for now`;case k.CONTROL:return`held back by self-control`;case k.DUTY:return`held back by duty`;case k.CONSCIENCE:return`held back by conscience`;case k.FEAR:return`held back by fear`;case k.ACT:return`acting on it`;default:return``}}var ep=Object.keys(b).map(e=>e.toLowerCase()),tp=e=>ep[e]??Object.entries(D).find(([,t])=>t===e)?.[0].toLowerCase()??`thought ${e}`,np=Object.keys(k).map(e=>e.toLowerCase()),rp=e=>`${String(Math.floor(e)%24).padStart(2,`0`)}:${String(Math.floor(e%1*60)).padStart(2,`0`)}`;function ip(e,t,n,r){let i=async()=>{let t=await ou(r,e.people);return{f:new Float32Array(t),u:new Uint32Array(t)}};return{snapshot:i,async day(t=24,n=1,r){let i=[];for(let a=0;a<t;a+=n){await e.fastForward(n*3600,r);let t=await e.readStats();i.push(`d${e.day} ${rp(e.hour)} `+t.activity.map((e,t)=>e?`${ep[t]}:${e}`:``).filter(Boolean).join(` `)+` | travel ${t.travelling} talk ${t.talking} hunger ${t.hunger.toFixed(2)} tired ${t.tired.toFixed(2)} home ${t.homesick.toFixed(2)} lonely ${t.lonely.toFixed(2)}`)}return i},async diary(n,r=24,a=2){let o=new Map,s=new Map,c=new Map(n.map(e=>[e,[`${si(e,t.household[e])}, ${t.age[e]}, ${re[t.job[e]].title}`]]));for(let l=0;l<r*12;l++){await e.fastForward(300,a);let{u:r}=await i();for(let i of n){let n=i*32,a=`${ep[r[n+16]]}${r[n+17]===T.INSIDE?``:` (on the way)`}`;o.get(i)!==a&&c.get(i).push(`${rp(e.hour)} ${a}`),o.set(i,a);for(let n of ef(await e.readMind(i)).recent.reverse())n.time<=(s.get(i)??0)||n.kind<P.length||(s.set(i,n.time),c.get(i).push(`${rp(n.time/3600%24)} "${tp(n.kind)}" ${np[n.verdict]}${n.about===null?``:`, ${si(n.about,t.household[n.about])}`}`))}}return[...c.values()].map(e=>e.join(` · `))},async audit(){let{f:t,u:n}=await i(),r=0,a=0,o=0,c=0,l=0,u=0,d=0,f=0,p={},m=e.cityRef;for(let i=0;i<s;i++){let s=i*32,h=t[s],g=t[s+1],_=t[s+2];(h!==h||g!==g||_!==_)&&r++;let v=m.places[n[s+18]],y=n[s+17];if(y===T.INSIDE){let[e,t]=ir(v,h,_);v.kind!==S.FAIR&&v.kind!==S.SIGHT&&(v.kind===S.PARK||v.kind===S.STADIUM?oe(m.blocks[v.block].corners,[h,_])<-1:Math.abs(e)>v.hx+1||Math.abs(t)>v.hz+1)&&a++,Math.abs((g-v.baseY)/v.floorH-(n[s+20]&255))>.1&&o++}else if(!x.has(n[s+16])&&e.time-t[s+15]>7200){c++;let e=`mode${y}`;p[e]=(p[e]??0)+1}if(y===T.STREET||y===T.APPROACH){let{west:e,east:t}=m.plan.banks;h>tn(e,_)&&h<tn(t,_)&&!m.bridges.some(e=>Math.abs((h-e.x)*e.ax+(_-e.z)*e.az)<e.hx+1&&Math.abs((_-e.z)*e.ax-(h-e.x)*e.az)<e.hz+1)&&d++;let r=m.blocks[y===T.STREET?m.nodeBlock[n[s+21]]:m.places[n[s+19]].block];r.use!==`park`&&r.use!==`plaza`&&r.use!==`stadium`&&oe(r.corners,[h,_])>.6&&f++}t[s+9]>.95&&l++,t[s+8]>.95&&u++}return{nan:r,outside:a,wrongFloor:o,stuck:c,stuckBy:p,starving:l,exhausted:u,inWater:d,inWalls:f}},async minds(){let n=await ou(r,e.minds),i={anger:0,fear:0,sadness:0,joy:0,stress:0,willpower:0,drink:0},a={snapped:0,argued:0,shoved:0,fought:0,shirked:0,resisted:0,gaveIn:0,madeUp:0},o={},c=0;for(let e=0;e<s;e++){let r=ef(n,e);for(let e of Object.keys(i))i[e]+=r[e]/s;for(let e of Object.keys(a))a[e]+=r.tally[e];if(t.age[e]<18&&r.tally.shoved+r.tally.fought>0&&c++,!r.recent.length)continue;let l=o[tp(r.recent[0].kind)]??={},u=np[r.recent[0].verdict];l[u]=(l[u]??0)+1}return{feelings:i,total:a,minorsFighting:c,thoughts:o}},async animals(){let t=await ou(r,n.animals),i=new Float32Array(t),a=new Uint32Array(t),o=Object.keys(N).map(e=>e.toLowerCase()),s=e.cityRef,c={},d={},p=0,m=0;for(let e=0;e<f;e++){let t=e*28,[n,r,f]=[i[t],i[t+1],i[t+2]];(n!==n||r!==r||f!==f)&&p++;let h=a[t+16];c[o[h]]=(c[o[h]]??0)+1,a[t+19]!==0xffffffff&&(d[a[t+19]]=(d[a[t+19]]??0)+1),!(e>=l+u&&h===N.HIDDEN)&&h!==N.PERCH&&s.buildings.some(({shape:e,height:t})=>{if(Math.abs(n-e.x)+Math.abs(f-e.z)>90||r>t-1.5)return!1;let[i,a]=ir(e,n,f);return Math.abs(i)<e.hx-.4&&Math.abs(a)<e.hz-.4})&&m++}return{doing:c,audience:d,nan:p,inWalls:m}},async punctuality(){let{u:n}=await i(),r=new Float32Array(t.profiles),a=new Uint32Array(t.profiles),o=0,c=0,l=0,u={};for(let i=0;i<s;i++){let s=(e.hour-r[i*16+4]+24)%24;t.work[i]===0xffffffff||s<.25||s>1.5||!(a[i*16+12]>>>16+e.day%7&1)||(o++,n[i*32+16]===4?n[i*32+17]===T.INSIDE?c++:l++:u[ep[n[i*32+16]]]=(u[ep[n[i*32+16]]]??0)+1)}return{due:o,there:c,coming:l,absent:u}},async crowding(){let{u:t}=await i(),n={};for(let r=0;r<s;r++){let i=t[r*32+16],a=e.cityRef.places[t[r*32+19]];if(a.kind!==S.PARK||x.has(i))continue;let o=n[ep[i]]??={};o[a.block]=(o[a.block]??0)+1}return Object.fromEntries(Object.entries(n).map(([e,t])=>[e,Math.max(...Object.values(t))]))},placeNames:I,activities:P}}var ap=1.66,op=17,sp=class{canvas;city;onClick;onModeChange;mode=`fly`;pos=[0,0,0];yaw=0;pitch=0;fovY=.98;target=null;drift=[0,0,0];followDistance=7;small=!1;smooth=null;keys=new Set;glide=[0,0,0];dragging=!1;moved=0;walls;constructor(e,t,n,r){this.canvas=e,this.city=t,this.onClick=n,this.onModeChange=r,this.walls=new Float32Array(t.buildings.length*op),t.buildings.forEach((e,t)=>{let{x:n,z:r}=e.shape,i=Math.max(...e.outline.map(e=>(e[0]-n)**2+(e[1]-r)**2));this.walls.set([n,r,i,e.venue>=0?v:0,e.height],t*op),e.outline.forEach((n,r)=>{let i=W(n,e.outline[(r+1)%4]);this.walls.set([i[1],-i[0],n[0]*i[1]-n[1]*i[0]],t*op+5+r*3)})}),e.addEventListener(`pointerdown`,t=>{document.pointerLockElement===e?this.onClick(.5,.5):(this.dragging=!0,this.moved=0,e.setPointerCapture(t.pointerId))}),e.addEventListener(`pointermove`,t=>{let n=document.pointerLockElement===e;if(!this.dragging&&!n)return;this.moved+=Math.abs(t.movementX)+Math.abs(t.movementY);let r=n?.0022:.0042,i=n||this.mode===`follow`?1:-1;this.yaw+=t.movementX*r*i*(this.mode===`follow`?-1:1)*-1,this.pitch=td(this.pitch-t.movementY*r*i,-1.5,this.mode===`follow`?.25:1.4)}),e.addEventListener(`pointerup`,t=>{if(this.dragging&&this.moved<5){let n=e.getBoundingClientRect();this.onClick((t.clientX-n.left)/n.width,(t.clientY-n.top)/n.height)}this.dragging=!1}),e.addEventListener(`pointercancel`,()=>{this.dragging=!1}),e.addEventListener(`wheel`,e=>{e.preventDefault();let t=td(e.deltaY,-120,120);this.mode===`follow`?this.followDistance=td(this.followDistance*Math.exp(t*.004),this.small?.9:1.6,160):this.mode===`fly`&&(this.glide=su(this.glide,J(this.forward,-t*.022*(4+this.pos[1]))))},{passive:!1}),window.addEventListener(`keydown`,e=>{e.metaKey||e.ctrlKey||e.altKey||e.target instanceof HTMLInputElement||this.keys.add(e.code)}),window.addEventListener(`keyup`,e=>this.keys.delete(e.code)),window.addEventListener(`blur`,()=>this.keys.clear())}get forward(){let e=Math.cos(this.pitch);return[Math.sin(this.yaw)*e,Math.sin(this.pitch),Math.cos(this.yaw)*e]}get right(){return ed(uu(this.forward,[0,1,0]))}get up(){return uu(this.right,this.forward)}setMode(e){if(e!==this.mode){if(this.mode===`walk`&&document.pointerLockElement&&document.exitPointerLock(),e===`walk`){let e=this.nearestStreet(this.pos[0],this.pos[2]);this.pos=[e[0],ap,e[1]],this.pitch=0,Promise.resolve(this.canvas.requestPointerLock?.()).catch(()=>void 0)}e===`follow`&&(this.smooth=null,this.pitch=Math.min(this.pitch,-.3)),this.glide=[0,0,0],this.mode=e,this.onModeChange()}}setSubject(e){e!==this.small&&(this.small=e,this.followDistance=e?2.6:7)}lookDown(){this.mode===`follow`&&(this.pitch=Math.min(this.pitch,-.62))}nearestStreet(e,t){let n=this.city.nodePos,r=[0,0],i=1/0;for(let a=0;a<this.city.nodeCount;a++){let o=n[a*4]+n[a*4+2]*.5,s=n[a*4+1]+n[a*4+3]*.5,c=(o-e)**2+(s-t)**2;c<i&&(i=c,r=[o,s])}return r}passable(e,t,n,r){let i=this.city,a=.3;if(n>tn(i.plan.banks.west,r)-a&&n<tn(i.plan.banks.east,r)+a&&!i.bridges.some(e=>Math.abs((n-e.x)*e.ax+(r-e.z)*e.az)<e.hx+2&&Math.abs((r-e.z)*e.ax-(n-e.x)*e.az)<e.hz-.4)||n<i.bounds.x0-400||n>i.bounds.x1+400||r<i.bounds.z0-400||r>i.bounds.z1+400)return!1;for(let o of i.buildings){let s=o.shape;if(Math.abs(n-s.x)+Math.abs(r-s.z)>100)continue;let[c,l]=ir(s,n,r);if(Math.abs(c)>s.hx+a||Math.abs(l)>s.hz+a)continue;if(o.venue<0)return!1;let u=i.places[o.venue],[d,f]=ir(u,e,t),[p,m]=ir(u,n,r),h=u.hx-Math.abs(p);if(m+u.hz<.2){if(f+u.hz>.2&&h<.5)return!1}else if(h<.5||f+u.hz<.2&&u.hx-Math.abs(d)<.5||m>u.hz-.5)return!1}return!0}raycast(e,t,n,r=1/0){let i=t[1]<-1e-4?Math.min(n,-e[1]/t[1]):n,a=this.walls,o=Math.max(t[0]*t[0]+t[2]*t[2],1e-12),s=1/(Math.abs(t[1])>1e-9?t[1]:1e-9);for(let n=0;n<a.length;n+=op){let c=a[n]-e[0],l=a[n+1]-e[2],u=c*t[0]+l*t[2],d=a[n+2];if(u<0&&c*c+l*l>d)continue;let f=c*t[2]-l*t[0];if(f*f>d*o||r<=a[n+3])continue;let p=(a[n+3]-e[1])*s,m=(Math.min(a[n+4],r)-e[1])*s,h=Math.max(0,Math.min(p,m)),g=Math.min(i,Math.max(p,m));for(let r=n+5;r<n+op&&h<=g;r+=3){let n=a[r+2]-(e[0]*a[r]+e[2]*a[r+1]),i=t[0]*a[r]+t[2]*a[r+1];Math.abs(i)<1e-9?n<0&&(g=-1):i>0?g=Math.min(g,n/i):h=Math.max(h,n/i)}h<=g&&h>0&&(i=h)}return i}update(e,t){let n=this.keys,r=(e,t)=>+!!e.some(e=>n.has(e))-!!t.some(e=>n.has(e)),i=r([`KeyW`,`ArrowUp`],[`KeyS`,`ArrowDown`]),a=r([`KeyD`],[`KeyA`]);this.yaw-=r([`ArrowRight`],[`ArrowLeft`])*e*1.4;let o=r([`KeyE`],[`KeyQ`]),s=n.has(`ShiftLeft`)||n.has(`ShiftRight`);if(this.mode===`follow`){if(i||a){this.setMode(`fly`);return}if(!this.target)return;let n=su(this.target,[0,this.small?.25:1.35,0]),r=1-Math.exp(-e*9),o=this.smooth&&su(this.smooth,this.drift);this.smooth=o?su(o,J(su(n,J(o,-1)),r)):n;let s=J(this.forward,-1),c=this.raycast(this.smooth,s,this.followDistance+.4,t);this.pos=su(this.smooth,J(s,Math.max(.8,Math.min(this.followDistance,c-.4)))),this.pos[1]=Math.max(.3,this.pos[1]);return}let c=su(J([Math.sin(this.yaw),0,Math.cos(this.yaw)],i),J(this.right,a));if((i||a)&&(c=ed(c)),this.mode===`walk`){let t=(s?8:3.2)*e,[n,,r]=this.pos;this.passable(n,r,n+c[0]*t,r)&&(this.pos[0]+=c[0]*t),this.passable(this.pos[0],r,this.pos[0],r+c[2]*t)&&(this.pos[2]+=c[2]*t),this.pos[1]=ap;return}let l=(8+this.pos[1]*.85)*(s?3:1);this.glide=su(J(this.glide,Math.exp(-e*7)),J(su(c,[0,o*.7,0]),l*(1-Math.exp(-e*7)))),this.pos=su(this.pos,J(this.glide,e)),this.pos[0]=td(this.pos[0],-4e3,4e3),this.pos[1]=td(this.pos[1],1.2,2500),this.pos[2]=td(this.pos[2],-4e3,4e3)}ray(e,t,n){let r=Math.tan(this.fovY/2);return ed(su(this.forward,su(J(this.right,(e*2-1)*r*n),J(this.up,(1-t*2)*r))))}},cp=`struct Params {
  time: f32,        // simulated seconds since Monday 00:00
  dt: f32,          // simulated seconds in this step
  tod: f32,         // time of day in hours
  day: u32,
  step: u32,
  nodeCount: u32,
  placeCount: u32,
  nearOffset: u32,  // where the nearest-venue table starts in cityData
  animScale: f32,   // slows leg movement when time is compressed
  blockCount: u32,
  mapOffset: u32,   // where the coarse map of blocks starts in cityData
  pad0: u32,
}

struct Profile {
  home: u32, homeSlot: u32, work: u32, workSlot: u32,
  shiftStart: f32, shiftLen: f32, wake: f32, bed: f32,
  extraversion: f32, fitnessDrive: f32, foodie: f32, spontaneity: f32,
  info: u32,        // job | age << 8 | workdays << 16
  character: u32,   // five traits of six bits, see TRAIT_...
  look: u32,
  walkSpeed: f32,
}

struct Person {
  pos: vec3f, heading: f32,
  vel: vec2f, phase: f32, homesick: f32,
  // Pressures run from 0 (satisfied) to 1 (cannot be ignored).
  energy: f32, hunger: f32, hygiene: f32, fitness: f32,
  social: f32, fun: f32, errands: f32, since: f32,
  activity: u32, mode: u32, place: u32, dest: u32,
  destSlot: u32, node: u32, goalNode: u32, think: f32,
  partner: u32, chat: f32, trip: u32, duty: f32,
  dog: f32,         // how badly the dog wants out, for those who have one
  done: u32,        // one bit per activity already enjoyed since waking
  rng: u32,
  pose: u32,        // pose | what they are doing to their partner << 8, see DEED_...
}

/// What goes on inside. Feelings run from 0 to 1.
struct Mind {
  anger: f32, fear: f32, sadness: f32, joy: f32,
  stress: f32, willpower: f32, drink: f32,
  spare: f32,
  noticed: u32, noticedAt: f32,   // who | what << 17
  quarrel: u32, quarrelAt: f32,   // with whom | how far it has gone << 17
  deedUntil: f32,
  coolUntil: f32,   // no more trouble before then
  given: u32, givenUntil: f32,    // the temptation they gave in to
  slots: array<vec2u, 4>,         // thoughts competing for attention, with their strength
  memories: array<vec2u, 4>,      // who | what << 17 | feeling << 22, and when
  recent: array<vec2u, 4>,        // conscious thoughts, latest first, and when
  tally: vec4u,     // for the console, in halves: snapped, argued | shoved, fought | shirked, resisted | gave in, made up
}

struct Place {
  center: vec2f, axis: vec2f,   // axis runs along the front
  half: vec2f, door: vec2f,
  skew: vec2f,      // how the end walls lean, see toWorld
  baseY: f32, floorH: f32, floors: u32, kind: u32,
  nodeA: u32, nodeB: u32, distA: f32, distB: f32,
  cells: u32,       // nx | nz << 16
  capacity: u32,
  block: u32,
  flags: u32,       // bit 0: open front, bits 1..2: which gate of a park, bits 3..7: what a park is equipped with, bits 8..: sign
}

struct Neighbour {
  pos: vec3f, id: u32,
  vel: vec2f, meta_: u32, partner: u32,
}

// Carried in the top bits of Person.trip while out and about.
const ON_BIKE = 0x80000000u;
const WITH_DOG = 0x40000000u;

const NONE = 0xffffffffu;
const PI = 3.14159265;
const TAU = 6.2831853;

fn hash_u(x: u32) -> u32 {
  var h = (x ^ (x >> 16u)) * 0x7feb352du;
  h = (h ^ (h >> 15u)) * 0x846ca68bu;
  return h ^ (h >> 16u);
}
fn hash01(x: u32) -> f32 { return f32(hash_u(x) >> 8u) / 16777216.0; }
fn hash2(a: u32, b: u32) -> f32 { return hash01((a * 0x9e3779b1u) ^ hash_u(b + 0x51ed270bu)); }

/// Activities that happen on the streets themselves, without a destination.
fn roams(a: u32) -> bool { return a == ACT_JOG || a == ACT_STROLL || a == ACT_DOG || a == ACT_CYCLE; }

fn ageOf(info: u32) -> u32 { return (info >> 8u) & 255u; }
fn jobOf(info: u32) -> u32 { return info & 255u; }

/// Hours after \`start\`, wrapping at midnight.
fn hoursSince(t: f32, start: f32) -> f32 { return fract((t - start + 48.0) / 24.0) * 24.0; }

/// 1 inside [a, b] (may cross midnight), easing over \`soft\` hours at both ends.
fn window(t: f32, a: f32, b: f32, soft: f32) -> f32 {
  let x = hoursSince(t, a);
  let len = b - a;
  return clamp(min(x / soft, (len - x) / soft), 0.0, 1.0);
}

/// Bond strength 0..1 if j is among a packed friend entry, else -1.
fn friendId(f: u32) -> u32 { return f & 0x1ffffu; }
fn friendStrength(f: u32) -> f32 { return f32(f >> 17u) / 32767.0; }
fn packFriend(id: u32, s: f32) -> u32 { return (id & 0x1ffffu) | (u32(clamp(s, 0.0, 1.0) * 32767.0) << 17u); }

fn slotFloor(slot: u32) -> u32 { return slot & 255u; }
fn slotCell(slot: u32) -> u32 { return (slot >> 8u) & 0xffffu; }
fn slotMember(slot: u32) -> u32 { return slot >> 24u; }

// Every place has its own axes: u along the front, v from the front inwards, with
// the origin in the middle. \`half\` bounds them; where end walls lean, \`skew\` spreads
// that rectangle over the real footprint. city/shape.ts has the same formulas.
fn inwardOf(pl: Place) -> vec2f { return vec2f(-pl.axis.y, pl.axis.x); }
fn toWorld(pl: Place, p: vec2f) -> vec2f {
  return pl.center + pl.axis * (p.x + p.y * (pl.skew.y - pl.skew.x * p.x)) + inwardOf(pl) * p.y;
}
fn toPlace(pl: Place, world: vec2f) -> vec2f {
  let d = world - pl.center;
  let v = dot(d, inwardOf(pl));
  return vec2f((dot(d, pl.axis) - pl.skew.y * v) / max(1.0 - pl.skew.x * v, 1e-3), v);
}
fn within(pl: Place, world: vec2f) -> bool { return all(abs(toPlace(pl, world)) < pl.half); }
fn gateOf(pl: Place) -> u32 { return (pl.flags >> 1u) & 3u; }
fn signOf(pl: Place) -> u32 { return pl.flags >> 8u; }
/// Places under the open sky. config.ts has the same list.
fn outdoors(kind: u32) -> bool { return kind == KIND_PARK || kind >= KIND_STADIUM; }

/// The flat, desk or station a slot refers to, as a rectangle in place coordinates.
fn cellRect(pl: Place, slot: u32) -> vec4f {
  let nx = pl.cells & 0xffffu;
  let nz = pl.cells >> 16u;
  let size = (2.0 * pl.half - 0.6) / vec2f(f32(nx), f32(nz));
  let c = slotCell(slot);
  let o = 0.3 - pl.half + vec2f(f32(c % nx), f32((c / nx) % nz)) * size;
  return vec4f(o, o + size);
}

/// Table grid. The same formula places the furniture in render/scene.ts.
fn tableGrid(half: vec2f) -> vec2u {
  return vec2u(max(vec2f(1.0), floor((2.0 * half - vec2f(2.0, 5.0)) / 3.0)));
}
fn tableAt(half: vec2f, g: vec2u, i: u32) -> vec2f {
  let u = -half.x + 1.0 + (f32(i % g.x) + 0.5) * (2.0 * half.x - 2.0) / f32(g.x);
  let v = -half.y + 1.6 + (f32(i / g.x) + 0.5) * (2.0 * half.y - 5.0) / f32(g.y);
  return vec2f(u, v);
}

// --- Parks, in place coordinates. The same formulas place the props in city/park.ts. ------
/// Bench k of 16: where it stands (xy) and which way it faces (zw).
fn benchAt(k: u32) -> vec4f {
  let alongX = (k & 2u) == 0u;
  let d = select(12.5, 25.0, (k & 8u) != 0u) * select(1.0, -1.0, (k & 1u) != 0u);
  let s = select(1.0, -1.0, (k & 4u) != 0u);
  if (alongX) { return vec4f(d, 2.7 * s, 0.0, -s); }
  return vec4f(2.7 * s, d, -s, 0.0);
}
const LAWN_PITCH = 0u;
const LAWN_YOGA = 1u;
const LAWN_PLAYGROUND = 2u;
const LAWN_PICNIC = 3u;
/// Centre and half size of a corner lawn.
fn lawnAt(half: vec2f, q: u32) -> vec4f {
  let s = vec2f(select(-1.0, 1.0, q == 0u || q == 3u), select(-1.0, 1.0, q < 2u));
  return vec4f(half * 0.72 * s, half * 0.22);
}

// Games and music, which take more than one. Every kind has a few sites with so many seats
// each; seat numbers run through all of them. From WATCHING on it is a site to look on at.
const WATCHING = 60u;
fn isGame(a: u32) -> bool { return a == ACT_CHESS || a == ACT_TABLE_TENNIS || a == ACT_FRISBEE || a == ACT_BOULES || a == ACT_MUSIC; }
/// How many sites a park has, and seats at each.
fn gameShape(a: u32) -> vec2u {
  switch (a) {
    case ACT_CHESS: { return vec2u(6u, 2u); }
    case ACT_TABLE_TENNIS: { return vec2u(4u, 2u); }
    case ACT_FRISBEE: { return vec2u(2u, 2u); }
    case ACT_BOULES: { return vec2u(2u, 6u); }
    default: { return vec2u(2u, 9u); }
  }
}
fn siteOf(a: u32, cell: u32) -> u32 { return select(cell / gameShape(a).y, cell - WATCHING, cell >= WATCHING) % gameShape(a).x; }
fn siteAt(a: u32, site: u32) -> vec2f {
  let s = select(1.0, -1.0, (site & 1u) != 0u);
  switch (a) {
    case ACT_CHESS: { return array<vec2f, 3>(vec2f(6.0, 6.0), vec2f(10.0, 6.0), vec2f(6.0, 10.0))[site % 3u] * select(-1.0, 1.0, site < 3u); }
    case ACT_TABLE_TENNIS: { return select(vec2f(8.3, 24.6), vec2f(11.3, 11.3), site < 2u) * s; }
    case ACT_FRISBEE: { return vec2f(0.7071, -0.7071) * select(9.0, 13.0, site == 1u); }
    case ACT_BOULES: { return vec2f(23.5, 8.3) * s; }
    default: { return vec2f(23.5, -8.3) * s; }
  }
}
/// Where someone with this seat belongs. In boules that is where they wait for their turn.
fn seatAt(a: u32, cell: u32) -> vec2f {
  let site = siteOf(a, cell);
  let n = cell % gameShape(a).y;
  let c = siteAt(a, site);
  let side = select(-1.0, 1.0, (n & 1u) != 0u);
  switch (a) {
    case ACT_CHESS: { return c + vec2f(0.78 * side, 0.0); }
    case ACT_TABLE_TENNIS: { return c + vec2f(1.95 * side, 0.0); }
    case ACT_FRISBEE: { return c + vec2f(0.7071) * side * select(3.6, 4.6, site == 1u); }
    case ACT_BOULES: { return c + vec2f(2.05 * side, -2.2 + 0.8 * f32(n / 2u)) * sign(c.y); }
    default: { let turn = f32(n) / 9.0 * TAU; return c + vec2f(cos(turn), sin(turn)) * 1.75; }
  }
}
/// The table tennis ball in place coordinates, there and back every 1.7 seconds. Bounces once on the far half.
fn rallyAt(site: u32, seconds: f32) -> vec3f {
  let x = seconds / 0.85;
  let k = u32(x);
  let f = fract(x);
  let from_ = select(-1.0, 1.0, (k & 1u) != 0u);
  let z = mix(hash2(k, site) - 0.5, hash2(k + 1u, site) - 0.5, f);
  let y = select(0.79 + 0.3 * (f - 0.72) / 0.28, mix(1.09, 0.79, f / 0.72) + 0.75 * f * (0.72 - f), f < 0.72);
  let c = siteAt(ACT_TABLE_TENNIS, site);
  return vec3f(c.x + from_ * (1.0 - 2.0 * f) * 1.6, y, c.y + z);
}
/// The frisbee: in the air for the first part of each throw, then in the hands of whoever caught it.
const THROW_TIME = 3.4;
const IN_FLIGHT = 0.42;
fn discAt(site: u32, seconds: f32) -> vec3f {
  let x = seconds / THROW_TIME;
  let k = u32(x) & 1u;
  let c = siteAt(ACT_FRISBEE, site);
  let a = mix(seatAt(ACT_FRISBEE, site * 2u + k), c, 0.1);
  let b = mix(seatAt(ACT_FRISBEE, site * 2u + 1u - k), c, 0.1);
  let f = min(fract(x) / IN_FLIGHT, 1.0);
  let at = mix(a, b, f) + vec2f(0.7071, -0.7071) * sin(f * PI) * (hash2(u32(x), site) - 0.5) * 2.0;
  return vec3f(at.x, 1.08 + 0.7 * sin(f * PI), at.y);
}
/// Boules: six turns of six seconds, then a while to argue about it. Whose turn it is and how far into it.
fn bowlTurn(site: u32, block: u32, seconds: f32) -> vec2f {
  let x = (seconds + f32(site * 17u + block % 7u * 29u)) / 6.0;
  return vec2f(f32(u32(x) % 8u), fract(x));
}
const RELEASE = 0.6;
/// Where the boule of player n is, or y = 0 while it has not been thrown yet.
fn bouleAt(site: u32, block: u32, n: u32, seconds: f32) -> vec3f {
  let turn = bowlTurn(site, block, seconds);
  let since = (turn.x + turn.y - f32(n) - RELEASE) * 6.0;
  if (since < 0.0) { return vec3f(0.0); }
  let c = siteAt(ACT_BOULES, site);
  let game = u32((seconds + f32(site * 17u + block % 7u * 29u)) / 48.0);
  let to = c + vec2f((hash2(game, n + block * 8u) - 0.5) * 2.0, 1.2 + 1.8 * hash2(game, n + block * 8u + 4u)) * sign(c.y);
  let f = min(since / 1.0, 1.0);
  let at = mix(c + vec2f(0.0, -2.6) * sign(c.y), to, f);
  return vec3f(at.x, 0.075 + 0.6 * (1.0 - f) + 1.1 * f * (1.0 - f) * 2.0, at.y);
}

// Every block has 32 words behind the per-place counters in placeStats: 0..10 people per pastime,
// 11 yoga mats taken, 12..13 bench seats, 14..18 seats at chess, table tennis, frisbee, boules and
// music, 19..23 who is feeding the animals: person + 1, plus NUTS if it is the squirrels. Then one bit
// per pastime: 24 those with room for more, 25 those where someone is waiting for company.
// Blocks with a cinema, concert hall, library or stadium keep the seats taken there in 0..25 instead.
// 26 holds those who make an event: players, musicians and stall keepers. 27 has one bit for every kind of
// outing it is worth coming here for right now, from ACT_CINEMA on.
const PARK_WORDS = 32u;
const ROOMY = 24u;
const CALLING = 25u;
const ON_NOW = 27u;
/// First word and number of numbered seats for a pastime; people beyond that improvise.
fn seatsFor(a: u32) -> vec2u {
  switch (a) {
    case ACT_YOGA: { return vec2u(11u, 28u); }
    case ACT_CHESS: { return vec2u(14u, 12u); }
    case ACT_TABLE_TENNIS: { return vec2u(15u, 8u); }
    case ACT_FRISBEE: { return vec2u(16u, 4u); }
    case ACT_BOULES: { return vec2u(17u, 12u); }
    case ACT_MUSIC: { return vec2u(18u, 18u); }
    case ACT_PARK, ACT_READ, ACT_FEED: { return vec2u(12u, 48u); }
    default: { return vec2u(0u, 0u); }
  }
}
/// Room for each kind of pastime in one park.
fn pastime(a: u32) -> u32 {
  switch (a) {
    case ACT_PARK, ACT_READ: { return 0u; }
    case ACT_YOGA: { return 1u; }
    case ACT_BALL: { return 2u; }
    case ACT_PICNIC: { return 3u; }
    case ACT_PLAY: { return 4u; }
    case ACT_CHESS: { return 5u; }
    case ACT_FEED: { return 6u; }
    case ACT_TABLE_TENNIS: { return 7u; }
    case ACT_FRISBEE: { return 8u; }
    case ACT_BOULES: { return 9u; }
    case ACT_MUSIC: { return 10u; }
    default: { return NONE; }
  }
}
const PASTIME_ROOM = array<u32, 11>(140u, 28u, 14u, 48u, 32u, 18u, FEEDERS, 12u, 4u, 12u, 18u);

/// What goes on in a park right now, one bit per pastime. Sitting about and feeding the birds always
/// do. Beyond that a park has the two things it is equipped for, and one more that changes every few hours.
fn offers(pl: Place, time: f32) -> u32 {
  let has = (pl.flags >> 3u) & 31u;
  var m = 1u | (1u << 6u);
  if ((has & HAS_CHESS) != 0u) { m |= 1u << 5u; }
  if ((has & HAS_TABLE_TENNIS) != 0u) { m |= 1u << 7u; }
  if ((has & HAS_BOULES) != 0u) { m |= 1u << 9u; }
  if ((has & HAS_PITCH) != 0u) { m |= 1u << 2u; }
  if ((has & HAS_PLAYGROUND) != 0u) { m |= 1u << 4u; }
  let shift = hash01(pl.block + 60u) * 3.0; // not everywhere at the same moment
  let spell = floor(time / 10800.0 + shift);
  let hour = fract((spell + 0.5 - shift) / 8.0) * 24.0;
  let roll = hash2(pl.block + 911u, u32(spell));
  var extra = 10u; // music
  if (hour < 10.5) { extra = select(8u, 1u, roll < 0.7); }
  else if (hour < 16.5) { if (roll < 0.45) { extra = 3u; } else if (roll < 0.75) { extra = 8u; } }
  else if (roll < 0.35) { extra = 1u; } else if (roll < 0.6) { extra = 3u; }
  if (signOf(pl) == 0u || extra == 10u) { m |= 1u << extra; } // no lawns on a square
  return m;
}

// --- Going out ------------------------------------------------------------------------------
/// Hours a market, fair or match runs on this weekday, or (99, 99).
fn eventHours(pl: Place, weekday: u32) -> vec2f {
  switch (pl.kind) {
    case KIND_FAIR: { if (weekday >= 5u && ((signOf(pl) + weekday) & 1u) == 0u) { return select(vec2f(12.0, 21.5), vec2f(11.5, 19.0), weekday == 6u); } }
    case KIND_STADIUM: { return matchHours(signOf(pl), weekday); }
    case KIND_SIGHT: { if (signOf(pl) == 0u && (weekday == 5u || (weekday == 2u && (pl.block & 1u) == 0u))) { return vec2f(8.0, 14.0); } }
    default: {}
  }
  return vec2f(99.0);
}
/// Two stadiums take turns: Wednesday and Friday evenings, Saturday and Sunday afternoons.
fn matchHours(stadium: u32, weekday: u32) -> vec2f {
  if ((weekday == 2u && stadium == 0u) || (weekday == 4u && stadium == 1u)) { return vec2f(19.5, 21.4); }
  if ((weekday == 5u && stadium == 1u) || (weekday == 6u && stadium == 0u)) { return vec2f(15.5, 17.4); }
  return vec2f(99.0);
}
/// When the film, concert or match someone could still see begins and ends.
fn nextShow(kind: u32, weekday: u32, t: f32) -> vec2f {
  switch (kind) {
    case KIND_CINEMA: {
      for (var k = 0u; k < 3u; k++) { let from_ = 15.0 + 2.75 * f32(k); if (t < from_ + 2.0) { return vec2f(from_, from_ + 2.0); } }
    }
    case KIND_CONCERT_HALL: { if (weekday >= 2u) { let from_ = select(20.0, 18.0, weekday == 6u); if (t < from_ + 2.2) { return vec2f(from_, from_ + 2.2); } } }
    default: { let a = matchHours(0u, weekday); let b = matchHours(1u, weekday); let m = select(b, a, a.x < b.x); if (t < m.y) { return m; } }
  }
  return vec2f(99.0);
}
fn stallsOut(pl: Place, weekday: u32, t: f32) -> bool { let e = eventHours(pl, weekday); return t > e.x - 0.6 && t < e.y + 0.3; }

/// Seat numbers from here on belong to those who make the event.
const STARS = 832u;
fn starSeats(a: u32) -> u32 {
  switch (a) {
    case ACT_MATCH: { return 22u; }
    case ACT_CONCERT: { return 5u; }
    case ACT_MARKET, ACT_FAIR: { return STALLS; }
    default: { return 0u; }
  }
}
/// Whether seats are numbered at this kind of outing.
fn numbered(a: u32) -> bool { return a == ACT_CINEMA || a == ACT_CONCERT || a == ACT_LIBRARY || a == ACT_MATCH; }

const STAND_ROWS = 7u;
const STAND_SEATS = 58u;
/// How high the ground is in a stadium: rows of seats along both sides, with steps up at the back.
fn standRise(p: vec2f) -> f32 {
  let row = floor((abs(p.y) - 16.5) / 0.8);
  if (row < 0.0 || abs(p.x) > 18.4) { return 0.0; }
  if (row < f32(STAND_ROWS)) { return 0.4 * (row + 1.0); }
  return max(0.0, 2.8 - 0.7 * (abs(p.y) - 22.1));
}
fn standSeat(n: u32) -> vec2f {
  let side = select(1.0, -1.0, n >= STAND_ROWS * STAND_SEATS);
  let m = n % (STAND_ROWS * STAND_SEATS);
  return vec2f((f32(m % STAND_SEATS) - 28.5) * 0.62, side * (17.0 + 0.8 * f32(m / STAND_SEATS)));
}
fn pitchHalf(half: vec2f) -> vec2f { return vec2f(min(half.x - 3.0, 28.0), 14.0); }
/// The ball in a match, played on every few seconds.
fn matchBall(pl: Place, seconds: f32) -> vec3f {
  let h = pitchHalf(pl.half) * 0.92;
  let kick = seconds / 2.8;
  let k = u32(kick) + pl.block * 613u;
  let f = fract(kick);
  let a = h * (vec2f(hash2(k, 1u), hash2(k, 2u)) * 2.0 - 1.0);
  let b = h * (vec2f(hash2(k + 1u, 1u), hash2(k + 1u, 2u)) * 2.0 - 1.0);
  let at = mix(a, b, 1.0 - (1.0 - f) * (1.0 - f));
  return vec3f(at.x, 0.14 + 9.0 * hash2(k, 3u) * hash2(k, 3u) * f * (1.0 - f), at.y);
}
/// Now and then the crowd jumps up, one side louder than the other; at concerts after every song.
fn cheering(i: u32, block: u32, seconds: f32) -> bool {
  let bit = u32(seconds / 9.0);
  return hash2(block, bit) < 0.09 && hash2(i, bit) < 0.75;
}

const HALL_U = 0.62;
/// Cinema and concert hall seats, in rows facing the back wall.
fn hallSeat(pl: Place, n: u32) -> vec2f {
  let nx = pl.cells & 0xffffu;
  return vec2f((f32(n % nx) - 0.5 * f32(nx - 1u)) * HALL_U, 3.3 - pl.half.y + f32(n / nx));
}

const STALLS = 12u;
/// Where a stall stands (xy), and which way along v its customers are (z). At markets around the middle of a square, at fairs down the street.
fn stallAt(kind: u32, k: u32) -> vec3f {
  let s = select(1.0, -1.0, (k & 1u) != 0u);
  if (kind == KIND_FAIR) { return vec3f((f32(k >> 1u) - 2.5) * 5.2, 1.35 * s, s); }
  let z = select(1.0, -1.0, (k & 2u) != 0u);
  return vec3f((6.8 + 3.8 * f32(k >> 2u)) * s, 8.6 * z, -z);
}

// --- Feeding animals ----------------------------------------------------------------------
const FEEDER_WORDS = 19u;
const NUTS = 0x40000000u;
/// Some bring nuts for the squirrels, the others bread for the pigeons. people/person.ts has the same rule.
fn bringsNuts(i: u32, trip: u32, paved: bool) -> bool { return !paved && hash2(i, (trip & 0xffffu) + 31337u) < 0.35; }
fn isFeeding(activity: u32, mode: u32, pose_: u32) -> bool {
  let pose = pose_ & 255u;
  return activity == ACT_FEED && mode == MODE_INSIDE && (pose == POSE_SIT || pose == POSE_STAND);
}
/// Where the latest handful landed; a pure function of time, like the football.
fn crumbsAt(id: u32, at: vec2f, heading: f32, seconds: f32) -> vec2f {
  let turn = u32(seconds / 9.0 + hash01(id) * 9.0);
  let a = heading + (hash2(id, turn) - 0.5) * 1.5;
  return at + vec2f(sin(a), cos(a)) * (1.5 + 1.2 * hash2(id, turn + 7u));
}

fn yogaMatAt(half: vec2f, n: u32) -> vec2f {
  let l = lawnAt(half, LAWN_YOGA);
  return l.xy + l.zw * (vec2f((f32(n % 7u) + 0.5) / 3.5, (f32((n / 7u) % 5u) + 0.5) / 2.5) - 1.0);
}
fn blanketAt(half: vec2f, n: u32) -> vec2f {
  let l = lawnAt(half, LAWN_PICNIC);
  return l.xy + l.zw * (vec2f((f32(n % 4u) + 0.5) / 2.0, (f32((n / 4u) % 3u) + 0.5) / 1.5) - 1.0);
}
/// The football, kicked on every few seconds; a pure function of time, so everyone agrees where it is.
fn ballAt(pl: Place, seconds: f32) -> vec3f {
  let l = lawnAt(pl.half, LAWN_PITCH);
  let kick = seconds / 2.4;
  let k = u32(kick) + pl.block * 977u;
  let f = fract(kick);
  let a = l.xy + l.zw * (vec2f(hash2(k, 1u), hash2(k, 2u)) * 1.8 - 0.9);
  let b = l.xy + l.zw * (vec2f(hash2(k + 1u, 1u), hash2(k + 1u, 2u)) * 1.8 - 0.9);
  let at = mix(a, b, 1.0 - (1.0 - f) * (1.0 - f));
  return vec3f(at.x, 0.14 + 6.0 * hash2(k, 3u) * hash2(k, 3u) * f * (1.0 - f), at.y);
}

fn cellHash(p: vec3i) -> u32 {
  return hash_u(u32(p.x * 73856093) ^ u32(p.z * 19349663) ^ u32(p.y * 83492791)) & (HASH_SIZE - 1u);
}
fn cellOf(pos: vec3f) -> vec3i {
  return vec3i(vec3f(floor(pos.x / CELL_SIZE), round(pos.y / 3.2), floor(pos.z / CELL_SIZE)));
}

/// House parties: a few people decide each evening to throw one.
fn partyDay(tod: f32, day: u32) -> u32 { return select(day, day + 6u, tod < 12.0); }
fn isHosting(id: u32, extraversion: f32, age: u32, evening: u32) -> bool {
  let weekend = select(1.0, 3.5, evening % 7u == 4u || evening % 7u == 5u);
  return age >= 19u && age < 70u && hash2(id, evening * 7919u + 77u) < PARTIES * 0.012 * extraversion * extraversion * weekend;
}
`,lp=`// What the simulation and the renderer both know about animals.

struct Animal {
  pos: vec3f, heading: f32,
  goal: vec3f, phase: f32,
  vel: vec3f, timer: f32,       // seconds until the next decision
  home: vec3f, rng: u32,        // foot of the tree or the hole; y is 1 while carrying food there
  state: u32,
  site: u32,                    // where pigeons land, the park of a squirrel, the place a rat lives at
  leader: u32,
  feeder: u32,                  // whoever is feeding this animal, or NONE
  // Pigeons: turns left to fly before landing, seconds until moving on, bank, and seconds spent
  // eating what people throw; once full that starts again from below zero.
  // Squirrels: size of their tree. Rats: direction of the wall, how far they can go along it either way.
  more: vec4f,
  // Only for whoever clicks on them; nothing they do depends on these.
  fear: f32,                    // 1 is close enough to run from, and it takes a moment to wear off
  wait: f32,                    // how long the timer ran from the start; for pigeons, how long they stay full
  pad0: f32, pad1: f32,
}
`,up={TORSO:0,HEAD:1,ARM_L:2,FOREARM_L:3,ARM_R:4,FOREARM_R:5,THIGH_L:6,SHIN_L:7,THIGH_R:8,SHIN_R:9,STOOL:10,CUP:11,LONG_HAIR:12,SKIRT:13,BAG:14,BED:15,BALL:16,CLOTH:17,BIKE:18,DOG:19,DOG_FRONT:20,DOG_BACK:21,BOOK:22,LEASH:23,CRUMBS:24,PAPER_BAG:25,BAT:26,DISC:27,GUITAR:28},X={SKIN:0,TOP:1,LEGS:2,HAIR:3,SHOES:4,PROP:5,CUP:6,BAG:7,BED:8,BIKE:9,RUBBER:10,BALL:11,CLOTH:12,FUR:13,PAPER:14,BAT:15,GUITAR:16},dp=class{pos=[];nrm=[];tag=[];idx=[];tube(e,t,n,r){let i=this.pos.length/3,a=r[0],o=r[r.length-1],s=[[a[0],0,0,a[3]??0,a[4]??0],...r,[o[0],0,0,o[3]??0,o[4]??0]];for(let[r,i,a,o=0,c=0]of s)for(let s=0;s<n;s++){let l=s/n*Math.PI*2;this.pos.push(o+Math.cos(l)*i,r,c+Math.sin(l)*a),this.nrm.push(0,0,0),this.tag.push(e|t<<8)}for(let e=0;e<s.length-1;e++)for(let t=0;t<n;t++){let r=i+e*n+t,a=i+e*n+(t+1)%n;this.idx.push(r,a,r+n,a,a+n,r+n)}}ball(e,t,n,r,i,a){let o=[];for(let e=0;e<r;e++){let t=(e+.5)/r*Math.PI;o.push([i[1]+Math.cos(t)*a[1],Math.sin(t)*a[0],Math.sin(t)*a[2],i[0],i[2]])}this.tube(e,t,n,o)}box(e,t,n,r){for(let i=0;i<6;i++){let a=i>>1,o=i&1?1:-1,s=(a+1)%3,c=(a+2)%3,l=this.pos.length/3;for(let[i,l]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let u=[...n];u[a]+=o*r[a],u[s]+=i*r[s],u[c]+=l*r[c],this.pos.push(...u);let d=[0,0,0];d[a]=o,this.nrm.push(...d),this.tag.push(e|t<<8)}o>0?this.idx.push(l,l+1,l+2,l,l+2,l+3):this.idx.push(l,l+2,l+1,l,l+3,l+2)}}wheel(e,t,n,r,i,a,o){let s=this.pos.length/3;for(let s=0;s<n;s++){let c=s/n*Math.PI*2;for(let[n,s]of[[a,-o],[a,o],[a-2.2*o,o],[a-2.2*o,-o]])this.pos.push(s,r+Math.sin(c)*n,i+Math.cos(c)*n),this.nrm.push(Math.sign(s)*.7,Math.sin(c),Math.cos(c)),this.tag.push(e|t<<8)}for(let e=0;e<n;e++)for(let t=0;t<4;t++){let r=s+e*4+t,i=s+e*4+(t+1)%4,a=s+(e+1)%n*4+t,o=s+(e+1)%n*4+(t+1)%4;this.idx.push(r,i,a,i,o,a)}}build(){let e=this.pos.length/3,t=e=>[this.pos[e*3],this.pos[e*3+1],this.pos[e*3+2]],n=new Uint8Array(e);for(let t=0;t<e;t++)(this.nrm[t*3]||this.nrm[t*3+1]||this.nrm[t*3+2])&&(n[t]=1);for(let e=0;e<this.idx.length;e+=3){let[r,i,a]=[this.idx[e],this.idx[e+1],this.idx[e+2]];if(n[r])continue;let o=uu(cu(t(i),t(r)),cu(t(a),t(r)));for(let e of[r,i,a])for(let t=0;t<3;t++)this.nrm[e*3+t]+=o[t]}let r=new ArrayBuffer(e*28),i=new Float32Array(r),a=new Uint32Array(r);for(let n=0;n<e;n++){let e=ed([this.nrm[n*3],this.nrm[n*3+1],this.nrm[n*3+2]]);i.set([...t(n),...e],n*7),a[n*7+6]=this.tag[n]}return{vertices:r,indices:new Uint32Array(this.idx)}}};function em(e){let t=new dp,n=up;t.box(n.CLOTH,X.CLOTH,[0,0,0],[1,.012,1]);let r=e===2;for(let i of[-.52,.52])r?t.box(n.BIKE,X.RUBBER,[0,.34,i],[.02,.3,.3]):t.wheel(n.BIKE,X.RUBBER,e?9:18,.34,i,.34,.018);if(t.box(n.BIKE,X.BIKE,[0,.8,.08],[.017,.017,.27]),t.box(n.BIKE,X.RUBBER,[0,1.02,.36],[.3,.014,.014]),t.box(n.BIKE,X.RUBBER,[0,.93,-.2],[.07,.025,.12]),!r){let e=(e,r,i,a)=>t.tube(n.BIKE,X.BIKE,4,[[e,.018,.02,0,r],[i,.018,.02,0,a]]);e(.92,-.2,.3,0),e(.8,.34,.3,0),e(1.02,.35,.34,.52),t.box(n.BIKE,X.BIKE,[0,.32,-.26],[.017,.017,.26])}let i=.55,a=.75;if(r)return t.box(n.DOG,X.FUR,[i,.35,a],[.09,.2,.28]),t.build();let o=e?5:9;t.ball(n.DOG,X.FUR,o,e?3:6,[i,.42,a],[.095,.12,.29]),t.ball(n.DOG,X.FUR,o,e?3:5,[i,.6,1.05],[.075,.085,.1]),t.box(n.DOG,X.FUR,[i,.57,1.16],[.032,.032,.06]),t.box(n.DOG,X.RUBBER,[i,.59,1.225],[.014,.012,.008]);for(let e of[-1,1])t.box(n.DOG,X.FUR,[i+e*.05,.69,1.02],[.018,.045,.02]),t.box(n.DOG_FRONT,X.FUR,[i+e*.055,.17,.9299999999999999],[.024,.17,.028]),t.box(n.DOG_BACK,X.FUR,[i+e*.055,.17,.5700000000000001],[.024,.17,.028]);t.tube(n.DOG,X.FUR,4,[[.7,.012,.012,i,.35],[.46,.022,.022,i,.49]]),t.tube(n.LEASH,X.RUBBER,3,[[.9,.007,.007,.24,.05],[.55,.007,.007,i,.99]]),t.ball(n.BALL,X.BALL,e?6:12,e?4:8,[0,0,0],[.13,.13,.13]);for(let e of[-1,1])t.box(n.BOOK,X.PAPER,[e*.075,1.16,.36],[.07,.1,.008]);for(let r=0;r<(e?5:14);r++){let e=.13*Math.sqrt(r+.5);t.box(n.CRUMBS,X.PAPER,[Math.cos(r*2.4)*e,0,Math.sin(r*2.4)*e],[.011,.008,.009])}return t.box(n.BAT,X.PROP,[.223,.79,.01],[.013,.05,.015]),t.ball(n.BAT,X.BAT,e?6:10,e?3:5,[.223,.675,.01],[.012,.085,.08]),t.tube(n.DISC,X.CLOTH,e?8:16,[[.018,.1,.1],[.008,.135,.135],[-.014,.14,.14]]),t.ball(n.GUITAR,X.GUITAR,e?7:12,e?3:6,[.1,1.05,.2],[.17,.165,.05]),t.ball(n.GUITAR,X.GUITAR,e?7:12,e?3:6,[-.09,1.09,.2],[.14,.125,.045]),t.ball(n.GUITAR,X.RUBBER,6,3,[-.02,1.075,.242],[.045,.045,.012]),t.box(n.GUITAR,X.PROP,[-.4,1.14,.215],[.22,.022,.014]),t.box(n.GUITAR,X.PROP,[-.66,1.14,.21],[.055,.035,.012]),t.box(n.PAPER_BAG,X.PAPER,[-.22,.84,.07],[.055,.075,.035]),t.build()}function tm(e){let t=new dp,n=up;if(e===2){t.box(n.TORSO,X.TOP,[0,1.17,0],[.21,.29,.12]),t.box(n.HEAD,X.SKIN,[0,1.58,.01],[.09,.1,.1]),t.box(n.HEAD,X.HAIR,[0,1.69,-.02],[.1,.05,.11]);for(let e of[-1,1])t.box(e<0?n.THIGH_L:n.THIGH_R,X.LEGS,[e*.1,.45,0],[.075,.45,.085]);return t.box(n.BED,X.BED,[0,.25,0],[.5,.22,1]),t.build()}let r=e===0,i=r?12:6;if(t.tube(n.TORSO,X.TOP,i,r?[[1.5,.06,.058],[1.47,.1,.075],[1.435,.16,.095],[1.385,.2,.11],[1.28,.2,.125],[1.15,.17,.112],[1.03,.163,.108],[.93,.175,.118],[.86,.165,.112]]:[[1.47,.08,.07],[1.4,.2,.11],[1.1,.165,.11],[.86,.17,.115]]),t.tube(n.HEAD,X.SKIN,r?8:5,[[1.56,.05,.05],[1.45,.056,.056]]),t.ball(n.HEAD,X.SKIN,r?12:7,r?8:4,[0,1.625,.012],[.083,.115,.098]),r){t.ball(n.HEAD,X.SKIN,5,3,[0,1.612,.106],[.013,.022,.014]);for(let e of[-1,1])t.ball(n.HEAD,X.PROP,5,3,[e*.031,1.638,.1],[.0085,.011,.006])}t.ball(n.HEAD,X.HAIR,r?12:7,r?6:3,[0,1.665,-.018],[.096,.092,.107]),t.tube(n.LONG_HAIR,X.HAIR,r?8:5,[[1.67,.085,.05,0,-.06],[1.55,.095,.045,0,-.075],[1.4,.07,.03,0,-.1]]);for(let e of[-1,1]){let i=e<0,a=e*.215;t.tube(i?n.ARM_L:n.ARM_R,X.TOP,r?8:5,[[1.42,.03,.035,a-e*.045],[1.395,.052,.054,a-e*.02],[1.35,.054,.056,a-e*.004],[1.25,.048,.05,a+e*.008],[1.13,.04,.042,a+e*.012]]),t.tube(i?n.FOREARM_L:n.FOREARM_R,X.TOP,r?8:5,[[1.16,.041,.042,a+e*.012],[1.03,.036,.036,a+e*.012],[.93,.029,.029,a+e*.01]]),t.ball(i?n.FOREARM_L:n.FOREARM_R,X.SKIN,r?7:4,r?4:2,[a+e*.008,.875,.005],[.027,.068,.038]);let o=e*.095;t.tube(i?n.THIGH_L:n.THIGH_R,X.LEGS,r?9:5,[[.93,.05,.06,o],[.88,.07,.08,o],[.8,.084,.095,o],[.66,.073,.08,o],[.48,.055,.06,o]]),t.tube(i?n.SHIN_L:n.SHIN_R,X.LEGS,r?9:5,[[.52,.056,.06,o],[.36,.055,.06,o,-.012],[.2,.044,.046,o,-.006],[.08,.043,.045,o]]),t.tube(i?n.SHIN_L:n.SHIN_R,X.SHOES,r?9:5,[[.105,.044,.055,o,0],[.06,.05,.12,o,.05],[0,.052,.135,o,.055]])}return t.tube(n.SKIRT,X.LEGS,r?12:7,[[1,.165,.112],[.86,.19,.145],[.5,.235,.2]]),t.box(n.BAG,X.BAG,[0,1.2,-.185],[.13,.18,.07]),t.box(n.CUP,X.CUP,[.23,.86,.065],[.035,.055,.035]),t.box(n.STOOL,X.PROP,[0,.41,-.02],[.19,.025,.19]),t.box(n.STOOL,X.PROP,[0,.2,-.02],[.03,.2,.03]),t.box(n.BED,X.BED,[0,.25,0],[.5,.22,1]),t.build()}function nm(e){let t=new dp;return e?(t.ball(1,0,6,4,[0,4.6,0],[1.9,2.1,1.9]),t.tube(0,0,3,[[3,.12,.12],[0,.18,.18]]),t.build()):(t.tube(0,0,7,[[3.8,.09,.09],[1.5,.13,.13],[0,.2,.2]]),t.ball(1,0,11,7,[0,4.5,0],[1.75,1.7,1.75]),t.ball(1,0,9,6,[.95,3.9,.35],[1.15,1.05,1.15]),t.ball(1,0,9,6,[-.75,4.1,-.75],[1.2,1.1,1.2]),t.ball(1,0,9,6,[-.15,5.7,.3],[1.15,1.1,1.15]),t.build())}var rm={BODY:0,HEAD:1,TAIL:2,LEG_L:3,LEG_R:4,HIND_L:5,HIND_R:6,FOOD:7,FOLDED:8,WING_L:9,WING_R:10,TIP_L:11,TIP_R:12},Z={COAT:0,NECK:1,WING:2,BAR:3,BEAK:4,FEET:5,EYE:6,BELLY:7,FOOD:8,BRUSH:9,SKIN:10};function im(e){let t=new dp,n=rm,r=e?5:10;if(t.ball(n.BODY,Z.COAT,r,e?3:7,[0,.135,-.005],[.06,.062,.118]),e)t.box(n.HEAD,Z.NECK,[0,.225,.095],[.026,.055,.032]);else{t.ball(n.BODY,Z.NECK,9,5,[0,.158,.06],[.05,.058,.06]),t.tube(n.HEAD,Z.NECK,8,[[.262,.022,.024,0,.108],[.22,.029,.031,0,.1],[.165,.042,.046,0,.075]]),t.ball(n.HEAD,Z.COAT,8,5,[0,.268,.113],[.025,.026,.031]),t.box(n.HEAD,Z.BEAK,[0,.262,.152],[.006,.005,.015]),t.box(n.HEAD,Z.BELLY,[0,.27,.14],[.007,.004,.005]);for(let e of[-1,1])t.ball(n.HEAD,Z.EYE,5,3,[e*.0225,.273,.122],[.005,.006,.006])}t.box(n.TAIL,Z.COAT,[0,.128,-.145],[.034,.007,.055]),t.box(n.TAIL,Z.BAR,[0,.128,-.21],[.036,.007,.013]);for(let r of[-1,1]){let i=r<0;if(!e){t.ball(n.FOLDED,Z.WING,7,5,[r*.05,.15,-.03],[.018,.046,.115]);for(let e of[-.065,-.1])t.box(n.FOLDED,Z.BAR,[r*.0625,.148,e],[.005,.03,.008]);t.box(i?n.LEG_L:n.LEG_R,Z.FEET,[r*.025,.04,0],[.005,.042,.005]),t.box(i?n.LEG_L:n.LEG_R,Z.FEET,[r*.025,.004,.012],[.013,.004,.02])}t.box(i?n.WING_L:n.WING_R,Z.WING,[r*.115,.17,.005],[.075,.006,.062]),t.box(i?n.WING_L:n.WING_R,Z.BAR,[r*.115,.17,-.066],[.075,.005,.01]),t.box(i?n.TIP_L:n.TIP_R,Z.WING,[r*.235,.17,.005],[.05,.005,.05]),t.box(i?n.TIP_L:n.TIP_R,Z.BAR,[r*.305,.17,-.008],[.026,.004,.03])}return t}function am(e){let t=new dp,n=rm,r=e?5:9;t.ball(n.BODY,Z.COAT,r,e?3:6,[0,.085,0],[.042,.048,.1]),t.ball(n.HEAD,Z.COAT,r,e?3:5,[0,.135,.105],[.03,.031,.042]);let i=e?[[.1,-.12,.03],[.2,-.155,.045]]:[[.075,-.105,.024],[.115,-.14,.034],[.165,-.16,.041],[.215,-.155,.043],[.258,-.128,.036]];for(let[r,a,o]of i)t.ball(n.TAIL,Z.BRUSH,e?4:8,e?3:5,[0,r,a],[o*.8,o*(e?1.6:1.05),o]);if(e)return t;t.ball(n.BODY,Z.BELLY,8,5,[0,.074,.035],[.034,.042,.065]),t.ball(n.HEAD,Z.BELLY,6,4,[0,.125,.135],[.016,.015,.018]),t.box(n.HEAD,Z.EYE,[0,.13,.153],[.005,.004,.003]);for(let e of[-1,1]){let r=e<0;t.box(n.HEAD,Z.COAT,[e*.018,.172,.09],[.008,.019,.006]),t.ball(n.HEAD,Z.EYE,5,3,[e*.026,.143,.118],[.005,.007,.007]),t.ball(n.BODY,Z.COAT,7,5,[e*.034,.066,-.05],[.02,.044,.045]),t.box(r?n.LEG_L:n.LEG_R,Z.COAT,[e*.024,.036,.066],[.009,.036,.01]),t.box(r?n.HIND_L:n.HIND_R,Z.COAT,[e*.036,.01,-.035],[.011,.01,.032])}return t.ball(n.FOOD,Z.FOOD,6,4,[0,.112,.158],[.013,.014,.013]),t}function om(e){let t=new dp,n=rm,r=e?5:9;t.ball(n.BODY,Z.COAT,r,e?3:6,[0,.047,-.01],[.036,.04,.092]),t.ball(n.HEAD,Z.COAT,r,e?3:5,[0,.05,.095],[.023,.024,.045]);let i=e?2:6;for(let e=0;e<i;e++){let r=.17/i;t.box(n.TAIL,Z.SKIN,[0,.026-e/i*.016,-.1-(e+.5)*r],[.006*(1-.6*e/i),.005*(1-.6*e/i),r*.55])}if(e)return t;t.box(n.HEAD,Z.SKIN,[0,.046,.139],[.006,.005,.005]);for(let e of[-1,1]){let r=e<0;t.ball(n.HEAD,Z.SKIN,6,3,[e*.021,.074,.074],[.012,.014,.005]),t.ball(n.HEAD,Z.EYE,5,3,[e*.017,.06,.112],[.004,.005,.005]),t.box(r?n.LEG_L:n.LEG_R,Z.SKIN,[e*.024,.014,.05],[.007,.014,.012]),t.box(r?n.HIND_L:n.HIND_R,Z.SKIN,[e*.03,.014,-.055],[.009,.014,.018])}return t.box(n.FOOD,Z.FOOD,[0,.037,.148],[.018,.011,.013]),t}function sm(){let e=new dp,t=new Uint32Array(30),n=[0,l,l+u];return[im,am,om].forEach((r,i)=>{for(let a of[0,1]){let o=r(a===1),s=e.pos.length/3;t.set([o.idx.length,0,e.idx.length,0,0],(i*2+a)*5);let c=a*f+n[i];for(let t of o.pos)e.pos.push(t);for(let t of o.nrm)e.nrm.push(t);for(let t of o.tag)e.tag.push(t|c<<16);for(let t of o.idx)e.idx.push(s+t)}}),{mesh:e.build(),args:t}}function cm(e,t,n){let r=e.createTexture({size:[t.width,t.height],format:`rgba8unorm`,mipLevelCount:n,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),i=t;for(let t=0;t<n;t++){if(t>0){let e=document.createElement(`canvas`);e.width=Math.max(1,i.width>>1),e.height=Math.max(1,i.height>>1);let t=e.getContext(`2d`);t.imageSmoothingQuality=`high`,t.drawImage(i,0,0,e.width,e.height),i=e}e.queue.copyExternalImageToTexture({source:i},{texture:r,mipLevel:t,premultipliedAlpha:!0},[i.width,i.height])}return r}function lm(e){let t=document.createElement(`canvas`);t.width=2048,t.height=2560;let n=t.getContext(`2d`);n.fillStyle=`#000`,n.fillRect(0,0,2048,2560),n.fillStyle=`#fff`,n.textAlign=`center`,n.textBaseline=`middle`;let r=[`italic 600 44px Georgia, serif`,`700 40px "Avenir Next Condensed", "Arial Narrow", sans-serif`,`600 40px Futura, "Trebuchet MS", sans-serif`,`500 44px "Hoefler Text", Georgia, serif`];return aa.forEach((e,t)=>{n.font=r[t*7%r.length],n.fillText(e,t%4*512+256,Math.floor(t/4)*64+34,480)}),cm(e,t,5)}function um(e){let t=document.createElement(`canvas`);t.width=6144,t.height=128;let n=t.getContext(`2d`);return n.font=`92px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,[...P.map(e=>e.icon),`💬`,`💢`,`🥊`,`🙏`,`🫂`].forEach((e,t)=>n.fillText(e,t*128+64,70)),cm(e,t,5)}var dm=256,eh=class{count;bounds;constructor(e,t){this.count=t;let n=Math.ceil(t/dm);this.bounds=new Float64Array(n*6);for(let r=0;r<n;r++){let n=[1/0,1/0,1/0],i=[-1/0,-1/0,-1/0];for(let a=r*dm;a<Math.min(t,(r+1)*dm);a++){let t=a*16,[r,o,s]=[e[t+4],e[t+5],e[t+6]],c=s*(Math.abs(e[t+14])*r+Math.abs(e[t+15])),l=Math.hypot(r+c,s);[l,o,l].forEach((r,a)=>{n[a]=Math.min(n[a],e[t+a]-r),i[a]=Math.max(i[a],e[t+a]+r)})}for(let e=0;e<3;e++)this.bounds[r*6+e]=(n[e]+i[e])/2,this.bounds[r*6+3+e]=(i[e]-n[e])/2}}draw(e,t){let n=[];for(let[e,r,i]of[[0,1,1],[0,-1,1],[1,1,1],[1,-1,1],[2,1,0],[2,-1,1]])for(let a=0;a<4;a++)n.push(r*t[a*4+e]+i*t[a*4+3]);let{bounds:r,count:i}=this,a=-1,o=r.length/6;for(let t=0;t<=o;t++){let s=t<o;for(let e=0;e<24&&s;e+=4){let[i,a,o,c]=[n[e],n[e+1],n[e+2],n[e+3]],l=t*6;s=i*r[l]+a*r[l+1]+o*r[l+2]+c+Math.abs(i)*r[l+3]+Math.abs(a)*r[l+4]+Math.abs(o)*r[l+5]>=0}s&&a<0?a=t:!s&&a>=0&&(e.draw(36,Math.min(i,t*dm)-a*dm,0,a*dm),a=-1)}}},th=(e,t,n)=>[nd(e[0],t[0],n),nd(e[1],t[1],n),nd(e[2],t[2],n)];function nh(e){let t=(e-5.3)/15.4*Math.PI,n=Math.sin(t)*.86,r=e<1||e>25?-.8:n,i=rd(-.02,.36,r),a=rd(.06,-.16,r),o=(1-i)*(1-a),s,c;if(r>-.03){s=ed([Math.cos(t),Math.max(r,.015),.42]);let e=th([2.75,2.45,2.05],[2.7,1.2,.5],rd(.42,.02,r)),n=rd(-.03,.1,r);c=[e[0]*n,e[1]*n,e[2]*n]}else{s=ed([-.45,.72,-.5]);let e=rd(-.03,-.25,r)*.17;c=[.55*e,.72*e,1.1*e]}let l=(e,t,n)=>[0,1,2].map(r=>e[r]*i+t[r]*o+n[r]*a*(1-i));return{dir:s,sun:c,night:a,lamps:rd(.17,-.02,r),skyTop:l([.12,.29,.62],[.13,.15,.32],[.005,.009,.026]),skyHorizon:l([.6,.72,.84],[.98,.5,.28],[.02,.03,.062]),ambSky:l([.5,.55,.64],[.4,.34,.42],[.04,.055,.115]),ambGround:l([.36,.31,.25],[.2,.15,.13],[.022,.022,.032]),exposure:nd(.6,1.35,td(a+o*.35,0,1))}}function rh(){return{dir:ed([.3,1,.2]),sun:[0,0,0],night:.35,lamps:0,skyTop:[.004,.007,.016],skyHorizon:[.012,.022,.04],ambSky:[.055,.075,.105],ambGround:[.03,.04,.055],exposure:1}}var ih=`// Animals: small jointed bodies posed in the vertex shader, like people.

@group(1) @binding(0) var<storage, read> animals: array<Animal>;
@group(1) @binding(1) var<storage, read> list: array<u32>;

struct VI { @location(0) pos: vec3f, @location(1) n: vec3f, @location(2) tag_: u32 }
struct VO { @builtin(position) clip: vec4f, @location(0) world: vec3f, @location(1) n: vec3f, @location(2) color: vec3f }

struct Bent { p: vec3f, n: vec3f }
/// Turn about a sideways axis through (y, z); positive lifts the front.
fn tip(b: Bent, y: f32, z: f32, a: f32) -> Bent {
  let c = cos(a); let s = sin(a);
  let q = b.p - vec3f(0.0, y, z);
  return Bent(vec3f(q.x, y + q.y * c + q.z * s, z - q.y * s + q.z * c), vec3f(b.n.x, b.n.y * c + b.n.z * s, -b.n.y * s + b.n.z * c));
}
/// Turn about a lengthwise axis through (x, y).
fn roll(b: Bent, x: f32, y: f32, a: f32) -> Bent {
  let c = cos(a); let s = sin(a);
  let q = b.p - vec3f(x, y, 0.0);
  return Bent(vec3f(x + q.x * c - q.y * s, y + q.x * s + q.y * c, q.z), vec3f(b.n.x * c - b.n.y * s, b.n.x * s + b.n.y * c, b.n.z));
}

struct Posed { world: vec3f, n: vec3f, color: vec3f }

fn poseVertex(v: VI, i: u32) -> Posed {
  let a = animals[i];
  let part = v.tag_ & 255u;
  let mat_ = (v.tag_ >> 8u) & 255u;
  let r1 = hash01(i + 5000u);
  let r2 = hash01(i + 9000u);
  let t = G.time + r1 * 50.0;
  let w = a.phase * TAU;
  let pace = length(a.vel);
  let moving = f32(pace > 0.08);
  var b = Bent(v.pos, v.n);
  var hide = false;
  var bank = 0.0;
  var pitch = 0.0;
  var lift = 0.02;
  var color: vec3f;

  if (i < PIGEONS) {
    let flying = a.state == DO_FLY;
    let wing = part >= 9u;
    hide = (wing && !flying) || ((part == 8u || part == 3u || part == 4u) && flying);
    if (flying) {
      // Hard work going up, now and then a glide on raised wings.
      let climb = saturate(a.vel.y * 0.4 + 0.35);
      let glide = smoothstep(0.55, 0.8, sin(t * 0.9 + r2 * 9.0)) * (1.0 - climb);
      let beat = (t * (6.0 + 1.5 * r2)) * TAU;
      let up = mix(0.15 + sin(beat) * 0.95, 0.32, glide);
      let hand = mix(sin(beat - 0.9) * 0.6, 0.08, glide);
      let s = select(1.0, -1.0, part == 9u || part == 11u);
      if (part == 11u || part == 12u) { b = roll(b, s * 0.187, 0.17, s * hand); }
      if (wing) { b = roll(b, s * 0.042, 0.17, s * up); }
      if (part == 1u) { b = tip(b, 0.17, 0.07, -0.75); }
      pitch = clamp(a.vel.y * 0.09, -0.4, 0.6);
      bank = -a.more.z;
      lift = 0.0;
    } else {
      if (part == 1u) {
        // The head stays put while the body walks on, then jerks forward.
        let bob = (abs(fract(a.phase * 2.0) - 0.5) - 0.25) * 0.09 * moving;
        b.p.z += bob * smoothstep(0.15, 0.24, v.pos.y);
        if (a.state == DO_PECK && moving < 0.5) {
          let k = fract(t * 0.55);
          let down = smoothstep(0.0, 0.12, k) * smoothstep(0.62, 0.5, k) * (0.72 + 0.28 * cos(k * 75.0)) * step(hash2(i, u32(t * 0.55)), 0.8);
          b = tip(b, 0.15, 0.06, -2.0 * down);
        } else if (a.state == DO_PERCH) {
          let night = smoothstep(0.3, 0.8, G.night);
          b.p.y -= 0.05 * night * smoothstep(0.16, 0.24, v.pos.y); // tucked in for the night
          let q = b.p; let look = sin(t * 0.35) * 0.9 * (1.0 - night);
          b.p = vec3f(q.x * cos(look) + (q.z - 0.09) * sin(look), q.y, 0.09 - q.x * sin(look) + (q.z - 0.09) * cos(look));
        }
      }
      if (part == 3u) { b = tip(b, 0.085, 0.0, sin(w) * 0.6 * moving); }
      if (part == 4u) { b = tip(b, 0.085, 0.0, -sin(w) * 0.6 * moving); }
      if (a.state == DO_PECK && moving < 0.5 && part != 3u && part != 4u) { b = tip(b, 0.1, 0.0, -0.10); }
    }
    // Blue bar, chequered, nearly black, white, reddish.
    let coat = select(select(select(select(vec3f(0.46, 0.21, 0.15), vec3f(0.80, 0.79, 0.76), r1 < 0.93), vec3f(0.085, 0.09, 0.10), r1 < 0.86), vec3f(0.15, 0.17, 0.20), r1 < 0.72), vec3f(0.27, 0.31, 0.37), r1 < 0.45);
    switch (mat_) {
      case 0u: { color = coat; }
      case 1u: { color = mix(coat * 0.55, mix(vec3f(0.04, 0.21, 0.13), vec3f(0.25, 0.08, 0.24), saturate((0.24 - v.pos.y) * 14.0)), 0.7); }
      case 2u: { color = mix(coat, vec3f(0.42, 0.45, 0.49), 0.45); }
      case 3u: { color = mix(coat * 0.4, vec3f(0.035, 0.037, 0.045), 0.7); }
      case 4u: { color = vec3f(0.09, 0.08, 0.08); }
      case 5u: { color = vec3f(0.55, 0.12, 0.10); }
      case 6u: { color = vec3f(0.55, 0.13, 0.02); }
      default: { color = vec3f(0.65, 0.64, 0.62); }
    }
  } else if (i < PIGEONS + SQUIRRELS) {
    let climbing = a.state == DO_UP || a.state == DO_DOWN;
    let sitting = (a.state == DO_BEG || a.state == DO_DIG) && moving < 0.5;
    let run = select(moving, 1.0, climbing);
    hide = part == 7u && a.home.y < 0.5;
    if (part == 3u || part == 4u) { b = tip(b, 0.07, 0.066, sin(w + select(0.0, 0.5, part == 4u)) * 0.8 * run); }
    if (part == 5u || part == 6u) { b = tip(b, 0.05, -0.04, sin(w + 2.6) * 0.7 * run); }
    if (part == 2u) {
      b = tip(b, 0.08, -0.09, sin(w + 1.0) * 0.18 * run - 0.85 * run + sin(t * 1.3) * 0.05 + step(0.93, sin(t * 0.8)) * sin(t * 30.0) * 0.12);
    }
    if (sitting && part != 2u && part != 5u && part != 6u) {
      // Up on the haunches with paws together, or nose down in the grass.
      let dig = a.state == DO_DIG && fract(t * 0.21) < 0.55;
      if (dig) {
        if (part == 1u || part == 7u) { b = tip(b, 0.11, 0.075, -0.75 + 0.12 * sin(t * 14.0)); }
        if (part == 3u || part == 4u) { b = tip(b, 0.07, 0.066, 0.5 * sin(t * 16.0 + f32(part) * 3.1)); }
      } else {
        if (part == 1u || part == 7u) { b = tip(b, 0.12, 0.08, -0.85 + 0.05 * sin(t * 9.0)); }
        if (part == 3u || part == 4u) { b = tip(b, 0.07, 0.066, -0.55); }
        b = tip(b, 0.04, -0.05, 1.0);
      }
    }
    if (climbing) { pitch = select(-1.5, 1.5, a.state == DO_UP); lift = 0.0; }
    else { lift += abs(sin(w * 0.5)) * 0.07 * moving; pitch = cos(w) * 0.16 * moving; }
    let coat = select(vec3f(0.23, 0.21, 0.19), vec3f(0.36, 0.13, 0.045), r1 < 0.6);
    switch (mat_) {
      case 0u: { color = coat; }
      case 6u: { color = vec3f(0.012); }
      case 7u: { color = vec3f(0.62, 0.55, 0.46); }
      case 8u: { color = vec3f(0.26, 0.13, 0.05); }
      default: { color = mix(coat * 1.1, vec3f(0.45, 0.35, 0.27), 0.2); }
    }
  } else {
    hide = part == 7u && a.home.y < 0.5;
    let trot = sin(w + select(0.0, 3.14, part == 4u || part == 5u)) * 0.7 * moving;
    if (part >= 3u && part <= 6u) { b = tip(b, 0.03, select(-0.055, 0.05, part < 5u), trot); }
    if (part == 1u && a.state == DO_SNIFF) { b = tip(b, 0.05, 0.06, 0.22 * sin(t * 1.9) + 0.05 * sin(t * 21.0)); }
    if (part == 2u) { b.p.x += sin(b.p.z * 22.0 + t * select(1.2, 9.0, moving > 0.5)) * 0.16 * (-0.1 - b.p.z); }
    let coat = mix(vec3f(0.10, 0.08, 0.065), vec3f(0.18, 0.145, 0.11), r1);
    switch (mat_) {
      case 0u: { color = coat; }
      case 6u: { color = vec3f(0.01); }
      case 8u: { color = vec3f(0.68, 0.50, 0.24); }
      default: { color = vec3f(0.42, 0.24, 0.21); }
    }
  }
  if (hide) { return Posed(a.pos, vec3f(0.0, 1.0, 0.0), vec3f(0.0)); }

  let mid = 0.13;
  if (pitch != 0.0) { b = tip(b, select(mid, 0.0, a.state == DO_UP || a.state == DO_DOWN), 0.0, pitch); }
  if (bank != 0.0) { b = roll(b, 0.0, mid, bank); }
  // From further away they are drawn a little larger, so that the city does not look empty.
  let scale = select(0.92, 0.80, i < PIGEONS) * (1.0 + 0.2 * r2) * clamp(distance(a.pos, G.camPos) / 60.0, 1.0, 1.7);
  let c = cos(a.heading); let s = sin(a.heading);
  let q = b.p * scale;
  return Posed(a.pos + vec3f(q.x * c + q.z * s, q.y + lift, -q.x * s + q.z * c), vec3f(b.n.x * c + b.n.z * s, b.n.y, -b.n.x * s + b.n.z * c), color);
}

@vertex fn vs(v: VI, @builtin(instance_index) ii: u32) -> VO {
  let p = poseVertex(v, list[(v.tag_ >> 16u) + ii]);
  return VO(G.viewProj * vec4f(p.world, 1.0), p.world, p.n, p.color);
}
@fragment fn fs(v: VO) -> @location(0) vec4f {
  var c = lit(v.color, normalize(v.n), v.world, 1.0);
  c += v.color * select(vec3f(1.0, 0.66, 0.38) * 0.24 * G.lamps * exp(-max(v.world.y - 3.0, 0.0) * 0.28), vec3f(0.7), G.mode == 1u);
  return vec4f(haze(c, v.world), 1.0);
}
@vertex fn vsShadow(v: VI, @builtin(instance_index) ii: u32) -> @builtin(position) vec4f {
  return C.viewProj * vec4f(poseVertex(v, list[(v.tag_ >> 16u) + ii]).world, 1.0);
}
`,ah=`// Everything rectangular: ground, facades, roofs, signs, furniture, lamps.

struct Box { center: vec3f, mat_: u32, half: vec3f, seed: u32, color: vec3f, place: u32, extra: u32, axis: u32, skew: vec2f }

@group(1) @binding(0) var<storage, read> boxes: array<Box>;
@group(1) @binding(1) var<storage, read> places: array<Place>;
@group(1) @binding(2) var<storage, read> placeStats: array<u32>;

const PLASTER = 0u; const BRICK = 1u; const CONCRETE = 2u; const GLASS = 3u; const SHED = 4u;
const PLAIN = 5u; const LAMP = 6u; const SIGN = 7u; const INTERIOR = 8u; const GABLE = 9u;
const STREET = 10u; const COURT = 11u; const GRASS = 12u; const PLAZA = 13u; const WATER = 14u; const GRAVEL = 15u;

/// Values of \`extra\`: stalls that are only there while there is a market or fair, a cinema screen, stage lights.
const STALL = 9u; const SCREEN = 2u; const SPOTLIGHT = 3u;
fn packedAway(b: Box) -> bool { return b.extra == STALL && !stallsOut(places[b.place], u32(G.splits.w), G.tod); }

/// Off for the plain view: without a discard the GPU never shades walls hidden behind other walls.
override SECTIONED: bool = true;

struct VO {
  @builtin(position) clip: vec4f,
  @location(0) world: vec3f,
  @location(1) @interpolate(flat) n: vec3f,
  @location(2) @interpolate(flat) id: u32,
  @location(3) @interpolate(flat) awake: f32,
  /// Position and normal along the box's own axes; end walls that lean are straightened out.
  @location(4) rel: vec3f,
  @location(5) @interpolate(flat) side: vec3f,
}

fn cubeCorner(vi: u32) -> vec3f {
  let face = vi / 6u;
  let k = array<u32, 6>(0u, 1u, 2u, 0u, 2u, 3u)[vi % 6u];
  let axis = face >> 1u;
  let s = select(-1.0, 1.0, (face & 1u) == 1u);
  var q = array<vec2f, 4>(vec2f(-1.0, -1.0), vec2f(1.0, -1.0), vec2f(1.0, 1.0), vec2f(-1.0, 1.0))[k];
  if (s < 0.0) { q = q.yx; }
  if (axis == 0u) { return vec3f(s, q.x, q.y); }
  if (axis == 1u) { return vec3f(q.y, s, q.x); }
  return vec3f(q.x, q.y, s);
}
fn cubeNormal(vi: u32) -> vec3f {
  let face = vi / 6u;
  let s = select(-1.0, 1.0, (face & 1u) == 1u);
  return vec3f(select(0.0, s, face / 2u == 0u), select(0.0, s, face / 2u == 1u), select(0.0, s, face / 2u == 2u));
}
fn turned(b: Box, p: vec3f) -> vec3f {
  let a = unpack2x16snorm(b.axis);
  return vec3f(a.x * p.x - a.y * p.z, p.y, a.y * p.x + a.x * p.z);
}
/// From a corner of the unit cube to box coordinates, and from there to the world (see toWorld in common.wgsl).
fn boxLocal(b: Box, corner: vec3f) -> vec3f {
  var c = corner;
  if (b.mat_ == GABLE && c.y > 0.0) { c.z = 0.0; } // pinch the top into a ridge along the front
  return c * b.half;
}
fn boxWorld(b: Box, p: vec3f) -> vec3f {
  return b.center + turned(b, vec3f(p.x + p.z * (b.skew.y - b.skew.x * p.x), p.y, p.z));
}

@vertex fn vs(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> VO {
  let b = boxes[ii];
  var o: VO;
  o.rel = boxLocal(b, cubeCorner(vi));
  o.world = boxWorld(b, o.rel);
  var n = cubeNormal(vi);
  if (abs(n.x) > 0.5) { n = normalize(vec3f(n.x, 0.0, b.skew.x * b.half.x - n.x * b.skew.y)); }
  if (b.mat_ == GABLE && abs(n.z) > 0.5 && abs(n.x) < 0.01) {
    let m = normalize(vec2f(2.0 * b.half.y, b.half.z));
    n = vec3f(0.0, m.y, n.z * m.x);
  }
  o.side = n;
  o.n = turned(b, n);
  o.id = ii;
  o.awake = 0.0;
  if (b.place != NONE) {
    let pl = places[b.place];
    let up = f32(placeStats[b.place * 2u + 1u]);
    if (pl.kind == KIND_HOME) { o.awake = up / (1.25 * f32(pl.capacity)); }
    else if ((pl.flags & 1u) != 0u) { o.awake = select(0.0, 1.0, up > 0.0); }
    else { o.awake = min(up / (0.35 * f32(pl.capacity)), 0.96); }
  }
  o.clip = select(G.viewProj * vec4f(o.world, 1.0), vec4f(2.0, 2.0, 2.0, 1.0), packedAway(b));
  return o;
}

/// Ground surfaces: free-form patches, with a box that supplies material, colour and axes.
@vertex fn vsPatch(@location(0) pos: vec3f, @location(1) n: vec3f, @location(2) id: u32) -> VO {
  let b = boxes[id];
  let a = unpack2x16snorm(b.axis);
  let d = pos - b.center;
  var o: VO;
  o.world = pos;
  o.rel = vec3f(a.x * d.x + a.y * d.z, d.y, a.x * d.z - a.y * d.x);
  o.n = n;
  o.side = n;
  o.id = id;
  o.awake = 0.0;
  o.clip = G.viewProj * vec4f(pos, 1.0);
  return o;
}

/// Anti-aliased box function over a repeating unit coordinate.
fn span(x: f32, a: f32, b: f32, w: f32) -> f32 {
  let e = max(w, 1e-4);
  return saturate((x - a) / e + 0.5) * saturate((b - x) / e + 0.5);
}

struct Surface { albedo: vec3f, emit: vec3f, gloss: f32 }

fn facade(b: Box, rel: vec3f, n: vec3f, awake: f32) -> Surface {
  let onX = abs(n.x) > 0.5;
  // Where the end walls lean, front and back differ in width.
  let stretch = select(1.0 - b.skew.x * sign(n.z) * b.half.z, 1.0 / max(abs(n.x), 0.3), onX);
  let width = 2.0 * select(b.half.x, b.half.z, onX) * stretch;
  let u = select(rel.x, rel.z, onX) * stretch + width * 0.5;
  let v = rel.y + b.half.y;
  let style = b.mat_;
  let bay = array<f32, 5>(2.5, 2.9, 3.4, 1.7, 5.0)[style];
  let bays = max(1.0, round(width / bay));
  let cu = u / width * bays;
  let cv = v / FLOOR_H;
  let wu = fwidth(cu);
  let wv = fwidth(cv);
  let fu = fract(cu);
  let fv = fract(cv);
  let cell = vec2u(u32(max(cu, 0.0)), u32(max(cv, 0.0)));
  let floorsHere = floor(2.0 * b.half.y / FLOOR_H + 0.05);
  let valid = select(0.0, 1.0, cv < floorsHere);
  var r: vec4f; // window rectangle inside its bay: u0, u1, v0, v1
  switch (style) {
    case PLASTER: { r = vec4f(0.27, 0.73, 0.24, 0.82); }
    case BRICK: { r = vec4f(0.24, 0.76, 0.27, 0.80); }
    case CONCRETE: { r = vec4f(0.06, 0.94, 0.32, 0.82); }
    case GLASS: { r = vec4f(0.03, 0.97, 0.10, 0.97); }
    default: { r = vec4f(0.05, 0.95, 0.60, 0.88); }
  }
  let bw = fwidth(v / 0.09);
  let sw = fwidth(u * 2.0);
  let sharp = smoothstep(0.9, 0.3, max(wu, wv)); // dissolve into an average at a distance
  let exact = span(fu, r.x, r.y, wu) * span(fv, r.z, r.w, wv);
  let mean = (r.y - r.x) * (r.w - r.z);
  let win = mix(mean, exact, sharp) * valid;

  let key = cell.x + cell.y * 191u + select(0u, 7919u, onX) + select(0u, 104729u, n.x + n.z > 0.0);
  let rnd = hash2(b.seed, key);
  var wall = b.color * (0.93 + 0.14 * vnoise(vec2f(u, v) * 0.35 + f32(b.seed & 255u)));
  if (style == BRICK) {
    let row = v / 0.09;
    let line = 1.0 - span(fract(row), 0.12, 1.0, bw);
    wall *= 1.0 - 0.22 * line * smoothstep(0.8, 0.2, bw);
  }
  if (style == PLASTER) { // painted window surrounds and a string course
    let frame = span(fu, r.x - 0.05, r.y + 0.05, wu) * span(fv, r.z - 0.04, r.w + 0.05, wv) - exact;
    wall = mix(wall, vec3f(0.80, 0.77, 0.70), saturate(frame) * sharp * valid * 0.8);
  }
  wall *= 1.0 - 0.16 * span(fv, 0.0, 0.035, wv) * sharp;
  if (style == SHED) { wall *= 0.92 + 0.08 * span(fract(u * 2.0), 0.0, 0.5, sw); }
  // Window bars.
  let bar = 1.0 - (1.0 - span(fu, 0.49, 0.51, wu)) * (1.0 - select(0.0, span(fv, 0.60, 0.62, wv), style < 2u));
  let pane = mix(vec3f(0.035, 0.05, 0.06), vec3f(0.55), bar * sharp * select(0.0, 0.8, style != GLASS));

  // Lights are on where somebody is actually up.
  let on = mix(awake, select(0.0, 1.0, rnd < awake), sharp);
  let tint = mix(vec3f(1.0, 0.50, 0.17), vec3f(1.0, 0.70, 0.38), hash2(b.seed + 3u, key));
  let office = vec3f(0.50, 0.62, 0.72);
  let glow = select(tint, office, style == GLASS || style == SHED) * (0.45 + 0.75 * hash2(b.seed + 11u, key));
  var s: Surface;
  s.albedo = mix(wall, pane, win);
  s.emit = glow * on * win * (1.0 - bar * 0.7 * sharp) * mix(0.05, 0.95, saturate(G.lamps));
  s.gloss = win * select(0.55, 1.0, style == GLASS);
  return s;
}

fn paving(p: vec2f, size: f32) -> f32 {
  let q = p / size;
  let w = fwidth(q);
  let g = span(fract(q.x), 0.03, 0.97, w.x) * span(fract(q.y), 0.03, 0.97, w.y);
  let id = vec2u(vec2i(floor(q)) + 65536);
  return mix(1.0, (0.90 + 0.16 * hash2(id.x, id.y)) * mix(0.72, 1.0, g), smoothstep(0.7, 0.2, max(w.x, w.y)));
}

fn shadeBox(v: VO, front: bool) -> vec4f {
  let b = boxes[v.id];
  let m = b.mat_;
  let toCam = G.camPos - v.world;
  let view = normalize(toCam);
  var n = v.n;
  let rel = v.rel;
  var s: Surface;
  s.albedo = b.color;
  s.emit = vec3f(0.0);
  s.gloss = 0.0;
  var sunMask = 1.0;

  // All derivatives happen up front, in uniform control flow.
  let f = facade(b, rel, v.side, v.awake);
  let pave = paving(v.world.xz, 0.9);
  let bigPave = paving(v.world.xz + 100.0, 2.4);
  let nz = fbm(v.world.xz * 0.35);
  let fine = vnoise(v.world.xz * 5.0);
  let near = smoothstep(90.0, 20.0, length(toCam));
  // Read left to right for someone facing the shop front.
  let signUv = vec2f(0.5 - 0.5 * rel.x / b.half.x, 0.5 - rel.y / b.half.y * 0.5);
  let cellUv = (vec2f(f32((b.seed & 255u) % 4u), f32((b.seed & 255u) / 4u)) + clamp(signUv, vec2f(0.004), vec2f(0.996))) / vec2f(4.0, 40.0);
  let letters = textureSampleGrad(signAtlas, linearSampler, cellUv, dpdx(cellUv), dpdy(cellUv)).r;

  if (m <= SHED) {
    if (!front) { // looking into a building that has been cut open
      n = -n;
      s.albedo = vec3f(0.62, 0.58, 0.52);
      s.emit = s.albedo * vec3f(1.0, 0.78, 0.55) * 0.12 * G.lamps;
    } else if (abs(n.y) > 0.5) {
      s.albedo = mix(vec3f(0.30, 0.29, 0.28), vec3f(0.40, 0.39, 0.37), nz);
    } else { s = f; }
  } else if (m == GABLE) {
    let rowId = floor(v.world.y / 0.28);
    s.albedo = b.color * (0.80 + 0.28 * hash2(u32(i32(rowId) + 4096), u32(i32(floor(rel.x / 0.35 + 0.5 * fract(rowId * 0.5) * 2.0)) + 4096)) * near + 0.14 * (1.0 - near));
    if (abs(n.y) < 0.05) { s.albedo = vec3f(0.62, 0.55, 0.46); }
  } else if (m == LAMP) {
    s.emit = b.color * (0.1 + 7.0 * G.lamps);
  } else if (m == SIGN) {
    let ink = select(0.0, letters, v.side.z < -0.5);
    s.albedo = mix(b.color, vec3f(0.94, 0.88, 0.76), ink);
    s.emit = vec3f(1.0, 0.80, 0.55) * ink * v.awake * 1.6 * G.lamps + b.color * v.awake * 0.5 * G.lamps;
  } else if (m == INTERIOR) {
    if (!front) { n = -n; }
    let kind = places[b.place].kind;
    if (n.y > 0.9 && v.world.y < 0.1) { s.albedo *= 0.85 + 0.25 * vnoise(v.world.xz * vec2f(1.2, 9.0)); }
    let depth = smoothstep(0.0, 1.0, saturate(v.world.y / 3.0));
    s.emit = s.albedo * roomLight(kind) * v.awake * (0.55 + 0.3 * depth) * mix(0.55, 1.0, G.lamps);
    if (b.extra == SCREEN) { // a film flickers across it, scene by scene
      let running = kind == KIND_CINEMA && G.tod >= nextShow(kind, u32(G.splits.w), G.tod).x;
      let scene = u32(G.time / 3.5);
      let at = vec2f(rel.x * 0.55 + f32(scene % 97u) * 7.0 + G.time * 0.12, v.world.y * 1.1);
      let patch_ = smoothstep(0.25, 0.75, vnoise(at)) * (0.55 + 0.45 * step(0.5, vnoise(at * 2.3 + 11.0)));
      let tone = mix(vec3f(0.25, 0.45, 0.85), vec3f(1.0, 0.62, 0.35), hash2(scene, 5u)) * (0.35 + 0.9 * hash2(scene, 9u));
      s.emit = select(s.albedo * 0.12, tone * (0.12 + 1.25 * patch_), running);
      if (running) { s.albedo = vec3f(0.02); }
    }
    if (b.extra == SPOTLIGHT) {
      let beat = u32(G.time * 1.6);
      let lit_ = kind == KIND_CONCERT_HALL && G.tod >= nextShow(kind, u32(G.splits.w), G.tod).x;
      s.emit = array<vec3f, 4>(vec3f(1.0, 0.25, 0.35), vec3f(0.30, 0.45, 1.0), vec3f(1.0, 0.75, 0.30), vec3f(0.70, 0.30, 1.0))[(beat + b.seed + u32(abs(rel.x) + b.center.x * 3.0 + 4096.0)) & 3u] * select(0.05, 2.6, lit_);
    }
    if (b.extra == 1u && dot(v.n.xz, b.center.xz - places[b.place].center) > 0.5) { // the outside of a party wall
      s.albedo = vec3f(0.42, 0.38, 0.33);
      s.emit = vec3f(0.0);
    }
  } else if (m == STREET) {
    if (n.y > 0.5) { s.albedo *= pave * (0.88 + 0.22 * nz); }
    else { s.albedo = vec3f(0.33, 0.30, 0.26) * (0.8 + 0.3 * nz); }
  } else if (m == COURT) {
    s.albedo = mix(b.color, vec3f(0.36, 0.33, 0.28) * pave, smoothstep(0.42, 0.56, nz));
  } else if (m == GRAVEL) {
    s.albedo *= 0.82 + 0.2 * nz + 0.16 * fine;
  } else if (m == PLAZA) {
    let ring = smoothstep(0.4, 0.0, abs(fract(length(rel.xz) / 7.0) - 0.5) - 0.38);
    s.albedo *= bigPave * mix(0.78, 1.0, ring);
  } else if (m == GRASS) {
    s.albedo *= 0.72 + 0.45 * nz + 0.22 * (fine - 0.5) * near;
    if (b.extra == 0u) {
      let r = length(rel.xz);
      let e = 0.4;
      let path = max(max(smoothstep(e, 0.0, abs(rel.x) - 1.6), smoothstep(e, 0.0, abs(rel.z) - 1.6)),
        max(smoothstep(e, 0.0, abs(r - 19.0) - 1.4), smoothstep(e, 0.0, r - 7.0)));
      s.albedo = mix(s.albedo, vec3f(0.52, 0.44, 0.32) * (0.9 + 0.2 * fine), path);
    } else if (b.extra == 1u) { // fields beyond the city
      let field = vec2u(vec2i(floor(v.world.xz / vec2f(210.0, 160.0))) + 4096);
      let h = hash2(field.x, field.y);
      s.albedo *= mix(vec3f(0.75, 0.9, 0.7), vec3f(1.65, 1.35, 0.9), h * h);
    }
  } else if (m == WATER) {
    let t = G.time * 0.5;
    let a = vec2f(vnoise(v.world.xz * 0.9 + t), vnoise(v.world.zx * 1.1 - t)) - 0.5;
    let c = vec2f(vnoise(v.world.xz * 3.1 - t * 1.7), vnoise(v.world.zx * 2.7 + t * 1.3)) - 0.5;
    n = normalize(vec3f(a.x * 0.16 + c.x * 0.09, 1.0, a.y * 0.16 + c.y * 0.09));
    s.gloss = 1.0;
  }

  if (m <= SHED && G.mode == 2u && v.world.y > G.cutY - 0.14) { // crisp edge where the walls are cut
    return vec4f(haze(vec3f(0.95, 0.80, 0.55) * mix(0.55, 0.16, G.night), v.world), 1.0);
  }

  var c = lit(s.albedo * (1.0 - s.gloss * 0.6), n, v.world, sunMask);
  if (s.gloss > 0.0) {
    let r = reflect(-view, n);
    let fres = 0.06 + 0.94 * pow(1.0 - saturate(dot(n, view)), 5.0);
    var sky = skyBase(normalize(vec3f(r.x, abs(r.y) + 0.02, r.z)));
    let spec = pow(max(dot(r, G.sunDir), 0.0), 220.0) * 5.0;
    c += (sky * (0.22 + fres) + G.sunColor * spec * fres * 2.0) * s.gloss * select(0.75, 1.0, m == WATER);
  }
  c += s.emit;
  return vec4f(haze(c, v.world), 1.0);
}

@fragment fn fs(v: VO, @builtin(front_facing) front: bool) -> @location(0) vec4f {
  let c = shadeBox(v, front);
  if (SECTIONED) {
    if (G.mode == 2u && v.world.y > G.cutY && boxes[v.id].mat_ != LAMP) { discard; }
    if (G.mode == 1u && v.world.y > 5.0) { discard; } // no chimneys floating over ghost buildings
  }
  return c;
}

/// X-ray: buildings become faint shells, dithered through MSAA coverage.
@fragment fn fsGhost(v: VO, @builtin(front_facing) front: bool) -> @location(0) vec4f {
  let b = boxes[v.id];
  let rel = abs(v.rel) / b.half;
  let size = b.half * (1.0 - rel);
  let w = max(length(fwidth(v.world)), 0.03);
  let a = select(size, vec3f(1e6), abs(v.side) > vec3f(0.5));
  let edge = min(a.x, min(a.y, a.z));
  let line = 1.0 - smoothstep(0.10 + w * 0.2, 0.10 + w * 1.4, edge);
  let slab = 1.0 - smoothstep(0.0, 0.06 + w, abs(fract((v.rel.y + b.half.y) / FLOOR_H + 0.5) - 0.5) * FLOOR_H);
  let view = normalize(G.camPos - v.world);
  let rim = pow(1.0 - abs(dot(view, v.n)), 3.0);
  let tint = vec3f(0.07, 0.13, 0.20) * mix(1.0, 0.6, G.night);
  let alpha = saturate(0.02 + 0.55 * line + 0.12 * slab * smoothstep(1.5, 0.2, w) + 0.08 * rim) * mix(1.0, 0.35, saturate(distance(v.world, G.camPos) / 1500.0));
  return vec4f(tint * (1.0 + line), alpha);
}

struct SO { @builtin(position) clip: vec4f, @location(0) y: f32 }
@vertex fn vsShadow(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> SO {
  let b = boxes[ii];
  let w = boxWorld(b, boxLocal(b, cubeCorner(vi)));
  return SO(select(C.viewProj * vec4f(w, 1.0), vec4f(2.0, 2.0, 2.0, 1.0), packedAway(b)), w.y);
}
@fragment fn fsShadow(v: SO) { if (G.mode == 2u && v.y > G.cutY) { discard; } }
`,oh=`// Per frame: decide who is visible, how detailed they need to be, and write the draw calls.


@group(0) @binding(0) var<uniform> G: Globals;
@group(0) @binding(1) var<storage, read> people: array<Person>;
@group(0) @binding(2) var<storage, read> profiles: array<Profile>;
@group(0) @binding(3) var<storage, read> places: array<Place>;
@group(0) @binding(4) var<storage, read_write> visible: array<RenderPerson>;
@group(0) @binding(5) var<storage, read_write> args: array<atomic<u32>>;
@group(0) @binding(6) var<storage, read> trees: array<vec4f>;
@group(0) @binding(7) var<storage, read_write> treeList: array<u32>;

// Draw slots: five words each. 0..2 people by detail, 3 near people as shadow
// casters, 4 thought bubbles, 5..6 trees by detail, 7 trees casting shadows,
// 8..10 whatever people have with them by detail, 11 the near ones as shadow casters.
const NEAR_CAP = 4096u;
const MID_CAP = 24576u;
const PROPS = NEAR_CAP + MID_CAP + POPULATION; // a second set of lists, same layout

/// A bicycle, a dog, a ball, a mat, a blanket, a book, a bat, a guitar or a bag of crumbs.
fn hasProp(r: RenderPerson) -> bool {
  let act = r.info & 255u;
  let pose = (r.info >> 8u) & 255u;
  if ((r.info & (FLAG_BIKE | FLAG_DOG)) != 0u) { return true; }
  switch (act) {
    case ACT_BALL: { return r.prop.y > 0.0; }
    case ACT_YOGA: { return pose == POSE_YOGA; }
    case ACT_PICNIC: { return pose == POSE_GROUND; }
    case ACT_READ: { return pose == POSE_SIT || pose == POSE_GROUND; }
    case ACT_FEED, ACT_BOULES, ACT_MUSIC: { return r.prop.y > 0.0; }
    case ACT_TABLE_TENNIS: { return pose == POSE_PADDLE; }
    case ACT_FRISBEE: { return r.prop.y > 0.0; }
    case ACT_PARK: { return pose == POSE_SUN; }
    case ACT_MATCH, ACT_CONCERT: { return r.prop.y > 0.0; }
    case ACT_LIBRARY: { return pose == POSE_SIT; }
    case ACT_SIGHTS: { return pose == POSE_PHOTO; }
    default: { return false; }
  }
}

fn inView(p: vec3f, r: f32) -> bool {
  let c = G.viewProj * vec4f(p, 1.0);
  let m = r * 1.8;
  return c.w > -m && abs(c.x) < c.w + m / G.tanX && abs(c.y) < c.w + m / G.tanY;
}

@compute @workgroup_size(64)
fn cullPeople(@builtin(global_invocation_id) g: vec3u) {
  let i = g.x;
  if (i >= POPULATION) { return; }
  let p = people[i];
  let pl = places[p.place];
  let selected = i == G.selected;
  let indoors = p.mode != MODE_STREET && p.mode != MODE_APPROACH && !outdoors(pl.kind) && within(pl, p.pos.xz);
  let open = (pl.flags & 1u) != 0u;
  if (indoors) {
    if (G.mode == 0u && !open && !selected) { return; }
    if (G.mode == 2u) {
      if (p.pos.y > G.cutY - 0.3) { return; }
      if (!open) { // only the storey that has been cut open can be seen
        let storey = floor(clamp((G.cutY - 0.35 - pl.baseY) / pl.floorH, 0.0, f32(pl.floors) - 1.0));
        if (p.pos.y < pl.baseY + storey * pl.floorH - 0.5) { return; }
      }
    }
  }
  var reach = 1.6;
  if (p.mode == MODE_INSIDE && pl.kind == KIND_PARK) { // whoever has the ball may be out of sight while the ball is not
    if (p.activity == ACT_FRISBEE) { reach = 10.0; }
    if (p.activity == ACT_TABLE_TENNIS || p.activity == ACT_BOULES) { reach = 5.0; }
  }
  if (p.activity == ACT_MATCH && slotCell(p.destSlot) >= STARS) { reach = 60.0; }
  if (!inView(p.pos + vec3f(0.0, 0.9, 0.0), reach)) { return; }

  let me = profiles[i];
  let age = ageOf(me.info);
  let d = distance(p.pos, G.camPos);
  var scale = 0.93 + 0.14 * hash01(i + 31u);
  if (age < 18u) { scale *= mix(0.66, 0.99, f32(age - 6u) / 12.0); }
  scale *= clamp(d / select(900.0, 260.0, G.mode == 1u), 1.0, select(2.0, 3.2, G.mode == 1u)); // keep the crowd readable from the air
  var info = p.activity | ((p.pose & 255u) << 8u) | ((p.pose >> 8u) << 24u);
  if (p.partner != NONE) { info |= FLAG_TALKING; }
  if (selected) { info |= FLAG_SELECTED; }
  if (indoors) { info |= FLAG_INDOORS; }
  if (p.mode != MODE_INSIDE) { info |= FLAG_TRAVELLING; }
  if (age > 63u) { info |= FLAG_OLD; }
  if (age < 19u) { info |= FLAG_YOUNG; }
  if (p.mode == MODE_STREET || p.mode == MODE_APPROACH) {
    if ((p.trip & ON_BIKE) != 0u) { info |= FLAG_BIKE; }
    if ((p.trip & WITH_DOG) != 0u) { info |= FLAG_DOG; }
  }
  var prop = vec4f(0.0);
  if (p.mode == MODE_INSIDE && pl.kind == KIND_PARK) {
    let n = slotCell(p.destSlot);
    let turn = fract(atan2(pl.axis.y, pl.axis.x) / TAU + 1.0) * 0.999;
    let seconds = G.tod * 3600.0;
    let pose = p.pose & 255u;
    let site = siteOf(p.activity, n);
    // For players the last number is how long ago they hit or threw, or how far into their turn they are.
    switch (p.activity) {
      case ACT_TABLE_TENNIS: {
        if (pose == POSE_PADDLE) { // one of the two brings the ball
          let b = rallyAt(site, seconds);
          let w = toWorld(pl, b.xz);
          prop = vec4f(w.x, select(0.0, b.y, (n & 1u) == 0u), w.y, fract((seconds / 0.85 - f32(n & 1u)) * 0.5) * 0.999);
        }
      }
      case ACT_FRISBEE: {
        let b = discAt(site, seconds);
        let w = toWorld(pl, b.xz);
        if (pose == POSE_THROW) { prop = vec4f(w.x, select(0.0, b.y, (n & 1u) == 0u), w.y, fract((seconds / THROW_TIME - f32(n & 1u)) * 0.5) * 0.999); }
      }
      case ACT_BOULES: {
        let turn = bowlTurn(site, pl.block, seconds);
        if (n < WATCHING && p.partner != NONE) {
          let b = bouleAt(site, pl.block, n % 6u, seconds);
          let w = toWorld(pl, b.xz);
          prop = vec4f(w.x, b.y, w.y, select(0.0, turn.y * 0.999, u32(turn.x) == n % 6u));
        }
      }
      case ACT_MUSIC: { prop.y = select(0.0, 1.0, n % 9u == 0u && (pose == POSE_GROUND || pose == POSE_STAND || pose == POSE_TALK)); }
      case ACT_PARK: { if (pose == POSE_SUN) { prop = vec4f(p.pos.x, 0.045, p.pos.z, f32(i & 15u) + fract(2.0 - p.heading / TAU) * 0.999); } }
      case ACT_BALL: { let b = ballAt(pl, G.tod * 3600.0); let w = toWorld(pl, b.xz); prop = vec4f(w.x, b.y, w.y, 0.0); }
      case ACT_YOGA: { let m = toWorld(pl, yogaMatAt(pl.half, n)); prop = vec4f(m.x, 0.045, m.y, f32(n % 35u) + turn); }
      case ACT_PICNIC: { let b = toWorld(pl, blanketAt(pl.half, n)); prop = vec4f(b.x, 0.045, b.y, f32(n % 12u) + f32(pl.block & 15u) + turn); }
      case ACT_FEED: {
        if (isFeeding(p.activity, p.mode, p.pose)) {
          let c = crumbsAt(i, p.pos.xz, p.heading, G.tod * 3600.0);
          prop = vec4f(c.x, 0.03, c.y, hash01(i));
        }
      }
      default: {}
    }
  }
  var look = me.look;
  if (p.mode == MODE_INSIDE && slotCell(p.destSlot) >= STARS) {
    if (p.activity == ACT_MATCH) { // team colours, and a ball
      let n = slotCell(p.destSlot) - STARS;
      look = (look & 0xffffu) | select(0x02200000u, 0x01100000u, (n & 1u) != 0u);
      if (G.tod >= nextShow(KIND_STADIUM, u32(G.splits.w), G.tod).x) {
        let b = matchBall(pl, G.tod * 3600.0);
        let w = toWorld(pl, b.xz);
        prop = vec4f(w.x, b.y, w.y, 0.0);
      }
    }
    if (p.activity == ACT_CONCERT) { prop.y = select(0.0, 1.0, (slotCell(p.destSlot) & 1u) == 1u); }
  }
  let r = RenderPerson(p.pos + vec3f(0.0, select(0.03, 0.06, indoors), 0.0), p.heading, p.phase, info, look, scale, prop);

  let px = scale * G.viewport.y / (2.0 * G.tanY * max(d, 0.1)); // height on screen
  if (px > 46.0) {
    let k = atomicAdd(&args[1], 1u);
    if (k < NEAR_CAP) {
      visible[k] = r;
      if (hasProp(r)) { visible[PROPS + atomicAdd(&args[41], 1u)] = r; }
      return;
    }
    atomicSub(&args[1], 1u);
  }
  if (px > 13.0) {
    let k = atomicAdd(&args[6], 1u);
    if (k < MID_CAP) {
      visible[NEAR_CAP + k] = r;
      if (hasProp(r)) { visible[PROPS + NEAR_CAP + atomicAdd(&args[46], 1u)] = r; }
      return;
    }
    atomicSub(&args[6], 1u);
  }
  visible[NEAR_CAP + MID_CAP + atomicAdd(&args[11], 1u)] = r;
  if (hasProp(r)) { visible[PROPS + NEAR_CAP + MID_CAP + atomicAdd(&args[51], 1u)] = r; }
}

@compute @workgroup_size(64)
fn cullTrees(@builtin(global_invocation_id) g: vec3u) {
  let n = arrayLength(&trees);
  if (g.x >= n) { return; }
  let t = trees[g.x];
  let p = vec3f(t.x, 3.5 * t.z, t.y);
  let d = distance(p, G.camPos);
  if (d < G.splits.y) { treeList[2u * n + atomicAdd(&args[36], 1u)] = g.x; }
  if (!inView(p, 5.0 * t.z)) { return; }
  if (d < 170.0) { treeList[atomicAdd(&args[26], 1u)] = g.x; }
  else { treeList[n + atomicAdd(&args[31], 1u)] = g.x; }
}

@compute @workgroup_size(1)
fn finish() {
  let near = min(atomicLoad(&args[1]), NEAR_CAP);
  atomicStore(&args[1], near);
  atomicStore(&args[16], near);
  atomicStore(&args[21], near);
  atomicStore(&args[56], atomicLoad(&args[41]));
}
`,sh=`// Per frame: which animals are in view, and whether they deserve the finer mesh.

@group(0) @binding(0) var<uniform> G: Globals;
@group(0) @binding(1) var<storage, read> animals: array<Animal>;
@group(0) @binding(2) var<storage, read_write> list: array<u32>;
@group(0) @binding(3) var<storage, read_write> args: array<atomic<u32>>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) g: vec3u) {
  let i = g.x;
  if (i >= ANIMALS) { return; }
  let a = animals[i];
  if (a.state == DO_HIDDEN || a.state == DO_CROWN) { return; }
  if (G.mode == 2u && a.state == DO_PERCH && a.pos.y > G.cutY) { return; } // the roof is gone
  let d = distance(a.pos, G.camPos);
  let size = select(0.32, 0.62, a.state == DO_FLY);
  let px = size * G.viewport.y / (2.0 * G.tanY * max(d, 0.1));
  if (px < 2.0) { return; } // too small to see
  let c = G.viewProj * vec4f(a.pos + vec3f(0.0, 0.15, 0.0), 1.0);
  if (c.w < -0.6 || abs(c.x) > c.w + 0.6 / G.tanX || abs(c.y) > c.w + 0.6 / G.tanY) { return; }
  let kind = select(select(2u, 1u, i < PIGEONS + SQUIRRELS), 0u, i < PIGEONS);
  let first = array<u32, 3>(0u, PIGEONS, PIGEONS + SQUIRRELS)[kind];
  let far = select(0u, 1u, px < 22.0);
  let slot = kind * 2u + far;
  list[far * ANIMALS + first + atomicAdd(&args[slot * 5u + 1u], 1u)] = i;
}
`,ch=`// Light pools, the selection marker, route, thought bubbles and floor plans.

@group(1) @binding(0) var<storage, read> pools: array<vec4u>;
@group(1) @binding(1) var<storage, read> placeStats: array<u32>;
@group(1) @binding(2) var<storage, read> people: array<Person>;
@group(1) @binding(3) var<storage, read> visible: array<RenderPerson>;
@group(1) @binding(4) var<storage, read> places: array<Place>;
@group(1) @binding(5) var<storage, read> animals: array<Animal>;

fn quad(vi: u32) -> vec2f {
  return array<vec2f, 6>(vec2f(-1.0, -1.0), vec2f(1.0, -1.0), vec2f(1.0, 1.0), vec2f(-1.0, -1.0), vec2f(1.0, 1.0), vec2f(-1.0, 1.0))[vi];
}
const OFF = vec4f(2.0, 2.0, 2.0, 1.0);

// --- Pools of light under lamps and in front of busy venues -------------------------
struct PoolOut { @builtin(position) clip: vec4f, @location(0) uv: vec2f, @location(1) color: vec3f, @location(2) world: vec3f }
@vertex fn vsPool(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> PoolOut {
  let p = pools[ii];
  let c = vec2f(bitcast<f32>(p.x), bitcast<f32>(p.y));
  let q = quad(vi);
  var o: PoolOut;
  var power = G.lamps * 0.5;
  o.color = vec3f(1.0, 0.60, 0.27);
  if (p.w != NONE) {
    power *= select(0.0, 1.5, placeStats[p.w * 2u + 1u] > 0u);
    o.color = roomLight(places[p.w].kind);
  }
  o.color *= power;
  o.uv = q;
  o.world = vec3f(c.x + q.x * bitcast<f32>(p.z), 0.07, c.y + q.y * bitcast<f32>(p.z));
  o.clip = select(OFF, G.viewProj * vec4f(o.world, 1.0), power > 0.01);
  return o;
}
@fragment fn fsPool(v: PoolOut) -> @location(0) vec4f {
  let r2 = dot(v.uv, v.uv);
  let f = max(1.0 - r2, 0.0);
  let fade = exp(-max(distance(v.world, G.camPos) - 60.0, 0.0) * G.fog);
  return vec4f(v.color * f * f * f * 0.26 * fade, 0.0);
}

// --- Selection: a ring at the feet and a marker overhead -----------------------------
struct MarkOut { @builtin(position) clip: vec4f, @location(0) uv: vec2f, @location(1) @interpolate(flat) kind: u32, @location(2) color: vec3f }
@vertex fn vsMark(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> MarkOut {
  var o: MarkOut;
  o.kind = ii;
  o.uv = quad(vi);
  if (G.selected == NONE) { o.clip = OFF; return o; }
  var pos: vec3f;
  var top: f32;
  var size = 1.0;
  if (G.selected < POPULATION) {
    let p = people[G.selected];
    pos = p.pos;
    top = select(2.35, 1.2, (p.pose & 255u) == POSE_LIE);
    o.color = mix(ACTIVITY_COLOR[p.activity], vec3f(1.0), 0.25) * 1.6;
  } else {
    pos = animals[G.selected - POPULATION].pos;
    top = 0.45;
    size = 0.4;
    o.color = vec3f(1.4, 0.95, 0.45);
  }
  let d = distance(pos, G.camPos);
  if (ii == 0u) {
    let r = max(0.55 * size, d * 0.012);
    o.clip = G.viewProj * vec4f(pos + vec3f(o.uv.x * r, 0.1 * size, o.uv.y * r), 1.0);
  } else {
    let s = max(0.13 * size, d * 0.011);
    let at = pos + vec3f(0.0, top + s + 0.06 * size * sin(G.time * 2.4), 0.0);
    o.clip = G.viewProj * vec4f(at + G.camRight * o.uv.x * s + G.camUp * o.uv.y * s, 1.0);
  }
  return o;
}
@fragment fn fsMark(v: MarkOut) -> @location(0) vec4f {
  var a: f32;
  if (v.kind == 0u) {
    let r = length(v.uv);
    a = smoothstep(0.06, 0.0, abs(r - 0.86) - 0.08);
  } else {
    a = step(abs(v.uv.x), (v.uv.y + 1.0) * 0.5) * step(-1.0, v.uv.y);
  }
  if (a < 0.02) { discard; }
  return vec4f(v.color * a, a);
}

// --- Route of the selected person ------------------------------------------------------
struct RouteOut { @builtin(position) clip: vec4f, @location(0) s: f32, @location(1) side: f32 }
@vertex fn vsRoute(@location(0) p: vec4f) -> RouteOut {
  var o: RouteOut;
  o.clip = G.viewProj * vec4f(p.x, 0.16, p.y, 1.0);
  o.s = p.z;
  o.side = p.w;
  return o;
}
@fragment fn fsRoute(v: RouteOut) -> @location(0) vec4f {
  let dash = smoothstep(0.42, 0.36, abs(fract(v.s / 3.2 - G.time * 0.7) - 0.5));
  let a = dash * smoothstep(1.0, 0.7, abs(v.side)) * 0.85;
  var color = vec3f(1.0);
  if (G.selected != NONE) { color = mix(ACTIVITY_COLOR[people[G.selected].activity], vec3f(1.0), 0.35) * 1.3; }
  return vec4f(color * a, a);
}

// --- Thought bubbles: what is on people's minds ----------------------------------------
struct BubbleOut { @builtin(position) clip: vec4f, @location(0) uv: vec2f, @location(1) @interpolate(flat) icon: f32, @location(2) alpha: f32 }
@vertex fn vsBubble(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> BubbleOut {
  let r = visible[ii];
  var o: BubbleOut;
  let q = quad(vi);
  let d = distance(r.pos, G.camPos);
  let talking = (r.info & FLAG_TALKING) != 0u;
  let pose = (r.info >> 8u) & 255u;
  o.icon = f32(select(r.info & 255u, ACTIVITY_COUNT, talking && hash2(r.look, u32(G.time * 0.25)) > 0.4));
  switch (r.info >> 24u) { // the last icons in the atlas are for what people do to each other
    case DEED_SNAP, DEED_ARGUE: { o.icon = f32(ACTIVITY_COUNT + 1u); }
    case DEED_SHOVE, DEED_FIGHT: { o.icon = f32(ACTIVITY_COUNT + 2u); }
    case DEED_APOLOGISE: { o.icon = f32(ACTIVITY_COUNT + 3u); }
    case DEED_COMFORT, DEED_STEP_IN: { o.icon = f32(ACTIVITY_COUNT + 4u); }
    default: {}
  }
  o.alpha = smoothstep(34.0, 24.0, d) * smoothstep(1.2, 2.4, d) * G.bubbles;
  var top = 2.02 * r.scale;
  if (pose == POSE_SIT) { top -= 0.42; }
  if (pose == POSE_LIE) { top = 1.15; }
  if (pose == POSE_GROUND) { top -= 0.78; }
  if (pose == POSE_CYCLE) { top += 0.08; }
  let s = 0.125;
  let at = r.pos + vec3f(0.0, top + s, 0.0) + (G.camRight * q.x + G.camUp * q.y) * s;
  o.uv = q;
  o.clip = select(OFF, G.viewProj * vec4f(at, 1.0), o.alpha > 0.01);
  return o;
}
@fragment fn fsBubble(v: BubbleOut) -> @location(0) vec4f {
  let r = length(v.uv);
  let disc = smoothstep(1.0, 0.92, r);
  let e = v.uv / 0.66;
  let uv = vec2f((v.icon + 0.5 + clamp(e.x, -1.0, 1.0) * 0.48) / 48.0, 0.5 - clamp(e.y, -1.0, 1.0) * 0.48);
  let t = textureSampleLevel(iconAtlas, linearSampler, uv, 1.0);
  let inside = step(max(abs(e.x), abs(e.y)), 1.0);
  let paper = vec3f(0.92, 0.90, 0.85);
  let c = mix(paper, t.rgb / max(t.a, 1e-3), t.a * inside);
  let a = disc * v.alpha * 0.92;
  if (a < 0.02) { discard; }
  return vec4f(c * c * mix(0.95, 0.55, G.night) * a, a);
}

// --- Floor plans, painted on the storey exposed by the cut --------------------------------
struct SlabOut { @builtin(position) clip: vec4f, @location(0) world: vec3f, @location(1) @interpolate(flat) id: u32, @location(2) @interpolate(flat) awake: f32 }
@vertex fn vsSlab(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> SlabOut {
  let pl = places[ii];
  var o: SlabOut;
  o.id = ii;
  if (G.mode != 2u || (pl.flags & 1u) != 0u || G.cutY < pl.baseY + 0.35) { o.clip = OFF; return o; }
  let storey = floor(clamp((G.cutY - 0.35 - pl.baseY) / pl.floorH, 0.0, f32(pl.floors) - 1.0));
  // Buildings shorter than the cut keep their roof.
  if (G.cutY > pl.baseY + f32(pl.floors) * pl.floorH) { o.clip = OFF; return o; }
  let q = toWorld(pl, quad(vi) * (pl.half - 0.02));
  o.world = vec3f(q.x, pl.baseY + storey * pl.floorH + 0.04, q.y);
  o.awake = f32(placeStats[ii * 2u + 1u]);
  o.clip = G.viewProj * vec4f(o.world, 1.0);
  return o;
}
fn rectMask(p: vec2f, lo: vec2f, hi: vec2f, w: f32) -> f32 {
  let d = max(max(lo.x - p.x, p.x - hi.x), max(lo.y - p.y, p.y - hi.y));
  return saturate(0.5 - d / max(w, 1e-3));
}
@fragment fn fsSlab(v: SlabOut) -> @location(0) vec4f {
  let pl = places[v.id];
  let w = max(fwidth(v.world.x), fwidth(v.world.z));
  let n = vec2f(f32(pl.cells & 0xffffu), f32(pl.cells >> 16u));
  let size = (2.0 * pl.half - 0.6) / n;
  let g = (toPlace(pl, v.world.xz) + pl.half - 0.3) / size;
  let id = floor(g);
  let p = (g - id) * size; // metres from the corner of this cell
  let seed = u32(max(id.x + id.y * n.x, 0.0)) + v.id * 613u;
  var c: vec3f;
  if (pl.kind == KIND_HOME) {
    let plank = 0.90 + 0.12 * vnoise(v.world.xz * vec2f(0.8, 7.0)) * smoothstep(0.3, 0.05, w);
    c = mix(vec3f(0.42, 0.29, 0.18), vec3f(0.50, 0.40, 0.28), hash01(seed)) * plank;
    c = mix(c, vec3f(0.60, 0.66, 0.66), rectMask(p, vec2f(size.x - 2.9, 0.0), vec2f(size.x, 2.0), w)); // bathroom
    let rug = array<vec3f, 4>(vec3f(0.42, 0.14, 0.11), vec3f(0.13, 0.26, 0.30), vec3f(0.50, 0.42, 0.28), vec3f(0.22, 0.28, 0.17))[hash_u(seed) & 3u];
    c = mix(c, rug, rectMask(p, vec2f(0.6, size.y - 3.4), vec2f(3.9, size.y - 1.5), w)); // rug by the sofa
    c = mix(c, vec3f(0.24, 0.22, 0.26), rectMask(p, vec2f(0.4, size.y - 1.4), vec2f(3.9, size.y - 0.35), w)); // sofa
    c = mix(c, vec3f(0.30, 0.17, 0.09), rectMask(p, vec2f(size.x - 2.45, size.y - 2.45), vec2f(size.x - 1.35, size.y - 1.35), w)); // table
    // Partition walls.
    let wall = min(min(p.x, size.x - p.x), min(p.y, size.y - p.y));
    c = mix(c, vec3f(0.80, 0.76, 0.68), saturate(0.5 - (wall - 0.10) / max(w, 1e-3)));
  } else {
    c = select(vec3f(0.33, 0.35, 0.37), vec3f(0.44, 0.38, 0.29), pl.kind == KIND_SCHOOL);
    if (pl.kind == KIND_HOSPITAL) { c = vec3f(0.52, 0.60, 0.59); }
    if (pl.kind == KIND_WORKSHOP) { c = vec3f(0.30, 0.29, 0.27); }
    let desk = rectMask(p, size * 0.5 + vec2f(-0.62, -0.75), size * 0.5 + vec2f(0.62, -0.15), w);
    c = mix(c, vec3f(0.62, 0.52, 0.38), desk);
    c = mix(c, vec3f(0.05, 0.07, 0.09), rectMask(p, size * 0.5 + vec2f(-0.3, -0.62), size * 0.5 + vec2f(0.3, -0.5), w));
  }
  let room = c * vec3f(1.0, 0.80, 0.56) * select(0.0, 0.42, v.awake > 0.0) * mix(0.4, 1.0, G.lamps);
  return vec4f(haze(lit(c, vec3f(0.0, 1.0, 0.0), v.world, 1.0) + room, v.world), 1.0);
}
`,lh=`struct Globals {
  viewProj: mat4x4f,
  shadow: array<mat4x4f, 3>,
  camPos: vec3f, time: f32,
  camRight: vec3f, tanX: f32,
  camUp: vec3f, tanY: f32,
  camFwd: vec3f, tod: f32,
  sunDir: vec3f, night: f32,
  sunColor: vec3f, mode: u32,       // 0 solid, 1 x-ray, 2 cutaway
  skyTop: vec3f, cutY: f32,
  skyHorizon: vec3f, colorBy: u32,  // 0 auto, 1 clothes, 2 motivation
  ambSky: vec3f, selected: u32,     // a person, or POPULATION + an animal
  ambGround: vec3f, fog: f32,
  splits: vec4f,    // where the shadow cascades end; then the day of the week
  viewport: vec2f, lamps: f32, bubbles: f32,
}

struct RenderPerson {
  pos: vec3f, heading: f32,
  phase: f32, info: u32, look: u32, scale: f32,
  prop: vec4f,      // where the ball, mat, blanket or handful of crumbs is; then a seed for its colour plus how far it is turned (0..1)
}
const FLAG_TALKING = 0x10000u;
const FLAG_SELECTED = 0x20000u;
const FLAG_INDOORS = 0x40000u;
const FLAG_TRAVELLING = 0x80000u;
const FLAG_OLD = 0x100000u;
const FLAG_YOUNG = 0x200000u;
const FLAG_BIKE = 0x400000u;
const FLAG_DOG = 0x800000u;
`,uh=`// People: one procedural body, jointed and posed entirely in the vertex shader.

@group(1) @binding(0) var<storage, read> visible: array<RenderPerson>;

override LIST_OFFSET: u32 = 0u;

struct VI { @location(0) pos: vec3f, @location(1) n: vec3f, @location(2) tag_: u32 }
struct VO {
  @builtin(position) clip: vec4f,
  @location(0) world: vec3f,
  @location(1) n: vec3f,
  @location(2) color: vec3f,
  @location(3) @interpolate(flat) glow: vec4f,   // rgb motivation colour, a = indoors
}

struct Bent { p: vec3f, n: vec3f }
/// Swing a limb about a sideways axis through (y, z); positive is forwards.
fn swing(b: Bent, y: f32, z: f32, a: f32) -> Bent {
  let c = cos(a);
  let s = sin(a);
  let q = b.p - vec3f(0.0, y, z);
  return Bent(vec3f(q.x, y + q.y * c + q.z * s, z - q.y * s + q.z * c), vec3f(b.n.x, b.n.y * c + b.n.z * s, -b.n.y * s + b.n.z * c));
}

struct Angles { thighL: f32, shinL: f32, thighR: f32, shinR: f32, armL: f32, foreL: f32, armR: f32, foreR: f32, lean: f32, lift: f32, nod: f32 }

fn blend(a: Angles, b: Angles, k: f32) -> Angles {
  return Angles(mix(a.thighL, b.thighL, k), mix(a.shinL, b.shinL, k), mix(a.thighR, b.thighR, k), mix(a.shinR, b.shinR, k),
    mix(a.armL, b.armL, k), mix(a.foreL, b.foreL, k), mix(a.armR, b.armR, k), mix(a.foreR, b.foreR, k),
    mix(a.lean, b.lean, k), mix(a.lift, b.lift, k), mix(a.nod, b.nod, k));
}
/// Four asanas, held in turn by the whole class together.
fn asana(k: u32) -> Angles {
  switch (k % 4u) {
    case 0u: { return Angles(0.0, 0.0, 0.0, 0.0, 3.0, 0.1, 3.0, 0.1, -0.06, 0.0, -0.2); }      // reaching up
    case 1u: { return Angles(1.05, -1.0, -0.62, -0.05, 1.5, 0.0, -1.5, 0.0, 0.0, -0.21, 0.0); } // warrior
    case 2u: { return Angles(0.0, 0.0, 0.0, 0.0, 1.5, 0.0, 1.5, 0.0, 1.75, 0.0, 0.3); }         // folded forward
    default: { return Angles(0.0, 0.0, 0.95, -2.0, 2.9, 0.25, 2.9, 0.25, 0.0, 0.0, 0.0); }      // tree
  }
}

fn anglesFor(pose: u32, phase: f32, look: u32, talking: bool, reading: bool, feeding: bool, strumming: bool, beat: f32) -> Angles {
  let w = phase * TAU;
  let t = G.time + f32(look & 1023u) * 0.37;
  let breath = sin(t * 1.4) * 0.02;
  var a = Angles(0.0, 0.0, 0.0, 0.0, 0.05 + breath, 0.12, 0.05 - breath, 0.12, 0.0, 0.0, sin(t * 0.6) * 0.08);
  switch (pose) {
    case POSE_WALK: {
      a.thighL = sin(w) * 0.46; a.thighR = -a.thighL;
      a.shinL = -0.10 - 0.75 * max(0.0, cos(w)); a.shinR = -0.10 - 0.75 * max(0.0, -cos(w));
      a.armL = -sin(w) * 0.42; a.armR = -a.armL; a.foreL = 0.22 + 0.15 * max(0.0, a.armL); a.foreR = 0.22 + 0.15 * max(0.0, a.armR);
      a.lean = 0.04; a.lift = -0.025 + 0.025 * cos(w * 2.0);
    }
    case POSE_RUN: {
      a.thighL = 0.25 + sin(w) * 0.85; a.thighR = 0.25 - sin(w) * 0.85;
      a.shinL = -0.35 - 1.35 * max(0.0, cos(w + 0.2)); a.shinR = -0.35 - 1.35 * max(0.0, -cos(w + 0.2));
      a.armL = -sin(w) * 0.8; a.armR = -a.armL; a.foreL = 1.55; a.foreR = 1.55;
      a.lean = 0.16; a.lift = 0.03 + 0.05 * abs(cos(w));
    }
    case POSE_SIT: {
      a.thighL = 1.48; a.thighR = 1.48; a.shinL = -1.45; a.shinR = -1.5; a.lift = -0.43;
      a.armL = 0.55 + breath; a.foreL = 0.85; a.armR = 0.55; a.foreR = 0.85 + 0.35 * max(0.0, sin(t * 0.7)); a.lean = 0.05;
    }
    case POSE_TALK: {
      a.armR = 0.35 + 0.22 * sin(t * 2.3); a.foreR = 1.15 + 0.35 * sin(t * 3.1 + 1.0);
      a.armL = 0.12 + 0.12 * sin(t * 1.7); a.foreL = 0.5 + 0.3 * sin(t * 2.1);
    }
    case POSE_ARGUE: { // leaning in, one finger wagging, the other arm flung out
      a.armR = 1.15 + 0.3 * sin(t * 7.0); a.foreR = 0.75 + 0.45 * sin(t * 7.0 + 0.6);
      a.armL = 0.35 + 0.55 * max(0.0, sin(t * 2.2)); a.foreL = 0.7; a.lean = 0.16 + 0.04 * sin(t * 3.0); a.nod = 0.1 * sin(t * 5.0);
      a.thighL = 0.16; a.thighR = -0.12;
    }
    case POSE_SHOVE: {
      let k = smoothstep(0.55, 0.75, fract(t * 0.55)) * smoothstep(1.0, 0.85, fract(t * 0.55));
      a.armL = 0.8 + 0.75 * k; a.armR = a.armL; a.foreL = 1.5 - 1.4 * k; a.foreR = a.foreL;
      a.lean = 0.08 + 0.28 * k; a.thighL = 0.35; a.shinL = -0.3; a.thighR = -0.3; a.shinR = -0.1; a.lift = -0.05;
    }
    case POSE_FIGHT: { // fists up, swinging in turn
      let l = pow(max(0.0, sin(t * 6.0)), 4.0);
      let r = pow(max(0.0, -sin(t * 6.0 + 0.5)), 4.0);
      a.armL = 0.75 + 0.75 * l; a.foreL = 2.0 - 1.8 * l; a.armR = 0.75 + 0.75 * r; a.foreR = 2.0 - 1.8 * r;
      a.lean = 0.14 + 0.12 * (l + r); a.thighL = 0.4; a.shinL = -0.45; a.thighR = -0.25; a.shinR = -0.35; a.lift = -0.07 + 0.02 * sin(t * 9.0);
    }
    case POSE_DRINK: {
      let sip = smoothstep(0.75, 1.0, sin(t * 0.5));
      a.armR = 0.42 + 0.5 * sip; a.foreR = 1.25 + 0.85 * sip; a.foreL = 0.35; a.nod = -0.15 * sip;
    }
    case POSE_EXERCISE: {
      let k = sin(t * 3.2) * 0.5 + 0.5;
      if ((look & 64u) != 0u) { // squats
        a.thighL = 1.2 * k; a.thighR = a.thighL; a.shinL = -1.5 * k; a.shinR = a.shinL; a.lift = -0.32 * k; a.lean = 0.35 * k; a.armL = 1.4; a.armR = 1.4;
      } else { // curls
        a.foreL = 2.2 * k; a.foreR = 2.2 * (1.0 - k);
      }
    }
    case POSE_CYCLE: {
      a.thighL = 0.95 + 0.38 * sin(w); a.thighR = 0.95 - 0.38 * sin(w);
      a.shinL = -1.0 - 0.42 * cos(w); a.shinR = -1.0 + 0.42 * cos(w);
      a.lift = 0.06; a.lean = 0.3; a.armL = 0.38; a.armR = 0.38; a.foreL = 0.82; a.foreR = 0.82; a.nod = -0.2;
    }
    case POSE_GROUND: {
      a.lift = -0.80;
      if ((look & 256u) != 0u) { a.thighL = 2.1; a.shinL = -1.32; a.thighR = 2.1; a.shinR = -1.32; a.armL = 0.9; a.armR = 0.9; a.foreL = 0.5; a.foreR = 0.5; a.lean = 0.12; }
      else { a.thighL = 1.56; a.thighR = 1.66; a.shinL = 0.0; a.shinR = -0.1; a.armL = -0.45; a.armR = 0.4; a.foreR = 0.9 + 0.3 * max(0.0, sin(t * 0.8)); a.lean = -0.14; }
    }
    case POSE_YOGA: {
      let s = G.time / 7.0;
      a = blend(asana(u32(s)), asana(u32(s) + 1u), smoothstep(0.78, 1.0, fract(s)));
      a.lift += breath * 0.2;
    }
    case POSE_PADDLE: { // \`beat\` is 0 when the ball is hit
      let hit = 1.0 - smoothstep(0.0, 0.28, beat) + smoothstep(0.92, 1.0, beat);
      let back = smoothstep(0.55, 0.85, beat) * (1.0 - smoothstep(0.92, 1.0, beat));
      a.thighL = 0.42; a.shinL = -0.6; a.thighR = 0.18; a.shinR = -0.55; a.lift = -0.09; a.lean = 0.2;
      a.armL = 0.55; a.foreL = 0.95; a.armR = 0.45 + 0.5 * hit - 0.55 * back; a.foreR = 1.25 + 0.35 * hit - 0.2 * back; a.nod = 0.0;
    }
    case POSE_THROW: { // thrown at 0, caught from the other side at 0.71
      let away = 1.0 - smoothstep(0.03, 0.16, beat);
      let reach = smoothstep(0.58, 0.69, beat) * (1.0 - smoothstep(0.76, 0.84, beat));
      let wind = smoothstep(0.84, 0.95, beat) * (1.0 - smoothstep(0.97, 1.0, beat));
      a.armR = 0.3 + 1.15 * away + 1.1 * reach + 0.35 * wind; a.foreR = 0.8 - 0.6 * away - 0.5 * reach + 1.2 * wind;
      a.armL = 0.25 + 1.15 * reach; a.foreL = 0.75 - 0.45 * reach; a.lean = 0.05 + 0.12 * away; a.nod = 0.0;
      a.thighL = 0.22 + 0.2 * away; a.shinL = -0.25; a.thighR = -0.15 - 0.15 * away; a.shinR = -0.15; a.lift = -0.03;
    }
    case POSE_BOWL: { // released at 0.6
      let back = smoothstep(0.3, 0.5, beat) * (1.0 - smoothstep(0.52, 0.6, beat));
      let out = smoothstep(0.54, 0.62, beat) * (1.0 - smoothstep(0.75, 0.95, beat));
      let low = smoothstep(0.25, 0.45, beat) * (1.0 - smoothstep(0.65, 0.85, beat));
      a.armR = 0.15 - 0.95 * back + 1.35 * out; a.foreR = 0.15; a.lean = 0.05 + 0.3 * low;
      a.thighL = 0.6 * low; a.shinL = -0.9 * low; a.thighR = 0.3 * low; a.shinR = -0.8 * low; a.lift = -0.12 * low; a.nod = 0.0;
    }
    case POSE_SUN: {
      a.armL = 0.12; a.armR = 0.12; a.foreL = 0.25; a.foreR = 0.25; a.nod = 0.0;
      if ((look & 256u) != 0u) { a.thighL = 0.85; a.shinL = -1.6; }
    }
    case POSE_CHEER: {
      let hop = abs(sin(t * 5.0));
      a.armL = 2.75 + 0.2 * sin(t * 9.0); a.armR = 2.75 - 0.2 * sin(t * 8.0); a.foreL = 0.25; a.foreR = 0.3; a.lift = 0.05 * hop; a.nod = -0.1;
    }
    case POSE_PHOTO: { a.armL = 1.05; a.armR = 1.05; a.foreL = 1.0; a.foreR = 1.0; a.nod = -0.05; a.lean = -0.04; }
    default: {}
  }
  if (strumming) { a.armL = 0.62; a.foreL = 1.35 + 0.06 * sin(t * 1.9); a.armR = 0.18; a.foreR = 1.35 + 0.16 * sin(t * 10.0); a.nod = 0.16 + 0.05 * sin(t * 5.0); a.lean = 0.03; }
  if (reading && (pose == POSE_SIT || pose == POSE_GROUND)) { a.armL = 0.55; a.armR = 0.55; a.foreL = 1.15; a.foreR = 1.15; a.nod = 0.28; a.lean = 0.0; }
  if (feeding) { // into the bag, then a gentle throw
    let k = fract(t / 2.6);
    let toss = smoothstep(0.45, 0.6, k) * smoothstep(0.95, 0.7, k);
    a.armL = 0.5; a.foreL = 1.2; a.armR = 0.45 + 0.75 * toss; a.foreR = 1.35 - 0.95 * toss; a.nod = 0.22;
  }
  if (talking && pose == POSE_DRINK) { a.foreL = 0.8 + 0.4 * sin(t * 2.6); a.armL = 0.25; }
  return a;
}

fn hexish(c: vec3f) -> vec3f { return c * c; }
fn skinTone(look: u32) -> vec3f {
  return hexish(array<vec3f, 8>(vec3f(0.96, 0.82, 0.73), vec3f(0.92, 0.75, 0.63), vec3f(0.85, 0.66, 0.52), vec3f(0.78, 0.58, 0.44),
    vec3f(0.66, 0.47, 0.35), vec3f(0.53, 0.37, 0.28), vec3f(0.42, 0.29, 0.23), vec3f(0.94, 0.79, 0.68))[(look >> 3u) & 7u]);
}
fn hairTone(look: u32) -> vec3f {
  return hexish(array<vec3f, 8>(vec3f(0.12, 0.10, 0.10), vec3f(0.20, 0.14, 0.11), vec3f(0.34, 0.22, 0.15), vec3f(0.48, 0.32, 0.19),
    vec3f(0.80, 0.63, 0.40), vec3f(0.60, 0.27, 0.15), vec3f(0.16, 0.12, 0.11), vec3f(0.26, 0.18, 0.14))[(look >> 6u) & 7u]);
}
fn cloth(k: u32) -> vec3f {
  return hexish(array<vec3f, 16>(vec3f(0.90, 0.88, 0.82), vec3f(0.18, 0.24, 0.36), vec3f(0.74, 0.27, 0.22), vec3f(0.24, 0.42, 0.40),
    vec3f(0.86, 0.66, 0.26), vec3f(0.42, 0.50, 0.60), vec3f(0.17, 0.17, 0.19), vec3f(0.55, 0.60, 0.42), vec3f(0.80, 0.52, 0.44),
    vec3f(0.60, 0.72, 0.80), vec3f(0.44, 0.24, 0.34), vec3f(0.93, 0.80, 0.70), vec3f(0.34, 0.36, 0.30), vec3f(0.85, 0.43, 0.20),
    vec3f(0.70, 0.70, 0.72), vec3f(0.30, 0.34, 0.55))[k & 15u]);
}
fn trouser(k: u32) -> vec3f {
  return hexish(array<vec3f, 8>(vec3f(0.17, 0.22, 0.34), vec3f(0.14, 0.14, 0.16), vec3f(0.30, 0.36, 0.48), vec3f(0.52, 0.45, 0.36),
    vec3f(0.24, 0.24, 0.26), vec3f(0.38, 0.34, 0.28), vec3f(0.20, 0.27, 0.42), vec3f(0.62, 0.60, 0.56))[k & 7u]);
}

struct Posed { world: vec3f, n: vec3f, color: vec3f }

fn poseVertex(v: VI, r: RenderPerson) -> Posed {
  let joint = v.tag_ & 255u;
  let mat_ = v.tag_ >> 8u;
  let pose = (r.info >> 8u) & 255u;
  let act = r.info & 255u;
  let look = r.look;

  // Balls, mats, blankets and the frisbee are where they are, whoever is using them.
  if (joint == 16u || joint == 17u || joint == 24u || joint == 27u) {
    var size = vec3f(0.0);
    var color = vec3f(0.85);
    if (joint == 16u && (act == ACT_BALL || act == ACT_MATCH) && r.prop.y > 0.0) { size = vec3f(1.0); }
    if (joint == 16u && act == ACT_TABLE_TENNIS && r.prop.y > 0.0) { size = vec3f(0.24); color = vec3f(0.95, 0.42, 0.08); }
    if (joint == 16u && act == ACT_BOULES && r.prop.y > 0.0) { size = vec3f(0.42); color = vec3f(0.30, 0.32, 0.35) * (0.6 + 0.8 * hash01(look)); }
    if (joint == 27u && act == ACT_FRISBEE && r.prop.y > 0.0) { size = vec3f(1.0); color = hexish(array<vec3f, 4>(vec3f(0.95, 0.35, 0.20), vec3f(0.95, 0.85, 0.25), vec3f(0.30, 0.65, 0.95), vec3f(0.95, 0.95, 0.92))[look & 3u]); }
    if (joint == 17u && act == ACT_PARK && pose == POSE_SUN) { size = vec3f(0.42, 1.0, 0.98); color = mix(cloth(u32(r.prop.w) * 3u + 2u), vec3f(0.8), select(0.0, 0.6, fract(v.pos.z * 3.0) > 0.5)); }
    if (joint == 17u && act == ACT_YOGA && pose == POSE_YOGA) { size = vec3f(0.36, 1.0, 0.95); color = cloth(u32(r.prop.w) * 5u + 3u); }
    if (joint == 17u && act == ACT_PICNIC && pose == POSE_GROUND) {
      size = vec3f(1.2, 1.0, 1.2);
      let check = (fract(v.pos.x * 1.5) > 0.5) != (fract(v.pos.z * 1.5) > 0.5);
      color = mix(cloth(u32(r.prop.w) * 3u + 2u), vec3f(0.75), select(0.0, 0.25, check));
    }
    if (joint == 24u && act == ACT_FEED && r.prop.y > 0.0) { size = vec3f(1.0); color = vec3f(0.72, 0.52, 0.28); }
    let turn = fract(r.prop.w) * TAU;
    let q = v.pos * size;
    let at = r.prop.xyz + vec3f(q.x * cos(turn) - q.z * sin(turn), q.y, q.x * sin(turn) + q.z * cos(turn));
    return Posed(select(r.pos, at, size.x > 0.0), v.n, color);
  }
  let a = anglesFor(pose, r.phase, look, (r.info & FLAG_TALKING) != 0u, act == ACT_READ || act == ACT_LIBRARY, act == ACT_FEED && r.prop.y > 0.0, (act == ACT_MUSIC || act == ACT_CONCERT) && r.prop.y > 0.0, r.prop.w);
  let seated = pose == POSE_SIT;
  let lying = pose == POSE_LIE;
  let sunning = pose == POSE_SUN;
  let skirt = (look & 0x600u) == 0x600u && pose != POSE_RUN && !seated && !lying && pose != POSE_EXERCISE && pose != POSE_CYCLE && pose != POSE_GROUND && pose != POSE_YOGA && !sunning && pose != POSE_PADDLE;

  var hidden = false;
  switch (joint) {
    case 10u: { hidden = !seated || act == ACT_PARK || act == ACT_READ || act == ACT_FEED || act == ACT_MATCH || act == ACT_CINEMA || act == ACT_CONCERT; } // benches are part of the park
    case 11u: { hidden = !(pose == POSE_DRINK || (seated && (act == ACT_CAFE || act == ACT_RESTAURANT))); }
    case 12u: { hidden = (look & 0x3000u) > 0x1000u; }
    case 13u: { hidden = !skirt; }
    case 14u: { hidden = !((r.info & FLAG_TRAVELLING) != 0u && act == ACT_WORK && ((look & 0xc000u) != 0u || (r.info & FLAG_YOUNG) != 0u)); }
    case 15u: { hidden = !lying; }
    case 18u: { hidden = (r.info & FLAG_BIKE) == 0u; }
    case 19u, 20u, 21u, 23u: { hidden = (r.info & FLAG_DOG) == 0u; }
    case 22u: { hidden = !((act == ACT_READ || act == ACT_LIBRARY) && (seated || pose == POSE_GROUND)); }
    case 25u: { hidden = !(act == ACT_FEED && r.prop.y > 0.0); }
    case 26u: { hidden = !(act == ACT_TABLE_TENNIS && pose == POSE_PADDLE); }
    case 28u: { hidden = !((act == ACT_MUSIC || act == ACT_CONCERT) && r.prop.y > 0.0); }
    default: {}
  }
  if (hidden) { return Posed(r.pos, vec3f(0.0, 1.0, 0.0), vec3f(0.0)); }

  var b = Bent(v.pos, v.n);
  let still = joint == 10u || joint == 15u || (joint >= 18u && joint != 22u && joint != 25u && joint != 26u && joint != 28u); // things that come along
  switch (joint) {
    case 1u, 12u: { b = swing(b, 1.5, 0.0, -a.nod); }
    case 2u: { b = swing(b, 1.38, 0.0, a.armL); }
    case 3u, 25u: { b = swing(swing(b, 1.14, 0.0, a.foreL), 1.38, 0.0, a.armL); }
    case 4u: { b = swing(b, 1.38, 0.0, a.armR); }
    case 5u, 11u, 26u: { b = swing(swing(b, 1.14, 0.0, a.foreR), 1.38, 0.0, a.armR); }
    case 6u: { b = swing(b, 0.92, 0.0, a.thighL); }
    case 7u: { b = swing(swing(b, 0.5, 0.0, a.shinL), 0.92, 0.0, a.thighL); }
    case 8u: { b = swing(b, 0.92, 0.0, a.thighR); }
    case 9u: { b = swing(swing(b, 0.5, 0.0, a.shinR), 0.92, 0.0, a.thighR); }
    case 18u: { if (pose != POSE_CYCLE) { b.p.x += 0.42; } } // wheeled alongside
    case 19u, 20u, 21u: { // dogs come in all sizes
      if (joint == 20u) { b = swing(b, 0.34, 0.93, sin(r.phase * TAU * 2.0) * 0.55 * f32(pose == POSE_WALK)); }
      if (joint == 21u) { b = swing(b, 0.34, 0.57, -sin(r.phase * TAU * 2.0) * 0.55 * f32(pose == POSE_WALK)); }
      let size = 0.62 + 0.6 * f32((look >> 12u) & 7u) / 7.0;
      b.p = vec3f(0.55, 0.0, 0.75) + (b.p - vec3f(0.55, 0.0, 0.75)) * size;
    }
    default: {}
  }
  if (joint <= 5u || joint == 11u || joint == 12u || joint == 14u || joint == 22u || joint == 25u || joint == 26u || joint == 28u) { b = swing(b, 0.92, 0.0, -a.lean); }
  if (!still) {
    b.p.y += a.lift;
    // Build: shoulders and girth vary a little from person to person.
    let girth = 0.92 + 0.22 * f32((look >> 16u) & 15u) / 15.0;
    b.p.x *= girth;
    if (joint == 0u) { b.p.z *= girth; }
  }
  if (lying && !still) { // tip backwards onto the mattress
    b = Bent(vec3f(b.p.x, b.p.z + 0.56, b.p.y - 0.88), vec3f(b.n.x, b.n.z, b.n.y));
  }
  if (sunning) { b = Bent(vec3f(b.p.x, b.p.z + 0.15, b.p.y - 0.88), vec3f(b.n.x, b.n.z, b.n.y)); }
  let s = select(r.scale, max(r.scale, 0.95), still);
  let c = cos(r.heading);
  let sn = sin(r.heading);
  let q = b.p * s;
  var o: Posed;
  o.world = r.pos + vec3f(q.x * c + q.z * sn, q.y, -q.x * sn + q.z * c);
  o.n = vec3f(b.n.x * c + b.n.z * sn, b.n.y, -b.n.x * sn + b.n.z * c);

  switch (mat_) {
    case 0u: { o.color = skinTone(look); }
    case 1u: {
      o.color = cloth(look >> 20u);
      if (act == ACT_JOG || act == ACT_GYM || act == ACT_CYCLE || act == ACT_YOGA || act == ACT_BALL || act == ACT_WORKOUT || (act == ACT_MATCH && pose != POSE_SIT && pose != POSE_CHEER)) { o.color = hexish(array<vec3f, 4>(vec3f(0.95, 0.45, 0.25), vec3f(0.30, 0.75, 0.65), vec3f(0.95, 0.85, 0.30), vec3f(0.35, 0.50, 0.90))[(look >> 20u) & 3u]); }
      if (lying) { o.color = cloth(look >> 24u) * 0.6 + 0.25; }
    }
    case 2u: { o.color = select(trouser(look >> 24u), cloth(look >> 24u), joint == 13u); if (skirt && joint != 13u) { o.color = skinTone(look); } if (lying) { o.color = cloth(look >> 24u) * 0.6 + 0.25; } }
    case 3u: { o.color = select(hairTone(look), vec3f(0.55, 0.54, 0.52), (r.info & FLAG_OLD) != 0u); }
    case 4u: { o.color = select(vec3f(0.03, 0.03, 0.035), vec3f(0.62), (look & 0x4000000u) != 0u); }
    case 5u: { o.color = select(vec3f(0.24, 0.14, 0.08), vec3f(0.02, 0.015, 0.012), joint == 1u); }
    case 6u: { o.color = select(vec3f(0.85, 0.83, 0.78), vec3f(0.85, 0.52, 0.12), act == ACT_BAR || act == ACT_PARTY); }
    case 7u: { o.color = cloth(look >> 28u) * 0.8; }
    case 9u: { o.color = cloth(look >> 28u); }
    case 10u: { o.color = vec3f(0.025); }
    case 13u: { o.color = hexish(array<vec3f, 8>(vec3f(0.80, 0.62, 0.38), vec3f(0.16, 0.13, 0.12), vec3f(0.42, 0.26, 0.16), vec3f(0.88, 0.84, 0.76),
      vec3f(0.55, 0.36, 0.20), vec3f(0.36, 0.34, 0.33), vec3f(0.70, 0.46, 0.26), vec3f(0.22, 0.18, 0.16))[(look >> 6u) & 7u]); }
    case 14u: { o.color = vec3f(0.80, 0.77, 0.70); }
    case 15u: { o.color = vec3f(0.62, 0.05, 0.04); }
    case 16u: { o.color = vec3f(0.52, 0.26, 0.09); }
    default: { o.color = mix(vec3f(0.72, 0.70, 0.66), cloth(look >> 24u), 0.35); }
  }
  return o;
}

@vertex fn vs(v: VI, @builtin(instance_index) ii: u32) -> VO {
  let r = visible[LIST_OFFSET + ii];
  let p = poseVertex(v, r);
  let act = r.info & 255u;
  var o: VO;
  o.world = p.world;
  o.n = p.n;
  o.color = p.color;
  o.clip = G.viewProj * vec4f(p.world, 1.0);
  var k = 0.0;
  let d = distance(r.pos, G.camPos);
  if (G.colorBy == 0u) { k = smoothstep(130.0, 320.0, d); }
  if (G.colorBy == 2u || G.mode == 1u) { k = 1.0; }
  if ((r.info & FLAG_SELECTED) != 0u) { k = max(k, 0.0); }
  o.color = mix(o.color, ACTIVITY_COLOR[act], k * 0.92);
  o.glow = vec4f(ACTIVITY_COLOR[act] * k * select(mix(0.10, 0.34, G.night), 1.15, G.mode == 1u), select(0.0, 1.0, (r.info & FLAG_INDOORS) != 0u));
  return o;
}

@fragment fn fs(v: VO) -> @location(0) vec4f {
  let n = normalize(v.n);
  var c = lit(v.color, n, v.world, 1.0);
  c += v.color * v.glow.a * vec3f(1.0, 0.75, 0.50) * mix(0.35, 0.62, G.lamps) * (0.7 + 0.3 * n.y);
  // Warm lamp light picks people out from the dark street.
  c += v.color * (1.0 - v.glow.a) * vec3f(1.0, 0.66, 0.38) * 0.24 * G.lamps * (0.6 + 0.4 * n.y);
  c += v.glow.rgb;
  return vec4f(haze(c, v.world), 1.0);
}

@vertex fn vsShadow(v: VI, @builtin(instance_index) ii: u32) -> @builtin(position) vec4f {
  return C.viewProj * vec4f(poseVertex(v, visible[LIST_OFFSET + ii]).world, 1.0);
}
`,dh=`@group(0) @binding(0) var src: texture_2d<f32>;
@group(0) @binding(1) var samp: sampler;
@group(0) @binding(2) var bloomTex: texture_2d<f32>;
@group(0) @binding(3) var<uniform> U: vec4f; // exposure, bloom, vignette, time

struct VO { @builtin(position) pos: vec4f, @location(0) uv: vec2f }
@vertex fn vs(@builtin(vertex_index) i: u32) -> VO {
  let p = vec2f(f32((i << 1u) & 2u), f32(i & 2u));
  return VO(vec4f(p * vec2f(2.0, -2.0) + vec2f(-1.0, 1.0), 0.0, 1.0), p);
}

@fragment fn fsDown(v: VO) -> @location(0) vec4f {
  let t = 1.0 / vec2f(textureDimensions(src));
  var c = textureSampleLevel(src, samp, v.uv, 0.0).rgb * 4.0;
  c += textureSampleLevel(src, samp, v.uv + t * vec2f(1.0, 1.0), 0.0).rgb;
  c += textureSampleLevel(src, samp, v.uv + t * vec2f(-1.0, 1.0), 0.0).rgb;
  c += textureSampleLevel(src, samp, v.uv + t * vec2f(1.0, -1.0), 0.0).rgb;
  c += textureSampleLevel(src, samp, v.uv + t * vec2f(-1.0, -1.0), 0.0).rgb;
  return vec4f(min(c / 8.0, vec3f(24.0)), 1.0);
}
@fragment fn fsUp(v: VO) -> @location(0) vec4f {
  let t = 1.0 / vec2f(textureDimensions(src));
  var c = vec3f(0.0);
  for (var y = -1; y <= 1; y++) {
    for (var x = -1; x <= 1; x++) {
      c += textureSampleLevel(src, samp, v.uv + t * vec2f(f32(x), f32(y)), 0.0).rgb * f32((2 - abs(x)) * (2 - abs(y)));
    }
  }
  return vec4f(c / 16.0, 1.0);
}

fn aces(x: vec3f) -> vec3f { return saturate((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14)); }

@fragment fn fsFinal(v: VO) -> @location(0) vec4f {
  let bloom = textureSampleLevel(bloomTex, samp, v.uv, 0.0).rgb;
  var c = mix(textureSampleLevel(src, samp, v.uv, 0.0).rgb, bloom, U.y) * U.x;
  let q = v.uv - 0.5;
  c *= 1.0 - dot(q, q) * U.z;
  c = aces(c);
  c = pow(c, vec3f(1.0 / 2.2));
  let n = fract(sin(dot(v.pos.xy + U.w, vec2f(12.9898, 78.233))) * 43758.5453);
  return vec4f(c + (n - 0.5) / 255.0, 1.0);
}
`,eg=`@group(0) @binding(0) var<uniform> G: Globals;
@group(0) @binding(1) var shadowMap: texture_depth_2d_array;
@group(0) @binding(2) var shadowSampler: sampler_comparison;
@group(0) @binding(3) var linearSampler: sampler;
@group(0) @binding(4) var signAtlas: texture_2d<f32>;
@group(0) @binding(5) var iconAtlas: texture_2d<f32>;

fn vnoise(p: vec2f) -> f32 {
  let i = floor(p);
  let f = fract(p);
  let u = f * f * (3.0 - 2.0 * f);
  let a = vec2u(vec2i(i) + 32768);
  let h00 = hash2(a.x, a.y);
  let h10 = hash2(a.x + 1u, a.y);
  let h01 = hash2(a.x, a.y + 1u);
  let h11 = hash2(a.x + 1u, a.y + 1u);
  return mix(mix(h00, h10, u.x), mix(h01, h11, u.x), u.y);
}
fn fbm(p: vec2f) -> f32 { return vnoise(p) * 0.55 + vnoise(p * 2.13 + 7.7) * 0.28 + vnoise(p * 4.41 + 3.1) * 0.17; }

fn skyBase(dir: vec3f) -> vec3f {
  let h = max(dir.y, 0.0);
  var c = mix(G.skyHorizon, G.skyTop, 1.0 - pow(1.0 - h, 3.5));
  let s = max(dot(dir, G.sunDir), 0.0);
  c += G.sunColor * (0.05 * pow(s, 8.0) + 0.10 * pow(s, 64.0)) * (1.0 - G.night);
  return c;
}

fn sampleShadow(pos: vec3f, n: vec3f) -> f32 {
  let d = distance(pos, G.camPos);
  if (d > G.splits.z) { return 1.0; }
  var k = 0u;
  if (d > G.splits.x) { k = 1u; }
  if (d > G.splits.y) { k = 2u; }
  let m = G.shadow[k];
  let bias = 2.4 / 1024.0 / length(vec3f(m[0].x, m[1].x, m[2].x)) + 0.01; // a couple of texels
  let q = m * vec4f(pos + n * bias, 1.0);
  let uv = q.xy * vec2f(0.5, -0.5) + 0.5;
  if (any(uv < vec2f(0.001)) || any(uv > vec2f(0.999))) { return 1.0; }
  var s = 0.0;
  let texel = 1.0 / 2048.0;
  for (var y = -1; y <= 1; y++) {
    for (var x = -1; x <= 1; x++) {
      s += textureSampleCompareLevel(shadowMap, shadowSampler, uv + vec2f(f32(x), f32(y)) * texel, k, q.z);
    }
  }
  return s / 9.0;
}

/// Sun with shadows, sky and bounce light, street-lamp glow, then haze.
fn lit(albedo: vec3f, n: vec3f, pos: vec3f, sunMask: f32) -> vec3f {
  let sun = max(dot(n, G.sunDir), 0.0);
  var shadow = 1.0;
  if (sun > 0.0 && sunMask > 0.0) { shadow = sampleShadow(pos, n); }
  let hemi = mix(G.ambGround, G.ambSky, n.y * 0.5 + 0.5);
  // Streets are narrow: light thins out towards the ground.
  let well = mix(0.72, 1.0, saturate(pos.y / 14.0 + select(0.0, 0.35, n.y > 0.5)));
  let lamp = vec3f(1.0, 0.62, 0.30) * 0.16 * G.lamps * exp(-max(pos.y - 3.0, 0.0) * 0.28);
  return albedo * (G.sunColor * sun * shadow * sunMask + hemi * well + lamp);
}

fn haze(c: vec3f, pos: vec3f) -> vec3f {
  let v = pos - G.camPos;
  let d = length(v);
  let a = 1.0 - exp(-max(d - 60.0, 0.0) * G.fog);
  let dir = normalize(vec3f(v.x, max(v.y, 0.0) + 0.03 * d, v.z));
  return mix(c, skyBase(dir), a * 0.92);
}

/// Warm light of an occupied room.
fn roomLight(kind: u32) -> vec3f {
  if (kind == KIND_BAR) { return vec3f(1.0, 0.52, 0.26) * 0.85; }
  if (kind == KIND_CINEMA) { return vec3f(0.55, 0.42, 0.60) * 0.30; }
  if (kind == KIND_CONCERT_HALL) { return vec3f(0.95, 0.50, 0.42) * 0.45; }
  if (kind == KIND_MUSEUM) { return vec3f(0.98, 0.94, 0.86) * 1.05; }
  if (kind == KIND_GYM || kind == KIND_SHOP) { return vec3f(0.95, 0.92, 0.82) * 1.0; }
  return vec3f(1.0, 0.74, 0.46) * 0.95;
}

// Depth-only passes for the sun use this in place of the camera matrix.
struct Cascade { viewProj: mat4x4f }
@group(2) @binding(0) var<uniform> C: Cascade;
`,tg=`struct VO { @builtin(position) pos: vec4f, @location(0) ndc: vec2f }

@vertex fn vs(@builtin(vertex_index) i: u32) -> VO {
  let p = vec2f(f32((i << 1u) & 2u), f32(i & 2u)) * 2.0 - 1.0;
  return VO(vec4f(p, 0.0, 1.0), p);
}

@fragment fn fs(v: VO) -> @location(0) vec4f {
  let dir = normalize(G.camFwd + G.camRight * v.ndc.x * G.tanX + G.camUp * v.ndc.y * G.tanY);
  var c = skyBase(dir);
  if (dir.y > 0.0) {
    // Stars, thinning towards the horizon.
    let sp = dir.xz / (dir.y + 0.35) * 210.0;
    let id = vec2u(vec2i(floor(sp)) + 65536);
    let r = hash2(id.x, id.y);
    let d = length(fract(sp) - 0.5);
    c += vec3f(0.9, 0.95, 1.0) * step(0.986, r) * smoothstep(0.32, 0.05, d) * G.night * smoothstep(0.03, 0.4, dir.y) * 0.8;
    // High thin cloud.
    let q = dir.xz / (dir.y + 0.12) * 1.5 + vec2f(G.tod * 0.22, 0.0);
    let cloud = smoothstep(0.48, 0.85, fbm(q) + 0.12 * vnoise(q * 9.0)) * smoothstep(0.02, 0.3, dir.y);
    let glow = pow(max(dot(dir, G.sunDir), 0.0), 6.0);
    let lightC = G.ambSky * 1.4 + G.sunColor * (0.16 + 0.3 * glow);
    c = mix(c, lightC, cloud * 0.62);
  }
  let s = dot(dir, G.sunDir);
  c += G.sunColor * smoothstep(0.99985, 0.99995, s) * mix(14.0, 1.6, G.night);
  return vec4f(c, 1.0);
}
`,ng=`@group(1) @binding(0) var<storage, read> trees: array<vec4f>;
@group(1) @binding(1) var<storage, read> treeList: array<u32>;

override LIST_OFFSET: u32 = 0u;

struct VI { @location(0) pos: vec3f, @location(1) n: vec3f, @location(2) tag_: u32 }
struct VO { @builtin(position) clip: vec4f, @location(0) world: vec3f, @location(1) n: vec3f, @location(2) color: vec3f }

fn treeVertex(v: VI, t: vec4f, time: f32) -> vec3f {
  let a = t.w * 6.283;
  let c = cos(a);
  let s = sin(a);
  var p = v.pos;
  let leaf = f32(v.tag_ & 1u);
  // Lumpy crowns that sway a little.
  p += v.n * leaf * 0.22 * sin(p.x * 5.1 + t.w * 40.0) * sin(p.y * 4.3) * sin(p.z * 4.7 + t.w * 17.0) * 2.0;
  p.x += leaf * sin(time * 0.9 + t.w * 30.0) * 0.012 * p.y;
  return vec3f(t.x, 0.0, t.y) + vec3f(p.x * c + p.z * s, p.y * (0.88 + 0.3 * fract(t.w * 7.0)), -p.x * s + p.z * c) * t.z;
}

@vertex fn vs(v: VI, @builtin(instance_index) ii: u32) -> VO {
  let t = trees[treeList[LIST_OFFSET + ii]];
  let a = t.w * 6.283;
  var o: VO;
  o.world = treeVertex(v, t, G.time);
  o.n = vec3f(v.n.x * cos(a) + v.n.z * sin(a), v.n.y, -v.n.x * sin(a) + v.n.z * cos(a));
  let h = fract(t.w * 13.7);
  let leaf = mix(vec3f(0.13, 0.25, 0.06), vec3f(0.30, 0.33, 0.08), h * h);
  o.color = select(vec3f(0.17, 0.12, 0.08), leaf * (0.62 + 0.10 * v.pos.y), (v.tag_ & 1u) == 1u);
  o.clip = G.viewProj * vec4f(o.world, 1.0);
  return o;
}

@fragment fn fs(v: VO) -> @location(0) vec4f {
  let n = normalize(v.n);
  var c = lit(v.color, n, v.world, 1.0);
  c += v.color * G.sunColor * pow(max(dot(normalize(v.world - G.camPos), G.sunDir), 0.0), 3.0) * 0.18;
  return vec4f(haze(c, v.world), 1.0);
}

@vertex fn vsShadow(v: VI, @builtin(instance_index) ii: u32) -> @builtin(position) vec4f {
  return C.viewProj * vec4f(treeVertex(v, trees[treeList[LIST_OFFSET + ii]], G.time), 1.0);
}
`,rg={SOLID:0,XRAY:1,CUTAWAY:2},ig=`rgba16float`,ag=`depth32float`,og=4,sg=2048,cg=480,lg=4096,ug=5,dg=0xffffffff,e_=class{gpu;canvas;context;globals;globalData=new ArrayBuffer(cg);cascades=[];cascadeGroups=[];shadowViews=[];mainGroup;shadowMainGroup;args;argsReset;cull=[];ground;patches;patchCount;buildings;details;peopleGroup;treeGroup;fxGroup;poolCount;people;props;trees;animals;animalArgs;animalReset;animalGroup;route;routeCount=0;postUniform;postLayout;linear;pipe={};targets;width=0;height=0;maxPixelRatio=1.5;constructor(e,t,n,r,i,a){this.gpu=e,this.canvas=t;let{device:o}=e,c=28672+s;this.context=t.getContext(`webgpu`),this.context.configure({device:o,format:e.format,alphaMode:`opaque`});let l=GPUBufferUsage.STORAGE,u=GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST;this.globals=o.createBuffer({label:`globals`,size:cg,usage:u}),this.postUniform=o.createBuffer({label:`post`,size:16,usage:u}),this.linear=o.createSampler({magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`,maxAnisotropy:8});let d=o.createSampler({compare:`less`,magFilter:`linear`,minFilter:`linear`}),p=o.createTexture({size:[sg,sg,3],format:ag,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),m=GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,h=GPUShaderStage.FRAGMENT,g=e=>o.createBindGroupLayout({entries:Array.from({length:e},(e,t)=>({binding:t,visibility:m,buffer:{type:`read-only-storage`}}))}),_=o.createBindGroupLayout({entries:[{binding:0,visibility:m,buffer:{type:`uniform`}},{binding:1,visibility:h,texture:{sampleType:`depth`,viewDimension:`2d-array`}},{binding:2,visibility:h,sampler:{type:`comparison`}},{binding:3,visibility:h,sampler:{}},{binding:4,visibility:h,texture:{}},{binding:5,visibility:h,texture:{}}]}),v=o.createBindGroupLayout({entries:[{binding:0,visibility:m,buffer:{type:`uniform`}}]}),[y,b,x,S]=[g(1),g(2),g(3),g(6)],C=(e,t)=>o.createBindGroup({layout:e,entries:t.map((e,t)=>({binding:t,resource:{buffer:e}}))});this.mainGroup=o.createBindGroup({layout:_,entries:[{binding:0,resource:{buffer:this.globals}},{binding:1,resource:p.createView({dimension:`2d-array`})},{binding:2,resource:d},{binding:3,resource:this.linear},{binding:4,resource:lm(o).createView()},{binding:5,resource:um(o).createView()}]}),this.shadowMainGroup=C(v,[this.globals]);for(let e=0;e<3;e++)this.cascades.push(o.createBuffer({size:64,usage:u})),this.cascadeGroups.push(C(v,[this.cascades[e]])),this.shadowViews.push(p.createView({dimension:`2d`,baseArrayLayer:e,arrayLayerCount:1}));let w=(e,t)=>({group:C(x,[ru(o,e,t.data(),l),r.places,r.placeStats]),batches:new eh(t.data(),t.count)});this.ground=w(`ground`,a.ground),this.patches=ru(o,`patches`,a.patches.data(),GPUBufferUsage.VERTEX),this.patchCount=a.patches.count,this.buildings=w(`buildings`,a.buildings),this.details=w(`details`,a.details);let T=e=>({vertices:ru(o,`mesh`,e.vertices,GPUBufferUsage.VERTEX),indices:ru(o,`indices`,e.indices,GPUBufferUsage.INDEX),count:e.indices.length});this.people=[T(tm(0)),T(tm(1)),T(tm(2))],this.props=[T(em(0)),T(em(1)),T(em(2))],this.trees=[T(nm(!1)),T(nm(!0))];let E=o.createBuffer({label:`visible`,size:c*2*48,usage:l}),D=ru(o,`trees`,a.trees,l),O=a.trees.length/4,k=o.createBuffer({label:`treeList`,size:O*12,usage:l}),A=ru(o,`pools`,a.pools,l);this.poolCount=a.pools.length/4,this.route=o.createBuffer({label:`route`,size:49152,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}),this.peopleGroup=C(y,[E]),this.treeGroup=C(b,[D,k]),this.fxGroup=C(S,[A,r.placeStats,r.people,E,r.places,i.animals]),this.argsReset=new Uint32Array(60);let[j,M,N]=this.people,[P,F]=this.trees,[I,ee,te]=this.props;[j,M,N,M,null,P,F,F,I,ee,te,ee].forEach((e,t)=>{this.argsReset[t*5]=e?e.count:6}),this.args=o.createBuffer({label:`args`,size:240,usage:l|GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_DST});let L=nu(o,`cull`,cp,lh,oh),R=o.createBindGroupLayout({entries:[`uniform`,`read-only-storage`,`read-only-storage`,`read-only-storage`,`storage`,`storage`,`read-only-storage`,`storage`].map((e,t)=>({binding:t,visibility:GPUShaderStage.COMPUTE,buffer:{type:e}}))}),ne=C(R,[this.globals,r.people,r.profiles,r.places,E,this.args,D,k]),z=o.createPipelineLayout({bindGroupLayouts:[R]});for(let[e,t]of[[`cullPeople`,Math.ceil(s/64)],[`cullTrees`,Math.ceil(O/64)],[`finish`,1]])this.cull.push({pipeline:o.createComputePipeline({layout:z,compute:{module:L,entryPoint:e}}),group:ne,count:t});let B=sm();this.animals=T(B.mesh),this.animalReset=B.args,this.animalArgs=o.createBuffer({label:`animalArgs`,size:B.args.byteLength,usage:l|GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_DST});let re=o.createBuffer({label:`animalList`,size:Math.max(1,f)*2*4,usage:l});this.animalGroup=C(b,[i.animals,re]);let V=o.createBindGroupLayout({entries:[`uniform`,`read-only-storage`,`storage`,`storage`].map((e,t)=>({binding:t,visibility:GPUShaderStage.COMPUTE,buffer:{type:e}}))});this.cull.push({pipeline:o.createComputePipeline({layout:o.createPipelineLayout({bindGroupLayouts:[V]}),compute:{module:nu(o,`cullAnimals`,cp,lp,lh,sh),entryPoint:`main`}}),group:C(V,[this.globals,i.animals,re,this.animalArgs]),count:Math.max(1,Math.ceil(f/64))});let H=(e,t)=>nu(o,e,cp,lh,eg,t),U={animals:H(`drawAnimals`,`${lp}
${ih}`),sky:H(`sky`,tg),box:H(`box`,ah),people:H(`people`,uh),tree:H(`tree`,ng),fx:H(`fx`,`${lp}
${ch}`)},W={arrayStride:28,attributes:[{shaderLocation:0,offset:0,format:`float32x3`},{shaderLocation:1,offset:12,format:`float32x3`},{shaderLocation:2,offset:24,format:`uint32`}]},G={color:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`},alpha:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`}},ie={color:{srcFactor:`src-alpha`,dstFactor:`one-minus-src-alpha`},alpha:{srcFactor:`one`,dstFactor:`one`}},K=(e,t)=>{this.pipe[e]=o.createRenderPipeline({label:e,layout:o.createPipelineLayout({bindGroupLayouts:t.group?[_,t.group]:[_]}),vertex:{module:t.module,entryPoint:t.vs,buffers:t.buffers??[],constants:t.constants},fragment:{module:t.module,entryPoint:t.fs,targets:[{format:ig,blend:t.blend}],constants:t.constants},primitive:{topology:`triangle-list`,cullMode:t.cull??`none`},depthStencil:{format:ag,depthWriteEnabled:t.write??!0,depthCompare:t.compare??`greater`},multisample:{count:og}})},ae=(e,t,n,r,i,a)=>{this.pipe[e]=o.createRenderPipeline({label:e,layout:o.createPipelineLayout({bindGroupLayouts:[v,n,v]}),vertex:{module:t,entryPoint:`vsShadow`,buffers:r,constants:i},fragment:a?{module:t,entryPoint:a,targets:[]}:void 0,primitive:{topology:`triangle-list`},depthStencil:{format:ag,depthWriteEnabled:!0,depthCompare:`less`,depthBias:2,depthBiasSlopeScale:2}})};K(`sky`,{module:U.sky,vs:`vs`,fs:`fs`,write:!1,compare:`greater-equal`});for(let[e,t]of[[``,0],[`Cut`,1]])K(`box${e}`,{module:U.box,vs:`vs`,fs:`fs`,group:x,constants:{SECTIONED:t}}),K(`patch${e}`,{module:U.box,vs:`vsPatch`,fs:`fs`,group:x,buffers:[W],constants:{SECTIONED:t}});K(`ghost`,{module:U.box,vs:`vs`,fs:`fsGhost`,group:x,blend:ie,write:!1}),[0,lg,28672].forEach((e,t)=>{for(let[n,r]of[[`people`,0],[`props`,c]])K(`${n}${t}`,{module:U.people,vs:`vs`,fs:`fs`,group:y,buffers:[W],constants:{LIST_OFFSET:r+e}})}),[0,O].forEach((e,t)=>K(`tree${t}`,{module:U.tree,vs:`vs`,fs:`fs`,group:b,buffers:[W],constants:{LIST_OFFSET:e}})),K(`animals`,{module:U.animals,vs:`vs`,fs:`fs`,group:b,buffers:[W]}),K(`slab`,{module:U.fx,vs:`vsSlab`,fs:`fsSlab`,group:S}),K(`pool`,{module:U.fx,vs:`vsPool`,fs:`fsPool`,group:S,blend:{color:{srcFactor:`one`,dstFactor:`one`},alpha:{srcFactor:`zero`,dstFactor:`one`}},write:!1}),K(`mark`,{module:U.fx,vs:`vsMark`,fs:`fsMark`,group:S,blend:G,write:!1,compare:`always`}),K(`bubble`,{module:U.fx,vs:`vsBubble`,fs:`fsBubble`,group:S,blend:G,write:!1}),K(`route`,{module:U.fx,vs:`vsRoute`,fs:`fsRoute`,group:S,blend:G,write:!1,buffers:[{arrayStride:16,attributes:[{shaderLocation:0,offset:0,format:`float32x4`}]}]}),ae(`castBox`,U.box,x,[]),ae(`castBoxCut`,U.box,x,[],void 0,`fsShadow`),ae(`castNear`,U.people,y,[W],{LIST_OFFSET:0}),ae(`castMid`,U.people,y,[W],{LIST_OFFSET:lg}),ae(`castNearProps`,U.people,y,[W],{LIST_OFFSET:c}),ae(`castMidProps`,U.people,y,[W],{LIST_OFFSET:c+lg}),ae(`castAnimals`,U.animals,b,[W]),ae(`castTree`,U.tree,b,[W],{LIST_OFFSET:O*2}),this.postLayout=o.createBindGroupLayout({entries:[{binding:0,visibility:h,texture:{}},{binding:1,visibility:h,sampler:{}},{binding:2,visibility:h,texture:{}},{binding:3,visibility:h,buffer:{type:`uniform`}}]});let oe=nu(o,`post`,dh),se=(e,t,n,r)=>{this.pipe[e]=o.createRenderPipeline({label:e,layout:o.createPipelineLayout({bindGroupLayouts:[this.postLayout]}),vertex:{module:oe,entryPoint:`vs`},fragment:{module:oe,entryPoint:t,targets:[{format:n,blend:r}]}})};se(`down`,`fsDown`,ig),se(`up`,`fsUp`,ig,{color:{srcFactor:`constant`,dstFactor:`one-minus-constant`},alpha:{srcFactor:`one`,dstFactor:`zero`}}),se(`final`,`fsFinal`,e.format)}get aspect(){return this.width/Math.max(1,this.height)}resize(){let e=Math.min(window.devicePixelRatio||1,this.maxPixelRatio),t=Math.max(1,Math.round(this.canvas.clientWidth*e)),n=Math.max(1,Math.round(this.canvas.clientHeight*e));if(t===this.width&&n===this.height)return;this.width=this.canvas.width=t,this.height=this.canvas.height=n;let{device:r}=this.gpu;this.targets?.all.forEach(e=>e.destroy());let i=[],a=(e,t,n,a)=>{let o=r.createTexture({size:[Math.max(1,t),Math.max(1,n)],format:e,sampleCount:a,usage:GPUTextureUsage.RENDER_ATTACHMENT|(a===1?GPUTextureUsage.TEXTURE_BINDING:0)});return i.push(o),o.createView()},o=a(ig,t,n,og),s=a(ag,t,n,og),c=a(ig,t,n,1),l=Array.from({length:ug},(e,r)=>a(ig,t>>r+1,n>>r+1,1)),u=(e,t)=>r.createBindGroup({layout:this.postLayout,entries:[{binding:0,resource:e},{binding:1,resource:this.linear},{binding:2,resource:t},{binding:3,resource:{buffer:this.postUniform}}]});this.targets={color:o,depth:s,resolved:c,bloom:l,all:i,down:l.map((e,t)=>u(t===0?c:l[t-1],t===0?c:l[t-1])),up:l.map(e=>u(e,e)),final:u(c,l[0])}}setRoute(e){let t=[],n=0;for(let r=0;r+1<e.length&&t.length<12264;r++){let[i,a]=e[r],[o,s]=e[r+1],c=Math.hypot(o-i,s-a);if(c<.05)continue;let l=.28,u=-(s-a)/c*l,d=(o-i)/c*l,f=[i+u,a+d,n,1],p=[i-u,a-d,n,-1],m=[o+u,s+d,n+c,1],h=[o-u,s-d,n+c,-1];t.push(...f,...p,...m,...m,...p,...h),n+=c}this.routeCount=t.length/4,t.length&&this.gpu.device.queue.writeBuffer(this.route,0,new Float32Array(t))}writeGlobals(e,t,n,r,i){let a=i.mode===rg.XRAY?rh():nh(n),o=new Float32Array(this.globalData),s=new Uint32Array(this.globalData),c=Math.tan(e.fovY/2),l=c*this.aspect,u=e.forward,d=id(ad(e.fovY,this.aspect,.15),sd(e.pos,u,[0,1,0]));o.set(d,0);let f=Math.min(400,Math.max(38,e.pos[1]*1.25)),p=[f,f*4,Math.min(4200,Math.max(1100,f*13))],m=l*l+c*c;return p.forEach((t,n)=>{let r=n===0?.1:p[n-1],i=Math.sqrt(m),s=m>=(t-r)/(t+r),c=s?t:.5*(t+r)*(1+m),l=s?t*i:.5*Math.sqrt((t-r)**2+2*(t*t+r*r)*m+(t+r)**2*m*m),d=this.cascadeMatrix(su(e.pos,J(u,c)),Math.ceil(l),a.dir);o.set(d,16+n*16),this.gpu.device.queue.writeBuffer(this.cascades[n],0,d)}),o.set([...e.pos,r,...e.right,l,...e.up,c,...u,n,...a.dir,a.night,...a.sun],64),s[87]=i.mode,o.set([...a.skyTop,i.cutY,...a.skyHorizon],88),s[95]=i.colorBy,o.set(a.ambSky,96),s[99]=i.selected??dg,o.set([...a.ambGround,2e-4,...p,t%7,this.width,this.height,a.lamps,+!!i.bubbles],100),this.gpu.device.queue.writeBuffer(this.globals,0,this.globalData),this.gpu.device.queue.writeBuffer(this.postUniform,0,new Float32Array([a.exposure,.05+.07*a.lamps,.55,r%10])),Math.max(...a.sun)>.01}cascadeMatrix(e,t,n){let r=[0,1,0],i=sd([0,0,0],J(n,-1),r),a=2*t/sg,o=[i[0],i[4],i[8]],s=[i[1],i[5],i[9]],c=Math.round(lu(e,o)/a)*a-lu(e,o),l=Math.round(lu(e,s)/a)*a-lu(e,s),u=su(e,su(J(o,c),J(s,l))),d=t+400;return id(od(t,t,0,d*2),sd(su(u,J(n,d)),J(n,-1),r))}render(e,t,n,r,i,a,o){this.resize();let{device:s}=this.gpu,c=this.writeGlobals(t,n,r,i,a);s.queue.writeBuffer(this.args,0,this.argsReset),s.queue.writeBuffer(this.animalArgs,0,this.animalReset);let l=e.beginComputePass({label:`cull`});for(let e of this.cull)l.setPipeline(e.pipeline),l.setBindGroup(0,e.group),l.dispatchWorkgroups(e.count);l.end();let u=a.mode===rg.SOLID?``:`Cut`,d=[0,1,2,3].map(e=>new Float32Array(this.globalData,e*64,16)),f=(e,t,n)=>{e.setBindGroup(1,t.group),t.batches.draw(e,n)},p=(e,t,n,r)=>{e.setPipeline(this.pipe[t]),e.setVertexBuffer(0,n.vertices),e.setIndexBuffer(n.indices,`uint32`),e.drawIndexedIndirect(this.args,r*20)},m=(e,t)=>{e.setPipeline(this.pipe[t]),e.setBindGroup(1,this.animalGroup),e.setVertexBuffer(0,this.animals.vertices),e.setIndexBuffer(this.animals.indices,`uint32`);for(let t=0;t<6;t++)e.drawIndexedIndirect(this.animalArgs,t*20)};for(let t=0;t<3;t++){let n=e.beginRenderPass({label:`shadow ${t}`,colorAttachments:[],depthStencilAttachment:{view:this.shadowViews[t],depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`store`}});c&&(n.setBindGroup(0,this.shadowMainGroup),n.setBindGroup(2,this.cascadeGroups[t]),a.mode!==rg.XRAY&&(n.setPipeline(this.pipe[`castBox${u}`]),f(n,this.buildings,d[t+1]),t===0&&f(n,this.details,d[1])),t<2&&(n.setBindGroup(1,this.peopleGroup),p(n,`castNear`,this.people[1],3),p(n,`castMid`,this.people[1],1),p(n,`castNearProps`,this.props[1],11),p(n,`castMidProps`,this.props[1],9),n.setBindGroup(1,this.treeGroup),p(n,`castTree`,this.trees[1],7),t===0&&m(n,`castAnimals`))),n.end()}let h=this.targets,g=e.beginRenderPass({label:`main`,colorAttachments:[{view:h.color,resolveTarget:h.resolved,loadOp:`clear`,storeOp:`discard`}],depthStencilAttachment:{view:h.depth,depthClearValue:0,depthLoadOp:`clear`,depthStoreOp:`discard`},timestampWrites:o?{querySet:o,endOfPassWriteIndex:3}:void 0});g.setBindGroup(0,this.mainGroup),g.setPipeline(this.pipe[`box${u}`]),a.mode!==rg.XRAY&&f(g,this.buildings,d[0]),f(g,this.details,d[0]),g.setPipeline(this.pipe[`patch${u}`]),g.setBindGroup(1,this.ground.group),g.setVertexBuffer(0,this.patches),g.draw(this.patchCount),g.setBindGroup(1,this.peopleGroup);for(let e=0;e<3;e++)p(g,`people${e}`,this.people[e],e),p(g,`props${e}`,this.props[e],8+e);m(g,`animals`),g.setBindGroup(1,this.treeGroup),p(g,`tree0`,this.trees[0],5),p(g,`tree1`,this.trees[1],6),g.setBindGroup(1,this.fxGroup),a.mode===rg.CUTAWAY&&(g.setPipeline(this.pipe.slab),g.draw(6,this.fxPlaces)),g.setPipeline(this.pipe.sky),g.draw(3),g.setPipeline(this.pipe.pool),g.draw(6,this.poolCount),a.mode===rg.XRAY&&(g.setPipeline(this.pipe.ghost),f(g,this.buildings,d[0]),g.setBindGroup(1,this.fxGroup)),this.routeCount&&a.selected!==null&&(g.setPipeline(this.pipe.route),g.setVertexBuffer(0,this.route),g.draw(this.routeCount)),g.setPipeline(this.pipe.bubble),g.drawIndirect(this.args,80),g.setPipeline(this.pipe.mark),g.draw(6,2),g.end();let _=(t,n,r,i,a)=>{let o=e.beginRenderPass({colorAttachments:[{view:t,loadOp:i,storeOp:`store`}]});o.setPipeline(n),a!==void 0&&o.setBlendConstant([a,a,a,a]),o.setBindGroup(0,r),o.draw(3),o.end()};for(let e=0;e<ug;e++)_(h.bloom[e],this.pipe.down,h.down[e],`clear`);for(let e=4;e>0;e--)_(h.bloom[e-1],this.pipe.up,h.up[e],`load`,.6);_(this.context.getCurrentTexture().createView(),this.pipe.final,h.final,`clear`)}fxPlaces=0};function t_(e){let t=!(e&2),n=(e&8?25:12.5)*(e&1?-1:1),r=e&4?-1:1;return t?{x:n,z:2.7*r,alongX:t,back:r}:{x:2.7*r,z:n,alongX:t,back:r}}function n_(e){let t=e<3?1:-1,[n,r]=[[6,6],[10,6],[6,10]][e%3];return{x:n*t,z:r*t}}function r_(e){let t=e&1?-1:1;return e<2?{x:11.3*t,z:11.3*t}:{x:8.3*t,z:24.6*t}}var i_={hx:1.6,hz:3.4},a_=e=>({x:e?-23.5:23.5,z:e?-8.3:8.3});function o_(e,t,n){let r=(n,r,i)=>Math.abs(e-n.x)<r&&Math.abs(t-n.z)<i;if(n&w.TABLE_TENNIS){for(let e=0;e<4;e++)if(r(r_(e),3.4,2.4))return!0}for(let e=0;e<2;e++)if(n&w.BOULES&&r(a_(e),3.4,4.8)||r({x:a_(e).x,z:-a_(e).z},3.2,3.2))return!0;return e>2&&t<-2&&Math.hypot(e,t)<16.5}var s_={PITCH:0,YOGA:1,PLAYGROUND:2,PICNIC:3};function c_(e,t){return{x:e.hx*.72*(t===0||t===3?1:-1),z:e.hz*.72*(t<2?1:-1),hx:e.hx*.22,hz:e.hz*.22}}var Q={PLASTER:0,BRICK:1,CONCRETE:2,GLASS:3,SHED:4,PLAIN:5,LAMP:6,SIGN:7,INTERIOR:8,GABLE:9,STREET:10,COURT:11,GRASS:12,PLAZA:13,WATER:14,GRAVEL:15},l_=0xffffffff,u_={SCREEN:2,SPOTLIGHT:3,STALL:9},d_=.02,e1=class{f=new Float32Array(1<<20);u=new Uint32Array(this.f.buffer);count=0;add(e,t,n,r,i,a,o,s,c,l=0,u=l_,d=0){let f=(t+i)/2,p=(r+o)/2;this.write(e.x+e.ax*f-e.az*p,e.z+e.az*f+e.ax*p,e,(i-t)/2,(o-r)/2,0,0,n,a,s,c,l,u,d)}solid(e,t,n,r,i,a=0,o=l_,s=0){this.write(e.x,e.z,e,e.hx,e.hz,e.skewS,e.skewM,t,n,r,i,a,o,s)}write(e,t,n,r,i,a,o,s,c,l,u,d,f,p){if((this.count+1)*16>this.f.length){let e=new Float32Array(this.f.length*2);e.set(this.f),this.f=e,this.u=new Uint32Array(e.buffer)}let{f:m,u:h}=this,g=this.count++*16;m[g]=e,m[g+1]=(s+c)/2,m[g+2]=t,h[g+3]=l,m[g+4]=r,m[g+5]=(c-s)/2,m[g+6]=i,h[g+7]=d,m[g+8]=u[0],m[g+9]=u[1],m[g+10]=u[2],h[g+11]=f,h[g+12]=p,h[g+13]=iu(n.ax,n.az),m[g+14]=a,m[g+15]=o}data(){return this.f.subarray(0,this.count*16)}},t1=class{f=[];ids=[];get count(){return this.ids.length}quad(e,t,n,r,i,a){for(let o of[t,n,r,t,r,i])this.vertex(e,o,a,[0,1,0])}fan(e,t,n,r){n.forEach((i,a)=>{for(let o of[t,i,n[(a+1)%n.length]])this.vertex(e,o,r,[0,1,0])})}wall(e,t,n,r,i,a){let o=[a[0],0,a[1]];for(let[a,s]of[[t,r],[n,r],[n,i],[t,r],[n,i],[t,i]])this.vertex(e,a,s,o)}vertex(e,t,n,r){this.f.push(t[0],n,t[1],...r),this.ids.push(e)}data(){let e=new Float32Array(this.count*7),t=new Uint32Array(e.buffer);for(let n=0;n<this.count;n++){for(let t=0;t<6;t++)e[n*7+t]=this.f[n*6+t];t[n*7+6]=this.ids[n]}return e}},n1=[[[.8,.72,.58],[.83,.78,.7],[.74,.58,.45],[.7,.72,.66],[.84,.69,.52],[.66,.7,.74],[.8,.64,.58]],[[.46,.24,.17],[.52,.3,.2],[.4,.22,.18],[.55,.37,.27]],[[.58,.57,.54],[.66,.64,.6],[.48,.49,.5]],[[.2,.27,.32],[.16,.24,.26],[.26,.29,.33]],[[.45,.48,.5],[.34,.42,.46],[.52,.44,.36]]],r1={[S.CAFE]:[.36,.2,.11],[S.RESTAURANT]:[.36,.07,.06],[S.BAR]:[.08,.1,.22],[S.SHOP]:[.06,.24,.21],[S.GYM]:[.07,.07,.08],[S.CINEMA]:[.3,.05,.12],[S.CONCERT_HALL]:[.13,.07,.22],[S.MUSEUM]:[.1,.15,.24],[S.LIBRARY]:[.09,.2,.12]};function i1(e,t){let n=new e1,r=new t1,i=new e1,a=new e1,o=[],s=[],c=[],l=[],u=[],d=(e,t,n,r=l_)=>{s.push(e,t,n,0),c.push(r)},f=(e,n,r)=>o.push(e,n,r,t.next()),p=a1(e);o1(e,p,n,r);for(let t of e.bridges){a.add(t,-t.hx,-1,-t.hz,t.hx,.02,t.hz,Q.STREET,[.4,.37,.33]);for(let e of[-1,1])a.add(t,-t.hx,0,e*(t.hz-.15)-.12,t.hx,1,e*(t.hz-.15)+.12,Q.PLAIN,[.42,.38,.33])}e.blocks.forEach((n,r)=>{c1(e,n,r,a,f,d,t);let i=p.get(r);if(i){let e=(e,t)=>[i.x+i.ax*e-i.az*t,i.z+i.az*e+i.ax*t];if(n.use===`park`)l1(n,i,f,t),a.add(i,-2.2,0,-2.2,2.2,.5,2.2,Q.PLAIN,[.55,.52,.46]),a.add(i,-1.9,.5,-1.9,1.9,.53,1.9,Q.WATER,[.05,.14,.15]),a.add(i,-.3,.5,-.3,.3,1.7,.3,Q.PLAIN,[.55,.52,.46]),e0(i,a);else{a.add(i,-2,0,-2,2,1.1,2,Q.PLAIN,[.5,.47,.42]),a.add(i,-.8,1.1,-.8,.8,11,.8,Q.PLAIN,[.6,.56,.49]);for(let t=0;t<14;t++){let n=t/14*Math.PI*2,[r,a]=[Math.cos(n)*i.hx*.86,Math.sin(n)*i.hz*.86];i.facilities&w.BOULES&&Array.from({length:2},(e,t)=>a_(t)).some(e=>Math.abs(r-e.x)<3.2&&Math.abs(Math.abs(a)-Math.abs(e.z))<4.6)||f(...e(r,a),.9)}}u1(i,a),i.facilities&w.BOULES&&d1(i,a)}else if(n.use===`perimeter`||n.use===`green`){let e=n.use===`green`?n.r-1.5:n.r-18,r=e>0?2+t.int(4):0;for(let i=0;i<r;i++){let r=t.range(0,Math.PI*2),i=Math.sqrt(t.next())*e;f(n.x+Math.cos(r)*i,n.z+Math.sin(r)*i,t.range(.8,1.5))}}});for(let t of e.places)t.kind===S.STADIUM&&t.gate===0&&t0(t,i,a,d),(t.kind===S.FAIR||t.kind===S.SIGHT&&t.sign===0)&&n0(t,a);for(let n of e.buildings){let r=n.shape,o=t.int(1<<30),s=t.pick(n1[n.style]).map(e=>e*t.range(.92,1.06)),c=n.venue>=0,f=n.style<2&&n.height<34,p=f?n.height-.9:n.height;i.solid(r,c?v:d_,p,n.style,s,o,n.upper);let m=Math.max(1,r.hx-(Math.abs(r.skewM)+Math.abs(r.skewS)*r.hx)*r.hz);if(f){let e=t.chance(.7)?[.42*t.range(.85,1.1),.17,.1]:[.2,.21,.23],n=p+t.range(3.2,4.6);if(i.solid({...r,hz:r.hz+.35},p,n,Q.GABLE,e,o),l.push(...rr(r,-r.hx*.9,0),...rr(r,r.hx*.9,0),n,n),t.chance(.7)){let e=t.range(-1,1)*Math.min(4,m*.8);a.add(r,e-.45,p+2,-.45,e+.45,p+5.4,.45,Q.PLAIN,[.36,.2,.15])}}else{l.push(...rr(r,-r.hx*.9,.12-r.hz),...rr(r,r.hx*.9,.12-r.hz),p,p+3.4),i.add(r,-m*.4,p,-r.hz*.4,m*.24,p+3.4,r.hz*.32,Q.PLAIN,[.4,.4,.39],o);for(let e=0;e<4;e++){let e=t.range(-1,1)*Math.max(0,m-3),n=t.range(-1,1)*Math.max(0,r.hz-3);a.add(r,e,p,n,e+t.range(1.2,2.6),p+t.range(.8,1.8),n+t.range(1.2,2.6),Q.PLAIN,[.55,.56,.56])}}for(let e of n.rest)i.solid(nr(e),d_,v,n.style,s,o+1,n.upper);if(c){let r=e.places[n.venue];i0(r,s,i,a,d,t),(r.kind===S.CAFE||r.kind===S.RESTAURANT||r.kind===S.BAR)&&u.push(r0(r,a))}else{let r=e.places[n.upper];a.add({x:r.doorX,z:r.doorZ,ax:r.ax,az:r.az},-.75,0,.8,.75,2.4,.96,Q.PLAIN,t.pick([[.1,.17,.13],[.22,.08,.06],[.1,.11,.17],[.2,.13,.08]]))}}let m=new Float32Array(s),h=new Uint32Array(m.buffer);return c.forEach((e,t)=>{h[t*4+3]=e}),{ground:n,patches:r,buildings:i,details:a,trees:new Float32Array(o),perches:new Float32Array(l),bins:u,pools:m}}var a1=e=>new Map(e.places.filter(e=>e.kind===S.PARK&&e.gate===0).map(e=>[e.block,e]));function o1(e,t,n,r){let{blocks:i,plan:a}=e,o={x:0,z:0,ax:1,az:0},s=(e,t,r,i=0,a=0)=>(n.add(e,-1,0,-1,1,0,1,t,r,i,l_,a),n.count-1);i.forEach((e,n)=>{let i=e.use===`park`||e.use===`green`?Q.GRASS:e.use===`plaza`||e.use===`stadium`?Q.PLAZA:Q.COURT,a=i===Q.GRASS?[.19,.3,.1]:e.use===`plaza`?[.55,.5,.43]:e.use===`stadium`?[.4,.38,.35]:e.use===`perimeter`||e.use===`school`?[.24,.29,.15]:[.36,.35,.33],c=t.get(n)??{...o,x:e.x,z:e.z};e.area>0&&r.fan(s(c,i,a,n,e.use===`green`?2:0),[e.x,e.z],e.corners,0)});for(let t of e.places){if(t.kind!==S.STADIUM||t.gate)continue;let e=on(t.hx),n=(n,r)=>rr(t,n*(e.x+1.6),r*(e.z+1.6));r.quad(s(t,Q.GRASS,[.16,.34,.1],t.id,2),n(-1,-1),n(1,-1),n(1,1),n(-1,1),.02)}let c=s(o,Q.STREET,[.3,.29,.28]),l=s(o,Q.GRAVEL,[.52,.44,.32]);i.forEach(t=>t.corners.forEach((n,i)=>{let a=(i+1)%t.corners.length,o=n=>{let r=(t.first+n)*4;return[e.nodePos[r]+e.nodePos[r+2],e.nodePos[r+1]+e.nodePos[r+3]]};r.quad(s1(e,t,i)?l:c,n,t.corners[a],o(a),o(i),0)}));let{west:u,east:d}=a.banks,f=s(o,Q.GRASS,[.2,.27,.11],0,1),p=s(o,Q.WATER,[.05,.12,.13]),m=(e,t,n,i)=>{for(let a=0,o=0;a+1<t.length||o+1<n.length;){let s=o+1>=n.length||a+1<t.length&&t[a+1][1]<=n[o+1][1],[c,l,u]=s?[t[a],t[a+1],n[o]]:[t[a],n[o+1],n[o]];r.fan(e,c,[l,u],i),s?a++:o++}};m(f,u.map(e=>[-6e3,e[1]]),u,-.06),m(f,d,d.map(e=>[6e3,e[1]]),-.06),m(p,u.map(e=>[e[0]-2,e[1]]),d.map(e=>[e[0]+2,e[1]]),-1.6);for(let[e,t]of[[u,1],[d,-1]])for(let n=1;n<e.length;n++){let i=W(e[n-1],e[n]);r.wall(c,e[n-1],e[n],-4,0,[i[1]*t,-i[0]*t])}}function s1(e,t,n){let r=e.nodeNbr[(t.first+n)*4+3];return t.use===`park`&&t.street[n]<4&&r>=0&&e.blocks[e.nodeBlock[r]].use===`park`}function c1(e,t,n,r,i,a,o){t.corners.forEach((s,c)=>{let l=t.corners[(c+1)%t.corners.length],u=H(s,l);if(u<12)return;let[d,f]=W(s,l),p={x:s[0],z:s[1],ax:d,az:f},m=(e,t)=>[s[0]+d*e+f*t,s[1]+f*e-d*t];if(!s1(e,t,c)||e.nodeBlock[e.nodeNbr[(t.first+c)*4+3]]>n){let e=Math.max(1,Math.round(u/32));for(let t=0;t<e;t++){let n=(t+.5)/e*u;r.add(p,n-.035,0,-1.535,n+.035,4.2,-1.465,Q.PLAIN,[.07,.08,.08]),r.add(p,n-.17,4.2,-1.67,n+.17,4.62,-1.33,Q.LAMP,[1,.72,.4]),a(...m(n,1.5),10)}}let h=t.quay[c]?t.street[c]-1.3:lr(t.street[c])?5.2:0;if(!h)return;let g=Math.round(u/10);for(let e=0;e<g;e++)i(...m((e+.5)/g*u+o.range(-.6,.6),h),o.range(.95,1.35))})}function l1(e,t,n,r){let i=e.corners.map(e=>e[0]),a=e.corners.map(e=>e[1]),[o,s,c,l]=[Math.min(...i),Math.max(...i),Math.min(...a),Math.max(...a)],u=Math.round((s-o)*(l-c)/95);for(let i=0;i<u;i++){let i=r.range(o,s),a=r.range(c,l);if(oe(e.corners,[i,a])<2.5)continue;let[u,d]=ir(t,i,a),f=Math.hypot(u,d);Math.abs(u)<4||Math.abs(d)<4||Math.abs(f-19)<3||f<9||[0,1,2,3].some(e=>{let n=c_(t,e);return Math.abs(u-n.x)<n.hx+1.2&&Math.abs(d-n.z)<n.hz+1.2})||t.facilities&w.CHESS&&Array.from({length:6},(e,t)=>n_(t)).some(e=>Math.hypot(u-e.x,d-e.z)<2.6)||o_(u,d,t.facilities)||n(i,a,r.range(.85,1.7))}}function u1(e,t){let n=[.3,.17,.09];for(let r=0;r<16;r++){let i=t_(r),a=(n,r,a,o,s,c,l)=>{let u=[a*i.back,c*i.back].sort((e,t)=>e-t);i.alongX?t.add(e,i.x+n,r,i.z+u[0],i.x+o,s,i.z+u[1],Q.PLAIN,l):t.add(e,i.x+u[0],r,i.z+n,i.x+u[1],s,i.z+o,Q.PLAIN,l)};a(-1,.39,-.22,1,.44,.22,n),a(-1,.56,.22,1,.84,.27,n);for(let e of[-.85,.85])a(e-.04,0,-.2,e+.04,.84,.24,[.05,.05,.055])}}function d1(e,t){let{hx:n,hz:r}=i_,i=[.26,.17,.1];for(let a=0;a<2;a++){let o=a_(a);t.add(e,o.x-n,0,o.z-r,o.x+n,.04,o.z+r,Q.PLAIN,[.4,.34,.26]);for(let a of[-1,1])t.add(e,o.x+a*n-.06,0,o.z-r,o.x+a*n+.06,.13,o.z+r,Q.PLAIN,i),t.add(e,o.x-n,0,o.z+a*r-.06,o.x+n,.13,o.z+a*r+.06,Q.PLAIN,i);let s=o.z+2.1*Math.sign(o.z);t.add(e,o.x-.03,.04,s-.03,o.x+.03,.1,s+.03,Q.PLAIN,[.85,.45,.06])}}function e0(e,t){let n=t=>(e.facilities&t)!==0;if(n(w.CHESS))for(let n=0;n<6;n++){let r=n_(n);t.add(e,r.x-.38,.7,r.z-.38,r.x+.38,.75,r.z+.38,Q.PLAIN,[.52,.5,.46]),t.add(e,r.x-.1,0,r.z-.1,r.x+.1,.7,r.z+.1,Q.PLAIN,[.4,.39,.37]);for(let n=0;n<16;n++){let i=r.x-.28+n%4*.14+Math.floor(n/4)%2*.07,a=r.z-.28+Math.floor(n/4)*.14;t.add(e,i,.75,a,i+.07,.755,a+.07,Q.PLAIN,[.06,.05,.05])}}if(n(w.TABLE_TENNIS))for(let n=0;n<4;n++){let{x:r,z:i}=r_(n),a=(n,a,o,s,c,l=0)=>t.add(e,r+l-n,a,i-o,r+l+n,s,i+o,Q.PLAIN,c);a(1.37,.7,.76,.76,[.04,.17,.15]),a(1.37,.76,.012,.764,[.8,.8,.78]);for(let e of[-1,1])a(.012,.76,.76,.764,[.8,.8,.78],e*1.355),a(.09,0,.5,.7,[.4,.39,.37],e*.85);a(.012,.76,.84,.91,[.62,.63,.63])}let r=c_(e,s_.PITCH),i=[.8,.8,.78];if(n(w.PITCH))for(let n of[-1,1]){let a=r.x+n*r.hx;for(let n of[-1.5,1.5])t.add(e,a-.05,0,r.z+n-.05,a+.05,1.9,r.z+n+.05,Q.PLAIN,i);t.add(e,a-.05,1.85,r.z-1.55,a+.05,1.95,r.z+1.55,Q.PLAIN,i)}if(!n(w.PLAYGROUND))return;let{x:a,z:o,hx:s,hz:c}=c_(e,s_.PLAYGROUND),l=[.16,.3,.42],u=[.6,.13,.08],d=[.78,.5,.08];t.add(e,a-s,0,o-c,a+s,.05,o+c,Q.PLAIN,[.62,.5,.33]);let f=a-s*.55,p=o-c*.55;for(let n of[-.7,.7])for(let r of[-.7,.7])t.add(e,f+n-.05,0,p+r-.05,f+n+.05,2.7,p+r+.05,Q.PLAIN,l);t.add(e,f-.75,1.35,p-.75,f+.75,1.43,p+.75,Q.PLAIN,[.42,.27,.13]),t.add(e,f-.95,2.7,p-.95,f+.95,2.82,p+.95,Q.PLAIN,u);for(let n=0;n<10;n++)t.add(e,f+.75+n*.24,1.3-n*.13,p-.3,f+1+n*.24,1.38-n*.13,p+.3,Q.PLAIN,d);let m=a+s*.35,h=o+c*.55;for(let n of[-1.9,1.9])for(let r of[-.5,.5])t.add(e,m+n-.04,0,h+r-.04,m+n+.04,2.2,h+r+.04,Q.PLAIN,l);t.add(e,m-1.95,2.2,h-.55,m+1.95,2.28,h+.55,Q.PLAIN,u);for(let n of[-.8,.8]){t.add(e,m+n-.22,.48,h-.1,m+n+.22,.52,h+.1,Q.PLAIN,[.06,.06,.06]);for(let r of[-.2,.2])t.add(e,m+n+r-.01,.5,h-.01,m+n+r+.01,2.2,h+.01,Q.PLAIN,[.4,.4,.4])}}function t0(e,t,n,r){let{x:i,z:a}=on(e.hx),o=[.82,.82,.8],s=(t,r,i,a)=>n.add(e,t-.05,.02,r-.05,i+.05,.035,a+.05,Q.PLAIN,o);for(let t of[-1,1]){s(-i,t*a,i,t*a),s(t*i,-a,t*i,a);let[r,c]=[t*i,t*(i-7)].sort((e,t)=>e-t);s(t*(i-7),-7,t*(i-7),7);for(let e of[-7,7])s(r,e,c,e);for(let r of[-2.6,2.6])n.add(e,t*i-.06,0,r-.06,t*i+.06,2.3,r+.06,Q.PLAIN,o);n.add(e,t*i-.06,2.2,-2.66,t*i+.06,2.32,2.66,Q.PLAIN,o)}s(0,-a,0,a);for(let t=0;t<32;t++){let r=t/32*Math.PI*2;n.add({x:e.x,z:e.z,ax:Math.cos(r),az:Math.sin(r)},4.45,.02,-.45,4.55,.035,.45,Q.PLAIN,o)}let c=an.seats*an.pitch/2+.4,l=[[.12,.26,.42],[.55,.13,.1]];for(let a of[-1,1]){let o=(t,n,r,i,o,s,c,l,u)=>{let[d,f]=[i*a,c*a].sort((e,t)=>e-t);t.add(e,n,r,d,o,s,f,l,u,e.id)};for(let r=0;r<an.rows;r++){let i=an.first+r*an.depth,a=an.step*(r+1);o(t,-c,0,i,c,a,i+an.depth,Q.PLAIN,[.52,.51,.49]),o(n,-c,a+.36,i+.42,c,a+.42,i+.74,Q.PLAIN,l[e.sign&1])}let s=an.first+an.rows*an.depth;for(let e=0;e<4;e++)for(let t of[-c*.75,0,c*.75])o(n,t-1.6,0,s+e,t+1.6,2.45-.7*e,s+e+1,Q.PLAIN,[.46,.45,.43]);for(let e=0;e<=4;e++){let t=-c+e*c/2;o(n,t-.12,2.8,s-.15,t+.12,7,s+.1,Q.PLAIN,[.2,.22,.24])}o(t,-c-.5,7,an.first+1.2,c+.5,7.25,s+.6,Q.PLAIN,[.72,.73,.74]);for(let t of[-i-1.8,i+1.8])o(n,t-.14,0,15.4,t+.14,13,15.7,Q.PLAIN,[.3,.31,.33]),o(n,t-1.1,13,15.3,t+1.1,14.2,15.7,Q.LAMP,[.95,.95,.9]),r(...rr(e,t*.55,8*a),17)}}function n0(e,t){let n=e.kind===S.FAIR,r=n?[[.72,.16,.12],[.86,.6,.12],[.14,.34,.52],[.52,.16,.42]]:[[.18,.4,.2],[.16,.32,.5],[.66,.2,.13],[.8,.56,.16]],i=n?[[.85,.35,.5],[.9,.75,.3],[.55,.28,.12]]:[[.8,.34,.08],[.24,.46,.12],[.7,.1,.08],[.82,.68,.16],[.4,.14,.3],[.58,.4,.22]];for(let a=0;a<12;a++){let o=n?cn(a):sn(a),s=(n,r,i,s,c,l,u,d=Q.PLAIN)=>{let[f,p]=[i*o.front,l*o.front].sort((e,t)=>e-t);t.add(e,o.x+n,r,o.z+f,o.x+s,c,o.z+p,d,u,a,e.id,u_.STALL)};s(-1.35,0,.1,1.35,.82,.8,[.44,.3,.17]);for(let e=0;e<6;e++)s(-1.28+e*.43,.82,.16,-.92+e*.43,.94+.05*((e*7+a)%3),.74,i[(e*5+a*3)%i.length]);for(let e of[-1.4,1.4])for(let t of[-1.05,.9])s(e-.03,0,t-.03,e+.03,2.2,t+.03,[.55,.54,.52]);let c=r[(a*3+e.id)%r.length];for(let e=0;e<6;e++)s(-1.5+e*.5,2.2,-1.15,-1+e*.5,2.28,1.15,e%2?c:[.82,.8,.74]);if(n)for(let e=0;e<5;e++)s(-1.2+e*.6-.05,2.06,1.1,-1.2+e*.6+.05,2.16,1.2,[1,.75,.4],Q.LAMP)}}function r0(e,t){let n=ir(e,e.doorX,e.doorZ)[0]>0?-1:1,[r,i]=rr(e,n*(e.hx-.55),-e.hz-.27),a={x:r,z:i,ax:e.ax,az:e.az},o=e.id%3?[.05,.1,.07]:[.09,.09,.1];t.add(a,-.27,.06,-.22,.27,.92,.22,Q.PLAIN,o),t.add(a,-.3,.92,-.26,.3,.98,.24,Q.PLAIN,o.map(e=>e*1.7));let s=-n*.62;return t.add(a,s-.24,0,-.19,s+.24,.36,.2,Q.PLAIN,[.035,.035,.04]),t.add(a,s-.13,.36,-.1,s+.12,.46,.12,Q.PLAIN,[.035,.035,.04]),{x:r,z:i,ax:e.ax,az:e.az,place:e.id}}function i0(e,t,n,r,i,a){let o=e.hx,s=e.hz,c=v,l=(t,n,r,i,a,o,s,c,l,u=0)=>t.add(e,n,r,i,a,o,s,c,l,e.sign,e.id,u),u=a.pick(e.kind===S.BAR?[[.22,.1,.09],[.1,.16,.17],[.2,.14,.09]]:[[.72,.62,.48],[.55,.62,.58],[.74,.7,.64],[.66,.45,.34]]),d=e.kind===S.BAR?[.2,.1,.05]:[.42,.25,.13];l(r,-o,0,-s,o,.05,s,Q.INTERIOR,e.kind===S.GYM?[.2,.21,.23]:[.36,.24,.15]),l(n,-o,0,s-.15,o,c,s,Q.INTERIOR,u,1),l(n,-o,0,-s,-o+.15,c,s,Q.INTERIOR,u,1),l(n,o-.15,0,-s,o,c,s,Q.INTERIOR,u,1);let f=Math.max(1,Math.round(o*2/6));for(let e=0;e<=f;e++){let n=-o+.25+(2*o-.5)*e/f;l(r,n-.2,0,-s,n+.2,c-.9,-s+.35,Q.PLAIN,t)}l(n,-o,c-.95,-s,o,c,-s+.35,Q.PLAIN,t);let p=Math.min(o-.4,3.6);if(l(r,-p,c-.85,-s-.1,p,c-.1,-s,Q.SIGN,r1[e.kind]),i(e.doorX+e.az*1.2,e.doorZ-e.ax*1.2,8,e.id),e.kind===S.CINEMA||e.kind===S.CONCERT_HALL){let t=e.kind===S.CINEMA,n=t?[.42,.05,.07]:[.22,.12,.34],i=e.nx*ln.u/2;for(let t=0;t<e.nz;t++){let e=-s+ln.first+(t+.5)*ln.v;l(r,-i,.05,e-.24,i,.45,e+.2,Q.INTERIOR,n),l(r,-i,.45,e-.34,i,.92,e-.24,Q.INTERIOR,n)}if(t)l(r,-o+.8,.95,s-.3,o-.8,c-.45,s-.18,Q.INTERIOR,[.85,.85,.85],u_.SCREEN);else{l(r,-o+.2,.05,s-3,o-.2,.43,s-.2,Q.INTERIOR,[.3,.18,.09]),l(r,-o+.4,0,s-.4,o-.4,c-.3,s-.18,Q.INTERIOR,[.32,.05,.08]);for(let e of[-1,1])l(r,e*(o-1.1)-.4,.43,s-2.9,e*(o-1.1)+.4,1.9,s-2.3,Q.INTERIOR,[.05,.05,.055]);for(let e=0;e<6;e++){let t=(e-2.5)*((2*o-3)/6);l(r,t-.14,c-.75,s-2.9,t+.14,c-.5,s-2.65,Q.INTERIOR,[.9,.9,.9],u_.SPOTLIGHT)}}return}if(e.kind===S.MUSEUM||e.kind===S.LIBRARY){let t=e.kind===S.MUSEUM,n=[[.62,.2,.12],[.16,.3,.48],[.72,.56,.2],[.22,.38,.24],[.5,.34,.46],[.74,.7,.6]],i=(e,i)=>{let[c,u,d]=t?[a.range(.45,.95),1,a.range(1.9,2.5)]:[.95,.05,2.2],f=t?.06:.42,p=(t,n,a,c,u,d,f)=>i===0?l(r,e+t,u,s-.15-c,e+n,d,s-.15-a,Q.INTERIOR,f):l(r,i>0?o-.15-c:-o+.15+a,u,e+t,i>0?o-.15-a:-o+.15+c,d,e+n,Q.INTERIOR,f);if(p(-c,c,0,f,u,d,t?[.38,.27,.11]:[.34,.2,.11]),t)p(-c+.08,c-.08,f,f+.015,u+.08,d-.08,a.pick(n)),p(-c*a.range(.1,.6),c*a.range(.1,.6),f+.015,f+.025,u+.25,d-a.range(.25,.6),a.pick(n));else for(let e=.2;e<2;e+=.42)for(let t=-c+.06;t<c-.2;){let r=a.range(.14,.4);p(t,Math.min(t+r,c-.06),f,f+.03,e,e+a.range(.24,.33),a.pick(n)),t+=r+.02}},c=t?2.6:2;for(let e=-o+1.6;e<=o-1.6;e+=c)i(e,0);for(let e of[-1,1])for(let t=-s+2;t<=s-1.8;t+=c)i(t,e);t||l(r,-o+1.8,0,s-2.1,o-1.8,1.05,s-1.5,Q.INTERIOR,[.4,.25,.13])}else if(e.kind!==S.GYM){l(r,-o+1.2,0,s-2.1,o-1.2,1.08,s-1.5,Q.INTERIOR,d),l(r,-o+.8,1.2,s-.5,o-.8,1.26,s-.15,Q.INTERIOR,d),l(r,-o+.8,1.9,s-.5,o-.8,1.96,s-.15,Q.INTERIOR,d);for(let e=-o+1;e<o-1;e+=a.range(.35,.9)){let t=a.chance(.5)?1.26:1.96;l(r,e,t,s-.42,e+.14,t+a.range(.2,.42),s-.26,Q.INTERIOR,a.pick([[.55,.16,.1],[.14,.34,.2],[.72,.52,.16],[.75,.73,.68]]))}}let m=Math.max(1,Math.floor((2*o-2)/3)),h=Math.max(1,Math.floor((2*s-5)/3));for(let t=0;t<m*h;t++){let n=-o+1+(t%m+.5)*(2*o-2)/m,i=-s+1.6+(Math.floor(t/m)+.5)*(2*s-5)/h;if(e.kind===S.SHOP)l(r,n-1.15,0,i-.3,n+1.15,1.45,i+.3,Q.INTERIOR,a.pick([[.7,.52,.22],[.3,.44,.42],[.62,.28,.2],[.66,.63,.56]]));else if(e.kind===S.GYM)l(r,n-.4,0,i-.9,n+.4,.22,i+.5,Q.INTERIOR,[.09,.09,.1]),l(r,n-.4,.2,i-.95,n+.4,1.25,i-.85,Q.INTERIOR,[.52,.1,.08]);else if(e.kind===S.MUSEUM){let e=a.pick([[.52,.36,.16],[.7,.68,.62],[.16,.22,.24],[.44,.2,.14]]),t=a.range(.4,1.1);l(r,n-.34,0,i-.34,n+.34,.95,i+.34,Q.INTERIOR,[.78,.76,.72]),l(r,n-.16,.95,i-.16,n+.16,.95+t*.6,i+.16,Q.INTERIOR,e),l(r,n-.09,.95+t*.6,i-.22,n+.12,.95+t,i+.12,Q.INTERIOR,e)}else{let t=e.kind===S.BAR?1.08:.74;l(r,n-.42,t-.05,i-.42,n+.42,t,i+.42,Q.INTERIOR,d),l(r,n-.05,0,i-.05,n+.05,t-.05,i+.05,Q.INTERIOR,[.09,.09,.09])}}}var a0=`// Find the person or animal nearest to a ray: smallest angle wins, nearer people win ties.
struct Ray { origin: vec3f, maxT: f32, dir: vec3f, mode: u32, cutY: f32, zoom: f32, pad0: f32, pad1: f32 }
@group(0) @binding(0) var<uniform> R: Ray;
@group(0) @binding(1) var<storage, read> people: array<Person>;
@group(0) @binding(2) var<storage, read> places: array<Place>;
@group(0) @binding(3) var<storage, read_write> best: atomic<u32>;
@group(0) @binding(4) var<storage, read> animals: array<Animal>;

/// The id takes 18 bits: people first, then animals.
fn offer(id: u32, miss: f32, slack: f32, t: f32) {
  if (miss > slack) { return; }
  let score = u32(clamp(miss / slack * 6000.0 + t * 2.0, 0.0, 16382.0));
  atomicMin(&best, (score << 18u) | id);
}

/// Only those that are drawn; see cullAnimals.wgsl.
fn animal(i: u32) {
  let a = animals[i];
  if (a.state == DO_HIDDEN || a.state == DO_CROWN) { return; }
  if (R.mode == 2u && a.state == DO_PERCH && a.pos.y > R.cutY) { return; }
  let mid = a.pos + vec3f(0.0, 0.12, 0.0);
  let t = dot(mid - R.origin, R.dir);
  if (t < 0.3 || t > R.maxT + 1.0) { return; }
  if (select(0.32, 0.62, a.state == DO_FLY) * R.zoom < 2.0 * t) { return; }
  // A smaller target than a person, so that nobody loses a click to the pigeons at their feet.
  offer(POPULATION + i, length(R.origin + R.dir * t - mid), 0.15 + t * 0.008, t);
}

@compute @workgroup_size(256)
fn main(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= POPULATION + ANIMALS) { return; }
  if (g.x >= POPULATION) { animal(g.x - POPULATION); return; }
  let p = people[g.x];
  let pl = places[p.place];
  let inside = p.mode != MODE_STREET && p.mode != MODE_APPROACH && within(pl, p.pos.xz) && !outdoors(pl.kind);
  if (inside && R.mode == 0u && (pl.flags & 1u) == 0u) { return; }
  if (inside && R.mode == 2u && (p.pos.y > R.cutY - 0.3 || p.pos.y < R.cutY - 0.4 - 2.0 * pl.floorH)) { return; }
  // Closest approach to the vertical middle of the body.
  let mid = p.pos + vec3f(0.0, 0.9, 0.0);
  let t = dot(mid - R.origin, R.dir);
  if (t < 0.3 || t > R.maxT + 1.0) { return; }
  let off = abs(R.origin + R.dir * t - mid);
  let miss = length(vec2f(length(off.xz), max(off.y - 0.7, 0.0)));
  offer(g.x, miss, 0.45 + t * 0.012, t);
}
`,o0=class{device;pipeline;uniforms;best;group;constructor(e,t,n){this.device=e,this.pipeline=e.createComputePipeline({layout:`auto`,compute:{module:nu(e,`pick`,cp,lp,a0)}}),this.uniforms=e.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.best=e.createBuffer({size:4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),this.group=e.createBindGroup({layout:this.pipeline.getBindGroupLayout(0),entries:[this.uniforms,t.people,t.places,this.best,n.animals].map((e,t)=>({binding:t,resource:{buffer:e}}))})}async pick(e,t,n,r,i,a){let o=new ArrayBuffer(48);new Float32Array(o).set([...e,n,...t]),new Uint32Array(o)[7]=r,new Float32Array(o).set([i,a],8),this.device.queue.writeBuffer(this.uniforms,0,o),this.device.queue.writeBuffer(this.best,0,new Uint32Array([0xffffffff]));let c=this.device.createCommandEncoder(),l=c.beginComputePass();l.setPipeline(this.pipeline),l.setBindGroup(0,this.group),l.dispatchWorkgroups(Math.ceil((s+f)/256)),l.end(),this.device.queue.submit([c.finish()]);let[u]=new Uint32Array(await ou(this.device,this.best));return u===0xffffffff?null:u&262143}},s0=`// Feelings: how the day and other people leave their mark. Everyone takes stock every
// fourth step: moods drift back to what their circumstances warrant, and whoever is close
// may bump into them, cheer them up, insult them or start a fight in front of them.

@group(0) @binding(0) var<uniform> P: Params;
@group(0) @binding(1) var<storage, read_write> people: array<Person>;
@group(0) @binding(2) var<storage, read> profiles: array<Profile>;
@group(0) @binding(3) var<storage, read> places: array<Place>;
@group(0) @binding(6) var<storage, read_write> friends: array<u32>;
@group(0) @binding(7) var<storage, read> cells: array<u32>;
@group(0) @binding(8) var<storage, read> sorted: array<Neighbour>;

const TURN = 4u;

/// Drift towards \`goal\`, two thirds of the way in \`hours\`.
fn drift(x: f32, goal: f32, h: f32, hours: f32) -> f32 { return mix(goal, x, exp(-h / hours)); }

/// What a deed means to the one it is aimed at.
fn eventFor(deed: u32) -> u32 {
  switch (deed) {
    case DEED_SNAP: { return EVENT_SNAPPED; }
    case DEED_ARGUE: { return EVENT_ARGUED; }
    case DEED_SHOVE: { return EVENT_SHOVED; }
    case DEED_FIGHT: { return EVENT_HIT; }
    case DEED_APOLOGISE: { return EVENT_APOLOGY; }
    case DEED_COMFORT: { return EVENT_COMFORTED; }
    case DEED_STEP_IN: { return EVENT_HELD_BACK; }
    default: { return 0u; }
  }
}
/// What catches the attention first, if several things happen at once.
fn urgency(event: u32) -> u32 {
  switch (event) {
    case EVENT_HIT: { return 9u; }
    case EVENT_HELD_BACK: { return 8u; }
    case EVENT_SHOVED: { return 7u; }
    case EVENT_ARGUED: { return 6u; }
    case EVENT_SNAPPED: { return 5u; }
    case EVENT_APOLOGY: { return 4u; }
    case EVENT_COMFORTED: { return 3u; }
    case EVENT_SAW_FIGHT: { return 2u; }
    case 0u: { return 0u; }
    default: { return 1u; }
  }
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) g: vec3u) {
  let i = g.x * TURN + P.step % TURN;
  if (i >= POPULATION) { return; }
  let p = people[i];
  let me = profiles[i];
  let h = P.dt * f32(TURN) / 3600.0;
  let here = p.mode == MODE_INSIDE;
  let asleep = here && p.activity == ACT_SLEEP;
  let working = here && p.activity == ACT_WORK;
  let temper = traitOf(me.character, TRAIT_TEMPER);
  let worry = traitOf(me.character, TRAIT_WORRY);
  let adult = ageOf(me.info) >= 18u;

  var anger = minds[i].anger;
  var fear = minds[i].fear;
  var sadness = minds[i].sadness;
  var joy = minds[i].joy;
  var stress = minds[i].stress;
  var will = minds[i].willpower;
  var drink = minds[i].drink;

  // --- The day itself -------------------------------------------------------------------------
  anger = drift(anger, 0.12 * stress * temper, h, 0.48);
  fear = drift(fear, 0.1 * worry, h, 0.25);
  sadness = drift(sadness, 0.45 * p.social * p.social + 0.15 * worry, h, 4.0);
  joy = drift(joy, saturate(0.25 + 0.4 * (1.0 - p.fun) + 0.15 * (1.0 - p.social) - 0.3 * stress - 0.3 * sadness), h, 1.0);
  if (working) { stress += h * (0.04 + 0.07 * worry); will -= h * 0.045; }
  else if (asleep) { stress -= h * 0.1; will += h * 0.15; }
  else {
    stress += h * select(-0.07, 0.3, p.duty > 0.9 && p.activity == ACT_WORK); // running late
    will += h * 0.03;
  }
  if (here && (p.activity == ACT_EAT_HOME || p.activity == ACT_CAFE || p.activity == ACT_RESTAURANT)) { will += h * 0.25; }
  if (adult && here && (p.activity == ACT_BAR || p.activity == ACT_PARTY)) { drink += h * 0.5 * (0.35 + 0.6 * (1.0 - traitOf(me.character, TRAIT_CONTROL))); }
  drink -= h * 0.12;

  // --- Other people ---------------------------------------------------------------------------
  // Hunger, tiredness and stress make everyone easier to annoy.
  let touchy = (0.2 + 1.5 * temper) * (0.6 + 0.35 * p.hunger + 0.35 * p.energy + 0.4 * stress);
  let sociable = here && (p.activity == ACT_BAR || p.activity == ACT_PARTY);
  let outside = p.mode == MODE_STREET || p.mode == MODE_APPROACH;
  var event = 0u;
  var who = NOBODY;
  if (!asleep) {
    let dice = hash2(i ^ 0x5bd1u, P.step);
    let c = cellOf(p.pos);
    var budget = 24u;
    var company = vec3f(0.0); // joy, anger, how many
    var grudge = false; // few people have one, so most need not look out for anyone
    for (var m = 0u; m < SLOTS; m++) { grudge = grudge || feelingOf(minds[i].memories[m]) < -0.05; }
    for (var dz = -1; dz <= 1; dz++) {
      for (var dx = -1; dx <= 1; dx++) {
        let cell = cellHash(c + vec3i(dx, 0, dz));
        var k = 0u;
        if (cell > 0u) { k = cells[cell - 1u]; }
        let end = min(cells[cell], k + 12u);
        for (; k < end && budget > 0u; k++) {
          let q = sorted[k];
          if (q.id == i || abs(q.pos.y - p.pos.y) > 1.5) { continue; }
          budget--;
          let r = distance(q.pos.xz, p.pos.xz);
          let deed = q.meta_ >> 24u;
          var what = 0u;
          if (deed != 0u && r < 3.6) {
            if (q.partner == i) { what = eventFor(deed); }
            else if (deed == DEED_SHOVE || deed == DEED_FIGHT) { what = EVENT_SAW_FIGHT; }
          }
          if (grudge && what == 0u && r < 2.6 && opinion(i, q.id) < -0.2) { what = EVENT_FOE_NEAR; }
          // A drink spilled, an elbow in the ribs.
          if (what == 0u && ((sociable && r < 1.0 && dice < h * 0.18) || (outside && r < 0.5 && dice < h * 4.0))) { what = EVENT_BUMPED; }
          if (urgency(what) > urgency(event)) { event = what; who = q.id; }
          if (here && company.z < 4.0 && r < 2.6 && ((q.meta_ >> 8u) & 255u) == MODE_INSIDE && (q.meta_ & 255u) != ACT_SLEEP) {
            company += vec3f(minds[q.id].joy, minds[q.id].anger, 1.0);
          }
        }
      }
    }
    // Moods are catching, a little.
    if (company.z > 0.0) {
      joy = drift(joy, company.x / company.z, h, 2.5);
      anger = max(anger, drift(anger, company.y / company.z, h, 4.0));
    }
    if (p.partner != NONE && (p.pose >> 8u) == 0u) {
      joy += h * 0.4;
      sadness -= h * 0.12;
      if (dice > 1.0 - h * 0.25) { remember(i, p.partner, EVENT_GOOD_TALK, 0.3); }
    }
  }

  // Something new, not the same thing still going on.
  let what = who | (event << 17u);
  if (event != 0u && (minds[i].noticed != what || P.time - minds[i].noticedAt > select(60.0, 900.0, event == EVENT_FOE_NEAR))) {
    minds[i].noticed = what;
    minds[i].noticedAt = P.time;
    var wake = true; // this will not wait for the next decision
    let hostile = select(1.0, 0.4, P.time < minds[i].coolUntil); // takes less notice after a row
    switch (event) {
      case EVENT_BUMPED: { anger += 0.2 * touchy; wake = anger > 0.2; }
      case EVENT_FOE_NEAR: { anger += 0.3 * touchy * -opinion(i, who) * hostile; fear += 0.2 * worry; }
      case EVENT_SAW_FIGHT: { fear += 0.15 + 0.35 * worry; stress += 0.05; }
      case EVENT_SNAPPED: {
        anger += 0.3 * touchy * hostile; sadness += 0.08 * (1.0 - temper); joy -= 0.1;
        climb(i, who, 1u); remember(i, who, event, -0.3); bond(i, who, -0.05);
      }
      case EVENT_ARGUED: {
        anger += 0.28 * touchy * hostile; fear += 0.1 * worry; joy -= 0.15; stress += 0.05;
        climb(i, who, 2u); remember(i, who, event, -0.35); bond(i, who, -0.08);
      }
      case EVENT_SHOVED: {
        anger += 0.4 * touchy * hostile; fear += 0.15 + 0.25 * worry; joy -= 0.3; stress += 0.1;
        climb(i, who, 3u); remember(i, who, event, -0.65); bond(i, who, -0.25);
      }
      case EVENT_HIT: {
        anger += 0.35 * touchy * hostile; fear += 0.25 + 0.4 * worry; joy = 0.0; stress += 0.25;
        climb(i, who, 4u); remember(i, who, event, -0.95); bond(i, who, -0.5);
      }
      case EVENT_APOLOGY: {
        anger *= 0.35; joy += 0.1;
        makePeace(i, 1800.0); remember(i, who, event, 0.45); bond(i, who, 0.04);
      }
      case EVENT_COMFORTED: { sadness *= 0.5; fear *= 0.5; joy += 0.2; remember(i, who, event, 0.6); bond(i, who, 0.05); }
      case EVENT_HELD_BACK: { anger *= 0.45; minds[i].deedUntil = 0.0; makePeace(i, 1800.0); }
      default: {}
    }
    if (wake) { people[i].think = 0.0; }
  }

  minds[i].anger = saturate(anger);
  minds[i].fear = saturate(fear);
  minds[i].sadness = saturate(sadness);
  minds[i].joy = saturate(joy);
  minds[i].stress = saturate(stress);
  minds[i].willpower = saturate(will);
  minds[i].drink = saturate(drink);
}
`,c0=`// Spatial hash built by counting sort, plus per-place head counts and city totals.

@group(0) @binding(0) var<uniform> P: Params;
@group(0) @binding(1) var<storage, read_write> people: array<Person>;
@group(0) @binding(3) var<storage, read> places: array<Place>;
@group(0) @binding(7) var<storage, read_write> cells: array<atomic<u32>>;
@group(0) @binding(8) var<storage, read_write> sorted: array<Neighbour>;
@group(0) @binding(9) var<storage, read_write> placeStats: array<atomic<u32>>;
@group(0) @binding(10) var<storage, read_write> stats: array<atomic<u32>>;
@group(0) @binding(11) var<storage, read_write> sums: array<u32>;

@compute @workgroup_size(256)
fn clear(@builtin(global_invocation_id) g: vec3u) {
  atomicStore(&cells[g.x], 0u);
  if (g.x < P.placeCount * 2u + P.blockCount * PARK_WORDS) { atomicStore(&placeStats[g.x], 0u); }
  if (g.x < 64u) { atomicStore(&stats[g.x], 0u); }
}

@compute @workgroup_size(256)
fn count(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= POPULATION) { return; }
  let p = people[g.x];
  atomicAdd(&cells[cellHash(cellOf(p.pos))], 1u);
  // [0] everyone here or on the way, so venues do not over-fill; [1] awake inside, which lights the windows.
  if (!roams(p.activity)) { atomicAdd(&placeStats[p.dest * 2u], 1u); }
  let pastime_ = pastime(p.activity);
  if (pastime_ != NONE) {
    let park = P.placeCount * 2u + places[p.dest].block * PARK_WORDS;
    let nth = atomicAdd(&placeStats[park + pastime_], 1u);
    if (nth < FEEDERS && isFeeding(p.activity, p.mode, p.pose)) {
      let nuts = bringsNuts(g.x, p.trip, (places[p.dest].flags >> 8u) != 0u);
      atomicStore(&placeStats[park + FEEDER_WORDS + nth], (g.x + 1u) | select(0u, NUTS, nuts));
    }
    let seats = seatsFor(p.activity);
    let seat = slotCell(p.destSlot);
    if (seat < seats.y) { atomicOr(&placeStats[park + seats.x + seat / 32u], 1u << (seat % 32u)); }
  }
  if (starSeats(p.activity) > 0u || numbered(p.activity)) {
    let seat = slotCell(p.destSlot);
    if (seat < STARS + 32u && (seat >= STARS || numbered(p.activity))) {
      atomicOr(&placeStats[P.placeCount * 2u + places[p.dest].block * PARK_WORDS + seat / 32u], 1u << (seat % 32u));
    }
  }
  if (p.mode == MODE_INSIDE && p.activity != ACT_SLEEP) { atomicAdd(&placeStats[p.place * 2u + 1u], 1u); }

  // Activities come first, then totals from 40 on.
  atomicAdd(&stats[p.activity], 1u);
  if (p.mode != MODE_INSIDE) { atomicAdd(&stats[40], 1u); }
  if (p.partner != NONE) { atomicAdd(&stats[41], 1u); }
  let deed = p.pose >> 8u;
  if (deed >= DEED_SNAP && deed <= DEED_FIGHT) { atomicAdd(&stats[46], 1u); }
  atomicAdd(&stats[42], u32(p.homesick * 100.0));
  atomicAdd(&stats[43], u32(p.hunger * 100.0));
  atomicAdd(&stats[44], u32(p.energy * 100.0));
  atomicAdd(&stats[45], u32(p.social * 100.0));
}

/// Is there someone at one of the games, or a musician, who could do with company?
fn wanting(word: u32, a: u32) -> bool {
  let shape = gameShape(a);
  let all = atomicLoad(&placeStats[word + seatsFor(a).x]);
  for (var s = 0u; s < shape.x; s++) {
    let here = (all >> (s * shape.y)) & ((1u << shape.y) - 1u);
    if (a == ACT_MUSIC) { if ((here & 1u) != 0u && countOneBits(here) < shape.y) { return true; } }
    else if (countOneBits(here) == 1u) { return true; }
  }
  return false;
}
fn post(word: u32, a: u32, yes: bool) { if (yes) { atomicOr(&placeStats[word + ON_NOW], 1u << (a - ACT_CINEMA)); } }
/// Once everyone is counted: what is on in every park and who is waiting there, and where else there is room.
@compute @workgroup_size(64)
fn notices(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= P.placeCount) { return; }
  let pl = places[g.x];
  if (gateOf(pl) != 0u) { return; }
  let word = P.placeCount * 2u + pl.block * PARK_WORDS;
  switch (pl.kind) {
    case KIND_PARK: {
      let on = offers(pl, P.time);
      var roomy = 0u;
      for (var k = 0u; k < 11u; k++) { if (((on >> k) & 1u) != 0u && atomicLoad(&placeStats[word + k]) < PASTIME_ROOM[k]) { roomy |= 1u << k; } }
      var waiting = 0u;
      for (var k = 0u; k < 5u; k++) {
        let a = array<u32, 5>(ACT_CHESS, ACT_TABLE_TENNIS, ACT_FRISBEE, ACT_BOULES, ACT_MUSIC)[k];
        if (wanting(word, a)) { waiting |= 1u << pastime(a); }
      }
      atomicStore(&placeStats[word + ROOMY], roomy);
      atomicStore(&placeStats[word + CALLING], waiting & roomy);
    }
    case KIND_CINEMA, KIND_CONCERT_HALL, KIND_MUSEUM, KIND_LIBRARY, KIND_STADIUM, KIND_FAIR, KIND_SIGHT: {
      var here = 0u;
      for (var k = 0u; k < select(1u, 4u, pl.kind == KIND_STADIUM); k++) { here += atomicLoad(&placeStats[(g.x + k) * 2u]); }
      let room = here < pl.capacity;
      let e = eventHours(pl, P.day % 7u);
      let open = P.tod > e.x - 0.8 && P.tod < e.y - 0.4;
      switch (pl.kind) {
        case KIND_CINEMA: { post(word, ACT_CINEMA, room); }
        case KIND_CONCERT_HALL: { post(word, ACT_CONCERT, room); }
        case KIND_MUSEUM: { post(word, ACT_MUSEUM, room); }
        case KIND_LIBRARY: { post(word, ACT_LIBRARY, room); }
        case KIND_STADIUM: { post(word, ACT_MATCH, room && e.x < 24.0); }
        case KIND_FAIR: { post(word, ACT_FAIR, room && open); }
        default: {
          post(word, ACT_MARKET, room && open);
          post(word, ACT_SIGHTS, here < select(pl.capacity, 60u, signOf(pl) == 0u)); // squares have to hold a whole market
        }
      }
    }
    default: {}
  }
}

var<workgroup> part: array<u32, 256>;

@compute @workgroup_size(256)
fn reduce(@builtin(global_invocation_id) g: vec3u, @builtin(local_invocation_index) l: u32, @builtin(workgroup_id) w: vec3u) {
  part[l] = atomicLoad(&cells[g.x]);
  workgroupBarrier();
  for (var s = 128u; s > 0u; s >>= 1u) {
    if (l < s) { part[l] += part[l + s]; }
    workgroupBarrier();
  }
  if (l == 0u) { sums[w.x] = part[0]; }
}

@compute @workgroup_size(1)
fn scanSums() {
  var total = 0u;
  for (var i = 0u; i < HASH_SIZE / 256u; i++) {
    let c = sums[i];
    sums[i] = total;
    total += c;
  }
}

@compute @workgroup_size(256)
fn scan(@builtin(global_invocation_id) g: vec3u, @builtin(local_invocation_index) l: u32, @builtin(workgroup_id) w: vec3u) {
  let own = atomicLoad(&cells[g.x]);
  part[l] = own;
  workgroupBarrier();
  for (var s = 1u; s < 256u; s <<= 1u) {
    // Sklansky scan: the upper half of each 2s group adds the last sum of the lower half.
    if ((l & s) != 0u) { part[l] += part[(l & ~(2u * s - 1u)) + s - 1u]; }
    workgroupBarrier();
  }
  atomicStore(&cells[g.x], sums[w.x] + part[l] - own);
}

// Scattering advances each cell's start to its end, so afterwards
// the range of cell h is [cells[h - 1], cells[h]).
@compute @workgroup_size(256)
fn scatter(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= POPULATION) { return; }
  let p = people[g.x];
  let at = atomicAdd(&cells[cellHash(cellOf(p.pos))], 1u);
  sorted[at] = Neighbour(p.pos, g.x, p.vel, p.activity | (p.mode << 8u) | (p.pose << 16u), p.partner);
}
`,l0=`// What a mind is made of, shared by think.wgsl (attention and judgement) and feel.wgsl
// (feelings and other people). Nobody ever writes to anyone else's mind: whoever is
// insulted notices it, and reacts in their own way.

@group(0) @binding(12) var<storage, read_write> minds: array<Mind>;

const NOBODY = 0x1ffffu;
const BLANK = 0xffffffffu;
const SLOTS = 4u;

// --- A thought in one word: kind, where it comes from, whom it is about, what became of it ------
fn thought(kind: u32, source: u32, about: u32) -> u32 { return kind | (source << 8u) | ((about & NOBODY) << 12u); }
fn kindOf(t: u32) -> u32 { return t & 255u; }
fn aboutOf(t: u32) -> u32 { return (t >> 12u) & NOBODY; }
fn verdictOf(t: u32) -> u32 { return t >> 29u; }
fn withVerdict(t: u32, v: u32) -> u32 { return (t & 0x1fffffffu) | (v << 29u); }
/// The same thought, whatever brought it up this time.
fn sameThought(a: u32, b: u32) -> bool { return a != BLANK && b != BLANK && ((a ^ b) & 0x1ffff0ffu) == 0u; }

/// Lasting character, six bits each: see \`packCharacter\` in people/population.ts.
fn traitOf(character: u32, k: u32) -> f32 { return f32((character >> (6u * k)) & 63u) / 63.0; }

// --- Memories: who, what happened, how it felt, when -------------------------------------------
const FADE = 130000.0; // seconds until a memory has lost two thirds of its force

/// How a memory feels by now, from -1 to 1.
fn feelingOf(m: vec2u) -> f32 {
  if (m.x == 0u) { return 0.0; }
  return (f32(m.x >> 22u) - 512.0) / 511.0 * exp(-max(P.time - bitcast<f32>(m.y), 0.0) / FADE);
}
fn whoIn(m: vec2u) -> u32 { return m.x & NOBODY; }
fn eventIn(m: vec2u) -> u32 { return (m.x >> 17u) & 31u; }

/// Keep something in mind, at the expense of whatever is faintest.
fn remember(i: u32, who: u32, event: u32, feeling: f32) {
  let what = (who & NOBODY) | (event << 17u);
  var at = 0u;
  var least = 9.0;
  var felt = feeling;
  for (var k = 0u; k < SLOTS; k++) {
    let m = minds[i].memories[k];
    let v = feelingOf(m);
    if (m.x != 0u && (m.x & 0x3fffffu) == what) { at = k; least = 0.0; felt += 0.5 * v; break; }
    if (abs(v) < least) { least = abs(v); at = k; }
  }
  if (least > abs(felt)) { return; }
  minds[i].memories[at] = vec2u(what | (u32(clamp(felt, -1.0, 1.0) * 511.0 + 512.0) << 22u), bitcast<u32>(P.time));
}

/// What someone thinks of another person because of what that one did, from about -1 to 1.
fn opinion(i: u32, who: u32) -> f32 {
  var sum = 0.0;
  for (var k = 0u; k < SLOTS; k++) {
    let m = minds[i].memories[k];
    if (m.x != 0u && whoIn(m) == who && eventIn(m) < EVENT_I_SNAPPED) { sum += feelingOf(m); }
  }
  return sum;
}
/// How sorry someone is for what they did to another person.
fn guilt(i: u32, who: u32) -> f32 {
  var sum = 0.0;
  for (var k = 0u; k < SLOTS; k++) {
    let m = minds[i].memories[k];
    if (m.x != 0u && whoIn(m) == who && eventIn(m) >= EVENT_I_SNAPPED && eventIn(m) <= EVENT_I_HIT) { sum -= feelingOf(m); }
  }
  return sum;
}

// --- A quarrel: with whom, and how far up the ladder it has gone ---------------------------------
const QUARREL_LASTS = 240.0;
fn quarrelWith(i: u32) -> u32 { return minds[i].quarrel & NOBODY; }
/// 0 once it has blown over, then one more for a sharp word, an argument, a shove and a fight.
fn rungOf(i: u32) -> u32 { return select(0u, minds[i].quarrel >> 17u, P.time - minds[i].quarrelAt < QUARREL_LASTS); }
fn climb(i: u32, who: u32, rung: u32) {
  let now = rungOf(i);
  if (now > rung && quarrelWith(i) != who) { return; } // busy with somebody worse
  minds[i].quarrel = (who & NOBODY) | (max(select(0u, now, quarrelWith(i) == who), rung) << 17u);
  minds[i].quarrelAt = P.time;
}
fn makePeace(i: u32, seconds: f32) {
  minds[i].quarrel = NOBODY;
  minds[i].quarrelAt = -1e6;
  minds[i].coolUntil = max(minds[i].coolUntil, P.time + seconds);
}

/// Let a friendship grow or suffer. Only one's own side of it.
fn bond(i: u32, who: u32, change: f32) {
  for (var f = 0u; f < FRIEND_SLOTS; f++) {
    let e = friends[i * FRIEND_SLOTS + f];
    if (e != NONE && friendId(e) == who) { friends[i * FRIEND_SLOTS + f] = packFriend(who, friendStrength(e) + change); return; }
  }
}
`,u0=`// Movement: from wherever someone is to wherever their motivation points, down
// the lift, along the pavements corner by corner, through a door and to a seat.
// Other people matter only as far as not walking through them, and to talk to.

@group(0) @binding(0) var<uniform> P: Params;
@group(0) @binding(1) var<storage, read_write> people: array<Person>;
@group(0) @binding(2) var<storage, read> profiles: array<Profile>;
@group(0) @binding(3) var<storage, read> places: array<Place>;
@group(0) @binding(4) var<storage, read> cityData: array<u32>;
@group(0) @binding(5) var<storage, read> dist: array<u32>;
@group(0) @binding(6) var<storage, read_write> friends: array<u32>;
@group(0) @binding(7) var<storage, read> cells: array<u32>;
@group(0) @binding(8) var<storage, read> sorted: array<Neighbour>;

const LIFT_SPEED = 2.6;

fn walk(a: u32, b: u32) -> f32 {
  let i = a * P.nodeCount + b;
  return f32((dist[i >> 1u] >> ((i & 1u) * 16u)) & 0xffffu) * 0.25;
}
fn nodePos(n: u32) -> vec2f { return bitcast<vec2f>(vec2u(cityData[n * 16u], cityData[n * 16u + 1u])); }
fn nodeOut(n: u32) -> vec2f { return bitcast<vec2f>(vec2u(cityData[n * 16u + 2u], cityData[n * 16u + 3u])); }
fn nodeNbr(n: u32, k: u32) -> i32 { return bitcast<i32>(cityData[n * 16u + 4u + k]); }
fn nodeLen(n: u32, k: u32) -> f32 { return bitcast<f32>(cityData[n * 16u + 8u + k]); }
/// Outward normal of the block side before (0) or after (1) a corner.
fn nodeNormal(n: u32, k: u32) -> vec2f { return unpack2x16snorm(cityData[n * 16u + 12u + k]); }

fn next(p: ptr<function, Person>) -> f32 {
  (*p).rng = (*p).rng * 747796405u + 2891336453u;
  return hash01((*p).rng);
}

fn ring(seed: f32, radius: f32) -> vec2f { return vec2f(cos(seed * TAU), sin(seed * TAU)) * radius; }

struct Spot { at: vec2f, look: vec2f, pose: u32 }

/// Benches, lawns, chess tables, the pitch and the playground. In place coordinates, like \`spotIn\`.
fn parkSpot(i: u32, p: Person, pl: Place) -> Spot {
  let cell = slotCell(p.destSlot);
  let member = slotMember(p.destSlot);
  let seat = f32(member) / 256.0;
  let seconds = P.tod * 3600.0;
  switch (p.activity) {
    case ACT_BALL: {
      // Everyone covers a patch of the pitch and closes in when the ball comes near.
      let l = lawnAt(pl.half, LAWN_PITCH);
      let ball = ballAt(pl, seconds).xz;
      let base = l.xy + l.zw * (vec2f(hash2(i, 61u), hash2(i, 62u)) * 1.8 - 0.9);
      let gap = distance(base, ball);
      let keen = 0.2 + 0.65 * exp(-gap * gap / 30.0);
      return Spot(mix(base, ball + ring(seat, 0.7), keen), ball, POSE_STAND);
    }
    case ACT_PLAY: {
      let l = lawnAt(pl.half, LAWN_PLAYGROUND);
      let turn = u32(seconds / (3.0 + 3.0 * seat) + seat * 50.0);
      let at = l.xy + l.zw * (vec2f(hash2(i, turn), hash2(i, turn + 4001u)) * 2.0 - 1.0);
      return Spot(at, l.xy, POSE_TALK);
    }
    case ACT_YOGA: {
      let m = yogaMatAt(pl.half, cell);
      return Spot(m, m + vec2f(0.0, 1.0), POSE_YOGA);
    }
    case ACT_PICNIC: {
      let b = blanketAt(pl.half, cell);
      return Spot(b + ring(f32(member % 6u) / 6.0, 0.85), b, POSE_GROUND);
    }
    case ACT_CHESS, ACT_TABLE_TENNIS, ACT_FRISBEE, ACT_BOULES, ACT_MUSIC: {
      let site = siteOf(p.activity, cell);
      let c = siteAt(p.activity, site);
      if (cell >= WATCHING) { return Spot(c + vec2f((seat - 0.5) * 1.6, select(-1.0, 1.0, (member & 1u) != 0u) * select(1.7, 1.25, p.activity == ACT_CHESS)), c, POSE_STAND); }
      let at = seatAt(p.activity, cell);
      switch (p.activity) {
        case ACT_CHESS: { return Spot(at, c, POSE_SIT); }
        case ACT_TABLE_TENNIS: { return Spot(at, c, POSE_PADDLE); }
        case ACT_FRISBEE: { return Spot(at, c, POSE_THROW); }
        case ACT_BOULES: {
          let end = c + vec2f(0.0, 2.2) * sign(c.y);
          if (u32(bowlTurn(site, pl.block, seconds).x) == cell % 6u) { return Spot(c + vec2f(0.0, -2.9) * sign(c.y), end, POSE_BOWL); }
          return Spot(at, end, POSE_STAND);
        }
        default: { return Spot(at, c, select(POSE_GROUND, POSE_STAND, (pl.flags >> 8u) != 0u)); }
      }
    }
    default: {}
  }
  let paved = (pl.flags >> 8u) != 0u;
  let how = hash2(i, p.trip & 0xffffu);
  if (cell < 48u) { // first come, first seated: sixteen benches of three
    let b = benchAt(cell % 16u);
    let along = abs(b.wz);
    let at = b.xy + along * (f32(cell / 16u) - 1.0) * 0.64;
    return Spot(at, at + b.zw, POSE_SIT);
  }
  if (p.activity == ACT_FEED) { // no bench left: on the round path, facing the lawns
    let a = hash2(i, 76u);
    return Spot(ring(a, 19.0), ring(a, 25.0), POSE_STAND);
  }
  if (!paved && (how < 0.7 || p.activity == ACT_READ)) { // on the grass, inside the ring or between the lawns
    // Around midday some lie down in the sun.
    let pose = select(POSE_GROUND, POSE_SUN, p.activity == ACT_PARK && how < 0.32 && P.tod > 10.5 && P.tod < 18.0);
    if (hash2(i, 73u) < 0.7) { // between two of the corner lawns; the other gaps are for games and music
      let q = mix(vec2f(4.8, 21.5), vec2f(0.5, 0.92) * pl.half - vec2f(1.0, 0.0), vec2f(hash2(i, 74u), hash2(i, 75u)));
      return Spot(vec2f(q.x, -q.y) * select(-1.0, 1.0, (member & 2u) != 0u), vec2f(0.0), pose);
    }
    let r = sqrt(mix(72.0, 246.0, hash2(i, 72u))); // evenly spread, and off the paths
    return Spot(ring(0.375 + (hash2(i, 71u) - 0.5) * 0.0105 * r, r), vec2f(0.0), pose);
  }
  // Standing about in small groups along the round path.
  let o = ring(f32(cell % 12u) / 12.0 + 0.04, 19.0);
  return Spot(o + ring(seat, 1.0 + 0.4 * hash01(i)), o, POSE_TALK);
}

/// Out for the day or the evening: at a show, a match, an exhibition, a market. In place coordinates.
fn outingSpot(i: u32, p: Person, me: Profile, pl: Place) -> Spot {
  let cell = slotCell(p.destSlot);
  let seat = f32(slotMember(p.destSlot)) / 256.0;
  let hw = pl.half.x;
  let hd = pl.half.y;
  let staff = p.activity == ACT_WORK;
  let show = nextShow(pl.kind, P.day % 7u, P.tod);
  let on = P.tod >= show.x;
  switch (pl.kind) {
    case KIND_STADIUM: {
      let h = pitchHalf(pl.half);
      let ball = matchBall(pl, P.tod * 3600.0);
      if (staff) { // the grass wants looking after
        let turn = u32(P.time / 240.0 + seat * 9.0);
        let at = h * (vec2f(hash2(i, turn), hash2(i, turn + 1u)) * 2.0 - 1.0) * select(vec2f(1.0), vec2f(0.0), on) + select(vec2f(0.0), vec2f(h.x + 1.5, 4.0 * seat), on);
        return Spot(at, vec2f(0.0), POSE_STAND);
      }
      if (cell >= STARS) {
        let n = cell - STARS;
        let side = select(1.0, -1.0, (n & 1u) != 0u);
        let k = n / 2u; // a keeper, four in defence, four in midfield and two up front
        if (k == 0u) { return Spot(vec2f(-side * (h.x - 1.2), clamp(ball.z * 0.25, -2.5, 2.5)), ball.xz, POSE_STAND); }
        let line = select(select(0.35, -0.1, k < 9u), -0.6, k < 5u);
        let file = select((f32(k) - 9.5) * 0.6, (f32((k - 1u) % 4u) - 1.5) * 0.46, k < 9u);
        let base = vec2f(side * line * h.x, file * h.y) + vec2f(0.45 * ball.x, 0.25 * ball.z);
        let gap = distance(base, ball.xz);
        let at = mix(base, ball.xz + ring(seat, 0.8), 0.75 * exp(-gap * gap / 40.0) * f32(on));
        return Spot(clamp(at, -h, h), ball.xz, POSE_STAND);
      }
      return Spot(standSeat(cell), ball.xz, select(POSE_SIT, POSE_CHEER, on && cheering(i, pl.block, P.tod * 3600.0)));
    }
    case KIND_CINEMA, KIND_CONCERT_HALL: {
      if (staff) { let at = vec2f((seat - 0.5) * hw, 1.2 - hd); return Spot(at, at - vec2f(0.0, 1.0), POSE_STAND); }
      if (cell >= STARS) { // up on the stage
        let n = f32(cell - STARS);
        let at = vec2f((n - 2.0) * min(1.5, hw * 0.28), hd - 1.5 - 0.5 * f32(cell & 1u));
        return Spot(at, at - vec2f(0.0, 1.0), select(POSE_STAND, POSE_TALK, on));
      }
      let at = hallSeat(pl, cell);
      return Spot(at, vec2f(0.0, hd), select(POSE_SIT, POSE_CHEER, on && pl.kind == KIND_CONCERT_HALL && cheering(i, pl.block, P.tod * 3600.0)));
    }
    case KIND_MUSEUM: {
      if (staff) { // on guard in a corner, changing now and then
        let turn = u32(P.time / 1500.0 + seat * 3.0);
        let c = vec2f(select(-1.0, 1.0, hash2(i, turn) < 0.5), select(-1.0, 1.0, hash2(i, turn + 1u) < 0.6)) * (pl.half - 0.9);
        return Spot(c, vec2f(0.0), POSE_STAND);
      }
      // From one piece to the next: pictures along three walls, and things on plinths in the middle.
      let turn = u32(P.time / 110.0 + seat * 7.0);
      let pick = hash2(i, turn * 31u + p.trip);
      let along = hash2(i, turn + 77u) * 2.0 - 1.0;
      let off = (hash2(i, turn + 5u) - 0.5) * 1.4;
      if (pick < 0.35) { let at = vec2f(along * (hw - 1.5), hd - 1.7); return Spot(at, at + vec2f(0.0, 1.0), POSE_STAND); }
      if (pick < 0.6) { let s = select(-1.0, 1.0, pick < 0.47); let at = vec2f(s * (hw - 1.6), along * (hd - 2.0)); return Spot(at, at + vec2f(s, 0.0), POSE_STAND); }
      let g = tableGrid(pl.half);
      let t = tableAt(pl.half, g, hash_u(i + turn * 977u) % (g.x * g.y));
      return Spot(t + ring(hash2(i, turn + 9u), 1.15 + 0.2 * off), t, POSE_STAND);
    }
    case KIND_LIBRARY: {
      if (staff) {
        let turn = u32(P.time / 90.0 + seat * 7.0);
        if (hash2(i, turn) < 0.55) { let c = vec2f((seat - 0.5) * (2.0 * hw - 4.0), hd - 0.9); return Spot(c, c - vec2f(0.0, 1.0), POSE_STAND); }
        let s = select(-1.0, 1.0, hash2(i, turn + 1u) < 0.5);
        let at = vec2f(s * (hw - 1.0), (hash2(i, turn + 2u) * 1.4 - 0.7) * hd); // putting books back
        return Spot(at, at + vec2f(s, 0.0), POSE_STAND);
      }
      let t = tableAt(pl.half, tableGrid(pl.half), cell / 4u);
      return Spot(t + ring(f32(cell % 4u) / 4.0 + 0.125, 0.85), t, POSE_SIT);
    }
    default: {}
  }
  if (p.activity == ACT_MARKET || p.activity == ACT_FAIR) {
    if (cell >= STARS) { // behind their own stall
      let s = stallAt(pl.kind, cell - STARS);
      let at = s.xy - vec2f(0.35 * f32(i & 1u), s.z * 0.55);
      return Spot(at, at + vec2f(0.0, s.z), POSE_TALK);
    }
    let turn = u32(P.time / 160.0 + seat * 9.0);
    let s = stallAt(pl.kind, hash_u(i * 31u + turn) % STALLS);
    let at = s.xy + vec2f((hash2(i, turn) - 0.5) * 2.6, s.z * (1.35 + 1.3 * hash2(i, turn + 3u) * hash2(i, turn + 4u)));
    return Spot(at, s.xy, select(POSE_STAND, POSE_DRINK, p.activity == ACT_FAIR && hash2(i, p.trip & 0xffffu) < 0.45));
  }
  // Sights. By the river along the railing, elsewhere all around, now and then with a picture to take.
  let turn = u32(P.time / 75.0 + seat * 5.0);
  let pose = select(POSE_STAND, POSE_PHOTO, hash2(i, turn) < 0.35);
  if (signOf(pl) == 1u) {
    let at = vec2f((hash2(i, p.trip & 0xffffu) * 2.0 - 1.0) * (hw - 0.5), hd - 0.9 - 0.7 * seat);
    return Spot(at, at + vec2f(0.0, 1.0), pose);
  }
  return Spot(ring(hash2(i, u32(P.time / 300.0 + seat)), 4.2 + 3.6 * seat), vec2f(0.0), pose);
}

/// Whoever they are playing with, playing for or listening to, once that person is there too.
fn companion(i: u32, p: Person, pl: Place) -> u32 {
  let cell = slotCell(p.destSlot);
  let site = siteOf(p.activity, cell);
  let seats = gameShape(p.activity).y;
  var at = seatAt(p.activity, site * seats); // the first seat: a player to watch, or the musician
  var reach = 1.3;
  if (cell < WATCHING) {
    if (p.activity == ACT_BOULES) { at = siteAt(p.activity, site); at.y -= 1.6 * sign(at.y); reach = 3.2; }
    else if (seats == 2u) { at = seatAt(p.activity, cell ^ 1u); reach = 0.7; } // not whoever looks on
    else if (cell % seats == 0u) { at = siteAt(p.activity, site); reach = 2.6; }
  }
  let w = toWorld(pl, at);
  let c = cellOf(vec3f(w.x, p.pos.y, w.y));
  var found = NONE;
  for (var dz = -1; dz <= 1; dz++) {
    for (var dx = -1; dx <= 1; dx++) {
      let h = cellHash(c + vec3i(dx, 0, dz));
      var k = 0u;
      if (h > 0u) { k = cells[h - 1u]; }
      let end = min(cells[h], k + 24u);
      for (; k < end; k++) {
        let q = sorted[k];
        if (q.id == i || (q.meta_ & 0xffffu) != (p.activity | (MODE_INSIDE << 8u))) { continue; }
        let r = distance(q.pos.xz, w);
        if (r < reach) { reach = r; found = q.id; }
      }
    }
  }
  return found;
}

/// Where exactly someone stands, sits or lies for what they are doing here, in place coordinates.
fn spotIn(i: u32, p: Person, me: Profile, pl: Place) -> Spot {
  let slot = p.destSlot;
  let seat = f32(slotMember(slot)) / 256.0;
  let member = slotMember(slot);
  let hw = pl.half.x;
  let hd = pl.half.y;

  if (pl.kind == KIND_HOME) {
    let r = cellRect(pl, slot);
    let c = (r.xy + r.zw) * 0.5;
    let h = (r.zw - r.xy) * 0.5;
    if (p.activity == ACT_PARTY) {
      // Mingle: drift between a few knots of guests.
      let knot = u32(hash2(i, u32(P.time / 700.0 + seat * 7.0)) * 4.0);
      let o = c + vec2f(f32(knot & 1u) - 0.5, f32(knot >> 1u) - 0.5) * h;
      return Spot(o + ring(seat, 0.75), o, POSE_DRINK);
    }
    if (p.activity == ACT_SLEEP) {
      let b = vec2f(r.x + 1.3, r.y + 1.0 + f32(member % 4u) * min(1.15, (h.y * 2.0 - 1.6) / 4.0));
      return Spot(b, b + vec2f(-1.0, 0.0), POSE_LIE);
    }
    if (p.activity == ACT_WASH) { let b = vec2f(r.z - 0.9 - f32(member % 3u) * 0.8, r.y + 0.8); return Spot(b, b - vec2f(0.0, 1.0), POSE_STAND); }
    if (p.activity == ACT_WORKOUT) { let w = c - vec2f(0.0, h.y * 0.3); return Spot(w, w + vec2f(1.0, 0.0), POSE_EXERCISE); }
    if (p.activity == ACT_VISIT) { // the chairs opposite the sofa
      let v = vec2f(r.x + 1.2 + f32(member % 4u) * 0.75, r.w - 2.6);
      return Spot(v, v + vec2f(0.0, 1.0), POSE_SIT);
    }
    if (p.activity == ACT_EAT_HOME || p.activity == ACT_WORK || p.activity == ACT_HOBBY) {
      let t = vec2f(r.z - 1.9, r.w - 1.9);
      return Spot(t + ring(f32(member) * 0.25 + 0.125, 0.8), t, POSE_SIT);
    }
    let s = vec2f(r.x + 1.0 + f32(member % 4u) * 0.75, r.w - 1.0);
    return Spot(s, s - vec2f(0.0, 1.0), POSE_SIT);
  }

  if (pl.kind == KIND_PARK) { return parkSpot(i, p, pl); }
  if (pl.kind > KIND_PARK) { return outingSpot(i, p, me, pl); }

  if (p.activity == ACT_WORK && me.work == p.place) {
    switch (pl.kind) {
      case KIND_CAFE, KIND_RESTAURANT, KIND_BAR, KIND_SHOP: {
        let turn = u32(P.time / 45.0 + seat * 11.0);
        if (hash2(i, turn) < 0.55 || pl.kind == KIND_BAR) { // behind the counter
          let c = vec2f((hash2(i, turn + 9u) - 0.5) * (2.0 * hw - 3.0), hd - 0.9);
          return Spot(c, c - vec2f(0.0, 1.0), POSE_STAND);
        }
        let g = tableGrid(pl.half);
        let c = tableAt(pl.half, g, hash_u(i + turn) % (g.x * g.y)) + vec2f(1.35, 0.0);
        return Spot(c, c - vec2f(1.0, 0.0), POSE_STAND);
      }
      case KIND_GYM: { let c = vec2f((seat - 0.5) * hw, -hd + 1.2); return Spot(c, c + vec2f(0.0, 1.0), POSE_STAND); }
      default: {
        // Desk work, with the occasional trip to the coffee machine.
        if (pl.kind != KIND_SCHOOL && hash2(i, u32(P.time / 900.0 + seat)) < 0.09) {
          let k = vec2f(toPlace(pl, pl.door).x - 2.2, 3.6 - hd);
          return Spot(k + ring(seat, 0.9), k, POSE_DRINK);
        }
        let r = cellRect(pl, slot);
        let c = (r.xy + r.zw) * 0.5 + vec2f(0.0, 0.35);
        return Spot(c, c - vec2f(0.0, 1.0), select(POSE_SIT, POSE_STAND, pl.kind == KIND_WORKSHOP));
      }
    }
  }

  // Customers.
  let g = tableGrid(pl.half);
  let n = g.x * g.y;
  if (pl.kind == KIND_SHOP) {
    let turn = u32(P.time / 50.0 + seat * 5.0);
    let t = tableAt(pl.half, g, hash_u(i + turn * 977u) % n);
    let side = select(-0.95, 0.95, hash2(i, turn) > 0.5);
    let c = t + vec2f((hash2(i, turn + 3u) - 0.5) * 2.4, side);
    return Spot(c, c - vec2f(0.0, side), POSE_STAND);
  }
  if (pl.kind == KIND_GYM) {
    let c = tableAt(pl.half, g, (slotCell(slot) + u32(P.time / 540.0 + seat)) % n) + vec2f((seat - 0.5) * 1.6, 0.9);
    return Spot(c, c - vec2f(0.0, 1.0), POSE_EXERCISE);
  }
  let settling = P.time - p.since;
  if (pl.kind == KIND_BAR && (slotCell(slot) % 5u) < 2u) { // propping up the bar
    let c = vec2f((hash2(i, slot) - 0.5) * (2.0 * hw - 2.4), hd - 2.75);
    return Spot(c, c + vec2f(0.0, 1.0), POSE_DRINK);
  }
  if (pl.kind != KIND_RESTAURANT && settling < 90.0) { // order first
    let c = vec2f((seat - 0.5) * hw, hd - 2.8);
    return Spot(c, c + vec2f(0.0, 1.0), POSE_STAND);
  }
  let t = tableAt(pl.half, g, slotCell(slot) % n);
  let stands = pl.kind == KIND_BAR;
  return Spot(t + ring(seat, select(0.85, 0.8, stands)), t, select(POSE_SIT, POSE_DRINK, stands));
}

fn spotFor(i: u32, p: Person, me: Profile, pl: Place) -> Spot {
  let s = spotIn(i, p, me, pl);
  return Spot(toWorld(pl, s.at), toWorld(pl, s.look), s.pose);
}

/// Pick the corner to walk to first and the corner to aim for.
fn startRoute(p: ptr<function, Person>, me: Profile) {
  let from_ = places[(*p).place];
  if (roams((*p).activity)) {
    (*p).mode = MODE_STREET;
    (*p).node = select(from_.nodeB, from_.nodeA, from_.distA < from_.distB);
    (*p).goalNode = roamGoal(p, me);
    return;
  }
  let to = places[(*p).dest];
  if (from_.nodeA == to.nodeA && from_.nodeB == to.nodeB) { (*p).mode = MODE_APPROACH; return; }
  (*p).mode = MODE_STREET;
  var best = 1e9;
  for (var k = 0u; k < 4u; k++) {
    let a = select(from_.nodeA, from_.nodeB, (k & 1u) != 0u);
    let b = select(to.nodeA, to.nodeB, (k & 2u) != 0u);
    let c = select(from_.distA, from_.distB, (k & 1u) != 0u) + walk(a, b) + select(to.distA, to.distB, (k & 2u) != 0u);
    if (c < best) { best = c; (*p).node = a; (*p).goalNode = b; }
  }
}

/// The next corner of a loop through one's own neighbourhood; walkers like to pass a park.
fn roamGoal(p: ptr<function, Person>, me: Profile) -> u32 {
  let home = places[me.home];
  if (((*p).activity == ACT_STROLL || (*p).activity == ACT_DOG) && next(p) < 0.35) {
    let r = next(p);
    let pk = cityData[P.nearOffset + (home.block * PLACE_KIND_COUNT + KIND_PARK) * NEAR_VENUES + u32(r * 7.99)];
    let gate = places[pk - gateOf(places[pk]) + (hash_u((*p).rng) & 3u)].nodeA;
    if (walk((*p).node, gate) < 420.0) { return gate; }
  }
  var reach = 270.0;
  switch ((*p).activity) {
    case ACT_DOG: { reach = 180.0; }
    case ACT_JOG: { reach = 450.0; }
    case ACT_CYCLE: { reach = 800.0; }
    default: {}
  }
  // Some block over there: a coarse map gives its first corner and how many it has.
  let dx = (next(p) * 2.0 - 1.0) * reach;
  let dz = (next(p) * 2.0 - 1.0) * reach;
  let m = P.mapOffset;
  let origin = bitcast<vec2f>(vec2u(cityData[m], cityData[m + 1u]));
  let size = vec2i(vec2u(cityData[m + 3u], cityData[m + 4u]));
  let at = clamp(vec2i((home.center + vec2f(dx, dz) - origin) / bitcast<f32>(cityData[m + 2u])), vec2i(0), size - 1);
  let c = cityData[m + 5u + u32(at.y * size.x + at.x)];
  return (c & 0xffffffu) + hash_u((*p).rng) % (c >> 24u);
}

/// Among neighbouring corners that get closer to the goal, take the best one,
/// give or take a few metres of personal preference.
fn nextCorner(i: u32, n: u32, goal: u32, trip: u32) -> u32 {
  let here = walk(n, goal);
  var best = goal;
  var bestCost = 1e9;
  for (var k = 0u; k < 4u; k++) {
    let m = nodeNbr(n, k);
    if (m < 0) { continue; }
    let d = walk(u32(m), goal);
    if (d >= here) { continue; }
    let c = nodeLen(n, k) + d + 9.0 * hash2(i + trip * 131071u, u32(m));
    if (c < bestCost) { bestCost = c; best = u32(m); }
  }
  return best;
}

fn turnTo(h: f32, dir: vec2f, k: f32) -> f32 {
  if (dot(dir, dir) < 1e-6) { return h; }
  let want = atan2(dir.x, dir.y);
  let d = fract((want - h) / TAU + 0.5) - 0.5;
  return h + d * TAU * min(k, 1.0);
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) g: vec3u) {
  let i = g.x;
  if (i >= POPULATION) { return; }
  var p = people[i];
  let me = profiles[i];
  let dt = P.dt;
  let from_ = p.pos.xz;
  var look = vec2f(0.0);
  var speed = me.walkSpeed;
  var goal = p.pos.xz;
  var crowdable = false;   // does this person mind others around them?
  var sociable = false;
  var rest = POSE_STAND;

  switch (p.mode) {
    case MODE_INSIDE: {
      let pl = places[p.place];
      let s = spotFor(i, p, me, pl);
      goal = s.at;
      look = s.look - p.pos.xz;
      rest = s.pose;
      speed = min(me.walkSpeed, 1.1);
      if (outdoors(pl.kind)) { speed = me.walkSpeed; }
      if (p.activity == ACT_MATCH && slotCell(p.destSlot) >= STARS && P.tod >= nextShow(KIND_STADIUM, P.day % 7u, P.tod).x) { speed = 4.2; }
      if (p.activity == ACT_BALL && distance(goal, p.pos.xz) < 14.0) { speed = 3.4; }
      if (p.activity == ACT_PLAY && distance(goal, p.pos.xz) < 24.0) { speed = 2.6; }
      p.pos.y = pl.baseY + f32(slotFloor(p.destSlot)) * pl.floorH;
      if (pl.kind == KIND_STADIUM) { p.pos.y = standRise(toPlace(pl, p.pos.xz)); }
      if (pl.kind == KIND_CONCERT_HALL && toPlace(pl, p.pos.xz).y > pl.half.y - 3.0) { p.pos.y = 0.4; } // the stage
      sociable = p.activity == ACT_BAR || p.activity == ACT_PARTY || p.activity == ACT_PARK || p.activity == ACT_CAFE
        || p.activity == ACT_PICNIC || p.activity == ACT_FAIR || p.activity == ACT_MARKET || p.activity == ACT_VISIT || p.activity == ACT_RESTAURANT || p.activity == ACT_RELAX || p.activity == ACT_EAT_HOME || rest == POSE_DRINK;
      crowdable = (pl.kind != KIND_HOME && (pl.flags & 1u) != 0u && !numbered(p.activity)) || p.activity == ACT_PARTY;
    }
    case MODE_LEAVING: {
      if (places[p.place].kind == KIND_PARK || places[p.place].kind == KIND_STADIUM) { // leave by whichever gate suits
        let q = places[p.place];
        let base = p.place - gateOf(q);
        var best = 1e9;
        for (var k = 0u; k < 4u; k++) {
          let c = distance(places[base + k].door, p.pos.xz) + walk(places[base + k].nodeA, places[p.dest].nodeA);
          if (c < best) { best = c; p.place = base + k; }
        }
      }
      let pl = places[p.place];
      let core = pl.door + inwardOf(pl) * 2.6;
      if (pl.kind == KIND_STADIUM) { p.pos.y = standRise(toPlace(pl, p.pos.xz)); }
      if (p.pos.y > 0.02 && pl.kind != KIND_STADIUM) {
        goal = core;
        if (distance(p.pos.xz, core) < 0.5) { p.pos.y = max(0.0, p.pos.y - LIFT_SPEED * dt); }
      } else {
        goal = pl.door;
        if (distance(p.pos.xz, goal) < max(0.5, speed * dt)) { startRoute(&p, me); }
      }
    }
    case MODE_STREET: {
      if ((p.trip & ON_BIKE) != 0u) { speed = 3.8 + 1.6 * me.fitnessDrive; }
      else if (p.activity == ACT_JOG) { speed = 2.5 + me.fitnessDrive; }
      else if (p.activity == ACT_STROLL) { speed *= 0.78; }
      else if (p.activity == ACT_DOG) { speed *= 0.85; }
      else if (p.activity == ACT_WORK && p.duty > 0.95) { speed *= 1.15; }
      let lane = 0.12 + 0.76 * hash2(i, p.trip);
      goal = nodePos(p.node) + nodeOut(p.node) * lane;
      if (distance(p.pos.xz, goal) < max(1.2, speed * dt * 1.1)) {
        if (p.node == p.goalNode) {
          if (roams(p.activity)) { p.goalNode = roamGoal(&p, me); }
          else { p.mode = MODE_APPROACH; }
        }
        if (p.node != p.goalNode) { p.node = nextCorner(i, p.node, p.goalNode, p.trip); }
      }
      crowdable = true;
    }
    case MODE_APPROACH: {
      let pl = places[p.dest];
      goal = pl.door;
      if (distance(p.pos.xz, goal) < max(0.9, speed * dt * 1.1)) { p.mode = MODE_ENTERING; p.place = p.dest; p.since = P.time; p.trip &= ~(ON_BIKE | WITH_DOG); }
      crowdable = distance(p.pos.xz, goal) > 3.0;
    }
    default: { // MODE_ENTERING
      let pl = places[p.place];
      let floorY = pl.baseY + f32(slotFloor(p.destSlot)) * pl.floorH;
      let core = pl.door + inwardOf(pl) * 2.6;
      goal = core;
      if (abs(floorY - p.pos.y) < 0.02) { p.mode = MODE_INSIDE; p.since = P.time; }
      else if (distance(p.pos.xz, core) < 0.6) { p.pos.y += clamp(floorY - p.pos.y, -LIFT_SPEED * dt, LIFT_SPEED * dt); }
    }
  }

  // --- Other people ------------------------------------------------------------------
  let onStreet = p.mode == MODE_STREET || p.mode == MODE_APPROACH;
  let riding = onStreet && (p.trip & ON_BIKE) != 0u;
  let hurried = riding || p.activity == ACT_JOG || (p.activity == ACT_WORK && onStreet);
  let open = onStreet && !hurried && p.chat <= 0.0 && p.chat > -1.0 && p.social > 0.25;
  if (p.chat < 0.0) { p.chat = min(0.0, p.chat + dt); }
  var push = vec2f(0.0);
  var shoved = vec2f(0.0);
  var talkTo = NONE;
  var talkAt = vec2f(0.0);
  var talkBond = -1.0;
  let deed = p.pose >> 8u; // what they are doing to their partner, if anything
  if (crowdable || sociable || deed != 0u) {
    let c = cellOf(p.pos);
    var budget = 56u;
    var nearest = 2.1;
    for (var dz = -1; dz <= 1; dz++) {
      for (var dx = -1; dx <= 1; dx++) {
        let h = cellHash(c + vec3i(dx, 0, dz));
        var k = 0u;
        if (h > 0u) { k = cells[h - 1u]; }
        let end = min(cells[h], k + 16u);
        for (; k < end && budget > 0u; k++) {
          let q = sorted[k];
          if (q.id == i || abs(q.pos.y - p.pos.y) > 1.5) { continue; }
          budget--;
          let d = p.pos.xz - q.pos.xz;
          let r = length(d);
          if (r > 3.2) { continue; }
          if (r < 0.62) {
            // Same spot exactly: split up by id so the two do not mirror each other.
            let away = select(d / max(r, 1e-4), ring(hash01(i), 1.0), r < 0.02);
            push += away * (0.62 - r) * 2.2;
          }
          if (q.partner == i && (q.meta_ >> 24u) == DEED_SHOVE && r < 1.3) { shoved += d / max(r, 1e-3) * (1.3 - r) * 3.0; }
          if (deed != 0u) { // eyes for one person only
            if (q.id == p.partner) { talkTo = q.id; talkAt = q.pos.xz; }
            continue;
          }
          let qMode = (q.meta_ >> 8u) & 255u;
          if (sociable && qMode == MODE_INSIDE && r < nearest && (q.meta_ & 255u) != ACT_SLEEP) {
            nearest = r; talkTo = q.id; talkAt = q.pos.xz;
          }
          if (onStreet && (qMode == MODE_STREET || qMode == MODE_APPROACH) && (q.partner == i || open)) {
            // Friends who bump into each other stop for a chat, unless one is off to work.
            for (var f = 0u; f < FRIEND_SLOTS; f++) {
              let e = friends[i * FRIEND_SLOTS + f];
              if (e != NONE && friendId(e) == q.id && !hurried && p.chat > -1.0
                  && (q.meta_ & 255u) != ACT_JOG && (q.meta_ & 255u) != ACT_CYCLE && (q.meta_ & 255u) != ACT_WORK) {
                talkTo = q.id; talkAt = q.pos.xz;
              }
            }
          }
          if (p.chat > 0.0 && q.id == p.partner) { talkTo = q.id; talkAt = q.pos.xz; }
        }
      }
    }
  }

  // --- Games: nobody plays alone. Until there are two, they stand and wait -----------------
  if (deed == 0u && p.mode == MODE_INSIDE && isGame(p.activity) && places[p.place].kind == KIND_PARK) {
    // Whoever it was a moment ago is most likely still there; look round for someone only now and then.
    let mate = p.partner;
    if (mate < POPULATION && ((i + P.step) & 7u) != 0u && people[mate].activity == p.activity && people[mate].mode == MODE_INSIDE && distance(people[mate].pos, p.pos) < 12.0) { talkTo = mate; }
    else { talkTo = companion(i, p, places[p.place]); }
    if (talkTo == NONE && p.activity != ACT_MUSIC) { rest = POSE_STAND; }
  }

  // --- Conversation: eases loneliness and, slowly, makes and deepens friendships --------
  if (deed != 0u) {
    if (talkTo != NONE) {
      look = talkAt - p.pos.xz;
      goal = select(p.pos.xz, talkAt, length(look) > 1.0);
      speed = 1.2;
      rest = POSE_TALK;
      switch (deed) {
        case DEED_SNAP, DEED_ARGUE: { rest = POSE_ARGUE; }
        case DEED_SHOVE: { rest = POSE_SHOVE; goal = select(p.pos.xz, talkAt, length(look) > 1.5); } // does not follow far
        case DEED_FIGHT: { rest = POSE_FIGHT; }
        default: {}
      }
    }
  } else if (onStreet) {
    if (talkTo != NONE && p.chat == 0.0) { p.chat = 45.0 + 150.0 * next(&p); }
    if (p.chat > 0.0) {
      p.chat -= dt;
      if (p.chat <= 0.0 || talkTo == NONE) { p.chat = -1200.0; talkTo = NONE; }
      else {
        look = talkAt - p.pos.xz;
        let gap = length(look);
        goal = select(p.pos.xz, talkAt, gap > 1.1);
        speed = 0.8;
        rest = POSE_TALK;
      }
    }
  }
  p.partner = talkTo;
  if (talkTo != NONE && deed == 0u) {
    var weakest = 0u;
    var weakestS = 2.0;
    for (var f = 0u; f < FRIEND_SLOTS; f++) {
      let e = friends[i * FRIEND_SLOTS + f];
      let s = select(friendStrength(e), 0.0, e == NONE);
      if (e != NONE && friendId(e) == talkTo) { talkBond = s; weakest = f; break; }
      if (s < weakestS) { weakestS = s; weakest = f; }
    }
    p.social = saturate(p.social - dt / 3600.0 * (0.12 + 0.3 * max(talkBond, 0.0) + select(0.0, 0.25, p.activity != ACT_RELAX)));
    if (next(&p) < dt / 500.0) {
      let at = i * FRIEND_SLOTS + weakest;
      if (talkBond >= 0.0) { friends[at] = packFriend(talkTo, min(1.0, talkBond + 0.01)); }
      else if (weakestS < 0.35 && hash2(min(i, talkTo), max(i, talkTo)) > 0.85) { friends[at] = packFriend(talkTo, 0.36); }
    }
  }

  // --- Walk ------------------------------------------------------------------------------
  let to = goal - p.pos.xz;
  let d = length(to);
  var v = vec2f(0.0);
  let calm = min(1.0, 0.125 / max(dt, 1e-3)); // gentler in long steps, or pull and push overshoot
  if (p.mode == MODE_INSIDE) {
    // The pull of a seat fades on the last stretch, so that it comes to rest against the push of
    // whoever sits too close. Going all the way back in one step made neighbours tremble.
    v = to / max(d, 1e-4) * min(speed, d * 4.0 * calm);
  } else if (d > 0.06) { v = to / d * min(speed, d / max(dt, 1e-3)); }
  if (crowdable) {
    let m = length(push);
    if (m > 1.0) { push /= m; }
    let limit = select(0.5 * calm, 1.2 * min(1.0, 0.4 / max(dt, 0.01)), onStreet);
    v += push * limit;
  }
  v += shoved * min(1.0, 0.4 / max(dt, 0.01));
  var q = p.pos.xz + v * dt;
  if (onStreet) {
    // Keep off the buildings: \`clear\` is how far outside the house fronts we are, \`n\` the way out.
    var clear = 1e3;
    var n = vec2f(0.0);
    if (p.mode == MODE_STREET) {
      let c = q - nodePos(p.node);
      let n0 = nodeNormal(p.node, 0u);
      let n1 = nodeNormal(p.node, 1u);
      let d0 = dot(c, n0);
      let d1 = dot(c, n1);
      // Behind both sides of an ordinary corner is inside; where the block bends inwards, behind either is.
      let first = (d0 > d1) == (n0.x * n1.y - n0.y * n1.x > 0.0);
      clear = select(d1, d0, first);
      n = select(n1, n0, first);
    } else if (!outdoors(places[p.dest].kind)) {
      n = -inwardOf(places[p.dest]);
      clear = dot(q - places[p.dest].door, n) + 0.9;
    }
    if (clear < 0.45) { q += n * (0.45 - clear); }
  }
  p.pos.x = q.x;
  p.pos.z = q.y;
  let moved = length(q - from_);
  p.vel = (q - from_) / max(dt, 1e-3);
  let pace = moved / max(dt, 1e-3);

  let travelling = d > 0.25 && pace > 0.25;
  var pose = select(rest, select(POSE_WALK, POSE_RUN, pace > 2.1), travelling);
  if (riding && pace > 0.6) { pose = POSE_CYCLE; }
  if (p.mode == MODE_INSIDE && talkTo != NONE && rest == POSE_STAND) { pose = POSE_TALK; }
  p.pose = pose | (deed << 8u);
  p.phase = fract(p.phase + min(moved * P.animScale / select(select(1.45, 2.3, pose == POSE_RUN), 4.4, pose == POSE_CYCLE), 0.3));
  if (travelling) { p.heading = turnTo(p.heading, p.vel, dt * 7.0); }
  else { p.heading = turnTo(p.heading, look, dt * 4.0); }
  people[i] = p;
}
`,d0=`// Motivation. Everyone carries pressures that build up until they do something
// about them: hunger grows from the last meal, tiredness from the last sleep,
// duty as the shift approaches, the pull of home with every hour away from it.
// They push thoughts, and so do feelings, memories and temptations. Now and then the
// loudest thought becomes conscious, and is acted on, put off or pushed away, depending
// on what it would cost and how well this person holds back. Nothing is scripted: a
// "daily routine" is just what comes of all that.

@group(0) @binding(0) var<uniform> P: Params;
@group(0) @binding(1) var<storage, read_write> people: array<Person>;
@group(0) @binding(2) var<storage, read> profiles: array<Profile>;
@group(0) @binding(3) var<storage, read> places: array<Place>;
@group(0) @binding(4) var<storage, read> cityData: array<u32>;
@group(0) @binding(5) var<storage, read> dist: array<u32>;
@group(0) @binding(6) var<storage, read_write> friends: array<u32>;
@group(0) @binding(9) var<storage, read_write> placeStats: array<atomic<u32>>;

fn walk(a: u32, b: u32) -> f32 {
  let i = a * P.nodeCount + b;
  return f32((dist[i >> 1u] >> ((i & 1u) * 16u)) & 0xffffu) * 0.25;
}

fn cornerOf(p: Person) -> u32 {
  if (p.mode == MODE_STREET) { return p.node; }
  return places[p.place].nodeA;
}
fn blockOf(p: Person) -> u32 {
  if (p.mode == MODE_STREET) { return cityData[p.node * 16u + 14u]; }
  return places[p.place].block;
}
fn nodePos(n: u32) -> vec2f { return bitcast<vec2f>(vec2u(cityData[n * 16u], cityData[n * 16u + 1u])); }

fn openHours(kind: u32, t: f32) -> f32 {
  switch (kind) {
    case KIND_CAFE: { return window(t, 6.4, 18.6, 0.2); }
    case KIND_RESTAURANT: { return max(window(t, 11.2, 14.8, 0.3), window(t, 17.2, 22.6, 0.3)); }
    case KIND_BAR: { return window(t, 16.8, 26.2, 0.4); }
    case KIND_SHOP: { return window(t, 9.0, 20.0, 0.2); }
    case KIND_GYM: { return window(t, 6.4, 22.2, 0.2); }
    case KIND_MUSEUM: { return window(t, 10.0, 18.0, 0.2) * f32(P.day % 7u != 0u); } // closed on Mondays
    case KIND_LIBRARY: { return window(t, 9.0, 20.2, 0.2) * f32(P.day % 7u != 6u); }
    default: { return window(t, 7.5, 21.0, 1.0); }
  }
}

/// How loudly a need speaks: a murmur at first, impossible to ignore near 1.
/// At full strength (2.0) it outshouts even work (1.6).
fn pressure(x: f32) -> f32 { return 2.0 * x * x; }

fn freeDay(info: u32, day: u32) -> bool { return ((info >> (16u + day % 7u)) & 1u) == 0u; }

/// Metabolism: how each need changes over \`h\` hours of the current activity.
fn live(q: Person, me: Profile, h: f32) -> Person {
  var p = q;
  let here = p.mode == MODE_INSIDE;
  let asleep = here && p.activity == ACT_SLEEP;
  p.energy += select(h / 22.0, -h / 9.4, asleep);
  p.hunger += h / select(7.5, 18.0, asleep);
  p.hygiene += h / select(22.0, 12.0, asleep);
  p.fitness += h * (0.35 + me.fitnessDrive) / 30.0;
  p.social += h * (0.35 + me.extraversion) / 9.0;
  p.fun += h / select(9.0, 60.0, asleep);
  p.errands += h / 70.0;
  // Being away from home wears on people, faster when they are tired.
  if (here && p.place == me.home) { p.homesick -= h / 1.5; }
  else { p.homesick += h * (0.6 + 1.0 * p.energy) / 14.0; }
  p.dog += h / 9.0;
  if (p.mode == MODE_STREET) {
    switch (p.activity) {
      case ACT_JOG: { p.fitness -= h / 0.75; p.hygiene += h * 1.4; p.energy += h * 0.1; p.fun -= h * 0.3; }
      case ACT_CYCLE: { p.fitness -= h / 1.1; p.hygiene += h * 0.7; p.fun -= h * 0.5; }
      case ACT_STROLL: { p.fitness -= h / 2.5; p.fun -= h / 1.5; }
      case ACT_DOG: { p.dog -= h / 0.45; p.fitness -= h / 2.5; p.fun -= h / 3.0; }
      default: {}
    }
  }
  // Waiting for someone to play with is no fun.
  if (here && !(isGame(p.activity) && p.partner == NONE)) {
    switch (p.activity) {
      case ACT_WASH: { p.hygiene -= h / 0.33; }
      case ACT_EAT_HOME: { p.hunger -= h / 0.5; p.social -= h * 0.1; }
      // An evening on the sofa is pleasant after work, but on a day off the walls close in.
      case ACT_RELAX: { p.fun -= h / select(20.0, 80.0, me.shiftLen > 0.0 && freeDay(me.info, P.day)); }
      case ACT_WORK: {
        p.social -= h / 12.0;
        // Packed lunch for those who are not fussed about eating out.
        let x = hoursSince(P.tod, me.shiftStart) / max(me.shiftLen, 1.0);
        if (x > 0.42 && x < 0.62 && me.foodie < 0.62) { p.hunger -= h / 0.6; }
      }
      case ACT_CAFE: { p.hunger -= h / 0.5; p.fun -= h * 0.2; p.social -= h * 0.15; }
      case ACT_RESTAURANT: { p.hunger -= h / 0.75; p.fun -= h * 0.25; p.social -= h * 0.25; }
      case ACT_BAR: { p.fun -= h / 2.6; p.hunger -= h * 0.12; }
      case ACT_PARTY: { p.fun -= h / 3.5; p.hunger -= h * 0.25; }
      case ACT_GYM: { p.fitness -= h / 1.0; p.hygiene += h * 0.8; }
      case ACT_PARK: { p.fun -= h / 1.6; p.social -= h * 0.1; }
      case ACT_SHOP: { p.errands -= h / 0.6; p.fun -= h * 0.15; }
      case ACT_BROWSE: { p.fun -= h / 1.3; p.errands -= h / 1.5; }
      case ACT_YOGA: { p.fitness -= h / 0.9; p.energy -= h * 0.05; p.hygiene += h * 0.3; p.fun -= h * 0.4; }
      case ACT_BALL: { p.fitness -= h / 0.9; p.fun -= h / 1.3; p.social -= h * 0.3; p.hygiene += h * 1.2; }
      case ACT_PLAY: { p.fitness -= h / 0.9; p.fun -= h / 1.3; p.social -= h * 0.4; p.hygiene += h * 0.4; }
      case ACT_PICNIC: { p.fun -= h / 1.6; p.hunger -= h / 0.8; p.social -= h * 0.2; }
      case ACT_READ: { p.fun -= h / 1.5; }
      case ACT_FEED: { p.fun -= h / 1.3; p.social -= h * 0.15; }
      case ACT_CHESS: { p.fun -= h / 1.8; p.social -= h * 0.25; }
      case ACT_TABLE_TENNIS: { p.fun -= h / 1.3; p.fitness -= h / 1.6; p.social -= h * 0.2; p.hygiene += h * 0.5; }
      case ACT_FRISBEE: { p.fun -= h / 1.3; p.fitness -= h / 2.0; p.social -= h * 0.2; p.hygiene += h * 0.3; }
      case ACT_BOULES: { p.fun -= h / 1.8; p.social -= h * 0.3; }
      case ACT_MUSIC: { p.fun -= h / 1.6; p.social -= h * 0.2; }
      case ACT_CINEMA: { p.fun -= h / 2.2; p.social -= h * 0.08; }
      case ACT_CONCERT: { p.fun -= h / 2.0; p.social -= h * 0.15; }
      case ACT_MATCH: { p.fun -= h / 1.9; p.social -= h * 0.25; if (slotCell(p.destSlot) >= STARS) { p.fitness -= h / 1.2; p.hygiene += h * 1.2; } }
      case ACT_MUSEUM, ACT_LIBRARY: { p.fun -= h / 1.7; }
      case ACT_MARKET: { p.errands -= h / 0.8; p.fun -= h / 1.7; p.hunger -= h * 0.2; p.social -= h * 0.15; }
      case ACT_FAIR: { p.fun -= h / 1.6; p.hunger -= h / 1.5; p.social -= h * 0.2; }
      case ACT_SIGHTS: { p.fun -= h / 1.5; p.fitness -= h / 5.0; }
      case ACT_VISIT: { p.fun -= h / 2.4; p.social -= h * 0.3; p.hunger -= h * 0.15; }
      case ACT_HOBBY: { p.fun -= h / 2.4; }
      case ACT_WORKOUT: { p.fitness -= h / 0.7; p.hygiene += h * 0.9; }
      default: {}
    }
  }
  p.energy = saturate(p.energy); p.hunger = saturate(p.hunger); p.hygiene = saturate(p.hygiene);
  p.fitness = saturate(p.fitness); p.social = saturate(p.social); p.fun = saturate(p.fun);
  p.errands = saturate(p.errands); p.dog = saturate(p.dog); p.homesick = saturate(p.homesick);
  return p;
}

/// How many are already at a pastime in this park, and how many fit.
fn parkWords(place: u32) -> u32 { return P.placeCount * 2u + places[place].block * PARK_WORDS; }
fn taken(place: u32, activity: u32) -> u32 { return atomicLoad(&placeStats[parkWords(place) + pastime(activity)]); }
fn room(place: u32, activity: u32) -> u32 {
  if (((offers(places[place], P.time) >> pastime(activity)) & 1u) == 0u) { return 0u; }
  return PASTIME_ROOM[pastime(activity)];
}
/// What the notice board of a park says, see \`notices\` in grid.wgsl: room for more, or someone waiting for company.
fn posted(place: u32, word: u32, activity: u32) -> bool {
  return ((atomicLoad(&placeStats[parkWords(place) + word]) >> pastime(activity)) & 1u) != 0u;
}

/// Claim a numbered seat nobody else has, or NONE if they are all gone.
fn claimSeat(place: u32, activity: u32, start: u32) -> u32 {
  let seats = seatsFor(activity);
  for (var k = 0u; k < seats.y; k++) {
    let s = (start + k) % seats.y;
    let bit = 1u << (s % 32u);
    if ((atomicOr(&placeStats[parkWords(place) + seats.x + s / 32u], bit) & bit) == 0u) { return s; }
  }
  return NONE;
}

// Games take two, and music takes a musician. Whoever is waiting for company comes first, and
// nobody sets up a second table while someone sits at one alone.
fn plays(i: u32) -> bool { return hash2(i, 4343u) < 0.1; } // the guitar
fn seatsTaken(place: u32, activity: u32) -> u32 { return atomicLoad(&placeStats[parkWords(place) + seatsFor(activity).x]); }
fn atSite(taken_: u32, shape: vec2u, site: u32) -> u32 { return (taken_ >> (site * shape.y)) & ((1u << shape.y) - 1u); }
fn chooseSeat(i: u32, all: u32, activity: u32) -> u32 {
  let shape = gameShape(activity);
  let start = hash_u(i ^ P.step);
  var empty = NONE;
  var join = NONE;
  for (var k = 0u; k < shape.x; k++) {
    let s = (start + k) % shape.x;
    let here = atSite(all, shape, s);
    let n = countOneBits(here);
    let free = s * shape.y + firstTrailingBit(~here);
    if (activity == ACT_MUSIC) {
      if ((here & 1u) == 0u) { empty = s * shape.y; } else if (n < shape.y) { join = free; }
    } else if (n == 1u) { return free; }
    else if (n == 0u) { empty = s * shape.y; }
    else if (n < shape.y) { join = free; }
  }
  if (activity == ACT_MUSIC) { return select(join, empty, plays(i) && empty != NONE); }
  return select(empty, join, join != NONE && (empty == NONE || hash2(i, P.step + 5u) < 0.6));
}
fn claimGame(i: u32, place: u32, activity: u32) -> u32 {
  let word = parkWords(place) + seatsFor(activity).x;
  for (var k = 0u; k < 6u; k++) {
    let seat = chooseSeat(i, atomicLoad(&placeStats[word]), activity);
    if (seat == NONE) { return NONE; }
    if ((atomicOr(&placeStats[word], 1u << seat) & (1u << seat)) == 0u) { return seat; }
  }
  return NONE;
}
/// Nobody came, or the others have gone home.
fn stoodUp(p: Person) -> bool {
  if (p.mode != MODE_INSIDE) { return false; }
  let waited = P.time - p.since;
  if (p.activity == ACT_BALL || p.activity == ACT_PLAY) { return waited > 600.0 && taken(p.place, p.activity) < 2u; }
  if (!isGame(p.activity)) { return false; }
  let cell = slotCell(p.destSlot);
  let shape = gameShape(p.activity);
  if (cell >= WATCHING) { return waited > 60.0 && countOneBits(atSite(seatsTaken(p.place, p.activity), shape, siteOf(p.activity, cell))) < 2u; }
  if (p.partner != NONE) { return false; }
  if (p.activity == ACT_MUSIC && cell % shape.y == 0u) { return false; } // plays for the birds
  let coming = countOneBits(atSite(seatsTaken(p.place, p.activity), shape, siteOf(p.activity, cell))) > 1u;
  return waited > select(420.0, 1500.0, coming);
}

/// Where in the park: a free bench, mat or chair, or a friend's blanket. NONE if someone was quicker.
fn pickPitch(i: u32, place: u32, activity: u32) -> u32 {
  let counter = parkWords(place) + pastime(activity);
  if (atomicAdd(&placeStats[counter], 1u) >= room(place, activity)) {
    atomicSub(&placeStats[counter], 1u);
    return NONE;
  }
  let h = hash_u(i ^ (P.step * 2654435761u));
  let member = (h & 255u) << 24u;
  switch (activity) {
    case ACT_CHESS, ACT_TABLE_TENNIS, ACT_FRISBEE, ACT_BOULES, ACT_MUSIC: {
      var seat = claimGame(i, place, activity);
      if (seat == NONE) {
        if (activity != ACT_CHESS && activity != ACT_TABLE_TENNIS) { atomicSub(&placeStats[counter], 1u); return NONE; }
        seat = WATCHING + (h >> 8u) % gameShape(activity).x; // looking on, with advice
      }
      return (seat << 8u) | member;
    }
    case ACT_YOGA: {
      let seat = claimSeat(place, activity, h >> 8u);
      return (select(seat, 60u + (h >> 8u) % 6u, seat == NONE) << 8u) | member;
    }
    case ACT_PARK, ACT_READ, ACT_FEED: {
      var seat = NONE;
      let onStone = activity == ACT_READ && (places[place].flags >> 8u) != 0u; // a square has no grass to read on
      if (onStone || hash2(i, P.step) < 0.65) { seat = claimSeat(place, activity, h >> 8u); }
      if (onStone && seat == NONE) { atomicSub(&placeStats[counter], 1u); return NONE; }
      return (select(seat, 60u + (h >> 8u) % 12u, seat == NONE) << 8u) | member;
    }
    case ACT_PICNIC: {
      for (var f = 0u; f < FRIEND_SLOTS; f++) {
        let e = friends[i * FRIEND_SLOTS + f];
        if (e == NONE) { continue; }
        let q = people[friendId(e)];
        if (q.activity == ACT_PICNIC && places[q.dest].block == places[place].block) { return (slotCell(q.destSlot) << 8u) | member; }
      }
      return (((h >> 8u) % 12u) << 8u) | member;
    }
    default: { return member; }
  }
}

/// Those with a part to play: footballers, musicians and stall keepers.
fn isStar(i: u32, age: u32, a: u32) -> bool {
  let share = 1e5 / f32(POPULATION); // as many in a small city as in a large one
  switch (a) {
    case ACT_MATCH: { return age >= 18u && age < 36u && hash2(i, 5135u) < 0.004 * share; }
    case ACT_CONCERT: { return age >= 18u && hash2(i, 5132u) < 0.0025 * share; }
    case ACT_MARKET: { return age >= 20u && hash2(i, 5136u) < 0.002 * share; }
    case ACT_FAIR: { return age >= 19u && hash2(i, 5137u) < 0.002 * share; }
    default: { return false; }
  }
}
fn venueNear(p: Person, kind: u32, k: u32) -> u32 { return cityData[P.nearOffset + (blockOf(p) * PLACE_KIND_COUNT + kind) * NEAR_VENUES + k]; }
/// Whether it is worth going to this place for this outing: open, and not full.
fn isOn(place: u32, activity: u32) -> bool {
  return ((atomicLoad(&placeStats[parkWords(place) + ON_NOW]) >> (activity - ACT_CINEMA)) & 1u) != 0u;
}
fn outingKind(a: u32) -> u32 {
  return array<u32, 8>(KIND_CINEMA, KIND_CONCERT_HALL, KIND_MUSEUM, KIND_LIBRARY, KIND_STADIUM, KIND_SIGHT, KIND_FAIR, KIND_SIGHT)[a - ACT_CINEMA];
}
/// How far one can get before the film, concert or match begins, in metres. Everything else can wait.
fn metresLeft(a: u32) -> f32 {
  if (a != ACT_CINEMA && a != ACT_CONCERT && a != ACT_MATCH) { return 1e6; }
  return (nextShow(outingKind(a), P.day % 7u, P.tod).x - P.tod + 0.1) * 4300.0;
}
/// Is there somewhere to go for this at all?
fn somewhere(p: Person, activity: u32) -> bool {
  let corner = cornerOf(p);
  let base = P.nearOffset + (blockOf(p) * PLACE_KIND_COUNT + outingKind(activity)) * NEAR_VENUES;
  let reach = metresLeft(activity);
  for (var k = 0u; k < NEAR_VENUES; k++) {
    let id = cityData[base + k];
    if (isOn(id, activity)) { if (reach > 1e5 || walk(corner, places[id].nodeA) < reach) { return true; } }
  }
  return false;
}

/// Pick a venue the way people do: nearby, not packed, a personal favourite, or where friends are.
fn chooseVenue(i: u32, p: Person, me: Profile, kind: u32, activity: u32) -> u32 {
  let corner = cornerOf(p);
  var best = venueNear(p, kind, 0u);
  var bestScore = -1e9;
  let outing = kind > KIND_PARK;
  let reach = metresLeft(activity);
  for (var k = 0u; k < NEAR_VENUES; k++) {
    let id = venueNear(p, kind, k);
    let pl = places[id];
    let crowd = f32(atomicLoad(&placeStats[id * 2u])) / f32(pl.capacity);
    let metres = walk(corner, pl.nodeA);
    var score = hash2(i, id) * (0.9 - 0.4 * me.spontaneity) + hash2(i + P.day * 131071u, id) * me.spontaneity * 0.6;
    score -= metres / select(450.0, 900.0, outing); // for an outing people go further
    if (!numbered(activity)) { score -= max(crowd - 0.7, 0.0) * 4.0; }
    if (outing && (!isOn(id, activity) || metres > reach || (id == p.place && p.activity == ACT_SIGHTS))) { score -= 99.0; }
    if (kind == KIND_PARK && !posted(id, ROOMY, activity)) { score -= 9.0; }
    if (kind == KIND_PARK && isGame(activity)) {
      if (posted(id, CALLING, activity)) { score += 1.5; } else if (activity == ACT_MUSIC && !plays(i)) { score -= 9.0; }
    }
    if (kind == KIND_BAR || kind == KIND_PARK) { score += min(crowd, 0.5) * me.extraversion * 1.5; }
    for (var f = 0u; f < FRIEND_SLOTS; f++) {
      let e = friends[i * FRIEND_SLOTS + f];
      if (e != NONE && people[friendId(e)].dest == id) { score += friendStrength(e) * 0.8; }
    }
    if (score > bestScore) { bestScore = score; best = id; }
  }
  if (outing && bestScore < -50.0) { return NONE; }
  return best;
}

/// A seat, next to a friend's if possible, or a part to play for those who have one. NONE if everything is taken.
fn pickSeat(i: u32, me: Profile, place: u32, activity: u32) -> u32 {
  let word = parkWords(place);
  let h = hash_u(i ^ (P.step * 2654435761u));
  let member = (h & 255u) << 24u;
  if (isStar(i, ageOf(me.info), activity)) {
    for (var k = 0u; k < 8u; k++) {
      let free = ~atomicLoad(&placeStats[word + STARS / 32u]) & ((1u << starSeats(activity)) - 1u);
      if (free == 0u) { break; }
      let bit = free & (~free + 1u);
      if ((atomicOr(&placeStats[word + STARS / 32u], bit) & bit) == 0u) { return ((STARS + firstTrailingBit(bit)) << 8u) | member; }
    }
  }
  if (!numbered(activity)) {
    if (atomicAdd(&placeStats[place * 2u], 1u) >= places[place].capacity) { return NONE; }
    return (((h >> 8u) & 255u) << 8u) | member;
  }
  let seats = places[place].capacity;
  var start = (h >> 8u) % seats;
  for (var f = 0u; f < FRIEND_SLOTS; f++) {
    let e = friends[i * FRIEND_SLOTS + f];
    if (e == NONE) { continue; }
    let q = people[friendId(e)];
    if (q.activity == activity && places[q.dest].block == places[place].block && slotCell(q.destSlot) < seats) { start = slotCell(q.destSlot); break; }
  }
  // The first free one from there on, a word at a time.
  let words = (seats + 31u) / 32u;
  var mask = 0xffffffffu << (start % 32u);
  for (var k = 0u; k <= words; k++) {
    let w = (start / 32u + k) % words;
    let limit = select(0xffffffffu, (1u << (seats % 32u)) - 1u, w == words - 1u && seats % 32u != 0u);
    for (var guard = 0u; guard < 6u; guard++) {
      let free = ~atomicLoad(&placeStats[word + w]) & limit & mask;
      if (free == 0u) { break; }
      let bit = free & (~free + 1u);
      if ((atomicOr(&placeStats[word + w], bit) & bit) == 0u) { return ((w * 32u + firstTrailingBit(bit)) << 8u) | member; }
    }
    mask = 0xffffffffu;
  }
  return NONE;
}

/// Join a friend's table if one is there or on the way, otherwise take any.
fn pickTable(i: u32, place: u32, activity: u32) -> u32 {
  let h = hash_u(i ^ (P.step * 2654435761u));
  var table = (h >> 8u) & 0xffffu;
  for (var f = 0u; f < FRIEND_SLOTS; f++) {
    let e = friends[i * FRIEND_SLOTS + f];
    if (e != NONE && people[friendId(e)].dest == place && people[friendId(e)].activity == activity) {
      table = slotCell(people[friendId(e)].destSlot);
      break;
    }
  }
  return (table << 8u) | ((h & 255u) << 24u);
}

fn findParty(i: u32, evening: u32) -> u32 {
  for (var f = 0u; f < FRIEND_SLOTS; f++) {
    let e = friends[i * FRIEND_SLOTS + f];
    if (e == NONE) { continue; }
    let j = friendId(e);
    let host = profiles[j];
    if (isHosting(j, host.extraversion, ageOf(host.info), evening)) { return j; }
  }
  return NONE;
}

/// A friend who is up and at home, preferably the one already being visited.
fn findHost(i: u32, p: Person, me: Profile) -> u32 {
  var found = NONE;
  for (var f = 0u; f < FRIEND_SLOTS; f++) {
    let e = friends[i * FRIEND_SLOTS + f];
    if (e == NONE) { continue; }
    let j = friendId(e);
    let home = profiles[j].home;
    let q = people[j];
    if (q.mode != MODE_INSIDE || q.place != home || home == me.home
        || !(q.activity == ACT_RELAX || q.activity == ACT_HOBBY || q.activity == ACT_EAT_HOME)) { continue; }
    if (p.activity == ACT_VISIT && p.dest == home) { return j; }
    if (found == NONE) { found = j; }
  }
  return found;
}

/// Lasting likes and dislikes, different for everyone.
fn taste(i: u32, a: u32) -> f32 { return 0.45 + 0.75 * hash2(i, 9000u + a); }

// --- Attention: a handful of thoughts compete, and the loudest becomes conscious ------------------
var<private> slotT: array<u32, SLOTS>;
var<private> slotS: array<f32, SLOTS>;
var<private> stirred: array<bool, SLOTS>;

fn resisted(t: u32) -> bool { return t != BLANK && verdictOf(t) >= VERDICT_CONTROL; }

fn wakeThoughts(i: u32) {
  for (var k = 0u; k < SLOTS; k++) {
    let s = minds[i].slots[k];
    slotT[k] = s.x;
    slotS[k] = bitcast<f32>(s.y);
    stirred[k] = false;
  }
}
/// Something pushes a thought. It takes a while to be heard, and longer once it has been pushed away.
fn offer(t: u32, strength: f32) {
  var weakest = 0u;
  var least = 9.0;
  for (var k = 0u; k < SLOTS; k++) {
    if (sameThought(slotT[k], t)) {
      slotS[k] = mix(slotS[k], strength, select(0.65, 0.03, resisted(slotT[k])));
      slotT[k] = withVerdict(t, verdictOf(slotT[k]));
      stirred[k] = true;
      return;
    }
    let hold = slotS[k] + select(0.0, 0.3, resisted(slotT[k]));
    if (hold < least) { least = hold; weakest = k; }
  }
  if (strength * 0.8 > least) {
    slotT[weakest] = withVerdict(t, VERDICT_NONE);
    slotS[weakest] = strength * 0.8;
    stirred[weakest] = true;
  }
}
/// Thoughts nobody feeds fade; the strongest of the rest is the one they are aware of.
fn focus(i: u32) -> u32 {
  var best = 0u;
  var bestS = -1.0;
  for (var k = 0u; k < SLOTS; k++) {
    if (!stirred[k]) { slotS[k] *= 0.5; if (slotS[k] < 0.04) { slotT[k] = BLANK; slotS[k] = 0.0; } }
    let s = slotS[k] * (0.9 + 0.2 * hash2(i + k * 7919u, P.step));
    if (slotT[k] != BLANK && s > bestS) { bestS = s; best = k; }
  }
  return best;
}
fn keepThoughts(i: u32) {
  for (var k = 0u; k < SLOTS; k++) { minds[i].slots[k] = vec2u(slotT[k], bitcast<u32>(slotS[k])); }
}
/// The last few conscious thoughts, latest first. Dwelling on one does not repeat it.
fn note(i: u32, t: u32) {
  if (verdictOf(t) == VERDICT_WANDER) { // the same musing again is not worth another line
    for (var k = 0u; k < SLOTS; k++) { if (sameThought(minds[i].recent[k].x, t) && P.time - bitcast<f32>(minds[i].recent[k].y) < 3600.0) { return; } }
  }
  if (sameThought(minds[i].recent[0].x, t) && verdictOf(minds[i].recent[0].x) == verdictOf(t)) { minds[i].recent[0].x = t; return; }
  for (var k = SLOTS - 1u; k > 0u; k--) { minds[i].recent[k] = minds[i].recent[k - 1u]; }
  minds[i].recent[0] = vec2u(t, bitcast<u32>(P.time));
}

// --- Judgement: how much they want to, against what it would cost and how well they can hold back --
struct Cost { harm: f32, duty: f32, risk: f32 }

/// Thoughts that need judging before anything comes of them.
struct Case { kind: u32, pull: f32, cost: Cost }
var<private> cases: array<Case, 6>;
var<private> caseCount: u32;

/// Think of doing something that has its price. \`loud\` is how much else there is to drown out.
fn propose(t: u32, loud: f32, pull: f32, c: Cost) {
  if (pull < 0.2 || caseCount >= 6u) { return; }
  cases[caseCount] = Case(kindOf(t), pull, c);
  caseCount++;
  offer(t, loud + pull);
}
fn caseOf(kind: u32) -> u32 {
  for (var k = 0u; k < caseCount; k++) { if (cases[k].kind == kind) { return k; } }
  return NONE;
}

/// Letting it out helps, for the moment.
fn afterwards(i: u32, deed: u32) {
  switch (deed) {
    case DEED_SNAP: { minds[i].anger *= 0.9; }
    case DEED_ARGUE: { minds[i].anger *= 0.78; }
    case DEED_SHOVE: { minds[i].anger *= 0.95; }
    case DEED_FIGHT: { minds[i].anger *= 0.3; makePeace(i, 7200.0); }
    default: {}
  }
}

/// Nudge a feeling up towards a level, never past it: brooding must not feed on itself.
fn stir(x: f32, level: f32, k: f32) -> f32 { return max(x, mix(x, level, k)); }
/// Nothing comes of an idle thought but a change of mood. Going over old times keeps them fresh.
fn wander(i: u32, kind: u32, who: u32, me: Profile) {
  switch (kind) {
    case THINK_WORRY: { minds[i].stress = stir(minds[i].stress, 0.2 + 0.4 * traitOf(me.character, TRAIT_WORRY), 0.02); }
    case THINK_REGRET: { minds[i].sadness = stir(minds[i].sadness, 0.3 + 0.3 * traitOf(me.character, TRAIT_CONSCIENCE), 0.05); }
    case THINK_REPLAY: {
      let bitter = opinion(i, who) < 0.0;
      if (bitter) { minds[i].anger = stir(minds[i].anger, 0.5 * traitOf(me.character, TRAIT_TEMPER), 0.1); }
      else { minds[i].joy = stir(minds[i].joy, 0.7, 0.05); }
      for (var k = 0u; k < SLOTS; k++) {
        let m = minds[i].memories[k];
        if (m.x != 0u && whoIn(m) == who) { minds[i].memories[k].y = bitcast<u32>(mix(bitcast<f32>(m.y), P.time, 0.05)); }
      }
    }
    case THINK_DAYDREAM: { minds[i].joy = stir(minds[i].joy, 0.55, 0.02); }
    case THINK_LOOK_FORWARD: { minds[i].stress *= 0.99; }
    default: {}
  }
}

/// Turn to someone, for everyone around to see.
fn begin(i: u32, p: ptr<function, Person>, deed: u32, who: u32, seconds: f32) {
  (*p).pose = ((*p).pose & 255u) | (deed << 8u);
  (*p).partner = who;
  (*p).chat = min((*p).chat, 0.0);
  minds[i].deedUntil = P.time + seconds;
}
/// Having said sorry, it weighs on them less.
fn forgiveSelf(i: u32, who: u32) {
  for (var k = 0u; k < SLOTS; k++) {
    let m = minds[i].memories[k];
    if (m.x != 0u && whoIn(m) == who && eventIn(m) >= EVENT_I_SNAPPED && eventIn(m) <= EVENT_I_HIT) { minds[i].memories[k] = vec2u(0u); }
  }
}

/// Close enough to talk to, awake, and on the same side of the wall.
fn reachable(p: Person, who: u32) -> bool {
  if (who >= POPULATION || p.mode == MODE_LEAVING || p.mode == MODE_ENTERING) { return false; }
  let q = people[who];
  let d = q.pos - p.pos;
  return abs(d.y) < 1.5 && length(d.xz) < 3.0 && (q.mode == MODE_INSIDE) == (p.mode == MODE_INSIDE) && !(q.mode == MODE_INSIDE && q.activity == ACT_SLEEP);
}
/// The last thing that happened, if it was within \`seconds\`.
fn lately(i: u32, seconds: f32) -> u32 { return select(0u, minds[i].noticed >> 17u, P.time - minds[i].noticedAt < seconds); }
/// Whether they did this for, or to, someone within the last few hours.
fn alreadyDid(i: u32, who: u32, event: u32) -> bool {
  for (var k = 0u; k < SLOTS; k++) {
    let m = minds[i].memories[k];
    if (m.x != 0u && whoIn(m) == who && eventIn(m) == event && P.time - bitcast<f32>(m.y) < 10800.0) { return true; }
  }
  return false;
}

/// What is left of someone's self-control right now, 0 to 1.
fn restraint(i: u32, p: Person, me: Profile) -> f32 {
  let m = minds[i].willpower;
  return traitOf(me.character, TRAIT_CONTROL) * (0.45 + 0.55 * m) * (1.0 - 0.55 * minds[i].drink) * (1.0 - 0.3 * p.energy)
    * (1.0 - 0.25 * minds[i].stress) * select(1.0, 0.8, ageOf(me.info) < 20u);
}
fn judge(i: u32, p: Person, me: Profile, pull: f32, c: Cost) -> u32 {
  let harm = c.harm * (0.3 + 1.2 * traitOf(me.character, TRAIT_CONSCIENCE));
  let risk = c.risk + 0.5 * minds[i].fear;
  let brake = (harm + c.duty + risk) * (0.35 + 1.5 * restraint(i, p, me));
  if (pull > brake + 0.04) { return VERDICT_ACT; }
  if (pull > brake - 0.05) { return VERDICT_LATER; }
  if (max(harm, max(c.duty, risk)) < 0.35) { return VERDICT_CONTROL; }
  if (harm >= c.duty && harm >= risk) { return select(VERDICT_CONTROL, VERDICT_CONSCIENCE, traitOf(me.character, TRAIT_CONSCIENCE) > 0.5); }
  return select(VERDICT_FEAR, VERDICT_DUTY, c.duty >= risk);
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) g: vec3u) {
  let i = g.x;
  if (i >= POPULATION) { return; }
  let me = profiles[i];
  var p = live(people[i], me, P.dt / 3600.0);
  p.think -= P.dt;
  let deed = p.pose >> 8u;
  let sobered = deed == DEED_FIGHT;
  if (deed != 0u) {
    if (P.time < minds[i].deedUntil && p.partner != NONE) { people[i] = p; return; } // fully taken up with it
    p.pose &= 255u;
    p.think = select(min(p.think, 3.0), 0.0, sobered);
    afterwards(i, deed);
  }
  if (p.think > 0.0) { people[i] = p; return; }
  p.think = 25.0 + 50.0 * hash2(i, P.step);

  let t = P.tod;
  let age = ageOf(me.info);
  let job = jobOf(me.info);
  let weekday = P.day % 7u;
  let atHome = p.place == me.home && p.mode == MODE_INSIDE;
  let evening = partyDay(t, P.day);
  var u: array<f32, ACTIVITY_COUNT>;

  // Sleep. On the eve of a free day people stay up, and lie in, a little longer.
  let tomorrow = select(P.day, P.day + 1u, t > 12.0);
  let lieIn = select(0.0, 1.3, freeDay(me.info, tomorrow) && me.shiftLen > 0.0);
  let sleepLen = hoursSince(me.wake, me.bed);
  let inBedtime = hoursSince(t, me.bed + lieIn) < sleepLen;
  let asleep = p.activity == ACT_SLEEP;
  if (inBedtime) { u[ACT_SLEEP] = smoothstep(0.02, 0.2, p.energy) * 0.7 + 0.5 * pressure(p.energy) + select(0.0, 0.7, asleep); }
  else { u[ACT_SLEEP] = select(max(p.energy - 0.9, 0.0) * 14.0, p.energy * 0.8, asleep); }

  // "I have to go to work": builds over the last three quarters of an hour before
  // they must leave, given how far away they are right now, then holds until the shift ends.
  p.duty = 0.0;
  var shiftDone = 1.0;
  var shiftLeft = 0.0;
  if (me.shiftLen > 0.0) {
    var commute = 0.0;
    if (me.work != NONE && p.place != me.work) { commute = (walk(cornerOf(p), places[me.work].nodeA) + 60.0) / 1.25 / 3600.0 + 0.05; }
    let lead = 0.75;
    let ahead = t + commute + lead;
    let x = hoursSince(ahead, me.shiftStart) - lead;
    let started = select(P.day, P.day + 6u, ahead < me.shiftStart);
    if (x < me.shiftLen && !freeDay(me.info, started)) {
      p.duty = smoothstep(-lead, 0.0, x);
      let done = x / me.shiftLen;
      shiftDone = done;
      shiftLeft = (me.shiftLen - x) * 3600.0;
      if (done > 0.42 && done < 0.62 && me.shiftLen > 6.0 && age > 14u) { p.duty = 0.3; } // break time
      if (me.work == NONE) { p.duty *= 0.5; } // freelancers negotiate with themselves
      if (P.time < minds[i].givenUntil && (minds[i].given == THINK_SKIP_WORK || minds[i].given == THINK_LEAVE_EARLY)) { p.duty *= 0.05; }
    }
  }
  u[ACT_WORK] = 1.6 * p.duty;

  // "I'm hungry". The same pressure can be answered at home, in a café or a restaurant.
  let appetite = pressure(p.hunger);
  u[ACT_EAT_HOME] = appetite * select(0.62, 1.0, atHome);
  let morning = window(t, 6.0, 10.5, 0.3);
  u[ACT_CAFE] = appetite * (0.5 + 0.75 * me.foodie + 0.12 * morning) * openHours(KIND_CAFE, t);
  u[ACT_RESTAURANT] = appetite * (0.45 + 0.85 * me.foodie) * openHours(KIND_RESTAURANT, t);

  // A meal once begun is finished: nobody gets up half fed unless something urgent calls.
  let eating = p.activity == ACT_EAT_HOME || p.activity == ACT_CAFE || p.activity == ACT_RESTAURANT;
  if (eating && p.mode == MODE_INSIDE) { u[p.activity] += smoothstep(0.02, 0.15, p.hunger) * 0.6; }

  // "I'm tired and want to go home."
  if (atHome || (p.hygiene > 0.8 && p.activity != ACT_GYM && p.activity != ACT_JOG)) { u[ACT_WASH] = smoothstep(0.3, 0.8, p.hygiene) * 1.05; }
  if (p.activity == ACT_WASH) { u[ACT_WASH] = p.hygiene * 1.5; }
  u[ACT_RELAX] = 0.15 + 0.55 * pressure(p.homesick) + 0.14 * pressure(p.energy) + 0.1 * (1.0 - me.extraversion);

  // "I need to move." Most people have one kind of sport they actually do; a few do none and just walk.
  let amuse = 0.62 * p.fun + 0.18 * p.social;
  let weekend = select(1.0, 1.25, weekday >= 5u || (weekday == 4u && t > 16.0));
  let sport = hash2(i, 4242u);
  let urge = smoothstep(0.3, 0.85, p.fitness) * (0.3 + 1.0 * me.fitnessDrive) * (1.0 - 0.5 * p.energy);
  let light = max(window(t, 5.6, 10.0, 0.6), window(t, 16.5, 20.8, 0.6));
  if (age >= 14u) {
    if (atHome || p.activity == ACT_JOG) { u[ACT_JOG] = urge * light * select(0.1, 1.1, sport < 0.12); }
    u[ACT_GYM] = urge * openHours(KIND_GYM, t) * select(0.15, 1.05, sport >= 0.12 && sport < 0.34);
    if (atHome || p.activity == ACT_WORKOUT) { u[ACT_WORKOUT] = urge * window(t, 6.0, 22.0, 0.5) * select(0.2, 1.0, sport >= 0.62 && sport < 0.74); }
    u[ACT_YOGA] = urge * max(window(t, 6.2, 11.0, 0.8), window(t, 16.8, 20.3, 0.6)) * select(0.1, 1.1, sport >= 0.48 && sport < 0.62);
  }
  if (age >= 10u && (atHome || p.activity == ACT_CYCLE)) {
    u[ACT_CYCLE] = (0.8 * urge + 0.45 * amuse) * window(t, 7.0, 21.0, 1.5) * weekend * select(0.2, 1.2, sport >= 0.34 && sport < 0.48);
  }
  if (age < 45u) {
    u[ACT_BALL] = (0.5 * urge + 0.75 * amuse) * window(t, 9.0, 20.8, 1.0) * weekend * select(0.35, 1.25, (sport >= 0.74 && sport < 0.86) || age < 17u) * taste(i, ACT_BALL);
  }
  let sporty = p.activity == ACT_JOG || p.activity == ACT_GYM || p.activity == ACT_WORKOUT || p.activity == ACT_YOGA || p.activity == ACT_CYCLE;
  if (sporty) { u[p.activity] += smoothstep(0.0, 0.3, p.fitness) * 0.35; }

  // "The dog needs to go out."
  if (age >= DOG_MIN_AGE && hash2(i, 777u) < DOG_OWNERS && (atHome || p.activity == ACT_DOG)) {
    u[ACT_DOG] = 0.6 * pressure(p.dog) * window(t, 5.6, 23.6, 0.3);
    if (p.activity == ACT_DOG) { u[ACT_DOG] += smoothstep(0.0, 0.3, p.dog) * 0.5; }
  }

  // Company and amusement.
  if (age >= 18u) {
    u[ACT_BAR] = (0.65 * p.fun + 0.6 * p.social) * (0.35 + 0.95 * me.extraversion) * openHours(KIND_BAR, t) * weekend;
    let partyTime = window(t, 19.3, 25.8, 0.3);
    if (partyTime > 0.0) {
      if (isHosting(i, me.extraversion, age, evening)) { u[ACT_PARTY] = 1.45 * partyTime; }
      else if (findParty(i, evening) != NONE) { u[ACT_PARTY] = (0.65 + 0.4 * p.social + 0.3 * me.extraversion) * partyTime; }
    }
  }
  // Everyone has their own idea of when the day is far enough along for a stroll.
  let stroll = 7.0 + 5.0 * hash2(i, P.day + 5000u);
  let day = window(t, stroll, 21.0, 2.0) * weekend;
  let senior = select(1.0, 1.25, age > 64u);
  u[ACT_PARK] = amuse * day * senior * taste(i, ACT_PARK);
  // Reading in the park is for a quiet minority; most would rather do it at home.
  u[ACT_READ] = amuse * day * (1.2 - 0.6 * me.extraversion) * select(0.45, 1.0, hash2(i, 9100u) < 0.2) * taste(i, ACT_READ);
  u[ACT_PICNIC] = (0.75 * amuse + 0.35 * appetite) * window(t, 11.0, 20.5, 1.0) * weekend * taste(i, ACT_PICNIC);
  u[ACT_CHESS] = amuse * day * select(0.55, 1.2, age > 58u) * taste(i, ACT_CHESS);
  if (age >= 9u && age < 76u) { u[ACT_TABLE_TENNIS] = (0.3 * urge + 0.9 * amuse) * day * taste(i, ACT_TABLE_TENNIS); }
  if (age >= 7u) { u[ACT_FRISBEE] = (0.3 * urge + 0.9 * amuse) * window(t, 9.5, 20.5, 1.0) * weekend * select(0.4, 1.1, age < 38u) * taste(i, ACT_FRISBEE); }
  if (age >= 12u) { u[ACT_BOULES] = amuse * day * select(0.6, 1.25, age > 48u) * taste(i, ACT_BOULES); }
  if (age >= 14u) { u[ACT_MUSIC] = amuse * window(t, 11.0, 22.0, 1.0) * weekend * select(0.95, 1.3, plays(i)) * taste(i, ACT_MUSIC); }
  // Few people feed animals, but those who do are fond of it. Pigeons and squirrels are only about by day.
  if (hash2(i, 8080u) < 0.12) { u[ACT_FEED] = 1.1 * amuse * window(t, 7.0, 19.5, 1.0) * senior; }
  if (age < 13u) { u[ACT_PLAY] = 1.3 * amuse * window(t, 8.0, 20.0, 1.0) * weekend; }
  // Just going for a walk needs no reason at all, and suits everyone who does no other sport.
  u[ACT_STROLL] = (0.8 * amuse + 0.3 * smoothstep(0.3, 1.0, p.fitness)) * window(t, 6.5, 22.5, 1.5) * weekend * senior * taste(i, ACT_STROLL);
  u[ACT_BROWSE] = 0.95 * amuse * openHours(KIND_SHOP, t) * window(t, stroll, 20.5, 2.0) * weekend * taste(i, ACT_BROWSE);
  u[ACT_HOBBY] = amuse * window(t, 7.0, 24.0, 1.0) * select(0.6, 0.88, atHome) * taste(i, ACT_HOBBY);
  let friendHome = findHost(i, p, me);
  if (friendHome != NONE && (p.activity != ACT_VISIT || profiles[friendHome].home == p.dest)) {
    u[ACT_VISIT] = (0.35 * p.fun + 0.6 * p.social) * (0.45 + 0.7 * me.extraversion) * window(t, 10.0, 22.8, 1.0) * weekend * taste(i, ACT_VISIT);
  }
  u[ACT_SHOP] = smoothstep(0.3, 1.0, p.errands) * 0.85 * openHours(KIND_SHOP, t) * weekend;

  // Going out. Films, concerts and matches begin at a fixed hour: people set off in time, and stay to the end.
  let treat = (0.8 * p.fun + 0.25 * p.social) * weekend * (1.0 - smoothstep(0.55, 0.8, p.energy)); // nobody pays to doze off
  for (var k = 0u; k < 3u; k++) {
    let a = array<u32, 3>(ACT_CINEMA, ACT_CONCERT, ACT_MATCH)[k];
    let show = nextShow(outingKind(a), weekday, t);
    if (p.activity == a && p.mode == MODE_INSIDE) {
      let come = (P.time - p.since) / 3600.0;
      if (t > show.x || (come < 1.2 && show.x - t < 1.2)) { u[a] = 1.15; } // under way, or it soon will be
      continue;
    }
    let lead = show.x - t;
    if (lead < -0.1 || lead > 1.0 || age < 10u) { continue; }
    if (isStar(i, age, a)) { u[a] = 1.5; }
    else {
      let keen = select(select(1.0, 0.95, a == ACT_CONCERT), select(0.55, 1.35, hash2(i, 5200u) < 0.2), a == ACT_MATCH); // football has its fans
      u[a] = treat * keen * taste(i, a);
    }
  }
  u[ACT_MUSEUM] = 0.8 * amuse * openHours(KIND_MUSEUM, t) * window(t, stroll, 18.0, 1.0) * weekend * senior * taste(i, ACT_MUSEUM);
  u[ACT_LIBRARY] = amuse * openHours(KIND_LIBRARY, t) * select(select(0.35, 1.1, hash2(i, 9100u) < 0.3), 1.0, age < 19u && age > 9u) * taste(i, ACT_LIBRARY);
  if (p.activity == ACT_LIBRARY && p.mode == MODE_INSIDE) { u[ACT_LIBRARY] += 0.1; }
  if (weekday == 2u || weekday == 5u) { u[ACT_MARKET] = (0.55 * amuse + 0.65 * smoothstep(0.1, 0.8, p.errands)) * window(t, 7.9, 13.8, 0.3) * taste(i, ACT_MARKET) * 1.2; }
  if (weekday >= 5u) { u[ACT_FAIR] = 1.1 * amuse * window(t, 11.5, 21.4, 0.4) * taste(i, ACT_FAIR); }
  u[ACT_SIGHTS] = 0.62 * amuse * window(t, max(stroll, 9.0), 20.5, 1.0) * weekend * senior * taste(i, ACT_SIGHTS);
  for (var a = ACT_LIBRARY; a <= ACT_FAIR; a++) {
    if (a == ACT_MATCH) { continue; }
    if (isStar(i, age, a) && u[ACT_WORK] < 0.2 && t > 7.0) { u[a] = 1.35; } // they have a stall to mind
    if (a == p.activity && a != ACT_LIBRARY && t > eventHours(places[p.dest], weekday).y) { u[a] = 0.0; }
  }

  // What has been done already today has lost some of its charm.
  for (var a = ACT_PARK; a < ACTIVITY_COUNT; a++) {
    if (((p.done >> (a - ACT_PARK)) & 1u) != 0u && a != p.activity && a != ACT_DOG && a != ACT_SHOP) { u[a] *= 0.75; }
  }

  // No free mat, blanket or place in the team within reach: think of something else.
  var roomy = 0u;
  var calling = 0u;
  for (var k = 0u; k < NEAR_VENUES; k++) {
    let word = parkWords(venueNear(p, KIND_PARK, k));
    roomy |= atomicLoad(&placeStats[word + ROOMY]);
    calling |= atomicLoad(&placeStats[word + CALLING]);
  }
  for (var a = ACT_PARK; a <= ACT_MUSIC; a++) {
    if (pastime(a) != NONE && a != p.activity && ((roomy >> pastime(a)) & 1u) == 0u) { u[a] = 0.0; }
  }

  // Someone looking for company is an invitation, above all to those who are in the same park already:
  // they are there in a minute, so nobody is kept waiting for long.
  let inPark = p.mode == MODE_INSIDE && places[p.place].kind == KIND_PARK;
  let playing = isGame(p.activity) && p.partner != NONE;
  for (var a = ACT_CHESS; a <= ACT_MUSIC; a++) {
    if (!isGame(a) || a == p.activity || u[a] < 0.15) { continue; }
    if (inPark && !playing && posted(p.place, CALLING, a)) { u[a] *= 1.9; }
    else if (((calling >> pastime(a)) & 1u) != 0u) { u[a] *= 1.1; }
    else if (a == ACT_MUSIC && !plays(i)) { u[a] = 0.0; }
  }
  if (stoodUp(p)) { u[p.activity] = 0.0; }

  // Mood colours what appeals.
  let anger = minds[i].anger;
  let sadness = minds[i].sadness;
  let stress = minds[i].stress;
  let drink = minds[i].drink;
  if (u[ACT_BAR] > 0.0) { u[ACT_BAR] = max(0.0, u[ACT_BAR] + 0.1 * (stress - 0.3)); }
  u[ACT_BAR] *= 1.0 - 0.25 * sadness;
  u[ACT_VISIT] *= 1.0 - 0.25 * sadness;
  u[ACT_JOG] *= 1.0 + 0.2 * anger;
  u[ACT_GYM] *= 1.0 + 0.2 * anger;

  // An outing that stands a chance needs somewhere to go: open, not full, and within reach in time.
  var loudest = 0.0;
  for (var a = 0u; a < ACT_CINEMA; a++) { loudest = max(loudest, u[a]); }
  if (p.activity >= ACT_CINEMA) { loudest = max(loudest, u[p.activity]); }
  for (var a = ACT_CINEMA; a <= ACT_SIGHTS; a++) {
    if (a != p.activity && u[a] > max(0.0, loudest - 0.45) && !somewhere(p, a)) { u[a] = 0.0; }
  }

  // Whims differ by person and change a few times a day. Carrying on has momentum, which stops dithering.
  let arrived = p.mode == MODE_INSIDE || roams(p.activity);
  let settled = saturate((P.time - p.since) / 2400.0);
  var carryOn = -1.0;
  var wish = p.activity;
  var wishU = -1.0;
  var other = p.activity;
  var otherU = -1.0;
  for (var a = 0u; a < ACTIVITY_COUNT; a++) {
    if (u[a] <= 0.0) { continue; }
    let v = u[a] + (hash2(i * 64u + a, P.day * 4u + u32(t / 6.0)) - 0.5) * 0.3 * (0.5 + me.spontaneity);
    if (a == p.activity) { carryOn = v + select(0.32, mix(0.3, 0.08, settled), arrived) + select(0.0, 0.25, playing); } // a game is played to the end
    else if (v > wishU) { other = wish; otherU = wishU; wish = a; wishU = v; }
    else if (v > otherU) { other = a; otherU = v; }
  }
  let yielding = P.time < minds[i].givenUntil;
  let given = minds[i].given;
  let partying = p.mode == MODE_INSIDE && (p.activity == ACT_BAR || p.activity == ACT_PARTY);
  if (yielding && ((given == THINK_ONE_MORE && partying) || (given == THINK_LIE_IN && asleep))) { carryOn += 0.7; }

  // --- What pushes itself forward -----------------------------------------------------------------
  // A wish stronger than carrying on calls for something to be done; the others only nag.
  wakeThoughts(i);
  let calls = wish != p.activity && wishU > carryOn;
  let loud = select(0.0, wishU, calls);
  if (calls) { offer(thought(wish, FROM_BODY, NOBODY), wishU + 0.25); }
  else if (!asleep && wishU > 0.15) { offer(thought(wish, FROM_BODY, NOBODY), 0.6 * wishU); }
  if (!asleep && otherU > 0.15) { offer(thought(other, FROM_BODY, NOBODY), 0.5 * otherU); }

  // Temptations speak up against whatever calls. \`whim\` makes some days harder than others.
  let lazy = 1.0 - traitOf(me.character, TRAIT_CONTROL);
  let conscience = traitOf(me.character, TRAIT_CONSCIENCE);
  let worry = traitOf(me.character, TRAIT_WORRY);
  if (!yielding && age >= 13u) {
    let whim = hash2(i, P.day + 333u);
    let rested = P.time - minds[i].givenUntil > 14400.0;
    if (partying && calls && age >= 18u && drink > 0.1) {
      propose(thought(THINK_ONE_MORE, FROM_DRINK, NOBODY), loud, 0.02 + 0.6 * drink + 0.25 * lazy + 0.1 * minds[i].joy,
        Cost(0.0, 0.5 * p.energy + select(0.45, 0.15, freeDay(me.info, tomorrow)), 0.1));
    } else if (asleep && p.mode == MODE_INSIDE && calls && p.hunger < 0.9 && rested) {
      propose(thought(THINK_LIE_IN, FROM_TIRED, NOBODY), loud, 0.6 * p.energy + 0.25 * lazy + 0.15 * stress + 0.3 * drink + 0.25 * whim, Cost(0.0, 0.38 + 0.6 * p.duty, 0.0));
    } else if (!asleep && p.duty > 0.15 && me.work != NONE && shiftDone < 0.02 && p.activity != ACT_WORK) {
      propose(thought(THINK_SKIP_WORK, FROM_STRESS, NOBODY), loud, 0.45 * whim + 0.4 * stress + 0.3 * p.energy + 0.2 * sadness + 0.3 * drink + 0.2 * lazy,
        Cost(0.0, 0.5 + 0.5 * conscience, 0.1 + 0.2 * worry));
    } else if (p.activity == ACT_WORK && p.mode == MODE_INSIDE && me.work != NONE && shiftDone > 0.7 && shiftDone < 0.95) {
      propose(thought(THINK_LEAVE_EARLY, FROM_STRESS, NOBODY), loud, 0.36 * hash2(i, P.day + 777u) + 0.2 * stress + 0.2 * p.energy + 0.2 * sadness + 0.2 * lazy,
        Cost(0.0, 0.5 + 0.5 * conscience, 0.1 + 0.2 * worry));
    }
  }

  // Other people. Anger climbs a ladder, one rung at a time, and only with someone who is there.
  let event = lately(i, 90.0);
  let rung = rungOf(i);
  var foe = NOBODY;
  if (rung > 0u) { foe = quarrelWith(i); }
  else if (event == EVENT_FOE_NEAR || (event >= EVENT_BUMPED && event <= EVENT_HIT)) { foe = minds[i].noticed & NOBODY; }
  let facing = !asleep && reachable(p, foe);
  let cool = P.time < minds[i].coolUntil;
  let duties = select(0.0, 0.35, p.activity == ACT_WORK && p.mode == MODE_INSIDE);
  if (facing && !cool) {
    let grievance = max(-opinion(i, foe), 0.0);
    let youth = select(0.0, 0.2, ageOf(profiles[foe].info) < 14u && age > 17u); // not at a child
    if (rung == 0u) { propose(thought(THINK_SNAP, FROM_ANGER, foe), loud + 0.4, anger * 1.15 + 0.15 * grievance, Cost(0.3 + youth, duties, 0.1)); }
    else { propose(thought(THINK_ARGUE, FROM_ANGER, foe), loud + 0.4, anger * 1.15 + 0.15 * grievance, Cost(0.35 + youth, duties, 0.12)); }
    // Shoving and hitting: only between grown-ups, never at home, and never out of the blue.
    let rough = age >= 18u && ageOf(profiles[foe].info) >= 18u && !(p.mode == MODE_INSIDE && places[p.place].kind == KIND_HOME);
    let violent = traitOf(me.character, TRAIT_AGGRESSION);
    if (rough && rung >= 2u) { propose(thought(THINK_SHOVE, FROM_ANGER, foe), loud + 0.45, anger * (0.45 + 1.6 * violent) + 0.15 * drink, Cost(0.6, duties, 0.25)); }
    if (rough && rung >= 3u) { propose(thought(THINK_HIT, FROM_ANGER, foe), loud + 0.5, anger * (0.65 + 1.6 * violent) + 0.2 * drink, Cost(0.7, duties, 0.3)); }
  }
  let shaken = event == EVENT_SAW_FIGHT || event == EVENT_HIT || event == EVENT_SHOVED;
  if (!asleep && ((rung > 0u && facing) || (shaken && !cool))) {
    propose(thought(THINK_WALK_AWAY, FROM_FEAR, foe), loud + 0.4, 0.15 + 0.7 * minds[i].fear + 0.2 * (1.0 - traitOf(me.character, TRAIT_TEMPER)) + 0.1 * f32(rung) - 0.4 * anger, Cost(0.0, duties, 0.1));
  }
  let mate = select(p.partner, foe, facing);
  if (!asleep && mate < POPULATION && reachable(p, mate) && anger < 0.35) {
    let sorry = guilt(i, mate);
    if (sorry > 0.1) { propose(thought(THINK_APOLOGISE, FROM_CONSCIENCE, mate), loud + 0.3, sorry * (0.6 + 0.9 * conscience), Cost(0.0, 0.0, 0.2 + 0.25 * traitOf(me.character, TRAIT_AGGRESSION))); }
    else if (minds[mate].sadness > 0.4 && opinion(i, mate) > -0.05 && !alreadyDid(i, mate, EVENT_HELPED)) {
      propose(thought(THINK_COMFORT, FROM_SOMEONE, mate), loud + 0.3, 0.1 + 0.5 * conscience + 0.2 * me.extraversion, Cost(0.0, duties, 0.3));
    }
  }
  // Someone ought to stop them.
  let fighter = minds[i].noticed & NOBODY;
  if (!asleep && age >= 18u && lately(i, 30.0) == EVENT_SAW_FIGHT && rung == 0u && reachable(p, fighter)) {
    propose(thought(THINK_STEP_IN, FROM_CONSCIENCE, fighter), loud + 0.5, 0.15 + 0.5 * conscience + 0.3 * me.extraversion, Cost(0.0, 0.0, 0.45));
  }

  // Left to itself, the mind wanders, and stays with one thing for some twenty minutes.
  if (!asleep && rung == 0u) {
    let spell = u32(P.time / 1200.0 + hash2(i, 0x51u));
    let roll = hash2(i ^ 0x3c6eu, spell);
    let m = minds[i].memories[u32(hash2(i ^ 0x71u, spell) * 3.999)];
    let felt = abs(feelingOf(m));
    if (roll < 0.35 && felt > 0.12) {
      let mine = eventIn(m) >= EVENT_I_SNAPPED && eventIn(m) != EVENT_HELPED;
      offer(thought(select(THINK_REPLAY, THINK_REGRET, mine), select(FROM_MEMORY, FROM_CONSCIENCE, mine), whoIn(m)), 0.3 + 0.7 * felt);
    } else if (roll < 0.6) { offer(thought(THINK_WORRY, FROM_STRESS, NOBODY), 0.05 + 0.4 * worry + 0.5 * stress + 0.3 * minds[i].fear); }
    else if (roll < 0.8) { offer(thought(THINK_DAYDREAM, FROM_BOREDOM, NOBODY), 0.2 + 0.35 * p.fun); }
    else { offer(thought(THINK_LOOK_FORWARD, FROM_JOY, NOBODY), 0.05 + 0.6 * minds[i].joy); }
  }

  // --- What reaches them, and what they do about it ------------------------------------------------
  var best = p.activity;
  if (sobered && !atHome && p.mode == MODE_INSIDE && p.activity != ACT_WORK) { p.homesick = max(p.homesick, 0.75); } // enough for one night
  let at = focus(i);
  let idea = slotT[at];
  let kind = kindOf(idea);
  let c = caseOf(kind);
  if (idea != BLANK && kind >= ACTIVITY_COUNT && kind < THINK_WORRY && c == NONE) { slotT[at] = BLANK; slotS[at] = 0.0; } // the moment has passed
  else if (idea != BLANK && slotS[at] > 0.1) {
    var verdict = VERDICT_WANDER;
    if (kind < ACTIVITY_COUNT) {
      verdict = select(VERDICT_LATER, VERDICT_ACT, calls && kind == wish);
      if (verdict == VERDICT_ACT) { best = wish; }
    } else if (c != NONE) {
      verdict = judge(i, p, me, cases[c].pull, cases[c].cost);
      if (verdict == VERDICT_ACT) {
        let who = aboutOf(idea);
        switch (kind) {
          case THINK_ONE_MORE: { minds[i].given = kind; minds[i].tally.w += 1u; minds[i].givenUntil = P.time + 1200.0 + 1500.0 * hash2(i, P.step); minds[i].drink = min(1.0, drink + 0.06); }
          case THINK_LIE_IN: { minds[i].given = kind; minds[i].tally.w += 1u; minds[i].givenUntil = P.time + 500.0 + 1500.0 * hash2(i, P.step); }
          case THINK_SNAP: {
            begin(i, &p, DEED_SNAP, who, 10.0);
            climb(i, who, 1u); minds[i].tally.x += 1u;
            remember(i, who, EVENT_I_SNAPPED, -0.4 * conscience);
          }
          case THINK_ARGUE: {
            begin(i, &p, DEED_ARGUE, who, 18.0 + 14.0 * hash2(i, P.step));
            climb(i, who, 2u); minds[i].tally.x += select(0u, 0x10000u, rung < 2u); bond(i, who, -0.04);
            remember(i, who, EVENT_I_ARGUED, -0.4 * conscience);
          }
          case THINK_APOLOGISE: {
            begin(i, &p, DEED_APOLOGISE, who, 12.0);
            forgiveSelf(i, who); makePeace(i, 1800.0); minds[i].tally.w += 0x10000u; bond(i, who, 0.04);
          }
          case THINK_COMFORT: {
            begin(i, &p, DEED_COMFORT, who, 20.0);
            remember(i, who, EVENT_HELPED, 0.4); minds[i].joy = min(1.0, minds[i].joy + 0.05);
          }
          case THINK_WALK_AWAY: {
            let far = rung > 1u || shaken;
            makePeace(i, 1800.0);
            minds[i].fear *= 0.6;
            p.partner = NONE;
            p.chat = -900.0;
            // Out of there, unless they have to stay or are home already.
            if (far && p.mode == MODE_INSIDE && !atHome && p.activity != ACT_WORK) { best = ACT_RELAX; p.homesick = max(p.homesick, 0.75); }
          }
          case THINK_SHOVE: {
            begin(i, &p, DEED_SHOVE, who, 10.0);
            climb(i, who, 3u); minds[i].tally.y += 1u; bond(i, who, -0.15);
            remember(i, who, EVENT_I_SHOVED, -0.2 - 0.5 * conscience);
          }
          case THINK_HIT: {
            begin(i, &p, DEED_FIGHT, who, 12.0 + 8.0 * hash2(i, P.step));
            climb(i, who, 4u); minds[i].tally.y += select(0u, 0x10000u, rung < 4u); bond(i, who, -0.4);
            remember(i, who, EVENT_I_HIT, -0.3 - 0.65 * conscience);
          }
          case THINK_STEP_IN: { begin(i, &p, DEED_STEP_IN, who, 12.0); remember(i, who, EVENT_HELPED, 0.3); }
          default: {
            minds[i].given = kind;
            minds[i].tally.w += 1u;
            minds[i].givenUntil = P.time + max(shiftLeft, 0.0);
            minds[i].stress = max(0.0, stress - 0.1);
            minds[i].tally.z += 1u;
            remember(i, NOBODY, EVENT_SKIPPED, -0.1 - 0.5 * conscience);
          }
        }
      }
    }
    if (verdict == VERDICT_WANDER) { wander(i, kind, aboutOf(idea), me); }
    note(i, withVerdict(idea, verdict));
    slotT[at] = withVerdict(idea, verdict);
    switch (verdict) {
      case VERDICT_ACT: { slotT[at] = BLANK; slotS[at] = 0.0; }
      case VERDICT_LATER: { slotS[at] *= 0.7; }
      case VERDICT_WANDER: { slotS[at] *= 0.25; }
      default: { // holding back takes something out of people
        slotS[at] *= 0.2;
        minds[i].willpower = max(0.0, minds[i].willpower - 0.012);
        minds[i].tally.z += 0x10000u;
      }
    }
    if (rung > 0u) { p.think = 4.0 + 4.0 * hash2(i, P.step); }
    // Something else was on their mind just now, but that wish will not wait long.
    if (kind >= ACTIVITY_COUNT && (calls || verdict == VERDICT_ACT)) { p.think = 8.0 + 7.0 * hash2(i, P.step); }
  }
  keepThoughts(i);

  // Shoppers move on to the next shop after a while, and sightseers to the next sight.
  let hops = best == ACT_BROWSE || (best == ACT_SIGHTS && p.activity == best && P.time - p.since > 500.0 && somewhere(p, best));
  let moveOn = hops && p.activity == best && p.mode == MODE_INSIDE && P.time - p.since > 500.0 + 700.0 * hash2(i, p.trip);

  if ((p.pose >> 8u) == 0u && (best != p.activity || moveOn)) {
    var dest = me.home;
    var slot = me.homeSlot;
    switch (best) {
      case ACT_WORK: {
        if (me.work != NONE) { dest = me.work; slot = me.workSlot; }
        else if (hash2(i, P.day + 900u) < 0.4 && openHours(KIND_CAFE, t) > 0.0) { dest = chooseVenue(i, p, me, KIND_CAFE, best); slot = pickTable(i, dest, best); }
      }
      case ACT_PARTY: {
        let host = findParty(i, evening);
        if (!isHosting(i, me.extraversion, age, evening) && host != NONE) {
          dest = profiles[host].home;
          slot = (profiles[host].homeSlot & 0xffffffu) | ((i & 255u) << 24u);
        }
      }
      case ACT_CAFE: { dest = chooseVenue(i, p, me, KIND_CAFE, best); slot = pickTable(i, dest, best); }
      case ACT_RESTAURANT: { dest = chooseVenue(i, p, me, KIND_RESTAURANT, best); slot = pickTable(i, dest, best); }
      case ACT_BAR: { dest = chooseVenue(i, p, me, KIND_BAR, best); slot = pickTable(i, dest, best); }
      case ACT_GYM: { dest = chooseVenue(i, p, me, KIND_GYM, best); slot = pickTable(i, dest, best); }
      case ACT_PARK, ACT_READ, ACT_YOGA, ACT_BALL, ACT_PICNIC, ACT_PLAY, ACT_CHESS, ACT_FEED, ACT_TABLE_TENNIS, ACT_FRISBEE, ACT_BOULES, ACT_MUSIC: { dest = chooseVenue(i, p, me, KIND_PARK, best); slot = pickPitch(i, dest, best);
        if (slot == NONE) { people[i] = p; return; } // think again in a moment
      }
      case ACT_CINEMA, ACT_CONCERT, ACT_MATCH, ACT_MUSEUM, ACT_LIBRARY, ACT_MARKET, ACT_FAIR, ACT_SIGHTS: {
        dest = chooseVenue(i, p, me, outingKind(best), best);
        if (dest != NONE) { slot = pickSeat(i, me, dest, best); }
        if (dest == NONE || slot == NONE) { people[i] = p; return; }
      }
      case ACT_BROWSE: {
        // Any nearby shop but the last one.
        let near = P.nearOffset + (blockOf(p) * PLACE_KIND_COUNT + KIND_SHOP) * NEAR_VENUES;
        let k = hash_u(i ^ (P.step * 40503u)) % 5u;
        dest = cityData[near + k];
        if (dest == p.place) { dest = cityData[near + k + 1u]; }
        slot = pickTable(i, dest, best);
      }
      case ACT_VISIT: {
        dest = profiles[friendHome].home;
        slot = (profiles[friendHome].homeSlot & 0xffffffu) | ((i & 255u) << 24u);
      }
      case ACT_SHOP: { dest = chooseVenue(i, p, me, KIND_SHOP, best); slot = pickTable(i, dest, best); }
      default: {}
    }
    let oldDest = p.dest;
    p.activity = best;
    p.dest = dest;
    p.destSlot = slot;
    p.since = P.time;
    // Bike and dog come along from home until the next door.
    var along = select(p.trip & (ON_BIKE | WITH_DOG), 0u, p.mode == MODE_INSIDE);
    if (best == ACT_CYCLE) { along = ON_BIKE; }
    if (best == ACT_DOG) { along = WITH_DOG; }
    p.trip = ((p.trip + 1u) & 0x3fffffffu) | along;
    if (best == ACT_SLEEP) { p.done = 0u; } else if (best >= ACT_PARK) { p.done |= 1u << (best - ACT_PARK); }
    p.partner = NONE;
    p.chat = min(p.chat, 0.0);

    switch (p.mode) {
      case MODE_INSIDE, MODE_LEAVING, MODE_ENTERING: {
        let there = places[dest].baseY + f32(slotFloor(slot)) * places[dest].floorH;
        let stay = dest == p.place && !roams(best);
        p.mode = select(MODE_LEAVING, select(MODE_ENTERING, MODE_INSIDE, abs(there - p.pos.y) < 0.3), stay);
      }
      case MODE_APPROACH, MODE_STREET: {
        // Changed their mind on the way: carry on from the nearest corner.
        if (p.mode == MODE_APPROACH) {
          let old = places[oldDest];
          p.node = select(old.nodeB, old.nodeA, distance(nodePos(old.nodeA), p.pos.xz) < distance(nodePos(old.nodeB), p.pos.xz));
        }
        p.mode = MODE_STREET;
        let d = places[dest];
        p.goalNode = select(d.nodeB, d.nodeA, walk(p.node, d.nodeA) + d.distA < walk(p.node, d.nodeB) + d.distB);
      }
      default: {}
    }
  }
  people[i] = p;
}
`,ev=64,tv=256,nv=.6,rv=class{device;city;time;people;minds;profiles;places;friends;placeStats;cells;sorted;stats;params;paramData=new ArrayBuffer(tv*ev);passes=[];stepIndex=0;constructor(e,t,n,r){this.device=e,this.city=t,this.time=r;let i=GPUBufferUsage.STORAGE,a=GPUBufferUsage.COPY_SRC;this.people=ru(e,`people`,n.people,i|a),this.minds=ru(e,`minds`,n.minds,i|a),this.profiles=ru(e,`profiles`,n.profiles,i|a),this.friends=ru(e,`friends`,n.friends,i|a),this.places=ru(e,`places`,av(t),i);let{data:o,nearOffset:c,mapOffset:l}=ov(t),u=ru(e,`cityData`,o,i),d=ru(e,`dist`,t.dist,i),f=(t,n)=>e.createBuffer({label:t,size:n,usage:i|a});this.cells=f(`cells`,_*4),this.sorted=f(`sorted`,s*32),this.placeStats=f(`placeStats`,t.places.length*8+t.blocks.length*128),this.stats=f(`stats`,256);let p=f(`sums`,_/256*4);this.params=e.createBuffer({label:`params`,size:tv*ev,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});let m=new Uint32Array(this.paramData);for(let e=0;e<ev;e++){let n=e*tv/4;m[n+5]=t.nodeCount,m[n+6]=t.places.length,m[n+7]=c,m[n+9]=t.blocks.length,m[n+10]=l}let h=[[0,this.params],[1,this.people],[2,this.profiles],[3,this.places],[4,u],[5,d],[6,this.friends],[7,this.cells],[8,this.sorted],[9,this.placeStats],[10,this.stats],[11,p],[12,this.minds]],g=new Map(h),v=(t,n,r)=>{let i=[0,...Object.keys(r).map(Number)],a=e.createBindGroupLayout({entries:i.map(e=>({binding:e,visibility:GPUShaderStage.COMPUTE,buffer:e===0?{type:`uniform`,hasDynamicOffset:!0,minBindingSize:48}:{type:r[e]===`read`?`read-only-storage`:`storage`}}))}),o=e.createBindGroup({layout:a,entries:i.map(e=>({binding:e,resource:e===0?{buffer:this.params,size:48}:{buffer:g.get(e)}}))}),s=e.createPipelineLayout({bindGroupLayouts:[a]});for(let[r,i]of n)this.passes.push({pipeline:e.createComputePipeline({label:r,layout:s,compute:{module:t,entryPoint:r}}),group:o,count:i})},y=e=>Math.ceil(s/e);v(nu(e,`think`,cp,l0,d0),[[`main`,y(64)]],{1:`write`,2:`read`,3:`read`,4:`read`,5:`read`,6:`write`,9:`write`,12:`write`}),v(nu(e,`grid`,cp,c0),[[`clear`,_/256],[`count`,y(256)],[`notices`,Math.ceil(t.places.length/64)],[`reduce`,_/256],[`scanSums`,1],[`scan`,_/256],[`scatter`,y(256)]],{1:`write`,3:`read`,7:`write`,8:`write`,9:`write`,10:`write`,11:`write`}),v(nu(e,`move`,cp,u0),[[`main`,y(64)]],{1:`write`,2:`read`,3:`read`,4:`read`,5:`read`,6:`write`,7:`read`,8:`read`}),v(nu(e,`feel`,cp,l0,s0),[[`main`,y(256)]],{1:`write`,2:`read`,3:`read`,6:`write`,7:`read`,8:`read`,12:`write`})}get hour(){return this.time/3600%24}get day(){return Math.floor(this.time/86400)}encode(e,t,n,r,i){if((t=Math.min(t,ev))===0)return;let a=new Float32Array(this.paramData),o=new Uint32Array(this.paramData),s=t*n/Math.max(r,1e-4);for(let e=0;e<t;e++){this.time+=n;let t=e*tv/4;a[t]=this.time,a[t+1]=n,a[t+2]=this.hour,o[t+3]=this.day,o[t+4]=this.stepIndex++,a[t+8]=Math.min(1,2.5/s)}this.device.queue.writeBuffer(this.params,0,this.paramData,0,t*tv);let c=e.beginComputePass({label:`simulation`,timestampWrites:i});for(let e=0;e<t;e++)for(let t of this.passes)c.setPipeline(t.pipeline),c.setBindGroup(0,t.group,[e*tv]),c.dispatchWorkgroups(t.count);c.end()}async fastForward(e,t=nv,n){let r=Math.ceil(e/t);for(let e=0;e<r;){let i=Math.min(ev,r-e),a=this.device.createCommandEncoder();this.encode(a,i,t,.016),this.device.queue.submit([a.finish()]),await this.device.queue.onSubmittedWorkDone(),e+=i,n?.(e/r)}}async readStats(){let e=new Uint32Array(await ou(this.device,this.stats)),t=t=>e[t]/100/s;return{activity:Array.from(e.subarray(0,39)),travelling:e[40],talking:e[41],quarrelling:e[46],homesick:t(42),hunger:t(43),tired:t(44),lonely:t(45)}}readPerson(e){return ou(this.device,this.people,e*128,128)}readMind(e){return ou(this.device,this.minds,e*176,176)}readPeople(e){return au(this.device,this.people,e,128)}async readFriends(e){return new Uint32Array(await ou(this.device,this.friends,e*8*4,32))}get cityRef(){return this.city}},iv=22;function av(e){let t=new ArrayBuffer(e.places.length*iv*4),n=new Float32Array(t),r=new Uint32Array(t);return e.places.forEach((e,t)=>{let i=t*iv;n.set([e.x,e.z,e.ax,e.az,e.hx,e.hz,e.doorX,e.doorZ,e.skewS,e.skewM,e.baseY,e.floorH],i),r[i+12]=e.floors,r[i+13]=e.kind,r[i+14]=e.nodeA,r[i+15]=e.nodeB,n[i+16]=e.distA,n[i+17]=e.distB,r[i+18]=e.nx|e.nz<<16,r[i+19]=e.capacity,r[i+20]=e.block,r[i+21]=+!!e.open|e.gate<<1|e.facilities<<3|e.sign<<8}),t}function ov(e){let{map:t}=e,n=e.nodeCount*16,r=n+e.near.length,i=new Uint32Array(r+5+t.corners.length),a=new Float32Array(i.buffer),o=new Int32Array(i.buffer);for(let t=0;t<e.nodeCount;t++){for(let n=0;n<4;n++)a[t*16+n]=e.nodePos[t*4+n],o[t*16+4+n]=e.nodeNbr[t*4+n],a[t*16+8+n]=e.nodeLen[t*4+n];i[t*16+12]=iu(e.nodeNormal[t*4],e.nodeNormal[t*4+1]),i[t*16+13]=iu(e.nodeNormal[t*4+2],e.nodeNormal[t*4+3]),i[t*16+14]=e.nodeBlock[t]}return i.set(e.near,n),a.set([t.x0,t.z0,t.cell],r),i.set([t.cols,t.rows],r+3),i.set(t.corners,r+5),{data:i,nearOffset:n,mapOffset:r}}var sv=`// Pigeons, squirrels and rats. They look at people through the same spatial hash
// people use for each other, and nobody looks at them, so one step per frame is
// enough however fast time runs.

struct Wild {
  time: f32, dt: f32,
  flyDt: f32,       // flying is slowed down when time is compressed, or nobody would see it
  tod: f32,
  origin: vec2f,    // of the height map
  cell: f32, stride: f32,
  placeCount: u32, siteCount: u32, pad0: u32, pad1: u32,
}

/// See Site in animals/habitat.ts.
struct Site {
  a: vec2f, b: vec2f, c: vec2f, d: vec2f,
  y: f32, day: f32, night: f32, block: u32,
  parks: vec2u,     // first sites of the nearest parks
  size: vec2f,
}

@group(0) @binding(0) var<uniform> W: Wild;
@group(0) @binding(1) var<storage, read_write> animals: array<Animal>;
@group(0) @binding(2) var<storage, read> sites: array<Site>;
@group(0) @binding(3) var<storage, read> people: array<Person>;
@group(0) @binding(4) var<storage, read> cells: array<u32>;
@group(0) @binding(5) var<storage, read> sorted: array<Neighbour>;
@group(0) @binding(6) var<storage, read> placeStats: array<u32>;
@group(0) @binding(7) var heights: texture_2d<u32>;
/// Which pigeon stood last in each patch of ground the size of a pigeon. Never cleared: an entry
/// only matters if that bird is still there.
@group(0) @binding(8) var<storage, read_write> footprints: array<atomic<u32>>;
/// How many animals are in each state, counted afresh every step.
@group(0) @binding(9) var<storage, read_write> census: array<atomic<u32>>;

var<private> seed: u32;
fn rand() -> f32 {
  seed = seed * 747796405u + 2891336453u;
  return hash01(seed);
}
fn ring(turn: f32, radius: f32) -> vec2f { return vec2f(cos(turn * TAU), sin(turn * TAU)) * radius; }
fn turnTo(h: f32, dir: vec2f, k: f32) -> f32 {
  if (dot(dir, dir) < 1e-6) { return h; }
  let d = fract((atan2(dir.x, dir.y) - h) / TAU + 0.5) - 0.5;
  return h + d * TAU * min(k, 1.0);
}
fn heightAt(p: vec2f) -> f32 {
  let size = vec2i(textureDimensions(heights));
  return f32(textureLoad(heights, clamp(vec2i(floor((p - W.origin) / W.cell)), vec2i(0), size - 1), 0).x);
}
fn onSite(s: Site, uv: vec2f) -> vec3f {
  let p = mix(mix(s.a, s.b, uv.x), mix(s.d, s.c, uv.x), uv.y);
  return vec3f(p.x, s.y, p.y);
}

/// Walk straight towards the goal. True on arrival.
fn walkTo(a: ptr<function, Animal>, goal: vec2f, speed: f32, stride: f32) -> bool {
  let to = goal - (*a).pos.xz;
  let d = length(to);
  let far = min(d, speed * W.dt);
  if (d > 0.01) {
    let dir = to / d;
    (*a).pos.x += dir.x * far;
    (*a).pos.z += dir.y * far;
    (*a).vel = vec3f(dir.x, 0.0, dir.y) * far / max(W.dt, 1e-3);
    (*a).heading = turnTo((*a).heading, dir, W.dt * 10.0);
  }
  (*a).phase = fract((*a).phase + min(far * W.stride / stride, 0.3));
  return d - far < 0.03;
}

// --- People ----------------------------------------------------------------------------------
/// The most alarming person within \`cells\` cells of 3 m: direction away from them, and how
/// close they seem. Whoever runs, rides, plays or has a dog along seems closer than they are.
fn alarm(p: vec3f, reach: i32, ignore: u32) -> vec3f {
  var worst = vec3f(0.0, 0.0, 99.0);
  let c = cellOf(vec3f(p.x, 0.0, p.z));
  for (var dz = -reach; dz <= reach; dz++) {
    for (var dx = -reach; dx <= reach; dx++) {
      let h = cellHash(c + vec3i(dx, 0, dz));
      var k = 0u;
      if (h > 0u) { k = cells[h - 1u]; }
      let end = min(cells[h], k + 12u);
      for (; k < end; k++) {
        let q = sorted[k];
        if (q.id == ignore || q.pos.y > 1.5) { continue; }
        let pose = (q.meta_ >> 16u) & 255u;
        if (reach < 2) { // sitting still is fine
          if (pose != POSE_WALK && pose != POSE_RUN && pose != POSE_CYCLE) { continue; }
        } else { // for rats nobody is fine, but they do not mind who is behind the wall
          let mode = (q.meta_ >> 8u) & 255u;
          if (mode != MODE_STREET && mode != MODE_APPROACH) { continue; }
        }
        let away = p.xz - q.pos.xz;
        var d = length(away);
        let act = q.meta_ & 255u;
        if (pose == POSE_RUN || pose == POSE_CYCLE) { d -= 0.9; }
        if (act == ACT_PLAY || act == ACT_DOG || act == ACT_BALL || act == ACT_FRISBEE) { d -= 1.1; }
        if (d < worst.z) { worst = vec3f(away, d); }
      }
    }
  }
  return worst;
}

/// From 0 when the nearest person is \`seen\` metres away to 1 at \`bolt\`, where they run.
fn frighten(a: ptr<function, Animal>, distance: f32, bolt: f32, seen: f32) {
  (*a).fear = max((*a).fear, saturate((seen - distance) / (seen - bolt)));
}
fn calm(a: ptr<function, Animal>, dt: f32) { (*a).fear = max(0.0, (*a).fear - dt / 12.0); }
fn rest(a: ptr<function, Animal>, seconds: f32) {
  (*a).timer = seconds;
  (*a).wait = seconds;
}

fn stillFeeding(id: u32) -> bool {
  let p = people[id];
  return isFeeding(p.activity, p.mode, p.pose);
}
/// Someone with bread (or nuts) in one of the parks near a site. Who comes is settled per animal and
/// person, more likely the closer it is, so nobody changes their mind every few seconds.
fn findFeeder(i: u32, at: vec2f, first: u32, nuts: bool, reach: f32) -> u32 {
  if (first == NONE) { return NONE; }
  let base = W.placeCount * 2u + sites[first].block * PARK_WORDS + FEEDER_WORDS;
  for (var k = 0u; k < FEEDERS; k++) {
    let w = placeStats[base + k];
    if (w == 0u || ((w & NUTS) != 0u) != nuts) { continue; }
    let id = (w & ~NUTS) - 1u;
    let p = people[id];
    let d = distance(p.pos.xz, at);
    if (hash2(i, id ^ (p.trip << 17u)) < 0.8 * exp(-d / reach)) { return id; }
  }
  return NONE;
}

// --- Pigeons ---------------------------------------------------------------------------------
/// Everyone in a flock agrees on a spot for each site, and scatters around it.
fn landing(leader: u32, site: u32, spread: f32) -> vec3f {
  let s = sites[site];
  let mid = 0.2 + 0.6 * vec2f(hash2(leader, site), hash2(leader, site + 77777u));
  let off = ring(rand(), sqrt(rand()) * spread) / s.size;
  return onSite(s, clamp(mid + off, vec2f(0.0), vec2f(1.0)));
}

fn footprint(c: vec2i) -> u32 { return hash_u(u32(c.x * 73856093) ^ u32(c.y * 19349663)) % arrayLength(&footprints); }
/// Leave a footprint, and move over a little for whoever stands too close.
fn elbowRoom(i: u32, at: vec2f) -> vec2f {
  let c = vec2i(floor(at / 0.25));
  var push = vec2f(0.0);
  for (var k = 0; k < 9; k++) {
    let j = atomicLoad(&footprints[footprint(c + vec2i(k % 3 - 1, k / 3 - 1))]);
    if (j == i || j >= PIGEONS) { continue; }
    let q = animals[j];
    let d = at - q.pos.xz;
    let r = length(d);
    if (q.state == DO_PECK && r < 0.25) { push += select(d / max(r, 1e-3), ring(hash01(i), 1.0), r < 0.01) * (0.25 - r); }
  }
  atomicStore(&footprints[footprint(c)], i);
  return push * min(0.5, W.dt * 5.0);
}

fn takeOff(a: ptr<function, Animal>, turns: f32, goal: vec3f) {
  (*a).state = DO_FLY;
  (*a).more.x = turns;
  (*a).goal = goal;
  let to = goal.xz - (*a).pos.xz;
  let d = to / max(length(to), 0.1);
  (*a).vel = vec3f(d.x * 2.5, 3.0, d.y * 2.5);
}

fn nextTurn(a: ptr<function, Animal>) {
  let p = (*a).pos.xz + ring(rand(), 35.0 + 75.0 * rand());
  (*a).goal = vec3f(p.x, max(heightAt(p), 10.0) + 6.0 + 14.0 * rand(), p.y);
}

/// Somewhere else not too far off: parks and squares, places with food, sometimes a roof; at night only roofs.
fn chooseSite(a: Animal, night: bool) -> u32 {
  var best = a.site;
  var bestScore = -1.0;
  let here = sites[a.site];
  for (var k = 0u; k < 10u; k++) {
    let r = rand() * 2.0 - 1.0;
    var id = u32(clamp(i32(a.site) + i32(r * abs(r) * 260.0), 0, i32(W.siteCount) - 1));
    if (k < 2u && here.parks[k] != NONE && !night) { id = here.parks[k] + u32(rand() * f32(PARK_SITES) * 0.999); }
    let s = sites[id];
    let score = select(s.day, s.night, night) * (0.3 + rand()) - distance(s.a, here.a) / 900.0;
    if (id != a.site && score > bestScore) { bestScore = score; best = id; }
  }
  return best;
}

fn fly(a: ptr<function, Animal>, i: u32) {
  let dt = W.flyDt;
  let pos = (*a).pos;
  let lead = animals[(*a).leader];
  let touring = (*a).more.x > 0.0;
  if ((*a).leader != i && (*a).feeder == NONE && touring) {
    // In a flock everyone keeps a place of their own beside the leader, more or less.
    if (lead.state == DO_FLY && lead.more.x > 0.0 && lead.site == (*a).site) {
      let w = W.time * 0.5 + f32(i) * 1.7;
      let own = ring(hash01(i), 1.2 + 3.6 * hash01(i + 9u)) + vec2f(sin(w), cos(w * 1.3)) * 0.8;
      (*a).goal = lead.pos + lead.vel * 0.45 + vec3f(own.x, 2.6 * (hash01(i + 5u) - 0.5) + 0.4 * sin(w * 0.7), own.y);
    } else {
      (*a).more.x = 0.0;
      (*a).goal = landing((*a).leader, (*a).site, 2.6);
    }
  }
  if ((*a).feeder != NONE && !stillFeeding((*a).feeder)) { (*a).feeder = NONE; }

  let to = (*a).goal.xz - pos.xz;
  let d = length(to);
  let dir = to / max(d, 1e-3);
  let landing_ = (*a).more.x <= 0.0;

  // Look ahead over the roofs and climb in time.
  var need = 0.0;
  for (var k = 0u; k < 3u; k++) {
    let s = array<f32, 3>(4.0, 11.0, 22.0)[k];
    if (s < d + 2.0 || !landing_) { need = max(need, heightAt(pos.xz + dir * s) + 2.0); }
  }
  var level = (*a).goal.y;
  if (landing_) { level += min(max(d - 2.0, 0.0) * 0.5, 9.0 + 9.0 * hash01(i + 3u)); }
  level = max(level, need);
  var speed = 9.0 + 1.5 * hash01(i + 1u);
  if (!landing_ && (*a).leader != i) { speed = min(speed * 1.35, 2.0 + 1.6 * d); }
  if (landing_) { speed = min(speed, 1.0 + 0.9 * d); }
  speed *= clamp(1.0 - (need - pos.y) / 16.0, 0.15, 1.0);
  if (landing_ && d < 8.0 && pos.y - (*a).goal.y > 1.5 * d + 1.0) { speed *= 0.4; }
  let want = vec3f(dir.x * speed, clamp((level - pos.y) * 1.4, -5.0, 5.5), dir.y * speed);
  let before = (*a).heading;
  var v = mix((*a).vel, want, min(1.0, dt * 2.4));
  var q = pos + v * min(dt, 1.0);

  // Never through a wall: slide along it and keep climbing.
  let here = heightAt(pos.xz);
  let clear = select(3.2, 7.0, (*a).goal.y > 2.0);
  if (d > clear || !landing_) {
    if (here > pos.y + 0.5) { // came up too close to a wall or under a tree: out into the open
      var low = here;
      var out = vec2f(0.0);
      for (var k = 0u; k < 8u; k++) {
        let r = ring(f32(k) / 8.0, 3.5);
        let h = heightAt(pos.xz + r);
        if (h < low) { low = h; out = r; }
      }
      q = vec3f(pos.x + out.x * dt, pos.y + 4.0 * dt, pos.z + out.y * dt);
    } else if (heightAt(q.xz) > q.y) {
      if (heightAt(vec2f(q.x, pos.z)) <= q.y) { q.z = pos.z; v.z = 0.0; }
      else if (heightAt(vec2f(pos.x, q.z)) <= q.y) { q.x = pos.x; v.x = 0.0; }
      else { q.x = pos.x; q.z = pos.z; v.x *= 0.5; v.z *= 0.5; }
      q.y = max(q.y, pos.y + 4.5 * dt);
    }
  }
  q.y = max(q.y, 0.01);
  (*a).pos = q;
  (*a).vel = v;
  (*a).heading = turnTo(before, v.xz, dt * 5.0);
  let bank = clamp(((*a).heading - before) / max(dt, 1e-3) * 0.5, -0.9, 0.9);
  (*a).more.z += (bank - (*a).more.z) * min(1.0, dt * 4.0);

  if (!landing_) {
    if ((*a).leader == i && d < 14.0) {
      (*a).more.x -= 1.0;
      if ((*a).more.x > 0.0) { nextTurn(a); } else { (*a).goal = landing(i, (*a).site, 1.5); }
    }
    return;
  }
  if (distance(q, (*a).goal) < max(0.35, speed * dt * 1.2)) {
    (*a).pos = (*a).goal;
    (*a).vel = vec3f(0.0);
    (*a).more.z = 0.0;
    (*a).state = select(DO_PECK, DO_PERCH, (*a).goal.y > 2.0);
    (*a).timer = 0.5 + rand();
    let s = sites[(*a).site];
    if ((*a).state == DO_PERCH) { // look out over the street or the yard
      let along = s.b - s.a;
      (*a).heading = atan2(along.y, -along.x) + select(0.0, 3.1416, rand() < 0.35) + (rand() - 0.5);
    }
  }
}

fn pigeon(i: u32) {
  var a = animals[i];
  seed = a.rng;
  calm(&a, W.flyDt);
  let night = W.tod < 5.3 + 1.2 * hash01(a.leader) || W.tod > 20.0 + 0.9 * hash01(a.leader);
  if (a.state == DO_FLY) {
    fly(&a, i);
    a.rng = seed;
    animals[i] = a;
    return;
  }

  // Life on the ground keeps time with life in the air, or fast-forwarding would leave them all up there.
  a.timer -= W.flyDt;
  a.more.y -= W.flyDt;
  if (a.feeder != NONE || a.more.w < 0.0) { a.more.w += W.flyDt; }
  a.vel = vec3f(0.0);
  let lead = animals[a.leader];
  let full = a.more.w > 60.0 + 180.0 * hash01(i + 11u);
  if (a.feeder != NONE && (full || !stillFeeding(a.feeder))) {
    // Full, or no more bread: back to the flock.
    if (full) { a.wait = 240.0 + 300.0 * rand(); a.more.w = -a.wait; }
    a.feeder = NONE;
    takeOff(&a, 0.0, landing(a.leader, lead.site, 2.6));
    a.site = lead.site;
    a.more.y = 20.0 + 60.0 * rand();
  } else if (a.feeder == NONE) {
    if (a.leader == i) {
      if (night && sites[a.site].night == 0.0) { a.more.y = min(a.more.y, 25.0 * rand() + 1.0); }
      if (a.more.y <= 0.0 && night && sites[a.site].night > 0.0) { a.more.y = 600.0; } // asleep
      if (a.more.y <= 0.0) {
        a.site = chooseSite(a, night);
        a.more.y = 45.0 + 210.0 * rand();
        takeOff(&a, floor(rand() * 3.4), landing(i, a.site, 1.5));
        if (a.more.x > 0.0) { nextTurn(&a); }
      }
    } else if (lead.site != a.site && rand() < W.flyDt * 1.8) { // the flock is leaving
      a.site = lead.site;
      takeOff(&a, 1.0, lead.pos);
    }
  }

  if (a.state == DO_PECK) {
    let scare = alarm(a.pos, 1, a.feeder);
    let bold = select(0.55, 0.3, a.feeder != NONE);
    frighten(&a, scare.z, bold, 3.0);
    if (scare.z < bold) {
      // A few wingbeats to somewhere quieter; now and then the whole flock has had enough.
      if (a.feeder == NONE && a.leader == i && rand() < 0.3) { a.more.y = 0.0; }
      let off = ring(rand(), 5.0 + 5.0 * rand()) + scare.xy * 2.0;
      let s = sites[a.site];
      var spot = onSite(s, vec2f(rand(), rand()));
      if (a.feeder != NONE) { let p = people[a.feeder]; let c = crumbsAt(a.feeder, p.pos.xz, p.heading, W.tod * 3600.0); spot = vec3f(c.x, 0.01, c.y); }
      else if (distance(spot.xz, a.pos.xz) > 25.0) { spot = vec3f(a.pos.x + off.x * 0.3, 0.01, a.pos.z + off.y * 0.3); }
      takeOff(&a, 0.0, spot);
    } else {
      if (a.timer <= 0.0) {
        a.timer = 1.5 + 5.0 * rand();
        if (a.feeder == NONE) {
          a.goal = landing(a.leader, a.site, 2.6);
          for (var k = 0u; k < 2u && a.feeder == NONE && !night && a.more.w >= 0.0; k++) { a.feeder = findFeeder(i, a.pos.xz, sites[a.site].parks[k], false, 45.0); }
        }
        if (a.feeder != NONE) {
          let p = people[a.feeder];
          let c = crumbsAt(a.feeder, p.pos.xz, p.heading, W.tod * 3600.0) + ring(rand(), 1.5 * sqrt(rand()));
          a.goal = vec3f(c.x, 0.01, c.y);
          a.timer = 1.0 + 2.5 * rand();
          if (distance(a.goal.xz, a.pos.xz) > 9.0) { takeOff(&a, 0.0, a.goal); }
        }
      }
      if (a.state == DO_PECK) {
        var goal = a.goal.xz;
        var speed = 0.35 + 0.3 * hash01(i + 2u);
        if (a.feeder != NONE) { speed = 1.1; }
        if (scare.z < 1.3) { goal = a.pos.xz + scare.xy / max(length(scare.xy), 0.05); speed = 1.2; } // step aside
        let push = elbowRoom(i, a.pos.xz);
        if (dot(push, push) > 1e-6 && distance(a.pos.xz, goal) < 0.7) { goal = a.pos.xz; a.goal = a.pos; } // near enough
        _ = walkTo(&a, goal, speed, 0.16);
        a.pos.x += push.x;
        a.pos.z += push.y;
      }
    }
  } else if (a.state == DO_PERCH) {
    if (a.timer <= 0.0) {
      a.timer = 4.0 + 6.0 * rand();
      if (!night && a.more.w >= 0.0) { a.feeder = findFeeder(i, a.pos.xz, sites[a.site].parks[0], false, 45.0); }
      if (a.feeder != NONE) { let c = people[a.feeder].pos.xz + ring(rand(), 1.8); takeOff(&a, 0.0, vec3f(c.x, 0.01, c.y)); }
    }
  }
  a.rng = seed;
  animals[i] = a;
}

// --- Squirrels -------------------------------------------------------------------------------
/// Hug the trunk, which gets thinner towards the top (see treeMesh in render/meshes.ts).
fn cling(a: ptr<function, Animal>) {
  let size = (*a).more.x;
  let y = (*a).pos.y / size;
  let r = size * select(mix(0.13, 0.09, saturate((y - 1.5) / 2.3)), mix(0.2, 0.13, y / 1.5), y < 1.5);
  let facing = vec2f(sin((*a).heading), cos((*a).heading)) * select(1.0, -1.0, (*a).state == DO_UP);
  let q = (*a).home.xz + facing * r * 0.95;
  (*a).pos.x = q.x;
  (*a).pos.z = q.y;
}
/// Squirrels stay this far from the middle of a fountain, which is 4.4 m square.
const FOUNTAIN = 3.3;
/// The same spot, or the nearest one beside the fountain if it is in the water.
fn dry(p: vec2f, fountain: vec2f) -> vec2f {
  let d = p - fountain;
  let r = length(d);
  if (r >= FOUNTAIN) { return p; }
  return fountain + select(vec2f(1.0, 0.0), d / max(r, 1e-3), r > 1e-3) * FOUNTAIN;
}
/// Walk to the goal, the shorter way round the fountain if that is in between. True on arrival.
fn hopTo(a: ptr<function, Animal>, spot: vec2f, fountain: vec2f, speed: f32, stride: f32) -> bool {
  let goal = dry(spot, fountain);
  let me = dry((*a).pos.xz, fountain) - fountain;
  let to = goal - fountain - me;
  let nearest = me + to * saturate(-dot(me, to) / max(dot(to, to), 1e-6));
  if (length(nearest) > FOUNTAIN - 0.02) { return walkTo(a, goal, speed, stride); }
  // Along the tangent, and a little past where it touches, so that there is always some way to go.
  let past = 0.5;
  let turn = acos(min(FOUNTAIN / length(me), 1.0)) + past;
  let angle = atan2(me.y, me.x) + select(-turn, turn, me.x * to.y - me.y * to.x >= 0.0);
  _ = walkTo(a, fountain + vec2f(cos(angle), sin(angle)) * FOUNTAIN / cos(past), speed, stride);
  return false;
}
fn squirrel(i: u32) {
  var a = animals[i];
  seed = a.rng;
  a.timer -= W.dt;
  calm(&a, W.dt);
  a.vel = vec3f(0.0);
  let size = a.more.x;
  let crown = 3.3 * size;
  let park = sites[a.site];
  let fountain = (park.a + park.c) * 0.5;
  let night = W.tod < 6.0 || W.tod > 20.3;
  let scare = alarm(a.pos, 1, a.feeder);
  frighten(&a, scare.z, 1.9, 3.0);
  let grounded = a.state == DO_FORAGE || a.state == DO_DIG || a.state == DO_CARRY || a.state == DO_BEG;
  if (grounded && scare.z < 1.9) { a.state = DO_BOLT; a.feeder = NONE; }
  if (a.feeder != NONE && !stillFeeding(a.feeder)) { a.feeder = NONE; if (a.state == DO_BEG) { a.state = DO_DIG; } }

  // Where on the trunk to go up: the side they come from.
  let from_ = a.pos.xz - a.home.xz;
  let side = select(from_ / max(length(from_), 1e-3), vec2f(1.0, 0.0), length(from_) < 0.02);
  let trunk = a.home.xz + side * (0.19 * size + 0.05);
  var decide = false;

  switch (a.state) {
    case DO_CROWN: {
      if (a.timer <= 0.0) {
        rest(&a, 3.0 + 5.0 * rand());
        let foot = a.home.xz + ring(rand(), 0.19 * size + 0.05);
        if (!night && alarm(vec3f(foot.x, 0.0, foot.y), 1, NONE).z > 3.0) {
          a.pos = vec3f(foot.x, crown, foot.y);
          let out = foot - a.home.xz;
          a.heading = atan2(out.x, out.y);
          a.state = DO_DOWN;
        }
      }
    }
    case DO_DOWN: {
      a.pos.y = max(0.0, a.pos.y - 1.5 * W.dt);
      a.phase = fract(a.phase + min(1.5 * W.dt * W.stride / 0.3, 0.3));
      if (a.pos.y <= 0.0) { decide = true; }
      if (scare.z < 1.9) { a.state = DO_UP; a.heading += 3.1416; }
      cling(&a);
    }
    case DO_UP: {
      a.pos.y += 2.4 * W.dt;
      a.phase = fract(a.phase + min(2.4 * W.dt * W.stride / 0.3, 0.3));
      if (a.pos.y >= crown) { a.state = DO_CROWN; a.home.y = 0.0; rest(&a, 8.0 + 35.0 * rand()); }
      cling(&a);
    }
    case DO_FORAGE: { if (hopTo(&a, a.goal.xz, fountain, 1.5, 0.42)) { a.state = DO_DIG; rest(&a, 2.0 + 5.0 * rand()); } }
    case DO_DIG: {
      if (a.timer <= 0.0) {
        if (rand() < 0.35) { a.home.y = 1.0; a.state = DO_CARRY; } else { decide = true; }
      }
    }
    case DO_BEG: {
      let p = people[a.feeder];
      let h = p.heading + (hash2(i, a.feeder) - 0.5) * 1.6;
      let spot = p.pos.xz + vec2f(sin(h), cos(h)) * 0.95;
      if (hopTo(&a, spot, fountain, 1.7, 0.42)) {
        a.heading = turnTo(a.heading, p.pos.xz - a.pos.xz, W.dt * 6.0);
        if (a.timer <= 0.0) { a.home.y = 1.0; a.state = DO_CARRY; a.feeder = NONE; } // got one
      } else { rest(&a, 3.0 + 6.0 * rand()); }
    }
    default: { // DO_CARRY, DO_BOLT
      if (hopTo(&a, trunk, fountain, select(2.0, 4.6, a.state == DO_BOLT), 0.5)) {
        let inwards = a.home.xz - a.pos.xz;
        a.heading = atan2(inwards.x, inwards.y);
        a.state = DO_UP;
      }
    }
  }
  if (decide) {
    a.state = DO_FORAGE;
    if (night) { a.state = DO_CARRY; }
    else {
      a.feeder = findFeeder(i, a.pos.xz, sites[a.site].parks[0], true, 90.0);
      if (a.feeder != NONE) { a.state = DO_BEG; rest(&a, 3.0 + 6.0 * rand()); }
      else {
        // Under the trees nearby, but always inside the park and not in the fountain.
        let to = a.home.xz + ring(rand(), 2.0 + 12.0 * rand()) - park.a;
        let e1 = (park.b - park.a) / park.size.x;
        let e2 = (park.d - park.a) / park.size.y;
        let uv = clamp(vec2f(dot(to, e1), dot(to, e2)) / park.size, vec2f(0.02), vec2f(0.98));
        a.goal = onSite(park, uv);
        let q = dry(a.goal.xz, fountain);
        a.goal.x = q.x;
        a.goal.z = q.y;
      }
    }
  }
  a.rng = seed;
  animals[i] = a;
}

// --- Rats ------------------------------------------------------------------------------------
/// Keep to the wall as long as possible: along it first, then out to the spot.
fn sneak(a: ptr<function, Animal>, goal: vec2f, speed: f32) -> bool {
  let wall = (*a).more.xy;
  let out = vec2f(wall.y, -wall.x);
  let me = vec2f(dot((*a).pos.xz - (*a).home.xz, wall), dot((*a).pos.xz - (*a).home.xz, out));
  let to = vec2f(dot(goal - (*a).home.xz, wall), dot(goal - (*a).home.xz, out));
  var next = to;
  if (abs(to.x - me.x) > 0.9) { next = vec2f(select(me.x, to.x, me.y < 0.35), 0.12); }
  let last = all(next == to);
  return walkTo(a, (*a).home.xz + wall * next.x + out * next.y, speed, 0.2) && last;
}

fn rat(i: u32) {
  var a = animals[i];
  seed = a.rng;
  a.timer -= W.dt;
  calm(&a, W.dt);
  a.vel = vec3f(0.0);
  let wall = a.more.xy;
  let out = vec2f(wall.y, -wall.x);
  // From inside the hole there is no hurry to look.
  if (a.state == DO_HIDDEN && a.timer > 0.0) { a.rng = seed; animals[i] = a; return; }
  let scare = alarm(a.pos, 2, NONE);
  frighten(&a, scare.z, 3.8, 6.0);
  if (a.state != DO_HIDDEN && a.state != DO_FLEE && scare.z < 3.8) { a.state = DO_FLEE; }
  var pick = false;
  switch (a.state) {
    case DO_HIDDEN: {
      a.home.y = 0.0;
      rest(&a, 2.0 + 7.0 * rand());
      let dark = W.tod < 6.0 || W.tod > 20.5;
      if (scare.z > 5.0 && rand() < select(0.45, 0.8, dark)) { pick = true; a.phase = 0.0; }
    }
    case DO_SCURRY: { if (sneak(&a, a.goal.xz, 1.25)) { a.state = DO_SNIFF; rest(&a, 1.0 + 4.0 * rand()); } }
    case DO_SNIFF: {
      if (a.timer <= 0.0) {
        let r = rand();
        if (r < 0.25) { a.home.y = 1.0; a.state = DO_RETURN; } // something worth taking home
        else if (r < 0.35) { a.state = DO_RETURN; }
        else { pick = true; }
      }
    }
    default: { // DO_RETURN, DO_FLEE
      if (sneak(&a, a.home.xz, select(1.5, 3.8, a.state == DO_FLEE))) {
        rest(&a, select(8.0 + 25.0 * rand(), 15.0 + 40.0 * rand(), a.state == DO_FLEE));
        a.state = DO_HIDDEN;
      }
    }
  }
  if (pick) {
    a.state = DO_SCURRY;
    var u = mix(a.more.z, a.more.w, rand());
    var v = 0.1 + 0.5 * rand();
    if (rand() < 0.45) { u = clamp((rand() - 0.5) * 3.0, a.more.z, a.more.w); v = 0.35 + 0.5 * rand(); } // around the bin
    else if (rand() < 0.2) { v = 0.8 + 2.0 * rand(); } // a dash into the open
    let p = a.home.xz + wall * u + out * v;
    a.goal = vec3f(p.x, 0.0, p.y);
  }
  a.rng = seed;
  animals[i] = a;
}

/// One dispatch for all: they are few enough that three would spend more time waiting than working.
@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) g: vec3u) {
  let i = g.x;
  if (i < PIGEONS) { pigeon(i); }
  else if (i < PIGEONS + SQUIRRELS) { squirrel(i); }
  else if (i < ANIMALS) { rat(i); }
  else { return; }
  atomicAdd(&census[animals[i].state], 1u);
}
`,cv=1,lv=4,uv=class{device;sim;habitat;animals;params;census;data=new ArrayBuffer(48);group;pipeline;time=0;lived={ground:0,air:0};constructor(e,t,n){this.device=e,this.sim=t,this.habitat=n;let r=GPUBufferUsage.STORAGE;this.animals=ru(e,`animals`,n.animals,r|GPUBufferUsage.COPY_SRC);let i=ru(e,`sites`,n.sites,r);this.params=e.createBuffer({label:`wild`,size:this.data.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});let a=e.createBuffer({label:`footprints`,size:65536,usage:r});this.census=e.createBuffer({label:`census`,size:Object.keys(N).length*4,usage:r|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST});let o=n.heights,s=e.createTexture({label:`heights`,size:[o.cols,o.rows],format:`r8uint`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});e.queue.writeTexture({texture:s},o.data,{bytesPerRow:o.cols},[o.cols,o.rows]);let c=new Float32Array(this.data),l=new Uint32Array(this.data);c.set([o.x0,o.z0,o.cell],4),l.set([t.cityRef.places.length,n.siteCount],8);let u=GPUShaderStage.COMPUTE,d=[this.params,this.animals,i,t.people,t.cells,t.sorted,t.placeStats],f=e.createBindGroupLayout({entries:[...d.map((e,t)=>({binding:t,visibility:u,buffer:{type:[`uniform`,`storage`][t]??`read-only-storage`}})),{binding:7,visibility:u,texture:{sampleType:`uint`}},{binding:8,visibility:u,buffer:{type:`storage`}},{binding:9,visibility:u,buffer:{type:`storage`}}]});this.group=e.createBindGroup({layout:f,entries:[...d.map((e,t)=>({binding:t,resource:{buffer:e}})),{binding:7,resource:s.createView()},{binding:8,resource:{buffer:a}},{binding:9,resource:{buffer:this.census}}]});let p=nu(e,`animals`,`const PARK_SITES = 8u;`,cp,lp,sv),m=e.createPipelineLayout({bindGroupLayouts:[f]});this.pipeline=e.createComputePipeline({label:`animals`,layout:m,compute:{module:p,entryPoint:`main`}})}encode(e,t,n){let r=new Float32Array(this.data),i=Math.min(t,cv);this.time=(this.time+i)%86400;let a=Math.min(i,n*lv);this.lived.ground+=i,this.lived.air+=a,r.set([this.time,i,a,this.sim.hour],0),r[7]=Math.min(1,3*n/Math.max(i,1e-4)),this.device.queue.writeBuffer(this.params,0,this.data),e.clearBuffer(this.census);let o=e.beginComputePass({label:`animals`});o.setBindGroup(0,this.group),o.setPipeline(this.pipeline),o.dispatchWorkgroups(Math.max(1,Math.ceil(f/64))),o.end()}read(e){return au(this.device,this.animals,e,112)}async readStats(){return Array.from(new Uint32Array(await ou(this.device,this.census)))}async settle(e=150){for(let t=0;t<e;t+=.5){let e=this.device.createCommandEncoder();this.encode(e,.5,.5),this.device.queue.submit([e.finish()])}await this.device.queue.onSubmittedWorkDone()}},dv=4,ey=13e4,ty=240,ny=[`none`,`sharp word`,`argument`,`shove`,`fight`],ry=(e,t)=>Object.keys(e).find(n=>e[n]===t)?.toLowerCase().replace(/_/g,` `).replace(/^i /,`I `)??String(t),iy=e=>ry(e<D.ONE_MORE?b:D,e),ay=e=>e.toFixed(2).replace(/^-/,`−`),oy=e=>`${cd[Math.floor(e/86400)%7].slice(0,3)} ${ld(e/3600%24)}`,sy=(e,t,n)=>({name:e,value:ay(t),level:t,detail:n}),cy=e=>Array.from({length:dv},(t,n)=>e[n]??{name:`empty`,value:`–`});function ly(e,t,n,r){let i=new Float32Array(n.profiles,e.id*64,16),a=new Uint32Array(n.profiles,e.id*64,16)[13],o=e=>(a>>>6*e&63)/63,s=e=>e===null?``:si(e,n.household[e]),c=(e,t)=>t===null?e:`${e}: ${s(t)}`,l=e=>e>r?`until ${ld(e/3600%24)}`:`–`,u=e=>[`from ${ry(O,e.source)}`,e.verdict===k.NONE?``:ry(k,e.verdict)].filter(Boolean).join(`, `),{noticed:d,quarrel:f,given:p,tally:m}=t,h=f!==null&&r-f.time<ty;return[{title:`Feelings`,rows:[`anger`,`fear`,`sadness`,`joy`,`stress`,`willpower`,`drink`].map(e=>sy(e,t[e]))},{title:`Competing thoughts`,rows:cy(t.thoughts.map(e=>sy(c(iy(e.kind),e.about),e.strength,u(e))))},{title:`Conscious thoughts`,rows:cy(t.recent.map(e=>({name:c(iy(e.kind),e.about),value:oy(e.time),detail:u(e)})))},{title:`Memories`,rows:cy(t.memories.map(e=>({m:e,now:e.feeling*Math.exp(-Math.max(r-e.time,0)/ey)})).sort((e,t)=>Math.abs(t.now)-Math.abs(e.now)).map(({m:e,now:t})=>({...sy(c(ry(j,e.event),e.who),t,`${oy(e.time)}, felt ${ay(e.feeling)} then`),signed:!0})))},{title:`State`,rows:[{name:`next decision`,value:e.think>0?`in ${Math.ceil(e.think)} s`:`now`},{name:`noticed`,value:d?ry(j,d.event):`–`,detail:d?[s(d.who),oy(d.time)].filter(Boolean).join(`, `):void 0},{name:`quarrel`,value:h?`${f.rung}, ${ny[f.rung]}`:`–`,detail:h?s(f.who):void 0},{name:`deed`,value:e.deed?ry(A,e.deed):`–`,detail:e.deed?`${Math.max(0,Math.ceil(t.deedUntil-r))} s left`:void 0},{name:`cooling off`,value:l(t.coolUntil)},{name:`giving in to`,value:p&&p.until>r?iy(p.kind):`–`,detail:p&&p.until>r?l(p.until):void 0}]},{title:`Character`,rows:[sy(`self-control`,o(M.CONTROL)),sy(`temper`,o(M.TEMPER)),sy(`aggression`,o(M.AGGRESSION)),sy(`conscience`,o(M.CONSCIENCE)),sy(`worry`,o(M.WORRY)),sy(`extraversion`,i[8]),sy(`fitness drive`,i[9]),sy(`foodie`,i[10]),sy(`spontaneity`,i[11])]},{title:`Pressures`,rows:os(e,n).map(e=>sy(e.key,e.value))},{title:`Since the start`,rows:[[`snapped`,m.snapped],[`argued`,m.argued],[`shoved`,m.shoved],[`fought`,m.fought],[`shirked`,m.shirked],[`resisted`,m.resisted],[`gave in`,m.gaveIn],[`made up`,m.madeUp]].map(([e,t])=>({name:e,value:String(t)}))}]}var uy=86400,dy=class{canvas;tip;samples=[];ctx;hover=null;constructor(e,t){this.canvas=e,this.tip=t,this.ctx=e.getContext(`2d`),e.addEventListener(`pointermove`,t=>{let n=e.getBoundingClientRect();this.hover=(t.clientX-n.left)/n.width,this.draw(),this.showTip(t.clientX,n.bottom+8)}),e.addEventListener(`pointerleave`,()=>{this.hover=null,t.hidden=!0,this.draw()})}add(e){for(this.samples.push(e);this.samples.length&&this.samples[0].time<e.time-uy;)this.samples.shift();this.draw()}get end(){return this.samples[this.samples.length-1]?.time??0}nearest(){if(this.hover===null||!this.samples.length)return null;let e=this.end-uy+this.hover*uy;return e<this.samples[0].time-900?null:this.samples.reduce((t,n)=>Math.abs(n.time-e)<Math.abs(t.time-e)?n:t)}showTip(e,t){let n=this.nearest();if(this.tip.hidden=!n,!n)return;let r=n.time/3600%24;this.tip.replaceChildren();let i=document.createElement(`strong`);i.textContent=`${String(Math.floor(r)).padStart(2,`0`)}:${String(Math.floor(r%1*60)).padStart(2,`0`)}`,this.tip.append(i),F.forEach((e,t)=>{let r=document.createElement(`div`);r.innerHTML=`<i style="background:${e.color}"></i>${e.name}<b>${n.groups[t].toLocaleString(`en`)}</b>`,this.tip.append(r)}),this.tip.style.left=`${e+12}px`,this.tip.style.top=`${t}px`}draw(){let{canvas:e,ctx:t,samples:n}=this,r=window.devicePixelRatio||1,i=e.clientWidth,a=e.clientHeight;if(!i||!a||(e.width!==Math.round(i*r)&&(e.width=Math.round(i*r),e.height=Math.round(a*r)),t.setTransform(r,0,0,r,0,0),t.clearRect(0,0,i,a),t.fillStyle=`#262626`,t.fillRect(0,0,i,a),n.length<2))return;let o=e=>i*(1-(this.end-e)/uy),c=n.map(()=>0);F.forEach((e,r)=>{let i=c.map((e,t)=>e+n[t].groups[r]/s);t.beginPath(),n.forEach((e,n)=>t.lineTo(o(e.time),a*(1-i[n])));for(let e=n.length-1;e>=0;e--)t.lineTo(o(n[e].time),a*(1-c[e]));t.closePath(),t.fillStyle=e.color,t.fill(),t.beginPath(),n.forEach((e,n)=>t.lineTo(o(e.time),a*(1-i[n]))),t.strokeStyle=`#191919`,t.lineWidth=1,t.stroke(),c=i});let l=this.nearest();l&&(t.fillStyle=`#efefef`,t.fillRect(Math.round(o(l.time))-.5,0,1,a))}},e2=[{title:`Who lives here`,fields:[{key:`people`,label:`People`},{key:`pigeons`,label:`Pigeons`},{key:`squirrels`,label:`Squirrels`},{key:`rats`,label:`Rats`}]},{title:`What they are like`,fields:[{key:`outgoing`,label:`Outgoing`,unit:`%`,hint:`How far they seek company`},{key:`sporty`,label:`Sporty`,unit:`%`,hint:`How much they must move`},{key:`controlled`,label:`Self-controlled`,unit:`%`,hint:`How well they resist`},{key:`hotheaded`,label:`Hot-headed`,unit:`%`,hint:`How fast they flare up`},{key:`dogs`,label:`Have a dog`,unit:`%`},{key:`jobless`,label:`Out of work`,unit:`%`,hint:`Of adults under 67`},{key:`parties`,label:`House parties`,unit:`×`,hint:`Compared to usual`},{key:`feeders`,label:`Animal feeders`,hint:`At a time in each park`}]}],t2=({key:t,label:n,unit:r=``,hint:i})=>{let{min:a,max:o,step:s}=e[t];return`<div class="field">
    <label for="set-${t}">${n}${i?`<small>${i}</small>`:``}</label>
    <input type="range" data-key="${t}" min="${a}" max="${o}" step="${s}" aria-label="${n}" tabindex="-1" />
    <span class="amount"><input id="set-${t}" type="number" data-key="${t}" min="${a}" max="${o}" step="any" inputmode="decimal" required /><i>${r}</i></span>
  </div>`};function n2(t,n){let a={...n},o=document.createElement(`form`);o.className=`setup`,o.noValidate=!0,o.innerHTML=`
    <div class="columns">
      ${e2.map(e=>`<fieldset><legend>${e.title}</legend>${e.fields.map(t2).join(``)}</fieldset>`).join(``)}
    </div>
    <fieldset class="opening"><legend>Where and when</legend>
      <div class="field"><label for="set-day">Begins on</label>
        <span class="when"><select id="set-day">${cd.map((e,t)=>`<option value="${t}">${e}</option>`).join(``)}</select>
        <input id="set-time" type="time" aria-label="Time of day" required /></span></div>
      <div class="field"><label for="set-seed">City number<small>Same number, same streets</small></label>
        <span class="when"><input id="set-seed" type="number" data-key="seed" min="${e.seed.min}" max="${e.seed.max}" step="1" inputmode="numeric" required />
        <button type="button" data-shuffle>Surprise me</button></span></div>
    </fieldset>
    <div class="go"><button type="submit">Start the day</button><button type="button" data-usual>Back to usual</button></div>`;let s=[...o.querySelectorAll(`input[data-key]`)],c=o.querySelector(`#set-day`),l=o.querySelector(`#set-time`),u=e=>{for(let t of s)t!==e&&(t.value=String(a[t.dataset.key]));if(e===c||e===l)return;let t=Math.round(a.start*60)%10080;c.value=String(Math.floor(t/1440)),l.value=`${String(Math.floor(t/60)%24).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`};return o.addEventListener(`input`,e=>{let t=e.target,n=t.dataset.key;if(n)t.value!==``&&(a[n]=i(n,Number(t.value)));else if(l.value){let[e,t]=l.value.split(`:`).map(Number);a.start=Number(c.value)*24+e+t/60}u(t)}),o.addEventListener(`change`,()=>u()),o.addEventListener(`click`,t=>{let n=t.target.closest(`button`);if(n&&`shuffle`in n.dataset)a.seed=Math.floor(Math.random()*(e.seed.max+1));else if(n&&`usual`in n.dataset)Object.assign(a,r());else return;u()}),u(),t.append(o),o.querySelector(`[type="submit"]`).focus({preventScroll:!0}),new Promise(e=>{o.addEventListener(`submit`,t=>{t.preventDefault(),o.remove(),e(a)},{once:!0})})}var r2=[0,1,10,60,300],i2=8,a2=2e3,o2=e=>P[e].listed??P[e].verb,$=(e,t)=>e.querySelector(t),s2=class{city;pop;habitat;root;chart;lastSample=-1/0;rowsKey=``;counts=[];open=null;allActivities=!1;lastOrder=-1/0;tab=`overview`;variablesKey=``;constructor(e,t,n,r,i){this.city=t,this.pop=n,this.habitat=r,this.root=e,e.innerHTML=`
      <section class="panel city" aria-label="City">
        <div class="clock"><b>00:00</b><span></span></div>
        <div class="speeds" role="group" aria-label="Speed">${r2.map(e=>`<button data-speed="${e}" aria-label="${e?`${e} times real time`:`Pause`}">${e?`${e}×`:`Pause`}</button>`).join(``)}</div>
        <div class="chart"><canvas role="img" aria-label="Share of the city by motivation over the last 24 hours"></canvas></div>
        <div class="axis"><span>24 h ago</span><span>now</span></div>
        <ul class="legend">${F.map((e,t)=>`<li><button data-group="${t}" aria-label="Find someone: ${e.name}"><i style="background:${e.color}"></i>${e.name}<em></em></button></li>`).join(``)}</ul>
        <p class="note"></p>
        <div class="activities">
          <h3 id="activities-title">What people are doing</h3>
          <ul aria-labelledby="activities-title">${P.map((e,t)=>`<li hidden><button data-activity="${t}" aria-label="Follow someone: ${o2(t)}"><span aria-hidden="true">${e.icon}</span>${o2(t)}<em></em></button></li>`).join(``)}</ul>
          <button class="more" data-more aria-expanded="false" hidden></button>
        </div>
        <ul class="critters" aria-label="Animals">${sc.map(e=>`<li><h3>${e.name}<em></em></h3><div>${e.states.map(t=>`<button data-doing="${t.of.join()}" aria-label="Follow one of the ${e.name.toLowerCase()}: ${t.label.toLowerCase()}"><b></b>${t.label}</button>`).join(``)}</div></li>`).join(``)}</ul>
      </section>
      <section class="panel person" aria-label="Selected person or animal" hidden>
        <header><div><h2></h2><p class="job"></p></div><button class="close" aria-label="Close">×</button></header>
        <div class="tabs" role="tablist" aria-label="What to show">
          <button role="tab" id="tab-overview" data-tab="overview" aria-controls="overview">Overview</button>
          <button role="tab" id="tab-variables" data-tab="variables" aria-controls="variables">Mind data</button>
        </div>
        <div class="overview" id="overview" role="tabpanel" aria-labelledby="tab-overview">
        <p class="thought"></p>
        <p class="why"></p>
        <p class="doing"></p>
        <div class="mind">
          <p class="mood"></p>
          <div class="also"><h3>Also on their mind</h3><ul></ul></div>
          <div class="lately"><h3>Just now</h3><ol></ol></div>
          <h3>Needs</h3>
        </div>
        <dl class="bars"></dl>
        <h3 class="near">Close to</h3>
        <ul class="friends"></ul>
        </div>
        <div class="variables" id="variables" role="tabpanel" aria-labelledby="tab-variables" hidden></div>
        <div class="actions"><button data-follow>Follow</button></div>
      </section>
      <nav class="panel dock" aria-label="View">
        <div class="set">
          <button data-view="0">Solid</button><button data-view="2">Cutaway</button><button data-view="1">X-ray</button>
          <label hidden>Storey <input type="range" min="0" max="12" step="1" value="0" /></label>
        </div>
        <div class="set"><button data-camera="fly">Fly</button><button data-camera="walk">Walk</button></div>
        <div class="set"><button data-random>Someone</button><button data-help>Keys</button></div>
        <div class="set"><button data-again>New city</button></div>
      </nav>
      <section class="panel help" hidden aria-label="Keys">
        <h2>Getting around</h2>
        <dl>
          <dt>W A S D</dt><dd>Move. Hold Shift to go faster.</dd>
          <dt>Drag, arrow keys</dt><dd>Look around</dd>
          <dt>Q and E, scroll</dt><dd>Down and up, fly forwards or back</dd>
          <dt>Click a person or animal</dt><dd>See what is on their mind</dd>
          <dt>F</dt><dd>Walk the streets, or fly again</dd>
          <dt>1, 2, 3</dt><dd>Solid, cutaway, x-ray</dd>
          <dt>[ and ]</dt><dd>Cut one storey lower or higher</dd>
          <dt>Space, comma, full stop</dt><dd>Pause, slower, faster</dd>
          <dt>R</dt><dd>Follow someone at random</dd>
          <dt>C and B</dt><dd>Switch colours, thought bubbles</dd>
          <dt>Esc</dt><dd>Let go of a person, an animal or the mouse</dd>
          <dt>H</dt><dd>Hide all panels</dd>
        </dl>
      </section>
      <div class="dot" hidden></div>
      <div class="tip" hidden></div>`,this.chart=new dy($(e,`.chart canvas`),$(e,`.tip`)),e.addEventListener(`click`,t=>{let n=t.target.closest(`button`);if(!n)return;let r=n.dataset;r.speed?i.speed(Number(r.speed)):r.view?i.view(Number(r.view)):r.camera?i.camera(r.camera):r.group?i.findIn(Number(r.group)):r.activity?i.findDoing(Number(r.activity)):`more`in r?(this.allActivities=!this.allActivities,this.orderActivities()):r.doing?i.findAnimal(r.doing.split(`,`).map(Number)):r.tab?(this.tab=r.tab,this.showTab(!0),$(e,`.person`).scrollTop=0):r.friend?i.select(Number(r.friend)):`random`in r?i.findIn(-1):`again`in r?i.again():`help`in r?this.toggleHelp():`follow`in r?i.follow(n.getAttribute(`aria-pressed`)!==`true`):n.classList.contains(`close`)&&i.select(null),n.blur()});let a=$(e,`.legend`);a.addEventListener(`pointerover`,e=>{let t=e.target.closest(`[data-group]`);this.open=t?Number(t.dataset.group):null,this.showBreakdown()}),a.addEventListener(`pointerleave`,()=>{this.open=null,$(e,`.tip`).hidden=!0}),$(e,`.dock input`).addEventListener(`input`,e=>i.storey(Number(e.target.value)))}toggleHelp(){let e=$(this.root,`.help`);e.hidden=!e.hidden,this.press(`[data-help]`,()=>!e.hidden)}closeHelp(){return!$(this.root,`.help`).hidden&&(this.toggleHelp(),!0)}toggleAll(){this.root.hidden=!this.root.hidden}press(e,t){this.root.querySelectorAll(e).forEach(e=>e.setAttribute(`aria-pressed`,String(t(e))))}setControls(e){this.press(`[data-speed]`,t=>Number(t.dataset.speed)===e.speed),this.press(`[data-view]`,t=>Number(t.dataset.view)===e.view),this.press(`[data-camera]`,t=>t.dataset.camera===e.camera),this.press(`[data-follow]`,()=>e.camera===`follow`),$(this.root,`.dock label`).hidden=e.view!==2,$(this.root,`.dock input`).value=String(e.storey),$(this.root,`.dot`).hidden=e.camera!==`walk`}setTime(e){let t=ld(e/3600%24),n=$(this.root,`.clock b`);n.textContent!==t&&(n.textContent=t,$(this.root,`.clock span`).textContent=cd[Math.floor(e/86400)%7])}showBreakdown(){if(this.open===null||!this.counts.length)return;let e=$(this.root,`.tip`),t=this.root.querySelector(`[data-group="${this.open}"]`).getBoundingClientRect();e.replaceChildren(...P.map((e,t)=>({a:e,n:this.counts[t]})).filter(({a:e})=>e.group===this.open).sort((e,t)=>t.n-e.n).map(({a:e,n:t})=>{let n=document.createElement(`div`),r=document.createElement(`span`);r.textContent=e.icon;let i=document.createElement(`b`);return i.textContent=t.toLocaleString(`en`),n.append(r,e.listed??e.verb,i),n})),e.hidden=!1,e.style.left=`${t.right+14}px`,e.style.top=`${t.top-8}px`}showActivities(){this.root.querySelectorAll(`[data-activity]`).forEach(e=>{let t=this.counts[Number(e.dataset.activity)];e.disabled=!t,$(e,`em`).textContent=t.toLocaleString(`en`)});let e=performance.now();e-this.lastOrder<a2||$(this.root,`.activities ul`).matches(`:hover, :focus-within`)||(this.lastOrder=e,this.orderActivities())}orderActivities(){let e=$(this.root,`.activities ul`),t=e=>this.counts[Number($(e,`button`).dataset.activity)]??0,n=Array.from(e.children).sort((e,n)=>t(n)-t(e)),r=n.filter(e=>t(e)>0).length;n.forEach((e,t)=>{e.hidden=t>=(this.allActivities?r:Math.min(r,i2))}),e.append(...n);let i=$(this.root,`[data-more]`);i.hidden=r<=i2,i.textContent=this.allActivities?`Show fewer`:`Show all ${r}`,i.setAttribute(`aria-expanded`,String(this.allActivities))}setStats(e,t){let n=F.map(()=>0);e.activity.forEach((e,t)=>{n[P[t].group]+=e}),n.reduce((e,t)=>e+t,0)===s&&(this.counts=e.activity,this.showBreakdown(),this.showActivities(),this.root.querySelectorAll(`.legend em`).forEach((e,t)=>{e.textContent=n[t].toLocaleString(`en`)}),$(this.root,`.note`).textContent=`${e.travelling.toLocaleString(`en`)} on the move, ${e.talking.toLocaleString(`en`)} in conversation${e.quarrelling?`, ${e.quarrelling.toLocaleString(`en`)} quarrelling`:``}`,t-this.lastSample>=300&&(this.lastSample=t,this.chart.add({time:t,groups:n})))}setCritters(e){let t=$(this.root,`.critters`);sc.forEach(({states:n},r)=>{let i=t.children[r],a=n.map(({of:t})=>t.reduce((t,n)=>t+e[n],0)),o=a.reduce((e,t)=>e+t,0);i.hidden=!o,$(i,`em`).textContent=o.toLocaleString(`en`),i.querySelectorAll(`button`).forEach((e,t)=>{e.disabled=!a[t],e.firstElementChild.textContent=a[t].toLocaleString(`en`)})}),t.hidden=!e.some(e=>e>0)}clearSelected(){$(this.root,`.person`).hidden=!0,this.setRows([])}setPerson(e,t,n,r){let i=$(this.root,`.person`);i.hidden=!1;let{pop:a,city:o}=this;$(i,`h2`).textContent=`${si(e.id,a.household[e.id])}, ${a.age[e.id]}`,$(i,`.job`).textContent=us(a,e.id,o.places);let s=os(e,a),c=ss(e,s),l=e.activity===0&&e.mode===T.INSIDE;this.setMind({pop:a,person:e,mind:t,time:r},l?`Asleep.`:c?c.thought:`Glad to be home.`,l);let u=e.mode===T.STREET||e.mode===T.APPROACH?Math.round(ls(n)/10)*10:0;this.setDoing(is(e,o,a),u>0&&!x.has(e.activity)?`${u} m to go`:``),this.setBars(e.id,s,c),this.tab===`variables`&&this.setVariables(ly(e,t,a,r)),this.showTab(!0)}showTab(e){let t=e?this.tab:`overview`;$(this.root,`.tabs`).hidden=!e,this.root.querySelectorAll(`[data-tab]`).forEach(e=>e.setAttribute(`aria-selected`,String(e.dataset.tab===t)));for(let e of[`overview`,`variables`])$(this.root,`.${e}`).hidden=e!==t}setVariables(e){let t=$(this.root,`.variables`),n=e.map(e=>`${e.title} ${e.rows.length}`).join();n!==this.variablesKey&&(this.variablesKey=n,t.innerHTML=e.map(e=>`<h3>${e.title}</h3><dl>${e.rows.map(()=>`<div><dt></dt><dd><i><span></span></i><b></b><small></small></dd></div>`).join(``)}</dl>`).join(``));let r=(e,t)=>{e.textContent!==t&&(e.textContent=t)},i=t.querySelectorAll(`dl > div`);e.flatMap(e=>e.rows).forEach((e,t)=>{let n=i[t],a=$(n,`i`),o=Math.min(1,Math.max(e.signed?-1:0,e.level??0)),s=$(a,`span`);r($(n,`dt`),e.name),r($(n,`b`),e.value),r($(n,`small`),e.detail??``),a.hidden=e.level===void 0,a.classList.toggle(`signed`,!!e.signed),s.style.left=e.signed?`${50+Math.min(o,0)*50}%`:`0`,s.style.width=`${Math.abs(o)*(e.signed?50:100)}%`})}setMind(e,t,n){let r=$(this.root,`.mind`);r.hidden=!1;let{thoughts:i,recent:a}=e.mind,o=n?void 0:a[0];$(this.root,`.thought`).textContent=o?cf(o,e):t,$(this.root,`.why`).textContent=o?[`From ${lf(o,e)}`,df(o)].filter(Boolean).join(`, `):``,$(r,`.mood`).textContent=tf(e.mind);let s=o&&cf(o,e),c=n?[]:i.map(t=>({text:cf(t,e),strength:Math.min(1,t.strength)})).filter(e=>e.text!==s).slice(0,3);$(r,`.also`).hidden=!c.length,$(r,`.also ul`).replaceChildren(...c.map(({text:e,strength:t})=>{let n=document.createElement(`li`);return n.textContent=e,n.style.opacity=String(.55+.45*t),n}));let l=a.slice(+!!o);$(r,`.lately`).hidden=!l.length,$(r,`.lately ol`).replaceChildren(...l.map(t=>{let n=document.createElement(`li`),[r,i]=[document.createElement(`time`),document.createElement(`small`)];return r.textContent=ld(t.time/3600%24),i.textContent=uf(t),n.append(r,cf(t,e),i),n}))}setAnimal(e,t,n,r){let i=$(this.root,`.person`);i.hidden=!1,$(i,`h2`).textContent=el(e.id),$(i,`.job`).textContent=tl(e,n,this.city);let a=ul(e,t);this.showTab(!1),$(i,`.mind`).hidden=!0,$(i,`.why`).textContent=``;let{thought:o,top:c}=dl(e,a,r);$(i,`.thought`).textContent=o,this.setDoing(cl(e,this.city,this.habitat,r),ll(e)),this.setBars(s+e.id,a,c)}setDoing(e,t){let n=$(this.root,`.doing`);if(n.textContent=e,!t)return;let r=document.createElement(`small`);r.textContent=t,n.append(r)}setBars(e,t,n){let r=$(this.root,`.bars`);(r.childElementCount!==t.length*2||r.dataset.for!==String(e))&&(r.dataset.for=String(e),r.innerHTML=t.map(e=>`<dt>${e.label}</dt><dd role="meter" aria-label="${e.label}" aria-valuemin="0" aria-valuemax="100"><span></span></dd>`).join(``)),t.forEach((e,t)=>{let i=r.children[t*2],a=r.children[t*2+1],o=e===n;i.classList.toggle(`top`,o),a.classList.toggle(`top`,o),a.setAttribute(`aria-valuenow`,String(Math.round(e.value*100))),a.firstElementChild.style.width=`${e.value*100}%`})}setFriends(e,t){this.setRows(t.map(({state:t})=>this.personRow(t,this.pop.household[t.id]===this.pop.household[e]?`Lives with them. `:``)))}setCompany(e,t,n){this.setRows([...e?[this.personRow(e)]:[],...t.map(e=>({id:s+e.id,name:el(e.id),text:eu(e)+cl(e,this.city,this.habitat,n)}))])}personRow(e,t=``){return{id:e.id,name:si(e.id,this.pop.household[e.id]),text:t+is(e,this.city,this.pop)}}setRows(e){let t=JSON.stringify(e);t!==this.rowsKey&&(this.rowsKey=t,$(this.root,`.person .near`).hidden=!e.length,$(this.root,`.friends`).replaceChildren(...e.map(e=>{let t=document.createElement(`li`),n=document.createElement(`button`);n.dataset.friend=String(e.id),n.textContent=e.name;let r=document.createElement(`small`);return r.textContent=e.text,n.append(r),t.append(n),t})))}};function c2(){let e=document.createElement(`div`);e.className=`curtain`,e.innerHTML=`<div class="stage"><h1>Jedentag</h1><p></p></div>`,document.body.append(e);let t=$(e,`.stage`),n=$(e,`p`),r=null;return{async ask(i){n.textContent=`A city where everyone lives their own day. Who should be in it?`;let a=await n2(t,i);return n.textContent=`${a.people.toLocaleString(`en`)} people are about to wake up.`,r=document.createElement(`div`),r.className=`bar`,r.append(document.createElement(`span`)),t.append(r),e.scrollTop=0,a},progress(e){r&&(r.firstElementChild.style.width=`${Math.round(e*100)}%`)},lift(){e.classList.add(`done`),setTimeout(()=>e.remove(),1e3)},fail(e){n.textContent=e,r?.remove()}}}var l2=3600,u2=24*l2,d2=5.4*l2,e4=(e,t,n)=>{let[r,i]=ir(e,t,n);return Math.abs(r)<e.hx&&Math.abs(i)<e.hz},t4=()=>new Promise(e=>setTimeout(e,0));async function n4(e){let t=await tu(),n=await e.ask(a(location.search));history.replaceState(null,``,location.pathname+o(n,location.search)+location.hash),h(n);let{seed:r}=n,i=n.start*l2+(n.start*l2>d2?0:7*u2),c=Math.floor((i-d2-1)/u2)*u2+d2;await t4();let l=new te(r),u=ur(l),d=la(u,l,n);e.progress(.1),await t4();let p=document.getElementById(`view`),m=new rv(t.device,u,d,c),_=i1(u,new te(r+1)),v=tc(u,_,new te(r+2)),y=new uv(t.device,m,v),S=new e_(t,p,u,m,y,_);S.fxPlaces=u.places.length;let w=new o0(t.device,m,y),E=10,D=10,O=0,k=0,A={mode:rg.SOLID,cutY:3,colorBy:0,selected:null,bubbles:!0},j=null,M=null,F=[],I=()=>G.setControls({speed:E,view:A.mode,storey:O,camera:W.mode}),ee=e=>{e&&(D=e),E=e,I()},L=e=>{A.mode=e,I()},ne=e=>{O=Math.min(12,Math.max(0,e)),A.cutY=3+O*3.2+(O>0?.4:0),I()},z=e=>{A.selected=e,j=null,M=null,W.target=null,W.drift=[0,0,0],S.setRoute([]),G.clearSelected(),k=0,F=e!==null&&g(e)?uc(e-s,v):[],e!==null&&W.setSubject(g(e)),e===null&&W.mode===`follow`&&W.setMode(`fly`)},B=e=>{A.selected!==null&&(W.setMode(e?`follow`:`fly`),j&&ie(j)&&W.lookDown())},re=async(e,n)=>{let r=new Uint32Array(await ou(t.device,m.people)),i=Math.floor(Math.random()*s),a=-1;for(let t=0;t<s;t++){let o=(i+t)%s,c=r[o*32+16];if(e(c)){if(n(c,r[o*32+17])){z(o),W.setMode(`follow`);return}a<0&&(a=o)}}a>=0&&(z(a),W.setMode(`follow`))},V=e=>re(t=>e>=0?P[t].group===e:t!==b.SLEEP,(e,t)=>t===T.INSIDE||t===T.STREET),H=e=>re(t=>t===e,(e,t)=>t===(x.has(e)?T.STREET:T.INSIDE)),U=async e=>{let n=new Uint32Array(await ou(t.device,y.animals)),r=[];for(let t=0;t<f;t++)e.includes(n[t*28+16])&&r.push(t);r.length&&(z(s+r[Math.floor(Math.random()*r.length)]),W.setMode(`follow`))},W=new sp(p,u,(e,t)=>{let n=W.ray(e,t,S.aspect),r=K(),i=r.mode===rg.XRAY?4e3:W.raycast(W.pos,n,4e3,r.mode===rg.CUTAWAY?r.cutY:1/0);w.pick(W.pos,n,i,r.mode,r.cutY,p.height/(2*Math.tan(W.fovY/2))).then(e=>{e===null?W.mode!==`follow`&&z(null):z(e)})},()=>I()),G=new s2(document.getElementById(`ui`),u,d,v,{speed:ee,view:L,storey:ne,camera:e=>W.setMode(e),select:z,follow:B,findIn:e=>void V(e),findDoing:e=>void H(e),findAnimal:e=>void U(e),again:()=>location.reload()});window.addEventListener(`keydown`,e=>{if(e.metaKey||e.ctrlKey||e.altKey||e.target instanceof HTMLInputElement)return;let t=e=>ee(r2[Math.min(r2.length-1,Math.max(0,r2.indexOf(E)+e))]);switch(e.code){case`Digit1`:L(rg.SOLID);break;case`Digit2`:L(rg.CUTAWAY);break;case`Digit3`:L(rg.XRAY);break;case`BracketLeft`:L(rg.CUTAWAY),ne(O-1);break;case`BracketRight`:L(rg.CUTAWAY),ne(O+1);break;case`Space`:e.preventDefault(),ee(E?0:D);break;case`Comma`:t(-1);break;case`Period`:t(1);break;case`KeyF`:W.setMode(W.mode===`walk`?`fly`:`walk`);break;case`KeyR`:V(-1);break;case`KeyC`:A.colorBy=(A.colorBy+1)%3;break;case`KeyB`:A.bubbles=!A.bubbles;break;case`KeyH`:G.toggleAll();break;case`Escape`:G.closeHelp()||(A.selected===null?W.mode===`walk`&&W.setMode(`fly`):z(null))}});let ie=e=>{let t=u.places[e.place];return e.mode!==T.STREET&&e.mode!==T.APPROACH&&!C(t.kind)&&e4(t,e.x,e.z)},K=()=>W.mode!==`follow`||!j||A.mode===rg.XRAY?A:ie(j)?{...A,mode:rg.CUTAWAY,cutY:j.y+1.3}:A,ae=!1,oe=!1,se=0,ce=async()=>{let e=A.selected;e===null||ae||(ae=!0,await(g(e)?le(e-s):de(e)),ae=!1)},le=async e=>{let t=dc(e,v),n={...y.lived},r=await y.read([e,t]);if(A.selected!==s+e)return;let i=lc(e,r);M={state:i,lived:n},G.setAnimal(i,lc(t,r,1),F.length,m.hour)},ue={...y.lived},q=()=>{let e=ue;if(ue={...y.lived},!M)return;let{state:t,lived:n}=M,r=t.state===N.FLY?`air`:`ground`;W.target=su([t.x,t.y,t.z],J(t.vel,ue[r]-n[r])),W.drift=J(t.vel,ue[r]-e[r])},de=async e=>{let t=m.time,[n,r]=await Promise.all([m.readPerson(e),m.readMind(e)]),i=ro(e,n);if(A.selected!==e)return;ie(i)&&!(j?.id===e&&ie(j))&&W.lookDown(),j=i,W.target=[i.x,i.y,i.z];let a=cs(i,u);S.setRoute(a),G.setPerson(i,ef(r),a,t)},et=async e=>{let t=A.selected;if(t===null||e-k<700||!(j||g(t)))return;if(k=e,g(t)){let e=F.slice(0,5),n=await y.read([t-s,...e]),{feeder:r}=lc(t-s,n),i=r===null?null:ro(r,await m.readPerson(r));A.selected===t&&G.setCompany(i,e.map((e,t)=>lc(e,n,t+1)),m.hour);return}let n=Array.from(await m.readFriends(t)).slice(0,8).filter(e=>e!==oa).map(e=>({id:e&131071,strength:(e>>>17)/32767})).sort((e,t)=>t.strength-e.strength).slice(0,5);if(!n.length){G.setFriends(t,[]);return}let r=await m.readPeople(n.map(e=>e.id));A.selected===t&&G.setFriends(t,n.map((e,t)=>({state:ro(e.id,r,t),strength:e.strength})))},tt=async e=>{if(oe||e-se<200)return;se=e,oe=!0;let t=m.time,[n,r]=await Promise.all([m.readStats(),y.readStats()]);oe=!1,G.setStats(n,t),G.setCritters(r)};ne(0);for(let t=c;t<i;t+=300)await m.fastForward(300,i-t>l2?2:1),G.setStats(await m.readStats(),m.time),G.setTime(m.time),e.progress(.12+.88*Math.min(1,(t+300-c)/(i-c)));await y.settle();let{park:nt,center:rt}=u,it=Math.hypot(nt.x-rt.x,nt.z-rt.z)||1;W.pos=[nt.x+(nt.x-rt.x)/it*250,84,nt.z+(nt.z-rt.z)/it*250],W.yaw=Math.atan2(rt.x-nt.x,rt.z-nt.z),W.pitch=-.26;let at=performance.now(),ot=1/60,st=e=>{let n=Math.min(.1,(e-at)/1e3);at=e,ot+=(n-ot)*.05;let r=t.device.createCommandEncoder(),i=Math.min(n,.05)*E;if(i>0){let e=Math.max(1,Math.ceil(i/nv));m.encode(r,e,i/e,n),y.encode(r,i,n)}q(),W.update(Math.min(n,.05),K().mode===rg.CUTAWAY?K().cutY:1/0),S.render(r,W,m.day,m.hour,e/1e3,K()),t.device.queue.submit([r.finish()]),G.setTime(m.time),ce(),et(e),tt(e),requestAnimationFrame(st)};requestAnimationFrame(st),e.lift(),Object.assign(window,{jed:{sim:m,wildlife:y,city:u,pop:d,gpu:t,camera:W,view:A,renderer:S,dev:ip(m,d,y,t.device),select:z,follow:B,findIn:V,setSpeed:ee,setView:L,setStorey:ne,frameMs:()=>ot*1e3,hash01:R}})}(async function(){let e=c2();try{await n4(e)}catch(t){console.error(t),e.fail(t instanceof Error?t.message:String(t))}})();
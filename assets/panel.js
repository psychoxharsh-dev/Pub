/* Demo data from the screenshots. When the new API is ready, replace the bodies in `api` only. */
const ME={id:'PUB-97170',name:'Publisher',email:'publisher@mail.com',balance:0};
const DB={
stats:{rev:[0,0,0],pend:0,conv:[0,0,0],clicks:[0,0,1],pl:0},
offers:[
{id:'o1',title:'Fibe',cat:'Finance',type:'CPA',pay:20,ico:'F',terms:'',ev:[['Cheak_Done','Cheak','CPA',20]],ins:'Enter Mobile Number to Verify\nEnter Pan to Check Credit Score\nPayout Get in 24 hours (Exclude Satuday & Sunday)'},
{id:'o2',title:'Choice & NSE Trade',cat:'Demet Account',type:'CPL',pay:351,ico:'✕',terms:'🛑Promote this offer by creating a smart link only\n\nइस ऑफर को केवल स्मार्ट लिंक बनाकर ही प्रमोट करें।',ev:[['Trade complete','Tarde','CPA',351]],ins:'Open the demat account with PAN and Aadhaar linked mobile.\nFirst trade must be completed.'}],
camps:[{id:'c1',title:'Fibe',offer:'Fibe',ev:[{n:'Cheak_Done',max:20,p1:14,p2:3}]}],
leads:[
{t:'23 Nov 09:12',click:'CK8841A',offer:'Fibe',ev:'Cheak_Done',st:'pending',p1:14,p2:3,ip:'49.36.12.8',s1:'wa1',s2:'',src:'Smart Campaign'},
{t:'22 Nov 18:05',click:'CK8790C',offer:'Choice & NSE Trade',ev:'Trade complete',st:'approved',p1:300,p2:30,ip:'106.51.8.9',s1:'',s2:'',src:'Direct Link'}],
pay:[],tx:[],
tk:[{id:'t1',msg:'Lead CK8701Z is missing from my report.',reply:'Checked. It will be added within 24 hours.'}],
alerts:[{t:'New offer added: Fibe',d:'Finance CPA at ₹20.00 per lead.'},{t:'Payment update',d:'Payouts are processed within 3-7 business days (Net-7).'}],
postback:''};
const TK='cfpub_token', API='https://cash-flix-dytv.onrender.com';
function tok(){try{return localStorage.getItem(TK)||''}catch(e){return ''}}
function setTok(t){try{localStorage.setItem(TK,t)}catch(e){}}
async function rq(path,method,body){
 const r=await fetch(API+path,{method:method||'GET',headers:{'Content-Type':'application/json','x-pub-token':tok()},body:body?JSON.stringify(body):undefined});
 const j=await r.json().catch(()=>({ok:false,error:'Server error'}));
 if(!j.ok) throw new Error(j.error||'Failed');
 return j;
}
const api={
 load:async()=>{const j=await rq('/pub/load');Object.assign(ME,j.me);Object.assign(DB,j.db);return DB},
 withdraw:async d=>rq('/pub/withdraw','POST',d),
 savePostback:async pb=>rq('/pub/postback','POST',{postback:pb}),
 changePass:async d=>rq('/pub/password','POST',{old:d.old,new:d.new}),
 ticket:async d=>rq('/pub/ticket','POST',{msg:d.msg}),
 saveCampaign:async c=>{const j=await rq('/pub/campaign','POST',c);DB.camps=j.camps;render();return j},
 deleteCampaign:async id=>{const j=await rq('/pub/campaign/'+encodeURIComponent(id),'DELETE');DB.camps=j.camps;return j},
 link:async id=>(await rq('/pub/link?offer='+encodeURIComponent(id))).url};
async function authDo(path,d){try{const j=await rq(path,'POST',d);setTok(j.token);$('#dlg').close();await boot()}catch(e){toast(e.message)}}
function askLogin(){dlg(`<h3 style="margin:0 0 12px;font-weight:900">Login</h3><input class="in" name="email" type="email" placeholder="Email" required style="margin-bottom:12px"><input class="in" name="password" type="password" placeholder="Password" required><div class="acts"><button type="button" class="o" data-a="signup">Create account</button></div>`,'Login',d=>{authDo('/pub/login',d);return false})}
function askSignup(){dlg(`<h3 style="margin:0 0 12px;font-weight:900">Create account</h3><input class="in" name="name" placeholder="Name" required style="margin-bottom:12px"><input class="in" name="email" type="email" placeholder="Email" required style="margin-bottom:12px"><input class="in" name="password" type="password" minlength="6" placeholder="Password (min 6)" required>`,'Create account',d=>{authDo('/pub/signup',d);return false})}
async function boot(){
 try{await api.load();route()}
 catch(e){route();if(/Login/.test(e.message))askLogin();else toast(e.message)}
}

const P={grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
bag:'<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>',
link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
doc:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
dollar:'<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
gear:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8"/><line x1="12" y1="1" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="23"/><line x1="1" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="23" y2="12"/>',
user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
help:'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
send:'<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
refresh:'<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',
bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
menu:'<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>',
x:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
ch:'<polyline points="9 18 15 12 9 6"/>',chd:'<polyline points="6 9 12 15 18 9"/>',
search:'<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
check:'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
cursor:'<path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/>',
shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>',
wallet:'<path d="M21 12V7a2 2 0 0 0-2-2H5a2 2 0 0 1 0-4h14"/><path d="M3 5v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4z"/>',
copy:'<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
out:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
pcircle:'<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>',
edit:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',
trash:'<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
arrow:'<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>'};
const ic=(n,s=22,w=2)=>`<svg width="${Math.round(s*.7)}" height="${Math.round(s*.7)}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
const $=s=>document.querySelector(s),m2=n=>'₹'+Number(n).toFixed(2),inr=n=>'₹'+Number(n).toLocaleString('en-IN');
let tT;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),2200)};
function dlg(body,ok,cb,wrap){$('#dform').innerHTML=body+(ok?`<div class="acts"><button type="button" class="o" data-a="close">Cancel</button><button class="k">${ok}</button></div>`:'');$('#dform').onsubmit=e=>{e.preventDefault();if(cb&&cb(Object.fromEntries(new FormData(e.target)))===false)return;$('#dlg').close()};$('#dlg').showModal()}
const xb=`<button type="button" class="xb" data-a="close" aria-label="Close">${ic('x',24)}</button>`;
const st=s=>`<span class="pill ${{approved:'ok',pending:'wait',rejected:'no'}[s]||''}">${s}</span>`;
const hd=(t,c)=>`<h1 class="page">${t}</h1><div class="pcap">${c}</div>`;
const NAV=[['dashboard','Dashboard','grid'],['offers','All Offers','bag'],['campaigns','Smart Links','link'],['reports','Reports','doc'],['withdraw','Wallet','dollar'],['postback','Postback','gear'],['profile','Profile','user'],['support','Support','help']];
let view='dashboard',open=false,of='all',oq='',rt='all',rd='all',rs='all',cols=new Set(['Time','Click ID','Offer Name','Event','Status','P1 (Worker)','P2 (Refer)']),wm='upi',wt='payouts',calc=null;
const COLS=['Time','Click ID','Offer Name','Event','Status','P1 (Worker)','P2 (Refer)','IP Address','Sub 1','Sub 2'];

const sc3=(t,c,tint,ico,v,money)=>`<div class="sc" style="--c:${c};--t:${tint}"><div class="tn">${ic(ico,52,1.6)}</div><div class="sl">${t}</div><div class="s3">${['Today','Yesterday','Total'].map((l,i)=>`<div><small>${l}</small><b>${money?m2(v[i]):v[i]}</b></div>`).join('')}</div></div>`;
const V={
dashboard(){const s=DB.stats;return `<a class="tgb" href="https://t.me/pathakcpa" target="_blank" rel="noopener"><i>${ic('send',26)}</i><div><b>Join Telegram Channel</b><small>Get new offers &amp; payment updates instantly.</small></div><span class="ch">${ic('ch',26)}</span></a>`+
sc3('Revenue (₹)','#22c55e','#e7f6ec','dollar',s.rev,1)+
`<div class="sc" style="--c:#f97316;--t:#fdeee4"><div class="tn">${ic('refresh',52,1.6)}</div><div class="sl">Pending Approval (₹)</div><div class="big"><b>${m2(s.pend)}</b></div><div class="vp">${ic('clock',18)} Verification in progress</div></div>`+
sc3('Conversions','#a855f7','#f3e8fd','check',s.conv,0)+sc3('Clicks','#3b82f6','#e8eefc','cursor',s.clicks,0)+
`<div class="card sm"><div class="mini"><div><span class="dot" style="background:#fdba8c"></span><span style="color:var(--amb)">Pending Leads: ${s.pl}</span></div><div class="r"><span class="dot" style="background:#22c55e"></span><span style="color:var(--grn)">Main Balance: ${m2(ME.balance)}</span></div><div class="full">Website ID: ${ME.id}</div></div></div>
<div class="card hero"><div><b>How to Start Earning?</b><p>Learn how to select offers, create smart campaigns (P1/P2), and track your income.</p></div><button class="k sm w" data-a="go" data-id="offers">Browse offers</button></div>`},

offers(){const o=DB.offers.filter(x=>x.title.toLowerCase().includes(oq.toLowerCase()));
return `<div class="pill-in">${ic('search',26)}<input id="oq" placeholder="Search High Paying Offers..." value="${oq}" aria-label="Search offers"></div><div class="pill-in">${ic('filter',26)}<select id="of" aria-label="Filter offers"><option value="all">All Offers</option><option value="pub" ${of==='pub'?'selected':''}>Public Only</option><option value="my" ${of==='my'?'selected':''}>My Approved</option></select>${ic('chd',22)}</div>`+
(o.map(x=>`<div class="oc"><div class="oh"><div class="lg">${x.ico}</div><div><h3>${x.title}</h3><div class="meta">${x.cat} • <b>${x.type}</b></div></div><span class="act">Active</span></div><div class="te"><span>Total Earnings</span><b>${m2(x.pay)}</b></div><button class="k" data-a="detail" data-id="${x.id}">Start Earning ${ic('arrow',20,2.4)}</button></div>`).join('')||'<div class="card" style="text-align:center;color:var(--sub)">No Offers Found.</div>')},

campaigns(){const box=(c,ico,t,u)=>`<div class="lb ${c}"><div class="lt">${ic(ico,22)}${t}</div><div class="lr2"><div class="lu">${u}</div><button class="cb" data-a="copy" data-id="${u}">Copy</button></div></div>`;
return `<div class="card hd2"><div><h1 class="page" style="margin:0;font-size:20px">My Smart Campaigns</h1><div class="pcap" style="margin:2px 0 0;line-height:1.5">Create P1/P2 links &amp; manage workers</div></div><button class="k cn" data-a="newCamp">${ic('pcircle',28,1.8)}<span>Create<br>New</span></button></div>`+
(DB.camps.map(c=>{const b=DB.base||'';return `<div class="card"><div class="ch2"><div><div class="ct">${c.title}</div><div class="cs"><span>${c.offer}</span><span class="pill ok">Active</span></div></div><div class="ca"><button data-a="editCamp" data-id="${c.id}" aria-label="Edit campaign">${ic('edit',24,1.6)}</button><button data-a="delCamp" data-id="${c.id}" aria-label="Delete campaign">${ic('trash',24,1.6)}</button></div></div>`+
box('b','link','1. Worker Link (P1)',b+'campaign/'+c.id)+box('p','user','2. Refer Link (P2)',b+'refer/'+c.id)+box('y','shield','3. Tracking Status',b+'track/'+c.id)+`</div>`}).join('')||'<div class="card" style="text-align:center;color:var(--sub)">No Campaigns Created Yet.</div>')},

reports(){const L=DB.leads.filter(l=>(rt==='all'||(rt==='ok'&&l.st==='approved')||(rt==='wait'&&l.st==='pending'))&&(rs==='all'||l.src===rs)),ch=(k,l,v,a)=>`<button class="o ${v===k?'on':''}" data-a="${a}" data-id="${k}">${l}</button>`;
const cell={Time:l=>l.t,'Click ID':l=>l.click,'Offer Name':l=>l.offer,Event:l=>l.ev,Status:l=>st(l.st),'P1 (Worker)':l=>inr(l.p1),'P2 (Refer)':l=>inr(l.p2),'IP Address':l=>l.ip,'Sub 1':l=>l.s1||'–','Sub 2':l=>l.s2||'–'},C=COLS.filter(c=>cols.has(c));
return hd('Reports','Tracking history')+`<div class="row">${ch('all','📊 All Reports',rt,'rt')}${ch('ok','🎯 Paid / Approved',rt,'rt')}${ch('wait','⏳ Pending Check',rt,'rt')}</div><div class="row">${ch('all','All dates',rd,'rd')}${ch('today','☀️ Today',rd,'rd')}${ch('yest','🌙 Yesterday',rd,'rd')}<select class="in" id="rs" style="max-width:200px;padding:10px"><option value="all">All Sources</option>${['Direct Link','Smart Campaign'].map(x=>`<option ${rs===x?'selected':''}>${x}</option>`).join('')}</select><button class="o" data-a="colpick">Select Columns</button></div>
<div class="tw"><table><thead><tr>${C.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${L.map(l=>`<tr>${C.map(c=>`<td>${cell[c](l)}</td>`).join('')}</tr>`).join('')||`<tr><td colspan="${C.length}" style="text-align:center;color:var(--sub)">No leads in this view.</td></tr>`}</tbody></table></div>`},

withdraw(){const u=`<input class="in" name="name" placeholder="Enter Name (e.g. Rahul Pathak)" required style="margin-bottom:12px"><input class="in" name="upi" placeholder="Enter UPI ID (e.g. name@oksbi)" required>`,b=`<input class="in" name="holder" placeholder="Account Holder Name" required style="margin-bottom:12px"><input class="in" name="acc" inputmode="numeric" placeholder="Account Number" required style="margin-bottom:12px"><input class="in" name="acc2" inputmode="numeric" placeholder="Confirm Account Number" required style="margin-bottom:12px"><input class="in" name="ifsc" placeholder="IFSC Code (e.g. SBIN0001234)" required>`;
return `<div class="banner"><i>${ic('shield',28)}</i><div><b>Secure Payment Gateway</b><small>Payments are processed within <b style="color:#fff">3-7 Business Days (Net-7)</b>.</small></div></div>
<form class="card" id="wf"><div class="rp">${ic('wallet',36)}<span>Request Payout</span></div><div class="bal"><small>Available Balance</small><b>${m2(ME.balance)}</b><em>Min Withdraw: ₹100.00</em></div>
<label class="l" style="margin-top:0">Amount (INR)</label><input class="in" name="amount" type="number" min="100" step="any" placeholder="₹0.00" required style="font-weight:700;font-size:17px"><label class="l">Payment Method</label><div class="pm"><button type="button" class="${wm==='upi'?'on':''}" data-a="wm" data-id="upi">UPI</button><button type="button" class="${wm==='bank'?'on':''}" data-a="wm" data-id="bank">Bank Transfer</button></div>${wm==='upi'?u:b}<button class="k" style="margin-top:20px">Request withdrawal</button></form>
<div class="row"><button class="o ${wt==='payouts'?'on':''}" data-a="wt" data-id="payouts">Payouts</button><button class="o ${wt==='tx'?'on':''}" data-a="wt" data-id="tx">Transactions</button></div>
<div class="card">${wt==='payouts'?(DB.pay.map(p=>`<div class="li"><span><b>${m2(p.a)}</b> <span class="cap">${p.m} · ${p.d}</span></span>${st(p.st)}</div>`).join('')||'No payout history found.'):(DB.tx.map(t=>`<div class="li"><span>${t.n}<br><span class="cap">${t.d}</span></span><b style="color:${t.a<0?'var(--red)':'var(--grn)'}">${t.a<0?'−':'+'}${m2(Math.abs(t.a))}</b></div>`).join('')||'No transactions yet.')}</div>`},

postback(){const r=(t,c,d)=>`<div class="r"><b style="color:${c}">${t}</b> : ${d}</div>`;
return `<div class="card"><label class="l" style="margin-top:0">Global Postback URL</label><input class="in" id="pb" style="font:500 13px 'Roboto Mono',monospace;border-radius:16px" placeholder="https://domain.com/callback?click_id={click_id}&amp;payout={payout}&amp;status={event_id}" value="${DB.postback}"><button class="k" data-a="savePb" style="margin-top:16px">Save</button>
<div class="mx"><h5>Available Macros (S2S Tokens):</h5>${r('{click_id}','#2563eb','Publisher Click ID')}${r('{event_id}','#2563eb','Goal Token (e.g. reg)')}${r('{payout}','#16a34a','Publisher Profit')}${r('{p1_upi}','#9333ea','Worker UPI (Masked)')}<div class="r"><b style="color:#ea580c">{sub1}</b> to <b style="color:#ea580c">{sub5}</b> : Extra Sub IDs</div>${r('{ip}','#dc2626','User IP Address')}<p class="n">ℹ️ Add these tags to your URL to receive live data when a lead is approved.</p></div></div>`},

profile(){return hd('Profile','Your account')+`<div class="card"><b>Details</b><label class="l">Name</label><input class="in" value="${ME.name}" readonly><label class="l">Email</label><input class="in" value="${ME.email}" readonly><label class="l">ID</label><input class="in" value="${ME.id}" readonly></div>
<form class="card" id="pf"><b>Security</b><label class="l">Current Password</label><input class="in" name="old" type="password" required autocomplete="current-password"><label class="l">New Password</label><input class="in" name="new" type="password" minlength="6" required autocomplete="new-password"><label class="l">Confirm Password</label><input class="in" name="cnf" type="password" required autocomplete="new-password"><div class="acts"><button class="k">Update</button></div></form>`},

support(){return hd('Support','Ask us anything')+`<form class="card" id="tf"><textarea class="in" name="msg" rows="4" placeholder="Write your problem. Include the Click ID if it is about a lead." required></textarea><div class="acts"><button class="k">Submit Ticket</button></div></form>`+DB.tk.map(t=>`<div class="card"><p style="margin:0 0 8px">${t.msg}</p>${t.reply?`<div style="background:var(--grnbg);color:#15803d;padding:12px 14px;border-radius:16px"><b>Reply:</b> ${t.reply}</div>`:'<span class="pill wait">Waiting for reply</span>'}</div>`).join('')}};

const ACT={close:()=>$('#dlg').close(),go:id=>{open=false;location.hash=id;if(location.hash.slice(1)===view)render()},menu:()=>{open=!open;shell()},
refresh:async()=>{await api.load();toast('Data refreshed');render()},
bell:()=>dlg(`<div class="dh" style="border:0;padding:0"><h2 style="font-size:18px;margin:2px 0">Alerts</h2>${xb}</div>${DB.alerts.map(a=>`<div class="bx blue" style="margin-top:12px"><h4>${a.t}</h4><p style="font-size:13px">${a.d}</p></div>`).join('')||'No new alerts'}`),
of:id=>{of=id;render()},rt:id=>{rt=id;render()},rd:id=>{rd=id;render()},wm:id=>{wm=id;render()},wt:id=>{wt=id;render()},
copy:async id=>{try{await navigator.clipboard.writeText(id);toast('Link copied')}catch(e){toast('Press and hold the link to copy')}},
copyLk:async()=>{const i=$('#lk');try{await navigator.clipboard.writeText(i.value);toast('Link copied')}catch(e){i.select();toast('Press and hold to copy')}},
detail:async id=>{const o=DB.offers.find(x=>x.id===id),u=await api.link(id);dlg(`<div class="dh"><div class="lg">${o.ico}</div><div><span class="tag">${o.cat}</span><span class="tag p">${o.type}</span><h2>${o.title}</h2><div class="pot">Total Potential: ${m2(o.pay)}</div></div>${xb}</div>
${o.terms?`<div class="bx red"><h4>Important Terms &amp; Conditions:</h4><p>${o.terms}</p></div>`:''}<div class="bx blue"><h4>${ic('link',20)} Your Smart Tracking Link</h4><div class="lr"><input id="lk" value="${u}" readonly aria-label="Tracking link"><button type="button" class="cp" data-a="copyLk">${ic('copy',20)}Copy</button></div><div class="hint">${ic('shield',16)} Use this link to track P1 &amp; P2 automatically.</div></div>
<div class="eb">Earning Breakdown</div><div class="tb"><table><thead><tr><th>Event / Action</th><th>Type</th><th>Payout</th></tr></thead><tbody>${o.ev.map(e=>`<tr><td>${e[0]} <small>(${e[1]})</small></td><td class="cpa">${e[2]}</td><td class="mon">${m2(e[3])}</td></tr>`).join('')}</tbody></table></div><div class="bx yel"><h4>Instructions &amp; for workers:</h4><p>${o.ins}</p></div>`,'')},
newCamp:()=>openCamp(),editCamp:id=>openCamp(DB.camps.find(c=>c.id===id)),
delCamp:id=>dlg(`<h3 style="margin:0 0 8px;font-weight:900">Delete Campaign</h3><p>Workers using this link will stop earning. This cannot be undone.</p>`,'Delete Campaign',async()=>{await api.deleteCampaign(id);DB.camps=DB.camps.filter(c=>c.id!==id);toast('Campaign deleted');render()}),
colpick:()=>dlg(`<h3 style="margin:0 0 12px;font-weight:900">Select Columns</h3><div class="two">${COLS.map(c=>`<label style="display:flex;gap:8px;align-items:center"><input type="checkbox" name="${c}" style="width:auto" ${cols.has(c)?'checked':''}>${c}</label>`).join('')}</div>`,'Apply',d=>{cols=new Set(Object.keys(d));render()}),
savePb:async()=>{DB.postback=$('#pb').value.trim();await api.savePostback(DB.postback);toast('Postback saved')},signup:()=>askSignup(),logout:()=>{try{localStorage.removeItem(TK)}catch(e){}location.reload()}};
function openCamp(c){calc=c?JSON.parse(JSON.stringify(c)):{id:'',title:'',offer:DB.offers[0].title,ev:[],en:false};calc.en=calc.ev.some(e=>e.p2>0);if(!c)setEv();dlg(`<h3 style="margin:0 0 4px;font-weight:900">${c?'Edit Campaign':'New Campaign'}</h3><label class="l">Campaign name</label><input class="in" name="title" value="${calc.title}" required><label class="l">Select Offer</label><select class="in" name="offer" id="offsel"><option value="">-- Choose Offer --</option>${DB.offers.map(o=>`<option ${o.title===calc.offer?'selected':''}>${o.title}</option>`).join('')}</select><div class="row" style="margin-top:18px;justify-content:space-between"><span class="cap">Payout Calculator (Set Rates)</span><label class="pill" style="cursor:pointer;background:var(--purbg);color:var(--pur)"><input type="checkbox" style="width:auto" ${calc.en?'checked':''} data-cp="en"> Enable P2 (Referral)</label></div><div id="calc"></div>`,'Save',d=>{if(!d.offer){toast('Choose an offer first');return false}if(calc.ev.some(e=>e.p1+(calc.en?e.p2:0)>e.max)){toast('P1 + P2 is more than the max pay');return false}api.saveCampaign({...calc,title:d.title,offer:d.offer}).catch(e=>toast(e.message));const n={...calc,title:d.title,offer:d.offer};if(!calc.en)n.ev.forEach(e=>e.p2=0);delete n.en;if(c)Object.assign(c,n);else DB.camps.push({...n,id:'c'+Date.now()});toast('Campaign saved');render()});renderCalc();$('#offsel').onchange=e=>{calc.offer=e.target.value;setEv();renderCalc()}}
function setEv(){const o=DB.offers.find(x=>x.title===calc.offer)||DB.offers[0];calc.ev=o.ev.map(e=>({n:e[0],max:e[3],p1:0,p2:0}))}
function renderCalc(){$('#calc').innerHTML=calc.ev.map((e,i)=>{const over=e.p1+(calc.en?e.p2:0)>e.max;return `<div class="calc ${over?'over':''}"><div style="display:flex;justify-content:space-between;margin-bottom:8px"><b>${e.n}</b><span class="pill">Max Pay: ₹${e.max}</span></div><div class="two"><div><span class="cap">Worker (P1)</span><input class="in" style="padding:12px" type="number" min="0" value="${e.p1||''}" placeholder="0" data-cp="p1" data-i="${i}"></div>${calc.en?`<div><span class="cap" style="color:var(--pur)">Refer (P2)</span><input class="in" style="padding:12px" type="number" min="0" value="${e.p2||''}" placeholder="0" data-cp="p2" data-i="${i}"></div>`:''}</div>${over?'<div style="color:var(--red);font-size:13px;margin-top:6px">P1 + P2 is more than the max pay.</div>':`<div class="cap" style="margin-top:6px">You keep ${inr(e.max-e.p1-(calc.en?e.p2:0))}</div>`}</div>`}).join('')}

function shell(){$('#hdr').innerHTML=`<div class="logo">CASH<b>FLIX</b></div><div class="hb"><button class="ib" data-a="refresh" aria-label="Refresh">${ic('refresh',24)}</button><a class="ib bl" href="https://t.me/pathakcpa" target="_blank" rel="noopener" aria-label="Telegram">${ic('send',24)}</a><button class="ib bell" data-a="bell" aria-label="Alerts">${ic('bell',24)}<span class="bg">${DB.alerts.length}</span></button><button class="ib sq" id="hm" data-a="menu" aria-label="Menu">${ic(open?'x':'menu',28)}</button></div>`;
 $('#side').className=open?'open':'';$('#bd').className='bd'+(open?' on':'');
 $('#side').innerHTML=`<div class="wal"><span>Wallet Balance</span><b>${m2(ME.balance)}</b><code>ID: ${ME.id}</code></div><nav>${NAV.map(([k,l,i])=>`<a class="n ${view===k?'on':''}" tabindex="0" data-a="go" data-id="${k}">${ic(i,26,1.8)}${l}${view===k?`<span class="ch">${ic('ch',22)}</span>`:''}</a>`).join('')}</nav><a class="tg" href="https://t.me/pathakcpa" target="_blank" rel="noopener">${ic('send',24)} Join Telegram</a><button class="lo" data-a="logout">${ic('out',22)} Logout</button>`}
function render(){shell();$('#main').innerHTML=V[view]()}
function route(){const h=location.hash.slice(1);view=V[h]?h:'dashboard';open=false;render();scrollTo(0,0)}
document.addEventListener('click',e=>{if(e.target.id==='bd'){open=false;shell();return}const t=e.target.closest('[data-a]');if(t&&ACT[t.dataset.a])ACT[t.dataset.a](t.dataset.id,t)});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('aside a[data-a]'))e.target.click()});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='oq'){oq=t.value;const p=t.selectionStart;render();const i=$('#oq');i.focus();i.setSelectionRange(p,p)}
 if(t.dataset.cp){const i=+t.dataset.i,k=t.dataset.cp;if(k==='en')calc.en=t.checked;else calc.ev[i][k]=+t.value||0;renderCalc();if(k!=='en'){const n=document.querySelector(`[data-cp="${k}"][data-i="${i}"]`);if(n)n.focus()}}});
document.addEventListener('change',e=>{if(e.target.id==='rs'){rs=e.target.value;render()}if(e.target.id==='of'){of=e.target.value;render()}});
document.addEventListener('submit',async e=>{const f=e.target,d=Object.fromEntries(new FormData(f));
 if(f.id==='wf'){e.preventDefault();if(+d.amount<100)return toast('Minimum withdrawal is ₹100');if(+d.amount>ME.balance)return toast('Amount is more than your balance');if(wm==='bank'&&d.acc!==d.acc2)return toast('❌ Account numbers do not match!');await api.withdraw({...d,method:wm});ME.balance-=+d.amount;DB.pay.unshift({d:'Today',a:+d.amount,m:wm.toUpperCase(),st:'pending'});toast('Withdrawal requested');render()}
 if(f.id==='pf'){e.preventDefault();if(d.new!==d.cnf)return toast('New passwords do not match');await api.changePass(d);f.reset();toast('Password changed')}
 if(f.id==='tf'){e.preventDefault();await api.ticket(d);DB.tk.unshift({id:'t'+Date.now(),msg:d.msg,reply:''});toast('Ticket sent');render()}});
window.addEventListener('hashchange',route);boot();

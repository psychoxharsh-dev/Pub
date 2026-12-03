const HOME_URL=''; // CashFlix home ka link yahan dein. Khali hai to Back Home button nahi dikhega.
const API='https://cash-flix-dytv.onrender.com', TK='cfpub_token';
const getTok=()=>{try{return localStorage.getItem(TK)||''}catch(e){return ''}};
const setTok=t=>{try{localStorage.setItem(TK,t)}catch(e){}};
async function rq(path,body){
 const r=await fetch(API+path,{method:'POST',headers:{'Content-Type':'application/json','x-pub-token':getTok()},body:JSON.stringify(body||{})});
 const j=await r.json().catch(()=>({ok:false,error:'Server error'}));
 if(!j.ok) throw new Error(j.error||'Failed');
 return j;
}
const api={
 login:async d=>{const j=await rq('/pub/login',{email:d.email,password:d.password});setTok(j.token);return j},
 register:async d=>{
   const j=await rq('/pub/signup',{name:d.name,email:d.email,password:d.password});
   setTok(j.token);
   // Application ki details admin ko Tickets mein dikhengi
   const info=['Publisher application',`Traffic: ${d.trafficSource||'-'}`,`Experience: ${d.experience||'-'}`,`Phone: ${d.phone||'-'}`,`Link: ${d.link||'-'}`,`Strategy: ${d.strategy||'-'}`].join('\n');
   try{await rq('/pub/ticket',{msg:info.slice(0,1000)})}catch(e){}
   return j;
 },
 forgot:async()=>false
};
const $=s=>document.querySelector(s);
const I={back:'<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',check:'<polyline points="20 6 9 17 4 12"/>',spin:'<path d="M21 12a9 9 0 1 1-6.2-8.55"/>',chat:'<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z"/>'};
const ic=(n,s=20,w=2)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
let tT;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),2400)};
let view='login',agree=false,busy=false,msg=null,F={};
const LEGAL={terms:['Terms of Service',[['1. Account Approval:','All accounts require manual verification (24-48 hours).'],['2. Traffic Policy:','No bots, VPN, or fake clicks allowed. Violation leads to a ban.'],['3. Payments:','Processed via UPI/Bank. Minimum threshold applies.'],['4. No Guarantee:','Earnings depend on your traffic quality. We do not guarantee fixed income.'],['5. Anti-Fraud:','Any suspicious activity will result in immediate termination without pay.']]],
privacy:['Privacy Policy',[['Data Security:','256-bit SSL encryption used.'],['Usage:','Data is used strictly for payouts and tracking.']]]};
function legal(k){const [t,r]=LEGAL[k];$('#dlg').innerHTML=`<h3>${t}</h3>${r.map(x=>`<p><b>${x[0]}</b> ${x[1]}</p>`).join('')}<button class="ag" data-a="close">I Understand &amp; Agree</button>`;$('#dlg').showModal()}
const OPT=(a,v)=>a.map(x=>`<option ${v===x?'selected':''}>${x}</option>`).join('');
function auth(mode){const reg=mode==='register';
return `<div class="auth">${HOME_URL?`<button class="back" data-a="home">${ic('back',14,2.5)} Back Home</button>`:''}<div class="wm">CASH<b>FLIX</b></div><div class="ac"><div class="ah"><i>${ic('lock',30)}</i><h2>${reg?'Join Network':'Partner Login'}</h2><p>Secure Gateway • 2026 Edition</p></div>
${msg?`<div class="msg ${msg.type}" role="alert">${msg.text}</div>`:''}
<form class="f" id="af" novalidate>${reg?`<div class="f2"><input class="in" name="name" placeholder="Full Name" value="${F.name||''}" aria-label="Full Name" required><div><input class="in" name="phone" placeholder="Phone Number" inputmode="tel" value="${F.phone||''}" aria-label="Phone Number" required><p class="hint">${ic('chat',10)} WhatsApp number recommended</p></div></div>
<div class="tb"><label>Traffic Details (Required)</label><select class="in w" name="trafficSource" aria-label="Traffic source"><option value="" disabled ${F.trafficSource?'':'selected'}>Select Traffic Source</option>${OPT(['YouTube Channel','Telegram Channel','Website / Blog (SEO)','Paid Ads (Google/FB)','Instagram / FB Page','Email / SMS Marketing','Other'],F.trafficSource)}</select><select class="in w" name="experience" aria-label="Experience">${OPT(['Beginner (0-1 Year)','Intermediate (1-3 Years)','Expert (3+ Years)','Agency / Media Buyer'],F.experience)}</select><input class="in w" name="link" placeholder="Paste Channel/Site Link Here" value="${F.link||''}" aria-label="Channel or site link"><textarea class="in" name="strategy" placeholder="Describe your promotion strategy..." aria-label="Promotion strategy">${F.strategy||''}</textarea></div>`:''}
<input class="in" name="email" type="email" placeholder="Email Address" value="${F.email||''}" aria-label="Email Address" autocomplete="email" required><input class="in" name="password" type="password" placeholder="Password" aria-label="Password" autocomplete="${reg?'new-password':'current-password'}" required>
${reg?`<div class="tc"><input type="checkbox" id="terms" data-a="agree" ${agree?'checked':''}><label for="terms">I agree to the <u data-a="legal" data-id="terms" role="button" tabindex="0">Terms</u> &amp; <u data-a="legal" data-id="privacy" role="button" tabindex="0">Privacy Policy</u>, and confirm that my traffic is legit.</label></div>`:`<div class="fp"><button type="button" data-a="forgot">Forgot Password?</button></div>`}
<button class="sub" ${(reg&&!agree)||busy?'disabled':''}>${busy?ic('spin',20):reg?'Submit Application':ic('lock',18)+' Access Dashboard'}</button></form>
<div class="sw">${reg?'Already have an account? <button data-a="go" data-id="login">Login Here</button>':'New Publisher? <button data-a="go" data-id="register">Create Account</button>'}</div></div></div>`}
function done(){return `<div class="auth"><div class="wm">CASH<b>FLIX</b></div><div class="ac done"><div class="ck">${ic('check',40,2.5)}</div><h2>Application Received!</h2><div class="st"><b>Status: UNDER REVIEW</b><p>Your account is currently pending manual verification. Our compliance team will review your traffic source within 24 hours.</p></div><button class="hm" data-a="go" data-id="login">Login par jayein</button></div></div>`}
function render(){$('#app').innerHTML=view==='done'?done():auth(view);scrollTo(0,0)}
function route(){const h=location.hash.slice(1);const n=['login','register','done'].includes(h)?h:'login';if(n!==view){msg=null;busy=false;F={};agree=false}view=n;render()}
function snap(){const f=$('#af');if(f)F=Object.fromEntries(new FormData(f))}
const ACT={close:()=>$('#dlg').close(),go:id=>{snap();location.hash=id;if(location.hash.slice(1)===view)route()},home:()=>{location.href=HOME_URL},legal:id=>legal(id),
agree:(i,t)=>{agree=t.checked;snap();const b=$('#af .sub');if(b)b.disabled=!agree||busy},
forgot:async()=>{const e=(document.querySelector('[name=email]')||{}).value;if(!e)return toast('Enter your email first');await api.forgot(e);toast('Password reset abhi available nahi hai. Support se contact karein')}};
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;if(t.dataset.a==='legal')e.preventDefault();if(ACT[t.dataset.a])ACT[t.dataset.a](t.dataset.id,t)});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('u[data-a]'))e.target.click()});
document.addEventListener('submit',async e=>{if(e.target.id!=='af')return;e.preventDefault();snap();const d=F,reg=view==='register';
 if(!d.email||!d.password||(reg&&(!d.name||!d.phone||!d.trafficSource||!d.link))){msg={type:'error',text:reg?'Please fill your details, traffic source and link.':'Enter your email and password.'};return render()}
 if(reg&&d.password.length<6){msg={type:'error',text:'Password must be at least 6 characters.'};return render()}
 busy=true;msg=null;render();
 try{await api[reg?'register':'login'](d);busy=false;if(reg){location.hash='done'}else{location.href='/'}}
 catch(x){busy=false;msg={type:'error',text:x.message||'Something went wrong. Please try again.'};render()}});
window.addEventListener('hashchange',route);route();

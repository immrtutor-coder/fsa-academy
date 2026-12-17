/* FSA – Federal Star Academy · Supabase edition
   Needs config.js (SUPABASE_URL + SUPABASE_ANON_KEY) and supabase/schema.sql run once. */
new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true});
{
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const COST={apply:10,bid:5};
const ROLES={student:'Student / Parent – find tutors',teacher:'Teacher / Tutor – teach students',freelancer:'Freelancer – bid on projects',client:'Client – post projects for freelancers',collab:'Collaborator / Institute – partner with FSA'};
const RSHORT={student:'Student',teacher:'Teacher',freelancer:'Freelancer',client:'Client',collab:'Collaborator'};
const QS=['What was the name of your first school?',"What is your mother's maiden name?",'In which city were you born?','What was the name of your favourite teacher?','What is the name of your oldest cousin?'];
const CTRY={PK:['Pakistan','PKR'],AE:['UAE','AED'],SA:['Saudi Arabia','SAR'],OT:['Other','USD']};
const CUR=['PKR','AED','SAR','USD'];
const PM={jazzcash:{n:'JazzCash',c:'#d71920'},easypaisa:{n:'Easypaisa',c:'#1d9a48'},nayapay:{n:'NayaPay',c:'#e8711c'}};
const pmBadge=k=>PM[k]?`<span class="pm" style="--pm:${PM[k].c}">${PM[k].n}</span>`:esc(k);
const pkr=n=>'PKR '+Number(n||0).toLocaleString();
const LEVELS=['Primary','Middle (6–8)','Matric / O Level / IGCSE','FSc / A Level / IB','University','Professional / Adult'];
const UNITS={hour:'per hour',month:'per month',fixed:'fixed'};
const CATS=['Assignment & report writing','Web & app development','Graphic design','Data entry & Excel','Translation (Urdu / Arabic / English)','Video & animation','Digital marketing','Research & analysis','Other'];
const KINDS=['Academy partnership','Content creation','Exam paper setting','Referral partner','Institute listing','Other'];
const S={sb:null,uid:null,email:'',acct:null,owner:false,profiles:{},treqs:[],apps:[],appCounts:{},projects:[],bids:[],collabs:[],reviews:[],msgs:[],pays:[],payCfg:{},packs:[],thread:null,route:'home',tab:'treqs',started:false,fails:0};
const me=()=>S.profiles[S.uid]||{};
const nm=id=>S.profiles[id]?.name||'FSA member';
const ini=n=>String(n||'?').split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase();
const ago=t=>{if(!t)return'';const m=Math.round((Date.now()-t)/6e4);if(m<1)return'just now';if(m<60)return m+' min ago';const h=Math.round(m/60);if(h<24)return h+' h ago';const d=Math.round(h/24);return d+(d==1?' day ago':' days ago')};
const money=(a,c)=>a||a===0?`${esc(c||'')} ${Number(a).toLocaleString()}`:'—';
const has=r=>(me().roles||[]).includes(r);
const opt=(arr,sel)=>arr.map(([v,t])=>`<option value="${esc(v)}"${v==sel?' selected':''}>${esc(t)}</option>`).join('');
const ctryOpts=sel=>opt(Object.entries(CTRY).map(([k,v])=>[k,v[0]]),sel);
const where=p=>[p.city,CTRY[p.country]?.[0]].filter(Boolean).map(esc).join(', ');
const rating=id=>{const r=S.reviews.filter(x=>x.targetId===id);if(!r.length)return'<span class="mut">No reviews yet</span>';const a=r.reduce((s,x)=>s+Number(x.stars||0),0)/r.length;return`★ ${a.toFixed(1)} <span class="mut">(${r.length})</span>`};
const byNew=a=>[...a].sort((x,y)=>(y.createdAt||0)-(x.createdAt||0));
const myPay=()=>S.pays.filter(r=>r.userId===S.uid);
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,4500)}
function modal(html){$('#mbody').innerHTML=html;$('#modal').hidden=false;$('#mbody').querySelector('input,textarea,select,button')?.focus()}
function closeModal(){$('#modal').hidden=true;$('#mbody').innerHTML=''}
const LS={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
async function hash(s){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
const norm=s=>String(s||'').trim().toLowerCase().replace(/\s+/g,' ');
const rid=()=>crypto.randomUUID?crypto.randomUUID():Math.random().toString(36).slice(2)+Date.now().toString(36);
const trustKey=()=>'fsa_trusted_'+S.uid;
const devName=()=>{const u=navigator.userAgent;const os=/Android/.test(u)?'Android':/iPhone|iPad/.test(u)?'iOS':/Mac/.test(u)?'Mac':/Windows/.test(u)?'Windows':'Linux';const br=/Edg\//.test(u)?'Edge':/Chrome\//.test(u)?'Chrome':/Safari\//.test(u)?'Safari':/Firefox\//.test(u)?'Firefox':'Browser';return br+' on '+os};

/* ---------- Supabase helpers ---------- */
const camel=k=>k.replace(/_([a-z])/g,(_,c)=>c.toUpperCase());
const conv=row=>{const o={};for(const[k,v]of Object.entries(row||{}))o[camel(k)]=(k.endsWith('_at')||k==='reset_req')&&v?Date.parse(v):v;return o};
async function q(p){const{data,error}=await p;if(error)throw error;return data}
const ERR={NOT_ENOUGH_COINS:'You don\'t have enough coins. Buy coins on your Profile page.',JOB_CLOSED:'This tutor job is closed.',PROJECT_CLOSED:'This project is no longer open.',OWN_POST:'You can\'t apply to your own post.',NOT_TEACHER:'Add the Teacher role on your Profile page to apply.',NOT_FREELANCER:'Add the Freelancer role on your Profile page to bid.',NOT_ALLOWED:'You are not allowed to do that.',TOO_MANY_PENDING:'You have 3 payments waiting for verification. Please wait for them first.',METHOD_OFF:'That payment method is not available right now.',ALREADY_HANDLED:'This was already handled.',BAD_PACK:'That coin package is not available.'};
function errMsg(e){const m=String(e?.message||'');for(const k in ERR)if(m.includes(k))return ERR[k];if(e?.code==='23505')return'That was already submitted.';if(e?.code==='42501')return'You are not allowed to do that.';return m||'Something went wrong. Please try again.'}

/* ---------- Gate (sign in, onboarding question, new-device question) ---------- */
const STAR='<svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true"><path fill="#e8251a" d="M12 1.8l3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.6l-6.3 3.6 1.5-7.1L1.8 9.2l7.2-.8z"/></svg>';
function gate(inner){$('#shell').hidden=true;const g=$('#gate');g.hidden=false;g.innerHTML=`<div class="card"><div class="brand">${STAR}Federal Star Academy</div>${inner}</div>`;g.querySelector('input,select')?.focus()}
function gateOff(){$('#gate').hidden=true;$('#gate').innerHTML='';$('#shell').hidden=false}

function authView(mode='login',note=''){
  const t={login:['Sign in to FSA','Sign in'],signup:['Create your FSA account','Create account'],forgot:['Reset your password','Continue']}[mode];
  gate(`<form data-form="auth" data-mode="${mode}"><p class="kick">Tutors · Students · Freelancers</p><h1>${t[0]}</h1>${note?`<p>${esc(note)}</p>`:''}
  ${mode==='signup'?'<label class="field"><span>Email</span><input name="email" type="email" required autocomplete="email"></label>'
   /* 15 Dec 2026: sign in (and reset) with the EMAIL or the USER ID, e.g. "admin FSA" */
   :'<label class="field"><span>Email or User ID</span><input name="email" type="text" required autocomplete="username" placeholder="you@example.com or your User ID"></label>'}
  ${mode!=='forgot'?`<label class="field"><span>Password${mode==='signup'?' (at least 8 characters)':''}</span><input name="password" type="password" required minlength="${mode==='signup'?8:6}" autocomplete="${mode==='signup'?'new-password':'current-password'}"></label>`:''}
  <button class="btn red">${t[1]}</button><p class="err" id="gerr"></p>
  <p class="small" style="color:#9aa5af">${mode==='login'?'New to FSA? <a href="#" data-act="authmode" data-id="signup" style="color:#ff5a4f">Create an account</a> · <a href="#" data-act="authmode" data-id="forgot" style="color:#ff5a4f">Forgot password?</a>':'<a href="#" data-act="authmode" data-id="login" style="color:#ff5a4f">Back to sign in</a>'}</p></form>`);
}

async function init(){
  const cfg=window.FSA_CONFIG||{};
  if(!window.supabase||!cfg.SUPABASE_URL||!cfg.SUPABASE_ANON_KEY||cfg.SUPABASE_URL.includes('YOUR-')){gate('<h1>Setup needed</h1><p>Open <b>config.js</b> and paste your Supabase project URL and anon key. See README.md, step 3.</p>');return}
  S.sb=supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY);
  S.sb.auth.onAuthStateChange((ev,session)=>{
    if(ev==='PASSWORD_RECOVERY'){gate(`<form data-form="newpass"><h1>Choose a new password</h1><label class="field"><span>New password</span><input name="password" type="password" required minlength="8" autocomplete="new-password"></label><button class="btn red">Save password</button><p class="err" id="gerr"></p></form>`);return}
    if(ev==='SIGNED_OUT'){location.hash='';location.reload()}
  });
  const{data:{session}}=await S.sb.auth.getSession();
  if(!session){authView();return}
  await afterLogin(session);
}

async function afterLogin(session){
  if(S.uid===session.user.id)return;S.uid=session.user.id;S.email=session.user.email||'';
  gate('<p>Loading your account…</p>');
  try{
    const [acct,prof]=await Promise.all([q(S.sb.from('accounts').select('*').maybeSingle()),q(S.sb.from('profiles').select('*').eq('id',S.uid).maybeSingle())]);
    if(prof){S.profiles[S.uid]=conv(prof);S.owner=!!prof.is_admin}
    if(!acct||!prof){S.hasProf=!!prof;onboarding(acct);return}
    S.acct=conv(acct);
    if(LS.get(trustKey())==='1'){enter();logLogin('Trusted device')}else secCheck();
  }catch(e){gate(`<h1>Couldn't load your account</h1><p>${esc(errMsg(e))}</p><button class="btn red" data-act="reload">Try again</button>`)}
}

function onboarding(hasAcct){
  S.hasAcct=!!hasAcct;
  gate(`<form data-form="onboard">
  <p class="kick">Welcome to FSA</p><h1>A few questions before you start</h1>
  <p class="mut">Answer once. We use them to set up your dashboard.</p>
  <fieldset><legend>1. What would you like to do on FSA? Choose all that apply.</legend><div class="checks">${Object.entries(ROLES).map(([k,v])=>`<label><input type="checkbox" name="roles" value="${k}">${esc(v)}</label>`).join('')}</div></fieldset>
  <label class="field"><span>2. Your full name (shown to other members)</span><input name="name" required maxlength="60" autocomplete="name"></label>
  <div class="row"><label class="field"><span>Country</span><select name="country">${ctryOpts('PK')}</select></label><label class="field"><span>City</span><input name="city" maxlength="50" placeholder="e.g. Lahore, Dubai, Riyadh"></label></div>
  ${hasAcct?'':`<fieldset><legend>3. Choose a security question</legend><p class="small" style="color:#9aa5af">We ask it every time you sign in on a new phone or computer.</p>
  <label class="field"><span>Question</span><select name="q">${opt(QS.map(q=>[q,q]))}</select></label>
  <label class="field"><span>Your answer (not case-sensitive)</span><input name="a" required minlength="2" maxlength="80" autocomplete="off"></label></fieldset>`}
  <button class="btn red">Create my FSA profile</button><p class="err" id="gerr"></p></form>`);
}

function secCheck(){
  const a=S.acct;const until=Number(LS.get('fsa_lock_'+S.uid)||0);
  if(a.resetReq&&Date.now()-a.resetReq>=864e5){gate(`<form data-form="newq"><p class="kick">Security reset</p><h1>Choose a new security question</h1><p>Your 24-hour reset wait is over.</p>
    <label class="field"><span>Question</span><select name="q">${opt(QS.map(q=>[q,q]))}</select></label>
    <label class="field"><span>Answer</span><input name="a" required minlength="2" maxlength="80" autocomplete="off"></label>
    <button class="btn red">Save and continue</button></form>`);return}
  const locked=until>Date.now();
  gate(`<form data-form="sec"><p class="kick">New sign-in detected</p><h1>Confirm it's you</h1>
  <p>This device (${esc(devName())}) hasn't been used with your FSA account before. Answer your security question to continue.</p>
  <label class="field"><span>${esc(a.q)}</span><input name="a" required autocomplete="off" ${locked?'disabled':''}></label>
  <label style="display:flex;gap:10px;align-items:center;margin-bottom:14px"><input type="checkbox" name="trust" checked style="width:20px;min-height:20px;accent-color:#e8251a"> Trust this device (don't ask again here)</label>
  <button class="btn red" ${locked?'disabled':''}>Continue</button>
  <p class="err" id="gerr">${locked?'Too many wrong answers. Try again in a few minutes.':''}</p>
  <p class="small" style="color:#9aa5af">${a.resetReq?`Reset requested ${ago(a.resetReq)}. You can set a new question 24 hours after the request. Answering correctly cancels the reset.`:'Forgot your answer? <a href="#" data-act="reqreset" style="color:#ff5a4f">Request a reset</a> (takes 24 hours, for your safety).'}</p>
  <p class="small"><a href="#" data-act="signout" style="color:#9aa5af">Sign out</a></p></form>`);
}

async function logLogin(how){
  const logins=[{at:Date.now(),device:devName(),how},...(S.acct.logins||[])].slice(0,12);S.acct.logins=logins;
  try{await q(S.sb.from('accounts').update({logins}).eq('user_id',S.uid))}catch(e){}
}

/* ---------- 15 Dec 2026: User ID sign-in + password reset with the security question ---------- */
// an email is used as it is; a User ID (e.g. "admin FSA") is turned into the account's sign-in email by the server
async function loginEmail(v){v=String(v||'').trim();if(v.includes('@'))return v;return await q(S.sb.rpc('login_email',{p_id:v}))}
async function sendResetLink(email){const{error}=await S.sb.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});if(error)throw error;authView('login','If that email has an account, a reset link is on its way.')}
function resetByQuestion(login,qn){
  gate(`<form data-form="qreset" data-login="${esc(login)}"><p class="kick">Forgot password</p><h1>Answer your security question</h1>
  <p class="mut">${esc(qn)}</p>
  <label class="field"><span>Your answer (not case-sensitive)</span><input name="a" required autocomplete="off"></label>
  <label class="field"><span>New password (at least 8 characters)</span><input name="password" type="password" required minlength="8" autocomplete="new-password"></label>
  <label class="field"><span>Type the new password again</span><input name="password2" type="password" required minlength="8" autocomplete="new-password"></label>
  <button class="btn red">Save new password</button><p class="err" id="gerr"></p>
  <p class="small" style="color:#9aa5af">${login.includes('@')?`<a href="#" data-act="emailreset" data-id="${esc(login)}" style="color:#ff5a4f">Send me an email link instead</a> · `:''}<a href="#" data-act="authmode" data-id="login" style="color:#ff5a4f">Back to sign in</a></p></form>`);
}
const gateForms={
  async auth(f,form){const mode=form.dataset.mode;const sb=S.sb;$('#gerr').textContent='';
    try{
      if(mode==='login'){const email=await loginEmail(f.email);if(!email)throw new Error('Invalid login');
        const{data,error}=await sb.auth.signInWithPassword({email,password:f.password});if(error)throw error;await afterLogin(data.session)}
      if(mode==='signup'){const{data,error}=await sb.auth.signUp({email:f.email,password:f.password,options:{emailRedirectTo:location.origin+location.pathname}});if(error)throw error;
        if(data.session)await afterLogin(data.session);else authView('login','Check your email and click the confirmation link, then sign in.')}
      // 15 Dec 2026: FORGOT PASSWORD. Step 1 asks for the email or User ID. If the account has a security question, the member answers it
      // and chooses a new password right here (no email needed). Otherwise (or on request) the email reset link is sent as before.
      if(mode==='forgot'){const login=f.email.trim();const qn=await q(sb.rpc('reset_question',{p_login:login}));
        if(qn){resetByQuestion(login,qn);return}
        if(login.includes('@')){await sendResetLink(login);return}
        throw new Error('No security question is set for that User ID. Ask the FSA admin to reset your password.')}
    }catch(e){const m=String(e.message||'');$('#gerr').textContent=/Invalid login/i.test(m)?'Email / User ID or password is wrong.':/confirm/i.test(m)?'Please confirm your email first. Check your inbox.':m}
  },
  // 15 Dec 2026: answer the security question + new password -> the server checks the answer and saves the password (5 tries, then 15 min lock)
  async qreset(f,form){$('#gerr').textContent='';
    if(f.password!==f.password2){$('#gerr').textContent='The two passwords are not the same.';return}
    const r=await q(S.sb.rpc('reset_password_with_answer',{p_login:form.dataset.login,p_answer:f.a,p_new:f.password}));
    if(r==='OK'){authView('login','Password changed. Sign in with your new password.');return}
    $('#gerr').textContent=r==='LOCKED'?'Too many wrong answers. Please wait 15 minutes and try again.':r==='SHORT'?'The new password needs at least 8 characters.':'That answer is not right. Check it and try again.'},
  async newpass(f){const{error}=await S.sb.auth.updateUser({password:f.password});if(error){$('#gerr').textContent=error.message;return}toast('Password changed.');const{data:{session}}=await S.sb.auth.getSession();S.uid=null;afterLogin(session)},
  async onboard(f,form){
    const roles=new FormData(form).getAll('roles');
    if(!roles.length){$('#gerr').textContent='Choose at least one option in question 1.';return}
    try{
      const pr={name:f.name.trim(),roles,country:f.country,city:f.city.trim(),currency:CTRY[f.country][1]};
      if(S.hasProf)await q(S.sb.from('profiles').update(pr).eq('id',S.uid));else await q(S.sb.from('profiles').insert({id:S.uid,...pr}));
      if(!S.hasAcct){const salt=rid();const h=await hash(salt+norm(f.a));
        await q(S.sb.from('accounts').insert({q:f.q,salt,h,logins:[{at:Date.now(),device:devName(),how:'Account created'}]}))}
      const acct=await q(S.sb.from('accounts').select('*').maybeSingle());S.acct=conv(acct);
      LS.set(trustKey(),'1');
      enter((roles.includes('teacher')||roles.includes('freelancer'))?'profile':'home');
      toast('Welcome to FSA. 150 free coins are in your account.');
    }catch(e){$('#gerr').textContent=errMsg(e)}
  },
  async sec(f,form){
    const ok=(await hash(S.acct.salt+norm(f.a)))===S.acct.h;
    if(!ok){S.fails++;if(S.fails>=5){LS.set('fsa_lock_'+S.uid,String(Date.now()+10*6e4));S.fails=0;secCheck();return}
      $('#gerr').textContent=`That answer doesn't match. ${5-S.fails} tries left.`;form.a.value='';form.a.focus();return}
    if(new FormData(form).get('trust'))LS.set(trustKey(),'1');
    if(S.acct.resetReq){S.acct.resetReq=null;try{await q(S.sb.from('accounts').update({reset_req:null}).eq('user_id',S.uid))}catch(e){}}
    enter();logLogin('Security question');
  },
  async newq(f){const salt=rid();const h=await hash(salt+norm(f.a));
    await q(S.sb.from('accounts').update({q:f.q,salt,h,reset_req:null}).eq('user_id',S.uid));Object.assign(S.acct,{q:f.q,salt,h,resetReq:null});
    LS.set(trustKey(),'1');enter();logLogin('Security question reset')}
};

/* ---------- Data ---------- */
const TABLES={
  profiles:[()=>S.sb.from('profiles').select('*').limit(2000),a=>{S.profiles={};for(const p of a)S.profiles[p.id]=p;S.owner=!!S.profiles[S.uid]?.isAdmin}],
  tutor_reqs:[()=>S.sb.from('tutor_reqs').select('*').order('created_at',{ascending:false}).limit(300),a=>S.treqs=a],
  applications:[()=>S.sb.from('applications').select('*').limit(1000),a=>S.apps=a],
  projects:[()=>S.sb.from('projects').select('*').order('created_at',{ascending:false}).limit(300),a=>S.projects=a],
  bids:[()=>S.sb.from('bids').select('*').limit(2000),a=>S.bids=a],
  collabs:[()=>S.sb.from('collabs').select('*').order('created_at',{ascending:false}).limit(200),a=>S.collabs=a],
  reviews:[()=>S.sb.from('reviews').select('*').limit(2000),a=>S.reviews=a],
  messages:[()=>S.sb.from('messages').select('*').order('created_at',{ascending:false}).limit(1000),a=>S.msgs=a],
  payment_requests:[()=>S.sb.from('payment_requests').select('*').order('created_at',{ascending:false}).limit(500),a=>S.pays=a],
  payment_config:[()=>S.sb.from('payment_config').select('*').eq('id',1),a=>{const first=!S.cfgSeen;S.cfgSeen=true;S.payCfg=a[0]||{};if(first&&S.route==='admin')S.rerender=true}],
  coin_packs:[()=>S.sb.from('coin_packs').select('*').eq('active',true).order('sort'),a=>S.packs=a]
};
async function load(t){try{const d=await q(TABLES[t][0]());TABLES[t][1](d.map(conv))}catch(e){console.warn(t,e)}}
const pending={};let flushT;
function reload(...ts){for(const t of ts)pending[t]=1;clearTimeout(flushT);flushT=setTimeout(async()=>{const list=Object.keys(pending);for(const k of list)delete pending[k];await Promise.all(list.map(load));if(S.rerender){S.rerender=false;route_()}else refresh()},250)}
async function startData(){
  if(S.started)return;S.started=true;
  await Promise.all(Object.keys(TABLES).map(load));
  S.sb.channel('fsa-live').on('postgres_changes',{event:'*',schema:'public'},p=>{const t=p.table;if(!TABLES[t])return;reload(t,...(t==='applications'?['tutor_reqs']:[]))}).subscribe();
  setInterval(()=>reload('tutor_reqs'),60000);
  route_();
}
function enter(route){gateOff();if(route)history.replaceState(null,'','#'+route);startData().then(()=>{});if(S.started)route_()}

/* ---------- Routing & shell ---------- */
const NAV=()=>[['home','Dashboard'],['tutors','Find tutors'],['tutor-jobs','Tutor jobs'],['projects','Freelance projects'],['collab','Collaborate'],['messages','Messages'],['my','My work'],['profile','Profile'],['settings','Settings'],...(S.owner?[['admin','Admin']]:[])];
function route_(){
  const h=location.hash.slice(1)||'home';S.route=h;
  const base=h.startsWith('p-')?'projects':h;
  $('#nav').innerHTML=NAV().map(([k,t])=>`<a href="#${k}" class="${k===base?'on':''}">${t}${k==='messages'&&unread()?` <span class="tag red">${unread()}</span>`:''}</a>`).join('')+'<a href="#" data-act="signout">Sign out</a>';
  const v=h.startsWith('p-')?V.project:(V[h]||V.home);
  $('#view').innerHTML=v.html();v.fill?.();window.scrollTo(0,0);header();
}
window.addEventListener('hashchange',()=>{if(S.started&&!$('#shell').hidden)route_()});
function header(){$('#coinbal').textContent=me().coins??'–';$('#whoami').textContent=me().name||S.email}
function refresh(){
  if(!S.started||$('#shell').hidden)return;header();
  const h=S.route;const v=h.startsWith('p-')?V.project:(V[h]||V.home);
  v.fill?.();
  const n=unread();const ma=[...document.querySelectorAll('#nav a')].find(a=>a.getAttribute('href')==='#messages');if(ma)ma.innerHTML='Messages'+(n?` <span class="tag red">${n}</span>`:'');
}
const lastRead=k=>Number(LS.get('fsa_read_'+k)||0);
function unread(){let n=0;for(const m of S.msgs)if(m.toId===S.uid&&(m.createdAt||0)>lastRead(m.thread))n++;return n}

/* ---------- Views ---------- */
const empty=t=>`<div class="empty">${t}</div>`;
const person=id=>{const p=S.profiles[id]||{};return`<div class="pers"><div class="av">${esc(ini(p.name))}</div><div><b>${esc(p.name||'FSA member')}</b><div class="small mut">${where(p)}${(p.roles||[]).length?' · '+p.roles.map(r=>RSHORT[r]).filter(Boolean).join(', '):''}</div></div></div>`};

function treqCard(r){
  const n=r.applicants||0;const mine=r.ownerId===S.uid;const applied=S.apps.some(a=>a.reqId===r.id&&a.teacherId===S.uid);
  return`<article class="item"><div class="head" style="margin:0"><h3>${esc(r.title)}</h3><span class="tag ${r.status==='open'?'open':''}">${r.status==='open'?'Open':'Tutor hired'}</span></div>
  <div class="chips"><span class="chip">${esc(r.subject)}</span><span class="chip">${esc(r.level)}</span><span class="chip">${r.mode==='home'?'Home tuition':r.mode==='both'?'Online or home':'Online'}</span>${r.gender&&r.gender!=='any'?`<span class="chip">${r.gender==='female'?'Female':'Male'} tutor preferred</span>`:''}</div>
  <p>${esc(r.description)}</p>
  <div class="meta"><span class="price">${money(r.budget,r.currency)} <span class="small mut">${UNITS[r.unit]||''}</span></span><span>${where(r)}</span><span>${esc(nm(r.ownerId))}</span><span>${ago(r.createdAt)}</span><span>${n} applicant${n==1?'':'s'}</span></div>
  <div class="acts">${mine?`<a class="btn sm" href="#my" data-act="tab" data-id="treqs">See applicants</a>`:r.status!=='open'?'':applied?'<span class="tag open">You applied</span>':`<button class="btn red sm" data-act="apply" data-id="${esc(r.id)}">Apply · ${COST.apply} coins</button>`}${mine?'':`<button class="btn sm" data-act="chat" data-id="${esc(r.ownerId)}">Message</button>`}</div></article>`;
}
function projCard(p){
  const bs=S.bids.filter(b=>b.projectId===p.id);const avg=bs.length?Math.round(bs.reduce((s,b)=>s+Number(b.amount||0),0)/bs.length):null;
  return`<article class="item"><div class="head" style="margin:0"><h3><a href="#p-${esc(p.id)}">${esc(p.title)}</a></h3><span class="tag ${p.status==='open'?'open':''}">${({open:'Open for bids',awarded:'Awarded',in_progress:'In progress',completed:'Completed'})[p.status]||esc(p.status)}</span></div>
  <div class="meta"><span class="price">${money(p.min,p.currency)} – ${money(p.max,'')}</span><span>${p.type==='hourly'?'Hourly':'Fixed price'}</span><span>${esc(p.category)}</span><span>${bs.length} bid${bs.length==1?'':'s'}${avg!=null?` · avg ${money(avg,p.currency)}`:''}</span><span>${ago(p.createdAt)}</span></div>
  <p>${esc(String(p.description||'').slice(0,220))}${(p.description||'').length>220?'…':''}</p>
  <div class="chips">${(p.skills||[]).map(s=>`<span class="chip">${esc(s)}</span>`).join('')}</div></article>`;
}
function tutorCard(p){
  return`<article class="item">${person(p.id)}<div><b>${esc(p.headline||'Tutor at FSA')}</b></div>
  <div class="chips">${(p.subjects||[]).map(s=>`<span class="chip">${esc(s)}</span>`).join('')||'<span class="mut small">No subjects added yet</span>'}</div>
  <div class="meta"><span class="price">${p.rate?money(p.rate,p.currency)+' <span class="small mut">'+(UNITS[p.unit]||'')+'</span>':'Rate on request'}</span><span>${(p.modes||[]).map(m=>m==='home'?'Home tuition':'Online').join(' · ')}</span><span>${rating(p.id)}</span></div>
  <div class="acts"><button class="btn sm" data-act="viewp" data-id="${esc(p.id)}">View profile</button>${p.id===S.uid?'':`<button class="btn red sm" data-act="chat" data-id="${esc(p.id)}">Message</button>`}</div></article>`;
}

const V={};
V.home={html(){const p=me();return`
<section class="hero"><div class="main"><div><p class="mut">Salaam,</p><h1>${esc(p.name||'Welcome')}</h1><p class="mut">${(p.roles||[]).map(r=>RSHORT[r]).join(' · ')} ${p.city?'· '+esc(p.city):''}</p></div>
<div class="acts">${has('student')?'<a class="btn red" href="#post-tutor">Post a tutor requirement</a>':''}${has('client')?'<a class="btn red" href="#post-project">Post a project</a>':''}${has('teacher')?'<a class="btn" href="#tutor-jobs">Browse tutor jobs</a>':''}${has('freelancer')?'<a class="btn" href="#projects">Find projects to bid on</a>':''}${has('collab')?'<a class="btn" href="#collab">Collaboration board</a>':''}</div></div>
<div class="stats" id="stats"></div></section>
<div class="grid g2"><section class="panel"><h2>Needs your attention</h2><div id="attn" class="list"></div></section><section class="panel"><h2>Latest on FSA</h2><div id="feed" class="list"></div></section></div>`},
fill(){const myP=S.projects.filter(p=>p.ownerId===S.uid),myR=S.treqs.filter(r=>r.ownerId===S.uid),myB=S.bids.filter(b=>b.freelancerId===S.uid),myA=S.apps.filter(a=>a.teacherId===S.uid);
 $('#stats').innerHTML=[['Coins',me().coins??0,1],['Open tutor jobs',S.treqs.filter(r=>r.status==='open').length],['Open projects',S.projects.filter(p=>p.status==='open').length],['Unread messages',unread()],['My bids',myB.length],['My applications',myA.length]].map(([t,n,h])=>`<div class="stat ${h?'hot':''}"><b>${esc(n)}</b><span>${t}</span></div>`).join('');
 const at=[];
 for(const p of myP){const n=S.bids.filter(b=>b.projectId===p.id).length;if(p.status==='open'&&n)at.push(`<div class="item"><b>${n} bid${n==1?'':'s'} on “${esc(p.title)}”</b><a href="#p-${esc(p.id)}">Review bids and award</a></div>`)}
 for(const r of myR){const n=S.apps.filter(a=>a.reqId===r.id&&a.status==='sent').length;if(r.status==='open'&&n)at.push(`<div class="item"><b>${n} tutor${n==1?'':'s'} applied to “${esc(r.title)}”</b><a href="#my" data-act="tab" data-id="treqs">Choose a tutor</a></div>`)}
 for(const b of myB.filter(b=>b.status==='awarded')){const p=S.projects.find(x=>x.id===b.projectId);if(p)at.push(`<div class="item"><b>You were awarded “${esc(p.title)}”</b><a href="#p-${esc(p.id)}">Accept or decline</a></div>`)}
 for(const a of myA.filter(a=>a.status==='hired')){const r=S.treqs.find(x=>x.id===a.reqId);if(r)at.push(`<div class="item"><b>You were hired for “${esc(r.title)}”</b><button class="btn sm" data-act="chat" data-id="${esc(r.ownerId)}">Message the student</button></div>`)}
 for(const r of myPay().filter(r=>r.status==='pending'))at.push(`<div class="item"><b>${pkr(r.amount)} via ${pmBadge(r.method)} is being verified</b><span class="mut small">TID ${esc(r.tid)} · ${r.coins} coins will be added once approved.</span></div>`);
 for(const r of myPay().filter(r=>r.status==='rejected'&&Date.now()-(r.doneAt||0)<7*864e5))at.push(`<div class="item"><b>Payment ${esc(r.tid)} was not approved</b><span class="mut small">${esc(r.reason||'Please check the transaction ID and try again.')}</span><a href="#profile">Coins & payments</a></div>`);
 if(S.owner){const n=S.pays.filter(r=>r.status==='pending').length;if(n)at.push(`<div class="item"><b>${n} payment${n==1?'':'s'} waiting for verification</b><a href="#admin">Verify in Admin</a></div>`)}
 if(unread())at.push(`<div class="item"><b>${unread()} unread message${unread()==1?'':'s'}</b><a href="#messages">Open messages</a></div>`);
 if(!me().headline&&(has('teacher')||has('freelancer')))at.push('<div class="item"><b>Complete your profile</b><span class="mut">Add a headline, subjects or skills and your rate so people can find you.</span><a href="#profile">Edit profile</a></div>');
 $('#attn').innerHTML=at.join('')||empty('Nothing waiting for you right now.');
 const feed=byNew([...S.treqs.map(x=>({...x,k:'t'})),...S.projects.map(x=>({...x,k:'p'})),...S.collabs.map(x=>({...x,k:'c'}))]).slice(0,7);
 $('#feed').innerHTML=feed.map(x=>`<div class="item"><span class="tag">${x.k==='t'?'Tutor job':x.k==='p'?'Project':'Collaboration'}</span><b>${x.k==='p'?`<a href="#p-${esc(x.id)}">${esc(x.title)}</a>`:esc(x.title)}</b><div class="meta"><span>${esc(nm(x.ownerId))}</span><span>${ago(x.createdAt)}</span></div></div>`).join('')||empty('No posts yet. Be the first to post.');
}};

V.tutors={html:()=>`<div class="head"><div><h1>Find a tutor</h1><p class="mut">Teachers across Pakistan, the UAE and Saudi Arabia, online or at home.</p></div>${has('student')?'<a class="btn red" href="#post-tutor">Post your requirement</a>':''}</div>
<div class="filters"><input id="fq" placeholder="Subject, e.g. Physics, Quran, IELTS"><select id="fm"><option value="">Online or home</option><option value="online">Online</option><option value="home">Home tuition</option></select><select id="fc"><option value="">All countries</option>${ctryOpts('')}</select></div><div class="list" id="tlist"></div>`,
fill(){const go=()=>{const qq=norm($('#fq').value),m=$('#fm').value,c=$('#fc').value;
 const t=Object.values(S.profiles).filter(p=>(p.roles||[]).includes('teacher')).filter(p=>!qq||norm([p.headline,...(p.subjects||[]),p.bio].join(' ')).includes(qq)).filter(p=>!m||(p.modes||[]).includes(m)).filter(p=>!c||p.country===c);
 $('#tlist').innerHTML=t.map(tutorCard).join('')||empty('No tutors match. Try fewer filters, or post a requirement so tutors come to you.')};
 for(const id of['#fq','#fm','#fc'])$(id).oninput=go;go()}};

V['tutor-jobs']={html:()=>`<div class="head"><div><h1>Tutor jobs</h1><p class="mut">Requirements posted by students and parents. Applying costs ${COST.apply} coins.</p></div><a class="btn red" href="#post-tutor">Post a requirement</a></div>
<div class="filters"><input id="jq" placeholder="Search subject or text"><select id="jl"><option value="">All levels</option>${opt(LEVELS.map(l=>[l,l]))}</select><select id="jm"><option value="">Any mode</option><option value="online">Online</option><option value="home">Home tuition</option></select><select id="jc"><option value="">All countries</option>${ctryOpts('')}</select></div><div class="list" id="jlist"></div>`,
fill(){const go=()=>{const qq=norm($('#jq').value),l=$('#jl').value,m=$('#jm').value,c=$('#jc').value;
 const r=S.treqs.filter(x=>!qq||norm(x.title+' '+x.subject+' '+x.description).includes(qq)).filter(x=>!l||x.level===l).filter(x=>!m||x.mode===m||x.mode==='both').filter(x=>!c||x.country===c);
 $('#jlist').innerHTML=r.map(treqCard).join('')||empty('No tutor jobs match yet.')};for(const id of['#jq','#jl','#jm','#jc'])$(id).oninput=go;go()}};

V['post-tutor']={html:()=>{const p=me();return`<div class="head"><div><h1>Post a tutor requirement</h1><p class="mut">Tell teachers what you need. Tutors who match will apply and message you.</p></div></div>
<form class="panel" data-form="treq" style="max-width:820px">
<label class="field"><span>Title</span><input name="title" required maxlength="100" placeholder="e.g. Need O Level Chemistry tutor in DHA Lahore"></label>
<div class="row"><label class="field"><span>Subject</span><input name="subject" required maxlength="60" placeholder="e.g. Chemistry"></label><label class="field"><span>Level</span><select name="level">${opt(LEVELS.map(l=>[l,l]),LEVELS[2])}</select></label></div>
<label class="field"><span>Details</span><textarea name="description" required maxlength="1500" placeholder="Topics, exam board, days and times, number of classes per week…"></textarea></label>
<div class="row"><label class="field"><span>How should classes happen?</span><select name="mode"><option value="online">Online</option><option value="home">Home tuition (tutor comes to me)</option><option value="both">Either</option></select></label><label class="field"><span>Tutor gender preference</span><select name="gender"><option value="any">No preference</option><option value="female">Female</option><option value="male">Male</option></select></label></div>
<div class="row"><label class="field"><span>Country</span><select name="country">${ctryOpts(p.country||'PK')}</select></label><label class="field"><span>City</span><input name="city" value="${esc(p.city||'')}" maxlength="50"></label></div>
<div class="row"><label class="field"><span>Budget</span><input name="budget" type="number" min="0" step="1" required></label><label class="field"><span>Currency</span><select name="currency">${opt(CUR.map(c=>[c,c]),p.currency||'PKR')}</select></label><label class="field"><span>Per</span><select name="unit">${opt(Object.entries(UNITS),'month')}</select></label></div>
<button class="btn red">Post requirement</button></form>`}};

V.projects={html:()=>`<div class="head"><div><h1>Freelance projects</h1><p class="mut">Customer requirements open for bids. Bidding costs ${COST.bid} coins.</p></div><a class="btn red" href="#post-project">Post a project</a></div>
<div class="filters"><input id="pq" placeholder="Search title or skill"><select id="pc"><option value="">All categories</option>${opt(CATS.map(c=>[c,c]))}</select><select id="pt"><option value="">Fixed or hourly</option><option value="fixed">Fixed price</option><option value="hourly">Hourly</option></select><select id="ps"><option value="open">Open for bids</option><option value="">All statuses</option></select></div><div class="list" id="plist"></div>`,
fill(){const go=()=>{const qq=norm($('#pq').value),c=$('#pc').value,t=$('#pt').value,s=$('#ps').value;
 const r=S.projects.filter(x=>!qq||norm(x.title+' '+(x.skills||[]).join(' ')+' '+x.description).includes(qq)).filter(x=>!c||x.category===c).filter(x=>!t||x.type===t).filter(x=>!s||x.status===s);
 $('#plist').innerHTML=r.map(projCard).join('')||empty('No projects match.')};for(const id of['#pq','#pc','#pt','#ps'])$(id).oninput=go;go()}};

V['post-project']={html:()=>{const p=me();return`<div class="head"><div><h1>Post a project</h1><p class="mut">Describe the work. Freelancers will send bids with a price, delivery time and proposal.</p></div></div>
<form class="panel" data-form="project" style="max-width:820px">
<label class="field"><span>Project title</span><input name="title" required maxlength="100" placeholder="e.g. Design a logo and flyer for my tuition centre"></label>
<label class="field"><span>Category</span><select name="category">${opt(CATS.map(c=>[c,c]))}</select></label>
<label class="field"><span>Describe the work</span><textarea name="description" required maxlength="3000"></textarea></label>
<label class="field"><span>Skills needed (comma separated)</span><input name="skills" maxlength="200" placeholder="e.g. Photoshop, Urdu typing, WordPress"></label>
<div class="row"><label class="field"><span>Pay type</span><select name="type"><option value="fixed">Fixed price</option><option value="hourly">Hourly</option></select></label><label class="field"><span>Currency</span><select name="currency">${opt(CUR.map(c=>[c,c]),p.currency||'PKR')}</select></label></div>
<div class="row"><label class="field"><span>Budget from</span><input name="min" type="number" min="0" required></label><label class="field"><span>Budget to</span><input name="max" type="number" min="0" required></label><label class="field"><span>Needed within (days)</span><input name="days" type="number" min="1" value="7"></label></div>
<button class="btn red">Post project</button></form>`}};

V.project={html(){return`<div id="pd"></div>`},
fill(){const id=S.route.slice(2);const p=S.projects.find(x=>x.id===id);const el=$('#pd');
 if(!p){el.innerHTML=S.started?empty('This project was not found. <a href="#projects">Back to projects</a>'):empty('Loading project…');return}
 const keep=el.querySelector('form[data-form=bid]');if(keep&&keep.contains(document.activeElement)){fillBids(p);return}
 const mine=p.ownerId===S.uid;const myBid=S.bids.find(b=>b.projectId===id&&b.freelancerId===S.uid);
 el.innerHTML=`<p><a href="#projects">← All projects</a></p><div class="grid g2" style="grid-template-columns:minmax(0,1.6fr) minmax(0,1fr)"><section class="panel"><span class="tag ${p.status==='open'?'open':''}">${({open:'Open for bids',awarded:'Awarded – waiting for freelancer',in_progress:'In progress',completed:'Completed'})[p.status]||''}</span>
 <h1 style="font-size:32px;margin-top:10px">${esc(p.title)}</h1><div class="meta"><span class="price">${money(p.min,p.currency)} – ${money(p.max,'')}</span><span>${p.type==='hourly'?'Hourly':'Fixed price'}</span><span>${esc(p.category)}</span><span>Needed within ${esc(p.days||'?')} days</span><span>Posted ${ago(p.createdAt)}</span></div>
 <p style="white-space:pre-wrap;margin-top:12px">${esc(p.description)}</p><div class="chips">${(p.skills||[]).map(s=>`<span class="chip">${esc(s)}</span>`).join('')}</div>
 <div class="acts" style="margin-top:14px">${statusActs(p,mine,myBid)}</div></section>
 <aside class="panel"><h2>Client</h2>${person(p.ownerId)}<p class="small" style="margin-top:8px">${rating(p.ownerId)}</p>${mine?'':`<button class="btn sm" data-act="chat" data-id="${esc(p.ownerId)}">Message client</button>`}
 ${!mine&&p.status==='open'&&!myBid?`<hr style="border:0;border-top:1px solid var(--line);margin:16px 0"><h2>Place a bid</h2>${has('freelancer')?`<form data-form="bid" data-id="${esc(p.id)}"><div class="row"><label class="field"><span>Your price (${esc(p.currency)})</span><input name="amount" type="number" min="1" required></label><label class="field"><span>Delivery (days)</span><input name="days" type="number" min="1" required value="${esc(p.days||7)}"></label></div><label class="field"><span>Proposal</span><textarea name="proposal" required maxlength="1500" placeholder="Why you are a good fit, similar work, questions…"></textarea></label><button class="btn red">Place bid · ${COST.bid} coins</button></form>`:'<p class="mut">Add the Freelancer role in your <a href="#profile">profile</a> to bid.</p>'}`:''}
 ${myBid?`<p class="tag open" style="margin-top:12px">Your bid: ${money(myBid.amount,p.currency)} · ${esc(myBid.status)}</p>`:''}</aside></div>
 <section class="panel" style="margin-top:16px"><h2 id="bidh"></h2><div id="bids" class="list"></div></section>`;fillBids(p)}};
function statusActs(p,mine,myBid){
 if(mine&&p.status==='in_progress')return`<button class="btn red" data-act="pdone" data-id="${esc(p.id)}">Mark completed</button>`;
 if(mine&&p.status==='open')return`<button class="btn sm" data-act="pclose" data-id="${esc(p.id)}">Delete project</button>`;
 if(myBid&&myBid.status==='awarded')return`<button class="btn red" data-act="baccept" data-id="${esc(myBid.id)}">Accept project</button><button class="btn" data-act="bdecline" data-id="${esc(myBid.id)}">Decline</button>`;
 if(p.status==='completed'&&(mine||p.awardedTo===S.uid)){const other=mine?p.awardedTo:p.ownerId;const done=S.reviews.some(r=>r.ref===p.id&&r.reviewerId===S.uid);return done?'<span class="tag open">You left a review</span>':`<button class="btn red" data-act="review" data-id="${esc(other)}" data-ref="${esc(p.id)}">Review ${esc(nm(other))}</button>`}
 return'';
}
function fillBids(p){const bs=S.bids.filter(b=>b.projectId===p.id).sort((a,b)=>a.amount-b.amount);const mine=p.ownerId===S.uid;
 $('#bidh').textContent=`${bs.length} bid${bs.length==1?'':'s'}`;
 $('#bids').innerHTML=bs.map(b=>`<div class="item">${person(b.freelancerId)}<div class="meta"><span class="price">${money(b.amount,p.currency)}</span><span>in ${esc(b.days)} days</span><span>${rating(b.freelancerId)}</span><span>${ago(b.createdAt)}</span>${b.status!=='sent'?`<span class="tag ${b.status==='awarded'||b.status==='accepted'?'red':''}">${esc(b.status)}</span>`:''}</div><p style="white-space:pre-wrap">${esc(b.proposal)}</p>${mine?`<div class="acts">${p.status==='open'?`<button class="btn red sm" data-act="award" data-id="${esc(b.id)}">Award project</button>`:''}<button class="btn sm" data-act="chat" data-id="${esc(b.freelancerId)}">Message</button></div>`:''}</div>`).join('')||empty('No bids yet.')}

V.collab={html:()=>`<div class="head"><div><h1>Collaborate with FSA</h1><p class="mut">Academies, institutes, content creators and referral partners. Post an offer or reach out to one.</p></div><button class="btn red" data-act="newcollab">Post a collaboration</button></div>
<div class="grid g2"><section><h2>Collaboration board</h2><div class="list" id="clist"></div></section><section><h2>Collaborators & institutes</h2><div class="list" id="cpeople"></div></section></div>`,
fill(){$('#clist').innerHTML=S.collabs.map(c=>`<article class="item"><span class="tag">${esc(c.kind)}</span><h3>${esc(c.title)}</h3><p style="white-space:pre-wrap">${esc(c.description)}</p><div class="meta"><span>${esc(nm(c.ownerId))}</span><span>${ago(c.createdAt)}</span></div><div class="acts">${c.ownerId===S.uid?`<button class="btn sm" data-act="delcollab" data-id="${esc(c.id)}">Delete</button>`:`<button class="btn red sm" data-act="chat" data-id="${esc(c.ownerId)}">I'm interested</button>`}</div></article>`).join('')||empty('No collaboration offers yet.');
 $('#cpeople').innerHTML=Object.values(S.profiles).filter(p=>(p.roles||[]).includes('collab')).map(p=>`<div class="item">${person(p.id)}<p class="small">${esc(p.headline||'')}</p>${p.id===S.uid?'':`<div class="acts"><button class="btn sm" data-act="chat" data-id="${esc(p.id)}">Message</button></div>`}</div>`).join('')||empty('No collaborators yet.')}};

V.messages={html:()=>`<h1>Messages</h1><div class="chatwrap"><div class="threads" id="threads"></div><section class="panel" style="display:flex;flex-direction:column;gap:10px"><div id="chathead"></div><div class="log" id="log"></div><p class="small mut" style="margin:0">Messages are private between you and the other member. Never share passwords, CNIC or bank PINs.</p><form data-form="msg" id="msgf" style="display:flex;gap:8px"><input name="text" maxlength="2000" placeholder="Write a message" autocomplete="off" aria-label="Message"><button class="btn red">Send</button></form></section></div>`,
fill(){const th={};for(const m of S.msgs){const o=m.fromId===S.uid?m.toId:m.fromId;if(!th[o]||th[o].createdAt<m.createdAt)th[o]=m}
 if(S.thread&&!th[S.thread])th[S.thread]={createdAt:Date.now(),text:'New conversation'};
 const ids=Object.keys(th).sort((a,b)=>th[b].createdAt-th[a].createdAt);if(!S.thread&&ids.length)S.thread=ids[0];
 $('#threads').innerHTML=ids.map(o=>{const k=S.msgs.find(m=>m.fromId===o||m.toId===o)?.thread;const n=S.msgs.filter(m=>m.fromId===o&&m.toId===S.uid&&(m.createdAt||0)>lastRead(k)).length;return`<button class="thr ${o===S.thread?'on':''}" data-act="thread" data-id="${esc(o)}"><b>${esc(nm(o))}</b>${n?` <span class="tag red">${n}</span>`:''}<div class="small mut" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(th[o].text)}</div></button>`}).join('')||empty('No conversations yet. Use a Message button on any tutor, job or project.');
 $('#msgf').hidden=!S.thread;
 if(!S.thread){$('#chathead').innerHTML='';$('#log').innerHTML='';return}
 $('#chathead').innerHTML=person(S.thread);
 const ms=S.msgs.filter(m=>(m.fromId===S.thread&&m.toId===S.uid)||(m.toId===S.thread&&m.fromId===S.uid)).sort((a,b)=>a.createdAt-b.createdAt);
 $('#log').innerHTML=ms.map(m=>`<div class="msg ${m.fromId===S.uid?'me':''}">${esc(m.text)}<small>${ago(m.createdAt)}</small></div>`).join('')||'<p class="mut">Say salaam 👋</p>';
 $('#log').scrollTop=1e9;if(ms.length){const k=ms[0].thread,last=ms[ms.length-1].createdAt;if(last>lastRead(k))LS.set('fsa_read_'+k,String(last))}}};

V.my={html:()=>`<h1>My work</h1><div class="tabs" id="tabs">${[['treqs','My tutor requirements'],['projects','My projects'],['bids','My bids'],['apps','My tutor applications']].map(([k,t])=>`<button data-act="tab" data-id="${k}" class="${S.tab===k?'on':''}">${t}</button>`).join('')}</div><div id="mywork" class="list"></div>`,
fill(){const t=S.tab;let h='';
 if(t==='treqs'){h=S.treqs.filter(r=>r.ownerId===S.uid).map(r=>{const ap=S.apps.filter(a=>a.reqId===r.id);return`<article class="item"><div class="head" style="margin:0"><h3>${esc(r.title)}</h3><span class="tag ${r.status==='open'?'open':''}">${r.status==='open'?'Open':'Tutor hired'}</span></div><div class="meta"><span>${money(r.budget,r.currency)} ${UNITS[r.unit]||''}</span><span>${ago(r.createdAt)}</span><span>${ap.length} applicants</span></div>
 ${ap.map(a=>`<div class="item" style="background:var(--bg)">${person(a.teacherId)}<div class="meta"><span>Offer: ${money(a.rate,r.currency)} ${UNITS[r.unit]||''}</span><span>${rating(a.teacherId)}</span><span>${ago(a.createdAt)}</span>${a.status==='hired'?'<span class="tag red">Hired</span>':''}</div><p style="white-space:pre-wrap">${esc(a.message)}</p><div class="acts">${r.status==='open'?`<button class="btn red sm" data-act="hire" data-id="${esc(a.id)}">Hire this tutor</button>`:''}<button class="btn sm" data-act="chat" data-id="${esc(a.teacherId)}">Message</button><button class="btn sm" data-act="viewp" data-id="${esc(a.teacherId)}">Profile</button>${a.status==='hired'&&!S.reviews.some(x=>x.ref===r.id&&x.reviewerId===S.uid)?`<button class="btn sm" data-act="review" data-id="${esc(a.teacherId)}" data-ref="${esc(r.id)}">Review tutor</button>`:''}</div></div>`).join('')}
 <div class="acts"><button class="btn sm" data-act="deltreq" data-id="${esc(r.id)}">Delete requirement</button></div></article>`}).join('')||empty('You have not posted a tutor requirement. <a href="#post-tutor">Post one</a>')}
 if(t==='projects')h=S.projects.filter(p=>p.ownerId===S.uid).map(projCard).join('')||empty('No projects yet. <a href="#post-project">Post a project</a>');
 if(t==='bids')h=S.bids.filter(b=>b.freelancerId===S.uid).map(b=>{const p=S.projects.find(x=>x.id===b.projectId)||{};return`<div class="item"><h3><a href="#p-${esc(b.projectId)}">${esc(p.title||'Project')}</a></h3><div class="meta"><span>Your bid ${money(b.amount,p.currency)}</span><span>${esc(b.days)} days</span><span class="tag ${b.status==='awarded'||b.status==='accepted'?'red':''}">${esc(b.status)}</span><span>${ago(b.createdAt)}</span></div></div>`}).join('')||empty('No bids yet. <a href="#projects">Find projects</a>');
 if(t==='apps')h=S.apps.filter(a=>a.teacherId===S.uid).map(a=>{const r=S.treqs.find(x=>x.id===a.reqId)||{};return`<div class="item"><h3>${esc(r.title||'Tutor job')}</h3><div class="meta"><span>Your offer ${money(a.rate,r.currency)}</span><span class="tag ${a.status==='hired'?'red':''}">${esc(a.status)}</span><span>${ago(a.createdAt)}</span></div>${r.ownerId?`<div class="acts"><button class="btn sm" data-act="chat" data-id="${esc(r.ownerId)}">Message student</button></div>`:''}</div>`}).join('')||empty('No applications yet. <a href="#tutor-jobs">Browse tutor jobs</a>');
 $('#mywork').innerHTML=h;document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.id===t))}};

V.profile={html(){const p=me();return`<div class="head"><div><h1>Your profile</h1><p class="mut">This is what other members see. Signed in as ${esc(S.email)}.</p></div><button class="btn sm" data-act="viewp" data-id="${esc(S.uid)}">Preview public profile</button></div>
<div class="grid g2" style="grid-template-columns:minmax(0,1.5fr) minmax(0,1fr)">
<form class="panel" data-form="profile">
<fieldset style="border-color:var(--line)"><legend>I use FSA as</legend><div class="checks">${Object.entries(ROLES).map(([k,v])=>`<label><input type="checkbox" name="roles" value="${k}" ${has(k)?'checked':''}>${esc(v)}</label>`).join('')}</div></fieldset>
<div class="row"><label class="field"><span>Full name</span><input name="name" required maxlength="60" value="${esc(p.name)}"></label><label class="field"><span>Headline</span><input name="headline" maxlength="120" value="${esc(p.headline)}" placeholder="e.g. A Level Physics teacher, 8 years"></label></div>
<label class="field"><span>About you</span><textarea name="bio" maxlength="2000">${esc(p.bio)}</textarea></label>
<div class="row"><label class="field"><span>Country</span><select name="country">${ctryOpts(p.country)}</select></label><label class="field"><span>City</span><input name="city" maxlength="50" value="${esc(p.city)}"></label></div>
<label class="field"><span>Subjects you teach (comma separated)</span><input name="subjects" maxlength="300" value="${esc((p.subjects||[]).join(', '))}" placeholder="Physics, IGCSE Maths, Quran Tajweed"></label>
<label class="field"><span>Freelance skills (comma separated)</span><input name="skills" maxlength="300" value="${esc((p.skills||[]).join(', '))}" placeholder="Report writing, Canva, Excel"></label>
<div class="row"><label class="field"><span>Rate</span><input name="rate" type="number" min="0" value="${esc(p.rate??'')}"></label><label class="field"><span>Currency</span><select name="currency">${opt(CUR.map(c=>[c,c]),p.currency)}</select></label><label class="field"><span>Per</span><select name="unit">${opt(Object.entries(UNITS),p.unit)}</select></label></div>
<fieldset style="border-color:var(--line)"><legend>I teach</legend><div class="checks"><label><input type="checkbox" name="modes" value="online" ${(p.modes||[]).includes('online')?'checked':''}>Online</label><label><input type="checkbox" name="modes" value="home" ${(p.modes||[]).includes('home')?'checked':''}>Home tuition</label></div></fieldset>
<label class="field"><span>Languages</span><input name="languages" maxlength="120" value="${esc(p.languages)}" placeholder="English, Urdu, Arabic"></label>
<button class="btn red">Save profile</button></form>
<div class="grid" style="align-content:start">
<section class="panel"><h2>Coins & payments</h2><p class="price" id="pcoins">${esc(p.coins??0)} coins</p><p class="small mut">Applying to a tutor job costs ${COST.apply} coins. Bidding on a project costs ${COST.bid} coins.</p>
<div class="list" style="margin:10px 0" id="packs"></div>
<p class="small">Pay with ${Object.keys(PM).map(pmBadge).join(' ')}</p>
<h3 style="margin-top:14px">My payments</h3><div id="mypay" class="list"></div></section>
<section class="panel"><h2>Security</h2><p class="small">Your question: <b>${esc(S.acct?.q)}</b></p>
<form data-form="changeq"><label class="field"><span>Current answer</span><input name="old" required autocomplete="off"></label><label class="field"><span>New question</span><select name="q">${opt(QS.map(q=>[q,q]),S.acct?.q)}</select></label><label class="field"><span>New answer</span><input name="a" required minlength="2" autocomplete="off"></label><button class="btn sm">Change security question</button></form>
<hr style="border:0;border-top:1px solid var(--line);margin:14px 0">
<form data-form="changepw"><h3>Change password</h3><label class="field"><span>Current password</span><input name="old" type="password" required autocomplete="current-password"></label><label class="field"><span>New password (at least 8 characters)</span><input name="password" type="password" required minlength="8" autocomplete="new-password"></label><label class="field"><span>Type the new password again</span><input name="password2" type="password" required minlength="8" autocomplete="new-password"></label><button class="btn sm">Change password</button></form>
<hr style="border:0;border-top:1px solid var(--line);margin:14px 0"><div class="acts"><button class="btn sm" data-act="forget">Forget this device</button><button class="btn sm" data-act="signout">Sign out</button></div>
<h3 style="margin-top:14px">Recent sign-ins</h3><table class="stack"><thead><tr><th>When</th><th>Device</th><th>How</th></tr></thead><tbody>${(S.acct?.logins||[]).map(l=>`<tr><td>${esc(new Date(l.at).toLocaleString())}</td><td>${esc(l.device)}</td><td>${esc(l.how)}</td></tr>`).join('')}</tbody></table></section></div></div>`},
fill(){header();const pc=$('#pcoins');if(pc)pc.textContent=(me().coins??0)+' coins';
 const pk=$('#packs');if(pk)pk.innerHTML=S.packs.map(k=>`<div class="item" style="grid-template-columns:minmax(0,1fr) auto;align-items:center"><div><b>${esc(k.name)} · ${Number(k.coins).toLocaleString()} coins</b><div class="small mut">${pkr(k.pkr)}</div></div><button class="btn red sm" data-act="buy" data-id="${esc(k.id)}">Buy</button></div>`).join('')||'<p class="small mut">Coin packages will appear here.</p>';
 const el=$('#mypay');if(el)el.innerHTML=myPay().map(r=>`<div class="item" style="gap:4px"><div class="meta"><b style="color:var(--ink)">${pkr(r.amount)}</b>${pmBadge(r.method)}<span class="tag ${r.status==='approved'?'open':r.status==='rejected'?'red':''}">${({pending:'Waiting for verification',approved:'Approved',rejected:'Not approved'})[r.status]||esc(r.status)}</span></div><span class="small mut">${esc(r.coins)} coins · TID ${esc(r.tid)} · ${ago(r.createdAt)}${r.reason?' · '+esc(r.reason):''}</span></div>`).join('')||'<p class="small mut">No payments yet.</p>'}};

const THEMES=[['light','Light','Bright background, dark text. Best in daylight.','l'],['dark','Dark','Dark background, light text. Easier on the eyes at night.','d'],['system','System default','Follows your phone or computer setting.','s']];
const curTheme=()=>{const t=LS.get('fsa_theme');return t==='light'||t==='dark'?t:'system'};
function applyTheme(t){const r=document.documentElement;if(t==='light'||t==='dark'){r.dataset.fsaTheme=t;LS.set('fsa_theme',t)}else{delete r.dataset.fsaTheme;LS.del('fsa_theme')}}
V.settings={html:()=>`<h1>Settings</h1><section class="panel"><h2>Appearance</h2><p class="mut">Choose how FSA looks on this device.</p>
<div class="themes" role="radiogroup" aria-label="Theme">${THEMES.map(([k,n,d,c])=>`<button class="th ${curTheme()===k?'on':''}" role="radio" aria-checked="${curTheme()===k}" data-act="theme" data-id="${k}"><div class="prev ${c}" aria-hidden="true"><i></i><b><span></span><span></span><span></span><span></span></b></div><span>${n}</span><span class="small mut" style="font-weight:400">${d}</span></button>`).join('')}</div></section>
<section class="panel" style="margin-top:16px"><h2>Account & security</h2><p class="mut">Change your password or security question, see recent sign-ins, or forget this device on your Profile page.</p><a class="btn" href="#profile">Open Profile</a></section>`,
fill(){document.querySelectorAll('.th').forEach(b=>{const on=b.dataset.id===curTheme();b.classList.toggle('on',on);b.setAttribute('aria-checked',on)})}};

V.admin={html:()=>S.owner?`<h1>Admin</h1><p class="mut">Only FSA admins see this page.</p><div class="stats" id="astats" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr));margin-bottom:16px"></div>
<section class="panel"><h2>Payments to verify</h2><p class="small mut">Open your JazzCash, Easypaisa or NayaPay app, find the transaction ID, check the amount, then approve. Approving adds the coins.</p><div class="filters" style="max-width:420px"><select id="apf"><option value="pending">Waiting for verification</option><option value="">All payments</option><option value="approved">Approved</option><option value="rejected">Not approved</option></select></div><div id="apay" class="list"></div></section>
<section class="panel" style="margin-top:16px"><h2>Payment accounts</h2><p class="small mut">Members send money to these accounts. Leave a method unticked to hide it.</p><form data-form="paycfg">${Object.entries(PM).map(([k,m])=>{const c=S.payCfg[k]||{};return`<fieldset style="border-color:var(--line)"><legend>${pmBadge(k)}</legend><label style="display:flex;gap:10px;align-items:center;margin-bottom:10px"><input type="checkbox" name="${k}_on" ${c.on?'checked':''} style="width:20px;min-height:20px;accent-color:#e8251a"> Accept ${m.n}</label><div class="row"><label class="field"><span>Account title</span><input name="${k}_title" maxlength="60" value="${esc(c.title||'')}" placeholder="e.g. Federal Star Academy"></label><label class="field"><span>Mobile account number</span><input name="${k}_no" maxlength="20" inputmode="numeric" value="${esc(c.no||'')}" placeholder="03XX XXXXXXX"></label></div></fieldset>`}).join('')}<label class="field"><span>Note shown to payers (optional)</span><input name="note" maxlength="160" value="${esc(S.payCfg.note||'')}" placeholder="e.g. Payments are verified within 2 hours, 9am–9pm"></label><button class="btn red">Save payment accounts</button></form></section>
<section class="panel" style="margin-top:16px"><h2>Members</h2><div class="scroll"><table class="stack"><thead><tr><th>Name</th><th>Roles</th><th>Location</th><th>Coins</th><th>Add coins</th></tr></thead><tbody id="aus"></tbody></table></div></section>
<section class="panel" style="margin-top:16px"><h2>Moderate posts</h2><div id="aposts" class="list"></div></section>`:empty('Admin is for FSA admins only.'),
fill(){if(!S.owner)return;const ps=Object.values(S.profiles);
 $('#astats').innerHTML=[['Members',ps.length],['Teachers',ps.filter(p=>(p.roles||[]).includes('teacher')).length],['Freelancers',ps.filter(p=>(p.roles||[]).includes('freelancer')).length],['Tutor jobs',S.treqs.length],['Projects',S.projects.length],['Bids',S.bids.length],['Pending payments',S.pays.filter(r=>r.status==='pending').length]].map(([t,n])=>`<div class="stat"><b>${n}</b><span>${t}</span></div>`).join('');
 const pf=$('#apf');if(pf&&!pf.oninput)pf.oninput=()=>V.admin.fill();const fv=pf?.value??'pending';
 $('#apay').innerHTML=S.pays.filter(r=>!fv||r.status===fv).map(r=>`<div class="item"><div class="meta"><b style="color:var(--ink);font-size:17px">${pkr(r.amount)}</b>${pmBadge(r.method)}<span class="tag ${r.status==='approved'?'open':r.status==='rejected'?'red':''}">${esc(r.status)}</span><span>${ago(r.createdAt)}</span></div>
 <table><tbody><tr><td>Member</td><td><b>${esc(nm(r.userId))}</b></td></tr><tr><td>Transaction ID</td><td><b>${esc(r.tid)}</b></td></tr><tr><td>Paid from</td><td>${esc(r.fromNo)} · ${esc(r.name)}</td></tr><tr><td>Package</td><td>${esc(r.pack)} · ${esc(r.coins)} coins</td></tr>${r.reason?`<tr><td>Reason</td><td>${esc(r.reason)}</td></tr>`:''}</tbody></table>
 ${r.status==='pending'?`<div class="acts"><button class="btn red sm" data-act="payok" data-id="${esc(r.id)}">Approve & add ${esc(r.coins)} coins</button><button class="btn sm" data-act="payno" data-id="${esc(r.id)}">Reject</button></div>`:''}</div>`).join('')||empty('No payments here.');
 if(!document.activeElement?.closest('#aus'))$('#aus').innerHTML=ps.map(p=>`<tr><td>${esc(p.name)}</td><td>${(p.roles||[]).map(r=>RSHORT[r]).join(', ')}</td><td>${where(p)}</td><td>${esc(p.coins??0)}</td><td><div style="display:flex;gap:6px"><input type="number" id="add-${esc(p.id)}" value="100" style="width:90px" aria-label="Coins to add"><button class="btn sm" data-act="topup" data-id="${esc(p.id)}">Add</button></div></td></tr>`).join('');
 $('#aposts').innerHTML=byNew([...S.treqs.map(x=>({...x,c:'tutor_reqs',k:'Tutor job'})),...S.projects.map(x=>({...x,c:'projects',k:'Project'})),...S.collabs.map(x=>({...x,c:'collabs',k:'Collaboration'}))]).slice(0,40).map(x=>`<div class="item"><span class="tag">${x.k}</span><b>${esc(x.title)}</b><div class="meta"><span>${esc(nm(x.ownerId))}</span><span>${ago(x.createdAt)}</span></div><div class="acts"><button class="btn sm" data-act="moddel" data-id="${esc(x.c+'/'+x.id)}">Remove</button></div></div>`).join('')||empty('No posts.')}};

/* ---------- Actions ---------- */
const sb=()=>S.sb;
const rpc=(fn,args)=>q(sb().rpc(fn,args));
const safe=fn=>async(...a)=>{try{await fn(...a)}catch(e){toast(errMsg(e));console.warn(e)}};
const acts={
 reload:()=>location.reload(),close:closeModal,
 authmode(m){authView(m)},
 emailreset(e){return sendResetLink(e)}, // 15 Dec 2026: 'Send me an email link instead'
 async signout(){LS.del(trustKey());await sb().auth.signOut();location.hash='';location.reload()},
 async reqreset(){const t=new Date().toISOString();await q(sb().from('accounts').update({reset_req:t}).eq('user_id',S.uid));S.acct.resetReq=Date.parse(t);secCheck()},
 tab(id){S.tab=id;if(S.route==='my')V.my.fill()},
 thread(id){S.thread=id;V.messages.fill();$('#msgf input')?.focus()},
 chat(id){if(!id||id===S.uid)return;S.thread=id;closeModal();if(S.route==='messages')V.messages.fill();else location.hash='#messages'},
 viewp(id){const p=S.profiles[id];if(!p)return;const rv=S.reviews.filter(r=>r.targetId===id);
  modal(`${person(id)}<h2 style="margin-top:14px">${esc(p.headline||'')}</h2><p style="white-space:pre-wrap">${esc(p.bio||'')}</p>
  <div class="meta"><span>${p.rate?money(p.rate,p.currency)+' '+(UNITS[p.unit]||''):'Rate on request'}</span><span>${(p.modes||[]).map(m=>m==='home'?'Home tuition':'Online').join(' · ')}</span><span>${esc(p.languages||'')}</span></div>
  ${(p.subjects||[]).length?`<h3 style="margin-top:12px">Subjects</h3><div class="chips">${p.subjects.map(s=>`<span class="chip">${esc(s)}</span>`).join('')}</div>`:''}
  ${(p.skills||[]).length?`<h3 style="margin-top:12px">Skills</h3><div class="chips">${p.skills.map(s=>`<span class="chip">${esc(s)}</span>`).join('')}</div>`:''}
  <h3 style="margin-top:14px">Reviews · ${rating(id)}</h3>${rv.map(r=>`<div class="item"><b>${'★'.repeat(r.stars)}${'☆'.repeat(5-r.stars)}</b><p>${esc(r.text)}</p><span class="small mut">${esc(nm(r.reviewerId))} · ${ago(r.createdAt)}</span></div>`).join('')||'<p class="mut">No reviews yet.</p>'}
  ${id===S.uid?'':`<div class="acts" style="margin-top:12px"><button class="btn red" data-act="chat" data-id="${esc(id)}">Message</button></div>`}`)},
 apply(id){const r=S.treqs.find(x=>x.id===id);if(!r)return;if(!has('teacher')){toast(ERR.NOT_TEACHER);return}
  modal(`<h2>Apply: ${esc(r.title)}</h2><p class="mut">Costs ${COST.apply} coins. You have ${esc(me().coins??0)}.</p><form data-form="apply" data-id="${esc(id)}"><label class="field"><span>Your rate (${esc(r.currency)} ${UNITS[r.unit]||''})</span><input name="rate" type="number" min="0" required value="${esc(r.budget||'')}"></label><label class="field"><span>Message to the student</span><textarea name="message" required maxlength="1500" placeholder="Your experience with this subject and level, availability, free demo offer…"></textarea></label><button class="btn red">Send application</button></form>`)},
 async hire(id){await rpc('hire_applicant',{p_app:id});reload('applications','tutor_reqs');toast('Tutor hired.')},
 async deltreq(id){await q(sb().from('tutor_reqs').delete().eq('id',id));reload('tutor_reqs');toast('Requirement deleted.')},
 async award(id){await rpc('award_bid',{p_bid:id});reload('bids','projects');toast('Project awarded. Waiting for the freelancer to accept.')},
 async baccept(id){await rpc('respond_award',{p_bid:id,p_accept:true});reload('bids','projects');toast('Project accepted. Good luck!')},
 async bdecline(id){await rpc('respond_award',{p_bid:id,p_accept:false});reload('bids','projects');toast('You declined. The project is open again.')},
 async pdone(id){await rpc('complete_project',{p_project:id});reload('projects');toast('Marked completed. Please leave a review.')},
 async pclose(id){await q(sb().from('projects').delete().eq('id',id));reload('projects');location.hash='#projects';toast('Project deleted.')},
 review(id,b){modal(`<h2>Review ${esc(nm(id))}</h2><form data-form="review" data-id="${esc(id)}" data-ref="${esc(b.dataset.ref)}"><label class="field"><span>Rating</span><select name="stars">${opt([[5,'★★★★★ Excellent'],[4,'★★★★ Good'],[3,'★★★ Okay'],[2,'★★ Poor'],[1,'★ Bad']],5)}</select></label><label class="field"><span>Your review</span><textarea name="text" required maxlength="800"></textarea></label><button class="btn red">Post review</button></form>`)},
 newcollab(){modal(`<h2>Post a collaboration</h2><form data-form="collab"><label class="field"><span>Type</span><select name="kind">${opt(KINDS.map(k=>[k,k]))}</select></label><label class="field"><span>Title</span><input name="title" required maxlength="100"></label><label class="field"><span>Details</span><textarea name="description" required maxlength="1500" placeholder="What you offer, what you need, cities, terms…"></textarea></label><button class="btn red">Post</button></form>`)},
 async delcollab(id){await q(sb().from('collabs').delete().eq('id',id));reload('collabs');toast('Deleted.')},
 theme(id){applyTheme(id);V.settings.fill();toast(`Theme set to ${THEMES.find(t=>t[0]===id)[1]}.`)},
 forget(){LS.del(trustKey());toast('This device is forgotten. You will be asked your security question next time.')},
 async topup(id){const n=Number($('#add-'+CSS.escape(id))?.value||0);if(!n)return;await rpc('admin_add_coins',{p_user:id,p_n:n});reload('profiles');toast(`Added ${n} coins for ${nm(id)}.`)},
 async moddel(path){const[t,id]=path.split('/');await q(sb().from(t).delete().eq('id',id));reload(t);toast('Removed.')},
 buy(id){const cfg=S.payCfg;const ms=Object.keys(PM).filter(k=>cfg[k]?.on&&cfg[k]?.no);
  if(!ms.length){modal('<h2>Buy coins</h2><p>The academy has not added its JazzCash, Easypaisa or NayaPay account yet. Please check back soon or message the admin.</p>');return}
  modal(`<h2>Buy coins</h2><form data-form="pay" id="payf"><fieldset style="border-color:var(--line)"><legend>1. Choose a package</legend><div class="paypick">${S.packs.map(k=>`<label><input type="radio" name="pack" value="${esc(k.id)}" ${k.id===id?'checked':''}><span><b>${Number(k.coins).toLocaleString()} coins</b><br><span class="small mut">${pkr(k.pkr)}</span></span></label>`).join('')}</div></fieldset>
  <fieldset style="border-color:var(--line)"><legend>2. Pay with</legend><div class="paypick">${ms.map((k,i)=>`<label><input type="radio" name="method" value="${k}" ${i?'':'checked'}>${pmBadge(k)}</label>`).join('')}</div></fieldset>
  <div class="ins" id="payins"></div>
  <fieldset style="border-color:var(--line)"><legend>4. Confirm your payment</legend><label class="field"><span>Transaction ID (TID) from your SMS or app receipt</span><input name="tid" required minlength="6" maxlength="24" pattern="[A-Za-z0-9]+" autocomplete="off" placeholder="e.g. 012345678901"></label><div class="row"><label class="field"><span>Mobile number you paid from</span><input name="from" required inputmode="numeric" pattern="0?3[0-9]{9}" maxlength="11" placeholder="03XXXXXXXXX"></label><label class="field"><span>Account holder name</span><input name="name" required maxlength="60" value="${esc(me().name||'')}"></label></div></fieldset>
  <button class="btn red">Submit for verification</button><p class="small mut" style="margin-top:8px">Only you and FSA admins can see this payment. Coins are added after an admin checks the transaction.</p></form>`);
  const f=$('#payf');if(!f.querySelector('input[name=pack]:checked'))f.querySelector('input[name=pack]')?.click();
  const upd=()=>{const k=S.packs.find(x=>x.id===f.pack.value);const m=f.method.value;const c=cfg[m]||{};if(!k)return;$('#payins').innerHTML=`<b>3. Send the money</b><p style="margin:6px 0">Open your ${pmBadge(m)} app and send <b>${pkr(k.pkr)}</b> to:</p><div class="num">${esc(c.no)}</div><div>${esc(c.title||'')}</div><div class="acts" style="margin-top:8px"><button type="button" class="btn sm" data-act="copyno" data-id="${esc(c.no)}">Copy number</button></div>${cfg.note?`<p class="small mut" style="margin:8px 0 0">${esc(cfg.note)}</p>`:''}`};f.addEventListener('change',upd);upd()},
 async copyno(n){try{await navigator.clipboard.writeText(String(n).replace(/\s/g,''));toast('Number copied.')}catch(e){toast('Copy not allowed here. Please type the number.')}},
 async payok(id){await rpc('approve_payment',{p_id:id});reload('payment_requests','profiles');toast('Approved. Coins added.')},
 payno(id){modal(`<h2>Reject payment</h2><form data-form="payreject" data-id="${esc(id)}"><label class="field"><span>Reason shown to the member</span><input name="reason" required maxlength="160" value="Transaction ID not found. Please check and submit again."></label><button class="btn red">Reject payment</button></form>`)}
};
const list=s=>String(s||'').split(',').map(x=>x.trim()).filter(Boolean).slice(0,15);
const forms={
 async treq(f){await q(sb().from('tutor_reqs').insert({title:f.title.trim(),subject:f.subject.trim(),level:f.level,description:f.description.trim(),mode:f.mode,gender:f.gender,country:f.country,city:f.city.trim(),budget:Number(f.budget),currency:f.currency,unit:f.unit}));
  reload('tutor_reqs');toast('Requirement posted. Tutors can now apply.');location.hash='#tutor-jobs'},
 async project(f){const min=Number(f.min),max=Number(f.max);if(max<min){toast('“Budget to” must be at least “Budget from”.');return}
  const row=await q(sb().from('projects').insert({title:f.title.trim(),category:f.category,description:f.description.trim(),skills:list(f.skills).slice(0,12),type:f.type,currency:f.currency,min,max,days:Number(f.days)||7}).select('id').single());
  await load('projects');toast('Project posted. Freelancers can now bid.');location.hash='#p-'+row.id},
 async bid(f,form){await rpc('place_bid',{p_project:form.dataset.id,p_amount:Number(f.amount),p_days:Number(f.days),p_proposal:f.proposal.trim()});reload('bids','profiles');toast('Bid placed.')},
 async apply(f,form){await rpc('apply_to_req',{p_req:form.dataset.id,p_rate:Number(f.rate),p_message:f.message.trim()});closeModal();reload('applications','tutor_reqs','profiles');toast('Application sent. The student can now message you.')},
 async msg(f,form){const t=f.text.trim();if(!t||!S.thread)return;form.text.value='';await q(sb().from('messages').insert({to_id:S.thread,text:t}));reload('messages')},
 async review(f,form){await rpc('leave_review',{p_target:form.dataset.id,p_ref:form.dataset.ref,p_stars:Number(f.stars),p_text:f.text.trim()});closeModal();reload('reviews');toast('Thanks for your review.')},
 async collab(f){await q(sb().from('collabs').insert({kind:f.kind,title:f.title.trim(),description:f.description.trim()}));closeModal();reload('collabs');toast('Collaboration posted.')},
 async profile(f,form){const fd=new FormData(form);const roles=fd.getAll('roles');if(!roles.length){toast('Choose at least one role.');return}
  await q(sb().from('profiles').update({roles,name:f.name.trim(),headline:f.headline.trim(),bio:f.bio.trim(),country:f.country,city:f.city.trim(),subjects:list(f.subjects),skills:list(f.skills),rate:f.rate?Number(f.rate):null,currency:f.currency,unit:f.unit,modes:fd.getAll('modes'),languages:f.languages.trim()}).eq('id',S.uid));
  reload('profiles');toast('Profile saved.')},
 // 15 Dec 2026: change the password while signed in (the current password is checked first)
 async changepw(f,form){if(f.password!==f.password2){toast('The two new passwords are not the same.');return}
  const{error:e1}=await sb().auth.signInWithPassword({email:S.email,password:f.old});if(e1){toast('Current password is wrong.');return}
  const{error}=await sb().auth.updateUser({password:f.password});if(error){toast(error.message);return}
  form.reset();toast('Password changed.')},
 async changeq(f,form){if((await hash(S.acct.salt+norm(f.old)))!==S.acct.h){toast('Current answer is wrong.');return}
  const salt=rid(),h=await hash(salt+norm(f.a));await q(sb().from('accounts').update({q:f.q,salt,h}).eq('user_id',S.uid));Object.assign(S.acct,{q:f.q,salt,h});form.reset();toast('Security question changed.');route_()},
 async pay(f){await rpc('submit_payment',{p_pack:f.pack,p_method:f.method,p_tid:f.tid,p_from:f.from,p_name:f.name});closeModal();reload('payment_requests');toast('Payment submitted. Coins will be added after verification.')},
 async payreject(f,form){await rpc('reject_payment',{p_id:form.dataset.id,p_reason:f.reason.trim()});closeModal();reload('payment_requests');toast('Payment rejected.')},
 async paycfg(f){const c={note:(f.note||'').trim()};for(const k of Object.keys(PM))c[k]={on:!!f[k+'_on'],title:(f[k+'_title']||'').trim(),no:(f[k+'_no']||'').trim()};
  await q(sb().from('payment_config').update(c).eq('id',1));reload('payment_config');toast('Payment accounts saved.')}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=acts[b.dataset.act];if(!a)return;if(b.dataset.act==='tab'&&b.tagName==='A'){S.tab=b.dataset.id;if(S.route==='my')V.my.fill();return}e.preventDefault();safe(a)(b.dataset.id,b)});
document.addEventListener('submit',e=>{const form=e.target.closest('form[data-form]');if(!form)return;e.preventDefault();const k=form.dataset.form;const fn=gateForms[k]||forms[k];if(!fn)return;
 const btn=form.querySelector('button:not([type=button])');if(btn?.disabled)return;if(btn)btn.disabled=true;
 safe(fn)(Object.fromEntries(new FormData(form)),form).finally(()=>{if(btn&&btn.isConnected)btn.disabled=false})});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#modal').hidden)closeModal()});
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')closeModal()});
init().catch(e=>{console.warn(e);gate('<h1>FSA could not start</h1><p>Please reload the page.</p><button class="btn red" data-act="reload">Reload</button>')});
}

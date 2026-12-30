/* 깃허브판에서만 쓰는 부분: 태블릿 연결, 기록 주고받기, AI 선생님 부르기 */
const BE={url:'https://radhzmwcevxzgmqelgfe.supabase.co',key:'sb_publishable_99kG-Kfni3QFteIq5iLkKA_Wq7E6hfc'};/* 공개해도 되는 키. 기록은 비밀번호나 연결된 태블릿으로만 열린다 */
{
const PARENT=/parent\.html$/.test(location.pathname),K=PARENT?'blkparent':'blktok';/* 블록 영어와 주소가 같아 연결을 함께 쓴다 */
const get=k=>{try{const v=localStorage.getItem(k);return PARENT?v:v&&JSON.parse(v)}catch{return null}},put=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,PARENT?v:JSON.stringify(v))}catch{}};
const rpc=async(f,a)=>{const r=await fetch(BE.url+'/rest/v1/rpc/'+f,{method:'POST',headers:{apikey:BE.key,'Content-Type':'application/json'},body:JSON.stringify(a)});if(!r.ok)throw Error('HTTP '+r.status);return r.json()};
let tok=get(K),A=null,pulled=false,busy=false,tm,note='',upd=null;
const ERR={wrong:'맞지 않아요. 다시 확인해 주세요.',locked:'여러 번 틀려서 잠겼어요. 15분 뒤에 다시 해 주세요.',expired:'번호 시간이 지났어요. 아빠 화면에서 새 번호를 만들어 주세요.'};
const sync=async()=>{if(!tok||busy)return;busy=true;try{
if(PARENT){const r=await rpc('mt_report',{p_token:tok});if(r.error){tok=null;put(K,null)}else{upd=r.updated;A.take(r.state||{},0)}}
else{let r=null,more=true;if(!pulled){r=await rpc('mt_sync',{p_token:tok,p_state:null,p_rs:0});if(!r.error){pulled=true;more=A.take(r.state||{},+r.rs||0)}}if(pulled&&more){r=await rpc('mt_sync',{p_token:tok,p_state:A.state(),p_rs:srv(r)});if(!r.error&&+r.rs>last){last=+r.rs;pulled=false;A.take(r.state||{},last)}}if(r?.error=='auth'){tok=null;pulled=false;put(K,null)}}
note=''}catch{note='인터넷이 끊겼어요. 기록은 이 기기에 있고, 연결되면 저절로 보내요.'}busy=false;A.show()};
let last=0;const srv=r=>{if(r&&r.rs!=null)last=+r.rs;return last};
window.CLOUD={parent:PARENT,start:a=>{A=a;setTimeout(sync,0);addEventListener('online',sync);document.addEventListener('visibilitychange',()=>document.hidden||sync())},push:()=>{clearTimeout(tm);tm=setTimeout(sync,1500)},
panel:el=>{if(!el||(PARENT&&el.id!='dad')||(!PARENT&&el.id!='link'))return;
if(PARENT&&tok){el.insertAdjacentHTML('beforeend',`<div class="talk" style="margin-top:32px"><h3>아이 태블릿 연결</h3><p class="sm">${upd&&Object.keys(A.state().days).length?'마지막 기록: '+new Date(upd).toLocaleString('ko',{month:'long',day:'numeric',hour:'numeric',minute:'2-digit'}):'아직 받은 기록이 없어요.'} ${note}</p><p id="pc"></p><div class="row"><button id="pn">연결 번호 만들기</button><button id="rf">새로고침</button><button id="lo">로그아웃</button></div></div>`);
el.querySelector('#rf').onclick=sync;el.querySelector('#lo').onclick=async()=>{try{await rpc('be_logout',{p_token:tok})}catch{}tok=null;put(K,null);location.reload()};
el.querySelector('#pn').onclick=async()=>{const p=el.querySelector('#pc');try{const r=await rpc('be_pair_new',{p_token:tok});p.innerHTML=r.code?`<b style="font-size:40px;letter-spacing:.14em">${+r.code>=0?r.code:''}</b><br>태블릿의 ‘아빠 화면과 연결’에 10분 안에 넣어 주세요.`:'번호를 만들지 못했어요.'}catch{p.textContent='인터넷 연결을 확인해 주세요.'}};return}
if(PARENT){el.innerHTML=`<h1>블록 수학 확인 화면</h1><form id="lf" class="col" style="max-width:420px;margin-top:16px"><label>블록 영어 확인 화면과 같은 비밀번호<input id="pw" type="password" autocomplete="current-password" required style="font-size:18px;height:52px;width:100%;padding:0 14px;border:2px solid var(--line);border-radius:12px;background:var(--bg);color:var(--ink)"></label><button class="main">들어가기</button><p id="lm" class="no" role="alert"></p></form>`;
el.querySelector('#lf').onsubmit=async e=>{e.preventDefault();const m=el.querySelector('#lm');try{const r=await rpc('be_login',{p_pw:el.querySelector('#pw').value});if(r.token){tok=r.token;put(K,tok);sync()}else m.textContent=ERR[r.error]||'들어가지 못했어요.'}catch{m.textContent='인터넷 연결을 확인해 주세요.'}};return}
if(tok){el.innerHTML=`<p class="sm sub" style="margin-top:28px">아빠 화면과 연결되어 있어요. ${note}</p>`;return}
if(el.querySelector('#lc')?.value)return;
el.innerHTML=`<form id="lf" class="talk" style="margin-top:28px"><h3>아빠 화면과 연결</h3><p>아빠 화면에서 만든 여섯 자리 번호를 넣으면 공부 기록을 아빠도 볼 수 있어요.</p><div class="row"><input id="lc" inputmode="numeric" maxlength="6" autocomplete="off" aria-label="연결 번호" style="font-size:22px;height:52px;width:170px;text-align:center;border:2px solid var(--line);border-radius:12px;background:var(--bg);color:var(--ink)"><button class="main">연결하기</button></div><p id="lm" role="alert"></p></form>`;
el.querySelector('#lf').onsubmit=async e=>{e.preventDefault();const m=el.querySelector('#lm');m.textContent='연결하는 중…';try{const r=await rpc('be_pair',{p_code:el.querySelector('#lc').value.trim()});if(r.token){tok=r.token;put(K,tok);pulled=false;el.innerHTML='';await sync();location.reload()}else m.textContent=ERR[r.error]||'연결하지 못했어요.'}catch{m.textContent='인터넷 연결을 확인해 주세요.'}}}};
/* AI 선생님: 서버에 열쇠를 넣어 두었을 때만 켜진다. 없으면 앱이 낱말 확인으로 대신한다 */
const call=async b=>{const r=await fetch(BE.url+'/functions/v1/math-ai',{method:'POST',headers:{apikey:BE.key,'Content-Type':'application/json'},body:JSON.stringify(b)});const j=await r.json().catch(()=>({}));if(!r.ok||j.error)throw{code:j.error=='limit'?'rate_limited':'upstream_error',message:j.error||r.status};return j};
const ask=async(input,o={})=>({text:(await call({token:tok,input})).text});
ask.json=async(i,o)=>{const t=(await ask(i,o)).text,a=t.indexOf('{'),z=t.lastIndexOf('}');return JSON.parse(t.slice(a,z+1))};
ask.limits=async()=>({});/* 손글씨 점검은 이 판에서 뺐다 */
window.claude={use:async n=>{if(n!='sample'||PARENT||!tok)return null;try{return(await call({probe:true})).on?ask:null}catch{return null}}};
if('serviceWorker'in navigator&&location.protocol=='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}

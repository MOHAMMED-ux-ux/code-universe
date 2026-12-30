const $=id=>document.getElementById(id), esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const ALL=COURSE.flatMap(m=>m[1]);
let read=[];try{read=JSON.parse(localStorage.getItem('wow-read'))||[]}catch{}
function render(){let n=0;$('modules').innerHTML=COURSE.map(m=>`<h3>${m[0]}</h3><div class="toc">`+m[1].map(l=>{const i=n++;return `<button class="tool-btn" data-i="${i}">${read.includes(i)?'✓':i+1} — ${esc(l[0])}</button>`}).join('')+'</div>').join('');$('bar').max=ALL.length;$('bar').value=read.length;$('count').textContent=`${read.length} من ${ALL.length} درس`}
const prOf=title=>{const n=LUA.findIndex(x=>x[0]===title);return PR[n]?n:0};
function practice(i,title,task){const n=prOf(title);if(!n)return `<h3>تمرين</h3><p>${esc(task)}</p>`;return `<h3>دورك: اكتب بنفسك</h3><p>${esc(PR[n][0])}</p><textarea id="ans" class="ans" spellcheck="false" autocapitalize="off" autocorrect="off" aria-label="اكتب الحل">${esc(PR[n][1])}</textarea><div class="pager"><button class="run-btn" data-check="${n}">✓ صحّحلي</button><button class="tool-btn" data-hint="${n}">تلميح</button></div><p id="msg" aria-live="polite"></p>`}
async function check(b){const msg=$('msg');b.disabled=true;msg.textContent='بصحّح…';const r=await runCodeInWorker('lua',$('ans').value);b.disabled=false;
if(r.type==='error')msg.textContent='❌ فيه خطأ في الكود: '+r.text;else if(norm(r.text)===PR[b.dataset.check][2])msg.textContent='✅ صح! دوس "فهمت، التالي"';else msg.textContent='❌ لسه. طلع: '+(r.text||'(ولا حاجة)')+' — والمطلوب: '+PR[b.dataset.check][2]}
function open(i){const [title,text,code,task]=ALL[i];$('doc').innerHTML=`<div class="doc-top"><h2>${esc(title)}</h2><button class="tool-btn" data-close>✕</button></div><small>الدرس ${i+1} من ${ALL.length}</small>`+text.split('\n').map(p=>`<p>${esc(p)}</p>`).join('')+(code?`<pre>${esc(code)}</pre><button class="run-btn" data-try>▶ جرّب</button>`:'')+`${practice(i,title,task)}<div class="pager">${i?'<button class="tool-btn" data-go="'+(i-1)+'">السابق</button>':''}<button class="run-btn" data-next>${i<ALL.length-1?'فهمت، التالي':'خلصت ✓'}</button></div>`;
const d=$('dlg');d.onclick=e=>{const t=e.target;if(t.closest('[data-hint]')){$('msg').textContent='💡 '+PR[t.closest('[data-hint]').dataset.hint][3];return}if(t.closest('[data-check]')){check(t.closest('[data-check]'));return}if(t===d||t.closest('[data-close]'))d.close();else if(t.closest('[data-go]'))open(i-1);else if(t.closest('[data-try]')){d.close();$('code').value=code;$('playground').scrollIntoView({behavior:'smooth'})}else if(t.closest('[data-next]')){if(!read.includes(i)){read.push(i);try{localStorage.setItem('wow-read',JSON.stringify(read))}catch{}render()}if(i<ALL.length-1)open(i+1);else d.close()}};
if(!d.open)d.showModal();d.scrollTop=0}
$('modules').onclick=e=>{const b=e.target.closest('[data-i]');if(b)open(+b.dataset.i)};
const EX=ALL.filter(l=>l[2]);
$('examples').innerHTML=EX.map((l,i)=>`<option value="${i}">${esc(l[0])}</option>`).join('');
$('examples').onchange=e=>$('code').value=EX[e.target.value][2];
$('code').value=EX[0][2];
$('run').onclick=async()=>{const b=$('run');b.disabled=true;$('output').textContent='جارٍ التشغيل… (أول مرة بتحمّل المحرك)';const r=await runCodeInWorker('lua',simulate($('code').value,$('leave').checked));$('output').textContent=r.text||'(مفيش ناتج)';b.disabled=false};
$('videoGrid').innerHTML=VIDEOS.map(([id,t,l])=>`<article class="lesson-card"><iframe src="https://www.youtube-nocookie.com/embed/${id}" title="${t}" loading="lazy" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><h3>${t}</h3><p>${l} — <a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">افتح في يوتيوب</a></p></article>`).join('');
$('quizBox').innerHTML=QUIZ.map((q,i)=>`<div class="lesson-card q"><h3>${q[0]}</h3>${q[1].map((o,j)=>`<button class="tool-btn" data-q="${i}" data-a="${j}">${esc(o)}</button>`).join(' ')}<p></p></div>`).join('');
$('quizBox').onclick=e=>{const b=e.target.closest('[data-q]');if(b)b.parentNode.querySelector('p').textContent=+b.dataset.a===QUIZ[b.dataset.q][2]?'✅ صح':'❌ حاول تاني'};
render();

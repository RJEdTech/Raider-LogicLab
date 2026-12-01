/* Raider LogicLab: Try it tools for Unit 7, "Habits that hinder thinking" (Dec 2026).
   Lessons 17-20 were built to go with the junior theology reading "Broaden Your Perspective"
   (Vincent Ryan Ruggiero, The Art of Thinking, chapter 3). Every case and joke here is original.
   Tools: arrow (17), swap (18), ladder (19), asch (20), plus LL.copyBox for written answers. */
(function(){
'use strict';
const {esc,$,$$}=LL;
const RM=LL.RM;

/* ---------- copyBox: a few short written answers, saved on this device, with Copy for Canvas ---------- */
LL.copyBox=function(host,o){const S=LK.state();S.boxes=S.boxes||{};const B=S.boxes[o.key]=S.boxes[o.key]||{};
  host.innerHTML=`<div class="qbox"><span class="k">${esc(o.title)}</span>${o.intro?`<p>${o.intro}</p>`:''}
   ${o.fields.map(([k,l,p])=>`<label style="font-weight:700">${l}<textarea class="ta" data-f="${k}" placeholder="${esc(p)}">${esc(B[k]||'')}</textarea></label>`).join('')}
   <div class="formrow"><label>Your name <input class="lk-name sel" data-n autocomplete="name"></label></div>
   <div class="formrow"><button class="btn" data-copy>Copy for Canvas</button></div><p class="small" data-m role="status"></p><textarea class="ta" data-o hidden rows="8" readonly aria-label="Your answers, ready to paste into Canvas"></textarea></div>`;
  let nm='';try{nm=localStorage.getItem('raider-labs-name')||''}catch(x){}const ni=$('[data-n]',host);ni.value=nm;
  ni.addEventListener('input',()=>{try{localStorage.setItem('raider-labs-name',ni.value)}catch(x){}});
  $$('[data-f]',host).forEach(a=>a.addEventListener('input',()=>{B[a.dataset.f]=a.value;LK.save()}));
  $('[data-copy]',host).addEventListener('click',()=>{const txt=['Raider LogicLab: '+o.title,'Name: '+(ni.value.trim()||'(add your name)'),'Date: '+new Date().toLocaleString(),''].concat(o.extra?[o.extra(),'']:[]).concat(o.fields.map(([k,l])=>l.replace(/<[^>]+>/g,'')+': '+((B[k]||'').trim()||'(blank)'))).join('\n');
    const m=$('[data-m]',host),out=$('[data-o]',host);const fb=()=>{out.value=txt;out.hidden=false;out.focus();out.select();m.textContent='It’s in the box below and selected: press Ctrl+C (Cmd+C on a Mac), then paste into Canvas.'};
    try{navigator.clipboard.writeText(txt).then(()=>{out.hidden=true;m.textContent='Copied! In Canvas, click the answer box and press Ctrl+V (Cmd+V on a Mac).'},fb)}catch(x){fb()}})};

/* ---------- arrow: which came first, the evidence or the decision? (lesson 17) ---------- */
function arrowSVG(dir){/* dir: 'r' = evidence -> belief (reasoning), 's' = belief -> evidence (rationalizing), '' = none yet */
  const g=dir==='r',s=dir==='s';
  return `<svg class="sv" viewBox="0 0 520 96" role="img" aria-label="${g?'Arrow from evidence to belief: reasoning':s?'Arrow from belief to evidence: rationalizing':'Evidence and belief, no arrow yet'}" style="max-width:520px;width:100%">
   <rect x="6" y="20" width="150" height="56" rx="10" class="${g?'boxhl':'box'}" ${g?'style="stroke:var(--good)"':''}/><text x="81" y="55" text-anchor="middle" class="tag">EVIDENCE</text>
   <rect x="364" y="20" width="150" height="56" rx="10" class="${s?'boxhl':'box'}"/><text x="439" y="55" text-anchor="middle" class="tag">BELIEF</text>
   ${g?`<line x1="166" y1="48" x2="340" y2="48" stroke-width="6" style="stroke:var(--good)"/><path d="M354 48 L334 36 L334 60 Z" style="fill:var(--good)"/><text x="260" y="34" text-anchor="middle" class="okt" style="font-size:15px;font-weight:700">reasoning</text>`:''}
   ${s?`<line x1="180" y1="48" x2="354" y2="48" stroke-width="6" style="stroke:var(--bad)"/><path d="M166 48 L186 36 L186 60 Z" style="fill:var(--bad)"/><text x="260" y="34" text-anchor="middle" class="not" style="font-size:15px;font-weight:700">rationalizing</text>`:''}
   ${!g&&!s?`<text x="260" y="55" text-anchor="middle" class="lbl-s" style="font-size:22px">?</text>`:''}</svg>`}
LL.tool('arrow',function(host,T){const items=T.cases;let i=0,score=0,pick=null;
  function draw(){if(i>=items.length){host.innerHTML=`<div class="qbox"><p class="score">You read the arrow right in ${score} of ${items.length} cases on the first try.</p>
     <p>The test you used every time: <b>what came first, the evidence or the decision?</b> And when you weren’t sure: <b>swap seats</b>. If the person’s view would flip when only their seat changed, the seat was doing the thinking.</p>
     <div class="formrow"><button class="btn sm" data-again>Go again</button><button class="btn sm ghost" data-own>Now catch yourself ›</button></div></div><div data-box></div>`;
      $('[data-again]',host).addEventListener('click',()=>{i=0;score=0;pick=null;draw()});
      $('[data-own]',host).addEventListener('click',()=>{LL.copyBox($('[data-box]',host),T.own);$('[data-box]',host).scrollIntoView({block:'nearest'})});return}
    const c=items[i],done=pick!=null,right=done&&pick===c.a;
    host.innerHTML=`<div class="qbox"><span class="k">Case ${i+1} of ${items.length} · ${esc(c.t)} · Score ${score}</span>
     <div class="tl" role="list">${c.m.map((m,k)=>`<div class="tlc${done&&k===c.d?' dec':''}${done&&k===c.e?' ev':''}" role="listitem"><span class="tlt">${esc(m[0])}</span>${esc(m[1])}${done&&k===c.d?'<span class="tlb dec">mind made up</span>':''}${done&&k===c.e?`<span class="tlb ev">${c.a==='r'?'the evidence':'reasons show up'}</span>`:''}</div>`).join('<span class="tla" aria-hidden="true">→</span>')}</div>
     <p><b>Which way does the arrow point?</b></p>
     <div class="opts"><button class="opt${done?(c.a==='r'?' ok':pick==='r'?' no':''):''}" data-p="r"${done?' disabled':''}>Evidence → belief (reasoning)</button><button class="opt${done?(c.a==='s'?' ok':pick==='s'?' no':''):''}" data-p="s"${done?' disabled':''}>Belief → evidence (rationalizing)</button></div>
     ${arrowSVG(done?c.a:'')}
     ${done?`<p class="fb ${right?'ok':'no'}">${right?'✓ Right. ':'Look again at the gold card. '}${c.why}</p>${c.swap?`<div class="swapq"><b>Swap seats:</b> ${c.swap}</div>`:''}<div><button class="btn sm" data-next>${i+1<items.length?'Next case ›':'See my score'}</button></div>`:''}</div>`;
    $$('[data-p]',host).forEach(b=>b.addEventListener('click',()=>{pick=b.dataset.p;if(pick===c.a)score++;draw();LL.say(LK.text($('.fb',host)))}));
    const n=$('[data-next]',host);if(n)n.addEventListener('click',()=>{i++;pick=null;draw();host.scrollIntoView({block:'nearest'})})}
  draw()});

/* ---------- swap: the same action, our side and their side (lesson 18) ----------
   Each action is asked twice, once about your friend or team and once about someone from a rival school.
   The words the student picks are compared at the end. Then: double standard, or a real difference? */
LL.tool('swap',function(host,T){let deck,i,picks,stage;
  function reset(){deck=[];T.actions.forEach((a,k)=>{deck.push({k,side:'us'});deck.push({k,side:'them'})});
    /* shuffle, but never show the same action twice in a row */
    for(let t=0;t<50;t++){deck=LL.shuffle(deck);if(deck.every((d,j)=>!j||deck[j-1].k!==d.k))break}
    deck.forEach(d=>d.flip=Math.random()<.5);i=0;picks={};stage=1;draw()}
  function draw(){if(stage===1&&i<deck.length){const d=deck[i],A=T.actions[d.k],w=d.flip?[A.w[1],A.w[0]]:A.w;
      host.innerHTML=`<div class="qbox"><span class="k">Quick: go with your gut · ${i+1} of ${deck.length}</span>
       <div class="who2 ${d.side}"><span class="side">${d.side==='us'?esc(T.us):esc(T.them)}</span></div>
       <p style="font-size:19px">${esc(A.a)}</p><p><b>Which word fits better?</b></p>
       <div class="opts">${w.map(x=>`<button class="opt" data-w="${esc(x)}">${esc(x)}</button>`).join('')}</div></div>`;
      $$('[data-w]',host).forEach(b=>b.addEventListener('click',()=>{(picks[d.k]=picks[d.k]||{})[d.side]=b.dataset.w;i++;draw()}));return}
    if(stage===1){stage=2}
    if(stage===2){const rows=T.actions.map((A,k)=>{const p=picks[k]||{},same=p.us===p.them,usGood=p.us===A.w[0];return {A,p,same,usGood}});
      const gap=rows.filter(r=>!r.same).length,tilt=rows.filter(r=>!r.same&&r.usGood).length;
      host.innerHTML=`<div class="qbox"><span class="k">Your words, side by side</span>
       <div class="swapt">${rows.map(r=>`<div class="sr ${r.same?'same':'diff'}"><p class="sa">${esc(r.A.a)}</p><div class="sw"><span class="us">${esc(T.usShort||'Your side')}: <b>${esc(r.p.us||'')}</b></span><span class="th">${esc(T.themShort||'Rival')}: <b>${esc(r.p.them||'')}</b></span><span class="vd">${r.same?'✓ same word':'⚠ different word'}</span></div></div>`).join('')}</div>
       <p class="fb ${gap?'no':'ok'}">${gap?`You used a different word for the same action <b>${gap}</b> time${gap===1?'':'s'}${tilt?`, and <b>${tilt}</b> of those gave your side the kinder word`:''}. That gap is the mine-is-better habit, caught in the act. Most people get a few, even when they know the test is coming.`:'You used the same word for both sides every time. That’s the goal. (Real life is harder: there, you don’t see the two cases side by side.)'}</p>
       <p>The fix is the <b>name-swap test</b>: keep the facts, swap whose side it is, and see if your word survives.</p>
       <div class="formrow"><button class="btn" data-s3>Next: double standard, or not? ›</button><button class="btn ghost sm" data-re>Do it again</button></div></div>`;
      $('[data-s3]',host).addEventListener('click',()=>{stage=3;draw()});$('[data-re]',host).addEventListener('click',reset);LL.say(LK.text($('.fb',host)));return}
    host.innerHTML=`<p class="lead">${T.stage3.intro}</p><div id="sw3"></div><div data-box></div>`;
    LL.mcRun($('#sw3',host),T.stage3.items,{k:'Double standard or not?',end:'<div><button class="btn sm" data-own>Now write your own name-swap ›</button></div>'});
    host.addEventListener('click',function h(e){if(e.target.closest('[data-own]')){host.removeEventListener('click',h);LL.copyBox($('[data-box]',host),T.own);$('[data-box]',host).scrollIntoView({block:'nearest'})}})}
  reset()});

/* ---------- ladder: generalization, overgeneralization or stereotype? (lesson 19) ---------- */
const RUNG={g:['Generalization','fits the evidence, says “most” or “on average,” allows exceptions'],o:['Overgeneralization','claims more than the evidence: “all,” “every,” “always”'],s:['Stereotype','fixed: judges a person by the label and explains away the evidence']};
LL.tool('ladder',function(host,T){let order=LL.shuffle(T.items),i=0,score=0,pick=null;
  function draw(){if(i>=order.length){host.innerHTML=`<div class="qbox"><p class="score">You placed ${score} of ${order.length} on the right rung on the first try.</p><p>The two questions that move a claim down the ladder: <b>How many, really?</b> (all, most, some) and <b>Am I judging this person, or the label?</b></p><div><button class="btn sm" data-again>Go again</button></div></div>`;
      $('[data-again]',host).addEventListener('click',()=>{order=LL.shuffle(T.items);i=0;score=0;pick=null;draw()});return}
    const c=order[i],done=pick!=null;
    host.innerHTML=`<div class="qbox"><span class="k">Claim ${i+1} of ${order.length} · Score ${score}</span>
     <p class="claim">“${esc(c.x)}”</p>
     <div class="rungs">${['g','o','s'].map(k=>`<button class="opt rung${done?(k===c.r?' ok':k===pick?' no':''):''}" data-r="${k}"${done?' disabled':''}><b>${RUNG[k][0]}</b><span class="small">${RUNG[k][1]}</span></button>`).join('')}</div>
     ${done?`<p class="fb ${pick===c.r?'ok':'no'}">${pick===c.r?'✓ Right. ':`It’s a <b>${RUNG[c.r][0].toLowerCase()}</b>. `}${esc(c.why)}${c.fix?`<br><b>A fair version:</b> “${esc(c.fix)}”`:''}</p><div><button class="btn sm" data-next>${i+1<order.length?'Next claim ›':'See my score'}</button></div>`:''}</div>`;
    $$('[data-r]',host).forEach(b=>b.addEventListener('click',()=>{pick=b.dataset.r;if(pick===c.r)score++;draw();LL.say(LK.text($('.fb',host)))}));
    const n=$('[data-next]',host);if(n)n.addEventListener('click',()=>{i++;pick=null;draw()})}
  draw()});

/* ---------- asch: the line test, with five classmates who answer first (lesson 20) ----------
   Rounds 1-10: six "critical" rounds where all five classmates give the same wrong answer.
   Rounds 11-12: critical rounds with one ally who gives the right answer. */
const MATES=[['Maya','#2d6bd2'],['Leo','#1b8a5a'],['Tre','#8a4fd1'],['Ana','#c27a00'],['Ben','#0f7f8c']];
const PLAN=[0,1,0,1,1,0,1,1,0,1,2,2];/* 0 = group right, 1 = group wrong, 2 = group wrong but one ally */
function round(){const S=[100,115,130,145,160][Math.floor(Math.random()*5)],a=S-40-Math.floor(Math.random()*21),b=S+40+Math.floor(Math.random()*21);
  const lens=LL.shuffle([S,a,b]);return {S,lens,right:lens.indexOf(S),wrong:lens.indexOf(Math.abs(a-S)<Math.abs(b-S)?a:b)}}
function linesSVG(R,reveal){const L='ABC';return `<svg class="sv" viewBox="0 0 600 310" role="img" aria-label="A standard line on the left and three lines labeled A, B and C on the right" style="max-width:600px;width:100%">
  <rect x="4" y="4" width="200" height="302" rx="10" class="box"/><text x="104" y="32" text-anchor="middle" class="tag">THIS LINE</text><line x1="104" y1="${290-R.S}" x2="104" y2="290" stroke-width="9" stroke-linecap="round" style="stroke:var(--v-ink)"/>
  <rect x="220" y="4" width="376" height="302" rx="10" class="box"/><text x="408" y="32" text-anchor="middle" class="tag">WHICH ONE MATCHES?</text>
  ${R.lens.map((h,k)=>`<line x1="${290+k*118}" y1="${290-h}" x2="${290+k*118}" y2="290" stroke-width="9" stroke-linecap="round" style="stroke:${reveal&&k===R.right?'var(--good)':'var(--v-ink)'}"/><text x="${290+k*118}" y="${278-h}" text-anchor="middle" class="lbl">${L[k]}</text>`).join('')}</svg>`}
LL.tool('asch',function(host,T){let r,R,said,mine,log,timer;const L='ABC';
  function reset(){r=0;log=[];next()}
  function next(){clearTimeout(timer);if(r>=PLAN.length){end();return}R=round();said=[];mine=null;draw();talk()}
  function answerFor(k){const p=PLAN[r];if(p===0)return R.right;if(p===2&&k===2)return R.right;return R.wrong}
  function talk(){if(said.length>=MATES.length){draw();return}said.push(answerFor(said.length));draw();timer=setTimeout(talk,RM()?0:650)}
  function draw(){const p=PLAN[r],ready=said.length>=MATES.length;
    host.innerHTML=`<div class="qbox"><span class="k">Round ${r+1} of ${PLAN.length}${p===2?' · one classmate is on your side this time':''}</span>
     ${linesSVG(R,mine!=null)}
     <div class="mates">${MATES.map((m,k)=>`<div class="mate${k<said.length?' on':''}"><span class="av" style="background:${m[1]}" aria-hidden="true">${m[0][0]}</span><span class="nm">${m[0]}</span><span class="ans">${k<said.length?`“${L[said[k]]}”`:'…'}</span></div>`).join('')}<div class="mate you on"><span class="av" aria-hidden="true">★</span><span class="nm">You</span><span class="ans">${mine==null?(ready?'your turn':'wait'):`“${L[mine]}”`}</span></div></div>
     ${mine==null?`<div class="opts">${[0,1,2].map(k=>`<button class="opt" data-a="${k}"${ready?'':' disabled'}>Line ${L[k]}</button>`).join('')}</div>`
      :`<p class="fb ${mine===R.right?'ok':'no'}">${mine===R.right?(p?'You said what you saw, even though the group said something else.':'Right, and so was everyone else.'):(p?`You went with the group. The matching line was ${L[R.right]}.`:`The matching line was ${L[R.right]}.`)}</p><div><button class="btn sm" data-n>${r+1<PLAN.length?'Next round ›':'See my results'}</button></div>`}</div>`;
    $$('[data-a]',host).forEach(b=>b.addEventListener('click',()=>{mine=+b.dataset.a;log.push({p:PLAN[r],went:mine===R.wrong&&PLAN[r]>0,right:mine===R.right});draw();LL.say(LK.text($('.fb',host)))}));
    const n=$('[data-n]',host);if(n)n.addEventListener('click',()=>{r++;next()})}
  function end(){const crit=log.filter(x=>x.p===1),ally=log.filter(x=>x.p===2),wc=crit.filter(x=>x.went).length,wa=ally.filter(x=>x.went).length;
    host.innerHTML=`<div class="qbox"><span class="k">Your results</span>
     <p>On the <b>${crit.length}</b> rounds where all five classmates were wrong, you went with them <b>${wc}</b> time${wc===1?'':'s'}. With one ally (rounds 11–12): <b>${wa}</b> of ${ally.length}.</p>
     <div class="bars2" aria-hidden="true">${bar('You, no ally',crit.length?wc/crit.length:0)}${bar('Asch’s students, no ally',.37)}${bar('Asch’s students, alone (no group)',.01)}</div>
     <p class="small muted">Asch’s figure: about 37% of answers on the pressure rounds went with the wrong group (3 in 4 students did it at least once; about 1 in 4 never did). Alone, people missed less than 1% of the time.</p>
     <p>${wc?'You felt the pull. Most people do, even with obvious lines.':'You held out every time. Good. But be fair to Asch’s students:'} Your version is easy mode: you knew it was a test, nothing was at stake, and these classmates are cartoons. In Asch’s room they were real people sitting next to you, and you answered out loud.</p>
     <div class="formrow"><button class="btn sm" data-again>Play again</button><button class="btn sm" data-fc>Next: check the retelling ›</button></div></div><div id="fc"></div><div data-box></div>`;
    $('[data-again]',host).addEventListener('click',reset);
    $('[data-fc]',host).addEventListener('click',()=>{$('#fc',host).innerHTML=`<p class="lead">${T.check.intro}</p><div id="fcr"></div>`;LL.mcRun($('#fcr',host),T.check.items,{k:'Check the retelling',shuffle:false,end:'<div><button class="btn sm" data-own>Now check a claim yourself ›</button></div>'});$('#fc',host).scrollIntoView({block:'start'})});
    host.addEventListener('click',function h(e){if(e.target.closest('[data-own]')){host.removeEventListener('click',h);LL.copyBox($('[data-box]',host),T.own);$('[data-box]',host).scrollIntoView({block:'nearest'})}})}
  function bar(l,v){return `<div class="b2"><span class="l">${esc(l)}</span><span class="t"><i style="width:${Math.max(1,Math.round(v*100))}%"></i></span><span class="v">${Math.round(v*100)}%</span></div>`}
  reset()});
})();

const WORDS = WORD_DATA;
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const STORAGE_KEY = 'wordwise-progress-v1';
const SPELLING_KEY = 'wordwise-spelling-marks-v1';
const BOOKMARK_KEY = 'wordwise-bookmarks-v1';
let progress = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
let letterMarks = JSON.parse(localStorage.getItem(SPELLING_KEY) || '{}');
let bookmarks = JSON.parse(localStorage.getItem(BOOKMARK_KEY) || '{}');
let currentView = 'dashboard', activeCategory = 'All', mode = 'word', queue = [], index = 0, sessionDone = 0, answered = false, currentWord = null;
let letterMenuTarget = null;
const hiddenCols = { word: false, meaning: false };
const revealedCells = { word: new Set(), meaning: new Set() };
const MARK_LABELS = { silent: 'Silent letter', double: 'Double letter', tricky: 'Tricky spelling' };
const categories = [...new Set(WORDS.map(w => w.category))].sort();
const learned = () => WORDS.filter(w => progress[w.word]?.learned).length;
function save(){localStorage.setItem(STORAGE_KEY,JSON.stringify(progress));updateStats();}
function updateStats(){
 const count=learned(), total=WORDS.length, pct=Math.round(count/total*100);
 $('#totalWords').textContent=total;$('#learnedWords').textContent=count;$('#remainingWords').textContent=total-count;
 $('#progressPercent').textContent=pct+'%';$('#progressBar').style.width=pct+'%';$('#learnedTop').textContent=count;
 $('#dueCount').textContent=total-count;$('#dictionaryCount').textContent=total;
}
function setView(view){
 currentView=view;$$('.view').forEach(v=>v.classList.toggle('active',v.id===view+'View'));
 $$('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.view===view));
 $('#pageTitle').textContent={dashboard:'Good to see you.',practice:'Practice makes progress.',dictionary:'Your word collection.'}[view];
 if(view==='dictionary')renderDictionary();
 if(view==='practice'&&!queue.length)startSession();
 window.scrollTo({top:0,behavior:'smooth'});
}
function buildCategories(){
 $('#categoryNav').innerHTML=categories.map(c=>`<button data-category="${c}">${c}<small>${WORDS.filter(w=>w.category===c).length}</small></button>`).join('');
 $('#categoryFilter').innerHTML='<option value="All">All categories</option>'+categories.map(c=>`<option>${c}</option>`).join('');
 $('#categoryTiles').innerHTML=categories.slice(0,6).map(c=>`<button class="category-tile" data-category="${c}"><strong>${c}</strong><small>${WORDS.filter(w=>w.category===c).length} words</small></button>`).join('');
 $$('[data-category]').forEach(b=>b.addEventListener('click',()=>{activeCategory=b.dataset.category;$('#categoryFilter').value=activeCategory;setView('dictionary');}));
}
function saveLetterMarks(){localStorage.setItem(SPELLING_KEY,JSON.stringify(letterMarks));}
function saveBookmarks(){localStorage.setItem(BOOKMARK_KEY,JSON.stringify(bookmarks));}
function isBookmarked(word){return !!bookmarks[word];}
function toggleBookmark(word){
 if(bookmarks[word]) delete bookmarks[word];
 else bookmarks[word]=true;
 saveBookmarks();
 renderDictionary();
}
const BOOKMARK_ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"/></svg>';
function speakText(word){return String(word).replace(/[()]/g,' ').replace(/\s+/g,' ').trim();}
function pickEnglishVoice(){
 const voices=window.speechSynthesis?speechSynthesis.getVoices():[];
 return voices.find(v=>/^en-GB/i.test(v.lang))||voices.find(v=>/^en-US/i.test(v.lang))||voices.find(v=>/^en/i.test(v.lang))||null;
}
function setListenButtonsSpeaking(word, speaking){
 $$('[data-listen]').forEach(btn=>{
  const on=speaking && btn.dataset.listen===word;
  btn.classList.toggle('is-speaking', on);
  btn.setAttribute('aria-pressed', String(on));
 });
}
function listenWord(word){
 if(!window.speechSynthesis){alert('Listen is not available in this browser.');return;}
 const text=speakText(word);
 if(!text)return;
 speechSynthesis.cancel();
 const utter=new SpeechSynthesisUtterance(text);
 utter.lang='en-GB';
 utter.rate=0.92;
 const voice=pickEnglishVoice();
 if(voice){utter.voice=voice;utter.lang=voice.lang;}
 utter.onstart=()=>setListenButtonsSpeaking(word,true);
 utter.onend=utter.onerror=()=>setListenButtonsSpeaking(word,false);
 setTimeout(()=>speechSynthesis.speak(utter),0);
}
function fallbackCopy(text){
 const area=document.createElement('textarea');
 area.value=text;
 area.setAttribute('readonly','');
 area.style.cssText='position:fixed;top:0;left:0;width:1px;height:1px;opacity:0';
 document.body.appendChild(area);
 area.focus();
 area.select();
 area.setSelectionRange(0,text.length);
 let ok=false;
 try{ok=document.execCommand('copy');}catch(_){}
 area.remove();
 return ok;
}
async function copyWord(word){
 const text=String(word);
 markCopied(word);
 try{
  if(navigator.clipboard?.writeText) await navigator.clipboard.writeText(text);
  else if(!fallbackCopy(text)) throw new Error('copy failed');
 }catch(_){
  if(!fallbackCopy(text)){
   markCopied('');
   alert('Copy is not available in this browser.');
  }
 }
}
function markCopied(word){
 $$('.copy-wrap').forEach(wrap=>{
  const btn=wrap.querySelector('[data-copy]');
  const slug=wrap.querySelector('.copy-slug');
  const on=btn?.dataset.copy===word;
  wrap.classList.toggle('is-copied', on);
  if(btn){
   btn.classList.toggle('is-copied', on);
   btn.title=on?'Copied':'Copy';
   btn.setAttribute('aria-label', on?`Copied ${btn.dataset.copy}`:`Copy ${btn.dataset.copy}`);
  }
  if(slug) slug.textContent=on?'Copied':'';
 });
 clearTimeout(markCopied.timer);
 markCopied.timer=setTimeout(()=>{
  $$('.copy-wrap').forEach(wrap=>{
   const btn=wrap.querySelector('[data-copy]');
   const slug=wrap.querySelector('.copy-slug');
   wrap.classList.remove('is-copied');
   if(btn){
    btn.classList.remove('is-copied');
    btn.title='Copy';
    btn.setAttribute('aria-label', `Copy ${btn.dataset.copy}`);
   }
   if(slug) slug.textContent='';
  });
 },1800);
}
function wordHtml(word){
 const letters=`<span class="spell-word">${[...word].map((ch,i)=>{
  if(!/[A-Za-z]/.test(ch)) return `<span class="spell-gap">${escapeHtml(ch)}</span>`;
  const mark=letterMarks[word]?.[i]||'';
  const markClass=mark?` is-${mark}`:'';
  const title=mark?`${MARK_LABELS[mark]} — tap to change`:`Tap to mark letter ${ch}`;
  return `<button type="button" class="spell-letter${markClass}" data-letter-word="${escapeAttr(word)}" data-letter-index="${i}" title="${escapeAttr(title)}" aria-label="${escapeAttr(title)}">${escapeHtml(ch)}</button>`;
 }).join('')}</span>`;
 return `<span class="word-with-listen">${letters}<button type="button" class="listen-btn" data-listen="${escapeAttr(word)}" title="Listen" aria-label="Listen to ${escapeAttr(word)}" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a3.5 3.5 0 0 0-1.8-3.1v6.2A3.5 3.5 0 0 0 16.5 12zm0-7.5v2.1a6 6 0 0 1 0 10.8v2.1a8 8 0 0 0 0-15z"/></svg></button><span class="copy-wrap"><button type="button" class="copy-btn" data-copy="${escapeAttr(word)}" title="Copy" aria-label="Copy ${escapeAttr(word)}"><svg class="copy-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 7V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-2v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h2zm2 0h6a2 2 0 0 1 2 2v6h2V5h-8v2zM6 9v10h8V9H6z"/></svg><svg class="copy-check" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.2 16.2 5.8 12.8l-1.4 1.4 4.8 4.8 10-10-1.4-1.4z"/></svg></button><span class="copy-slug" aria-live="polite"></span></span></span>`;
}
function closeLetterMenu(){
 const menu=$('#letterMenu');
 if(!menu)return;
 menu.classList.add('hidden');
 letterMenuTarget=null;
}
function openLetterMenu(btn){
 const menu=$('#letterMenu'), word=btn.dataset.letterWord, index=Number(btn.dataset.letterIndex), ch=btn.textContent, current=letterMarks[word]?.[index]||'';
 letterMenuTarget={word,index,btn};
 $('#letterMenuChar').textContent=ch;
 $$('#letterMenu [data-letter-mark]').forEach(item=>{
  const mark=item.dataset.letterMark;
  item.classList.toggle('is-active', mark===current && mark!=='');
  item.setAttribute('aria-checked', String(mark===current && mark!==''));
 });
 menu.classList.remove('hidden');
 const rect=btn.getBoundingClientRect(), mw=menu.offsetWidth, mh=menu.offsetHeight;
 let left=rect.left, top=rect.bottom+6;
 if(left+mw>window.innerWidth-8) left=window.innerWidth-mw-8;
 if(left<8) left=8;
 if(top+mh>window.innerHeight-8) top=rect.top-mh-6;
 if(top<8) top=8;
 menu.style.left=left+'px';
 menu.style.top=top+'px';
}
function applyLetterMark(mark){
 if(!letterMenuTarget)return;
 const {word,index}=letterMenuTarget;
 letterMarks[word]=letterMarks[word]||{};
 if(!mark || letterMarks[word][index]===mark) delete letterMarks[word][index];
 else letterMarks[word][index]=mark;
 if(!Object.keys(letterMarks[word]).length) delete letterMarks[word];
 saveLetterMarks();
 closeLetterMenu();
 if(currentView==='dictionary') renderDictionary();
}
function cellHtml(col, key, content){
 const dir=col==='meaning'?' dir="rtl"':'';
 const base=col==='word'?'col-word':'col-meaning';
 if(!hiddenCols[col]) return `<td class="${base}"${dir}>${content}<span class="cell-toggle-spacer" aria-hidden="true"></span></td>`;
 const revealed=revealedCells[col].has(key);
 const state=revealed?'cell-peek':'cell-masked';
 const action=revealed?`data-hide-cell="${col}"`:`data-reveal-cell="${col}"`;
 const title=revealed?'Hide this cell':'Show this cell';
 const icon=revealed?'◌':'◉';
 const secretClass=revealed?'cell-secret':'cell-secret is-concealed';
 return `<td class="${base} ${state}"${dir}><span class="${secretClass}"${revealed?'':' aria-hidden="true"'}>${content}</span><button type="button" class="cell-reveal-btn" ${action} data-key="${escapeAttr(key)}" title="${title}" aria-label="${title}">${icon}</button></td>`;
}
function refreshHiddenCell(btn, reveal){
 const col=reveal?btn.dataset.revealCell:btn.dataset.hideCell, key=btn.dataset.key;
 if(reveal) revealedCells[col].add(key);
 else revealedCells[col].delete(key);
 const entry=WORDS.find(w=>w.word===key);
 const td=btn.closest('td');
 if(!entry||!td){renderDictionary();return;}
 const content=col==='word'?wordHtml(entry.word):escapeHtml(entry.meaning);
 const tpl=document.createElement('template');
 tpl.innerHTML=cellHtml(col,key,content).trim();
 td.replaceWith(tpl.content.firstElementChild);
}
function syncColHideButtons(){
 $$('[data-hide-col]').forEach(btn=>{
  const col=btn.dataset.hideCol, hidden=hiddenCols[col];
  btn.classList.toggle('is-hidden', hidden);
  btn.textContent=hidden?'◉':'◌';
  btn.title=hidden?`Show ${col==='word'?'words':'meanings'}`:`Hide ${col==='word'?'words':'meanings'} to self-test`;
  btn.setAttribute('aria-label', hidden?`Show ${col} column`:`Hide ${col} column`);
  btn.setAttribute('aria-pressed', String(hidden));
 });
}
function renderDictionary(){
 const q=$('#searchInput').value.trim().toLowerCase(), cat=$('#categoryFilter').value, status=$('#statusFilter').value;
 const list=WORDS.filter(w=>(cat==='All'||w.category===cat)&&(activeCategory==='All'||cat!=='All'||w.category===activeCategory)&&(!q||[w.word,w.meaning,w.example,w.category].join(' ').toLowerCase().includes(q))&&(status==='all'||(status==='bookmarked'?isBookmarked(w.word):status==='learned'?!!progress[w.word]?.learned:!progress[w.word]?.learned)));
 $('#dictionaryBody').innerHTML=list.map(w=>{
  const key=w.word, on=isBookmarked(w.word);
  const bookmark=`<button type="button" class="bookmark-btn${on?' is-on':''}" data-bookmark="${escapeAttr(w.word)}" title="${on?'Remove bookmark':'Bookmark this word'}" aria-label="${on?`Remove bookmark for ${escapeAttr(w.word)}`:`Bookmark ${escapeAttr(w.word)}`}" aria-pressed="${on}">${BOOKMARK_ICON}</button>`;
  return `<tr class="${on?'is-bookmarked':''}"><td class="col-bookmark">${bookmark}</td>${cellHtml('word',key,wordHtml(w.word))}${cellHtml('meaning',key,escapeHtml(w.meaning))}<td class="col-example">${escapeHtml(w.example)}</td><td class="col-status"><span class="status-chip ${progress[w.word]?.learned?'learned':''}">${progress[w.word]?.learned?'Learned':'To review'}</span><button class="mark-btn" data-mark="${escapeAttr(w.word)}">${progress[w.word]?.learned?'Undo':'✓ Mark'}</button></td></tr>`;
 }).join('');
 $('#emptyState').classList.toggle('hidden',list.length>0);$('#showingCount').textContent=`Showing ${list.length} of ${WORDS.length} words`;
 syncColHideButtons();
 $$('[data-mark]').forEach(b=>b.addEventListener('click',()=>{const word=b.dataset.mark;progress[word]=progress[word]||{};progress[word].learned=!progress[word].learned;save();renderDictionary();}));
 closeLetterMenu();
}
function startSession(){
 const pool=activeCategory==='All'?WORDS:WORDS.filter(w=>w.category===activeCategory);
 queue=[...pool].sort(()=>Math.random()-.5).slice(0,Math.min(10,pool.length));index=0;sessionDone=0;$('#sessionDone').textContent='0';$('#sessionProgress').textContent='0';$('#sessionBar').style.width='0%';showQuestion();
}
function showQuestion(){
 currentWord=queue[index];answered=false;
 $('#feedback').classList.add('hidden');$('#selfRating').classList.add('hidden');$('#nextBtn').classList.add('hidden');$('#checkBtn').classList.remove('hidden');$('#revealBtn').classList.remove('hidden');
 $('#answerInput').value='';$('#answerInput').disabled=false;$('#answerInput').focus();
 $('#wordPosition').textContent=String(index+1).padStart(2,'0')+' / '+queue.length;
 if(mode==='word'){
  $('#questionType').textContent='WORD MEANING';$('#promptHint').textContent='What does this word mean?';$('#questionText').textContent=currentWord.word;$('#exampleLine').classList.add('hidden');$('#answerLabel').textContent='TYPE THE ARABIC MEANING';$('#answerInput').placeholder='Write the Arabic meaning...';
 }else if(mode==='sentence'){
  $('#questionType').textContent='SENTENCE MEANING';$('#promptHint').textContent='Read the sentence. What does the highlighted word mean?';$('#questionText').textContent=currentWord.word;$('#exampleLine').textContent=currentWord.example;$('#exampleLine').classList.remove('hidden');$('#answerLabel').textContent='TYPE THE ARABIC MEANING';$('#answerInput').placeholder='Write the Arabic meaning...';
 }else{
  $('#questionType').textContent='FIND THE WORD';$('#promptHint').textContent='Which English word matches this meaning?';$('#questionText').textContent=currentWord.meaning;$('#exampleLine').classList.add('hidden');$('#answerLabel').textContent='TYPE THE ENGLISH WORD';$('#answerInput').placeholder='Write the English word...';
 }
}
function normalise(s){return s.toLowerCase().trim().replace(/[ًٌٍَُِّْـ]/g,'').replace(/[.,!?؛،]/g,'').replace(/\s+/g,' ');}
function checkAnswer(reveal=false){
 if(answered)return;
 const typed=normalise($('#answerInput').value);
 if(!reveal&&!typed){$('#answerInput').focus();return;}
 answered=true;const expected=mode==='reverse'?currentWord.word:currentWord.meaning;
 const isCorrect=!reveal&&(typed===normalise(expected)||expected.split(/[؛،,/]/).some(x=>x.trim().length>3&&typed===normalise(x)));
 const fb=$('#feedback');fb.classList.remove('hidden','good','neutral');fb.classList.add(isCorrect?'good':'neutral');
 fb.innerHTML=(isCorrect?'Correct — well done.':'Answer:')+'<br><strong>'+(mode==='reverse'?escapeHtml(currentWord.word):escapeHtml(currentWord.meaning))+'</strong><br><span>'+escapeHtml(currentWord.example)+'</span>';
 $('#answerInput').disabled=true;$('#checkBtn').classList.add('hidden');$('#revealBtn').classList.add('hidden');$('#selfRating').classList.remove('hidden');
}
function rate(rating){
 progress[currentWord.word]=progress[currentWord.word]||{};progress[currentWord.word].learned=rating==='remembered';progress[currentWord.word].lastReviewed=Date.now();save();
 sessionDone++;$('#sessionDone').textContent=sessionDone;$('#sessionProgress').textContent=sessionDone;$('#sessionBar').style.width=(sessionDone/10*100)+'%';
 if(index<queue.length-1){index++;showQuestion();}else{
  $('#questionType').textContent='SESSION COMPLETE';$('#promptHint').textContent='You have finished this practice set.';$('#questionText').textContent='Well done!';$('#exampleLine').classList.add('hidden');$('#answerArea');
  $('#answerInput').disabled=true;$('#answerInput').value='';$('#checkBtn').classList.add('hidden');$('#revealBtn').classList.add('hidden');$('#feedback').classList.add('hidden');$('#selfRating').classList.add('hidden');$('#nextBtn').classList.remove('hidden');$('#nextBtn').textContent='Practise another set →';$('#nextBtn').onclick=startSession;
 }
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function escapeAttr(s){return escapeHtml(s).replace(/`/g,'&#96;');}
$$('.nav-item').forEach(b=>b.addEventListener('click',()=>{activeCategory='All';setView(b.dataset.view);}));
$$('[data-go]').forEach(b=>b.addEventListener('click',()=>{activeCategory='All';setView(b.dataset.go);}));
$$('[data-hide-col]').forEach(btn=>btn.addEventListener('click',()=>{
 const col=btn.dataset.hideCol;
 hiddenCols[col]=!hiddenCols[col];
 if(!hiddenCols[col]) revealedCells[col].clear();
 const y=window.scrollY;
 renderDictionary();
 window.scrollTo(0,y);
}));
$('#searchInput').addEventListener('input',renderDictionary);$('#categoryFilter').addEventListener('change',()=>{activeCategory='All';renderDictionary();});$('#statusFilter').addEventListener('change',renderDictionary);
$('#clearFilters').addEventListener('click',()=>{$('#searchInput').value='';$('#categoryFilter').value='All';$('#statusFilter').value='all';activeCategory='All';renderDictionary();});
$('#checkBtn').addEventListener('click',()=>checkAnswer());$('#revealBtn').addEventListener('click',()=>checkAnswer(true));$('#answerInput').addEventListener('keydown',e=>{if(e.key==='Enter')checkAnswer();});
$$('[data-rating]').forEach(b=>b.addEventListener('click',()=>rate(b.dataset.rating)));
$$('.mode-tab').forEach(b=>b.addEventListener('click',()=>{$$('.mode-tab').forEach(x=>x.classList.toggle('active',x===b));mode=b.dataset.mode;startSession();}));
$('#shuffleBtn').addEventListener('click',startSession);$('#restartSession').addEventListener('click',startSession);
$('#dictionaryBody').addEventListener('click',e=>{
 const revealBtn=e.target.closest('[data-reveal-cell],[data-hide-cell]');
 if(revealBtn){
  e.preventDefault();
  e.stopPropagation();
  closeLetterMenu();
  refreshHiddenCell(revealBtn, revealBtn.hasAttribute('data-reveal-cell'));
  return;
 }
 const bookmark=e.target.closest('[data-bookmark]');
 if(bookmark){
  e.preventDefault();
  e.stopPropagation();
  closeLetterMenu();
  toggleBookmark(bookmark.dataset.bookmark);
  return;
 }
 const listen=e.target.closest('[data-listen]');
 if(listen){
  e.preventDefault();
  e.stopPropagation();
  closeLetterMenu();
  listenWord(listen.dataset.listen);
  return;
 }
 const copy=e.target.closest('[data-copy]');
 if(copy){
  e.preventDefault();
  e.stopPropagation();
  closeLetterMenu();
  copyWord(copy.dataset.copy);
  return;
 }
 const letter=e.target.closest('.spell-letter');
 if(!letter)return;
 e.preventDefault();
 e.stopPropagation();
 openLetterMenu(letter);
});
$$('#letterMenu [data-letter-mark]').forEach(item=>item.addEventListener('click',e=>{
 e.stopPropagation();
 applyLetterMark(item.dataset.letterMark);
}));
$('#letterMenu [data-letter-listen]').addEventListener('click',e=>{
 e.stopPropagation();
 if(!letterMenuTarget)return;
 const word=letterMenuTarget.word;
 closeLetterMenu();
 listenWord(word);
});
$('#letterMenu [data-letter-copy]').addEventListener('click',e=>{
 e.stopPropagation();
 if(!letterMenuTarget)return;
 const word=letterMenuTarget.word;
 closeLetterMenu();
 copyWord(word);
});
document.addEventListener('click',e=>{if(!e.target.closest('#letterMenu')&&!e.target.closest('.spell-letter')&&!e.target.closest('[data-listen]')&&!e.target.closest('[data-copy]'))closeLetterMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLetterMenu();});
window.addEventListener('resize',closeLetterMenu);
window.addEventListener('scroll',closeLetterMenu,true);
buildCategories();updateStats();$('#dateLabel').textContent=new Intl.DateTimeFormat('en',{weekday:'long',month:'long',day:'numeric'}).format(new Date()).toUpperCase();

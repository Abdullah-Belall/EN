const WORDS = WORD_DATA;
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const STORAGE_KEY = 'wordwise-progress-v1';
let progress = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
let currentView = 'dashboard', activeCategory = 'All', mode = 'word', queue = [], index = 0, sessionDone = 0, answered = false, currentWord = null;
const hiddenCols = { word: false, meaning: false };
const revealedCells = { word: new Set(), meaning: new Set() };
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
function cellHtml(col, key, content, attrs=''){
 if(!hiddenCols[col]) return `<td${attrs}>${content}</td>`;
 if(revealedCells[col].has(key)){
  return `<td${attrs} class="cell-peek"><span class="cell-peek-text">${content}</span><button type="button" class="cell-reveal-btn" data-hide-cell="${col}" data-key="${escapeAttr(key)}" title="Hide this cell" aria-label="Hide this cell">◌</button></td>`;
 }
 return `<td${attrs} class="cell-masked"><button type="button" class="cell-reveal-btn" data-reveal-cell="${col}" data-key="${escapeAttr(key)}" title="Show this cell" aria-label="Show this cell">◉</button></td>`;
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
 const list=WORDS.filter(w=>(cat==='All'||w.category===cat)&&(activeCategory==='All'||cat!=='All'||w.category===activeCategory)&&(!q||[w.word,w.meaning,w.example,w.category].join(' ').toLowerCase().includes(q))&&(status==='all'||(status==='learned'?!!progress[w.word]?.learned:!progress[w.word]?.learned)));
 $('#dictionaryBody').innerHTML=list.map(w=>{
  const key=w.word;
  return `<tr>${cellHtml('word',key,escapeHtml(w.word))}${cellHtml('meaning',key,escapeHtml(w.meaning),' dir="rtl"')}<td>${escapeHtml(w.example)}</td><td><span class="status-chip ${progress[w.word]?.learned?'learned':''}">${progress[w.word]?.learned?'Learned':'To review'}</span><button class="mark-btn" data-mark="${escapeAttr(w.word)}">${progress[w.word]?.learned?'Undo':'✓ Mark'}</button></td></tr>`;
 }).join('');
 $('#emptyState').classList.toggle('hidden',list.length>0);$('#showingCount').textContent=`Showing ${list.length} of ${WORDS.length} words`;
 syncColHideButtons();
 $$('[data-mark]').forEach(b=>b.addEventListener('click',()=>{const word=b.dataset.mark;progress[word]=progress[word]||{};progress[word].learned=!progress[word].learned;save();renderDictionary();}));
 $$('[data-reveal-cell]').forEach(b=>b.addEventListener('click',()=>{revealedCells[b.dataset.revealCell].add(b.dataset.key);renderDictionary();}));
 $$('[data-hide-cell]').forEach(b=>b.addEventListener('click',()=>{revealedCells[b.dataset.hideCell].delete(b.dataset.key);renderDictionary();}));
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
 renderDictionary();
}));
$('#searchInput').addEventListener('input',renderDictionary);$('#categoryFilter').addEventListener('change',()=>{activeCategory='All';renderDictionary();});$('#statusFilter').addEventListener('change',renderDictionary);
$('#clearFilters').addEventListener('click',()=>{$('#searchInput').value='';$('#categoryFilter').value='All';$('#statusFilter').value='all';activeCategory='All';renderDictionary();});
$('#checkBtn').addEventListener('click',()=>checkAnswer());$('#revealBtn').addEventListener('click',()=>checkAnswer(true));$('#answerInput').addEventListener('keydown',e=>{if(e.key==='Enter')checkAnswer();});
$$('[data-rating]').forEach(b=>b.addEventListener('click',()=>rate(b.dataset.rating)));
$$('.mode-tab').forEach(b=>b.addEventListener('click',()=>{$$('.mode-tab').forEach(x=>x.classList.toggle('active',x===b));mode=b.dataset.mode;startSession();}));
$('#shuffleBtn').addEventListener('click',startSession);$('#restartSession').addEventListener('click',startSession);
buildCategories();updateStats();$('#dateLabel').textContent=new Intl.DateTimeFormat('en',{weekday:'long',month:'long',day:'numeric'}).format(new Date()).toUpperCase();

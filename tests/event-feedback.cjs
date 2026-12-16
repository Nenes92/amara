const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8');
const range=(start,end)=>html.slice(html.indexOf(start),html.indexOf(end,html.indexOf(start)+start.length));
class Element {
 constructor(){this.children=[];this.dataset={};this.attributes={};}
 append(item){item.parent=this;this.children.push(item);}
 remove(){if(this.parent)this.parent.children=this.parent.children.filter(x=>x!==this);}
 toggleAttribute(key,show){if(show)this.attributes[key]='';else delete this.attributes[key];}
 setAttribute(key,value){this.attributes[key]=value;}
 get firstElementChild(){return this.children[0];}
}
(async()=>{
 const body=new Element(),timers=[],transactions=[];
 const context={document:{body,createElement:()=>new Element(),querySelector:selector=>body.children.find(x=>'.'+x.className===selector)},setTimeout:(fn,delay)=>timers.push({fn,delay}),console,profile:{},cuteEventArt:k=>'<svg>'+k+'</svg>',kibbleIcon:()=>'<svg>kibble</svg>',num:v=>Number(v)||0,isAntiparasiteEvent:e=>e.data?.product==='Antiparassitario',esc:String,
  db:{transaction:()=>{const tx={objectStore:()=>({put:()=>({result:1})})};transactions.push(tx);return tx;}},
  // Dependencies for rendering the shortcut groups (not replacing the functions under test).
  favoriteIconButton:k=>'<button data-new="'+k+'"></button>',shortcutCategory:k=>['dose','parasite','vaccine','vet','health','weight','groom'].includes(k)?'care':'other'};
 vm.createContext(context);
 vm.runInContext(range('const C=','const choices=')+
 range('function req(store','async function load()')+
 range('const instantShortcutTypes=','function favoriteCounters()')+
 range('function favoriteIconGroups()','function homeSky(')+
 range('function homeInstantShortcuts()','function routineTapGuide('),context);
 const run=source=>vm.runInContext(source,context);
 const types=Array.from(run('Object.keys(C)'));
 assert(types.length>=15);
 for(const type of types){
  assert.deepEqual(Array.from(run('eventCelebrationTypes([{type:'+JSON.stringify(type)+'}])')),[type]);
 }
 assert.deepEqual(Array.from(run("eventCelebrationTypes([{type:'dose',data:{product:'Antiparassitario'}}])")),['parasite']);
 assert.deepEqual(Array.from(run("eventCelebrationTypes([{type:'walk',data:{pee:'1',poop:'1'}},{type:'meal'}])")),['walk','poop','pee','meal']);
 assert.deepEqual(Array.from(run("eventCelebrationTypes([{type:'future'}])")),['walk']);
 const success=run("saveDiaryEvent({type:'pee'})");
 assert.equal(body.children.length,0,'no confirmation before commit');
 transactions[0].oncomplete();assert.equal(await success,1);
 assert.equal(body.children[0].children[0].dataset.eventType,'pee');
 assert.equal(timers[0].delay,2600);
 const failure=run("saveDiaryEvent({type:'meal'})");
 transactions[1].onabort();
 await assert.rejects(failure);assert.equal(body.children[0].children.length,1,'abort adds no animation');
 run("celebrateEventSave([{type:'walk',data:{pee:'1',poop:'1'}},{type:'meal'}])");
 assert.equal(body.children.length,1);assert.deepEqual(body.children[0].children.map(x=>x.dataset.eventType),['pee','walk','poop','pee','meal']);
 assert.equal(body.children[0].children[4].innerHTML,'<svg>kibble</svg>');
 for(const timer of timers)timer.fn();
 assert.equal(body.children.length,0,'cleanup');
 run("celebrateEventSave([{type:'training'}])");
 assert.equal(body.children[0].children[0].innerHTML,'<svg>training</svg>');
 assert.deepEqual(Array.from(run('favorites()')),['dose','vaccine','vet','health','weight','groom','memory']);
 context.profile={homeFavorites:['vaccine','vet','health','weight','groom','purchase','training','memory']};
 assert.deepEqual(Array.from(run('favorites()')),['dose','vaccine','vet','health','weight','groom','memory']);
 assert.match(run('favoriteIconGroups()'),/favorite-seven/);
 assert.doesNotMatch(run('favoriteIconGroups()'),/data-new="purchase"|data-new="training"/);
 assert.match(run('homeInstantShortcuts()'),/data-new="purchase".*data-new="training"/);
 assert.doesNotMatch(run('homeInstantShortcuts()'),/<small>|<span>Acquisto|<span>Gioco/);
 assert.match(run('homeInstantShortcuts()'),/aria-label="Acquisto".*aria-label="Educazione \/ gioco"/);
 assert.match(run('homeInstantShortcuts()'),/<svg>training<\/svg>/);
 assert.match(html,/animation:event-save-pop 2\.6s/);

 context.profile={homeFavorites:['memory'],homeFavoritesLayout:2};
 assert.deepEqual(Array.from(run('favorites()')),['memory'],'customization after layout update is respected');
 // Compound and initial-dose commits precede visual confirmations.
 assert.match(html,/await completeWalkTransaction\('put',\[row,meal\]\);celebrateEventSave\(\[row,meal\]\)/);
 assert.match(html,/tx\.oncomplete=res;tx\.onerror=.*tx\.onabort=.*\}\);\s*celebrateEventSave\(\[dose\]\);/);
 assert.match(html,/await saveDiaryEvent\(row\);if\(shared\)/);
 assert.match(html,/\.event-save-celebration\{[^}]*pointer-events:none/);
 assert.doesNotMatch(html,/#dialog \[data-all-event-choices\] button:has\(\.event-shortcut-tags\) \.qicon/);
 const plan=range('function editPlan(','function registerDose(');
 for(const name of ['name','dose','start','alreadyDone','intervalAmount','intervalUnit','mealLunch','mealDinner','end','notes'])assert(plan.includes('name="'+name+'"'));
 assert.match(plan,/class="editor-help"/);
 assert.match(plan,/class="fields plan-tiles"/);
 assert.doesNotMatch(plan,/editor-hero|editor-section/);
 assert.match(plan,/class="plan-group plan-product[^>]*>[\s\S]*?name="name"[\s\S]*?name="dose"[\s\S]*?<\/details>/);
 assert.match(plan,/class="plan-group plan-repeat[^>]*>[\s\S]*?data-plan-unit[\s\S]*?name="intervalAmount"[\s\S]*?name="intervalUnit"[\s\S]*?<\/details>/);
 // Program rows have intrinsic heights, and quick actions use the full-width section as anchor.
 assert.match(html,/class="home-routine-counters"><div class="daily-counters [\s\S]*?<\/button><\/div>\$\{homeInstantShortcuts\(\)\}<\/div>/);
 assert.match(html,/\.home-routine-counters:has\(>\.paw-menu\)>\.home-instant-shortcuts\{[^}]*right:0/);
 assert.doesNotMatch(html,/\.daily-counters\.paw-menu \.home-instant-shortcuts\{[^}]*right:/);
 assert.match(html,/#planForm \.plan-tiles \.entry-visual-tile>\.entry-field-trigger\{[^}]*height:auto/);
 assert.match(html,/#planForm \.plan-group:not\(\[open\]\)>:not\(summary\)\{display:none!important\}/);
 assert.match(plan,/data-plan-amount="\$\{n\}"/);
 assert.match(plan,/amountInput\.value=button\.dataset\.planAmount/);
 assert.match(plan,/\['hours',12,'Ogni 12 ore'\]/);
 assert.match(plan,/aria-label="Elimina programma"/);
 vm.runInContext(range('function planCadenceText(','function editPlan(')+range('const entryMonthNames=','function createEntryCalendar('),context);
 assert.equal(run("planCadenceText(1,'months')"),'1 mese');
 assert.equal(run("planCadenceText(2,'months')"),'2 mesi');
 assert.equal(run("planCadenceText(1,'meals')"),'Ai pasti');
 assert.equal(run('entryCalendarMonth(2028,1).days'),29);
 assert.equal(run('entryCalendarMonth(2026,1).days'),28);
 assert.equal(run('entryCalendarMonth(2026,11).offset'),1);
 assert.equal(run('entryCalendarMonth(2026,12).year'),2027);
 assert.match(html,/class="entry-options entry-date date-direct"><label>Data e ora/);
 assert.doesNotMatch(html,/data-entry-date-label/);
 assert.match(html,/panel.append\(draft,calendar.box,actions\)/);
 assert.match(html,/state.calendar\?state.calendar.validate\(\):draft.reportValidity\(\)/);

 Object.assign(context,{choices:{},timeText:()=> '12:00',dateText:()=> '14 agosto 2026',updateSlidingLabels(){}});
 vm.runInContext(range('const entryChoiceIcons=','function commitEntryChoice('),context);
 assert.equal(run("compactEntryLabel({form:{id:'planForm'},name:'name'},'Nome della cura / prodotto')"),'Cura');
 assert.equal(run("compactEntryLabel({name:'start'},'Prima somministrazione')"),'Inizio');
 assert.equal(run("compactEntryValue({type:'datetime-local',value:'2026-08-14T12:00'})"),'14/08/26 · 12:00');
 assert.equal(run("compactEntryValue({type:'text',value:'1 pipetta'})"),'1 pipetta');
 const selected={value:'months',label:'Mesi',index:3};
 const summary=new Element(),icon={},value={},buttons=[new Element(),new Element()];
 buttons[0].dataset.value='days';buttons[1].dataset.value='months';
 context.testChoice={control:{name:'intervalUnit',value:'months',selectedOptions:[selected]},answers:{querySelectorAll:()=>buttons},choiceSummary:summary,choiceIcon:icon,choiceValue:value,label:'Unità'};
 run('refreshEntry(testChoice)');
 assert.equal(value.textContent,'Mesi');assert.equal(summary.attributes['aria-label'],'Unità: Mesi');
 assert.equal(buttons[0].attributes['aria-pressed'],'false');assert.equal(buttons[1].attributes['aria-pressed'],'true');
 assert.match(icon.innerHTML,/<svg>calendar<\/svg>/);
 assert.match(html,/state\.choiceFold\.open=false/);
 assert.match(html,/heading\.textContent=label/);

 console.log('OK: all categories, commit/abort, batch and rapid feedback, cleanup, favorite migration/customization, plan field preservation.');
})().catch(err=>{console.error(err);process.exit(1)});

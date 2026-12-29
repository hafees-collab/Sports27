const get=id=>document.getElementById(id),esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),key=x=>String(x??'').trim().toLowerCase(),letters='ABCD'
const sample=[["Chest_No", "Name", "Team", "Class", "Section", "Role"], ["A101", "Safwan Basheer", "Team A", "Class 5", "Senior", "Captain"], ["A102", "Rafi Basheer", "Team A", "Class 3", "Junior", "Vice Captain"], ["A103", "Shamil Basheer", "Team A", "Class 4", "Senior", "Assistant Captain"], ["A104", "Safwan Latheef", "Team A", "Class 2", "Junior", "Member"], ["A105", "Arshad Kareem", "Team A", "Class 5", "Senior", "Member"], ["A106", "Hashim Rahman", "Team A", "Class 3", "Junior", "Member"], ["A107", "Jasim Latheef", "Team A", "Class 4", "Senior", "Member"], ["A108", "Adil Kareem", "Team A", "Class 2", "Junior", "Member"], ["A109", "Adil Rahman", "Team A", "Class 5", "Senior", "Member"], ["A110", "Shamil Latheef", "Team A", "Class 3", "Junior", "Member"], ["A111", "Nihal Basheer", "Team A", "Class 5", "Senior", "Member"], ["A112", "Fawas Rahman", "Team A", "Class 3", "Junior", "Member"], ["A113", "Hadi Basheer", "Team A", "Class 5", "Senior", "Member"], ["A114", "Jasim Rahman", "Team A", "Class 2", "Junior", "Member"], ["A115", "Shamil Rahman", "Team A", "Class 5", "Senior", "Member"], ["A116", "Jasim Kareem", "Team A", "Class 3", "Junior", "Member"], ["A117", "Hamid Basheer", "Team A", "Class 4", "Senior", "Member"], ["A118", "Safwan Kareem", "Team A", "Class 2", "Junior", "Member"], ["A119", "Fawas Kareem", "Team A", "Class 5", "Senior", "Member"], ["A120", "Amin Basheer", "Team A", "Class 2", "Junior", "Member"], ["A121", "Ajmal Basheer", "Team A", "Class 4", "Senior", "Member"], ["A122", "Zayan Latheef", "Team A", "Class 3", "Junior", "Member"], ["A123", "Anwar Rahman", "Team A", "Class 4", "Senior", "Member"], ["A124", "Nihal Kareem", "Team A", "Class 2", "Junior", "Member"], ["A125", "Anwar Basheer", "Team A", "Class 5", "Senior", "Member"], ["A126", "Adil Basheer", "Team A", "Class 3", "Junior", "Member"], ["A127", "Nabeel Latheef", "Team A", "Class 1", "Thamheediya", "Member"], ["A128", "Ashiq Rahman", "Team A", "Class 1", "Thamheediya", "Member"], ["A129", "Arshad Basheer", "Team A", "Class 1", "Thamheediya", "Member"], ["A130", "Rafi Kareem", "Team A", "Class 1", "Thamheediya", "Member"], ["A131", "Ashiq Kareem", "Team A", "Class 1", "Thamheediya", "Member"], ["A132", "Rashid Latheef", "Team A", "Class 1", "Thamheediya", "Member"], ["B101", "Nabeel Kareem", "Team B", "Class 5", "Senior", "Captain"], ["B102", "Hashim Latheef", "Team B", "Class 2", "Junior", "Vice Captain"], ["B103", "Hashim Kareem", "Team B", "Class 4", "Senior", "Assistant Captain"], ["B104", "Faris Kareem", "Team B", "Class 3", "Junior", "Member"], ["B105", "Arshad Rahman", "Team B", "Class 5", "Senior", "Member"], ["B106", "Zayan Rahman", "Team B", "Class 3", "Junior", "Member"], ["B107", "Nihal Rahman", "Team B", "Class 4", "Senior", "Member"], ["B108", "Faris Latheef", "Team B", "Class 3", "Junior", "Member"], ["B109", "Amin Kareem", "Team B", "Class 5", "Senior", "Member"], ["B110", "Hadi Latheef", "Team B", "Class 3", "Junior", "Member"], ["B111", "Adil Latheef", "Team B", "Class 5", "Senior", "Member"], ["B112", "Sinan Kareem", "Team B", "Class 3", "Junior", "Member"], ["B113", "Salman Basheer", "Team B", "Class 4", "Senior", "Member"], ["B114", "Nabeel Rahman", "Team B", "Class 2", "Junior", "Member"], ["B115", "Salman Rahman", "Team B", "Class 4", "Senior", "Member"], ["B116", "Arshad Latheef", "Team B", "Class 2", "Junior", "Member"], ["B117", "Sinan Rahman", "Team B", "Class 4", "Senior", "Member"], ["B118", "Hamid Rahman", "Team B", "Class 2", "Junior", "Member"], ["B119", "Nabeel Basheer", "Team B", "Class 4", "Senior", "Member"], ["B120", "Nihal Latheef", "Team B", "Class 2", "Junior", "Member"], ["B121", "Rafi Latheef", "Team B", "Class 5", "Senior", "Member"], ["B122", "Safwan Rahman", "Team B", "Class 2", "Junior", "Member"], ["B123", "Hamid Latheef", "Team B", "Class 5", "Senior", "Member"], ["B124", "Junaid Rahman", "Team B", "Class 3", "Junior", "Member"], ["B125", "Fawas Latheef", "Team B", "Class 4", "Senior", "Member"], ["B126", "Zayan Basheer", "Team B", "Class 2", "Junior", "Member"], ["B127", "Hadi Rahman", "Team B", "Class 1", "Thamheediya", "Member"], ["B128", "Rashid Kareem", "Team B", "Class 1", "Thamheediya", "Member"], ["B129", "Fawas Basheer", "Team B", "Class 1", "Thamheediya", "Member"], ["B130", "Sinan Basheer", "Team B", "Class 1", "Thamheediya", "Member"], ["B131", "Ashiq Basheer", "Team B", "Class 1", "Thamheediya", "Member"], ["B132", "Hadi Kareem", "Team B", "Class 1", "Thamheediya", "Member"], ["C101", "Anwar Kareem", "Team C", "Class 5", "Senior", "Captain"], ["C102", "Afsal Kareem", "Team C", "Class 3", "Junior", "Vice Captain"], ["C103", "Sabith Latheef", "Team C", "Class 5", "Senior", "Assistant Captain"], ["C104", "Sinan Latheef", "Team C", "Class 2", "Junior", "Member"], ["C105", "Zayan Kareem", "Team C", "Class 4", "Senior", "Member"], ["C106", "Sabith Kareem", "Team C", "Class 3", "Junior", "Member"], ["C107", "Faris Rahman", "Team C", "Class 5", "Senior", "Member"], ["C108", "Amin Latheef", "Team C", "Class 3", "Junior", "Member"], ["C109", "Sabith Rahman", "Team C", "Class 5", "Senior", "Member"], ["C110", "Shamil Kareem", "Team C", "Class 3", "Junior", "Member"], ["C111", "Junaid Basheer", "Team C", "Class 4", "Senior", "Member"], ["C112", "Rashid Basheer", "Team C", "Class 3", "Junior", "Member"], ["C113", "Salman Kareem", "Team C", "Class 5", "Senior", "Member"], ["C114", "Faris Basheer", "Team C", "Class 2", "Junior", "Member"], ["C115", "Ajmal Rahman", "Team C", "Class 4", "Senior", "Member"], ["C116", "Junaid Kareem", "Team C", "Class 2", "Junior", "Member"], ["C117", "Junaid Latheef", "Team C", "Class 4", "Senior", "Member"], ["C118", "Ajmal Latheef", "Team C", "Class 3", "Junior", "Member"], ["C119", "Afsal Rahman", "Team C", "Class 4", "Senior", "Member"], ["C120", "Ashiq Latheef", "Team C", "Class 2", "Junior", "Member"], ["C121", "Rafi Rahman", "Team C", "Class 5", "Senior", "Member"], ["C122", "Afsal Latheef", "Team C", "Class 2", "Junior", "Member"], ["C123", "Sabith Basheer", "Team C", "Class 4", "Senior", "Member"], ["C124", "Hashim Basheer", "Team C", "Class 2", "Junior", "Member"], ["C125", "Amin Rahman", "Team C", "Class 4", "Senior", "Member"], ["C126", "Rashid Rahman", "Team C", "Class 2", "Junior", "Member"], ["C127", "Ajmal Kareem", "Team C", "Class 1", "Thamheediya", "Member"], ["C128", "Afsal Basheer", "Team C", "Class 1", "Thamheediya", "Member"], ["C129", "Salman Latheef", "Team C", "Class 1", "Thamheediya", "Member"], ["C130", "Jasim Basheer", "Team C", "Class 1", "Thamheediya", "Member"], ["C131", "Anwar Latheef", "Team C", "Class 1", "Thamheediya", "Member"], ["C132", "Hamid Kareem", "Team C", "Class 1", "Thamheediya", "Member"]],people=[["ADM001", "Anas Demo", "Master Admin"], ["COM002", "Basil Demo", "Committee"], ["COM003", "Dilshad Demo", "Committee"], ["COM004", "Irfan Demo", "Committee"]],roles=['Captain','Vice Captain','Assistant Captain'],steps=['Championship','Teams','Student import','Chest numbers','Leadership','Review & lock']
const defaults=()=>({name:'Kayikolsvam',college:'',start:'2026-12-15',end:'2026-12-16',teams:['#ff745e','#669fff','#bded44','#fdac4f'].map((color,i)=>({color,name:'Team '+letters[i]})),count:3,rows:[],reserved:[],leaders:{},step:0,log:[],pending:null,locked:false})
// Replace this adapter when Firebase is connected.
const store=(()=>{
 let db,mode='IndexedDB',cache
 const id='arevon.setup.v6'+(location.protocol==='file:'?'':'.demo.'+new URL('.',location.href).pathname)
 async function open(){try{db=await new Promise((ok,no)=>{let r=indexedDB.open(id,1);r.onupgradeneeded=()=>r.result.createObjectStore('demo');r.onsuccess=()=>ok(r.result);r.onerror=r.onblocked=no})}catch{try{localStorage.getItem(id);mode='Local storage'}catch{mode='Memory only · keep this tab open'}}}
 function io(write,value){if(db)return new Promise((ok,no)=>{let t=db.transaction('demo',write?'readwrite':'readonly'),s=t.objectStore('demo'),q=write?s.put(value,'state'):s.get('state');t.oncomplete=()=>ok(q.result);t.onabort=t.onerror=no})
 if(mode==='Local storage')return write?localStorage.setItem(id,JSON.stringify(value)):JSON.parse(localStorage.getItem(id))
 if(write)cache=value;return cache}
 async function save(v){
 const expected=state?.revision??0
 v.revision=expected+1
 if(!db){if(((await io(false))?.revision??0)!==expected)throw Error('Another editor saved changes. Reload and try again.');return io(true,v)}
 return new Promise((ok,no)=>{let tx=db.transaction('demo','readwrite'),tab=tx.objectStore('demo'),r=tab.get('state')
 r.onsuccess=()=>{if((r.result?.revision??0)!==expected){tx.abort();return}tab.put(v,'state')}
 tx.oncomplete=()=>ok();tx.onabort=()=>no(Error('Another editor saved changes or storage failed. Reload and retry.'))})
}
return {open,read:()=>io(false),save,status:()=>mode}
})()
let state,actor=1,preview=null,publicTimer,inside=false,busy=false
const active=()=>state.teams.slice(0,state.count)
function xml(bytes){if(!bytes)throw Error('Missing workbook sheet.');let doc=new DOMParser().parseFromString(new TextDecoder().decode(bytes),'application/xml');if(doc.querySelector('parsererror')||doc.doctype)throw Error('Invalid Excel XML.');return doc}
function readExcel(bytes){
 if(bytes.length>8388608)throw Error('Choose an .xlsx file under 8 MB.')
 let total=0
 const zip=fflate.unzipSync(bytes,{filter:f=>{if(!/^xl\/(workbook.xml|_rels\/workbook.xml.rels|sharedStrings.xml|worksheets\/[^/]+.xml)$/.test(f.name))return false
 total+=f.originalSize;if(total>24000000)throw Error('Workbook too large for this demo.');return true}})
 const all=(n,k)=>Array.from(n.getElementsByTagNameNS('*',k)),sheets=all(xml(zip['xl/workbook.xml']),'sheet'),sheet=sheets.find(s=>key(s.getAttribute('name'))==='students')||(sheets.length===1?sheets[0]:null)
 if(!sheet)throw Error('Select a workbook containing a Students sheet.')
 const rel=all(xml(zip['xl/_rels/workbook.xml.rels']),'Relationship').find(r=>r.getAttribute('Id')===sheet.getAttribute('r:id'))
 const path=new URL(rel.getAttribute('Target'),'https://offline.invalid/xl/').pathname.slice(1)
 const strings=zip['xl/sharedStrings.xml']?all(xml(zip['xl/sharedStrings.xml']),'si').map(n=>n.textContent):[]
 return all(xml(zip[path]),'row').map(row=>{let cells=[];cells.line=row.getAttribute('r')
 for(let c of all(row,'c')){let pos=0;for(let char of (c.getAttribute('r')||'').match(/^[A-Z]+/)?.[0]||'')pos=pos*26+char.charCodeAt(0)-64
 let type=c.getAttribute('t'),v=all(c,'v')[0]?.textContent??''
 cells[pos?pos-1:cells.length]=type==='inlineStr'?all(c,'t').map(t=>t.textContent).join(''):type==='s'?strings[+v]:v}
 return cells})
}
function validate(table){
 const headers=table[0]?.map(x=>key(x).replace(/[^a-z0-9]/g,''))||[],errors=[],rows=[],used=new Set(state.reserved.map(key)),seen=new Set()
 for(const field of ['name','class','team','section'])if(!headers.includes(field))errors.push('Missing column: '+field)
 if(errors.length)return {errors,rows}
 for(const [i,c] of table.slice(1).entries()){
 if(!c.some(x=>key(x)))continue
 const val=(...fields)=>String(c[headers.findIndex(h=>fields.includes(h))]??'').trim(),line=c.line||i+2,name=val('name'),grade=val('class'),team=val('team'),section=key(val('section')),bib=val('chestno','chestnumber','bib'),role=val('role'),tham=section==='thamheediya'||['yes','true','1'].includes(key(val('thamheediya')))
 const idx=active().findIndex((t,j)=>[key(t.name),'team '+key(letters[j]),key(letters[j])].includes(key(team)))
 let err=msg=>errors.push('Row '+line+' · '+msg)
 if(!name||!grade)err('Name and class are required.')
 if(idx<0)err('Unknown team: '+team)
 if(!['junior','senior','thamheediya'].includes(section)||tham&&section==='senior')err('Check section and Thamheediya eligibility.')
 if(bib){
 if(seen.has(key(bib)))err('Duplicate chest number '+bib)
 if(used.has(key(bib))&&!state.rows.some(r=>r.bib===bib&&key(r.name)===key(name)))err('Reserved chest number '+bib)
 seen.add(key(bib))}
 rows.push({name,grade,team:idx,originalTeam:team,section:section==='senior'?'Senior':'Junior',thamheediya:tham,bib,role,generated:!bib,line})
 }
 if(!rows.length)errors.push('No students found.')
 for(let j=0;j<state.count;j++){
 let n=(j+1)*100+1
 for(let r of rows.filter(x=>x.team===j&&!x.bib)){
 while(used.has(key(letters[j]+n))||seen.has(key(letters[j]+n)))n++
 r.bib=letters[j]+n++;seen.add(key(r.bib))
 }}
 return {rows,errors}
}
const btn=(id,text,cls='',off=false)=>`<button type=button class="${cls}" data-do="${id}" ${off?'disabled':''}>${text}</button>`
const field=(id,title,value,type='text',extra='')=>`<label>${title}<input id="${id}" value="${esc(value)}" type="${type}" ${extra}></label>`
const officer=i=>people[i][1]+' · '+(i===0?'Master Admin':'Committee '+i)
const members=j=>state.rows.filter(x=>x.team===j)
function teamLine(t,i){return `<div class="row teamline"><b><i class=dot style="background:${t.color}"></i>${esc(t.name)}</b><span>${members(i).length} athletes</span></div>`}
function roster(rows){return '<div class=roster>'+rows.map(r=>`<div class="item"><b>${esc(r.bib)||'—'}<span class=dim>${r.generated?'New':'Kept'}</span></b><span class=grow>${esc(r.name)}<span class=dim>${esc(state.teams[r.team]?.name||r.originalTeam)} · ${esc(r.grade)} · ${r.section}${r.thamheediya?' + Thamheediya':''}</span></span></div>`).join('')+'</div>'}
function panel(){
 let s=state
 switch(s.step){
 case 0:return field('eventName','Championship name',s.name,'text','maxlength=42')+field('college','College name (optional)',s.college,'text','maxlength=70')+'<div class=pair>'+field('startDate','First day',s.start,'date')+field('endDate','Last day',s.end,'date')+'</div>'
 case 1:return '<label>Number of teams<select id=quantity>'+[2,3,4].map(n=>`<option ${n===s.count?'selected':''}>${n}</option>`).join('')+'</select></label><div id=teamInputs>'+s.teams.map((t,i)=>`<div class=teamEdit ${i>=s.count?'hidden':''}>${field('name'+i,'Team '+letters[i],t.name,'text','maxlength=24')}${field('color'+i,'Colour',t.color,'color')}</div>`).join('')+'</div><p>Names and colours appear on the public page when saved. Team letters remain fixed. Changing the team count requires a new roster.</p>'
 case 2:return `<p>Choose an Excel workbook with a Students sheet. Include Name, Class, Team and Section. Chest_No and Role are optional. Files stay on this device.</p><label class=file>Choose Excel file<input type=file id=excel accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"></label><div class=filters>${btn('sample','Preview workbook sample')}</div><details><summary>Paste spreadsheet rows</summary><textarea id=paste placeholder="Paste rows with column headings"></textarea>${btn('parse','Preview pasted rows')}</details><div id=stage></div>${s.rows.length?'<p>'+s.rows.length+' students saved. Confirming another preview replaces this roster and resets leadership selections.</p>':''}`
 case 3:return active().map(teamLine).join('')+`<p>${s.rows.length} athletes · ${s.rows.filter(r=>r.generated).length} generated · ${s.rows.filter(r=>r.thamheediya).length} Thamheediya</p><p>Thamheediya students are also Juniors. Everyone is eligible for General-section events. Only the event category counts toward limits.</p><input type=search id=find placeholder="Search by chest number or name" aria-label="Search roster"><div id=found>${roster(s.rows)}</div>`
 case 4:return active().map((t,i)=>`<div class=group>${teamLine(t,i)}${roles.map((role,j)=>`<label>${role}<select id=l${i}${j}><option value="">Choose a member</option>${members(i).map(r=>`<option value="${esc(r.bib)}" ${r.bib===s.leaders[i+'-'+j]?'selected':''}>${esc(r.bib+' · '+r.name)}</option>`).join('')}</select></label>`).join('')}</div>`).join('')
 case 5:return `<h3>${esc(s.name)}</h3><p>${esc(s.college)} · ${s.start} – ${s.end} · ${s.rows.length} athletes</p>${active().map((t,i)=>teamLine(t,i)+roles.map((r,j)=>'<p>'+r+' · '+esc(members(i).find(x=>x.bib===s.leaders[i+'-'+j])?.name)+'</p>').join('')).join('')}<hr>`+(s.locked?'<p>Setup locked. Only the Master Admin can unlock this demo.</p>'+(actor===0?field('reason','Unlock reason','')+btn('unlock','Unlock setup'):''):s.pending!==null?`<p>Requested by ${officer(s.pending)}. Switch to a different demo member for approval.</p>${btn('approve','Approve and lock','primary',actor===s.pending)} ${btn('cancel','Return to editing')}`:field('confirmText','Type LOCK to request approval','')+btn('request','Request second approval','primary'))+'<h4>Activity history</h4>'+s.log.slice().reverse().map(x=>'<p>'+esc(x)+'</p>').join('')
 }}
function paint(){
 let s=state,review=s.step===5,freeze=s.locked||s.pending!==null
 get('desk').innerHTML=`<div class=row><b class=brand>AREVON</b>${btn('public','Demo hub ↗')}</div>
 <label>Demo as<select id=person>${people.map((p,i)=>`<option value="${i}" ${actor===i?'selected':''}>${officer(i)}</option>`).join('')}</select></label>
 <small>Local simulation · ${esc(store.status())}</small>
 <div class=wizard><div class=row><small class=label>Setup / 0${s.step+1} of 06</small><small>${s.locked?'Locked':s.pending!==null?'Awaiting approval':'Draft'}</small></div><div class=track>${steps.map((x,i)=>'<i class="'+(i<=s.step?'on':'')+'"></i>').join('')}</div>
 <h2>${steps[s.step]}</h2><div id=panel>${panel()}</div><p id=error role=alert></p>
 <div class=filters>${s.step&&!freeze?btn('back','← Back'):''}${!review?btn('next',s.step===2?'Use saved roster →':'Save & continue →','primary',s.step===2&&!s.rows.length):''}</div></div>
 <div class=row><small>Demo — Fictional Data · No real login</small>${btn('reset','Reset demo','danger')}</div>`
 if(get('stage'))stage()
 window.scrollTo(0,0)
}
function stage(){
 let p=preview
 get('stage').innerHTML=!p?'':`<h3>Import preview</h3><p>${p.rows.length} students · ${p.errors.length} errors · ${p.rows.filter(x=>x.generated).length} new numbers</p><div role=alert class=errors>${p.errors.map(x=>'<p>'+esc(x)+'</p>').join('')}</div>${roster(p.rows)}<div class=filters>${btn('discard','Discard')}${btn('import','Confirm import','primary',!!p.errors.length)}</div>`
 get('desk').querySelector('[data-do=next]').disabled=!!p||!state.rows.length
}
function check(ok,msg){if(!ok)throw Error(msg)}
function error(msg){get('error').textContent=msg;get('error').scrollIntoView({block:'center'})}
async function commit(s){
 if(s.revision!==undefined&&(s.count!==state.count||!equal5(s.rows.map(r=>[r.bib,r.name,r.team]),state.rows.map(r=>[r.bib,r.name,r.team])))){
 if(!confirm("Replacing this roster starts a new registration and results demo. Export a backup first to keep edits. Continue?"))return
 seed(s)
 }
 if(!equal5(s.leaders,state.leaders))s.submitted=Array(4).fill(null)
 await store.save(s);state=s;preview=null;paint()
}
function prepare(table){preview=validate(table);stage();get('stage').scrollIntoView({block:'start'})}
get('desk').onchange=async ev=>{
 let el=ev.target
 if(el.id==='person'){actor=+el.value;if(state.step===5)paint()}
 if(el.id==='quantity')document.querySelectorAll('.teamEdit').forEach((x,i)=>x.hidden=i>=+el.value)
 if(el.id==='excel'&&el.files.length){
 let f=el.files[0];el.value='';preview=null;stage();get('error').textContent=''
 try{check(f.size<=8388608,'Choose a workbook under 8 MB.');let table=readExcel(new Uint8Array(await f.arrayBuffer()));if(get('stage'))prepare(table)}catch(e){if(get('stage'))error('Cannot import. '+e.message+' Use a standard .xlsx file or paste the rows.')}
 }}
get('desk').oninput=e=>{if(e.target.id==='find')get('found').innerHTML=roster(state.rows.filter(r=>key(r.bib+' '+r.name).includes(key(e.target.value))))}
function openDesk(){inside=true;get('publicSite').hidden=true;get('desk').hidden=false;paint()}
function showSite(){inside=false;get('desk').hidden=true;get('publicSite').hidden=false;renderPublic(state);window.scrollTo(0,0)}
get('setup').onclick=()=>go('home')
get('desk').onclick=async ev=>{
 const action=ev.target.closest('[data-do]')?.dataset.do
 if(!action||busy)return
 busy=true
 try{
 get('error').textContent=''
 let s=JSON.parse(JSON.stringify(state)),value=id=>get(id).value.trim(),log=msg=>s.log.push(new Date().toLocaleString('en-IN')+' · '+officer(actor)+' · '+msg)
 if(action==='public'){preview=null;return go("admin")}
 if(action==='reset'){if(confirm('Reset only this Arevon demo? This replaces local edits with the original workbook roster and registrations.')){actor=1;await commit(fresh())}return}
 if(s.locked){
 check(action==='unlock'&&actor===0,'Only the Master Admin can unlock.')
 check(value('reason'),'Enter a reason.');log('Unlocked · '+value('reason'));s.locked=false;s.step=0
 }else if(s.pending!==null){
 if(action==='approve'){check(actor!==s.pending,'Choose another member.');log('Approved and locked');s.locked=true}
 else if(action==='cancel'){log('Request cancelled');s.step=0}else return
 s.pending=null
 }else if(action==='request'){
 check(value('confirmText')==='LOCK','Type LOCK exactly.');s.pending=actor;log('Requested lock')
 }else if(action==='back'){s.step--}
 else if(action==='sample')return prepare(sample)
 else if(action==='parse')return prepare(value('paste').split(/\r?\n/).map(x=>x.split('\t')))
 else if(action==='discard'){preview=null;return stage()}
 else if(action==='import'){
 check(preview&&!preview.errors.length,'Correct errors first.')
 s.rows=preview.rows;s.reserved=[...new Set([...s.reserved,...s.rows.map(r=>r.bib)])];s.leaders={}
 for(let r of s.rows)if(roles.includes(r.role))s.leaders[r.team+'-'+roles.indexOf(r.role)]=r.bib
 log('Imported '+s.rows.length+' students');s.step=3
 }else if(action==='next'){
 if(s.step===0){s.name=value('eventName');s.college=value('college');s.start=value('startDate');s.end=value('endDate');check(s.name&&s.start&&s.end&&s.start<=s.end,'Enter a name and valid dates.')}
 if(s.step===1){
 let n=+value('quantity'),names=new Set()
 for(let i=0;i<n;i++){let name=value('name'+i);check(name&&!names.has(key(name))&&!letters.split('').some((l,j)=>j!==i&&[key(l),'team '+key(l)].includes(key(name))),'Use distinct team names without another team’s letter or default name.');names.add(key(name));s.teams[i]={name,color:value('color'+i)}}
 if(n!==s.count&&s.rows.length){if(!confirm('Changing team count clears the saved roster. Continue?'))return;s.rows=[];s.leaders={}}s.count=n
 }
 if(s.step===2)check(!preview&&s.rows.length,'Confirm the preview first.')
 if(s.step===4)for(let i=0;i<s.count;i++){let taken=new Set();for(let j=0;j<3;j++){let id=value('l'+i+j);check(id&&!taken.has(id)&&members(i).some(r=>r.bib===id),'Choose three different members for '+s.teams[i].name+'.');taken.add(id);s.leaders[i+'-'+j]=id}}
 s.step++
 }else return
 await commit(s)
 }catch(e){error(e.message||'Browser storage unavailable. Allow storage and retry.')}finally{busy=false}
}

const catalog=[{"id": "E01", "section": "Junior", "category": "Track and Field", "name": "100 m", "type": "Individual", "capacity": 2, "time": "09:00", "venue": "Main Ground", "published": true}, {"id": "E02", "section": "Junior", "category": "Track and Field", "name": "200 m", "type": "Individual", "capacity": 2, "time": "09:20", "venue": "Main Ground", "published": true}, {"id": "E03", "section": "Junior", "category": "Track and Field", "name": "400 m", "type": "Individual", "capacity": 2, "time": "09:40", "venue": "Main Ground", "published": true}, {"id": "E04", "section": "Junior", "category": "Track and Field", "name": "800 m", "type": "Individual", "capacity": 2, "time": "10:00", "venue": "Main Ground", "published": true}, {"id": "E05", "section": "Junior", "category": "Track and Field", "name": "Shot Put", "type": "Individual", "capacity": 2, "time": "10:20", "venue": "Main Ground", "published": true}, {"id": "E06", "section": "Junior", "category": "Track and Field", "name": "Long Jump", "type": "Individual", "capacity": 2, "time": "10:40", "venue": "Main Ground", "published": true}, {"id": "E07", "section": "Junior", "category": "Track and Field", "name": "High Jump", "type": "Individual", "capacity": 2, "time": "11:00", "venue": "Main Ground", "published": true}, {"id": "E08", "section": "Junior", "category": "Track and Field", "name": "4x100 m Relay", "type": "Team", "capacity": 4, "time": "11:20", "venue": "Main Ground", "published": true}, {"id": "E09", "section": "Senior", "category": "Track and Field", "name": "100 m", "type": "Individual", "capacity": 2, "time": "11:40", "venue": "Main Ground", "published": true}, {"id": "E10", "section": "Senior", "category": "Track and Field", "name": "200 m", "type": "Individual", "capacity": 2, "time": "12:00", "venue": "Main Ground", "published": true}, {"id": "E11", "section": "Senior", "category": "Track and Field", "name": "400 m", "type": "Individual", "capacity": 2, "time": "12:20", "venue": "Main Ground", "published": true}, {"id": "E12", "section": "Senior", "category": "Track and Field", "name": "800 m", "type": "Individual", "capacity": 2, "time": "12:40", "venue": "Main Ground", "published": true}, {"id": "E13", "section": "Senior", "category": "Track and Field", "name": "Shot Put", "type": "Individual", "capacity": 2, "time": "13:00", "venue": "Main Ground", "published": true}, {"id": "E14", "section": "Senior", "category": "Track and Field", "name": "Long Jump", "type": "Individual", "capacity": 2, "time": "13:20", "venue": "Main Ground", "published": true}, {"id": "E15", "section": "Senior", "category": "Track and Field", "name": "High Jump", "type": "Individual", "capacity": 2, "time": "13:40", "venue": "Main Ground", "published": true}, {"id": "E16", "section": "Senior", "category": "Track and Field", "name": "4x100 m Relay", "type": "Team", "capacity": 4, "time": "14:00", "venue": "Main Ground", "published": true}, {"id": "E17", "section": "Thamheediya", "category": "Track and Field", "name": "50 m", "type": "Individual", "capacity": 2, "time": "14:20", "venue": "Main Ground", "published": true}, {"id": "E18", "section": "Thamheediya", "category": "Track and Field", "name": "Standing Broad Jump", "type": "Individual", "capacity": 2, "time": "14:40", "venue": "Main Ground", "published": true}, {"id": "E19", "section": "Thamheediya", "category": "Track and Field", "name": "Cricket Ball Throw", "type": "Individual", "capacity": 2, "time": "09:00", "venue": "Main Ground", "published": true}, {"id": "E20", "section": "Junior", "category": "Funny Games", "name": "Sack Race", "type": "Individual", "capacity": 2, "time": "09:20", "venue": "Main Ground", "published": true}, {"id": "E21", "section": "Junior", "category": "Funny Games", "name": "Lemon Spoon", "type": "Individual", "capacity": 2, "time": "09:40", "venue": "Main Ground", "published": true}, {"id": "E22", "section": "Junior", "category": "Funny Games", "name": "Potato Gathering", "type": "Individual", "capacity": 2, "time": "10:00", "venue": "Main Ground", "published": true}, {"id": "E23", "section": "Junior", "category": "Funny Games", "name": "Fill the Bottle", "type": "Individual", "capacity": 2, "time": "10:20", "venue": "Main Ground", "published": true}, {"id": "E24", "section": "Senior", "category": "Funny Games", "name": "Sack Race", "type": "Individual", "capacity": 2, "time": "10:40", "venue": "Main Ground", "published": true}, {"id": "E25", "section": "Senior", "category": "Funny Games", "name": "Lemon Spoon", "type": "Individual", "capacity": 2, "time": "11:00", "venue": "Main Ground", "published": false}, {"id": "E26", "section": "Senior", "category": "Funny Games", "name": "Potato Gathering", "type": "Individual", "capacity": 2, "time": "11:20", "venue": "Main Ground", "published": false}, {"id": "E27", "section": "Senior", "category": "Funny Games", "name": "Fill the Bottle", "type": "Individual", "capacity": 2, "time": "11:40", "venue": "Main Ground", "published": false}, {"id": "E28", "section": "General", "category": "Game Items", "name": "Cricket", "type": "Team", "capacity": 7, "time": "12:00", "venue": "Main Ground", "published": false}, {"id": "E29", "section": "General", "category": "Game Items", "name": "Football", "type": "Team", "capacity": 7, "time": "12:20", "venue": "Main Ground", "published": false}, {"id": "E30", "section": "General", "category": "Game Items", "name": "Mini Football", "type": "Team", "capacity": 7, "time": "12:40", "venue": "Main Ground", "published": false}, {"id": "E31", "section": "General", "category": "Game Items", "name": "Tug of War", "type": "Team", "capacity": 7, "time": "13:00", "venue": "Main Ground", "published": false}, {"id": "E32", "section": "General", "category": "General", "name": "Marathon", "type": "Individual", "capacity": 2, "time": "13:20", "venue": "Main Ground", "published": false}, {"id": "E33", "section": "General", "category": "General", "name": "Chess", "type": "Individual", "capacity": 2, "time": "13:40", "venue": "Indoor Hall", "published": false}, {"id": "E34", "section": "General", "category": "General", "name": "Arm Wrestling", "type": "Individual", "capacity": 2, "time": "14:00", "venue": "Indoor Hall", "published": false}, {"id": "E35", "section": "General", "category": "General", "name": "Juggling", "type": "Individual", "capacity": 2, "time": "14:20", "venue": "Indoor Hall", "published": false}, {"id": "E36", "section": "General", "category": "General", "name": "Dominoes", "type": "Individual", "capacity": 2, "time": "14:40", "venue": "Indoor Hall", "published": false}],originalEntries={"E01": ["A118", "A126", "B129", "B122", "C126", "C122"], "E02": ["A127", "A104", "B114", "B104", "C110", "C108"], "E03": ["A116", "A114", "B108", "B124", "C127", "C124"], "E04": ["A120", "A108", "B126", "B120", "C129", "C118"], "E05": ["A110", "A131", "B130", "B116", "C128", "C114"], "E06": ["A128", "A130", "B112", "B132", "C112", "C130"], "E07": ["A129", "A102", "B131", "B102", "C104", "C120"], "E08": ["A132", "A112", "A124", "A122", "B127", "B128", "B118", "B106", "C131", "C102", "C106", "C116"], "E09": ["A105", "A113", "B125", "B103", "C109", "C121"], "E10": ["A125", "A117", "B121", "B111", "C119", "C101"], "E11": ["A101", "A115", "B119", "B117", "C107", "C117"], "E12": ["A121", "A109", "B101", "B113", "C105", "C103"], "E13": ["A119", "A123", "B115", "B105", "C113", "C111"], "E14": ["A111", "A103", "B123", "B107", "C123", "C125"], "E15": ["A107", "A125", "B109", "B117", "C115", "C107"], "E16": ["A111", "A123", "A107", "A115", "B115", "B123", "B113", "B103", "C105", "C111", "C119", "C125"], "E17": ["A131", "A132", "B132", "B131", "C132", "C131"], "E18": ["A129", "A127", "B127", "B129", "C128", "C132"], "E19": ["A130", "A128", "B130", "B128", "C129", "C130"], "E20": ["A106", "A118", "B110", "B116", "C114", "C110"], "E21": ["A122", "A116", "B112", "B124", "C106", "C102"], "E22": ["A124", "A106", "B118", "B102", "C124", "C122"], "E23": ["A114", "A120", "B110", "B114", "C120", "C126"], "E24": ["A101", "A109", "B105", "B119", "C115", "C109"], "E25": ["A103", "A113", "B121", "B107", "C121", "C103"], "E26": ["A117", "A121", "B125", "B109", "C101", "C123"], "E27": ["A119", "A105", "B111", "B101", "C117", "C113"], "E28": ["A102", "A104", "A112", "A126", "A110", "A108", "A101", "B120", "B108", "B104", "B126", "B122", "B106", "B123", "C127", "C116", "C112", "C118", "C104", "C108", "C113"], "E29": ["A123", "A125", "A113", "A131", "A106", "A115", "A109", "B131", "B122", "B104", "B105", "B110", "B111", "B128", "C116", "C118", "C105", "C123", "C122", "C104", "C124"], "E30": ["A130", "A116", "A112", "A132", "A119", "A105", "A103", "B126", "B127", "B115", "B106", "B119", "B109", "B103", "C111", "C108", "C126", "C106", "C128", "C110", "C109"], "E31": ["A128", "A102", "A120", "A124", "A108", "A127", "A117", "B113", "B121", "B120", "B130", "B108", "B124", "B132", "C129", "C132", "C125", "C120", "C131", "C115", "C101"], "E32": ["A107", "A122", "B101", "B125", "C112", "C127"], "E33": ["A129", "A118", "B114", "B102", "C117", "C130"], "E34": ["A104", "A111", "B129", "B107", "C121", "C119"], "E35": ["A110", "A114", "B118", "B112", "C114", "C102"], "E36": ["A121", "A126", "B116", "B117", "C103", "C107"]},baseLimits={'Track and Field':4,'Funny Games':3,'Game Items':3,'General':3},cats=Object.keys(baseLimits)
const clone=x=>JSON.parse(JSON.stringify(x)),byId=id=>catalog.find(e=>e.id===id)
const matches=s=>s.count===3&&s.rows.length===sample.length-1&&s.rows.every(r=>sample.some(x=>x[0]===r.bib&&x[1]===r.name&&x[2]==='Team '+letters[r.team]))
function seed(s){
 const demo=matches(s)
 s.reg=Object.fromEntries(catalog.map(e=>[e.id,demo?[...originalEntries[e.id]]:[]]))
 s.times=Object.fromEntries(catalog.map(e=>[e.id,{time:e.id==='E33'?'13:30':e.time,duration:20,cap:e.capacity}]))
 s.limits={...baseLimits};s.deadline=Date.now()+7*86400000;s.submitted=Array(4).fill(null);s.changes=[]
 return init5(s)
}
function fresh(){
 let s=defaults();state??=s
 s.rows=sample.slice(1).map(([bib,name,t,grade,section,role],i)=>({bib,name,team:letters.indexOf(t.at(-1)),grade,originalTeam:t,section:section==='Thamheediya'?'Junior':section,thamheediya:section==='Thamheediya',role,generated:false,line:i+2}))
 s.reserved=s.rows.map(r=>r.bib)
 for(let r of s.rows)if(roles.includes(r.role))s.leaders[r.team+'-'+roles.indexOf(r.role)]=r.bib
 return seed(s)
}
async function previous(version=4){
 try{let old=await new Promise((ok,no)=>{let q=indexedDB.open('arevon.setup.v'+version);q.onupgradeneeded=()=>q.transaction.abort();q.onerror=no;q.onsuccess=()=>{let db=q.result;if(!db.objectStoreNames.contains('demo')){db.close();ok(null);return}let r=db.transaction('demo').objectStore('demo').get('state');r.onsuccess=()=>{db.close();ok(r.result)};r.onerror=no}})
 if(old)return old}catch{}
 try{return JSON.parse(localStorage.getItem('arevon.setup.v'+version))}catch{return null}
}
async function boot(){
 await store.open();state=await store.read()
 if(!state){
 let old=location.protocol==='file:'?(await previous(5)||await previous()||await previous(3)):null,s=fresh()
 if(old?.rows?.length){s=old.sheets?old:old.reg?init5(old):seed(old)}
 else if(old&&old.count===3){Object.assign(s,{teams:old.teams,name:old.name,college:old.college,start:old.start,end:old.end})}
 s.revision=0;state=s;await store.save(s)
 }
 showSite()
}
const hub=get('hub'),who=(s,id)=>s.rows.find(r=>r.bib===id),locked=(s,e)=>!!s.sheets[e.id].live
const day=(s,e)=>e.id<='E18'?s.start:s.end,mins=t=>+t.split(':')[0]*60+ +t.split(':')[1]
const sameTime=(s,a,b)=>{let x=s.times[a.id],y=s.times[b.id];return day(s,a)===day(s,b)&&mins(x.time)<mins(y.time)+y.duration&&mins(y.time)<mins(x.time)+x.duration}
const eligible=(r,e)=>e.section==='General'||r.section===e.section||e.section==='Thamheediya'&&r.thamheediya
const assigned=(s,r)=>catalog.filter(e=>s.reg[e.id].includes(r.bib)).sort((a,b)=>day(s,a).localeCompare(day(s,b))||mins(s.times[a.id].time)-mins(s.times[b.id].time))
const group=(s,e,i)=>s.rows.filter(r=>r.team===i&&s.reg[e.id].includes(r.bib))
const buckets=e=>[e.category]
function obstacle(s,e,r){
 if(!eligible(r,e))return 'Wrong section'
 const others=assigned(s,r).filter(x=>x!==e)
 let collision=others.find(x=>sameTime(s,e,x))
 if(collision)return 'Time clash · '+collision.name+' at '+s.times[collision.id].time
 for(let k of buckets(e))if(others.filter(x=>buckets(x).includes(k)).length>=s.limits[k])return k+' limit reached'
 return ''
}
function validPicks(s,i){
 for(let e of catalog){let rows=group(s,e,i)
 check(rows.length<=s.times[e.id].cap,e.name+' exceeds capacity.')
 for(let r of rows){let why=obstacle(s,e,r);check(!why,r.bib+' · '+e.name+' · '+why)}
 }}
function allowed(s,i,j){return who(s,s.leaders[i+'-'+j])?.team===i}
function ensureEdit(s,i,j,e){
 check(allowed(s,i,j),'Assign this leadership role in Setup first.')
 check(Date.now()<s.deadline,'Registration deadline passed.')
 check(!locked(s,e),'Published events are locked.')
}
function alter(s,i,j,e,id){
 ensureEdit(s,i,j,e)
 let r=who(s,id),ids=s.reg[e.id]
 check(r&&r.team===i,'This student belongs to a different team.')
 if(ids.includes(id))ids.splice(ids.indexOf(id),1)
 else{let why=obstacle(s,e,r);check(!why,why);check(group(s,e,i).length<s.times[e.id].cap,'No free places. Remove a participant first.');ids.push(id)}
 sync5(s);validPicks(s,i);s.submitted[i]=null
 s.changes.unshift([Date.now(),i,s.leaders[i+'-'+j],e.id,id,ids.includes(id)?'Added':'Removed']);s.changes.length=Math.min(80,s.changes.length)
}
let page='home',team=0,role=0,pupil='',chosen='E33',filter='open',message='',editId='E33',needle='',viewTeam=-1
const ctl=(id,label,c='',disabled=false)=>`<button data-act="${id}" class="${c}" ${disabled?'disabled':''}>${label}</button>`
const opt=(v,label,current)=>`<option value="${esc(v)}" ${String(current)===String(v)?'selected':''}>${esc(label)}</option>`
const select4=(id,label,opts)=>`<label>${label}<select id="${id}">${opts.join('')}</select></label>`
const teamSelect=()=>select4('club','Team',active().map((t,i)=>opt(i,t.name,team)))
const stamp=n=>new Date(n).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Kolkata'})+' IST'
const time4=e=>new Date(day(state,e)+'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'})+' · '+state.times[e.id].time+' IST · '+esc(e.venue)
const status=i=>state.submitted[i]?'Submitted':'Draft'
const exact=e=>group(state,e,team).length+'/'+state.times[e.id].cap
const name4=r=>esc(r.bib+' · '+r.name)
const tags=r=>'<div class=chips>'+cats.map(k=>`<span class=pill>${k} ${assigned(state,r).filter(x=>buckets(x).includes(k)).length}/${state.limits[k]}</span>`).join('')+'</div>'
const eventName=e=>esc(e.name+' · '+e.section)
const isLead=()=>['home','members','events','pick','review'].includes(page)
const part=()=>members(team)
function line4(e,review=false){
 let frozen=locked(state,e)
 return ctl('event-'+e.id,`<div class=grow>${eventName(e)}<span class=dim>${time4(e)}</span><span class=tag>${frozen?'Published · Locked':e.id==='E33'&&sameTime(state,e,byId('E32'))?'Overlaps Marathon':e.category}</span>${review?'<span class=dim>'+group(state,e,team).map(r=>esc(r.bib)).join(' · ')+'</span>':''}</div><span class=score>${exact(e)}</span> ›`,'item')
}
function clock4(){let s=Math.ceil((state.deadline-Date.now())/1000);return s<=0?'Registration closed':Math.floor(s/86400)+'d '+Math.floor(s%86400/3600)+'h '+Math.floor(s%3600/60)+'m '+s%60+'s left'}
function go(next,notice='',keep=false){
 let y=window.scrollY
 if(next==='public'){hub.hidden=true;return showSite()}
 if(next==='setup'){hub.hidden=true;return openDesk()}
 get('publicSite').hidden=true;get('desk').hidden=true;hub.hidden=false;page=next;message=notice
 if(team>=state.count)team=0
 if(!part().some(r=>r.bib===pupil))pupil=part()[0]?.bib||''
 let mode=isLead()?'leader':page==='student'?'student':'admin',lead=who(state,state.leaders[team+'-'+role])
 hub.style.setProperty('--club',state.teams[team].color)
 let switches=select4('mode','Demo as',[opt('leader','Team leader',mode),opt('student','Student',mode),opt('admin','Committee / Master Admin',mode)])
 if(mode==='admin')switches+=select4('judge5','Committee member',people.map((_,i)=>opt(i,officer(i),actor)))
 if(isLead())switches+=teamSelect()+select4('position','Leadership role',roles.map((n,j)=>opt(j,n+' · '+(who(state,state.leaders[team+'-'+j])?.name||'Unassigned'),role)))
 if(page==='student')switches+=teamSelect()+select4('pupil','Student',part().map(r=>opt(r.bib,r.bib+' · '+r.name,pupil)))
 let content=isLead()&&!lead?'<p>No leader assigned. Complete leadership selection in the setup wizard.</p>'+ctl('setup','Open setup'):body4()
 hub.innerHTML=`<div class=row><b class=brand>AREVON</b>${ctl('public','Public view ↗')}</div><small>Demo — Fictional Data · ${esc(store.status())}</small>
 <div class=pair>${switches}</div>
 ${isLead()?'<div class=row><strong id=remain>'+clock4()+'</strong><span class=pill>'+status(team)+'</span></div>':''}
 <div id=feedback role=status>${message?'<div class=notice4>'+esc(message)+'</div>':''}</div>${content}
 ${isLead()?'<div class=dock>'+['home','members','events','review'].map((x,i)=>ctl(x,['Dashboard','Members','Events','Review'][i],x===(page==='pick'?'events':page)?'current':'')).join('')+'</div>':''}`
 window.scrollTo({top:keep?y:0,behavior:'instant'})
}
const paperTypes={report:'Championship report',registration:'Registration lists',cards:'Chest number cards',call:'Call sheets',judge:'Judge score sheets',results:'Published result sheets',participation:'Participation certificates',winner:'Place certificates',record:'College record certificates',champion:'Champion certificates',leadership:'Leadership certificates',committee:'Committee appreciation'}
const certTypes=Object.keys(paperTypes).slice(6)
const docChoice={type:'report',team:'all',event:'all',bib:'all',one:'',two:''}
const section6=r=>r.thamheediya?'Thamheediya':r.section
const title6=e=>e.name+' / '+e.section
const dates6=s=>s.start+'  –  '+s.end
const officer6=(s,i)=>s.teams[i].name
function documents6(){
 let s=state,c=docChoice,stats=totals5(s),n=Object.keys(stats.results).length,cert=certTypes.includes(c.type)
 let byEvent=['registration','call','judge','results','participation','winner','record'].includes(c.type)
 let byTeam=['registration','cards','participation','winner','record','leadership'].includes(c.type)
 let byStudent=byTeam&&c.type!=='registration'
 let choices=catalog.filter(e=>!['results','participation','winner','record'].includes(c.type)||s.sheets[e.id].live)
 if(!byEvent||!choices.some(e=>e.id===c.event))c.event='all'
 if(!byTeam||+c.team>=s.count)c.team='all'
 let students=s.rows.filter(r=>c.team==='all'||r.team===+c.team)
 if(!byStudent||!students.some(r=>r.bib===c.bib))c.bib='all'
 let docs=plan6(s,c)
 return '<div class=row><h2>Document centre</h2>'+ctl('admin','Back')+'</div><div class="card strip"><small>A4 / Offline PDF</small><h3>'+esc(s.name)+'</h3>'+n+' of 36 events published · '+(isFinal6(stats)?'Final':'Provisional')+'</div><div class="card pad">'+select4('pdf-type','Document',Object.entries(paperTypes).map(([k,v])=>opt(k,v,c.type)))+
 (byTeam?select4('pdf-team','Team',[opt('all','All teams',c.team),...active().map((t,i)=>opt(i,t.name,c.team))]):'')+
 (byStudent?select4('pdf-bib','Recipient',[opt('all','All matching students',c.bib),...students.map(r=>opt(r.bib,r.bib+' · '+r.name,c.bib))]):'')+
 (byEvent?select4('pdf-event','Event',[opt('all','All matching events',c.event),...choices.map(e=>opt(e.id,e.id+' · '+title6(e),c.event))]):'')+
 (cert?'<details><summary>Certificate layout</summary><p>College and championship names come from Setup. Leave names blank for handwritten signatures.</p>'+field('sign1','Committee chair',c.one,'text','maxlength=50')+field('sign2','Sports coordinator',c.two,'text','maxlength=50')+'</details>':'')+
 '<p>'+({report:'Includes standings, champions, individual totals, event winners and records. Provisional until all results and tie decisions are complete.',winner:'One certificate per published place, including shared places and fourth. Team members receive separate certificates.',participation:'One certificate per athlete with at least one published event attended. DNS excludes only that event from the count.',champion:'Available when all events are published and all ties have been decided.',cards:'Four cards per A4 sheet. Print at actual size and cut along the borders.',results:'Only the current published version is included.',judge:'Blank working sheets with signature lines for officials.'}[c.type]||'Generated from the current demo data.')+'</p><div class=filters>'+ctl('makepdf','Download PDF','primary',!docs.length)+ctl('seepdf','Preview PDF','',!docs.length)+'</div><small>'+docs.length+' '+(cert?'certificates':c.type==='cards'?'cards':'sections')+'</small></div>'+
 (docs.length?'<div class="card pad"><h3>Included</h3>'+docs.slice(0,10).map(x=>'<p>'+esc(x.name)+'<span class=dim>'+esc(x.detail)+'</span></p>').join('')+(docs.length>10?'<p>+ '+(docs.length-10)+' more</p>':'')+'</div>':'<p>No eligible entries for this selection.</p>')
}
const isFinal6=a=>Object.keys(a.results).length===catalog.length&&a.awards.every(x=>x.tied.length<=1||x.winners.length)
function plan6(s,c){
 let a=totals5(s),docs=[],type=c.type,selected=r=>(c.team==='all'||r.team===+c.team)&&(c.bib==='all'||r.bib===c.bib)
 const student=(r,title,detail,ref)=>{if(r&&selected(r))docs.push({name:r.name,title,detail,ref:ref+'-'+r.bib,sub:r.bib+'   /   '+officer6(s,r.team)+'   /   '+r.grade,team:r.team})}
 if(type==='report')return [{name:'Championship report',detail:dates6(s)}]
 if(type==='registration'&&c.event!=='all'){
 let e=byId(c.event)
 return s.teams.slice(0,s.count).flatMap((t,i)=>(c.team==='all'||+c.team===i)&&group(s,e,i).length?[{name:t.name+' / '+e.name,detail:s.submitted[i]?'Submitted':'Draft',team:i}]:[])
 }
 if(type==='registration')return s.teams.slice(0,s.count).flatMap((t,i)=>c.team==='all'||+c.team===i?[{name:t.name,detail:s.submitted[i]?'Submitted':'Draft',team:i}]:[])
 if(type==='committee')return people.map(([id,name,role])=>({name,title:'Appreciation',detail:'For service on the championship committee',sub:role,ref:id}))
 if(type==='champion'&&isFinal6(a))for(let x of a.awards)for(let win of x.winners)docs.push({name:win.name,title:(x.winners.length>1?'Joint ':'')+'Champion',detail:x.title+' championship   /   '+x.best+' points',sub:x.title==='Team'?'Team award':win.id,ref:x.title+'-'+win.id})
 if(type==='leadership')for(let [key,id] of Object.entries(s.leaders))student(who(s,id),'Leadership',roles[+key.split('-')[1]],'LEAD')
 if(type==='cards')for(let r of s.rows)if(selected(r))docs.push({...r,detail:r.bib+' / '+s.teams[r.team].name})
 let appearances=new Map()
 for(let e of catalog){
 if(c.event!=='all'&&c.event!==e.id)continue
 let rows=a.results[e.id]
 if(['call','judge'].includes(type)||type==='results'&&rows)docs.push({name:title6(e),detail:e.id+' / '+day(s,e)+' / '+s.times[e.id].time+' IST / '+e.venue,event:e})
 if(!rows)continue
 for(let x of rows)for(let id of x.bibs){
 let r=who(s,id)
 if(type==='participation' && x.status!=='DNS'){
   if(!appearances.has(id)) appearances.set(id,new Set())
   appearances.get(id).add(e.id)
 }
 if(type==='winner'&&x.place&&x.place<=4)student(r,['','First place','Second place','Third place','Fourth place'][x.place],title6(e)+(x.mark?'   /   '+showMark(e,x):''),e.id+'-P'+x.place)
 if(type==='record'&&x.flag)student(r,x.flag,title6(e)+'   /   '+showMark(e,x),e.id+'-REC')
 }
 }
 for(let [id,events] of appearances){const n=events.size;student(who(s,id),'Participation',c.event==='all'?n+' published event'+(n===1?'':'s'):title6(byId(c.event)),'PART-'+c.event)}
 return docs
}
function pdf6(s,c){
 const docs=plan6(s,c),a=totals5(s),type=c.type,land=certTypes.includes(type)
 check(docs.length,'No eligible documents.')
 const pdf=new globalThis.jspdf.jsPDF({orientation:land?'landscape':'portrait',unit:'mm',format:'a4',compress:true,putOnlyUsedFonts:true})
 const ink='#101619',lime='#bcf63b',gray='#465458',pale='#edf1ed',white='#ffffff'
 const rect=(x,y,w,h,color)=>pdf.setFillColor(color).rect(x,y,w,h,'F')
 const text=(v,x,y,size=10,bold=false,col=ink,width=175,align='left')=>{
 let str=String(v??'').replace(/[\r\n\t]/g,' ')
 pdf.setFont('helvetica',bold?'bold':'normal').setFontSize(size)
 if(pdf.getTextWidth(str)>width)pdf.setFontSize(Math.max(6,size*width/pdf.getTextWidth(str)))
 while(str.length&&pdf.getTextWidth(str)>width)str=str.slice(0,-2)+'…'
 pdf.setTextColor(col).text(str,x,y,{align})
 }
 let pageNo=0
 function nameBlock(raw,cx,cy,w,h,max){
 const full=String(raw).replace(/\s+/g,' ').trim()
 pdf.setFont('helvetica','bold')
 for(let size=max;size>=2;size-=.25){
 pdf.setFontSize(size)
 let lines=pdf.splitTextToSize(full,w-2)
 let step=size*.414
 if(lines.length*step>h||lines.some(l=>pdf.getTextWidth(l)>w))continue
 pdf.setTextColor(ink)
 lines.forEach((v,i)=>pdf.text(v,cx,cy+(i-(lines.length-1)/2)*step+size*.12,{align:'center'}))
 return
 }
 throw Error('Name exceeds the printable area. Check the roster before printing.')
 }
 function page(){if(pageNo++)pdf.addPage()}
 function heading(title,detail,draft=false){
 page();rect(0,0,210,37,ink);rect(0,37,210,1.5,lime)
 text('AREVON   /   '+s.name.toUpperCase(),12,10,10,true,lime,138);text('DEMO     /     '+String(pageNo).padStart(2,'0'),198,10,9,true,white,38,'right')
 text(title,12,23,20,true,white,186);text(detail,12,32,10,false,white,186)
 rect(12,280,186,.35,gray);text(s.college||s.name,12,287,9,true,gray,85);text(dates6(s),198,287,9,false,gray,90,'right')
 }
 function table(title,detail,labels,widths,rows,sign=false,height=9,draft=false){
 let per=Math.floor((sign?205:230)/height)
 for(let k=0;k<Math.max(1,rows.length);k+=per){
 heading(title+(k?' / continued':''),detail,draft)
 function line(cells,y,head=false){
 let x=12;cells.forEach((v,i)=>{text(v,x+2,y+height*.62,head?8:9,head||i===0,head?white:ink,widths[i]-4);x+=widths[i]})
 }
 rect(12,45,186,height,gray);line(labels,45,true)
 rows.slice(k,k+per).forEach((cells,j)=>{
 let y=45+height*(j+1)
 if(j%2===0)rect(12,y,186,height,pale)
 line(cells,y);rect(12,y+height-.2,186,.2,'#ccd5d4')})
 if(!rows.length)text('No entries',14,70)
 if(draft){
 pdf.saveGraphicsState();pdf.setGState(new pdf.GState({opacity:.17}))
 pdf.setFont('helvetica','bold').setTextColor('#a12d1b').setFontSize(90).text('DRAFT',62,189,{angle:35})
 pdf.restoreGraphicsState()
 }
 if(sign)for(let i=0;i<2;i++){rect(12+104*i,266,78,.3,ink);text(i?'Committee approval':'Judge / official',12+104*i,272,9,true)}
 }}
 if(land){
 for(let x of docs){
 page();rect(0,0,297,210,ink);rect(8,8,281,194,white);rect(8,8,281,3,lime)
 rect(18,20,39,10,ink);text('AREVON',37.5,27,12,true,lime,31,'center')
 text(s.college||'COLLEGE SPORTS CHAMPIONSHIP',279,26,11,true,gray,200,'right')
 text(s.name.toUpperCase(),148.5,52,24,true,ink,245,'center')
 text('C E R T I F I C A T E    O F    '+(type==='participation'?'P A R T I C I P A T I O N':'R E C O G N I T I O N'),148.5,64,10,true,gray,240,'center')
 nameBlock(x.name,148.5,83,247,28,34)
 text(x.sub,148.5,103,11,false,gray,230,'center')
 rect(88,113,121,15,lime);text(x.title.toUpperCase(),148.5,123,17,true,ink,115,'center')
 text(x.detail,148.5,141,16,true,ink,245,'center');text(dates6(s),148.5,151,11,false,gray,220,'center')
 for(let i=0;i<2;i++){let pos=62+173*i;text(i?c.two:c.one,pos,172,11,true,ink,76,'center');rect(pos-38,175,76,.35,ink);text(i?'Sports coordinator':'Committee chair',pos,181,10,false,gray,76,'center')}
 text('DEMO   /   '+s.start+'-'+x.ref,148.5,194,8,true,gray,238,'center')
 }
 }else if(type==='cards'){
 docs.forEach((r,i)=>{
 if(i%4===0)page()
 let x=8+(i%2)*98,y=10+(Math.floor(i/2)%2)*141
 rect(x,y,96,136,ink);rect(x+1,y+1,94,134,white);rect(x+1,y+1,94,21,ink)
 text(s.name.toUpperCase(),x+48,y+14,15,true,lime,88,'center')
 rect(x+1,y+22,94,4,s.teams[r.team].color)
 text(s.teams[r.team].name,x+48,y+40,17,true,ink,87,'center')
 text(r.bib,x+48,y+79,78,true,ink,89,'center')
 nameBlock(r.name,x+48,y+96,88,23,15)
 text(r.grade+' / '+section6(r),x+48,y+114,11,false,gray,87,'center')
 text('AREVON   /   DEMO',x+48,y+128,9,true,gray,87,'center')})
 }else if(type==='report'){
 let published=catalog.filter(e=>a.results[e.id])
 heading((isFinal6(a)?'Final':'Provisional')+' championship report',dates6(s)+'    /    '+s.rows.length+' athletes    /    '+published.length+' of '+catalog.length+' events published')
 text('TEAM STANDINGS',12,55,12,true)
 a.teams.map((pts,i)=>({pts,i})).sort((x,y)=>y.pts-x.pts).forEach(({pts,i},j)=>{
 let y=62+j*21;text(s.teams[i].name,12,y+5,12,true,ink,130);text(pts+' pts',198,y+5,12,true,ink,40,'right')
 rect(12,y+9,186,5,pale);if(pts)rect(12,y+9,186*pts/Math.max(...a.teams),5,s.teams[i].color)})
 text(isFinal6(a)?'CHAMPIONS':'CURRENT LEADERS',12,161,12,true)
 a.awards.forEach((x,i)=>{let y=176+16*i;text(x.title,12,y,10,true,gray,38);text(x.label,55,y,11,true,ink,113);text(x.best+' pts',198,y,11,true,ink,28,'right')})
 text('Only published results contribute to these totals.',12,255,10,false,gray)
 table('Individual points','Published performances only',['Chest','Athlete','Team','Section','Points'],[24,57,43,40,22],s.rows.slice().sort((x,y)=>a.individual.get(y.bib)-a.individual.get(x.bib)).map(r=>[r.bib,r.name,s.teams[r.team].name,section6(r),a.individual.get(r.bib)]))
 table('Event winners','One row per published winning entry, including shared places',['Event','Section','Winner','Mark','Points'],[47,33,59,28,19],published.flatMap(e=>a.results[e.id].filter(r=>r.place===1).map(r=>[e.name,e.section,name5(s,e,r),showMark(e,r),r.points])))
 table('College records','New or equalled records from published results',['Event','Section','Holder','Mark','Status'],[41,30,54,26,35],published.flatMap(e=>a.results[e.id].filter(r=>r.flag).map(r=>[e.name,e.section,name5(s,e,r),showMark(e,r),r.flag])))
 }else for(let x of docs){
 let e=x.event
 if(type==='registration'){
 table('Registration / '+x.name,x.detail+'   /   One row per entry',['Chest','Athlete','Class','Section','Event','Time'],[20,43,20,30,48,25],s.rows.filter(r=>r.team===x.team).flatMap(r=>{let list=assigned(s,r).filter(v=>c.event==='all'||v.id===c.event);return (list.length?list:c.event==='all'?[null]:[]).map(v=>[r.bib,r.name,r.grade,section6(r),v?v.id+' '+v.name:'Unassigned',v?s.times[v.id].time:''])}),false,9,x.detail==='Draft')
 }else if(type==='results'){
 table('Results / '+x.name,x.detail+'   /   Published   /   Grade '+s.sheets[e.id].live.grade,['Place','Entrant','Team','Performance','Team pts','Indiv. pts'],[15,52,35,41,21,22],a.results[e.id].map(r=>[r.place||'–',name5(s,e,r),s.teams[r.team].name,showMark(e,r)+(r.flag?' / '+r.flag:''),r.points,r.personal]),true,12)
 }else if(type==='call'){
 table('Call sheet / '+x.name,x.detail,['Chest','Participant','Team','Class','Present','Initials'],[21,52,42,25,22,24],s.reg[e.id].map(id=>{let r=who(s,id);return [r.bib,r.name,s.teams[r.team].name,r.grade,'[   ]','________']}),true,11,!s.sheets[e.id].live&&s.teams.slice(0,s.count).some((_,i)=>!s.submitted[i]))
 }else{
 table('Judge sheet / '+x.name,x.detail+'   /   '+(e.measure==='Time'?'MM:SS.hh':e.measure==='None'?'Manual places':e.measure+' in metres'),['Entrant','Team','Mark','Status','Place','Notes'],[54,35,29,23,16,29],entries5(s,e).map(r=>[name5(s,e,r),s.teams[who(s,r.bibs[0]).team].name,'________','______','___','_______']),true,15,!s.sheets[e.id].live&&s.teams.slice(0,s.count).some((_,i)=>!s.submitted[i]))
 }}
 return pdf
}
let lastPDF=''
function issue6(action,c=docChoice){
 const pdf=pdf6(state,c),file='Arevon-'+c.type+'.pdf'
 const blob=new Blob([pdf.output('arraybuffer')],{type:'application/pdf'})
 if(lastPDF){let old=lastPDF;setTimeout(()=>URL.revokeObjectURL(old),120000)}
 const url=lastPDF=URL.createObjectURL(blob)
 const target=get('feedback')
 target.innerHTML='<div class="notice6"><b>PDF ready · '+pdf.getNumberOfPages()+' pages</b><div class=filters><a class="cta primary" id=save6>Download PDF</a><a class=cta target=_blank rel=noopener id=open6>Open PDF ↗</a></div><span class=dim>On Android, open the saved file from Chrome Downloads. If preview is unavailable, use Download PDF.</span></div>'
 let save=get('save6'),open=get('open6')
 save.download=file;save.href=open.href=url
 target.scrollIntoView({block:'center'})
 if(action==='seepdf')open.click();else save.click()
}
function self6(type){return {type,bib:page==='student'?pupil:'all',team:String(team),event:'all',one:'',two:''}}
function personalDocs6(){
 return '<h3>My documents</h3><div class=filters>'+['cards','participation','winner','record','leadership'].filter(type=>plan6(state,self6(type)).length).map(type=>ctl('own-'+type,paperTypes[type]+' ↓')).join('')+'</div>'
}

function body4(){
 if(page==='documents')return documents6()
 let s=state,done=catalog.filter(e=>group(s,e,team).length).length,qty=part().reduce((n,r)=>n+assigned(s,r).length,0),closed=Date.now()>=s.deadline
 if(page==='home')return `<div class="card strip"><small>${roles[role]} · ${esc(s.leaders[team+'-'+role])}</small><h3>${esc(s.teams[team].name)}</h3>${esc(s.name)}<div class=numbers><div><b>${part().length}</b>Athletes</div><div><b>${done}/36</b>Events</div><div><b>${qty}</b>Entries</div></div></div>
 <div class="card pad"><small>Selection deadline</small><h3>${stamp(s.deadline)}</h3><p>All three leaders share one list. Changes after submission return the team to draft.</p>${ctl('events','Select events →','primary')}</div>
 <h3>Clash demonstration</h3><p>Open Chess. Marathon entrants are blocked when the two events overlap. Remove a selected player first to free a place.</p><div class=card>${line4(byId('E33'))}${line4(byId('E32'))}</div><h3>Recent team changes</h3>${s.changes.filter(a=>a[1]===team).slice(0,6).map(a=>'<p>'+esc(a[2]+' · '+a[5]+' '+a[4]+' · '+byId(a[3]).name)+'</p>').join('')||'<p>No edits yet.</p>'}`
 if(page==='members')return '<h2>Team members</h2><input type=search id=lookup placeholder="Search name or chest number" aria-label="Search team"><div class=card id=memberList>'+part().map(r=>ctl('student-'+encodeURIComponent(r.bib),'<div class=grow>'+name4(r)+'<span class=dim>'+esc(r.grade)+' · '+r.section+(r.thamheediya?' + Thamheediya':'')+'</span>'+tags(r)+'</div>›','item')).join('')+'</div>'
 if(page==='student'){
 let r=who(s,pupil);if(!r)return '<p>Import a roster in Setup.</p>'
 let list=assigned(s,r)
 return `<div class="card strip"><small>${esc(r.bib)} · ${esc(s.teams[team].name)}</small><h3>${esc(r.name)}</h3>${esc(r.grade)} · ${r.section}${r.thamheediya?' + Thamheediya':''} · ${status(team)}</div>${tags(r)}${personal5(r)}${personalDocs6()}<h2>My events · ${list.length}</h2><div class=card>${list.map(e=>'<div class=item><div>'+eventName(e)+'<span class=dim>'+time4(e)+' · '+s.times[e.id].duration+' min</span><span class=tag>'+(locked(s,e)?'Published':status(team))+'</span></div></div>').join('')||'<p class=pad>No selections yet.</p>'}</div>${ctl('members','Team members')}</div>`
 }
 if(page==='events')return '<h2>Event selection</h2>'+select4('filter4','Show events',[opt('open','Unpublished',filter),opt('all','All events',filter),opt('frozen','Published · Locked',filter),...cats.map(k=>opt(k,k,filter))])+'<div class=card>'+ (catalog.filter(e=>filter==='all'||(filter==='open'?!locked(s,e):filter==='frozen'?locked(s,e):e.category===filter)).map(e=>line4(e)).join('')||'<p class=pad>No matching events.</p>')+'</div>'
 if(page==='pick'){
 let e=byId(chosen),frozen=locked(s,e),selected=group(s,e,team),full=selected.length>=s.times[e.id].cap
 const player=r=>{
 let on=selected.includes(r),why=frozen?'Published · Locked':closed?'Deadline passed':on?'':obstacle(s,e,r)||(full?'Team capacity reached':'')
 return ctl('toggle-'+encodeURIComponent(r.bib),'<div class=grow>'+name4(r)+'<span class=dim>'+esc(why||(on?'Selected · Tap to remove':'Available'))+'</span></div><span class=tag>'+(on?'✓':why?'—':'+ Add')+'</span>','item'+(on?' selected':''),!!why)
 }
 return `<div class=pinned><div class=row>${ctl('events','← Events')}<b>${exact(e)} selected</b></div><h3>${eventName(e)}</h3></div><p>${time4(e)} · ${s.times[e.id].duration} min</p><p>${frozen?'Published results lock the entire registration list.':closed?'Committee must reopen registration.':'Tap a selected athlete to remove them. Each change saves immediately.'}</p><div class=card>${selected.map(player).join('')}</div><h3>Other team members</h3><div class=card>${part().filter(r=>!selected.includes(r)).sort((a,b)=>Number(!obstacle(s,e,a).startsWith('Time clash'))-Number(!obstacle(s,e,b).startsWith('Time clash'))).map(player).join('')}</div>`
 }
 if(page==='review'){
 let vacancies=catalog.filter(e=>group(s,e,team).length<s.times[e.id].cap)
 return `<h2>Review & submit</h2><div class=filters>${ctl("own-registration","Team registration PDF ↓")}</div><div class="card pad">${qty} entries · ${done} events<p>${vacancies.length?'Open places in '+vacancies.map(e=>eventName(e)).join(', ')+'. Capacities are maximums.':'All places filled.'}</p>${s.submitted[team]?'<p>Submitted by '+esc(s.submitted[team].by)+' · '+stamp(s.submitted[team].at)+'</p>':''}${ctl('submit',closed?'Deadline passed':s.submitted[team]?'Submitted':'Submit team list','primary',closed||!!s.submitted[team]||!qty)}</div><div class=card>${catalog.map(e=>line4(e,true)).join('')}</div>`
 }
 return page==='admin'?admin4():resultPage()
}
function admin4(){
 let s=state,e=byId(editId),frozen=locked(s,e),tm=s.times[editId]
 return `<h2>Committee</h2><div class="card pad"><small>Paperwork & certificates</small><h3>A4 documents</h3>${ctl('documents','Document centre →','primary')}</div><div class="card strip"><small>Result management</small><h3>${Object.keys(totals5(s).results).length} published</h3><p style="color:white">${tally5(s,totals5(s))}</p>${ctl('centre','Manage results →','primary')}</div><div class=filters>${ctl('setup','Setup wizard ↗')}${ctl('home','Leader view')}</div>
 <div class="card pad"><small>Team submissions</small>${active().map((t,i)=>ctl('inspect-'+i,'<span class=grow>'+esc(t.name)+'</span>'+status(i)+' ›','item')).join('')}
 ${viewTeam>=0&&viewTeam<s.count?'<h3>'+esc(s.teams[viewTeam].name)+'</h3>'+catalog.map(x=>'<p>'+eventName(x)+' · '+group(s,x,viewTeam).map(r=>esc(r.bib)).join(', ')+'</p>').join(''):''}</div>
 <div class="card pad"><h3>Registration deadline</h3><p>${clock4()} · ${stamp(s.deadline)}</p>${field('until','Deadline in India', '','datetime-local').replace('value=""','value="'+new Date(s.deadline+19800000).toISOString().slice(0,16)+'"')}<div class=filters>${ctl('deadline','Save deadline','primary')}${ctl('expire','Simulate expiry')}${ctl('reopen','Reopen for 7 days')}</div></div>
 <details class="card pad" id=rules4><summary>Limits & event settings</summary><div class=pair>${cats.map((k,i)=>field('max'+i,k,s.limits[k],'number','min=1 max=36')).join('')}</div>${ctl('limits','Save limits')}<p>Only the event category counts toward limits. The General section controls eligibility only.</p>${select4('event4','Event',catalog.map(x=>opt(x.id,x.id+' · '+x.name+' · '+x.section,editId)))}
 ${frozen?'<p>Published · Settings locked</p>':field('at4','Start time (IST)',tm.time,'time')+field('duration4','Duration in minutes',tm.duration,'number')+field('cap4','Players per team',tm.cap,'number')+ctl('settings','Save event settings')}</details>
 <div class="card pad"><h3>Backup & restore</h3><p>Includes student names and the complete local setup. Keep the downloaded JSON file private.</p>${ctl('backup','Download backup')}<label class=file4>Check a backup before restoring<input type=file id=restore accept=".json,application/json"></label><div id=restoreNote role=status></div></div>
 ${ctl('reset4','Reset demo','danger')}`
}
function validateBackup(s){
 const test=x=>check(x,'Invalid or inconsistent backup. No changes saved.'),str=x=>typeof x==='string'&&x.length<=500,integer=(x,min,max)=>Number.isInteger(x)&&x>=min&&x<=max
 test(s&&integer(s.count,2,4)&&str(s.name)&&s.name&&str(s.college)&&integer(s.step,0,5)&&typeof s.locked==='boolean'&&(s.pending===null||integer(s.pending,0,3))&&(!s.locked||s.pending===null)&&(!(s.locked||s.pending!==null)||s.step===5))
 for(let date of [s.start,s.end])test(/^\d{4}-\d\d-\d\d$/.test(date)&&new Date(date).toISOString().startsWith(date))
 test(s.start<=s.end&&Array.isArray(s.teams)&&s.teams.length===4&&s.teams.every(t=>str(t.name)&&t.name.trim()&&/^#[\da-f]{6}$/i.test(t.color))&&new Set(s.teams.slice(0,s.count).map(t=>key(t.name))).size===s.count)
 test(Array.isArray(s.rows)&&s.rows.length<=5000&&Array.isArray(s.reserved)&&s.reserved.every(str)&&Array.isArray(s.log)&&s.log.every(str)&&s.leaders&&Array.isArray(s.changes)&&s.changes.every(a=>Array.isArray(a)&&a.length===6&&byId(a[3])&&str(a[2])&&str(a[4])&&str(a[5])))
 test(s.rows.every(r=>str(r.bib)&&r.bib.trim()&&s.reserved.includes(r.bib)&&str(r.name)&&r.name&&str(r.grade)&&integer(r.team,0,s.count-1)&&['Junior','Senior'].includes(r.section)&&typeof r.thamheediya==='boolean'&&(!r.thamheediya||r.section==='Junior'))&&new Set(s.rows.map(r=>key(r.bib))).size===s.rows.length)
 test(s.times&&s.reg&&Object.keys(s.reg).length===catalog.length&&s.limits&&cats.every(k=>integer(s.limits[k],1,36))&&integer(s.deadline,0,253402280000000)&&Array.isArray(s.submitted)&&s.submitted.length===4)
 const demo=matches(s)
 for(let e of catalog){
 let tm=s.times[e.id],ids=s.reg[e.id]
 test(tm&&typeof tm.time==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(tm.time)&&integer(tm.duration,1,1440-mins(tm.time))&&integer(tm.cap,1,500)&&Array.isArray(ids)&&ids.length<=s.rows.length&&new Set(ids).size===ids.length&&ids.every(id=>who(s,id)))
 if(!s.sheets&&demo&&e.published)test(JSON.stringify(ids)===JSON.stringify(originalEntries[e.id])&&tm.cap===e.capacity&&tm.time===e.time&&tm.duration===20)
 }
 for(let i=0;i<s.count;i++){
 let leads=roles.map((_,j)=>s.leaders[i+'-'+j]).filter(Boolean)
 test(new Set(leads).size===leads.length&&leads.every(id=>who(s,id)?.team===i)&&(s.step!==5||leads.length===3))
 let sub=s.submitted[i];test(sub===null||integer(sub.at,1,253402280000000)&&leads.includes(sub.by))
 validPicks(s,i)
 }
}
async function digest(s){let bytes=new TextEncoder().encode(JSON.stringify(s));if(!globalThis.crypto?.subtle)return null
 return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),x=>x.toString(16).padStart(2,'0')).join('')}
async function backup(){
 let snapshot=clone(state),json=JSON.stringify({type:'Arevon-6',data:snapshot,checksum:await digest(snapshot)})
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([json],{type:'application/json'}));a.download='Arevon-Phase6-'+Date.now()+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
async function restore4(f){
 try{
 check(f&&f.size<=5000000,'Choose a backup under 5 MB.')
 let packet=JSON.parse(await f.text());check(['Arevon-4','Arevon-5','Arevon-6'].includes(packet?.type)&&Object.hasOwn(packet,'checksum'),'Choose a Phase 4, 5 or 6 backup.')
 let s=packet.data;validateBackup(s)
 if(packet.checksum!==null)check(packet.checksum===await digest(s),'Backup checksum mismatch.')
 if(packet.type==='Arevon-4')preserve5(s);else verifyResults5(s)
 if(!confirm((packet.type==='Arevon-4'?'Existing results and published lineups will be kept. ':'This replaces results and history. ')+'Restore '+s.name+' with '+s.rows.length+' students and '+Object.values(s.reg).flat().length+' entries? This overwrites the current local setup and registrations.'))return
 await save4(s,'admin','Backup restored.')
 }catch(e){if(get('restoreNote'))get('restoreNote').textContent='Restore cancelled. '+e.message}
}
async function save4(s,next,msg,keep=false){
 await store.save(s);state=s;go(next,msg,keep)
}
hub.oninput=e=>{if(e.target.id==='sign1')docChoice.one=e.target.value;if(e.target.id==='sign2')docChoice.two=e.target.value;if(e.target.id==='lookup')for(let node of get('memberList').children)node.hidden=!key(node.textContent).includes(key(e.target.value))}
hub.onchange=async ev=>{
 let {id,value,files}=ev.target
 if(id.startsWith('pdf-')){docChoice[id.slice(4)]=value;go('documents','',true);return}
 if(id==='judge5')actor=+value
 if(id==='filter5'){view5=value;go('centre')}
 if(id.startsWith('status5_')){
 let n=id.split('_')[1]
 for(let prefix of ['mark5_','place5_']){let input=get(prefix+n);if(input){input.disabled=value!=='OK';if(input.disabled)input.value=''}}
 }
 if(id==='individual5')get('individualBox').hidden=!ev.target.checked
 if(id==='custom5')get('customBox').hidden=!ev.target.checked
 if(id==='grade5'){try{capture5();draft5.points=[...state.grades[value]];draft5.individual=event5().type!=='Team'&&value!=='D';draft5.custom=null;go('editor','Grade applied to editor only.',true)}catch(e){ev.target.value=draft5.grade;get('feedback').textContent=e.message}}
 if(id==='mode')go(value==='leader'?'home':value)
 if(id==='club'){team=+value;go(page)}
 if(id==='position'){role=+value;go(page,'',true)}
 if(id==='pupil'){pupil=value;go('student')}
 if(id==='filter4'){filter=value;go('events')}
 if(id==='event4'){editId=value;go('admin','',true);get('rules4').open=true}
 if(id==='restore'&&files.length){let file=files[0];ev.target.value='';await restore4(file)}
}
hub.onclick=async ev=>{
 let b=ev.target.closest('[data-act]');if(!b||b.disabled||busy)return
 const act=b.dataset.act,x=act.slice(act.indexOf('-')+1),s=clone(state)
 busy=true
 try{
 if(act.startsWith('own-'))return issue6('makepdf',self6(x))
 if(act==='makepdf'||act==='seepdf')return issue6(act)
 if(['editor','batch','centre','awards','grading'].includes(page)&&act!=='public')return await resultAction(act,s,x)
 if(act.startsWith('event-')){chosen=x;return go('pick')}
 if(act.startsWith('student-')){pupil=decodeURIComponent(x);return go('student')}
 if(act.startsWith('inspect-')){viewTeam=viewTeam===+x?-1:+x;return go('admin','',true)}
 if(act.startsWith('toggle-')){
 let id=decodeURIComponent(x);alter(s,team,role,byId(chosen),id);await save4(s,'pick','Saved · '+id+' · Team draft',true);return
 }
 if(act==='submit'){
 check(allowed(s,team,role)&&Date.now()<s.deadline,'Submission unavailable.');validPicks(s,team)
 s.submitted[team]={by:s.leaders[team+'-'+role],at:Date.now()};await save4(s,'review','Team list submitted.');return
 }
 if(act==='backup')return await backup()
 if(act==='reset4'){if(confirm('Restore the workbook roster and all 288 preloaded registrations? This clears local changes.')){team=role=actor=0;actor=1;viewTeam=-1;filter='open';await save4(fresh(),'home','Demo restored.')}return}
 if(['deadline','expire','reopen'].includes(act)){
 s.deadline=act==='expire'?Date.now()-1000:act==='reopen'?Date.now()+604800000:Date.parse(get('until').value+':00+05:30')
 check(Number.isFinite(s.deadline),'Choose a valid deadline.');await save4(s,'admin','Deadline updated.');return
 }
 if(['settings','limits'].includes(act)){
 if(act==='settings'){check(!locked(s,byId(editId)),'Published event locked.');s.times[editId]={time:get('at4').value,duration:+get('duration4').value,cap:+get('cap4').value}}
 else cats.forEach((k,i)=>s.limits[k]=+get('max'+i).value)
 validateBackup(s);await save4(s,'admin','Settings saved.');return
 }
 go(act)
 }catch(err){get('feedback').textContent=err.message;get('feedback').scrollIntoView({block:'center'})}finally{busy=false}
}
setInterval(()=>{if(!hub.hidden&&get('remain')){let n=get('remain'),v=clock4();if(v==='Registration closed'&&n.textContent!==v)go(page,'Registration deadline passed.',true);else n.textContent=v}},1000)

const book5={"E01": {"status": "Published", "rows": [["A126", 1250, 1], ["C122", 1256, 2], ["C126", 1369, 3], ["A118", 1375, null], ["B129", 1381, null], ["B122", 1431, null]]}, "E02": {"status": "Published", "rows": [["C110", 2613, 1], ["C108", 2730, 2], ["A104", 2730, 2], ["B114", 2847, null], ["B104", 2938, null], ["A127", 2951, null]]}, "E03": {"status": "Published", "rows": [["C124", 6090, 1], ["A116", 6120, 2], ["A114", 6150, 3], ["B124", 6330, null], ["C127", 6600, null], ["B108", 6750, null]]}, "E04": {"status": "Published", "rows": [["A120", 15080, 1], ["B126", 15152, 2], ["A108", 15225, 3], ["C129", 15805, null], ["B120", 16240, null], ["C118", 16312, null]]}, "E05": {"status": "Published", "rows": [["A131", 916, 1], ["C128", 904, 2], ["B116", 876, 3], ["C114", 872, null], ["A110", 836, null], ["B130", 816, null]]}, "E06": {"status": "Published", "rows": [["A128", 506, 1], ["B112", 504, 2], ["C112", 493, 3], ["C130", 482, null], ["A130", 470, null], ["B132", 466, null]]}, "E07": {"status": "Published", "rows": [["C104", 158, 1], ["B102", 157, 2], ["A102", 153, 3], ["B131", 149, null], ["A129", 143, null], ["C120", 141, null]]}, "E08": {"status": "Published", "rows": [["2", 5625, 1], ["0", 5675, 2], ["1", 5700, 3]]}, "E09": {"status": "Published", "rows": [["A105", 1262, 1], ["C121", 1319, 2], ["B103", 1344, 3], ["B125", 1356, null], ["A113", 1412, null], ["C109", 1425, null]]}, "E10": {"status": "Published", "rows": [["B121", 2678, 1], ["A125", 2704, 2], ["C101", 2756, 3], ["C119", 2782, null], ["A117", 2873, null], ["B111", 2886, null]]}, "E11": {"status": "Published", "rows": [["B119", 6060, 1], ["C117", 6210, 2], ["A115", 6330, 3], ["B117", 6510, null], ["A101", 6720, null], ["C107", 6750, null]]}, "E12": {"status": "Published", "rows": [["A121", 14935, 1], ["A109", 15588, 2], ["C103", 15660, 3], ["B101", 15805, null], ["C105", 16312, null], ["B113", 16385, null]]}, "E13": {"status": "Published", "rows": [["C113", 916, 1], ["B105", 912, 2], ["B115", 896, 3], ["C111", 872, null], ["A119", 848, null], ["A123", 844, null]]}, "E14": {"status": "Published", "rows": [["B123", 515, 1], ["B107", 511, 2], ["A111", 495, 3], ["C125", 482, null], ["A103", 475, null], ["C123", 457, null]]}, "E15": {"status": "Published", "rows": [["C115", 153, 1], ["C107", 151, 2], ["B117", 148, 3], ["B109", 146, null], ["A125", 142, null], ["A107", 140, null]]}, "E16": {"status": "Published", "rows": [["1", 5375, 1], ["2", 5450, 2], ["0", 5675, 3]]}, "E17": {"status": "Published", "rows": [["A131", 812, 1], ["B132", 852, 2], ["B131", 856, 3], ["A132", 872, null], ["C131", 876, null], ["C132", 896, null]]}, "E18": {"status": "Published", "rows": [["C128", 180, 1], ["B129", 170, 2], ["C132", 164, 3], ["A129", 162, null], ["B127", 161, null], ["A127", 160, null]]}, "E19": {"status": "Published", "rows": [["C130", 2838, 1], ["A130", 2775, 2], ["A128", 2750, 3], ["B128", 2738, null], ["B130", 2650, null], ["C129", 2537, null]]}, "E20": {"status": "Published", "rows": [["A118", null, 1], ["C110", null, 2], ["B116", null, 3], ["C114", null, null], ["B110", null, null], ["A106", null, null]]}, "E21": {"status": "Published", "rows": [["B112", null, 1], ["A116", null, 2], ["C106", null, 3], ["B124", null, null], ["A122", null, null], ["C102", null, null]]}, "E22": {"status": "Published", "rows": [["B102", null, 1], ["A124", null, 2], ["C124", null, 3], ["C122", null, null], ["B118", null, null], ["A106", null, null]]}, "E23": {"status": "Published", "rows": [["B114", null, 1], ["C120", null, 2], ["C126", null, 3], ["B110", null, null], ["A114", null, null], ["A120", null, null]]}, "E24": {"status": "Published", "rows": [["B119", null, 1], ["B105", null, 2], ["A109", null, 3], ["C109", null, null], ["A101", null, null], ["C115", null, null]]}, "E25": {"status": "Held", "rows": [["B121", null, 1], ["C121", null, 2], ["B107", null, 3], ["A113", null, null], ["C103", null, null], ["A103", null, null]]}, "E26": {"status": "Held", "rows": [["C123", null, 1], ["A117", null, 2], ["C101", null, 3], ["B109", null, null], ["B125", null, null], ["A121", null, null]]}, "E27": {"status": "Held", "rows": [["A119", null, 1], ["C113", null, 2], ["A105", null, 3], ["C117", null, null], ["B111", null, null], ["B101", null, null]]}, "E28": {"status": "Held", "rows": [["2", null, 1], ["1", null, 2], ["0", null, 3]]}, "E29": {"status": "Held", "rows": [["0", null, 1], ["2", null, 2], ["1", null, 3]]}, "E30": {"status": "Held", "rows": [["2", null, 1], ["1", null, 2], ["0", null, 3]]}, "E31": {"status": "Draft", "rows": [["1", null, 1], ["2", null, 2], ["0", null, 3]]}, "E32": {"status": "Draft", "rows": [["A122", 90450, 1], ["C112", 90900, 2], ["B101", 92250, 3], ["B125", 93150, null], ["A107", 101250, null], ["C127", 101700, null]]}, "E33": {"status": "Draft", "rows": [["C130", null, 1], ["A129", null, 2], ["B102", null, 3], ["A118", null, null], ["B114", null, null], ["C117", null, null]]}, "E34": {"status": "Draft", "rows": [["C119", null, 1], ["B129", null, 2], ["A111", null, 3], ["C121", null, null], ["A104", null, null], ["B107", null, null]]}, "E35": {"status": "Draft", "rows": [["C102", null, 1], ["C114", null, 2], ["A110", null, 3], ["B112", null, null], ["A114", null, null], ["B118", null, null]]}, "E36": {"status": "Draft", "rows": [["B117", null, 1], ["A121", null, 2], ["C103", null, 3], ["C107", null, null], ["B116", null, null], ["A126", null, null]]}},defaults5={"A": [12, 8, 4, 0], "B": [8, 4, 2, 0], "C": [6, 4, 2, 0], "D": [20, 15, 10, 0]},nonfinish=['DNS','DNF','DQ'],equal5=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
const entries5=(s,e,ids=s.reg[e.id])=>e.type==='Team'?Array.from({length:s.count},(_,i)=>({id:String(i),bibs:ids.filter(b=>who(s,b)?.team===i)})).filter(r=>r.bibs.length):ids.map(id=>({id,bibs:[id]}))
const config5=(s,e)=>({grade:e.grade,points:[...s.grades[e.grade]],individual:e.type!=='Team'&&e.grade!=='D',custom:null})
function init5(s){
 s.grades=clone(defaults5);s.decisions={};s.sheets={};s.audit=[]
 let use=matches(s)
 for(let e of catalog){
 let source=book5[e.id],stage=use?source.status:'Draft'
 let rows=entries5(s,e,use?originalEntries[e.id]:s.reg[e.id]).map(r=>{
 let a=use&&source.rows.find(x=>x[0]===r.id)
 return {...r,mark:a?a[1]:null,place:a?a[2]:null,status:'OK'}})
 let entry={rows,...config5(s,e),legacy:use&&stage==='Published',at:0}
 s.sheets[e.id]={live:stage==='Published'?entry:null,work:stage==='Published'?null:entry,stage,confirmed:stage==='Held'&&rows.every(r=>r.place),reason:'',changed:false,history:[]}
 }
 sync5(s);return s
}
function sync5(s){
 for(let e of catalog){
 let sh=s.sheets[e.id],incoming=entries5(s,e),before=(sh.live||sh.work).rows
 const match=r=>before.find(x=>x.id===r.id&&equal5(r.bibs,x.bibs))
 if(incoming.length===before.length&&incoming.every(match))continue
 check(!sh.live,e.id+' has published results. Keep its registered entrants or withdraw the result first.')
 sh.work.rows=incoming.map(r=>match(r)||{...r,status:'OK',place:null,mark:null})
 sh.stage='Draft';sh.confirmed=false;sh.changed=true
 }
}
function readMark(e,raw){
 let v=raw.trim().replace(',','.')
 if(!v)return null
 let time=e.measure==='Time',m=time&&v.match(/^(\d{1,4}):([0-5]?\d)(?:\.(\d{1,2}))?$/)
 if(m)return +m[1]*6000+ +m[2]*100+Number((m[3]||'').padEnd(2,'0'))
 check(/^\d{1,6}(\.\d{1,2})?$/.test(v),'Use '+(time?'MM:SS.hh or seconds':'metres')+' with up to two decimal places.')
 return Math.round(Number(v)*100)
}
const fmt5=(e,v)=>v==null?'':e.measure==='Time'?[Math.floor(v/6000),Math.floor(v/100)%60,v%100].map(x=>String(x).padStart(2,'0')).join(':').replace(/:(\d\d)$/,'.$1'):(v/100).toFixed(2)
function suggest5(e,a){
 let valid=a.rows.filter(r=>r.status==='OK'&&r.mark>0)
 let ranks=[...new Set(valid.map(r=>r.mark))].sort((a,b)=>e.measure==='Time'?a-b:b-a)
 a.rows.forEach(r=>r.place=valid.includes(r)?ranks.indexOf(r.mark)+1:null)
}
const name5=(s,e,r)=>e.type==='Team'?s.teams[+r.id].name:r.id+' · '+who(s,r.id).name
const goodPoints=x=>Array.isArray(x)&&x.length===4&&x.every(n=>Number.isInteger(n)&&n>=0&&n<=9999)
function validate5(s,e,a,strict=true){
 check(a&&Array.isArray(a.rows)&&Object.hasOwn(s.grades,a.grade)&&goodPoints(a.points)&&typeof a.individual==='boolean'&&(a.custom===null||goodPoints(a.custom)),'Invalid scoring settings.')
 let expected=entries5(s,e)
 check(equal5(expected,a.rows.map(({id,bibs})=>({id,bibs}))),'Registration changed. Review the updated sheet.')
 if(strict)check(expected.length,'No entrants are registered.')
 let places=new Set()
 for(let r of a.rows){
 if(nonfinish.includes(r.status)){check(r.mark===null&&r.place===null,'Invalid status cannot have a place or performance.');continue}
 check(r.status==='OK','Choose a valid status.')
 let label=name5(s,e,r)
 check(r.mark===null||Number.isSafeInteger(r.mark)&&r.mark>=0,'Invalid performance.')
 if(strict&&e.measure!=='None')check(r.mark>0,label+' needs a performance or DNS, DNF or DQ.')
 if(strict||r.place!==null)check(Number.isInteger(r.place)&&r.place>=1&&r.place<=expected.length,label+' needs a place or DNS, DNF or DQ.')
 if(r.place)places.add(r.place)
 }
 if(strict)for(let i=1;i<=Math.max(0,...places);i++)check(places.has(i),'Missing place '+i+'. Shared places do not skip the next place.')
}
function counted5(s,e,a){
 let rows=a.rows.map(r=>{
 let ok=r.status==='OK',team=who(s,r.bibs[0]).team,points=ok?a.points[r.place-1]||0:0
 return {...r,team,points,personal:ok&&a.individual?(a.custom||a.points)[r.place-1]||0:0,mark:ok?r.mark:null,place:ok?r.place:null}
 }).sort((x,y)=>(x.place||9999)-(y.place||9999))
 let base=e.record==null?null:Math.round(e.record*100),marks=rows.filter(r=>r.mark>0).map(r=>r.mark)
 if(base!==null&&marks.length){
 let best=e.measure==='Time'?Math.min(...marks,base):Math.max(...marks,base)
 rows.forEach(r=>{if(r.mark===best)r.flag=best===base?'Record equalled':'New record'})
 }
 return rows
}
function totals5(s){
 let teams=s.teams.slice(0,s.count).map(()=>0),individual=new Map(s.rows.map(r=>[r.bib,0])),results={},awards=[]
 for(let e of catalog){
 let a=s.sheets[e.id].live;if(!a)continue
 let rows=results[e.id]=counted5(s,e,a)
 for(let r of rows){teams[r.team]+=r.points;for(let b of r.bibs)individual.set(b,individual.get(b)+r.personal)}
 }
 for(let title of ['Team','Junior','Senior','Thamheediya']){
 let items=title==='Team'?teams.map((pts,i)=>({id:String(i),name:s.teams[i].name,pts})):s.rows.filter(r=>title==='Thamheediya'?r.thamheediya:r.section===title&&!r.thamheediya).map(r=>({id:r.bib,name:r.name,pts:individual.get(r.bib)}))
 let best=Math.max(0,...items.map(x=>x.pts)),tied=items.filter(x=>best>0&&x.pts===best),decision=s.decisions[title]
 let winners=tied.length>1?tied.filter(x=>decision?.includes(x.id)):tied
 awards.push({title,best,tied,winners,label:winners.map(x=>x.name).join(' & ')||(tied.length?'Tie · Awaiting committee':'Awaiting scores')})
 }
 return {teams,individual,results,awards}
}
function retainDecisions(s,prior){
 for(let award of totals5(s).awards){
 let before=prior.find(x=>x.title===award.title)
 if(!equal5(before.tied,award.tied))delete s.decisions[award.title]
 }
}
function publish5(s,ids){
 const prior=totals5(s).awards
 check(ids.length,'Select at least one confirmed sheet.')
 for(let id of ids){
 let sh=s.sheets[id];check(sh?.work&&sh.confirmed,id+' needs committee confirmation.')
 validate5(s,byId(id),sh.work)
 check(!sh.live||sh.reason.trim(),id+' requires a correction reason.')
 }
 for(let id of ids){
 let sh=s.sheets[id],at=Date.now(),version={...clone(sh.work),at,legacy:false}
 sh.history.push({at,by:officer(actor),action:sh.live?'Corrected':'Published',reason:sh.reason,old:sh.live,next:version})
 Object.assign(sh,{live:version,work:null,stage:'Published',changed:false,confirmed:false,reason:''})
 }
 retainDecisions(s,prior)
}
function withdraw5(s,id,reason){
 const prior=totals5(s).awards
 let sh=s.sheets[id];check(sh.live&&reason.trim(),'Enter a withdrawal reason.')
 sh.history.push({at:Date.now(),by:officer(actor),action:'Withdrawn',reason,old:sh.live,next:null})
 Object.assign(sh,{work:sh.work||clone(sh.live),stage:'Draft',live:null,confirmed:false,reason:''})
 retainDecisions(s,prior)
}
function verifyResults5(s){
 check(s.grades&&s.sheets&&s.decisions&&Array.isArray(s.audit)&&Object.values(s.grades).every(goodPoints),'Invalid result settings.')
 for(let e of catalog){
 let sh=s.sheets[e.id]
 check(sh&&['Draft','Held','Published'].includes(sh.stage)&&Array.isArray(sh.history)&&typeof sh.reason==='string','Invalid result sheet.')
 check(sh.stage==='Published'?sh.live&&!sh.work:!!sh.work,'Invalid publication state.')
 if(sh.live){
 if(sh.live.legacy){let ref=book5[e.id];check(matches(s)&&ref.status==='Published'&&sh.live.grade===e.grade&&equal5(sh.live.points,defaults5[e.grade])&&sh.live.individual===(e.type!=='Team'&&e.grade!=='D')&&sh.live.custom===null&&sh.live.rows.every(r=>r.status==='OK'&&ref.rows.some(x=>equal5(x,[r.id,r.mark,r.place]))),'Invalid workbook result.')}
 validate5(s,e,sh.live,!sh.live.legacy)}
 if(sh.work)validate5(s,e,sh.work,sh.confirmed)
 }
}
function preserve5(s){
 if(!state.sheets)return init5(s)
 for(let p of ['sheets','decisions','grades','audit'])s[p]=clone(state[p])
 for(let e of catalog){
 let sh=s.sheets[e.id]
 if(sh.live){
 for(let id of state.reg[e.id]){let r=who(s,id),old=who(state,id);check(r&&r.team===old.team&&r.name===old.name,'Incompatible roster for published '+e.name+'. Your results were kept.')}
 s.reg[e.id]=clone(state.reg[e.id]);s.times[e.id]=clone(state.times[e.id])
 }}
 sync5(s);validateBackup(s);verifyResults5(s)
}

for(const e of catalog)Object.assign(e,{"E01": {"grade": "A", "measure": "Time", "record": 12.38}, "E02": {"grade": "A", "measure": "Time", "record": 25.74}, "E03": {"grade": "A", "measure": "Time", "record": 59.4}, "E04": {"grade": "A", "measure": "Time", "record": 143.55}, "E05": {"grade": "A", "measure": "Distance", "record": 8.32}, "E06": {"grade": "A", "measure": "Distance", "record": 4.68}, "E07": {"grade": "A", "measure": "Height", "record": 1.46}, "E08": {"grade": "D", "measure": "Time", "record": 49.5}, "E09": {"grade": "A", "measure": "Time", "record": 12.38}, "E10": {"grade": "A", "measure": "Time", "record": 25.74}, "E11": {"grade": "A", "measure": "Time", "record": 59.4}, "E12": {"grade": "A", "measure": "Time", "record": 143.55}, "E13": {"grade": "A", "measure": "Distance", "record": 8.32}, "E14": {"grade": "A", "measure": "Distance", "record": 4.68}, "E15": {"grade": "A", "measure": "Height", "record": 1.46}, "E16": {"grade": "D", "measure": "Time", "record": 49.5}, "E17": {"grade": "A", "measure": "Time", "record": 7.92}, "E18": {"grade": "C", "measure": "Distance", "record": 1.66}, "E19": {"grade": "C", "measure": "Distance", "record": 26}, "E20": {"grade": "C", "measure": "None", "record": null}, "E21": {"grade": "C", "measure": "None", "record": null}, "E22": {"grade": "C", "measure": "None", "record": null}, "E23": {"grade": "C", "measure": "None", "record": null}, "E24": {"grade": "C", "measure": "None", "record": null}, "E25": {"grade": "C", "measure": "None", "record": null}, "E26": {"grade": "C", "measure": "None", "record": null}, "E27": {"grade": "C", "measure": "None", "record": null}, "E28": {"grade": "D", "measure": "None", "record": null}, "E29": {"grade": "D", "measure": "None", "record": null}, "E30": {"grade": "D", "measure": "None", "record": null}, "E31": {"grade": "D", "measure": "None", "record": null}, "E32": {"grade": "A", "measure": "Time", "record": 891}, "E33": {"grade": "B", "measure": "None", "record": null}, "E34": {"grade": "B", "measure": "None", "record": null}, "E35": {"grade": "C", "measure": "None", "record": null}, "E36": {"grade": "C", "measure": "None", "record": null}}[e.id])
let resultId='E25',view5='All',draft5=null,why5='',edited5=false
const event5=()=>byId(resultId),sheet5=()=>state.sheets[resultId]
const points5=(id,values)=>'<div class=scoregrid>'+values.map((v,j)=>field(id+j,['1st','2nd','3rd','4th'][j],v,'number','min=0 max=9999')).join('')+'</div>'
const pickPoints=id=>[0,1,2,3].map(i=>{let v=get(id+i).value;check(v!==''&&Number.isInteger(+v)&&+v>=0&&+v<=9999,'Enter four whole point values from 0 to 9999.');return +v})
const showMark=(e,r)=>r.status!=='OK'?r.status:fmt5(e,r.mark)+(r.mark!==null&&e.measure!=='Time'?' m':'')
const signed5=s=>s.live&&s.work?'Correction · '+s.stage:s.stage
const tally5=(s,a)=>s.teams.slice(0,s.count).map((t,i)=>esc(t.name)+' '+a.teams[i]).join(' · ')
function resultNav(){
 return '<div class=filters>'+[['centre','Results'],['batch','Publish'],['awards','Champions'],['grading','Grades']].map(([x,label])=>ctl(x,label,page===x?'primary':'')).join('')+'</div>'
}
function centre5(){
 let s=state,stats=totals5(s)
 return `<div class="card strip"><small>Published standings</small><h3>${Object.keys(stats.results).length} / 36 events</h3>${tally5(s,stats)}</div>`+select4('filter5','Result sheets',['All','Draft','Held','Published'].map(x=>opt(x,x,view5)))+'<div class=card>'+catalog.filter(e=>view5==='All'||s.sheets[e.id].stage===view5||view5==='Published'&&s.sheets[e.id].live).map(e=>{
 let sh=s.sheets[e.id];return ctl('sheet-'+e.id,`<div class=grow>${e.id} · ${eventName(e)}<span class=dim>${e.type} · ${s.reg[e.id].length} registered</span><span class=tag>${signed5(sh)}${sh.changed?' · Roster changed':sh.confirmed?' · Confirmed':''}</span></div>›`,'item')
 }).join('')+'</div>'
}
function summary5(e,a){
 return '<p>Grade '+esc(a.grade)+' · '+a.points.join(' / ')+' · '+(a.individual?'Individual '+(a.custom||a.points).join(' / '):'Team points only')+'</p>'+counted5(state,e,a).map(r=>'<div class=item><span class=rank>'+(r.place||'–')+'</span><span class=grow>'+esc(name5(state,e,r))+'<span class=dim>'+esc(showMark(e,r))+' '+(r.flag||'')+'</span></span>+'+r.points+'</div>').join('')
}
function editor5(){
 let e=event5(),sh=sheet5(),a=draft5
 let html='<small class=label>'+e.id+' · '+signed5(sh)+'</small><h2>'+eventName(e)+'</h2><p>'+time4(e)+' · '+e.measure+'</p>'
 if(sh.changed)html+='<p class=warning>Registration changed. Review the updated entrants and confirm all places again.</p>'
 if(sh.live)html+='<details class="card pad" '+(!a?'open':'')+'><summary>Published result</summary>'+summary5(e,sh.live)+'</details>'
 if(!a)html+=ctl('correct','Start correction','primary')
 else{
 let measured=e.measure!=='None',exception=e.type==='Team'||a.grade==='D'
 html+='<div class="card pad">'+select4('grade5','Event grade',Object.keys(state.grades).map(k=>opt(k,k,a.grade)))+points5('pt',a.points)+ctl('applygrade','Use current grade values')
 if(exception)html+='<label class=check5><input type=checkbox id=individual5 '+(a.individual?'checked':'')+'> Count for each registered player</label><div id=individualBox '+(!a.individual?'hidden':'')+'><label class=check5><input id=custom5 type=checkbox '+(a.custom?'checked':'')+'> Custom individual points</label><div id=customBox '+(!a.custom?'hidden':'')+'>'+points5('ip',a.custom||a.points)+'</div><p>Each registered player gets full place points unless custom values are enabled.</p></div>'
 html+='</div>'
 if(sh.live)html+='<p>Published points stay unchanged until you release this correction.</p>'+field('reason5','Correction reason',why5,'text','maxlength=240')
 html+='<p>Give every finisher a place. Shared places earn full points. Use consecutive places, including 4th and lower. DNS, DNF and DQ earn zero.</p>'
 if(measured)html+=ctl('suggest','Suggest places from performances','primary')
 html+='<div id=entries5>'+a.rows.map((r,i)=>{
 let out=r.status!=='OK'
 return `<div class="card pad"><b>${esc(name5(state,e,r))}</b><span class=dim>${e.type==='Team'?r.bibs.map(esc).join(' · '):esc(state.teams[who(state,r.id).team].name)}</span><div class=pair>${select4('status5_'+i,'Status',['OK',...nonfinish].map(k=>opt(k,k==='OK'?'Finisher':k,r.status)))}${select4('place5_'+i,'Place',['<option value="">Choose</option>',...a.rows.map((x,j)=>opt(j+1,j+1,r.place))]).replace('<select ','<select '+(out?'disabled ':' '))}</div>${measured?field('mark5_'+i,e.measure==='Time'?'Time · MM:SS.hh or seconds':e.measure+' · metres',fmt5(e,r.mark),'text',(out?'disabled ':'')+'inputmode="decimal"'):''}</div>`
 }).join('')+'</div><div class=filters>'+ctl('draft5','Save draft')+ctl('hold5','Confirm & hold','primary')+ctl('publish5','Confirm & publish','primary')+'</div>'
 }
 if(sh.live)html+='<details class=card><summary>Withdraw from public results</summary><div class=pad>'+field('withdrawWhy','Reason','')+ctl('withdraw5','Withdraw result','danger')+'</div></details>'
 return html+'<h3>Result history</h3>'+ (sh.history.slice().reverse().map(h=>'<details class="card pad"><summary>'+esc(h.action)+' · '+stamp(h.at)+'</summary><p>'+esc(h.by)+' · '+esc(h.reason)+'</p>'+(h.old?'<b>Previous</b>'+summary5(e,h.old):'')+(h.next?'<b>Replacement</b>'+summary5(e,h.next):'')+'</details>').join('')||'<p>No changes recorded.</p>')
}
function capture5(){
 let a=clone(draft5),e=event5()
 a.grade=get('grade5').value;a.points=pickPoints('pt')
 a.individual=e.type!=='Team'&&a.grade!=='D'||!!get('individual5')?.checked
 a.custom=a.individual&&get('custom5')?.checked?pickPoints('ip'):null
 why5=get('reason5')?.value.trim()||''
 a.rows.forEach((r,i)=>{
 r.status=get('status5_'+i).value
 r.place=r.status==='OK'?+get('place5_'+i).value||null:null
 r.mark=r.status==='OK'&&e.measure!=='None'?readMark(e,get('mark5_'+i).value):null
 })
 a.legacy=false;draft5=a
}
function open5(id){
 resultId=id;let sh=sheet5();draft5=clone(sh.work);why5=sh.reason;edited5=false;go('editor')
}
function batch5(){
 let ready=catalog.filter(e=>state.sheets[e.id].work&&state.sheets[e.id].confirmed)
 return '<h2>Publishing centre</h2><p>Only confirmed sheets can be released together. Open a sheet in Results to confirm and hold it.</p>'+ready.map(e=>'<label class="card pad check5"><input type=checkbox name=release value="'+e.id+'">'+eventName(e)+'</label>').join('')+(ready.length?'<div class=filters>'+ctl('select5','Select all')+ctl('release5','Preview & publish','primary')+'</div>':'<p>No confirmed sheets waiting.</p>')
}
function awards5(){
 let a=totals5(state)
 return '<h2>Championship decisions</h2><p>Only published scores count. New publications or withdrawals reopen ties for review.</p>'+a.awards.map((x,i)=>'<div class="card pad"><small>'+x.title+' · '+x.best+' pts</small><h3>'+esc(x.label)+'</h3>'+(x.tied.length>1?select4('tie'+i,'Committee decision',[opt('all','Joint champions','all'),...x.tied.map(r=>opt('one'+r.id,r.name+' · '+r.id,''))])+field('why'+i,'Reason','')+ctl('decide-'+i,'Record decision','primary'):'')+'</div>').join('')+'<h3>Decision history</h3>'+state.audit.map(x=>'<p>'+esc(x)+'</p>').join('')
}
function grading5(){
 return '<h2>Point grades</h2><p>Saved sheets keep their own point values. To update a published result, start a correction, select the grade and use its current values.</p>'+Object.entries(state.grades).map(([g,v])=>'<div class="card pad"><b>Grade '+esc(g)+'</b>'+points5('g'+g+'_',v)+ctl('grade-'+g,'Save grade')+'</div>').join('')+field('newGrade','New grade code (1–6 letters or digits)','')+points5('new_', [0,0,0,0])+ctl('new5','Add grade','primary')
}
function resultPage(){return resultNav()+({centre:centre5,editor:editor5,batch:batch5,awards:awards5,grading:grading5})[page]()}
function personal5(r){
 let a=totals5(state)
 return '<h2>My results · '+a.individual.get(r.bib)+' pts</h2><div class=card>'+ (assigned(state,r).map(e=>{
 let x=a.results[e.id]?.find(v=>v.bibs.includes(r.bib));return x?'<div class=item><div class=grow>'+eventName(e)+'<span class=dim>'+[x.place?'Place '+x.place:'',showMark(e,x),x.flag].filter(Boolean).join(' · ')+'</span></div>+'+x.personal+'</div>':''
 }).join('')||'<p class=pad>No results published yet.</p>')+'</div>'
}
function preview5(s,ids){
 publish5(s,ids)
 let a=totals5(s)
 return confirm('Publish '+ids.length+' result(s)?\n'+ids.map(id=>id+' · '+a.results[id].filter(r=>r.place===1).map(r=>name5(s,byId(id),r)).join(' & ')).join('\n')+'\n\nNew standings\n'+a.teams.map((p,i)=>s.teams[i].name+' '+p).join(' · '))
}
async function resultAction(act,s,x){
 let sh=s.sheets[resultId],e=event5()
 if(act.startsWith('sheet-'))return open5(x)
 if(act==='correct'){draft5=clone(sh.live);why5='';return go('editor')}
 if(act==='suggest'||act==='applygrade'){
 capture5()
 if(act==='suggest')suggest5(e,draft5)
 else draft5.points=[...s.grades[draft5.grade]]
 return go('editor',act==='suggest'?'Suggested places only. Review before confirming.':'Grade values copied to this sheet.',true)
 }
 if(['draft5','hold5','publish5'].includes(act)){
 capture5();let strict=act!=='draft5'
 if(sh.live)check(why5,'Enter a correction reason.')
 validate5(s,e,draft5,strict)
 Object.assign(sh,{work:clone(draft5),confirmed:strict,reason:why5,changed:strict?false:sh.changed,stage:strict?'Held':'Draft'})
 if(act==='publish5'){if(!preview5(s,[resultId]))return;return celebrate5(s,[resultId])}
 view5='All';return save4(s,'centre',strict?'Confirmed and held.':'Draft saved.')
 }
 if(act==='withdraw5'){
 let reason=get('withdrawWhy').value.trim();withdraw5(s,resultId,reason)
 if(confirm('Withdraw this result and recalculate all scores and records?'))await save4(s,'centre','Result withdrawn.')
 return
 }
 if(act==='select5'){hub.querySelectorAll('[name=release]').forEach(x=>x.checked=true);return}
 if(act==='release5'){
 let ids=[...hub.querySelectorAll('[name=release]:checked')].map(x=>x.value)
 if(preview5(s,ids))await celebrate5(s,ids);return
 }
 if(act.startsWith('decide-')){
 let a=totals5(s).awards[+x],v=get('tie'+x).value,reason=get('why'+x).value.trim()
 check(reason,'Record a reason for the tie decision.')
 s.decisions[a.title]=a.tied.filter(t=>v==='all'||v==='one'+t.id).map(t=>t.id)
 s.audit.unshift(stamp(Date.now())+' · '+officer(actor)+' · '+a.title+' · '+totals5(s).awards[+x].label+' · '+reason)
 return save4(s,'awards','Decision recorded.')
 }
 if(act==='new5'||act.startsWith('grade-')){
 let n=act==='new5',g=n?get('newGrade').value.trim().toUpperCase():x
 check(/^[A-Z0-9]{1,6}$/.test(g)&&(!n||!Object.hasOwn(s.grades,g)),'Use a new grade code.')
 s.grades[g]=pickPoints(n?'new_':'g'+g+'_')
 return save4(s,'grading','Grade saved. Existing sheets are unchanged.')
 }
 go(act)
}
async function celebrate5(s,ids){
 let a=totals5(s),names=ids.flatMap(id=>a.results[id].filter(x=>x.place===1).map(x=>name5(s,byId(id),x)))
 view5='All';await save4(s,'centre',ids.length+' published · '+(names.length?'Winners: '+names.join(' · '):'No finishers'))
 get('feedback').classList.add('win')
}

function renderPublic(state){
const data={"events": [{"id": "E01", "section": "Junior", "category": "Track and Field", "name": "100 m", "type": "Individual", "grade": "A", "capacity": 2, "measure": "Time", "unit": "seconds", "record": 12.38, "individual": true, "individualOverride": null, "day": "15 Dec", "time": "9:00", "venue": "Main Ground", "results": [{"team": "Team A", "bib": "A126", "name": "Adil Basheer", "value": 12.5, "place": 1, "points": 12, "flag": null}, {"team": "Team C", "bib": "C122", "name": "Afsal Latheef", "value": 12.56, "place": 2, "points": 8, "flag": null}, {"team": "Team C", "bib": "C126", "name": "Rashid Rahman", "value": 13.69, "place": 3, "points": 4, "flag": null}, {"team": "Team A", "bib": "A118", "name": "Safwan Kareem", "value": 13.75, "place": null, "points": 0, "flag": null}, {"team": "Team B", "bib": "B129", "name": "Fawas Basheer", "value": 13.81, "place": null, "points": 0, "flag": null}, {"team": "Team B", "bib": "B122", "name": "Safwan Rahman", "value": 14.31, "place": null, "points": 0, "flag": null}]}, {"id": "E02", "section": "Junior", "category": "Track and Field", "name": "200 m", "type": "Individual", "grade": "A", "capacity": 2, "measure": "Time", "unit": "seconds", "record": 25.74, "individual": true, "individualOverride": null, "day": "15 Dec", "time": "9:20", "venue": "Main Ground", "results": [{"team": "Team C", "bib": "C110", "name": "Shamil Kareem", "value": 26.13, "place": 1, "points": 12, "flag": null}, {"team": "Team C", "bib": "C108", "name": "Amin Latheef", "value": 27.3, "place": 2, "points": 8, "flag": null}, {"team": "Team A", "bib": "A104", "name": "Safwan Latheef", "value": 27.3, "place": 2, "points": 8, "flag": null}, {"team": "Team B", "bib": "B114", "name": "Nabeel Rahman", "value": 28.47, "place": null, "points": 0, "flag": null}, {"team": "Team B", "bib": "B104", "name": "Faris Kareem", "value": 29.38, "place": null, "points": 0, "flag": null}, {"team": "Team A", "bib": "A127", "name": "Nabeel Latheef", "value": 29.51, "place": null, "points": 0, "flag": null}]}, {"id": "E03", "section": "Junior", "category": "Track and Field", "name": "400 m", "type": "Individual", "grade": "A", "capacity": 2, "measure": "Time", "unit": "seconds", "record": 59.4, "individual": true, "individualOverride": null, "day": "15 Dec", "time": "9:40", "venue": "Main Ground", "results": [{"team": "Team C", "bib": "C124", "name": "Hashim Basheer", "value": 60.9, "place": 1, "points": 12, "flag": null}, {"team": "Team A", "bib": "A116", "name": "Jasim Kareem", "value": 61.2, "place": 2, "points": 8, "flag": null}, {"team": "Team A", "bib": "A114", "name": "Jasim Rahman", "value": 61.5, "place": 3, "points": 4, "flag": null}, {"team": "Team B", "bib": "B124", "name": "Junaid Rahman", "value": 63.3, "place": null, "points": 0, "flag": null}, {"team": "Team C", "bib": "C127", "name": "Ajmal Kareem", "value": 66, "place": null, "points": 0, "flag": null}, {"team": "Team B", "bib": "B108", "name": "Faris Latheef", "value": 67.5, "place": null, "points": 0, "flag": null}]}, {"id": "E04", "section": "Junior", "category": "Track and Field", "name": "800 m", "type": "Individual", "grade": "A", "capacity": 2, "measure": "Time", "unit": "seconds", "record": 143.55, "individual": true, "individualOverride": null, "day": "15 Dec", "time": "10:00", "venue": "Main Ground", "results": [{"team": "Team A", "bib": "A120", "name": "Amin Basheer", "value": 150.8, "place": 1, "points": 12, "flag": null}, {"team": "Team B", "bib": "B126", "name": "Zayan Basheer", "value": 151.52, "place": 2, "points": 8, "flag": null}, {"team": "Team A", "bib": "A108", "name": "Adil Kareem", "value": 152.25, "place": 3, "points": 4, "flag": null}, {"team": "Team C", "bib": "C129", "name": "Salman Latheef", "value": 158.05, "place": null, "points": 0, "flag": null}, {"team": "Team B", "bib": "B120", "name": "Nihal Latheef", "value": 162.4, "place": null, "points": 0, "flag": null}, {"team": "Team C", "bib": "C118", "name": "Ajmal Latheef", "value": 163.12, "place": null, "points": 0, "flag": null}]}, {"id": "E05", "section": "Junior", "category": "Track and Field", "name": "Shot Put", "type": "Individual", "grade": "A", "capacity": 2, "measure": "Distance", "unit": "metres", "record": 8.32, "individual": true, "individualOverride": null, "day": "15 Dec", "time": "10:20", "venue": "Main Ground", "results": [{"team": "Team A", "bib": "A131", "name": "Ashiq Kareem", "value": 9.16, "place": 1, "points": 12, "flag": "NEW RECORD"}, {"team": "Team C", "bib": "C128", "name": "Afsal Basheer", "value": 9.04, "place": 2, "points": 8, "flag": "NEW RECORD"}, {"team": "Team B", "bib": "B116", "name": "Arshad Latheef", "value": 8.76, "place": 3, "points": 4, "flag": "NEW RECORD"}, {"team": "Team C", "bib": "C114", "name": "Faris Basheer", "value": 8.72, "place": null, "points": 0, "flag": "NEW RECORD"}, {"team": "Team A", "bib": "A110", "name": "Shamil Latheef", "value": 8.36, "place": null, "points": 0, "flag": "NEW RECORD"}, {"team": "Team B", "bib": "B130", "name": "Sinan Basheer", "value": 8.16, "place": null, "points": 0, "flag": null}]}, {"id": "E06", "section": "Junior", "category": "Track and Field", "name": "Long Jump", "type": "Individual", "grade": "A", "capacity": 2, "measure": "Distance", "unit": "metres", "record": 4.68, "individual": true, "individualOverride": null, "day": "15 Dec", "time": "10:40", "venue": "Main Ground", "results": [{"team": "Team A", "bib": "A128", "name": "Ashiq Rahman", "value": 5.06, "place": 1, "points": 12, "flag": "NEW RECORD"}, {"team": "Team B", "bib": "B112", "name": "Sinan Kareem", "value": 5.04, "place": 2, "points": 8, "flag": "NEW RECORD"}, {"team": "Team C", "bib": "C112", "name": "Rashid Basheer", "value": 4.93, "place": 3, "points": 4, "flag": "NEW RECORD"}, {"team": "Team C", "bib": "C130", "name": "Jasim Basheer", "value": 4.82, "place": null, "points": 0, "flag": "NEW RECORD"}, {"team": "Team A", "bib": "A130", "name": "Rafi Kareem", "value": 4.7, "place": null, "points": 0, "flag": "NEW RECORD"}, {"team": "Team B", "bib": "B132", "name": "Hadi Kareem", "value": 4.66, "place": null, "points": 0, "flag": null}]}, {"id": "E07", "section": "Junior", "category": "Track and Field", "name": "High Jump", "type": "Individual", "grade": "A", "capacity": 2, "measure": "Height", "unit": "metres", "record": 1.46, "individual": true, "individualOverride": null, "day": "15 Dec", "time": "11:00", "venue": "Main Ground", "results": [{"team": "Team C", "bib": "C104", "name": "Sinan Latheef", "value": 1.58, "place": 1, "points": 12, "flag": "NEW RECORD"}, {"team": "Team B", "bib": "B102", "name": "Hashim Latheef", "value": 1.57, "place": 2, "points": 8, "flag": "NEW RECORD"}, {"team": "Team A", "bib": "A102", "name": "Rafi Basheer", "value": 1.53, "place": 3, "points": 4, "flag": "NEW RECORD"}, {"team": "Team B", "bib": "B131", "name": "Ashiq Basheer", "value": 1.49, "place": null, "points": 0, "flag": "NEW RECORD"}, {"team": "Team A", "bib": "A129", "name": "Arshad Basheer", "value": 1.43, "place": null, "points": 0, "flag": null}, {"team": "Team C", "bib": "C120", "name": "Ashiq Latheef", "value": 1.41, "place": null, "points": 0, "flag": null}]}, {"id": "E08", "section": "Junior", "category": "Track and Field", "name": "4x100 m Relay", "type": "Team", "grade": "D", "capacity": 4, "measure": "Time", "unit": "seconds", "record": 49.5, "individual": false, "individualOverride": null, "day": "15 Dec", "time": "11:20", "venue": "Main Ground", "results": [{"team": "Team C", "bib": null, "name": null, "value": 56.25, "place": 1, "points": 20, "flag": null}, {"team": "Team A", "bib": null, "name": null, "value": 56.75, "place": 2, "points": 15, "flag": null}, {"team": "Team B", "bib": null, "name": null, "value": 57, "place": 3, "points": 10, "flag": null}]}, {"id": "E09", "section": "Senior", "category": "Track and Field", "name": "100 m", "type": "Individual", "grade": "A", "capacity": 2, "measure": "Time", "unit": "seconds", "record": 12.38, "individual": true, "individualOverride": null, "day": "15 Dec", "time": "11:40", "venue": "Main Ground", "results": [{"team": "Team A", "bib": "A105", "name": "Arshad Kareem", "value": 12.62, "place": 1, "points": 12, "flag": null}, {"team": "Team C", "bib": "C121", "name": "Rafi Rahman", "value": 13.19, "place": 2, "points": 8, "flag": null}, {"team": "Team B", "bib": "B103", "name": "Hashim Kareem", "value": 13.44, "place": 3, "points": 4, "flag": null}, {"team": "Team B", "bib": "B125", "name": "Fawas Latheef", "value": 13.56, "place": null, "points": 0, "flag": null}, {"team": "Team A", "bib": "A113", "name": "Hadi Basheer", "value": 14.12, "place": null, "points": 0, "flag": null}, {"team": "Team C", "bib": "C109", "name": "Sabith Rahman", "value": 14.25, "place": null, "points": 0, "flag": null}]}, {"id": "E10", "section": "Senior", "category": "Track and Field", "name": "200 m", "type": "Individual", "grade": "A", "capacity": 2, "measure": "Time", "unit": "seconds", "record": 25.74, "individual": true, "individualOverride": null, "day": "15 Dec", "time": "12:00", "venue": "Main Ground", "results": [{"team": "Team B", "bib": "B121", "name": "Rafi Latheef", "value": 26.78, "place": 1, "points": 12, "flag": null}, {"team": "Team A", "bib": "A125", "name": "Anwar Basheer", "value": 27.04, "place": 2, "points": 8, "flag": null}, {"team": "Team C", "bib": "C101", "name": "Anwar Kareem", "value": 27.56, "place": 3, "points": 4, "flag": null}, {"team": "Team C", "bib": "C119", "name": "Afsal Rahman", "value": 27.82, "place": null, "points": 0, "flag": null}, {"team": "Team A", "bib": "A117", "name": "Hamid Basheer", "value": 28.73, "place": null, "points": 0, "flag": null}, {"team": "Team B", "bib": "B111", "name": "Adil Latheef", "value": 28.86, "place": null, "points": 0, "flag": null}]}, {"id": "E11", "section": "Senior", "category": "Track and Field", "name": "400 m", "type": "Individual", "grade": "A", "capacity": 2, "measure": "Time", "unit": "seconds", "record": 59.4, "individual": true, "individualOverride": null, "day": "15 Dec", "time": "12:20", "venue": "Main Ground", "results": [{"team": "Team B", "bib": "B119", "name": "Nabeel Basheer", "value": 60.6, "place": 1, "points": 12, "flag": null}, {"team": "Team C", "bib": "C117", "name": "Junaid Latheef", "value": 62.1, "place": 2, "points": 8, "flag": null}, {"team": "Team A", "bib": "A115", "name": "Shamil Rahman", "value": 63.3, "place": 3, "points": 4, "flag": null}, {"team": "Team B", "bib": "B117", "name": "Sinan Rahman", "value": 65.1, "place": null, "points": 0, "flag": null}, {"team": "Team A", "bib": "A101", "name": "Safwan Basheer", "value": 67.2, "place": null, "points": 0, "flag": null}, {"team": "Team C", "bib": "C107", "name": "Faris Rahman", "value": 67.5, "place": null, "points": 0, "flag": null}]}, {"id": "E12", "section": "Senior", "category": "Track and Field", "name": "800 m", "type": "Individual", "grade": "A", "capacity": 2, "measure": "Time", "unit": "seconds", "record": 143.55, "individual": true, "individualOverride": null, "day": "15 Dec", "time": "12:40", "venue": "Main Ground", "results": [{"team": "Team A", "bib": "A121", "name": "Ajmal Basheer", "value": 149.35, "place": 1, "points": 12, "flag": null}, {"team": "Team A", "bib": "A109", "name": "Adil Rahman", "value": 155.88, "place": 2, "points": 8, "flag": null}, {"team": "Team C", "bib": "C103", "name": "Sabith Latheef", "value": 156.6, "place": 3, "points": 4, "flag": null}, {"team": "Team B", "bib": "B101", "name": "Nabeel Kareem", "value": 158.05, "place": null, "points": 0, "flag": null}, {"team": "Team C", "bib": "C105", "name": "Zayan Kareem", "value": 163.12, "place": null, "points": 0, "flag": null}, {"team": "Team B", "bib": "B113", "name": "Salman Basheer", "value": 163.85, "place": null, "points": 0, "flag": null}]}, {"id": "E13", "section": "Senior", "category": "Track and Field", "name": "Shot Put", "type": "Individual", "grade": "A", "capacity": 2, "measure": "Distance", "unit": "metres", "record": 8.32, "individual": true, "individualOverride": null, "day": "15 Dec", "time": "13:00", "venue": "Main Ground", "results": [{"team": "Team C", "bib": "C113", "name": "Salman Kareem", "value": 9.16, "place": 1, "points": 12, "flag": "NEW RECORD"}, {"team": "Team B", "bib": "B105", "name": "Arshad Rahman", "value": 9.12, "place": 2, "points": 8, "flag": "NEW RECORD"}, {"team": "Team B", "bib": "B115", "name": "Salman Rahman", "value": 8.96, "place": 3, "points": 4, "flag": "NEW RECORD"}, {"team": "Team C", "bib": "C111", "name": "Junaid Basheer", "value": 8.72, "place": null, "points": 0, "flag": "NEW RECORD"}, {"team": "Team A", "bib": "A119", "name": "Fawas Kareem", "value": 8.48, "place": null, "points": 0, "flag": "NEW RECORD"}, {"team": "Team A", "bib": "A123", "name": "Anwar Rahman", "value": 8.44, "place": null, "points": 0, "flag": "NEW RECORD"}]}, {"id": "E14", "section": "Senior", "category": "Track and Field", "name": "Long Jump", "type": "Individual", "grade": "A", "capacity": 2, "measure": "Distance", "unit": "metres", "record": 4.68, "individual": true, "individualOverride": null, "day": "15 Dec", "time": "13:20", "venue": "Main Ground", "results": [{"team": "Team B", "bib": "B123", "name": "Hamid Latheef", "value": 5.15, "place": 1, "points": 12, "flag": "NEW RECORD"}, {"team": "Team B", "bib": "B107", "name": "Nihal Rahman", "value": 5.11, "place": 2, "points": 8, "flag": "NEW RECORD"}, {"team": "Team A", "bib": "A111", "name": "Nihal Basheer", "value": 4.95, "place": 3, "points": 4, "flag": "NEW RECORD"}, {"team": "Team C", "bib": "C125", "name": "Amin Rahman", "value": 4.82, "place": null, "points": 0, "flag": "NEW RECORD"}, {"team": "Team A", "bib": "A103", "name": "Shamil Basheer", "value": 4.75, "place": null, "points": 0, "flag": "NEW RECORD"}, {"team": "Team C", "bib": "C123", "name": "Sabith Basheer", "value": 4.57, "place": null, "points": 0, "flag": null}]}, {"id": "E15", "section": "Senior", "category": "Track and Field", "name": "High Jump", "type": "Individual", "grade": "A", "capacity": 2, "measure": "Height", "unit": "metres", "record": 1.46, "individual": true, "individualOverride": null, "day": "15 Dec", "time": "13:40", "venue": "Main Ground", "results": [{"team": "Team C", "bib": "C115", "name": "Ajmal Rahman", "value": 1.53, "place": 1, "points": 12, "flag": "NEW RECORD"}, {"team": "Team C", "bib": "C107", "name": "Faris Rahman", "value": 1.51, "place": 2, "points": 8, "flag": "NEW RECORD"}, {"team": "Team B", "bib": "B117", "name": "Sinan Rahman", "value": 1.48, "place": 3, "points": 4, "flag": "NEW RECORD"}, {"team": "Team B", "bib": "B109", "name": "Amin Kareem", "value": 1.46, "place": null, "points": 0, "flag": null}, {"team": "Team A", "bib": "A125", "name": "Anwar Basheer", "value": 1.42, "place": null, "points": 0, "flag": null}, {"team": "Team A", "bib": "A107", "name": "Jasim Latheef", "value": 1.4, "place": null, "points": 0, "flag": null}]}, {"id": "E16", "section": "Senior", "category": "Track and Field", "name": "4x100 m Relay", "type": "Team", "grade": "D", "capacity": 4, "measure": "Time", "unit": "seconds", "record": 49.5, "individual": false, "individualOverride": null, "day": "15 Dec", "time": "14:00", "venue": "Main Ground", "results": [{"team": "Team B", "bib": null, "name": null, "value": 53.75, "place": 1, "points": 20, "flag": null}, {"team": "Team C", "bib": null, "name": null, "value": 54.5, "place": 2, "points": 15, "flag": null}, {"team": "Team A", "bib": null, "name": null, "value": 56.75, "place": 3, "points": 10, "flag": null}]}, {"id": "E17", "section": "Thamheediya", "category": "Track and Field", "name": "50 m", "type": "Individual", "grade": "A", "capacity": 2, "measure": "Time", "unit": "seconds", "record": 7.92, "individual": true, "individualOverride": null, "day": "15 Dec", "time": "14:20", "venue": "Main Ground", "results": [{"team": "Team A", "bib": "A131", "name": "Ashiq Kareem", "value": 8.12, "place": 1, "points": 12, "flag": null}, {"team": "Team B", "bib": "B132", "name": "Hadi Kareem", "value": 8.52, "place": 2, "points": 8, "flag": null}, {"team": "Team B", "bib": "B131", "name": "Ashiq Basheer", "value": 8.56, "place": 3, "points": 4, "flag": null}, {"team": "Team A", "bib": "A132", "name": "Rashid Latheef", "value": 8.72, "place": null, "points": 0, "flag": null}, {"team": "Team C", "bib": "C131", "name": "Anwar Latheef", "value": 8.76, "place": null, "points": 0, "flag": null}, {"team": "Team C", "bib": "C132", "name": "Hamid Kareem", "value": 8.96, "place": null, "points": 0, "flag": null}]}, {"id": "E18", "section": "Thamheediya", "category": "Track and Field", "name": "Standing Broad Jump", "type": "Individual", "grade": "C", "capacity": 2, "measure": "Distance", "unit": "metres", "record": 1.66, "individual": true, "individualOverride": null, "day": "15 Dec", "time": "14:40", "venue": "Main Ground", "results": [{"team": "Team C", "bib": "C128", "name": "Afsal Basheer", "value": 1.8, "place": 1, "points": 6, "flag": "NEW RECORD"}, {"team": "Team B", "bib": "B129", "name": "Fawas Basheer", "value": 1.7, "place": 2, "points": 4, "flag": "NEW RECORD"}, {"team": "Team C", "bib": "C132", "name": "Hamid Kareem", "value": 1.64, "place": 3, "points": 2, "flag": null}, {"team": "Team A", "bib": "A129", "name": "Arshad Basheer", "value": 1.62, "place": null, "points": 0, "flag": null}, {"team": "Team B", "bib": "B127", "name": "Hadi Rahman", "value": 1.61, "place": null, "points": 0, "flag": null}, {"team": "Team A", "bib": "A127", "name": "Nabeel Latheef", "value": 1.6, "place": null, "points": 0, "flag": null}]}, {"id": "E19", "section": "Thamheediya", "category": "Track and Field", "name": "Cricket Ball Throw", "type": "Individual", "grade": "C", "capacity": 2, "measure": "Distance", "unit": "metres", "record": 26, "individual": true, "individualOverride": null, "day": "16 Dec", "time": "9:00", "venue": "Main Ground", "results": [{"team": "Team C", "bib": "C130", "name": "Jasim Basheer", "value": 28.38, "place": 1, "points": 6, "flag": "NEW RECORD"}, {"team": "Team A", "bib": "A130", "name": "Rafi Kareem", "value": 27.75, "place": 2, "points": 4, "flag": "NEW RECORD"}, {"team": "Team A", "bib": "A128", "name": "Ashiq Rahman", "value": 27.5, "place": 3, "points": 2, "flag": "NEW RECORD"}, {"team": "Team B", "bib": "B128", "name": "Rashid Kareem", "value": 27.38, "place": null, "points": 0, "flag": "NEW RECORD"}, {"team": "Team B", "bib": "B130", "name": "Sinan Basheer", "value": 26.5, "place": null, "points": 0, "flag": "NEW RECORD"}, {"team": "Team C", "bib": "C129", "name": "Salman Latheef", "value": 25.37, "place": null, "points": 0, "flag": null}]}, {"id": "E20", "section": "Junior", "category": "Funny Games", "name": "Sack Race", "type": "Individual", "grade": "C", "capacity": 2, "measure": "None", "unit": null, "record": null, "individual": true, "individualOverride": null, "day": "16 Dec", "time": "9:20", "venue": "Main Ground", "results": [{"team": "Team A", "bib": "A118", "name": "Safwan Kareem", "value": null, "place": 1, "points": 6, "flag": null}, {"team": "Team C", "bib": "C110", "name": "Shamil Kareem", "value": null, "place": 2, "points": 4, "flag": null}, {"team": "Team B", "bib": "B116", "name": "Arshad Latheef", "value": null, "place": 3, "points": 2, "flag": null}, {"team": "Team C", "bib": "C114", "name": "Faris Basheer", "value": null, "place": null, "points": 0, "flag": null}, {"team": "Team B", "bib": "B110", "name": "Hadi Latheef", "value": null, "place": null, "points": 0, "flag": null}, {"team": "Team A", "bib": "A106", "name": "Hashim Rahman", "value": null, "place": null, "points": 0, "flag": null}]}, {"id": "E21", "section": "Junior", "category": "Funny Games", "name": "Lemon Spoon", "type": "Individual", "grade": "C", "capacity": 2, "measure": "None", "unit": null, "record": null, "individual": true, "individualOverride": null, "day": "16 Dec", "time": "9:40", "venue": "Main Ground", "results": [{"team": "Team B", "bib": "B112", "name": "Sinan Kareem", "value": null, "place": 1, "points": 6, "flag": null}, {"team": "Team A", "bib": "A116", "name": "Jasim Kareem", "value": null, "place": 2, "points": 4, "flag": null}, {"team": "Team C", "bib": "C106", "name": "Sabith Kareem", "value": null, "place": 3, "points": 2, "flag": null}, {"team": "Team B", "bib": "B124", "name": "Junaid Rahman", "value": null, "place": null, "points": 0, "flag": null}, {"team": "Team A", "bib": "A122", "name": "Zayan Latheef", "value": null, "place": null, "points": 0, "flag": null}, {"team": "Team C", "bib": "C102", "name": "Afsal Kareem", "value": null, "place": null, "points": 0, "flag": null}]}, {"id": "E22", "section": "Junior", "category": "Funny Games", "name": "Potato Gathering", "type": "Individual", "grade": "C", "capacity": 2, "measure": "None", "unit": null, "record": null, "individual": true, "individualOverride": null, "day": "16 Dec", "time": "10:00", "venue": "Main Ground", "results": [{"team": "Team B", "bib": "B102", "name": "Hashim Latheef", "value": null, "place": 1, "points": 6, "flag": null}, {"team": "Team A", "bib": "A124", "name": "Nihal Kareem", "value": null, "place": 2, "points": 4, "flag": null}, {"team": "Team C", "bib": "C124", "name": "Hashim Basheer", "value": null, "place": 3, "points": 2, "flag": null}, {"team": "Team C", "bib": "C122", "name": "Afsal Latheef", "value": null, "place": null, "points": 0, "flag": null}, {"team": "Team B", "bib": "B118", "name": "Hamid Rahman", "value": null, "place": null, "points": 0, "flag": null}, {"team": "Team A", "bib": "A106", "name": "Hashim Rahman", "value": null, "place": null, "points": 0, "flag": null}]}, {"id": "E23", "section": "Junior", "category": "Funny Games", "name": "Fill the Bottle", "type": "Individual", "grade": "C", "capacity": 2, "measure": "None", "unit": null, "record": null, "individual": true, "individualOverride": null, "day": "16 Dec", "time": "10:20", "venue": "Main Ground", "results": [{"team": "Team B", "bib": "B114", "name": "Nabeel Rahman", "value": null, "place": 1, "points": 6, "flag": null}, {"team": "Team C", "bib": "C120", "name": "Ashiq Latheef", "value": null, "place": 2, "points": 4, "flag": null}, {"team": "Team C", "bib": "C126", "name": "Rashid Rahman", "value": null, "place": 3, "points": 2, "flag": null}, {"team": "Team B", "bib": "B110", "name": "Hadi Latheef", "value": null, "place": null, "points": 0, "flag": null}, {"team": "Team A", "bib": "A114", "name": "Jasim Rahman", "value": null, "place": null, "points": 0, "flag": null}, {"team": "Team A", "bib": "A120", "name": "Amin Basheer", "value": null, "place": null, "points": 0, "flag": null}]}, {"id": "E24", "section": "Senior", "category": "Funny Games", "name": "Sack Race", "type": "Individual", "grade": "C", "capacity": 2, "measure": "None", "unit": null, "record": null, "individual": true, "individualOverride": null, "day": "16 Dec", "time": "10:40", "venue": "Main Ground", "results": [{"team": "Team B", "bib": "B119", "name": "Nabeel Basheer", "value": null, "place": 1, "points": 6, "flag": null}, {"team": "Team B", "bib": "B105", "name": "Arshad Rahman", "value": null, "place": 2, "points": 4, "flag": null}, {"team": "Team A", "bib": "A109", "name": "Adil Rahman", "value": null, "place": 3, "points": 2, "flag": null}, {"team": "Team C", "bib": "C109", "name": "Sabith Rahman", "value": null, "place": null, "points": 0, "flag": null}, {"team": "Team A", "bib": "A101", "name": "Safwan Basheer", "value": null, "place": null, "points": 0, "flag": null}, {"team": "Team C", "bib": "C115", "name": "Ajmal Rahman", "value": null, "place": null, "points": 0, "flag": null}]}, {"id": "E25", "section": "Senior", "category": "Funny Games", "name": "Lemon Spoon", "type": "Individual", "grade": "C", "capacity": 2, "measure": "None", "unit": null, "record": null, "individual": true, "individualOverride": null, "day": "16 Dec", "time": "11:00", "venue": "Main Ground", "results": []}, {"id": "E26", "section": "Senior", "category": "Funny Games", "name": "Potato Gathering", "type": "Individual", "grade": "C", "capacity": 2, "measure": "None", "unit": null, "record": null, "individual": true, "individualOverride": null, "day": "16 Dec", "time": "11:20", "venue": "Main Ground", "results": []}, {"id": "E27", "section": "Senior", "category": "Funny Games", "name": "Fill the Bottle", "type": "Individual", "grade": "C", "capacity": 2, "measure": "None", "unit": null, "record": null, "individual": true, "individualOverride": null, "day": "16 Dec", "time": "11:40", "venue": "Main Ground", "results": []}, {"id": "E28", "section": "General", "category": "Game Items", "name": "Cricket", "type": "Team", "grade": "D", "capacity": 7, "measure": "None", "unit": null, "record": null, "individual": false, "individualOverride": null, "day": "16 Dec", "time": "12:00", "venue": "Main Ground", "results": []}, {"id": "E29", "section": "General", "category": "Game Items", "name": "Football", "type": "Team", "grade": "D", "capacity": 7, "measure": "None", "unit": null, "record": null, "individual": false, "individualOverride": null, "day": "16 Dec", "time": "12:20", "venue": "Main Ground", "results": []}, {"id": "E30", "section": "General", "category": "Game Items", "name": "Mini Football", "type": "Team", "grade": "D", "capacity": 7, "measure": "None", "unit": null, "record": null, "individual": false, "individualOverride": null, "day": "16 Dec", "time": "12:40", "venue": "Main Ground", "results": []}, {"id": "E31", "section": "General", "category": "Game Items", "name": "Tug of War", "type": "Team", "grade": "D", "capacity": 7, "measure": "None", "unit": null, "record": null, "individual": false, "individualOverride": null, "day": "16 Dec", "time": "13:00", "venue": "Main Ground", "results": []}, {"id": "E32", "section": "General", "category": "General", "name": "Marathon", "type": "Individual", "grade": "A", "capacity": 2, "measure": "Time", "unit": "seconds", "record": 891, "individual": true, "individualOverride": null, "day": "16 Dec", "time": "13:20", "venue": "Main Ground", "results": []}, {"id": "E33", "section": "General", "category": "General", "name": "Chess", "type": "Individual", "grade": "B", "capacity": 2, "measure": "None", "unit": null, "record": null, "individual": true, "individualOverride": null, "day": "16 Dec", "time": "13:40", "venue": "Indoor Hall", "results": []}, {"id": "E34", "section": "General", "category": "General", "name": "Arm Wrestling", "type": "Individual", "grade": "B", "capacity": 2, "measure": "None", "unit": null, "record": null, "individual": true, "individualOverride": null, "day": "16 Dec", "time": "14:00", "venue": "Indoor Hall", "results": []}, {"id": "E35", "section": "General", "category": "General", "name": "Juggling", "type": "Individual", "grade": "C", "capacity": 2, "measure": "None", "unit": null, "record": null, "individual": true, "individualOverride": null, "day": "16 Dec", "time": "14:20", "venue": "Indoor Hall", "results": []}, {"id": "E36", "section": "General", "category": "General", "name": "Dominoes", "type": "Individual", "grade": "C", "capacity": 2, "measure": "None", "unit": null, "record": null, "individual": true, "individualOverride": null, "day": "16 Dec", "time": "14:40", "venue": "Indoor Hall", "results": []}], "teams": [["Team A", 183, 2, null], ["Team B", 168, 3, null], ["Team C", 187, 1, null]], "leaders": [["Junior", 16, "Shamil Kareem", 1], ["Senior", 18, "Nabeel Basheer", 1], ["Thamheediya", 24, "Ashiq Kareem", 1]], "limits": {"Track and Field": 4, "Funny Games": 3, "Game Items": 3, "General": 3}, "athletes": 96}, $=id=>document.getElementById(id),events=data.events,pub=events.filter(e=>e.results.length),teams=data.teams.sort((a,b)=>a[2]-b[2]),colors={'Team A':'#ff745e','Team B':'#669fff','Team C':'#bded44'},pad=x=>String(x).padStart(2,'0');
clearTimeout(publicTimer)
const mapping=active().map((t,i)=>({...t,id:'Team '+letters[i]}))
events.forEach(e=>{e.time=state.times[e.id].time;e.capacity=state.times[e.id].cap});data.limits=state.limits;const original=teams.slice()
const isSample=matches(state)
const scored=totals5(state)
teams.splice(0,teams.length,...mapping.map((t,i)=>[t.id,scored.teams[i],1+scored.teams.filter(v=>v>scored.teams[i]).length]).sort((a,b)=>b[1]-a[1]))
data.leaders=scored.awards.slice(1).map(x=>[x.title,x.best,esc(x.label)])
pub.length=0
for(let e of events){
 let live=state.sheets[e.id].live
 e.results=(scored.results[e.id]||[]).map(r=>({...r,team:'Team '+letters[r.team],bib:e.type==='Team'?null:esc(r.id),name:e.type==='Team'?null:esc(who(state,r.id).name),value:r.mark==null?null:r.mark/100}))
 if(live){pub.push(e);e.grade=live.grade;e.individual=live.individual}
}
pub.sort((a,b)=>state.sheets[a.id].live.at-state.sheets[b.id].live.at)
mapping.forEach(t=>colors[t.id]=t.color)
const teamName=id=>mapping.find(t=>t.id===id)?.name||id
const badge=id=>'<i class="dot" style="background:'+colors[id]+'"></i>'+esc(teamName(id))
document.querySelector('.hero h1').innerHTML=esc(state.name)+'<i>.</i>'
document.querySelector('.hero small').textContent=state.college||'College sports championship'
if(state.name.length>12)document.querySelector('.hero h1').style.fontSize='clamp(40px,8vw,100px)'
else document.querySelector('.hero h1').style.fontSize=''
data.athletes=state.rows.length
const pages=['Home','Standings','Schedule','Results','Champions','Records','Gallery','News'];
$('nav').innerHTML=pages.map(x=>'<a href="#'+x.toLowerCase()+'">'+x+'</a>').join('');
$('menu').onclick=()=>$('nav').classList.toggle('show');
$('nav').onclick=()=>$('nav').classList.remove('show');
onscroll=()=>{let id=pages.map(x=>x.toLowerCase()).filter(x=>$(x).getBoundingClientRect().top<135).pop()||'home';for(let a of $('nav').children)a.classList.toggle('active',a.hash=='#'+id)};onscroll()
$('theme').onclick=()=>{$('theme').textContent=document.body.classList.toggle('light')?'☾':'☼'}
$('count').textContent=data.athletes+' athletes · '+events.length+' events'
const season=state
const start=Date.parse(season.start+'T09:00:00+05:30'),finish=Date.parse(season.end+'T23:59:59.999+05:30')
const calendar=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',day:'numeric',month:'long',year:'numeric'})
$('dates').textContent=calendar.formatRange(start,finish).replace(/\s*–\s*/g,'–')
const dayLabel=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',day:'numeric',month:'short'})
events.forEach((e,i)=>e.day=dayLabel.format(i<18?start:finish))
const year=season.start.slice(0,4)
document.title=state.name+' '+year+' · Arevon'
document.querySelector('footer').firstChild.nodeValue='AREVON  /  '+state.name+' '+year+' · Workbook demo '
function tick(now=Date.now()){
 const s=Math.ceil((start-now)/1000)
 $('clocklabel').hidden=s<=0
 $('timer').textContent=s>0?[Math.floor(s/86400)+'d',pad(Math.floor(s/3600)%24)+'h',pad(Math.floor(s/60)%60)+'m',pad(s%60)+'s'].join(' '):now>finish?'Championship completed':'Championship in progress'
 if(now<=finish)publicTimer=setTimeout(()=>tick(),s>0?1000:Math.min(60000,finish-now+1))
}
tick()
const artNames=['The handover','Over the bar','The strike','Cup celebration']
const art=i=>`<span role="img" aria-label="Fictional illustration · ${artNames[i]}" class=art style="--pos:${i%2*100}% ${Math.floor(i/2)*100}%"></span>`
$('posters').innerHTML=artNames.map((name,i)=>`<button>${art(i)}<strong>${name}</strong></button>`).join('')
Array.from($('posters').children).forEach((button,i)=>button.onclick=()=>show(artNames[i],art(i)+'<p>Fictional demo artwork · Kayikolsvam</p>'))
const notices=!isSample||state.start!=='2026-12-15'?[]:[
['16 Dec','Championship completed','Thank you to the athletes, officials and volunteers who made both days possible.'],
['16 Dec','Result sheet review','Captains can bring scoring questions to the results desk at the Main Ground.'],
['15 Dec','Day two reporting','Cricket Ball Throw participants should report to the Main Ground before the 9 AM start.'],
['15 Dec','Opening races','Junior 100 m runners, please bring your chest cards to the Main Ground.']]
$('notices').innerHTML=notices.map(([day,title,body])=>`<article class=notice><small class=label>${day} · Demo</small><strong>${title}</strong><span class=dim>${body}</span></article>`).join('')
function show(title,html,full=false){$('titleText').textContent=title;$('detail').innerHTML=html;$('modal').className=full?'full':'';$('modal').showModal();$('modal').scrollTop=0}
$('closeBtn').onclick=()=>$('modal').close()
$('board').innerHTML=teams.map(([t,p,n])=>`<button class=item data-team="${t}" style="--team:${colors[t]}"><span class=rank>${pad(n)}</span><span class=shield>${t.at(-1)}</span><span class=grow>${esc(teamName(t))}<span class=bar><i style="width:${p/(teams[0][1]||1)*100}%"></i></span></span><span class=score>${p}</span><small>pts</small></button>`).join('')
$('stadium').onclick=()=>show('Kayikolsvam · Standings',$('board').innerHTML+'<p>Demo · Published points only</p>',true)
$('progress').textContent=pub.length+' of '+events.length+' events published · Select a team for points by event.'
$('leader').textContent=!pub.length?'No results published for this roster.':'Team · '+scored.awards[0].label+' · '+teams[0][1]+' points. Section leaders are provisional.'
$('stars').innerHTML=data.leaders.map(([s,p,n])=>`<div class="tile card"><small class=label>${s}</small><h3>${n}</h3>${p} points</div>`).join('')
function format(e,v){if(v==null)return '';if(e.measure!='Time')return v.toFixed(2)+' m';let x=Math.round(v*100);return pad(Math.floor(x/6000))+':'+pad(Math.floor(x/100)%60)+'.'+pad(x%100)}
function best(e){return e.results.reduce((a,r)=>r.value!=null&&(e.measure=='Time'?r.value<a:r.value>a)?r.value:a,e.record)}
function row(e,mode){let r=e.results[0],info=mode=='schedule'?e.day+' · '+e.venue:mode=='records'?(best(e)!=e.record?'New record':e.results.some(r=>r.flag)?'Record equalled':'College best'):e.results.some(x=>x.place===1)?e.results.filter(x=>x.place===1).map(x=>(x.name||badge(x.team))+(x.name?' · '+badge(x.team):'')).join(' & '):'No finishers';return `<button class=item data-id="${e.id}">${mode=='schedule'?'<span class=rank>'+e.time+'</span>':mode=='records'?'':'<span class=medal>'+(r.place===1?'1st':'–')+'</span>'}<span class=grow>${e.name} · ${e.section}<span class=dim>${info}</span></span>${mode=='schedule'?(r?'Published':''):mode=='records'?format(e,best(e)):format(e,r.value)} <span class=dim>›</span></button>`}
$('latest').innerHTML=pub.slice(-3).reverse().map(e=>row(e)).join('')
$('marks').innerHTML=events.filter(e=>e.record).map(e=>row(e,'records')).join('')
function filters(id,target,source,keys){let bar=$(id);bar.innerHTML='<input type=search placeholder="Search events" aria-label="Search events">'+keys.map(k=>'<select aria-label="'+k+'"><option value="">All '+({day:'days',venue:'venues',category:'categories',section:'sections'})[k]+'</option>'+[...new Set(source.map(e=>e[k]))].map(x=>'<option>'+x+'</option>').join('')+'</select>').join('')+'<button>Reset</button>'
function refresh(){let list=source.filter(e=>e.name.toLowerCase().includes(bar.firstChild.value.toLowerCase().trim())&&keys.every((k,i)=>!bar.children[i+1].value||e[k]==bar.children[i+1].value));$(target).innerHTML=list.map(e=>row(e,id=='controls'?'schedule':'result')).join('')||'<p class=tile>No matching events. Reset your filters to see all events.</p>';$(target).scrollTop=0;if(id=='controls')$('summary').textContent=list.length+' events · Times in IST · General limit '+data.limits.General+' events per student'}
bar.oninput=refresh;bar.lastChild.onclick=()=>{bar.querySelectorAll('input,select').forEach(x=>x.value='');refresh()};refresh()}
filters('controls','agenda',events,['day','section','category','venue']);filters('rf','sheets',pub,['section','category'])
document.onclick=ev=>{let b=ev.target.closest('[data-id],[data-team]');if(!b)return;let t=b.dataset.team;if(t){show(teamName(t)+' · Points',pub.map(e=>'<div class=item><span class=grow>'+e.name+' · '+e.section+'</span>'+e.results.reduce((s,r)=>s+(r.team==t?r.points:0),0)+' pts</div>').join(''));return}
let e=events.find(x=>x.id==b.dataset.id);show(e.name+' · '+e.section,`<p>${e.day} · ${e.time} IST · ${e.venue}<br>${e.category} · Grade ${e.grade} · ${e.capacity} per team<br>${e.individual?'Individual points count':'Team points only'}</p>`+(e.record?'<p>Previous best '+format(e,e.record)+(best(e)!=e.record?' · New record '+format(e,best(e)):'')+'</p>':'')+(e.results.length?'<div class=win><small class=label>Published · Winner</small><h3>'+ (e.results.filter(x=>x.place===1).map(x=>x.name||badge(x.team)).join(' & ')||'No finishers')+'</h3></div>'+e.results.map(r=>`<div class=item><span class=rank>${r.place||'–'}</span><span class=grow>${r.name||badge(r.team)}<span class=dim>${r.bib?r.bib+' · '+badge(r.team):''}${r.flag?' · '+r.flag:''}</span></span>${r.status==='OK'?format(e,r.value):r.status}<b>+${r.points}</b></div>`).join(''):'<p>No published result.</p>'))}

if(!pub.length){$('latest').innerHTML='<p class=tile>No published results.</p>';$('stars').innerHTML='';$('sheets').innerHTML='<p class=tile>No published results.</p>'}
if(!notices.length)$('notices').innerHTML='<p class=tile>No announcements.</p>'
}

const P=document.body.dataset.p,PUB=['index','schedule','results','standings','live','login']
const FILE={setup:'committee-setup',student:'student',home:'leader-team',members:'leader-team',events:'leader-selection',pick:'leader-selection',review:'leader-submit',admin:'committee-events',centre:'committee-results',editor:'committee-results',grading:'committee-results',awards:'committee-results',batch:'committee-publish',documents:'committee-documents'}
const FIRST={'student':'student','leader-team':'home','leader-selection':'events','leader-submit':'review','committee-setup':'setup','committee-events':'admin','committee-results':'centre','committee-publish':'batch','committee-documents':'documents'}
const keepAs=next=>{try{sessionStorage.setItem('arv',JSON.stringify({next,team,role,pupil,chosen,actor}))}catch{}}
const jump=(f,hash='')=>{location.href=f+'.html'+hash}
function route(){
 let v={};try{v=JSON.parse(sessionStorage.getItem('arv'))||{}}catch{}
 if(v.team!==undefined){team=v.team;role=v.role;pupil=v.pupil;chosen=v.chosen;actor=v.actor}
 const go0=go
 go=(next,notice,keep)=>{if(next==='public'){if(PUB.includes(P))return go0(next);return jump('index')}
  const f=FILE[next];keepAs(next);if(f&&f!==P)return jump(f);return go0(next,notice,keep)}
 const site0=showSite;showSite=()=>PUB.includes(P)?site0():jump('index')
 const desk0=openDesk;openDesk=()=>P==='committee-setup'?desk0():(keepAs('setup'),jump('committee-setup'))
 get('setup').onclick=()=>jump('login')
 addEventListener('pagehide',()=>keepAs(typeof page==='string'?page:''))
 if(FIRST[P]){const n=FILE[v.next]===P&&v.next!=='editor'?v.next:FIRST[P];go(n)}
 if(P==='login'){get('publicSite').hidden=true;hub.hidden=false
  hub.innerHTML='<h2>Demo login</h2><p>Demo only. No passwords and no real security.</p>'+[['student','Student'],['leader-team','Team leader'],['committee-setup','Committee: setup'],['committee-events','Committee: events'],['index','Public site']].map(([f,l])=>'<a class="cta primary" style="display:block;margin:10px 0" href="'+f+'.html">'+l+'</a>').join('')}
 if(P==='live')get('stadium').click()
}
const HOME={schedule:'schedule',results:'results',standings:'standings',champions:'standings',records:'standings',home:'index',gallery:'index',news:'index',about6:'index'}
document.addEventListener('click',e=>{const l=e.target.closest('a[href^="#"]');if(!l)return;const id=l.getAttribute('href').slice(1),f=HOME[id]
 if(f&&f!==P&&!(P==='index'&&id==='standings')){e.preventDefault();e.stopPropagation();jump(f,'#'+id)}},true)
boot().then(route)

const files=globalThis.studyFiles
const notes={
11:['Project charter','Objectives, success criteria, scope and authority','Start with the business outcome. The opening is fixed for 24 March, but a successful event must also generate qualified sales opportunities. The target of 25 meetings needs evidence from past conversion rates. Check the CRM after the event.','Use a fixed schedule for the site and short sprints for digital work. Anders can reorder approved priorities. Sindre protects CRM and ERP, the PM protects cost and timing, and Kari approves baseline changes. Treat the break room as a release condition even though someone else provides it.'],
12:['Stakeholder register','Power, interest and conflicting priorities','Power tells us who can change the outcome. Interest tells us how closely to involve them. We combined both to plan engagement, then checked individual veto rights. Consult Hanne and warehouse staff before committing to a floor plan.','G3 · =IF(OR(E3="",F3=""),"",IF(E3>=3,IF(F3>=3,"Manage closely","Keep satisfied"),IF(F3>=3,"Keep informed","Monitor")))\nOR catches missing scores. Nested IF tests power first, then interest. A score of 3 counts as high. A powerful stakeholder with low interest gets targeted updates.'],
17:['Work breakdown structure','Deliverables, work packages and the 100% rule','We decomposed the centre into six branches so each cost and activity can be traced to a deliverable. Check the 100% rule by accounting for all parent scope exactly once across its children. Include governance and closure even when there is no separate invoice.','The workbook is a hierarchy. Trace 1.2.1 to activity A in the schedule and 1.2 to the budget. Dependencies belong in the network.'],
15:['Project network diagram','Predecessors, merge points and critical path','Follow A → D → E → F → H → K → O → Q. E waits for both the permit C and D. In our plan they finish on days 21 and 24, so D controls the start on day 25. C can slip three days.','The arrows are drawn manually. Use the local copy for layout. The Gantt workbook calculates dates. Changing a predecessor label requires updating the relevant MAX and MIN references too.'],
14:['Gantt chart & critical path','CPM, float, crashing and working days','The dry run must finish by day 57. From 60 days, shorten O twice at NOK 7,000 and H once at NOK 8,000. Recheck the longest path after each change. The extra NOK 6,000 for B increases permit float from two to three days. Q still finishes on day 57.','C3 =L3-M3 subtracts days bought. O3 =M3*N3 prices them. I25 =SUM(O3:O19) totals NOK 28,000.\nE7 =MAX(F5,F6)+1 waits for both predecessors. F7 =E7+C7-1 counts the start day, so 16 days from day 25 ends on day 40.\nH3 =MIN(G4,G6,G9,G11,G14,G18)-1 uses the earliest successor late start. G3 =H3-C3+1 works backwards. I3 =G3-E3 measures float. J3 =IF(I3=0,"Y","N") flags critical work.\nD23 =NETWORKDAYS(D22,I22) counts weekdays including both endpoints. D26 =WORKDAY(D22,I24-1) converts day 57 to 23 March. No holiday list is supplied.'],
13:['High-level budget','Direct costs, crash premiums and contingency','NOK 1,342,000 base cost plus 28,000 for crashing leaves 30,000 under the 1.4m ceiling. A 10% reserve on direct costs would require 137,000. Ask Kari to approve a reduced reserve or agree scope savings.','G3 =SUM(D3:F3) totals the row. G9 =SUM(G3:G8) rolls up all branches. G11 =MAX(0,G13-G9) floors the reserve at zero. Check G14 =G13-G12 for a negative balance. G10 =IF(G9=0,0,G11/G9) avoids division by zero and gives 2.19%.'],
16:['Risk register','Scores, owners, triggers and response costs','We linked uncertainty to float and named a trigger for action. Tor monitors the permit. If C takes 19 days, one day of F recovery costs NOK 9,000. At 21 days, two days of F and one of K would exhaust the reserve. Check availability before relying on it.','J3 =IF(OR(H3="",I3=""),"",H3*I3) leaves incomplete assessments blank. Probability 2 × impact 4 gives 8. Compare compressed training at 15. Scores support judgment and do not measure expected loss. O3 =2*9000+12000 prices the fallback.'],
19:['Day 25 status & recovery','Earned value, forecasts, CR-001 and CEO memo','Use approved BAC of NOK 1,364,000. PV 493,250, EV 259,000 and AC 379,000 give SV = EV − PV = −234,250 and CV = EV − AC = −120,000. SPI = EV/PV = 0.525. CPI = EV/AC = 0.683. Excluding 102,000 of unearned costs from AC alone gives a diagnostic CPI of 0.935.','C finishes day 25, pushing Q to day 58. Overlap E and F by one day only with a safe phased release. Alternatively shorten F for 9,000. Forecast EAC = BAC + 3,000 B + 6,000 J + 6,000 sprint 1 + 5,000 P = 1,384,000. A fourth sprint fits the calendar but adds 80,000 and puts the forecast 64,000 above the cap.'],
18:['Earned value S-curve','Planned value, earned value and actual cost','Read vertically at day 25. PV exceeds AC, which exceeds EV. Spending less than planned can hide poor cost performance when even less work was earned. Check the network separately to quantify the delay in days.'],
21:['Team decision log','Six decisions, alternatives and review triggers','Explain each choice through the constraint, the rejected alternative and what would make us reconsider. The permit estimate, B protection and O/H crashes belong to the proposed plan. Fixed pricing, sprint limits and the furniture decision show where supplier risk remains.'],
23:['Toyota purchasing strategy','Kraljic matrix, supplier power and governance','Classify a purchase in its supply market. Use spend and sustained margin contribution for profit impact. Use qualified alternatives, switching time and spare capacity for supply risk. Counting the same stoppage loss on both axes can push a cheap chip into the wrong quadrant.','Strategic · Hybrid and EV packs require joint investment and capacity commitments. Test whether the two technologies have different alternatives.\nBottleneck · Microcontrollers need buffers and independent capacity. Check shared fabrication sites behind two suppliers.\nLeverage · Sheet steel supports competitive allocation. Treat 60/40 as a proposal and test delivered cost and actual backup volume.\nNon-critical · Automate catalogue purchases. Reassess safety-critical fasteners separately.','Agency theory supports verifiable controls when incentives diverge. Stewardship supports shared problem-solving when goals align. After disruption, combine disclosure deadlines and recovery checks with technical support. Relax reporting after demonstrated reliability. Reclassify only if the underlying axes change.'],
10:['Group identification','Submission cover sheet and group details'],20:['AI declaration · Part 1','Declared assistance for project management'],22:['AI declaration · Part 2','Declared assistance for procurement'],
42:['Project foundations','Session 1 · Projects and success'],44:['Stakeholder management','Session 2 · Engagement and priorities'],45:['Project planning','Session 4 · Scope, scheduling and networks'],48:['Resources, cost & risk','Session 5 · Allocation and planning'],49:['Communication','Self-study · Information and teams'],50:['Monitoring & control','Session 7 · Earned value and execution'],51:['Contracting for projects','Session 8 · Project buying and contracts'],33:['Procurement in the value chain','Module 6 · Supply chains'],34:['Business & purchasing strategies','Session 10 · Portfolio analysis'],43:['Buyer–supplier governance','Session 11 · Control and trust'],3:['Written exam brief','Original requirements for both parts'],8:['Toyota case brief','Procurement assignment and supporting material']}
const pages=[
['Project Management','Norsk Bedrifter','Demo Center Kristiansand',[['1.1','Project initiation',11,12],['1.2','Planning & scheduling',17,15,14,13,16],['1.3','Status & recovery',19,18],['','Supporting documents',21,3,0]]],
['Procurement','Toyota','Purchasing strategy & supplier relationships',[['2','Portfolio & governance',23,8],['','Oral summaries',27,28],['','Exam documents',3,0]]],
['Project Management','Project management','Lectures, examples and readings',[['','Lectures',42,44,45,48,49,50,51,30],['','Worked examples & tools',46,47,55,53,32,31,39],['','Reading & course plan',38,40,35]]],
['Procurement','Procurement','Purchasing, contracts and governance',[['','Lectures',33,51,34,43],['','Portfolio examples',36,37],['','Reading & course plan',41,54,52,35]]],
['Excel formulas','Excel formulas','Cell references, calculations and workbook logic',[['','Submitted workbooks',14,13,16,12,17,15],['','Earned value',31,32],['','Original templates',1,2,5,6,7,9,4]]],
['Oral questions','Oral questions','54 questions with follow-ups and model answers',[]],
['Source texts','Source texts','All course, assignment and practice files',[]]]
const ids=files.map((_,i)=>i).filter(i=>files[i][0])
pages[6][3]=['Exam/submission','Exam/','Presentations','PM Oral'].map((s,i)=>['',['Submission','Exam & templates','Course material','Oral practice'][i],...ids.filter(j=>files[j][0].startsWith(s)&&(i!==1||j<10))])
const $=s=>document.querySelector(s),input=$('input'),out=$('article'),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const name=i=>files[i][0].split('/').pop(),title=i=>notes[i]?.[0]||name(i).replace(/\.[^.]+$/,'')
const icon=d=>'<svg width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="'+d+'"/></svg>'
const arrow=icon('M9 6l6 6-6 6'),book=icon('M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14'),folder=icon('M2 6h8l2 2h10v12H2z'),grid=icon('M3 4h18v16H3zM3 10h18M3 15h18M10 10v10'),chat=icon('M3 4h18v13H9l-6 4zM8 9h8M8 13h5')
let p,f,r
function row(i,sub,idx,heading){
let ext=name(i).split('.').pop(),txt=sub??notes[i]?.[1]??name(i)
return '<a class="row" href="#'+p+'/'+i+(idx==null?'':'/'+idx)+'"><i class="'+ext+'">'+(i===29?chat:ext==='xlsx'?grid:icon('M5 2h9l5 5v15H5zM14 2v6h5M9 12h6M9 16h5'))+'</i><div><b>'+esc(heading||title(i))+'</b><small>'+esc(txt)+'</small></div><em>'+ext+'</em>'+arrow+'</a>'
}
const concepts={
42:'A project is temporary and creates a distinct result. Separate delivery success from business benefits. Opening on time is a delivery test. Qualified meetings measure the next commercial outcome.',
44:'Identify who can authorize, influence or block a decision. Map power and interest, then check whose rights or expertise the grid misses. A low-power user can identify a problem that stops site release.',
45:'Start with deliverables and check the 100% rule. Turn work packages into activities, connect dependencies, then estimate durations. The longest path sets the earliest finish. Float measures how much an activity can move without delaying completion.',
48:'Check whether the scheduled activities compete for the same people. Level resources where needed and recalculate the finish. Price acceleration separately from base costs. Link each risk response to an owner, trigger and remaining reserve.',
49:'Match communication to the decision. Send routine updates asynchronously and discuss ambiguous problems directly. Ask the recipient to restate the action, owner and deadline to expose misunderstandings.',
50:'At a common status date, compare the budgeted value of completed work with planned value for schedule performance and actual cost for cost performance. Inspect the critical path before turning a value gap into a date forecast.',
51:'Choose contract terms around the uncertainty each party can control. Fixed pricing gives a clearer price for defined scope. Scrutinize exclusions, site conditions, acceptance criteria and how variations are approved.',
30:'Crash cost per day = (crash cost − normal cost) / (normal duration − crash duration). Compare feasible reductions on the controlling path. Recalculate after each reduction because another path can become critical.',
33:'Map the flow of materials, information and money from upstream suppliers to the customer. A tier-one supplier may appear diversified while its own suppliers depend on one plant. Verify independence below the first tier.',
34:'Translate business priorities into purchasing choices. Compare profit impact and supply risk, investigate bargaining power, then choose a sourcing response. Revisit it when qualification lead times or market capacity change.',
43:'Agency theory asks how to align incentives and verify effort under information asymmetry. Stewardship theory asks when shared goals and autonomy improve performance. Test each explanation against observed disclosure and recovery behavior.',
31:'Use a common reporting date and consistent earning rules. Track PV, EV and AC cumulatively. Compare the exercise workbook with the submitted day-25 calculation before quoting any figures.',
32:'SV = EV − PV and CV = EV − AC measure gaps in money. SPI = EV / PV and CPI = EV / AC measure relative performance. A ratio below one signals a shortfall. State whether remaining work will follow the budget or observed efficiency before forecasting.'}
for(let [id,v] of Object.entries(concepts)) (notes[id]??=[title(+id),name(+id)]).push(v)
const related={11:[0,1,2,3,5],12:[4],17:[6],15:[7,11],14:[7,8,9,10,11],13:[12,13],16:[14,15,16],21:[9,16,17],18:[18,20],19:[18,19,20,21,22,23,24,25,26,27,28,29],23:[30,31,32,36,38,42,45,48,50,53],42:[1],44:[4],45:[6,7],48:[12,14],50:[18,21],51:[16,51],34:[30,33],43:[48,49,50],30:[8]}

const questions=files[29][1]
function qa(i){
const [q,a]=questions[i][1].split('Model answer. '),[h,follow]=q.split('Follow-up. ')
return '<details id="q'+i+'"><summary>'+esc(h)+'</summary><section><strong>Follow-up</strong><p>'+esc(follow)+'</p><strong>Model answer</strong><p>'+esc(a)+'</p></section></details>'
}
function group(t,body,num=''){return '<h2>'+(num?'<span>'+num+'</span>':'')+esc(t)+'</h2><div class="list">'+body+'</div>'}
const overviews=[
[[11,'1.1 · Initiation','We defined success as opening on 24 March and generating qualified meetings. The charter sets the target of 25. The stakeholder register identifies who can approve changes or block release.'],
[14,'1.2 · Planning','We broke scope into deliverables and scheduled the dry run for day 57. Shortening O and H saved three days for NOK 22,000. Another NOK 6,000 for B protected the permit schedule, leaving NOK 30,000 in reserve.'],
[19,'1.3 · Day 25','The approved baseline excludes the extra NOK 6,000. We earned NOK 259,000 against NOK 493,250 planned. The permit delayed the finish by one day. A controlled overlap could recover it. Our NOK 1,384,000 forecast leaves too little for sprint 4.']],
[[23,'Portfolio analysis','We assessed each purchase by its contribution to profit and how difficult it would be to replace the supply. A cheap chip can stop production even when its direct profit impact is low.'],
[23,'Sourcing decisions','Partner on strategic batteries, secure backup capacity for bottleneck chips, use competition for leverage steel and automate routine purchases. Reassess each choice when qualified alternatives change.'],
[23,'Contracts and trust','We combined enforceable disclosure and recovery obligations with joint problem-solving. After disruption, verify capacity and delivery before easing oversight.']],
[[44,'Initiation','Agree on measurable benefits and map stakeholder influence before fixing scope.'],
[45,'Planning','Break scope into deliverables, sequence activities and use float to identify where a delay can move the finish.'],
[50,'Execution and control','Compare planned, earned and actual values at one date. Use the network to check the calendar impact before choosing a recovery action.']],
[[33,'Supply chain','Trace dependencies beyond direct suppliers. Two vendors may rely on the same plant.'],
[34,'Purchasing strategy','Match the sourcing approach to profit impact, supply risk and bargaining power.'],
[43,'Governance','Use agency theory to explain incentives and monitoring. Use stewardship to explain when shared goals support cooperation.']],
[[14,'Schedule','MAX finds the latest predecessor finish. MIN finds the earliest successor late start. Count the start day once.'],
[13,'Budget','SUM rolls up costs. MAX prevents a negative reserve, so check the final balance for overspending.'],
[16,'Risk and stakeholders','IF and OR check for missing inputs. Risk uses probability × impact. Stakeholder engagement depends on which scores reach 3.']],
[[25,'30 project management questions','Practise defending the charter, rebuilding the schedule and explaining the difference between the proposed plan and the approved day-25 baseline.'],
[28,'24 procurement questions','Defend each Toyota placement, explain supplier power and identify evidence that would change your recommendation.']],
[[3,'Assignment and submission','Check requirements in the brief and clarifications. Use the completed files for decisions and calculations. Templates show the original starting point.'],
[35,'Course and practice','Use lecture material for theory and the question bank to rehearse applying it. Model answers include corrections to the submission.']]
]
function overview(i){
 return '<details class="overview" open><summary>Quick summary</summary>'+overviews[i].map(([id,t,v],j)=>'<a href="#'+i+'/'+id+(i===1&&j?'/'+files[23][1].findIndex(([,b])=>b.startsWith(j===1?'3. ':'7. ')):'')+'"><b>'+esc(t)+' ↗</b><p>'+esc(v)+'</p></a>').join('')+'</details>'
}
const shortNotes={
0:'Templates can be adapted. Keep formulas live and put the CPM table in the Gantt workbook. The network diagram shows the dependencies.',
3:'The written brief sets the case constraints and deliverables. Compare the project planning assumptions with the approved data for the day-25 analysis.',
8:'The Toyota case provides the business context for choosing sourcing strategies and explaining how supplier relationships should be governed.',
24:'Review day-25 performance, distinguish earned value from spending and explain how a value shortfall translates into schedule recovery.',
25:'Compare your reasoning with the model responses. Check the assumptions behind each number and identify corrections to the submitted work.',
26:'Practise the main question first, then use the follow-up to challenge the assumptions behind your answer.',
27:'Walk through the Toyota argument from portfolio classification to supplier power, contracts and trust.',
28:'Review Toyota’s four purchase categories and the sourcing response for each quadrant.',
29:'The first 30 questions cover project management. The next 24 cover procurement. Expand a question to reveal its follow-up and model answer.',
35:'Use the course plan to connect lecture topics with sessions and assigned readings.',
36:'The Kraljic matrix separates purchases by profit impact and supply risk. The four combinations call for different sourcing policies.',
37:'Use the examples to practise placing purchases by both axes. Explain how alternative suppliers could change the placement.',
38:'Project leadership involves aligning people around a shared outcome, communicating priorities and resolving conflicts across roles.',
39:'Use the Metro case for application practice. Use the local copy PDF to read the visual case material.',
40:'Consider whose perspective defines project success and how delivery constraints relate to longer-term benefits.',
41:'Purchasing strategy connects business priorities to supplier selection, negotiating power and the management of supply exposure.',
46:'Supplementary planning material for Session 4. Use it alongside the scope breakdown and scheduling exercises.',
52:'Stewardship theory explains why managers may pursue shared organizational goals. Consider when autonomy and trust can support performance.',
53:'Three-point estimation uses optimistic, most likely and pessimistic outcomes to make uncertainty visible. Explain the weighting before quoting an estimate.',
54:'Kraljic’s approach moves from classifying purchases to analysing the supply market, assessing bargaining power and developing action plans.',
55:'Follow the arrows from activities to successors. At a merge, every required predecessor must finish before the next activity starts.'}
shortNotes[47]=shortNotes[46]
for(const [template,source] of [[1,14],[2,13],[4,11],[5,15],[6,16],[7,12],[9,17]])shortNotes[template]='Original template for '+notes[source][1].toLowerCase()+'. Use the submitted '+title(source)+' for the team’s decisions.'

// The first 30 practice questions follow the order of the Part I submission.
const pmParts=[
 [1.1,'Initiation','Charter & stakeholders',0,6,'25 meetings · 24 March','We fixed the opening date and defined success through qualified CRM bookings. Kari approves baseline changes. Anders owns the commercial outcome.'],
 [1.2,'Planning','CPM, cost & risk',6,18,'Day 57 · NOK 30,000 reserve','We cut three days from the critical path for NOK 22,000. Another NOK 6,000 protected the permit schedule. Our proposed direct cost was NOK 1,370,000.'],
 [1.3,'Day 25','EVM & recovery',18,30,'SPI 0.525 · CPI 0.683','Use the approved BAC of NOK 1,364,000. PV was 493,250, EV was 259,000 and AC was 379,000. The permit cost us one day. Our forecast was NOK 1,384,000.']
]
const pmTopics=[
 '25 meetings','Success criteria','Scope trade-offs','Break room','Decision rights','Hybrid approach',
 'WBS · 100% rule','CPM & float','Crashing O + H','Crashing B','Permit estimate','Excel formulas',
 'Budget · 2.2%','Shared reserve','Risk score','Early recruitment','Fixed price','Expedite G',
 'PV · EV · AC','Progress on P','SPI vs delay','Adjusted CPI','Cost overrun','EAC forecast',
 'Permit delay','Overlap E + F','Fallback timing','Manual export','Sprint 4','CEO memo'
]
function pmNav(active){
 return '<nav class="pmnav" aria-label="Project management sections">'+pmParts.map(([id,t,sub])=>
  '<a href="#0/'+id+'"'+(active===id?' aria-current="page"':'')+'><b>'+id+' '+t+'</b><small>'+sub+'</small></a>').join('')+'</nav>'
}
function pmView(part,choice){
 const [id,t,,start,end,headline,short]=part
 const selected=Number.isInteger(choice)&&choice>start&&choice<=end?choice-1:-1
 const groupIndex=pmParts.indexOf(part)
 const sources=pages[0][3][groupIndex].slice(2).concat([21,3])
 const topics=pmTopics.slice(start,end).map((topic,k)=>{
  const i=k+start
  return '<a '+(i===selected?'aria-current="true" ':'')+'href="#0/'+id+'/'+(i+1)+'">'+topic+'</a>'
 }).join('')
 let answer='<div class="pmanswer"><strong>'+headline+'</strong><p>'+short+'</p></div>'
 if(selected>=0){
  const [prompt,model]=questions[selected][1].split('Model answer. ')
  const [q,follow]=prompt.split('Follow-up. ')
  answer='<div class="pmanswer"><strong>'+pmTopics[selected]+'</strong><h2>'+esc(q.replace(/^\d+\. /,''))+'</h2><p>'+esc(model)+'</p><details><summary>Examiner follow-up</summary><p>'+esc(follow)+'</p></details></div>'
 }
 return pmNav(id)+answer+'<h2>'+id+' · '+t+' questions</h2><div class="pmtopics">'+topics+(id===1.3?'<a href="#0/1.2/18">Expedite G</a><a href="#0/1.2/10">Baseline change</a>':'')+'</div>'+
 group('Files & calculations',sources.map(i=>row(i)).join(''))+'<a class="pmall" href="#0">← All project management files</a>'
}

function render(){
;[p=0,f,r]=location.hash.slice(1).split('/').filter(Boolean).map(Number)
if(!pages[p])p=0
const query=input.value.trim()
input.value=''
document.body.classList.remove('open')
let [label,h,desc,groups]=pages[p]
$('aside').innerHTML='<a class="brand" href="#0"><i>'+book+'</i>IND416</a>'+pages.map(([t],i)=>(['Exam assignment','','Course content','','Study tools','',''][i]?'<h4>'+['Exam assignment','','Course content','','Study tools','',''][i]+'</h4>':'')+'<a class="nav '+(i===p?'on':'')+'" href="#'+i+'">'+[folder,folder,book,book,grid,chat,folder][i]+t+'</a>').join('')+'<footer><u></u> Study library</footer>'
$('#crumb').innerHTML=(p<2?'Exam assignment':p<4?'Course content':'Study tools')+arrow+'<a href="#'+p+'">'+label+'</a>'
const part=p===0&&pmParts.find(x=>x[0]===f)
if(part){
 out.innerHTML=pmView(part,r)
 scrollTo(0,0)
 return
}
const activePart=p===0&&pmParts.find((_,j)=>pages[0][3][j].slice(2).includes(f))
if(files[f]?.[0]){
let [path,rows]=files[f],info=notes[f]||[],link=encodeURI(path)
let selected=r!=null&&r>=0
out.innerHTML=(p===0?pmNav(activePart?.[0]):'')+'<a class="back" href="#'+p+'">← &nbsp; '+label+'</a><h1>'+esc(title(f))+'</h1><small>'+esc(name(f))+'</small>'+
[info[2]||shortNotes[f]||info[1],...info.slice(3)].map((v,i)=>'<section class="guide"><strong>'+['Quick summary',name(f).endsWith('xlsx')&&![15,17].includes(f)?'Excel walkthrough':'Decision logic','Governance'][i]+'</strong>'+v.split('\n').map(l=>'<p>'+esc(l)+'</p>').join('')+'</section>').join('')+
(related[f]?'<h2>Oral defence</h2>'+related[f].map(qa).join(''):'')+
(path.endsWith('png')?'<img src="'+link+'">':'')+
(f===29?questions.map((_,i)=>qa(i)).join(''):group('Source text',rows.map(([a,b],i)=>'<section id="r'+i+'" class="'+(r===i?'hit':'')+'">'+(a?'<strong>'+esc(a)+'</strong>':'')+'<p>'+esc(b||(!a||!rows.some(x=>x[1])?'Visual material is available in the local edition.':''))+'</p></section>').join('')))
reveal(selected,query)
return
}
out.innerHTML=(p===0?pmNav():'')+'<h1>'+label+'</h1>'+(p<2?'<div class="hero '+(p?'toy':'')+'"><strong>PART 0'+(p+1)+'</strong><h3>'+h+'</h3><div>'+desc+'</div><a href="#'+p+'/'+(p?8:3)+'">View exam brief &nbsp; ↗</a></div>':'<p>'+desc+'</p>')+
overview(p)+
(p===1?group('Kraljic matrix',[10,17,24,31].map((i,j)=>{const ix=files[23][1].findIndex(([a,b])=>b.startsWith((3+j)+'. '));return row(23,['Strategic','Bottleneck','Leverage','Non-critical'][j],ix,['Batteries','Microcontrollers','Sheet steel','Routine purchases'][j])}).join('')):'')+
(p===5?'<div class="jump"><button onclick="document.getElementById(&quot;q0&quot;).scrollIntoView()">Project management · 30</button><button onclick="document.getElementById(&quot;q30&quot;).scrollIntoView()">Procurement · 24</button></div>'+questions.map(([t],i)=>(i%6===0?'<h2>'+(i<30?'PM':'Procurement')+' · '+t+'</h2>':'')+qa(i)).join('')+group('Practice material',[24,25,26,27,28,29].map(i=>row(i)).join('')):groups.map(([n,t,...list])=>group(t,list.map(i=>row(i)).join(''),n)).join(''))
scrollTo(0,0)
}
const clean=s=>s.toLowerCase().replace(/(\d),(?=\d{3})/g,'$1').replace(/\s+/g,' ')
const index=ids.flatMap(i=>[[i,-1,[title(i),name(i),shortNotes[i]||'',...(notes[i]||[]).slice(1)].join(' ')],...files[i][1].map(([a,b],j)=>[i,j,a+' '+b])]).map(x=>[...x,clean(x[2])])
function ranges(text,words){
 const offsets=[],normalized=clean(text)
 for(let i=0;i<text.length;i++){
  if(text[i]===','&&/\d/.test(text[i-1])&&/^\d{3}/.test(text.slice(i+1,i+4)))continue
  if(/\s/.test(text[i])&&i&&/\s/.test(text[i-1]))continue
  offsets.push(i)
 }
 offsets.push(text.length)
 const found=[]
 for(const word of words){
  for(let pos=normalized.indexOf(word);pos>=0;pos=normalized.indexOf(word,pos+word.length)){
   found.push([offsets[pos],offsets[pos+word.length]])
  }
 }
 return merge(found)
}
function merge(items){
 const output=[]
 for(const pair of items.sort((a,b)=>a[0]-b[0])){
  const prev=output.at(-1)
  if(prev&&prev[1]>=pair[0])prev[1]=Math.max(prev[1],pair[1])
  else output.push(pair)
 }
 return output
}
function highlight(text,words){
 let html='',cursor=0
 for(const [start,end] of ranges(text,words)){
  html+=esc(text.slice(cursor,start))+'<mark>'+esc(text.slice(start,end))+'</mark>'
  cursor=end
 }
 return html+esc(text.slice(cursor))
}
function excerpt(text,q,words){
 text=text.replace(/\s+/g,' ').trim()
 const terms=clean(text).includes(q)?[q]:words
 const windows=merge(terms.map(term=>{
  const [a,b]=ranges(text,[term])[0]
  let start=Math.max(0,a-68),end=Math.min(text.length,b+100)
  while(start&&a-start<88&&text[start-1]!==' ')start--
  while(end<text.length&&end-b<120&&text[end]!==' ')end++
  return [start,end]
 }))
 return (windows[0][0]?'… ':'')+windows.map(([a,b])=>highlight(text.slice(a,b),words)).join(' … ')+(windows.at(-1)[1]<text.length?' …':'')
}
function searchResult([i,j,text],q,words){
 const [path,rows]=files[i]
 const location=j<0?'Overview':i===29?rows[j][0]+' · Q'+(j%30+1):rows[j][0]||'Paragraph '+(j+1)
 const origin=path.startsWith('Exam/submission/')?path.split('/').slice(2,-1).join(' · '):path.split('/')[0]
 return '<a class="row result" href="#'+p+'/'+i+'/'+j+'"><div><div class="trail">'+esc(origin)+' · '+esc(location)+'</div><b>'+highlight(title(i),words)+'</b><div class="excerpt">'+excerpt(text,q,words)+'</div></div>'+arrow+'</a>'
}
function reveal(selected,query){
 const target=selected?document.getElementById((f===29?'q':'r')+r):null
 if(target)target.open=true
 let first
 if(query){
  const words=clean(query).split(' ')
  const nodes=target?target.querySelectorAll('summary,strong,p'):out.querySelectorAll('h1,.guide strong,.guide p')
  for(const node of nodes){
   node.innerHTML=highlight(node.textContent,words)
   first??=node.querySelector('mark')
  }
 }
 if(first)first.scrollIntoView({block:'center'})
 else if(target)target.scrollIntoView()
 else scrollTo(0,0)
}
input.oninput=()=>{
const q=clean(input.value.trim())
if(!q){render();return}
const words=q.split(' ')
let results=index.filter(x=>words.every(w=>x[3].includes(w))).sort((a,b)=>score(b)-score(a))
function score([i,j,,v]){return (j<0?6:0)+(v.includes(q)?3:0)+(i>=10&&i<=23?2:0)+(i===29?1:0)}
out.innerHTML='<h1>Search results</h1><p>'+results.length+' matches across all materials</p><div class="list">'+results.map(item=>searchResult(item,q,words)).join('')+'</div>'
scrollTo(0,0)
}
window.onkeydown=e=>{if((e.metaKey||e.ctrlKey)&&e.key==='k'||e.key==='/'&&document.activeElement!==input){e.preventDefault();input.select();input.focus()}if(e.key==='Escape'){input.blur();render()}if(e.key==='Enter'&&document.activeElement===input&&input.value)$('.row')?.click()}
window.onhashchange=render
document.onclick=e=>{let a=e.target.closest('a');if(a?.hash===location.hash&&a.hash)render();if(a)input.blur()}
$('#menu').onclick=()=>document.body.classList.toggle('open')
render()

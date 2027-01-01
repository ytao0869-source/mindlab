// Run from a checkout with Node. No browser storage, credentials, network or paid APIs.
// Exercises the app's own local registries and grader without starting the UI.
const fs = require('node:fs')
const path = require('node:path')
const source = name => fs.readFileSync(path.join(__dirname, '..', name), 'utf8')

function simulate() {
  const document = {
    createElement: () => ({
      relList: {supports: () => true},
      setAttribute(){}, removeAttribute(){}, style:{}
    }),
    addEventListener(){}, querySelectorAll: () => [],
    documentElement: { style: {}, setAttribute(){} }
  }
  const storage = {getItem: () => null, setItem(){}, removeItem(){}}
  const window = {
    document, localStorage: storage, addEventListener(){}, removeEventListener(){},
    location:{hash:'#home'}, matchMedia:()=>({matches:false}), innerWidth:375
  }
  const globals = {window, document, localStorage:storage, navigator:{userAgent:'offline-test'},
    self:window, location:window.location, fetch(){throw Error('unexpected network request')}}
  const html=source('index.html')
  const tag='<script type="module">'
  const start=html.indexOf(tag), end=html.lastIndexOf('void sfRestore().finally(')
  if(start<0 || end<=start)throw Error('app boundaries changed')
  const code=html.slice(start+tag.length,end)
  const offline=source('math-solutions.js')+'\n'+source('math-foundations.js')
  Function('window',offline)(window)
  return Function(...Object.keys(globals),'"use strict";'+code+
    ';return {Go,Sc,CHLessons,chId,chTest,aqGrade,mlExplainFor,mlTransferPool,MLLive,hmLoad,hmSave,hmPlan,hmQueue,hmItems,hmRecord,hmUsed,uiLessonDone,mlTrainNext}')(...Object.values(globals))
}

function verify(){
  const app=simulate()
  const {Go, CHLessons, chId, chTest, aqGrade, mlExplainFor, mlTransferPool, MLLive}=app
  const ensure=(ok,label)=>{if(!ok)throw Error(label)}
  ensure(new Set(CHLessons.map(c=>c.id)).size===CHLessons.length,"duplicate lesson IDs")
  ensure(Go.size===app.Sc.bundle.nodes.length && Go.size===app.Sc.subjects.find(s=>s.id==="math").catalog,"catalog counts")
  const ids=new Set()
  let edges=0
  function visit(id,path=[]){
    ensure(!path.includes(id)&&Go.has(id),"bad prerequisite path: "+path.concat(id).join(" > "))
    if(ids.has(id))return
    ids.add(id)
    const n=Go.get(id)
    ensure(chId(id)>=0,"no lesson: "+id)
    edges+=n.prerequisites.length
    for(const dep of n.prerequisites)visit(dep,[...path,id])
  }
  for(const id of Go.keys())visit(id)
  // Independent checks by chapter number. Do not derive these from the question bank.
  const groups=[
    // 218–225
    [4,0,2+6,3*6-2*2],[1000/100,6*20,200000/50000,9000/3],
    [116/2,9,2*32,3*(8/2)-1],[7,68,14/2+1,112/4],
    [16/2,2*6,2*Math.sqrt(25-16),38],[4,180-40-70,Math.hypot(6,8),5*Math.sqrt(169-25)/2],
    [5,2*4,10*12/2,Math.max(2,1)+Math.max(1,4)+Math.max(3,2)],[4,2*7,(5+5+6)*9,5*Math.hypot(5,12)],
    // 226–231
    [7,13-6,12-4,(12-3)-(10-6)],[2*1**2,4*5,2*2**2,4*(3**2-1)],
    [(2+4)/2,2.5,1.5,Math.log2(4/(.125*2))],[10*.35,8,(14+16)/2,4],
    [4,2*4,3*3**2*2,-2*2*(10-2*3)],[(-2)**2+9,8-2*3,5/2,3+4/(1+4+16-49/3)*(3-7/3)],
    // 232–239
    [10+4,10-6,18+25,50-2*16],[6*5,60*2,60-48+16,38+35-60],
    [3,7,6,6-4+3],[30,12+8,3,24-18+24+6],[3*1000,2*1000-900,(1000-80)/2,(500-100)/2],
    [7*10000,3500000/10000,5006*10000+90,10000-8000],[60,900,(50-48)*12,9*50-430],[90/2,90-25,90-38,(2+4)*150*2],
    // 240–247
    [180,18/60,Math.floor(23+17+83/60),180*60-128*60-35-.5],
    [9,54/2,10*6/4,14*1.5],[11,18/2,(8+10+14)/2,27*4/3],
    [2*9,13/2,6/2,(16**2+8**2)/(2*16)],[2*4,64/2,2*48/32,10/2-6*8/24],
    [360/6,18/2,42/3,2*6**2],[2*3,-4*-3,(7+1)/2,9/.25],[2,5,16-15,180-70],
    // 248–255
    [Math.log(27)/Math.log(9),.301*3,Math.log(32)/Math.log(.25),4],
    [3*3,3,7-2,3*-2],[12,4.5*2,5*6*4,2*(8+2*(13-8))],
    [4*4**2,4*6**3/3,Math.sqrt(75/3),Math.cbrt(8*2**3)],
    [4,8*5/2,4*7*5+100+16,(64+16+Math.sqrt(64*16))*2],
    [Math.sqrt(25),45/5,3**2,(2*(1+9)+6*(5+1))/8],[0,36/9,(5-3)/2,16+9+16],
    [0,90,180-60,(135+75)%180],
    // 256–267
    [10-6,9+5,12-7,8+7-6],[(64+28)%10,7-1,398+475,700-346],
    [4*5,27/9,7*8,6*8/6],[Math.floor(4*6/10),47*30,206*15,48*18],
    [2,606/3,Math.floor(940/28),1000%32],[3,21/3,8-5+1,9+2*5],
    [1,2,7-3,2+3+4],[2,10,15-7,Array.from({length:51},(_,i)=>i+100).filter(n=>!(n%30)).length],
    [3/5,100/5,1.2-3/8*.8,(.75-1/3)/(5/6)],[.6*90,.3*200,18/.2,100*(1-.9*.8)],
    [4*4,6*4*2,12/2,6*8+3**2],[90/3,18*7/3,4**2*9/3,30*12/3/20],
    // 268–277
    [8.4,100*.01,7.6-.05,3200+50-1],[4*6/3,1/5,36*7/12,9*4/(10-4)],
    [50*.618,1-.618,13*5-8**2,100],[180,-1,3,-135+45+225],
    [1-1/6,0,2/3/(1-1/9),1.5/2],[30,2*.5*.5,.25,(Math.sin(Math.PI*5/12)+Math.sin(Math.PI/12))**2],
    [(1+.6)/2,(1-1/3)/2,-Math.sqrt((1+7/25)/2),Math.sqrt(1.6/.4)],
    [7,Math.abs(-6),11/5,21-49/3],[-1,1/8,-1/4,2-4*.25],[0,-1/3,(2*2-7)/4,2],
    // 278–282
    [0,6-4,8-3+1,4+5-1],[6,200,12-4,3*30+16-100],
    [7,4,1-2/7-3/7,1-.3-.2],[4*10000,.8*100,250*120/10000,(60-12)/8],[5,1/4,3,-1],
    [1+1+1,1+1,3+4-2-1,(8-5)-(3-2)], // math.p.sortby
    [12-3,12-10+2,12-3,8+3], // math.p.clockdir
    [3*(-5),2+3,2*(-4)+(-5)*(-3),6*8], // math.j.polymul
    [(4*3+2*6)/6,(92+80*3)/4,(12*15+8*25)/20,3*(8-4)/(10-8)], // math.j.weighted
    [360*15/45,360*15/100,360*(2+3)/(2+3+4),132*24/(360-84-132)], // math.j.pie
    [-4+2,2-(-5),Math.hypot(-4-1,-10-2),2+Math.sqrt(25-9)], // math.h.complexplane
    [18-5,31,7,50-12], // math.h.randomdraw
    [7*(8-5),Math.log2(32/8),[1,2,3,4,5,6].find(n=>2**n>4*n+8),(2**8-2**4)/Math.log2(8/4)], // math.h.growthcmp
    [5*4,9/3,2+(5-2)*2,9*4*(9/6)-6*4], // math.p.gridzoom
    [Math.floor(Math.sqrt(11)),-39/100,Math.round(Math.sqrt(8)*10)/10,Math.round((1-Math.sqrt(3))*10)/10], // math.j.quadapprox
    [Math.abs(-5-3),Math.hypot(6,8),3-Math.sqrt(169-25),(1+16-9)/8], // math.h.pointdist
    [Math.hypot(5,12),6/2,4**2+3**2-4**2/2,21-12**2/9], // math.h.line3dist
    [5*6/15,2*3/12,2.8*20/8,1/10], // math.h.hypermean
    [150/30,200/8,Math.max(135/9,120/6),14-4-(120-30)/15], // math.p.mapplan
    [15/10,180/5,100*(50-40)/50,(80*7*.75-290)/2], // math.p.waterplan
    [800-120,2,72*100/(130-6-4),(28+80-64)*100/80], // math.j.survey
    [14-10,[5,6,8,8,9,10,11,12].filter(x=>x>=8&&x<12).length,50-17-6,Math.max(3+7,4+6)], // math.j.freqhist
    [Math.round(100*Math.cos(40*Math.PI/180))/100,90/2,Math.round(Math.acos(9/15)*1800/Math.PI)/10,Math.round((24*Math.tan(32*Math.PI/180)+1.6)*10)/10], // math.j.anglecalc
  ]
  // Addresses are permanent. Only append to this list.
  const expectedIds=[
    "math.h.set", "math.h.setrel", "math.h.setops", "math.h.logic", "math.h.quant", "math.p.fracadd",
    "math.j.ratadd", "math.j.power", "math.j.bracket", "math.j.lineq", "math.j.ineq", "math.j.ineqsys",
    "math.j.sys", "math.j.factor", "math.j.rationaleq", "math.j.quadeq", "math.j.slope", "math.j.quadgraph",
    "math.j.pyth", "math.j.domain", "math.j.listprob", "math.b.expression", "math.b.sign", "math.b.graph",
    "math.b.proof", "math.h.ineqprop", "math.h.quadineq", "math.h.amgm", "math.h.function", "math.h.dom",
    "math.h.range", "math.h.monotone", "math.h.parity", "math.h.power", "math.h.piecewise", "math.h.exponent",
    "math.h.expfunc", "math.h.log", "math.h.logfunc", "math.h.expmodel", "math.h.zero", "math.h.angle",
    "math.h.trigdef", "math.h.trigid", "math.h.triggraph", "math.h.sinadd", "math.h.doubleangle", "math.h.trigtransform",
    "math.h.trigmodel", "math.h.vec", "math.h.vecscale", "math.h.veccoords", "math.h.dot", "math.h.sine",
    "math.h.cosine", "math.h.complex", "math.h.complexops", "math.h.solid", "math.h.spacepos", "math.h.parallel3",
    "math.h.perp3", "math.h.solidcalc", "math.h.sampling", "math.h.hist", "math.h.est", "math.h.sample",
    "math.h.classic", "math.h.ind", "math.h.vec3", "math.h.dot3", "math.h.normal", "math.h.spaceangle",
    "math.h.spacedist", "math.h.lineslope", "math.h.lineeq", "math.h.linepos", "math.h.circleeq", "math.h.linecircle",
    "math.h.circles", "math.h.ellipse", "math.h.hyperbola", "math.h.parabola", "math.h.conicline", "math.h.conicparam",
    "math.h.seq", "math.h.arith", "math.h.geom", "math.h.sumseq", "math.h.recur", "math.h.derivdef",
    "math.h.derivcalc", "math.h.derivmono", "math.h.derivopt", "math.h.derivparam", "math.h.count", "math.h.perm",
    "math.h.comb", "math.h.binom", "math.h.conditional", "math.h.totalprob", "math.h.rv", "math.h.expect",
    "math.h.binomial", "math.h.hypergeom", "math.h.normaldist", "math.h.correlation", "math.h.regression", "math.h.independtest",
    "math.g.mixfunction", "math.g.mixderiv", "math.g.parameter", "math.g.trigvec", "math.g.spatial", "math.g.conic",
    "math.g.seq", "math.g.prob", "math.g.data", "math.g.model", "math.p.place", "math.p.addsub",
    "math.p.multiply", "math.p.divide", "math.p.order", "math.p.laws", "math.p.factor", "math.p.gcd",
    "math.p.fraction", "math.p.fracequiv", "math.p.fracmul", "math.j.signed", "math.j.abs", "math.j.ratmul",
    "math.j.root", "math.j.real", "math.j.rad", "math.j.expr", "math.j.term", "math.j.explaw",
    "math.j.ident", "math.j.radcalc", "math.j.rationalexpr", "math.j.rationalcalc", "math.j.complete", "math.j.formula",
    "math.j.vieta", "math.j.quadmodel", "math.p.coord", "math.j.coord", "math.j.coordchange", "math.j.function",
    "math.j.graph", "math.j.linearform", "math.j.intercept", "math.j.linegraph", "math.j.fitline", "math.j.linecross",
    "math.j.inverse", "math.j.inversegraph", "math.j.inversemodel", "math.j.linemodel", "math.j.quadzero", "math.j.quadfit",
    "math.j.quadopt", "math.p.decimal", "math.p.decimalcalc", "math.p.percent", "math.p.ratio", "math.p.prop",
    "math.j.sci", "math.p.unit", "math.p.word", "math.p.symbol", "math.p.eq", "math.j.eqmodel",
    "math.j.ineqmodel", "math.p.angle", "math.p.perim", "math.p.area", "math.p.circle", "math.p.volume",
    "math.p.motion", "math.j.segment", "math.j.parallel", "math.j.proof", "math.j.triangle", "math.j.congruent",
    "math.j.congprop", "math.j.isosceles", "math.j.pythrev", "math.j.sym", "math.j.rotate", "math.j.simscale",
    "math.j.simprove", "math.j.simarea", "math.j.polygon", "math.j.para", "math.j.specialquad", "math.j.circle",
    "math.j.inscribed", "math.j.tangent", "math.j.arcsector", "math.j.trigratio", "math.j.specialangle", "math.j.solve_rt",
    "math.p.collect", "math.p.chart", "math.p.avg", "math.p.chance", "math.j.sample", "math.j.freq",
    "math.j.statgraph", "math.j.center", "math.j.var", "math.j.quartile", "math.j.event", "math.j.tree",
    "math.j.freqprob", "math.p.figures", "math.p.scale", "math.j.bisector", "math.j.constructangle", "math.j.constructline",
    "math.j.constructtri", "math.j.projection", "math.j.net", "math.j.box", "math.j.cluster", "math.h.bisect",
    "math.h.percentile", "math.h.composite", "math.h.leastsq", "math.p.money", "math.p.clock", "math.p.direction",
    "math.p.calendar", "math.p.mass", "math.p.bignum", "math.p.estimate", "math.p.bearing", "math.j.dms",
    "math.j.median", "math.j.midline", "math.j.circum", "math.j.incentre", "math.j.regular", "math.j.homothety",
    "math.j.contra", "math.h.changebase", "math.h.basis2", "math.h.oblique", "math.h.sphere", "math.h.frustum",
    "math.h.poolvar", "math.h.basis3", "math.h.inclination", "math.p.ten", "math.p.column", "math.p.table",
    "math.p.longmul", "math.p.longdiv", "math.p.tritype", "math.p.quadtype", "math.p.divisible", "math.p.convert",
    "math.p.discount", "math.p.wrap", "math.p.cone", "math.j.precision", "math.j.transversals", "math.j.golden",
    "math.h.tangraph", "math.h.tanadd", "math.h.prod", "math.h.half", "math.h.proj", "math.h.limitroots",
    "math.h.quotient", "math.p.count", "math.p.length", "math.p.parts", "math.p.land", "math.h.derivtable",
    "math.p.sortby",
    "math.p.clockdir",
    "math.j.polymul",
    "math.j.weighted",
    "math.j.pie",
    "math.h.complexplane",
    "math.h.randomdraw",
    "math.h.growthcmp",
    "math.p.gridzoom",
    "math.j.quadapprox",
    "math.h.pointdist",
    "math.h.line3dist",
    "math.h.hypermean",
    "math.p.mapplan",
    "math.p.waterplan",
    "math.j.survey",
    "math.j.freqhist",
    "math.j.anglecalc",
  ]
  let count=0,variants=0,states=0
  const byStage={}
  for(const [i,c] of CHLessons.entries()){
    const id=c.id, stage=Go.get(id)?.stage
    ensure(chId(id)===i&&stage&&expectedIds[i]===id,"changed chapter "+(i+1))
    byStage[stage]=(byStage[stage]||0)+1
    const quiz=chTest(c)
    ensure(quiz.length===4&&new Set(quiz.map(q=>q.prompt)).size===4,id+" independent questions")
    quiz.forEach((q,j)=>{
      ensure(mlExplainFor(q)?.length>=3,id+" explanation "+j)
      const right=q.kind==="number"?q.answer:q.correct
      const wrong=q.kind==="number"?"-99873":(q.correct+1)%q.options.length
      ensure(aqGrade(q,String(right))&&!aqGrade(q,String(wrong)),id+" grading "+j)
      if(groups[i-217]){
        ensure(aqGrade(q,String(groups[i-217][j])),id+" independent calculation "+j)
        count++
      }
    })
    if(i<217)continue
    ensure(c.examples.length===3&&c.examples.every(r=>r.length===7&&r.every(t=>String(t).length)),id+" example structure")
    const pool=mlTransferPool(id)
    ensure(pool.length===12&&new Set(pool.map(q=>q.prompt)).size===12&&pool.every(q=>aqGrade(q,q.answer)),id+" practice")
    variants+=pool.length
    const [,choices,lab]=c.lab
    const results=choices.map(x=>lab(x)[0])
    ensure(results.includes(true)&&results.includes(false),id+" experiment")
    states+=choices.length
  }
  ensure(count===(expectedIds.length-217)*4&&expectedIds.length===CHLessons.length,"missing lesson or checks")
  for(const [id,bad,first,second] of [["j.quadeq",-3,-2,4],["h.sine",2,1,5],["h.parabola",-6,-4,4],["h.derivopt",-2,-1,2],["g.model",1,7,8],["h.function",2,-3,3]]){
    const c=CHLessons[chId("math."+id)]
    const pass=seen=>MLLive(c,{x:seen.at(-1),seen},()=>{}).at(-1)
    ensure(!pass([bad,first])&&!pass([first,first])&&pass([first,second]),id+" distinct lab solutions")
  }
  for(const [alias,id] of [["j.syselim","j.sys"],["j.quadfactor","j.quadeq"]])
    ensure(chId("math."+alias)===chId("math."+id),alias+" shared lesson")
  // Concrete target sets, guided steps and independent transfer checks for lessons from 283 on.
  const added=[
    ["按形状",[2,1,2,3,5,4],k=>k+1+3],
    ["朝南",[3,6,3,6,3,11],k=>k+1<=6?k+7:k-5],
    [4,[3,6,-3,-1,8,11],k=>5-(k+1)],
    [7,[12,3,32,86,540,90],k=>((50+3*k)*2+(65+3*k)*4)/6],
    [216,[10,90,72,198,40,180],k=>360*(k+7)/60],
    [4,[-1,3,-4,3,6,10],k=>4-(-k-2)],
    [6,[23,20,19,6,12,4],k=>14+k],
    [4,[3,8,2,16,4,5],k=>k%4+1],
    [4,[9,6,3,4,3,6],k=>2*k+4],
    [1.8,[-2,3,-.16,.1,2.65,2.6],k=>Math.floor(Math.sqrt((k+2)**2+2))],
    [3,[4,16,4,5,52,4],k=>3**2+(k+1-(-1))**2],
    [3,[6,5,6,3,2,17],k=>(k+1)**2+3**2],
    [4,[40,2,6,.5,.3,9],k=>4*(k+1)/16],
    [12,[15,6,4,7,20,9],k=>2+k%6],
    [460,[72,24,35,5,9,255],k=>12+k],
    ["9和20",[2,9,48,50,32,52],k=>67+k-3-4],
    [4,[5,3,3,5,12,50],k=>40+k-12-15],
    ["arctan(4/3)",[50,6,.75,37,.8,53.1],k=>Math.round(10*Number(Math.tan((21+3*k)*Math.PI/180).toFixed(6)))]
  ]
  ensure(added.length===CHLessons.length-282,"missing guided checks")
  for(const [j,[target,steps,transfer]] of added.entries()){
    const c=CHLessons[j+282], [goal,values,lab]=c.lab
    ensure(goal&&values.includes(target)&&values.every(v=>lab(v)[0]===(v===target)),c.id+" lab target")
    const answers=c.examples.flatMap(r=>[r[2],r[5]])
    ensure(steps.every((x,k)=>x===Number(answers[k])),c.id+" guided answers")
    ensure(mlTransferPool(c.id).every((q,k)=>aqGrade(q,String(transfer(k)))),c.id+" transfer answers")
  }
  // Keep the course/source ledger synchronized. Source scope needs editorial review.
  const ledger=source("MATH-COVERAGE.md").split(/\r?\n/)
  const coverage=new Set()
  for(const row of ledger){
    const cells=row.split(" | ")
    const id=cells[0].startsWith("math.")?cells[0]:cells[1]
    if(!id?.startsWith("math."))continue
    ensure(cells.length===5&&Go.has(id)&&!coverage.has(id),"duplicate or unknown ledger ID "+id)
    ensure(row.includes("https://ytao0869-source.github.io/mindlab/#chapter/"+(chId(id)+1)+"/free)"),"ledger link "+id)
    ensure(cells[3]===(Go.get(id).prerequisites.map(d=>d.slice(5)).join("、")||"无"),"ledger prerequisites "+id)
    ensure(/^(义教25|高中25|项目衔接)/.test(cells[4]),"ledger source "+id)
    coverage.add(id)
  }
  ensure(coverage.size===Go.size,"incomplete ledger")
  for(const [stage,num] of Object.entries(byStage)){
    const total=[...Go.values()].filter(n=>n.stage===stage).length
    ensure(ledger.includes([stage,total,num,num*4].join(" | ")),"stage count "+stage)
  }
  ensure(ledger.includes(["合计",Go.size,CHLessons.length,CHLessons.length*4].join(" | ")),"ledger total")
  ensure(ledger.some(row=>row.includes("、"+edges+" 条直接先修边")),"ledger edge count")
  const state=app.hmLoad(), paper=app.hmItems(state.screen)
  state.screen.done=true
  state.screen.answers=Object.fromEntries(paper.map(q=>[q.id,{status:"right"}]))
  const plan=app.hmPlan(state,app.Sc.bundle.nodes,paper)
  const positions=new Map(plan.map((x,i)=>[x.id,i]))
  ensure(positions.size===plan.length,"duplicate daily route item")
  for(const c of CHLessons.slice(282)){
    if(!c.id.startsWith("math.h."))continue
    ensure(positions.has(c.id),c.id+" missing from high-school route")
    for(const pre of Go.get(c.id).prerequisites.filter(x=>x.startsWith("math.h."))){
      ensure(positions.get(pre)<positions.get(c.id),c.id+" appears before "+pre)
    }
  }
  let s=state
  for(let i=0;i<3;i++){
    const queue=app.hmQueue(s,plan)
    ensure(queue.length===3-i&&queue.every(x=>x.minutes===15),"daily plan")
    s=app.hmRecord(s,queue[0].id,"pass")
  }
  ensure(app.hmQueue(s,plan).length===0&&app.hmUsed(s)===3,"45 minute budget")
  ensure(app.uiLessonDone({...state,chapters:{"math.h.set":{last:{right:4}}}},"math.h.set"),"legacy progress")
  return {targets:Go.size,edges,lessons:CHLessons.length,quiz:CHLessons.length*4,byStage,checked:count,variants,states}
}
console.log(verify())

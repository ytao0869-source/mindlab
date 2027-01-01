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
    ';return {Go,Sc,CHLessons,chId,chTest,aqGrade,mlExplainFor,mlTransferPool,MLLive,hmLoad,hmSave,hmPlan,hmQueue,hmItems,hmRecord,hmUsed,uiLessonDone,HM_LESSONS,mlPreStatus,mlPreHeld,mlTrainNext,mlQuizText,mlQuizLabels}')(...Object.values(globals))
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
  // Choice keys are zero-based. Check the actual option text too in case options move.
  const expectedChoices=[
    ["蓝∈C"], ["{2}⊆M"], ["{3}",null,null,"{3,6}"],
    ["Q是P的必要条件","充分不必要","−3"], ["至少一个",null,"所有实数x都有x²<5"]
  ]
  const groups=[
    [1,new Set([6,8,6,8,9]).size,1-(-4),5], // 1 h.set
    [1,1,2**3-1,2**2], // 2 h.setrel
    [1,5-2,12+9-17,2], // 3 h.setops
    [1,2,3,0], // 4 h.logic
    [2,2,0,3], // 5 h.quant
    [(2+4)/9,7/10-1/5,1/6+3/8,1-2/7-1/3], // 6 p.fracadd
    [-9+12,-2-6,4+7-13,5-9+8], // 7 j.ratadd
    [(-5)**2,-(6**2),(-1)**7+2**3,(-3)**3+2*(-3)**2], // 8 j.power
    [5+7,-8,3*(2*7-4)-5*7,2-3*(1-2)], // 9 j.bracket
    [8+3,15/(-3),10/(4-2),(20-2)/3], // 10 j.lineq
    [2+3-1,-7,(3-13)/5+1,(8+1)/(5-2)], // 11 j.ineq
    [6-2-1,0,3-(-2),3+4+5+6], // 12 j.ineqsys
    [(8+2)/2,11-4,19-8*2,11-(14-11)], // 13 j.sys
    [4,Math.sqrt(81),Math.sqrt(20/5),50**2-1], // 14 j.factor
    [9,-5,4*2-1,0], // 15 j.rationaleq
    [-Math.sqrt(64),1,-7,(Math.sqrt(121)-1)/2], // 16 j.quadeq
    [2/4,0,(10+2)/(3+1),7-2*(5-1)], // 17 j.slope
    [-5,12,2*3**2-3,2*3+2], // 18 j.quadgraph
    [Math.hypot(9,12),Math.sqrt(25-16),Math.hypot(24,7),10*Math.sqrt(26**2-100)/2], // 19 j.pyth
    [7,9,6-1,3+2+1], // 20 j.domain
    [1/6,4/8,2/6,1-1/4], // 21 j.listprob
    [8/4,1,(4-6)/-2,2], // 22 b.expression
    [8,2*(2-5),4+1+1,0], // 23 b.sign
    [9,2,2,1+3], // 24 b.graph
    [0,(9-1)/2,3,1], // 25 b.proof
    [6,-2*3,(5-17)/4,-6-1], // 26 h.ineqprop
    [3,5,4-2-1,-1+0+1+2+3], // 27 h.quadineq
    [(8/2)**2,2*Math.sqrt(25),Math.sqrt(49),5+4/5], // 28 h.amgm
    [4*3-2,1+4,(2+3)**2-1,11-2*2], // 29 h.function
    [-9,12/3,2*3+1,6-1], // 30 h.dom
    [4,3,(3+2)**2,2*3**2], // 31 h.range
    [3*2,1+2,(4-6)**2,2-2/8], // 32 h.monotone
    [9,3,2*6,0], // 33 h.parity
    [2**5,Math.sqrt(16),(-2)**(-3),Math.sqrt(25)], // 34 h.power
    [4,3**2,2+2*3,2], // 35 h.piecewise
    [1,1/5,Math.cbrt(125)**2,1/3**3], // 36 h.exponent
    [3**2,1,3/2,4], // 37 h.expfunc
    [2,0,-4,Math.log2(12/3)], // 38 h.log
    [Math.log2(32),-1,3**2-2,2**3-1], // 39 h.logfunc
    [50*1.1,200*.7,100*1.2*.8,Math.ceil(Math.log(200/3)/Math.log(3))], // 40 h.expmodel
    [15/5,0,Math.cbrt(27),2], // 41 h.zero
    [45/180,7*2,360-120,180*3/9], // 42 h.angle
    [8/10,-3/3,3/(-4),-Math.sqrt(1-9/25)], // 43 h.trigdef
    [1-.4,-.2,Math.sqrt(289-64)/17,1/2], // 44 h.trigid
    [0,1,1,3], // 45 h.triggraph
    [1,1,-.3,4/5], // 46 h.sinadd
    [0,1-2*0,2/9-1,2*(-5)*12/169], // 47 h.doubleangle
    [4-3,Math.abs(-5),2/8,7-2], // 48 h.trigtransform
    [(9+1)/2,13-5,16/4,4-2], // 49 h.trigmodel
    [8+3,9-4,Math.hypot(8,6),7], // 50 h.vec
    [6/2,-2*4,-8/2,6/(-3)*5], // 51 h.vecscale
    [2-5,2+7,-1-2*4,Math.hypot(7-1,9-1)], // 52 h.veccoords
    [2*3,2-4,3*2,5*6*(-.5)], // 53 h.dot
    [3/(1/2),8*3/4,9*4/3,18/2], // 54 h.sine
    [3**2+4**2,Math.sqrt(36+36-36),4+9+2*3,(16+25-36)/(2*4*5)], // 55 h.cosine
    [-9,0,Math.hypot(5,12),-1], // 56 h.complex
    [-1,(-1)**2,3**2+1,2/2], // 57 h.complexops
    [4**3,30*6/3,9*7,25*12/3], // 58 h.solid
    [1,0,12-1-4,12-1-4-3], // 59 h.spacepos
    [1,4,6/2,7], // 60 h.parallel3
    [90,1,4,6*4/2], // 61 h.perp3
    [Math.sqrt(100-36),5/10,3*3**2,12/Math.hypot(12,5)], // 62 h.solidcalc
    [20/400,100-15,80*3/10,300*3/20], // 63 h.sampling
    [4*.1,120*.25,.18/3,5*.1-2*.2], // 64 h.hist
    [(2+5+8)/3,5/50,12*80,(20*60+30*80)/50], // 65 h.est
    [2**3,3,6,3], // 66 h.sample
    [4/6,4/20,6/36,4/2**4], // 67 h.classic
    [1-.7,1/3*3/4,.6+.5-.8,2*.6*.4], // 68 h.ind
    [8-3,Math.hypot(2,2,1),3+2,Math.hypot(2,3,6)], // 69 h.vec3
    [4,2-3+4,4+1+4,1/3], // 70 h.dot3
    [2,1,-6/2,(6-2)/2], // 71 h.normal
    [0,90,12/13,90], // 72 h.spaceangle
    [5,3+2,15/Math.hypot(1,2,2),(13-4)/3], // 73 h.spacedist
    [6/2,1,(8-2)/(1-5),-3*4], // 74 h.lineslope
    [-7,-3*2,5-2*((1-5)/(4-2)),-6/3], // 75 h.lineeq
    [0,1/4,4+2,(20-10/2)/5], // 76 h.linepos
    [Math.sqrt(49),-4,2**2+3**2,Math.sqrt(25+9-9)], // 77 h.circleeq
    [1,7*2,Math.sqrt(289-225),2*Math.sqrt(25-16)], // 78 h.linecircle
    [9+4,9-4,0,2], // 79 h.circles
    [8*2,Math.sqrt(4),Math.sqrt(100-36),Math.sqrt(100-36)/10], // 80 h.ellipse
    [2*6,Math.hypot(3,4),4/3,Math.sqrt(13**2-25)], // 81 h.hyperbola
    [16/4,6/2,4*7,8-1], // 82 h.parabola
    [2,0,0+3,2*Math.sqrt(16)], // 83 h.conicline
    [16/4,0,-(8**2)/4,Math.sqrt(4*9)], // 84 h.conicparam
    [2+8,1+4+9,51-38,3*(25-16)], // 85 h.seq
    [2+3*5,6-9,7-2*(27-7)/5,12*(2+24)/2], // 86 h.arith
    [2*3**2,3/12,81/3**4,1-2+4-8+16], // 87 h.geom
    [1/4-1/5,1-1/4,1/2-1/7,1+2*3+3*9], // 88 h.sumseq
    [4+3*2,3*2-1,1+1+2+3,4/(1-.5)], // 89 h.recur
    [7,2*5,(1.2**2-1)/.2,9-6*3], // 90 h.derivdef
    [0,5*2,4*2**3-1,3*3**2+1], // 91 h.derivcalc
    [2,8/2,3*(-2)**2,1], // 92 h.derivmono
    [3,4,2**2-2*2,3**3-3*3], // 93 h.derivopt
    [10/2,(5-7)**2,3,2], // 94 h.derivparam
    [3+4,2*5,1+2*3,2*3], // 95 h.count
    [2,5*4,3*2*2,4*24], // 96 h.perm
    [3,7,9*8/2,5*4/2], // 97 h.comb
    [1,7,5*4/2,4*2], // 98 h.binom
    [1/3,.3/.6,.4*.25,5/7], // 99 h.conditional
    [1-.25,.5*1+.5*0,.9/3+.3*2/3,(0+.5+1)/3], // 100 h.totalprob
    [2,2/4,1/5,(3+1)/8], // 101 h.rv
    [0,(2+8)/2,.2*100-(10*.2)**2,2**2*3], // 102 h.expect
    [.2**2,6*.5,3*(1/3)*(2/3)**2,5/32], // 103 h.binomial
    [4*3/2,2/4*1/3,1-5/6*4/5,4/7*3/6*2/5], // 104 h.hypergeom
    [.5,0,70-2*3,(1-.96)/2], // 105 h.normaldist
    [Math.abs(-.9),-1,(1-3)*(7-4),-.6], // 106 h.correlation
    [2*3+5,8-10,10+2*3,1+9+4], // 107 h.regression
    [20/50,40*60/100,(7-10)**2/10,0], // 108 h.independtest
    [1-4,2,2*2,2], // 109 g.mixfunction
    [0,6/2,11-3**2,-2], // 110 g.mixderiv
    [1,4**2/4,2**2,4], // 111 g.parameter
    [4*0+0*5,Math.hypot(4,3),4+25+2*2*5*.5,(4+4-4)/8], // 112 g.trigvec
    [Math.hypot(2,2,1),7,8/17,(4+1+2-1)/3], // 113 g.spatial
    [2*Math.sqrt(36),(4-1)**2,3**2*(1+2**2),2**2+4**2], // 114 g.conic
    [15-3*4,31-27,6+4+2,1+4+10+22], // 115 g.seq
    [3/4,1/9,.8/(.2+.8),4*(1+.5**2)/2], // 116 g.prob
    [(50+70)/2,71-75,20+3*(6-4),(16-8)/2], // 117 g.data
    [20-3*2,5*12,8*(32-16),Math.max(6*(26-12),7*(26-14))], // 118 g.model
    [800+4,7*10,Math.min(909,990,899),2*100+5], // 119 p.place
    [57+6,74-9,302-158,86+38-49], // 120 p.addsub
    [4*3,5*6,7*5+3,8*(9-2)], // 121 p.multiply
    [20/4,24/8,31%6,Math.ceil(26/4)], // 122 p.divide
    [7+3*6,(17-5)/3,48/8*4+1,2*4*9-5], // 123 p.order
    [28+72+39,5*2*17,36*10+36,(52+48)*19], // 124 p.laws
    [3,2,[1,2,3,4].length,Math.floor(50/7)-Math.floor(20/7)], // 125 p.factor
    [3,15,(24+40)/8,Math.floor(60/24)], // 126 p.gcd
    [3/8,1-2/7,18*2/3,(13%5)/5], // 127 p.fraction
    [10/2,3*4,8*12/4,4*4-5*3], // 128 p.fracequiv
    [2/5*3/4,9/7,3/4*8,(5/6)/(2/3)], // 129 p.fracmul
    [-12,1,48-60,46-(53-3)], // 130 j.signed
    [-(-13),Math.abs(-8),-9,-3+5], // 131 j.abs
    [(-8)*5,-42/-7,-5*-2*-3,(-7/8)/(14/3)], // 132 j.ratmul
    [Math.sqrt(81),Math.cbrt(-64),-Math.sqrt(121),8+Math.cbrt(-27)], // 133 j.root
    [1,Math.floor(Math.sqrt(30)),99/9,Math.floor(Math.sqrt(17))+Math.floor(Math.sqrt(8))+1], // 134 j.real
    [-7,Math.sqrt(50/2),8-1,Math.sqrt(12*9/3)], // 135 j.rad
    [6*4+2,2*(8+3),2*9-3,25-3*6], // 136 j.expr
    [-1,2+3,-5+7,2], // 137 j.term
    [4+5,8-3,(-3)**3,3-4*2], // 138 j.explaw
    [2*6,-(9**2),100**2-2**2,30/(2*3)], // 139 j.ident
    [5+2,Math.sqrt(5*20),Math.sqrt(32/2)-Math.sqrt(8/2),(3-1)**2*5/10], // 140 j.radcalc
    [-4,8/12,3*(4+2),-3], // 141 j.rationalexpr
    [(2+5)/7,3*8/4,1/2-1/4,(2/6+1)/(8/3)], // 142 j.rationalcalc
    [(14/2)**2,-10/2,-2-Math.sqrt(12+4),2+1], // 143 j.complete
    [6**2-4*8,0,(7-Math.sqrt(49-24))/6,6**2/4], // 144 j.formula
    [-5,-4/3,9-2,5/3], // 145 j.vieta
    [Math.sqrt(64),(Math.sqrt(25+144)-5)/2,(10-Math.sqrt(100-36))/2,100*(1-Math.sqrt(162/200))], // 146 j.quadmodel
    [5,6,7-3,6-2+5-3], // 147 p.coord
    [2,Math.abs(-6),3,5-(-5)], // 148 j.coord
    [2-7,3-7,6+3+2,2-6], // 149 j.coordchange
    [1,1,3,1], // 150 j.function
    [9,5-2*(-1),4*5/(3*2),2+(2-8)/(4-1)], // 151 j.graph
    [-4,1,-2,12/3], // 152 j.linearform
    [8,-6/2,12/-3,4*8/2], // 153 j.intercept
    [3-2,-2*(3-1),2,(8+0)/2], // 154 j.linegraph
    [-7,(15-3)/(4-1),2-(-2)*(-1),11-3*(2+1)], // 155 j.fitline
    [3,0,4*(7+5)/6-5,(8-2-2)/2], // 156 j.linecross
    [15/3,-4*2,6*(-5)/10,2*9/2], // 157 j.inverse
    [1,4,12/-6-12/-3,Math.max(2,5,-10,-2)], // 158 j.inversegraph
    [40*3,8*3/6,Math.ceil(15*12/24),2+4*(8-2)/8], // 159 j.inversemodel
    [2+4*3,15/(4-1),20*2+32-20,Math.floor(23/3)+1], // 160 j.linemodel
    [-5,1,0,2+3], // 161 j.quadzero
    [(7-2)/(4-3)**2,-6,12/((1+2)*(1-3)),(6-2)/2], // 162 j.quadfit
    [-7,1,(4-6)**2+1,5*6], // 163 j.quadopt
    [2/10,Math.max(.59,.6),Math.round(5.349*10)/10,3.2+.04], // 164 p.decimal
    [5.2-.38,.7*.8,3.6/.24,20-6.4*2.5], // 165 p.decimalcalc
    [35/100,7*100/20,45/.3,100*1.2*.8], // 166 p.percent
    [15/5,3/(3+7),8*15/5,120/30], // 167 p.ratio
    [18/3*7,30/3,10*12/8,60*4/3], // 168 p.prop
    [360000/1e5,-5,Math.floor(Math.log10(47e3)),Math.floor(Math.log10(2e6/5e2))], // 169 j.sci
    [3.5*1000,2*60+15,.6*100**2,2400/1000], // 170 p.unit
    [4*7,60/15,(68-8)/5,18/(1-2/5)], // 171 p.word
    [3*7,13-4,5**2-4*5,3+2*9], // 172 p.symbol
    [15+6,28/4,(31-7)/2,(27+5)/4], // 173 p.eq
    [(20-5)/3,(37-1)/2,(62-12*4)/(6-4),6/(7-4)], // 174 j.eqmodel
    [24/6,Math.ceil(21/5),(26-8)/3-1,Math.floor((50-7)/6)-4+1], // 175 j.ineqmodel
    [180/2,65,135-25,90-18-37], // 176 p.angle
    [6*4,5+5+8,34/2-11,2*(3*2+2)], // 177 p.perim
    [7*3,10*4,2*27/9,2*42/6-4], // 178 p.area
    [18/2,2*5*3.14,3.14*5**2,4*3.14+8], // 179 p.circle
    [7*3*4,6*4**2,2*9+2*3*4,80/4**2], // 180 p.volume
    [7,4,14/2,(5-2)*360/12], // 181 p.motion
    [1,18/2,(7+11)/2-7,124/2-42], // 182 j.segment
    [113,180-39,(180-20)/2,(25+5)/(5-3)], // 183 j.parallel
    [8,1,180-(180-73),9+4+9], // 184 j.proof
    [180-52-68,180-73,14-4-1,132*6/11], // 185 j.triangle
    [3,1,63,Math.sqrt(169-25)], // 186 j.congruent
    [11,180-44-61,(15-1)/2,2*32], // 187 j.congprop
    [(180-76)/2,180-48*2,(26-8)/2,(180-110)/2], // 188 j.isosceles
    [25,9**2+12**2,90,2], // 189 j.pythrev
    [17,22/2,(10+2)/(3-1),Math.sqrt(169-25)], // 190 j.sym
    [9,2*6,5-2,(180-100)/2], // 191 j.rotate
    [15/5,72,27*10/6,12-12*6/8], // 192 j.simscale
    [90-38,6/3,9*10/6,8*(4+6)/4], // 193 j.simprove
    [2**2,Math.sqrt(45/5),75*(2/5)**2,18*1.5/2], // 194 j.simarea
    [2*180,360/6,360/(180-150),3*180], // 195 j.polygon
    [12,180-123,(18+12)/2,(11-1)/2], // 196 j.para
    [14,7*4,Math.hypot(5,12),12**2/2], // 197 j.specialquad
    [9*2,85,2*Math.sqrt(169-25),2*Math.sqrt(8**2+6**2-8**2)], // 198 j.circle
    [86/2,90,37,180-112], // 199 j.inscribed
    [1,90,Math.sqrt(17**2-64),2*Math.sqrt(169-25)], // 200 j.tangent
    [72/360,18*80/360,144*150/360,360*2/10], // 201 j.arcsector
    [5/13,8/17,6/8,Math.sqrt(225-9**2)], // 202 j.trigratio
    [1/2,1,4/2+2/2,3-1/2], // 203 j.specialangle
    [18/2,7,5/.5,1.6+20*.75], // 204 j.solve_rt
    [3,5+4,32-12-9,7+8+12-25], // 205 p.collect
    [7*5,26-19,40*.35,Math.max(15-8,18-15,27-18)], // 206 p.chart
    [(5+7+12)/3,4*6,3*86-80-90,(4*5+6*10)/10], // 207 p.avg
    [5,1,(15-9)/15,6-2], // 208 p.chance
    [50,10/200,50*180/300,80*150/600-12], // 209 j.sample
    [3,15/50,3/6,60*(1-.2-.35)], // 210 j.freq
    [4*(8-5),25-22,60*72/360-40*90/360,3*4+5*2], // 211 j.statgraph
    [4,7,(4+5)/2,(82-32)/5], // 212 j.center
    [0,(4+4)/2,(4+1+0+1+4)/5,3*2**2], // 213 j.var
    [5,(8+10)/2,(12+14)/2-(4+6)/2,6-2], // 214 j.quartile
    [0,1,2/8,4/10], // 215 j.event
    [2*2,4*3,5/36,2/6], // 216 j.tree
    [18/40,26/200,(15+45)/100,Math.abs(108/600-1/6)], // 217 j.freqprob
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
    [[1,4,2].length, Math.max(2,5), Math.max(3,1,2)+Math.max(2,4,1), 2+1+1+2], // p.stackviews
    [[2,7,9,6].filter(d=>d<7).length,17-12,[[6,8],[7,8],[9,5]].filter(([x,y])=>x*x+y*y>100).length,11-5], // j.pointcircle
    [-4/(-2),-12/3,-(3+2*2),6/(-1-2)], // h.general
    [2/(2+3),1/4,15*(40-16)/40,9+8-2*(9*8/24)], // h.indcheck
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
    "math.p.stackviews","math.j.pointcircle","math.h.general","math.h.indcheck",
  ]
  let count=0,variants=0,states=0
  const expanded=new Set()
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
      const old=JSON.stringify(q),label=app.mlQuizText(q)
      ensure(old===JSON.stringify(q)&&label.trim()&&!label.includes("参考答案"),id+" question copy")
      if(label!==q.prompt){
        expanded.add(q.prompt)
        ensure(app.mlQuizText({...q,kind:"number",answer:"-817273"})===q.prompt,id+" unrelated saved question")
      }
      const reference=groups[i]?.[j],choice=expectedChoices[i]?.[j]
      ensure(Number.isFinite(reference)&&aqGrade(q,String(reference)),id+" independent calculation "+(j+1))
      if(choice!=null){
        ensure(q.kind==="choice"&&q.options[reference]===choice,id+" choice content "+(j+1))
        ensure(q.options.every((_,k)=>aqGrade(q,String(k))===(k===reference)),id+" choice uniqueness "+(j+1))
      }else ensure(q.kind==="number",id+" numeric response "+(j+1))
      count++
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
  ensure(expanded.size===app.mlQuizLabels.size&&expanded.size>=278,"unused or missing question labels")
  ensure(groups.length===expectedIds.length&&groups.every(row=>row.length===4)&&count===expectedIds.length*4&&expectedIds.length===CHLessons.length,"missing lesson or checks")
  for(const [id,bad,first,second] of [["j.quadeq",-3,-2,4],["h.sine",2,1,5],["h.parabola",-6,-4,4],["h.derivopt",-2,-1,2],["g.model",1,7,8],["h.function",2,-3,3],
    ["h.trigid",1,-2,2],["h.complex",0,-3,3],["h.complexops",1,2,6],["h.spacedist",2,-1,5],
    ["h.independtest",10,7,13],["g.conic",1,-3,3]]){
    const c=CHLessons[chId("math."+id)]
    const pass=seen=>MLLive(c,{x:seen.at(-1),seen},()=>{}).at(-1)
    ensure(!pass([bad,first])&&!pass([first,first])&&pass([first,second]),id+" distinct lab solutions")
    const snapshot=JSON.parse(JSON.stringify({x:bad,seen:[bad,first,first,999,null,String(second)]}))
    const rendered=MLLive(c,snapshot,()=>{})
    ensure(!rendered.at(-1)&&rendered.find(x=>x?.props?.role==="status").props.children.includes("1/2"),id+" saved progress")
    ensure(pass([second,first,bad])&&!pass([bad,second]),id+" persist successful comparisons")
    const [,lo,hi,calc,target]=c.lab
    for(let k=lo;k<=hi;k++)ensure((Math.abs(calc(k)-target)<1e-7)===[first,second].includes(k),id+" hit "+k)
  }
  const labDone=(id,seen)=>MLLive(CHLessons[chId("math."+id)],{x:seen.at(-1),seen},()=>{}).at(-1)
  ensure(!labDone("h.monotone",[1,0])&&!labDone("h.monotone",[-1,-1,1,2,0])&&
    !labDone("h.monotone",[-1,-3,1,2])&&labDone("h.monotone",[0,-1,-3,1,2]),"both sides and minimum")
  ensure(!labDone("h.derivparam",[0,1])&&!labDone("h.derivparam",[1,1,2,4])&&
    labDone("h.derivparam",[4,2,3,1]),"integer samples across real interval")
  ensure(!labDone("j.ratadd",[7,7])&&labDone("j.ratadd",[6,7]),"single target")
  let classicInputs=0,comparisons=0
  for(const c of CHLessons){
    const quizzes=chTest(c)
    for(const q of [...app.HM_LESSONS[c.id].questions,...mlTransferPool(c.id)]){
      ensure(!quizzes.some(x=>x.prompt===q.prompt||app.mlQuizText(x)===app.mlQuizText(q)),c.id+" practice reused on quiz")
      comparisons++
    }
    if(!c.lab||c.foundation)continue
    const [,lo,hi]=c.lab,values=Array.from({length:hi-lo+1},(_,i)=>i+lo)
    const views=values.map(x=>MLLive(c,{x,seen:values},()=>{}))
    ensure(views.some(v=>v.at(-1))&&!MLLive(c,{},()=>{}).at(-1),c.id+" reachable and not passed by default")
    for(const view of views){
      const svg=view.find(e=>e?.type==="svg")
      ensure(svg&&!/NaN|Infinity/.test(JSON.stringify(svg.props.children)),c.id+" finite diagram")
      classicInputs++
    }
  }
  const pre="math.j.root",status=(d,cache={},rec)=>app.mlPreStatus({...app.hmLoad(),chapters:{[pre]:d},records:{[pre]:rec}},cache,pre)
  ensure(status()==="未测试"&&status({step:2})==="学了一部分"&&status({step:5,graded:true,passed:false})==="小测待订正","prerequisite progress")
  ensure(status({last:{right:4}})==="小测通过"&&status({passed:true},{},{date:"2020-01-01",status:"pass"}).includes("待复习"),"prerequisite records")
  ensure(status(null,{[pre]:"miss",["hold:"+pre]:true}).includes("已暂缓")&&app.mlPreHeld({[pre]:"later"},pre),"pause and legacy pause")
  ensure(aqGrade(app.HM_LESSONS[pre].questions[1],"14")&&aqGrade(mlTransferPool("math.p.ten")[3],"17"),"new practice keys")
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
    ["arctan(4/3)",[50,6,.75,37,.8,53.1],k=>Math.round(10*Number(Math.tan((21+3*k)*Math.PI/180).toFixed(6)))],
    [3,[2,3+1,Math.max(1,3),2+3,2,2+1+3],k=>k%2?Math.max(k%4+1,2+Math.floor(k/4)):3+(k%4)+Math.floor(k/4)],
    [3,[6-4,4+5-6,6**2+8**2,Math.hypot(6,8)-10,3+1,8-3-1],k=>1+k%4],
    [0,[-1,(-2)*(-5),-2-(-2),2,8-2,8-2*4],k=>(5-k)*(2+k%3)-1-k%4],
    [2,[6/12,2/4,6-4,1/2,8/20,8*5/20],k=>(2*k+4)*[.25,.5,.75,.5][k%4]]
  ]
  ensure(added.length===CHLessons.length-282,"missing guided checks")
  for(const [j,[target,steps,transfer]] of added.entries()){
    const c=CHLessons[j+282], [goal,values,lab]=c.lab
    ensure(goal&&values.includes(target)&&values.every(v=>lab(v)[0]===(v===target)),c.id+" lab target")
    const answers=c.examples.flatMap(r=>[r[2],r[5]])
    ensure(answers.length===6&&steps.length===6&&steps.every((x,k)=>aqGrade({kind:"number",answer:answers[k]},String(x))),c.id+" guided answers")
    ensure(mlTransferPool(c.id).every((q,k)=>aqGrade(q,String(transfer(k)))),c.id+" transfer answers")
  }
  // Check every state of the new experiments, not only the success flags.
  for(const [i,c] of CHLessons.slice(300,304).entries()){
    const [,values,lab]=c.lab
    for(const v of values){
      const [pass,expression,feedback,diagram]=lab(v)
      ensure(expression&&feedback&&diagram,c.id+" incomplete display")
      if(i===0){
        const tiles=diagram.paths.length
        ensure(tiles===4+Math.max(1,v)+2+2+Math.max(1,v)&&pass===(Math.max(v,1)===3&&v>0),"stack views "+v)
      }else if(i===1){
        const [[x,y],[p,q]]=diagram.points
        ensure(Math.abs(Math.hypot(x-p,y-q)-15*Math.hypot(4,v))<1e-8&&pass===(Math.hypot(4,v)===5),"radial position "+v)
      }else if(i===2){
        const points=v===0?[diagram.segments[0].slice(0,2),diagram.segments[0].slice(2)]:[1,2,3].map(x=>[x,diagram.curves[0](x)])
        ensure(points.every(([x,y])=>Math.abs(2*x+v*y-4)<1e-8)&&pass===points.every(([x])=>x===2),"general line "+v)
      }else{
        const cards=diagram.flat(),stars=cards.filter(t=>t.includes("★")),red=stars.filter(t=>t.includes("红"))
        ensure(cards.length===12&&stars.length===4&&red.length===v&&pass===(red.length/stars.length===.5),"independence "+v)
      }
    }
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
  return {targets:Go.size,edges,lessons:CHLessons.length,quiz:CHLessons.length*4,byStage,checked:count,expanded:expanded.size,variants,states,classicInputs,comparisons}
}
console.log(verify())

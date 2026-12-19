/* Problem Lab simulation core: pure functions, no DOM. Illustrative model, not a forecast. */
window.XR=window.XR||{courses:[],add(c){this.courses.push(c)}};
XR.sim={
 init(d){const m=d.model;return{cash:m.cash0,stock:m.stock0,recv:0,round:0,cumProfit:0,svc:[],waste:0,bought:0,log:[],dead:false}},
 /* lev: {p,q,cr,m} ; r: round index */
 step(d,s,lev){const m=d.model,R=d.sim.rounds[s.round],dm=R.dm,cm=R.cm,bm=R.bm||1;
  const p=lev.p,cr=lev.cr/100,promo=lev.m;
  const D=m.base*dm*Math.pow(m.p0/p,m.e)*(1+m.pk*Math.sqrt(promo/1000))*(1+m.cd*lev.cr);
  const room=Math.max(0,m.cap-s.stock),buy=Math.min(lev.q,room),avail=s.stock+buy,S=Math.min(D,avail);
  const unit=m.c*cm,purchase=buy*unit,rev=S*p,credit=rev*cr,cashIn=rev-credit+s.recv*(1-m.bad*bm);
  const left=avail-S,lost=left*m.spoil,closing=left-lost,spoilCost=lost*unit;
  const bad=s.recv*m.bad*(R.bm||1),cogs=S*unit,interest=s.cash<0?-s.cash*m.od:0;
  const profit=rev-cogs-spoilCost-m.fix-promo-bad-interest;
  const cash=s.cash+cashIn-purchase-m.fix-promo-interest;
  const svc=D>0?S/D:1;
  const n={cash,stock:closing,recv:credit,round:s.round+1,cumProfit:s.cumProfit+profit,svc:s.svc.concat(svc),waste:s.waste+lost,bought:s.bought+buy,dead:s.dead||cash<-m.limit,
   log:s.log.concat([{round:s.round,lev:Object.assign({},lev),D:Math.round(D),buy:Math.round(buy),S:Math.round(S),rev:Math.round(rev),profit:Math.round(profit),cash:Math.round(cash),stock:Math.round(closing),recv:Math.round(credit),svc:+svc.toFixed(2),lost:Math.round(lost),interest:Math.round(interest)}])};
  return n},
 wealth(d,s){return s.cash+s.stock*d.model.c+s.recv*(1-d.model.bad)},
 score(d,s){const g=d.sim.goal,w=this.wealth(d,s)-d.model.cash0,avg=s.svc.reduce((a,b)=>a+b,0)/Math.max(1,s.svc.length),ws=s.bought?s.waste/s.bought:0;
  const parts=[
   {k:'gain',en:'Wealth grew by the target',hi:'संपत्ति लक्ष्य अनुसार बढ़ी',pts:12,ok:w>=g.gain,val:Math.round(w)},
   {k:'svc',en:'Customers served (service level)',hi:'ग्राहकों को माल मिला (सेवा स्तर)',pts:8,ok:avg>=g.svc,val:Math.round(avg*100)+'%'},
   {k:'cash',en:'Cash stayed safe (no collapse)',hi:'नकदी सुरक्षित रही (संकट नहीं)',pts:6,ok:!s.dead&&s.cash>=0,val:Math.round(s.cash)},
   {k:'waste',en:'Wastage kept low',hi:'बर्बादी कम रही',pts:4,ok:ws<=g.waste,val:Math.round(ws*100)+'%'}];
  return{parts,total:parts.reduce((a,b)=>a+(b.ok?b.pts:0),0),max:30,wealthGain:Math.round(w),avg}}
};

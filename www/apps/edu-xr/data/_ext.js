/* Helper: append lessons to an existing chapter. Used by gap-filling data files. */
window.XR=window.XR||{courses:[],add(c){this.courses.push(c)}};
XR.extend=function(cid,no,list){const co=XR.courses.find(c=>c.id===cid);if(!co){console.warn('extend: no course',cid);return}
 const ch=co.parts.flatMap(p=>p.ch).find(h=>h.no===no);if(!ch){console.warn('extend: no chapter',cid,no);return}
 ch.L=ch.L||[];list.forEach(l=>{if(!ch.L.some(x=>x.id===l.id))ch.L.push(l)})};

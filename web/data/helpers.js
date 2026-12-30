window.Author = {
  q: function (level, prompt, type, answer, steps, verify, extra) {
    var o = { level: level, prompt: prompt, type: type, answer: String(answer), steps: steps };
    if (verify !== undefined && verify !== null) o.verify = verify;
    if (extra) for (var k in extra) o[k] = extra[k];
    return o;
  },
  // Biểu thức verify kèm hàm số học: g ƯCLN, l BCNN, R(a,b) dãy a..b, D ước dương, isP số nguyên tố,
  // f(tử,mẫu) phân số tối giản, s tổng và p tích các phân số [tử, mẫu]
  v: function (expr) {
    return '(()=>{const g=(a,b)=>b?g(b,a%b):a,l=(a,b)=>a/g(a,b)*b,R=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i),' +
      'D=n=>R(1,n).filter(d=>n%d===0),isP=n=>n>1&&D(n).length===2,' +
      'f=(n,d)=>{const k=g(Math.abs(n),Math.abs(d))*(d<0?-1:1);return n/k+"/"+d/k},' +
      'add=(a,b)=>f(a[0]*b[1]+b[0]*a[1],a[1]*b[1]).split("/").map(Number),' +
      's=(...t)=>t.reduce(add,[0,1]).join("/"),p=(...t)=>f(...t.reduce((a,b)=>[a[0]*b[0],a[1]*b[1]],[1,1]));' +
      'return ' + expr + '})()';
  },
  topic: function (ch, n, name, level, signs, method, tips, mistakes, qs) {
    qs.forEach(function (q, i) { q.id = 'c' + ch + 'd' + n + 'q' + (i + 1); });
    return { id: 'c' + ch + 'd' + n, name: name, level: level, signs: signs, method: method, tips: tips, mistakes: mistakes, questions: qs };
  }
};

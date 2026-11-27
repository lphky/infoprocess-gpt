const fs=require('fs'),vm=require('vm'),assert=require('assert');
let code=fs.readFileSync(__dirname+'/index.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];code=code.slice(0,code.indexOf("$('#mode').value=state.mode"));
const ctx={localStorage:{getItem:()=>null,setItem:()=>{}},console};vm.createContext(ctx);vm.runInContext(code,ctx);
vm.runInContext(`
function test(ok,msg){if(!ok)throw Error(msg)}
test(QuizEngine.cards.length>=24,'24 cards');
test(!ValidationEngine.presence('   '),'spaces rejected');
test(!ValidationEngine.range(850)&&ValidationEngine.range(58),'GIGO range');
test(!check('range','1.5')&&check('range','12'),'month integer');
test(ValidationEngine.length('abcdefgh'),'length independent of format');
test(!ValidationEngine.lookup('3Z'),'lookup');
test(ValidationEngine.digit('1236')&&!ValidationEngine.digit('1237')&&ValidationEngine.digit('1326'),'digit');
test(!VerificationEngine.equal('a','b')&&VerificationEngine.equal('x','x'),'double entry');
let r=clone(DataStore.base), before=JSON.stringify(r);test(ProcessingEngine.retrieve(r,'3A').length===3,'retrieval');test(JSON.stringify(r)===before,'retrieval preserves');ProcessingEngine.sort(r,'score');test(JSON.stringify(r)===before,'sorting preserves');test(ProcessingEngine.calc([80,70,90,60,85].map(score=>({score}))).average===77,'average');
for(let j=0;j<100;j++){let m=MissionGenerator.new();let bad=m.data.filter(r=>!ValidationEngine.presence(r.name)||!ValidationEngine.lookup(r.cls)||!ValidationEngine.range(r.score));let hidden=m.data.filter((r,i)=>!bad.includes(r)&&!VerificationEngine.records(r,m.source[i]));test(bad.length===3&&hidden.length===2,'mission distribution');test(m.data.filter((r,i)=>VerificationEngine.records(r,m.source[i])).length===5,'5 correct')}
console.log('Passed: engines, 24 cards, processing invariants, double-entry equality and 100 randomized mission distributions');`,ctx);

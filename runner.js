// Runs code inside a disposable Web Worker so endless loops never freeze the page.
const CDN = 'https://cdn.jsdelivr.net/';
const RUNNABLE = ['javascript','typescript','python','lua','sql'];
const workerSource = `
const CDN=${JSON.stringify(CDN)};
const out=[];
const show=a=>out.push(a.map(x=>typeof x==='object'?JSON.stringify(x):String(x)).join(' '));
console.log=console.info=console.warn=console.error=(...a)=>show(a);
const AsyncFn=(async()=>{}).constructor;
const engines={
  javascript:async code=>{await new AsyncFn(code)()},
  typescript:async code=>{importScripts(CDN+'npm/typescript@5.4.5/lib/typescript.js');ready();await new AsyncFn(ts.transpile(code,{target:ts.ScriptTarget.ES2020}))()},
  python:async code=>{importScripts(CDN+'pyodide/v0.26.4/full/pyodide.js');const py=await loadPyodide();py.setStdout({batched:s=>out.push(s)});py.setStderr({batched:s=>out.push(s)});ready();await py.runPythonAsync(code)},
  lua:async code=>{importScripts(CDN+'npm/wasmoon@1.16.0/dist/index.js');const lua=await new wasmoon.LuaFactory(CDN+'npm/wasmoon@1.16.0/dist/glue.wasm').createEngine();lua.global.set('print',(...a)=>show(a));ready();await lua.doString(code)},
  sql:async code=>{importScripts(CDN+'npm/sql.js@1.10.3/dist/sql-wasm.js');const SQL=await initSqlJs({locateFile:f=>CDN+'npm/sql.js@1.10.3/dist/'+f});const db=new SQL.Database();
    db.run("CREATE TABLE programming_languages(name TEXT,language TEXT,beginner_friendly BOOLEAN);INSERT INTO programming_languages VALUES('Python','en',1),('Lua','en',1),('JavaScript','en',1),('C++','en',0),('Rust','en',0);");
    ready();for(const t of db.exec(code)){out.push(t.columns.join(' | '));t.values.forEach(r=>out.push(r.join(' | ')))}}
};
function ready(){postMessage({type:'ready'})}
onmessage=async e=>{const {lang,code}=e.data;try{if(lang==='javascript')ready();await engines[lang](code);postMessage({type:'done',text:out.join('\\n')})}catch(err){postMessage({type:'error',text:out.concat(String(err)).join('\\n')})}};
`;
function runCodeInWorker(lang, code) {
  return new Promise(resolve => {
    const url = URL.createObjectURL(new Blob([workerSource], {type:'text/javascript'}));
    const worker = new Worker(url);
    const finish = r => { clearTimeout(timer); worker.terminate(); URL.revokeObjectURL(url); resolve(r); };
    // 60s to download an engine, then 5s for the user's code
    let timer = setTimeout(() => finish({type:'error', text:'Loading timed out. Check your connection.'}), 60000);
    worker.onmessage = e => {
      if (e.data.type !== 'ready') return finish(e.data);
      clearTimeout(timer);
      timer = setTimeout(() => finish({type:'error', text:'Execution timed out (5 seconds).'}), 5000);
    };
    worker.onerror = e => finish({type:'error', text:e.message || 'Could not start the engine.'});
    worker.postMessage({lang, code});
  });
}

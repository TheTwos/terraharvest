// Persistent store: local data.json + GitHub repo backup, so a Render redeploy can never wipe data.
// - load()/save() API is unchanged, so index.js needs no edits.
// - Every save() writes locally AND pushes server/data.json to the GitHub repo (needs GH_TOKEN env var).
// - On boot, if local data.json is missing (fresh deploy), it is restored from GitHub.
const fs=require('fs'),path=require('path');
const FILE=path.join(__dirname,'data.json');
const REPO='TheTwos/terraharvest',BRANCH='main',RPATH='server/data.json';
const TOKEN=process.env.GH_TOKEN||'';
function empty(){ return {orders:[],escrow_events:[],registrations:[],requests:[]}; }
function load(){ try{ const raw=fs.readFileSync(FILE,'utf8'); if(raw&&raw.trim()) return JSON.parse(raw); }catch(e){} return empty(); }
let chain=Promise.resolve();
async function pushToGitHub(){
  if(!TOKEN) return;
  let content; try{ content=fs.readFileSync(FILE,'utf8'); }catch(e){ return; }
  const b64=Buffer.from(content,'utf8').toString('base64');
  const api='https://api.github.com/repos/'+REPO+'/contents/'+RPATH;
  const headers={Authorization:'Bearer '+TOKEN,Accept:'application/vnd.github+json','User-Agent':'terraharvest-store'};
  let sha=null;
  try{ const g=await fetch(api,{headers}); if(g.ok){ const j=await g.json(); sha=j.sha; } }catch(e){}
  const body={message:'chore: persist terraharvest data',content:b64,branch:BRANCH};
  if(sha) body.sha=sha;
  try{ const r=await fetch(api,{method:'PUT',headers:Object.assign({},headers,{'Content-Type':'application/json'}),body:JSON.stringify(body)}); if(!r.ok) console.error('store: github push failed',r.status); }catch(e){ console.error('store: github push error',e.message); }
}
function save(d){ try{ fs.writeFileSync(FILE,JSON.stringify(d,null,2)); }catch(e){} chain=chain.then(pushToGitHub).catch(function(){}); }
// Restore from GitHub on boot when the local file is missing (fresh Render deploy).
(async function restore(){
  try{
    if(fs.existsSync(FILE)) return;
    if(typeof fetch!=='function') return;
    const r=await fetch('https://raw.githubusercontent.com/'+REPO+'/'+BRANCH+'/'+RPATH);
    if(!r.ok) return;
    const txt=await r.text();
    if(txt&&txt.trim().charAt(0)==='{'){ fs.writeFileSync(FILE,txt); console.log('store: restored data.json from GitHub'); }
  }catch(e){}
})();
module.exports={load,save};

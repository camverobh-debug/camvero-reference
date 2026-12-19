// Build: node build.js  -> dist/CAMVERO-Reference.html
const fs=require('fs'),path=require('path');const R=__dirname,CD=path.join(R,'content');
const J=f=>JSON.parse(fs.readFileSync(path.join(CD,f),'utf8'));
const entries=[];for(const p of ['pr','dv']){const dir=path.join(CD,p);
 for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.json')))entries.push(JSON.parse(fs.readFileSync(path.join(dir,f),'utf8')))}
const topics=J('topics.json');
// keep topic order, then file order
const ord=e=>topics[e.prog].findIndex(t=>t.id==e.topic);
const orig=J('order.json');entries.sort((a,b)=>a.prog.localeCompare(b.prog)*-1||ord(a)-ord(b)||(orig.indexOf(a.id)-orig.indexOf(b.id)));
const lib={};for(const f of fs.readdirSync(path.join(CD,'library')))lib[f.replace('.json','')]=J('library/'+f);
// inline local media as data URIs so the single file works offline
const media=J('media.json');const inl=f=>{const fp=path.join(R,f);return fs.existsSync(fp)?'data:image/jpeg;base64,'+fs.readFileSync(fp).toString('base64'):f};if(media.pool)media.pool.list=media.pool.list.map(inl);if(media.ba)media.ba.list=media.ba.list.map(x=>x.map(inl));
for(const k in media){const m=media[k];for(const f of ['img','v'])if(m[f]&&!/^(data:|https?:)/.test(m[f])){const fp=path.join(R,m[f]);if(fs.existsSync(fp))m[f]='data:'+(f=='v'?'video/mp4':'image/jpeg')+';base64,'+fs.readFileSync(fp).toString('base64')}delete m.src}
const deep=fs.existsSync(path.join(CD,'deep'))?fs.readdirSync(path.join(CD,'deep')).filter(f=>f.endsWith('.json')).map(f=>J('deep/'+f)):[];
const rec=fs.existsSync(path.join(CD,'rec.json'))?J('rec.json'):{};for(const k in rec)rec[k].forEach(s=>{s.img=inl(s.img);if(s.zoom)s.zoom=inl(s.zoom)});
const remoteUrl=fs.existsSync(path.join(CD,'remote.json'))?J('remote.json').url||'':'';
const C={remoteUrl,topics,entries,lib,compare:J('shared/compare.json'),glossary:J('shared/glossary.json'),changelog:J('changelog.json'),media,deep,rec};
let html=fs.readFileSync(path.join(R,'src/index.html'),'utf8');
const css=fs.readFileSync(path.join(R,'src/style.css'),'utf8'),js=fs.readFileSync(path.join(R,'src/app.js'),'utf8');
html=html.replace('/*CSS*/',()=>css).replace('/*CONTENT*/',()=>JSON.stringify(C).replace(/</g,'\\u003c')).replace('/*APP*/',()=>js).replace('/*LAB*/',()=>fs.readFileSync(path.join(R,'src/lab.js'),'utf8')+'\n'+fs.readFileSync(path.join(R,'src/deep.js'),'utf8'));
fs.mkdirSync(path.join(R,'dist'),{recursive:true});fs.writeFileSync(path.join(R,'dist/CAMVERO-Reference.html'),html);
console.log('built',entries.length,'entries',(html.length/1024).toFixed(0)+' KB');

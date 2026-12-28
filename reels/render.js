// Usage: node reels/render.js reels/week-1 [--stills <dir>]
// Needs Playwright (Chromium) and ffmpeg. Text comes from <week>/reels.json.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const week=path.resolve(process.argv[2]),si=process.argv.indexOf('--stills'),stills=si>0&&process.argv[si+1],FPS=30;
(async()=>{const b=await chromium.launch(),todo=JSON.parse(fs.readFileSync(week+'/reels.json'));
const run=async()=>{for(let r;r=todo.shift();){const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+path.join(__dirname,'template.html'));await p.evaluate(x=>load(x),r);await p.evaluate(()=>document.fonts.ready);
const over=await p.evaluate(()=>[...document.querySelectorAll('.a,.a *')].filter(n=>{const q=n.getBoundingClientRect();return q.right>992||q.bottom>1540}).map(n=>(n.id||n.className||n.tagName)+' '+Math.round(n.getBoundingClientRect().right)+','+Math.round(n.getBoundingClientRect().bottom)));
if(over.length)console.warn(r.id,'outside safe area:',over.join(' | '));
if(stills){for(const t of[0,6,14,25,31]){await p.evaluate(t=>draw(t),t);await p.screenshot({path:`${stills}/${r.id}-${String(t).padStart(2,0)}.png`})}await p.close();continue}
const f=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r',FPS,'-i','-','-f','lavfi','-i','anullsrc=r=44100:cl=stereo','-shortest','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-crf','18','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-movflags','+faststart',`${week}/${r.id}.mp4`],{stdio:['pipe','inherit','inherit']});
const done=new Promise((ok,no)=>f.on('close',c=>c?no(Error('ffmpeg '+c)):ok()));let last,buf;const N=await p.evaluate(()=>T.end)*FPS;
for(let i=0;i<N;i++){const s=await p.evaluate(t=>{draw(t);return[...document.querySelectorAll('[style]')].map(n=>n.style.cssText).join()},i/FPS);
if(s!==last){buf=await p.screenshot({type:'jpeg',quality:95});last=s}if(!f.stdin.write(buf))await new Promise(k=>f.stdin.once('drain',k))}
f.stdin.end();await done;await p.close();console.log('done',r.id)}};
await Promise.all([run(),run(),run(),run()]);await b.close()})().catch(e=>{console.error(e);process.exit(1)});

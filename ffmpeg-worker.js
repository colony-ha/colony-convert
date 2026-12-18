/* COLONY CONVERT — same-origin FFmpeg worker bridge.
 * Protocol-compatible minimal worker for @ffmpeg/ffmpeg 0.12.x.
 * FFmpeg core and WebAssembly are fetched from the pinned public CDN.
 */
let core=null;
const send=(id,type,data,transfer=[])=>self.postMessage({id,type,data},transfer);
async function load({coreURL,wasmURL}){
 if(!core){
  const imported=await import(coreURL);
  const factory=imported.default||imported.createFFmpegCore;
  if(typeof factory!=="function")throw Error("FFmpeg core factory unavailable");
  core=await factory({mainScriptUrlOrBlob:coreURL+"#"+btoa(JSON.stringify({wasmURL,workerURL:""}))});
  core.setLogger(data=>self.postMessage({type:"LOG",data}));
  core.setProgress(data=>self.postMessage({type:"PROGRESS",data}));
 }
 return true;
}
self.onmessage=async event=>{
 const {id,type,data}=event.data||{};
 try{
  let result;
  if(type==="LOAD")result=await load(data||{});
  else{
   if(!core)throw Error("FFmpeg is not loaded");
   if(type==="WRITE_FILE"){core.FS.writeFile(data.path,data.data);result=true}
   else if(type==="READ_FILE"){result=core.FS.readFile(data.path,{encoding:data.encoding});}
   else if(type==="DELETE_FILE"){core.FS.unlink(data.path);result=true}
   else if(type==="EXEC"){core.setTimeout(data.timeout??-1);core.exec(...data.args);result=core.ret;core.reset()}
   else if(type==="FFPROBE"){core.setTimeout(data.timeout??-1);core.ffprobe(...data.args);result=core.ret;core.reset()}
   else throw Error("Unsupported FFmpeg worker message: "+type);
  }
  if(result instanceof Uint8Array)send(id,type,result,[result.buffer]);else send(id,type,result);
 }catch(error){send(id,"ERROR",String(error&&error.message||error))}
};

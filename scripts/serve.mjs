import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..','dist'); const port=Number(process.env.PORT||4173);
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml'};
http.createServer(async(req,res)=>{try{let pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);let file=path.join(root,pathname);if((await stat(file).catch(()=>null))?.isDirectory())file=path.join(file,'index.html');if(!(await stat(file).catch(()=>null)))file=path.join(root,pathname,'index.html');if(!(await stat(file).catch(()=>null)))file=path.join(root,'404.html');const body=await readFile(file);res.writeHead(file.endsWith('404.html')?404:200,{'content-type':types[path.extname(file)]||'application/octet-stream'});res.end(body)}catch{res.writeHead(500);res.end('Server error')}}).listen(port,()=>console.log(`Zion preview: http://127.0.0.1:${port}`));

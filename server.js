import http from 'http';
import fs from 'fs';
import path from 'path';
const root = path.resolve('public');
const types = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml'};
http.createServer((req,res)=>{
  let url = req.url === '/' ? '/index.html' : req.url.split('?')[0];
  let file = path.join(root, url);
  if (!file.startsWith(root)) { res.writeHead(403); return res.end('Forbidden'); }
  fs.readFile(file, (err, data)=>{
    if (err) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, {'Content-Type': types[path.extname(file)] || 'text/plain'});
    res.end(data);
  });
}).listen(process.env.PORT || 3000, ()=>console.log('Brief Happens v8.1 on http://localhost:3000'));

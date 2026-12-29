#!/usr/bin/env node
// node scripts/serve.mjs page.html   Opens one page at http://localhost:8123, so the browser remembers the microphone permission.
import http from 'http';import fs from 'fs';
const f=process.argv[2];if(!f||!fs.existsSync(f)){console.error('Usage: node serve.mjs page.html');process.exit(1)}
http.createServer((q,r)=>{if(q.url.split('?')[0]!=='/'){r.writeHead(404);r.end();return}r.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});fs.createReadStream(f).pipe(r)}).listen(8123,'127.0.0.1',()=>console.log('Open http://localhost:8123 in Chrome or Edge. Press Ctrl+C to stop.'));

const http=require('http');const port=process.env.PORT||3000;
http.createServer((_,res)=>res.end('hello from portless — deployed from GitHub\n')).listen(port,()=>console.log('up on '+port));

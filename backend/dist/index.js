// import WebSocket,{WebSocketServer} from "ws";
// import http from 'http'
// const server = http.createServer(function(req:any,res:any){
//   console.log((new Date())+` Recieved request for `+ req.url);
//   res.end(`Hii there`)
// })
// const wss = new WebSocketServer({server})
// wss.on('connection',(ws)=>{
//   ws.on('error',console.error) 
//   ws.on('message',function message(data,isBinary){
//     wss.clients.forEach(function each(client){
//       if (client.readyState === WebSocket.OPEN) {
//         client.send(data,{binary:isBinary})
//       }
//     })
//   })
//   ws.send(`Hello! Message from Server`)
// })
// server.listen(8000,function(){
//   console.log((new Date)+ ` Server is listening on PORT 8000`);
// })
import { WebSocketServer } from "ws";
const wss = new WebSocketServer({ port: 8080 });
wss.on('connection', (s) => {
    s.on('message', (data) => {
        s.send(`Message Recieved`);
    });
});
//# sourceMappingURL=index.js.map
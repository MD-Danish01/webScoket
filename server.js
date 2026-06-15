import http from "node:http"
import { WebSocketServer } from "ws"
import fs from "node:fs/promises"
import path from "path"

const PORT = process.env.PORT || 3000

const httpServer = http.createServer(async function (req, res) {
    const filePath = path.resolve("./index.html")
    const indexFile = await fs.readFile(filePath, "utf-8")
    res.setHeader('Content-Type', 'text/html')
    return res.end(indexFile)
})

const wsServer = new WebSocketServer({ server: httpServer })

wsServer.on("connection", (WebSocket) => {
    console.log("webscoket is connecting ...");
    WebSocket.on("message", (data) => {
        console.log("message data recived: ", data.toString());

        // only send the message to same clint
        // WebSocket.send(data.toString())

        // to brodcast messege every one conencted to ws
        wsServer.clients.forEach(clint =>{
            clint.send(data.toString())
        })
    })
})

httpServer.listen(PORT, () => {
    console.log(`server is runing on http://localhost:${PORT}`);
})
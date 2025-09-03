const http = require("http");
const port = 3000;
//const localName = "127.0.0.1";

const server = http.createServer((req, res) => {
   res.statusCode = 200;
   res.setHeader("context-type", "text/plain");
   res.write("Welcome to the Page");
   res.end("Enjoy the View!");
})

server.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`)
})
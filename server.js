const Http = require("http")
const Fs = require("fs")
const Path = require("path")

const Types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".json": "application/json"
}
const Port = process.env.PORT || 8080

Http.createServer((Req, Res) => {
  const Url = decodeURIComponent(Req.url.split("?")[0])
  const File = Path.join(__dirname, Url.endsWith("/") ? Url + "index.html" : Url)
  if (!File.startsWith(__dirname)) {
    Res.writeHead(403)
    return Res.end()
  }
  Fs.readFile(File, (Err, Data) => {
    if (Err) {
      Res.writeHead(404)
      return Res.end("Não encontrado")
    }
    Res.writeHead(200, { "Content-Type": Types[Path.extname(File)] || "application/octet-stream" })
    Res.end(Data)
  })
}).listen(Port, () => console.log("http://localhost:" + Port))

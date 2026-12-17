// Services
const { chromium } = require("playwright")
const { spawn } = require("child_process")
const Fs = require("fs")
const Path = require("path")

// Setup
const Timing = JSON.parse(Fs.readFileSync("Timing.json"))
const Fps = 30
const Only = process.argv[2] ? process.argv[2].split(",").map(Number) : null

// Render
async function Main() {
  const Browser = await chromium.launch()
  const Page = await Browser.newPage({ viewport: { width: 1280, height: 720 } })
  await Page.goto("file://" + Path.resolve("Scene.html"))
  await Page.evaluate(D => window.Setup(D), Timing)
  await Page.evaluate(() => document.fonts.ready)
  if (Only) {
    Fs.mkdirSync("Shots", { recursive: true })
    for (const T of Only) {
      await Page.evaluate(V => window.Frame(V), T)
      await Page.screenshot({ path: `Shots/${T}.png` })
    }
    await Browser.close()
    return
  }
  const Ff = spawn("ffmpeg", ["-y", "-v", "error", "-f", "image2pipe", "-framerate", String(Fps), "-i", "-", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "17", "Silent.mp4"], { stdio: ["pipe", "inherit", "inherit"] })
  const Count = Math.ceil(Timing.Total * Fps)
  for (let I = 0; I < Count; I++) {
    await Page.evaluate(V => window.Frame(V), I / Fps)
    const Buf = await Page.screenshot({ type: "jpeg", quality: 95 })
    if (!Ff.stdin.write(Buf)) await new Promise(R => Ff.stdin.once("drain", R))
  }
  Ff.stdin.end()
  await new Promise(R => Ff.on("close", R))
  await Browser.close()
}

Main()

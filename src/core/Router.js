const Routes = []

export function Route(Pattern, Handler) {
  const Regex = new RegExp("^" + Pattern.replace(/:\w+/g, "([^/]+)") + "$")
  Routes.push({ Regex, Handler })
}

export function Go(Path) {
  location.hash = "#" + Path
}

export function Start(NotFound) {
  const Run = () => {
    const Path = location.hash.slice(1) || "/"
    for (const Item of Routes) {
      const Match = Path.match(Item.Regex)
      if (Match) {
        Item.Handler(...Match.slice(1).map(decodeURIComponent))
        window.scrollTo(0, 0)
        return
      }
    }
    NotFound()
  }
  window.addEventListener("hashchange", Run)
  Run()
}

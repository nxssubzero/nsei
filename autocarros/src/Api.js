// Api
const Base = "https://api.carrismetropolitana.pt/v2"

const Get = async Path => {
  const Res = await fetch(Base + Path)
  return Res.json()
}

export const GetVehicles = () => Get("/vehicles")
export const GetLines = () => Get("/lines")
export const GetArrivals = Id => Get("/arrivals/by_stop/" + Id)
export const GetAlerts = () => Get("/alerts")
export const GetShape = Id => Get("/shapes/" + encodeURIComponent(Id))

export const GetPattern = async Id => {
  const Res = await Get("/patterns/" + Id)
  return Res[0]
}

export const GetStops = async () => {
  const Saved = JSON.parse(localStorage.getItem("Paragens2") || "null")
  if (Saved && Date.now() - Saved.Data < 7 * 86400000) return Saved.Lista
  const Res = await Get("/stops")
  const Lista = Res.map(S => [S.id, S.long_name, S.lat, S.lon, S.pattern_ids])
  localStorage.setItem("Paragens2", JSON.stringify({ Data: Date.now(), Lista }))
  return Lista
}

export const Procurar = async Texto => {
  const Res = await fetch("https://nominatim.openstreetmap.org/search?" + new URLSearchParams({ q: Texto, format: "json", limit: 5, countrycodes: "pt", viewbox: "-9.6,39.1,-8.2,38.3", "accept-language": "pt" }))
  return Res.json()
}

export const GetViagens = async (A, B) => {
  const Res = await fetch("https://api.transitous.org/api/v5/plan?" + new URLSearchParams({ fromPlace: A.join(","), toPlace: B.join(","), numItineraries: 5, maxTransfers: 3, language: "pt" }))
  const Dados = await Res.json()
  return Dados.itineraries
}

export const Short = Id => Id.replace(/\[.*?\]/g, "")

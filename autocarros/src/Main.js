import { Versoes } from "./Versoes.js"
import { GetVehicles, GetLines, GetStops, GetArrivals, GetAlerts, GetPattern, GetShape, GetViagens, Procurar, Short } from "./Api.js"

const { animate, inView } = Motion
const Reduz = matchMedia("(prefers-reduced-motion: reduce)").matches

// Map
const Cores = {
  background: { "background-color": "#ffffff" },
  park: { "fill-color": "#eef5ef" },
  water: { "fill-color": "#dce9f3" },
  landuse_residential: { "fill-color": "#fcfcfc" },
  landcover_wood: { "fill-color": "#ebf2ec" },
  building: { "fill-color": "#f0f1f3", "fill-outline-color": "#e3e5e8" },
  highway_minor: { "line-color": "#e8eaed" },
  highway_path: { "line-color": "#eceef0" },
  highway_major_casing: { "line-color": "#dde0e4" },
  highway_motorway_casing: { "line-color": "#d6dae0" },
  highway_motorway_inner: { "line-color": "#ffffff" },
  highway_motorway_bridge_casing: { "line-color": "#d6dae0" },
  highway_motorway_bridge_inner: { "line-color": "#ffffff" },
  tunnel_motorway_casing: { "line-color": "#dde0e4" },
  tunnel_motorway_inner: { "line-color": "#f2f3f5" },
  railway: { "line-color": "#e1e4e8" },
  railway_transit: { "line-color": "#e1e4e8" },
  railway_service: { "line-color": "#e1e4e8" },
  railway_dashline: { "line-color": "#ffffff" },
  railway_transit_dashline: { "line-color": "#ffffff" },
  railway_service_dashline: { "line-color": "#ffffff" },
  "aeroway-taxiway": { "line-color": "#eceef0" },
  "aeroway-runway-casing": { "line-color": "#e3e6ea" },
  boundary_2: { "line-color": "#d6dae0" },
  boundary_3: { "line-color": "#d6dae0" }
}
const Estilo = await (await fetch("https://tiles.openfreemap.org/styles/positron")).json()
Estilo.layers.forEach(X => Cores[X.id] && Object.assign(X.paint, Cores[X.id]))
const Mapa = new maplibregl.Map({
  container: "Mapa",
  style: Estilo,
  center: [-9.15, 38.74],
  zoom: 11.5,
  minZoom: 8,
  maxPitch: 0,
  dragRotate: false,
  attributionControl: false,
  fadeDuration: 0
})
Mapa.addControl(new maplibregl.AttributionControl({ compact: true }), "bottom-left")
Mapa.touchZoomRotate.disableRotation()

const Padroes = {}
const PadraoParagens = new Map()
const Pinos = []
const Marcas = []
const Vazio = { type: "FeatureCollection", features: [] }

let Linhas = {}
let Paragens = []
let ParagemPorId = {}
let Veiculos = []
let VeiculoPorId = {}
let LinhaAtiva = null
let Pos = null
let Eu = null
let Refresh = null
let Pedido = null
let Destino = null
let Opcoes = []
let Viagens = []
let Lugares = []
let Espera = null
let Ultimo = null
let Marcar = null
let Sel = null
let SelId = null
let Anim = 0
let Corrida = null
let T0 = 0
let Total = 0
let Inicio = 0
let Visto = 0
let Forcar = true
let Calmo = false

const Folha = document.getElementById("Folha")
const Corpo = document.getElementById("Corpo")
const Busca = document.getElementById("Busca")
const Resultados = document.getElementById("Resultados")
const Estado = document.getElementById("Estado")
const Versao = Versoes[0].v
Estado.dataset.v = "v" + Versao
const Dica = document.getElementById("Dica")

// Helpers
const Tirar = T => T.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()

const Emb = Id => {
  const L1 = Linhas[Id]
  if (!L1) return `<span class="Emb">${Id}</span>`
  return `<span class="Emb" style="background:${L1.color};color:${L1.text_color}">${L1.short_name}</span>`
}

const Minutos = Unix => Math.round((Unix * 1000 - Date.now()) / 60000)

const Hora = Unix => new Date(Unix * 1000).toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" })

const Favoritas = () => JSON.parse(localStorage.getItem("Favoritas") || "[]")

const Locais = () => JSON.parse(localStorage.getItem("Locais") || "[]")

const Metros = (A, B) => {
  const R = Math.PI / 180
  const H = Math.sin((B[0] - A[0]) * R / 2) ** 2 + Math.cos(A[0] * R) * Math.cos(B[0] * R) * Math.sin((B[1] - A[1]) * R / 2) ** 2
  return 12742000 * Math.asin(Math.sqrt(H))
}

const Voar = (Ponto, Zoom) => Mapa.flyTo({ center: [Ponto[1], Ponto[0]], zoom: Zoom, offset: [0, document.body.classList.contains("Aberta") ? -Folha.offsetHeight / 2 : 0], essential: true })

const Encaixar = Pontos => {
  const Caixa = Pontos.reduce((C, P) => C.extend([P[1], P[0]]), new maplibregl.LngLatBounds())
  Mapa.fitBounds(Caixa, { padding: { top: 130, left: 40, right: 40, bottom: Folha.offsetHeight + 100 }, maxZoom: 17 })
}

const Pino = (Ponto, Texto, Clique) => {
  const E = document.createElement("div")
  E.className = "Pin"
  E.textContent = Texto
  if (Clique) E.onclick = Clique
  const M = new maplibregl.Marker({ element: E, anchor: "bottom" }).setLngLat([Ponto[1], Ponto[0]]).addTo(Mapa)
  return M
}

const Distancia = (Centro, P) => {
  const D = Metros(Centro, [P.Lat, P.Lon])
  return D < 1000 ? Math.round(D / 10) * 10 + " m" : (D / 1000).toFixed(1) + " km"
}

const Soltar = () => {
  if (Sel) Sel.remove()
  Sel = null
  SelId = null
}

const Entrar = Raiz => {
  if (Reduz) return
  const Itens = [...Raiz.querySelectorAll(".Cab, .Sub, .Grupo, .Linha, .Passo, .Aviso, .Botao, .Opcao, .Filtro, .Abas, .Chips, .Esq")]
  let I = 0
  Itens.forEach(E => { E.style.opacity = 0 })
  Itens.forEach(E => inView(E, () => {
    const Atraso = performance.now() - T0 < 700 ? Math.min(I++, 9) * 0.055 : 0
    animate(E, { opacity: [0, 1], transform: ["translateY(28px) scale(.95)", "translateY(0px) scale(1)"], filter: ["blur(6px)", "blur(0px)"] }, { type: "spring", stiffness: 230, damping: 21, delay: Atraso }).then(() => {
      E.style.transform = ""
      E.style.filter = ""
    })
  }, { root: Corpo, amount: 0.05 }))
  setTimeout(() => Itens.forEach(E => { if (E.style.opacity == "0") E.style.opacity = "" }), 2500)
}

const Abrir = Html => {
  Soltar()
  Corpo.innerHTML = Html
  Corpo.scrollTop = 0
  T0 = performance.now()
  Entrar(Corpo)
  document.body.classList.add("Aberta")
}

const Fechar = () => {
  Soltar()
  document.body.classList.remove("Aberta")
  Refresh = null
  Pedido = null
  if (LinhaAtiva) SairLinha()
  Aba("Mapa")
}

const Aba = Nome => {
  document.querySelectorAll("#Menu button").forEach(B => B.classList.toggle("On", B.dataset.aba == Nome))
  document.getElementById("Menu").style.setProperty("--n", ["Mapa", "Perto", "Linhas", "Avisos"].indexOf(Nome))
}

// Vehicles
const Filtrar = () => {
  const F = LinhaAtiva ? ["in", ["get", "l"], ["literal", [].concat(LinhaAtiva)]] : null
  ;["bus-ponto", "bus", "bus-nome"].forEach(I => Mapa.setFilter(I, F))
}

const Grelha = new Map()
const Estradas = ["highway_minor", "highway_major_inner", "highway_major_subtle", "highway_motorway_inner", "highway_motorway_subtle", "highway_motorway_bridge_inner"]
const Celula = 0.0008

const Dif = (A, B) => ((A - B + 540) % 360) - 180

const Indexar = () => {
  Grelha.clear()
  if (Mapa.getZoom() < 13) return
  for (const F of Mapa.queryRenderedFeatures({ layers: Estradas.filter(I => Mapa.getLayer(I)) })) {
    const G = F.geometry
    const Trocos = G.type == "LineString" ? [G.coordinates] : G.type == "MultiLineString" ? G.coordinates : []
    for (const T of Trocos) for (let I = 1; I < T.length; I++) {
      const Seg = [T[I - 1][0], T[I - 1][1], T[I][0], T[I][1]]
      const X0 = Math.floor(Math.min(Seg[0], Seg[2]) / Celula)
      const X1 = Math.floor(Math.max(Seg[0], Seg[2]) / Celula)
      const Y0 = Math.floor(Math.min(Seg[1], Seg[3]) / Celula)
      const Y1 = Math.floor(Math.max(Seg[1], Seg[3]) / Celula)
      for (let X = X0; X <= X1; X++) for (let Y = Y0; Y <= Y1; Y++) {
        const K = X + "," + Y
        if (!Grelha.has(K)) Grelha.set(K, [])
        Grelha.get(K).push(Seg)
      }
    }
  }
}

const Colar = (P, Rumo) => {
  const Kx = 111320 * Math.cos(P[1] * Math.PI / 180)
  const Ky = 110540
  const Cx = Math.floor(P[0] / Celula)
  const Cy = Math.floor(P[1] / Celula)
  let Melhor = null
  let Nota = 35
  for (let X = Cx - 1; X <= Cx + 1; X++) for (let Y = Cy - 1; Y <= Cy + 1; Y++) {
    for (const S of Grelha.get(X + "," + Y) || []) {
      const Ax = (S[0] - P[0]) * Kx
      const Ay = (S[1] - P[1]) * Ky
      const Dx = (S[2] - S[0]) * Kx
      const Dy = (S[3] - S[1]) * Ky
      const Q = Dx * Dx + Dy * Dy
      const T = Q ? Math.max(0, Math.min(1, -(Ax * Dx + Ay * Dy) / Q)) : 0
      const D = Math.hypot(Ax + Dx * T, Ay + Dy * T)
      if (D >= Nota) continue
      const Br = Math.atan2(Dx, Dy) * 180 / Math.PI
      const Rel = Math.abs(Dif(Br, Rumo))
      const Desvio = Math.min(Rel, 180 - Rel)
      const N = D + (Desvio > 50 ? 25 : Desvio * 0.3)
      if (N >= Nota) continue
      Nota = N
      Melhor = { Ponto: [S[0] + (S[2] - S[0]) * T, S[1] + (S[3] - S[1]) * T], Rumo: Rel > 90 ? Br + 180 : Br }
    }
  }
  return Melhor
}

const Quadro = Agora => {
  requestAnimationFrame(Quadro)
  const Perto = Mapa.getZoom() >= 12.5
  if (Agora - Visto < (Perto ? 33 : 1000)) return
  const T = Math.min(1, (Date.now() - Inicio) / 6000)
  if (Calmo && T == 1 && !Forcar) return
  Visto = Agora
  const Lim = Mapa.getBounds()
  const Mx = (Lim.getEast() - Lim.getWest()) * 0.3
  const My = (Lim.getNorth() - Lim.getSouth()) * 0.3
  const Lista = []
  let Mexeu = Forcar
  for (const V of Veiculos) {
    const X = V.Ant[0] + (V.lon - V.Ant[0]) * T
    const Y = V.Ant[1] + (V.lat - V.Ant[1]) * T
    if (Perto && V.id != SelId && (X < Lim.getWest() - Mx || X > Lim.getEast() + Mx || Y < Lim.getSouth() - My || Y > Lim.getNorth() + My)) continue
    const C = Perto && Grelha.size ? Colar([X, Y], V.bearing) : null
    const Ponto = C ? C.Ponto : [X, Y]
    const Alvo = V.speed < 2 ? V.Rot : C ? C.Rumo : V.bearing
    const D = Dif(Alvo, V.Rot)
    if (Math.abs(Ponto[0] - V.Atual[0]) + Math.abs(Ponto[1] - V.Atual[1]) > 1e-7 || Math.abs(D) > 0.3) Mexeu = true
    V.Atual = Ponto
    V.Rot = (V.Rot + D * 0.12 + 360) % 360
    V.Quando = Date.now()
    Lista.push({ type: "Feature", geometry: { type: "Point", coordinates: Ponto }, properties: { id: V.id, n: V.Nome, c: V.Cor, t: V.Txt, r: V.Rot, l: V.line_id } })
  }
  Calmo = !Mexeu
  Forcar = false
  if (Mexeu) Mapa.getSource("bus").setData({ type: "FeatureCollection", features: Lista })
  if (SelId && VeiculoPorId[SelId]) Sel.setLngLat(VeiculoPorId[SelId].Atual)
}

const Contar = Para => {
  const De = Total
  const T0 = performance.now()
  Total = Para
  const Passo = Agora => {
    const T = Math.min(1, (Agora - T0) / 700)
    Estado.textContent = `Ao vivo · ${Math.round(De + (Para - De) * (1 - (1 - T) ** 3))} autocarros`
    if (T < 1) requestAnimationFrame(Passo)
  }
  requestAnimationFrame(Passo)
}

const Carregar = async () => {
  const Dados = await GetVehicles().catch(() => null)
  if (!Dados) {
    Estado.classList.add("Off")
    Estado.textContent = "Sem ligação"
    return
  }
  const Limite = Date.now() - 600000
  const Velhos = VeiculoPorId
  Veiculos = Dados.filter(V => V.timestamp > Limite)
  Veiculos.forEach(V => {
    const L1 = Linhas[V.line_id]
    V.Nome = L1 ? L1.short_name : V.line_id
    V.Cor = "#ffc928"
    V.Txt = "#16202a"
    const Velho = Velhos[V.id]
    V.Ant = Velho && Date.now() - Velho.Quando < 3000 ? Velho.Atual : [V.lon, V.lat]
    V.Atual = V.Ant
    V.Rot = Velho ? Velho.Rot : V.bearing
    V.Quando = Date.now()
  })
  VeiculoPorId = Object.fromEntries(Veiculos.map(V => [V.id, V]))
  Estado.classList.remove("Off")
  Contar(Veiculos.length)
  Inicio = Date.now()
  Forcar = true
  if (Pedido) Pedido()
}

const VerBus = async Id => {
  const V = VeiculoPorId[Id]
  const L1 = Linhas[V.line_id]
  const Lugar = ParagemPorId[V.stop_id]
  const Estados = { STOPPED_AT: "Parado em", IN_TRANSIT_TO: "A caminho de", INCOMING_AT: "A chegar a" }
  const Seg = Math.max(0, Math.round((Date.now() - V.timestamp) / 1000))
  Pedido = () => {
    if (VeiculoPorId[Id]) Mapa.easeTo({ center: [VeiculoPorId[Id].lon, VeiculoPorId[Id].lat], offset: [0, -Folha.offsetHeight / 2] })
  }
  Abrir(`
    <div class="Cab">
      ${Emb(V.line_id)}
      <div><h2 id="Destino">${L1.long_name}</h2></div>
      <button class="Fechar" data-fechar>×</button>
    </div>
    <p class="Sub">${Estados[V.current_status]} ${Lugar ? Lugar.Nome : V.stop_id}<br>${V.speed} km/h · atualizado há ${Seg}s</p>
    <button class="Botao" data-linha="${V.line_id}">Ver percurso da linha</button>
  `)
  const Onda = document.createElement("div")
  Onda.className = "Onda"
  Onda.innerHTML = "<i></i><i></i>"
  Sel = new maplibregl.Marker({ element: Onda }).setLngLat(V.Atual).addTo(Mapa)
  SelId = Id
  Voar([V.lat, V.lon], Math.max(Mapa.getZoom(), 15))
  const P = Padroes[Short(V.pattern_id)] || (Padroes[Short(V.pattern_id)] = await GetPattern(Short(V.pattern_id)))
  const Dest = document.getElementById("Destino")
  if (Dest) Dest.textContent = "Para " + P.headsign
}

// Stops
const VerParagem = async P => {
  const Fav = Favoritas().includes(P.Id)
  Abrir(`
    <div class="Cab">
      <div><h2>${P.Nome}</h2><div class="Sub">Paragem ${P.Id}</div></div>
      <button class="Fav ${Fav ? "On" : ""}" data-fav="${P.Id}">★</button>
      <button class="Fechar" data-fechar>×</button>
    </div>
    <div id="Chegadas"><p class="Vazio Gira">A carregar…</p></div>
  `)
  Voar([P.Lat, P.Lon], Math.max(Mapa.getZoom(), 16))
  let Primeira = true
  Refresh = async () => {
    const Lista = await GetArrivals(P.Id)
    const Agora = Lista.map(C => ({ ...C, Unix: C.estimated_arrival_unix || C.scheduled_arrival_unix, Vivo: !!C.estimated_arrival_unix }))
      .filter(C => Minutos(C.Unix) >= 0)
      .sort((A, B) => A.Unix - B.Unix)
      .slice(0, 15)
    const Alvo = document.getElementById("Chegadas")
    if (!Alvo) return
    Alvo.innerHTML = Agora.length ? Agora.map(C => {
      const Min = Minutos(C.Unix)
      const Id = Short(C.line_id)
      const Texto = Min < 1 ? "Agora" : Min < 60 ? Min + " min" : Hora(C.Unix)
      return `<button class="Linha" ${C.vehicle_id && VeiculoPorId[C.vehicle_id] ? `data-bus="${C.vehicle_id}"` : ""}>
        ${Linhas[Id] ? Emb(Id) : `<span class="Emb">${Id}</span>`}
        <div><div class="Nome">${C.headsign}</div><div class="Det">${C.Vivo ? "Em tempo real" : "Horário previsto"}</div></div>
        <div class="Tempo ${C.Vivo ? "Vivo" : ""}">${Texto}${C.Vivo || Min >= 60 ? "" : `<small>${Hora(C.Unix)}</small>`}</div>
      </button>`
    }).join("") : `<p class="Vazio">Sem passagens previstas.</p>`
    if (Primeira) Entrar(Alvo)
    Primeira = false
  }
  Refresh()
}

// Lines
const Revelar = Feicoes => {
  const Id = ++Anim
  const Fonte = Mapa.getSource("linha")
  const Ini0 = performance.now()
  const Passo = Agora => {
    if (Id != Anim) return
    const T = Math.min(1, (Agora - Ini0) / 900)
    const E = 1 - (1 - T) ** 3
    Fonte.setData({ type: "FeatureCollection", features: Feicoes.map(F => F.properties.t != "l" ? F : { ...F, geometry: { type: "LineString", coordinates: F.geometry.coordinates.slice(0, Math.max(2, Math.ceil(F.geometry.coordinates.length * E))) } }) })
    if (T < 1) requestAnimationFrame(Passo)
    else Correr(Feicoes)
  }
  requestAnimationFrame(Passo)
}

const Correr = Feicoes => {
  const F = Feicoes.filter(X => X.properties.t == "l").sort((A, B) => B.geometry.coordinates.length - A.geometry.coordinates.length)[0]
  if (!F || Reduz) return
  const C = F.geometry.coordinates
  const El = document.createElement("div")
  El.className = "Corre"
  El.style.setProperty("--c", F.properties.c)
  const M = new maplibregl.Marker({ element: El }).setLngLat(C[0]).addTo(Mapa)
  Pinos.push(M)
  Corrida = animate(0, 1, {
    duration: Math.max(4, C.length / 90),
    ease: "easeInOut",
    repeat: Infinity,
    repeatDelay: 0.5,
    onUpdate: P => {
      const K = P * (C.length - 1)
      const I = Math.floor(K)
      const A = C[I]
      const B = C[Math.min(I + 1, C.length - 1)]
      M.setLngLat([A[0] + (B[0] - A[0]) * (K - I), A[1] + (B[1] - A[1]) * (K - I)])
    }
  })
}

const LimparLinha = () => {
  if (Corrida) Corrida.stop()
  Corrida = null
  Anim++
  Mapa.getSource("linha").setData(Vazio)
  Pinos.splice(0).forEach(M => M.remove())
}

const SairLinha = () => {
  LinhaAtiva = null
  LimparLinha()
  Filtrar()
}

const VerLinha = async Id => {
  const L1 = Linhas[Id]
  LinhaAtiva = Id
  Refresh = null
  Pedido = () => {
    const N = document.getElementById("Total")
    if (N) N.textContent = Veiculos.filter(V => V.line_id == Id).length + " autocarros em circulação"
  }
  Abrir(`
    <div class="Cab">
      ${Emb(Id)}
      <div><h2>${L1.long_name}</h2><div class="Sub" id="Total"></div></div>
      <button class="Fechar" data-fechar>×</button>
    </div>
    <div class="Abas" id="Sentidos"></div>
    <div id="Paragens"></div>
  `)
  Pedido()
  Filtrar()
  const Todos = await Promise.all(L1.pattern_ids.map(async P => Padroes[P] || (Padroes[P] = await GetPattern(P))))
  const Formas = await Promise.all(Todos.map(P => GetShape(P.shape_id)))
  if (LinhaAtiva != Id) return
  const Feicoes = Formas.map(F => ({ type: "Feature", geometry: F.geojson.geometry, properties: { t: "l", c: L1.color } }))
  const Vistos = new Set()
  for (const P of Todos) for (const S of P.path) {
    const Ps = ParagemPorId[S.stop_id]
    if (!Ps || Vistos.has(S.stop_id)) continue
    Vistos.add(S.stop_id)
    Feicoes.push({ type: "Feature", geometry: { type: "Point", coordinates: [Ps.Lon, Ps.Lat] }, properties: { t: "s", c: L1.color, i: Ps.Id } })
  }
  Revelar(Feicoes)
  Encaixar(Formas.flatMap(F => F.geojson.geometry.coordinates.map(C => [C[1], C[0]])))
  const Lista = (I) => Todos[I].path.map(S => ParagemPorId[S.stop_id]).filter(Boolean).map(P => `<button class="Linha" data-stop="${P.Id}"><div><div class="Nome">${P.Nome}</div><div class="Det">Paragem ${P.Id}</div></div></button>`).join("")
  const Sentidos = document.getElementById("Sentidos")
  const Alvo = document.getElementById("Paragens")
  Sentidos.innerHTML = Todos.map((P, I) => `<button data-sentido="${I}" class="${I ? "" : "On"}">Para ${P.headsign}</button>`).join("")
  Alvo.innerHTML = Lista(0)
  Sentidos.onclick = E => {
    const B = E.target.closest("button")
    if (!B) return
    Sentidos.querySelectorAll("button").forEach(X => X.classList.toggle("On", X == B))
    Alvo.innerHTML = Lista(+B.dataset.sentido)
  }
}

const VerLinhas = () => {
  const Lista = F => Object.values(Linhas)
    .filter(X => !F || X.short_name.startsWith(F) || Tirar(X.long_name).includes(F))
    .sort((A, B) => A.short_name.localeCompare(B.short_name, "pt", { numeric: true }))
    .slice(0, 80)
    .map(X => `<button class="Linha" data-linha="${X.id}">${Emb(X.id)}<div><div class="Nome">${X.long_name}</div></div></button>`).join("")
  Abrir(`<input class="Filtro" id="Filtro" placeholder="Filtrar linhas"><div id="Lista">${Lista("")}</div>`)
  document.getElementById("Filtro").oninput = E => {
    document.getElementById("Lista").innerHTML = Lista(Tirar(E.target.value.trim()))
  }
}

// Nearby
const Localizar = Depois => {
  navigator.geolocation.getCurrentPosition(R => {
    Pos = [R.coords.latitude, R.coords.longitude]
    const Ponto = document.createElement("div")
    Ponto.className = "Eu"
    Eu = new maplibregl.Marker({ element: Ponto }).setLngLat([Pos[1], Pos[0]]).addTo(Mapa)
    navigator.geolocation.watchPosition(X => {
      Pos = [X.coords.latitude, X.coords.longitude]
      Eu.setLngLat([Pos[1], Pos[0]])
    })
    Voar(Pos, 16)
    if (Depois) Depois()
  }, () => Abrir(`<p class="Vazio">Não consegui obter a tua localização. Ativa a localização para este site.</p>`))
}

const DesenharLocais = () => {
  Marcas.splice(0).forEach(M => M.remove())
  Locais().forEach(X => Marcas.push(Pino([X.Lat, X.Lon], X.Nome, () => VerPerto([X.Lat, X.Lon], X.Nome))))
}

const Guardar = (Nome, Ponto) => {
  localStorage.setItem("Locais", JSON.stringify([...Locais(), { Nome, Lat: Ponto[0], Lon: Ponto[1] }]))
  Dica.textContent = ""
  DesenharLocais()
  VerPerto(Ponto, Nome)
}

const FormLocal = () => {
  Abrir(`
    <div class="Cab"><div><h2>Guardar sítio</h2></div><button class="Fechar" data-fechar>×</button></div>
    <input class="Filtro" id="NomeLocal" placeholder="Nome (ex.: Casa)" maxlength="20">
    <div class="Chips"><button data-nome="Casa">Casa</button><button data-nome="Trabalho">Trabalho</button><button data-nome="Escola">Escola</button></div>
    <button class="Botao" data-aqui>Usar a minha localização</button>
    <button class="Botao" data-mapa>Escolher no mapa</button>
  `)
}

const VerPerto = (Centro, Titulo) => {
  const Meu = !Centro
  if (Meu && !Pos) return Localizar(VerPerto)
  Centro = Centro || Pos
  if (Titulo) Ultimo = { Nome: Titulo, Lat: Centro[0], Lon: Centro[1] }
  const Perto = Paragens.map(P => [Metros(Centro, [P.Lat, P.Lon]), P]).sort((A, B) => A[0] - B[0]).slice(0, 8).map(X => X[1])
  const Sitios = Locais().map((X, I) => `<div class="Linha"><button class="Grande" data-local="${I}"><div class="Nome">${X.Nome}</div><div class="Det">${Pos ? Distancia(Pos, { Lat: X.Lat, Lon: X.Lon }) + " de ti" : "Ver paragens"}</div></button><button class="Ir" data-ir="${I}">Ir</button><button class="Fechar" data-apagar="${I}">×</button></div>`).join("")
  Abrir(`<h2>${Titulo || "Paragens perto de ti"}</h2>${Titulo ? `<button class="Botao" data-iralvo>Como chegar aqui</button>` : ""}${Meu ? `<div class="Grupo">Os meus sítios</div>${Sitios}<button class="Botao" data-guardar>+ Guardar sítio</button>` : ""}${VerFavoritas()}<div class="Grupo">Mais próximas</div><div id="Perto">${Perto.map(P => `<button class="Linha" data-stop="${P.Id}"><div><div class="Nome">${P.Nome}</div><div class="Det">${Distancia(Centro, P)}</div><div class="Mini" id="P${P.Id}"></div></div></button>`).join("")}</div>`)
  Voar(Centro, 16)
  Perto.forEach(async P => {
    const Lista = await GetArrivals(P.Id)
    const Prox = Lista.filter(C => Minutos(C.estimated_arrival_unix || C.scheduled_arrival_unix) >= 0).sort((A, B) => (A.estimated_arrival_unix || A.scheduled_arrival_unix) - (B.estimated_arrival_unix || B.scheduled_arrival_unix)).slice(0, 3)
    const Alvo = document.getElementById("P" + P.Id)
    if (Alvo) Alvo.innerHTML = Prox.map(C => {
      const Id = Short(C.line_id)
      const L1 = Linhas[Id]
      const M = Minutos(C.estimated_arrival_unix || C.scheduled_arrival_unix)
      return `<span style="background:${L1 ? L1.color : "#ddd"};color:${L1 ? L1.text_color : "#000"}">${L1 ? L1.short_name : Id} · ${M < 1 ? "agora" : M + " min"}</span>`
    }).join("")
  })
}

const VerFavoritas = () => {
  const Lista = Favoritas().map(I => ParagemPorId[I]).filter(Boolean)
  if (!Lista.length) return ""
  return `<div class="Grupo">Favoritas</div>` + Lista.map(P => `<button class="Linha" data-stop="${P.Id}"><div><div class="Nome">${P.Nome}</div><div class="Det">Paragem ${P.Id}</div></div></button>`).join("")
}

const VerAvisos = async () => {
  Abrir(`<h2>Avisos de serviço</h2><p class="Vazio Gira">A carregar…</p>`)
  const Lista = await GetAlerts()
  const Texto = X => X.translation.find(T => T.language == "pt")?.text || X.translation[0].text
  Abrir(`<h2>Avisos de serviço</h2>${Lista.slice(0, 40).map(A => `<div class="Aviso"><b>${A.header_text ? Texto(A.header_text) : ""}</b>${A.description_text ? Texto(A.description_text) : ""}</div>`).join("") || `<p class="Vazio">Sem avisos.</p>`}<button class="Botao" data-novidades>Versão v${Versao} · Novidades da app</button>`)
}

// Route
const Andar = M => Math.max(1, Math.round(M * 1.3 / 75))

const Segundos = H => {
  const [A, B] = H.split(":")
  return A * 3600 + B * 60
}

const Quando = Unix => {
  const Min = Minutos(Unix)
  return Min < 1 ? "Agora" : Min < 60 ? Min + " min" : Hora(Unix)
}

const Modos = { BUS: "Autocarro", SUBWAY: "Metro", SUBURBAN: "Comboio", RAIL: "Comboio", REGIONAL_RAIL: "Comboio", HIGHSPEED_RAIL: "Comboio", TRAM: "Elétrico", FERRY: "Barco" }

const Etiqueta = X => `<span class="Emb" style="background:#${X.routeColor || "5d6975"};color:#${X.routeTextColor || "ffffff"}">${X.mode == "SUBWAY" ? "Metro " : Modos[X.mode] == "Comboio" ? "CP " : ""}${X.routeShortName || X.displayName}</span>`

const Tempo = Texto => Date.parse(Texto) / 1000

const Descodificar = (Texto, Precisao) => {
  const F = 10 ** Precisao
  const Pontos = []
  let I = 0
  let Lat = 0
  let Lon = 0
  while (I < Texto.length) {
    for (const Eixo of [0, 1]) {
      let B
      let Desl = 0
      let Res = 0
      do {
        B = Texto.charCodeAt(I++) - 63
        Res |= (B & 31) << Desl
        Desl += 5
      } while (B >= 32)
      const D = Res & 1 ? ~(Res >> 1) : Res >> 1
      if (Eixo) Lon += D
      else Lat += D
    }
    Pontos.push([Lon / F, Lat / F])
  }
  return Pontos
}

const Chave = Lista => Lista.join("|")

const MostrarOpcoes = () => {
  const Ours = Opcoes.map((O, I) => ({ Tipo: "rota", I, Chega: O.Chegada, Sai: O.Pernas[0].Unix * 1000, Vivo: O.Pernas[0].Vivo, Trocas: O.Pernas.length - 1, Badges: O.Pernas.map(X => Emb(X.Linha)).join(`<span class="Seta">›</span>`), Id: Chave(O.Pernas.map(X => X.Linha)) }))
  const Vistas = new Set(Ours.map(X => X.Id))
  const Outras = Viagens.map((V, I) => ({ Tipo: "viagem", I, Chega: Date.parse(V.endTime), Sai: Date.parse(V.startTime), Vivo: V.legs.some(X => X.realTime), Trocas: V.transfers, Badges: V.legs.filter(X => X.mode != "WALK").map(Etiqueta).join(`<span class="Seta">›</span>`), Id: Chave(V.legs.filter(X => X.mode != "WALK").map(X => X.routeShortName)) })).filter(X => !Vistas.has(X.Id))
  const Itens = [...Ours, ...Outras].sort((A, B) => A.Chega - B.Chega)
  Abrir(`
    <div class="Cab"><div><h2>Para ${Destino.Nome}</h2><div class="Sub">Saindo da tua localização · toca numa opção</div></div><button class="Fechar" data-fechar>×</button></div>
    ${Itens.map((X, N) => `<button class="Opcao ${N == 0 ? "Melhor" : ""}" ${X.Tipo == "rota" ? `data-rota="${X.I}"` : `data-viagem="${X.I}"`}>
      ${N == 0 ? `<span class="Etq">Mais rápida</span>` : ""}
      <div class="Dur"><b>${Math.max(1, Math.round((X.Chega - Date.now()) / 60000))}</b>min</div>
      <div class="Meio">
        <div class="Nome">${X.Badges}</div>
        <div class="Det">Sai às ${Hora(X.Sai / 1000)} · chegas às ${Hora(X.Chega / 1000)}</div>
        <div class="Det">${X.Trocas ? X.Trocas + " troca" + (X.Trocas > 1 ? "s" : "") : "Direto"} · ${X.Vivo ? `<span class="Ao">tempo real</span>` : "horário previsto"}</div>
      </div>
    </button>`).join("")}
    ${Itens.length ? "" : `<p class="Vazio">Não encontrei ligações para este destino.</p>`}
  `)
}

const VerViagem = I => {
  const V = Viagens[I]
  LimparLinha()
  const Linhas2 = V.legs.filter(X => X.mode == "BUS" && Linhas[X.routeShortName]).map(X => X.routeShortName)
  LinhaAtiva = Linhas2.length ? Linhas2 : ["-"]
  Filtrar()
  const Todos = []
  const Feicoes = []
  V.legs.forEach(X => {
    const G = Descodificar(X.legGeometry.points, X.legGeometry.precision)
    const Cor = "#" + (X.routeColor || "5d6975")
    Todos.push(...G.map(C => [C[1], C[0]]))
    Feicoes.push({ type: "Feature", geometry: { type: "LineString", coordinates: G }, properties: { t: X.mode == "WALK" ? "p" : "l", c: Cor } })
    if (X.mode != "WALK") Feicoes.push({ type: "Feature", geometry: { type: "Point", coordinates: [X.from.lon, X.from.lat] }, properties: { t: "s", c: Cor } }, { type: "Feature", geometry: { type: "Point", coordinates: [X.to.lon, X.to.lat] }, properties: { t: "s", c: Cor } })
  })
  Revelar(Feicoes)
  Pinos.push(Pino([Destino.Lat, Destino.Lon], Destino.Nome))
  Encaixar(Todos)
  const Passos = V.legs.map((X, N) => X.mode == "WALK"
    ? `<div class="Passo"><b>A pé · ${Math.max(1, Math.round(X.duration / 60))} min</b>${Math.round(X.distance / 10) * 10} m até ${N == V.legs.length - 1 ? Destino.Nome : X.to.name}</div>`
    : `<div class="Passo">${Etiqueta(X)}<b>${Hora(Tempo(X.startTime))}${X.realTime ? " · tempo real" : ""} · ${Modos[X.mode] || "Transporte"} para ${X.headsign || X.routeLongName}</b>${X.from.name} → ${X.to.name}<br>${(X.intermediateStops || []).length + 1} paragens · ${Math.round(X.duration / 60)} min</div>`).join("")
  Abrir(`
    <div class="Cab"><div><h2>Para ${Destino.Nome}</h2><div class="Sub">Chegas às ${Hora(Tempo(V.endTime))} · ${Math.round(V.duration / 60)} min no total</div></div><button class="Fechar" data-fechar>×</button></div>
    ${Passos}
    <button class="Botao" data-voltar>Outras opções</button>
  `)
}

const Trocas = async (Saidas, Chegam, Fim) => {
  const Perto = (A, B) => Math.abs(A.Lat - B.Lat) < 0.003 && Math.abs(A.Lon - B.Lon) < 0.004 && Metros([A.Lat, A.Lon], [B.Lat, B.Lon]) < 250
  const Total = Metros(Pos, Fim)
  const Pares = []
  for (const Sai of Saidas.values()) for (const X of PadraoParagens.get(Sai.Padrao) || []) {
    if (X.Id == Sai.Ini.P.Id || Metros([X.Lat, X.Lon], Fim) > Total) continue
    for (const [Id, F] of Chegam) {
      if (Id == Sai.Padrao) continue
      for (const Y of PadraoParagens.get(Id) || []) {
        if (Y.Id == F.P.Id || !Perto(X, Y)) continue
        Pares.push({ Sai, Id, F, X, Y, Nota: Metros(Pos, [X.Lat, X.Lon]) + Metros([X.Lat, X.Lon], [Y.Lat, Y.Lon]) * 3 + Metros([Y.Lat, Y.Lon], Fim) })
      }
    }
  }
  const Unicos = new Map()
  Pares.sort((A, B) => A.Nota - B.Nota).forEach(P => {
    const Chave = P.Sai.Padrao + "|" + P.Id
    if (!Unicos.has(Chave)) Unicos.set(Chave, P)
  })
  const Melhores = [...Unicos.values()].slice(0, 10)
  const Ids = [...new Set(Melhores.flatMap(P => [P.X.Id, P.Y.Id]))]
  const Lista = Object.fromEntries(await Promise.all(Ids.map(async I => [I, await GetArrivals(I)])))
  const Fora = []
  for (const P of Melhores) {
    const Em = Lista[P.X.Id].find(C => Short(C.pattern_id) == P.Sai.Padrao)
    const Seg = Lista[P.Y.Id].filter(C => Short(C.pattern_id) == P.Id)
    if (!Em || Em.stop_sequence <= P.Sai.Seq || !Seg.length || Seg[0].stop_sequence >= P.F.Seq) continue
    const Passa = Math.max(P.Sai.Unix * 1000, Date.now() + Andar(P.Sai.Ini.D) * 60000) + (Em.stop_sequence - P.Sai.Seq) * 100000 + Andar(Metros([P.X.Lat, P.X.Lon], [P.Y.Lat, P.Y.Lon])) * 60000
    const Prox = Seg.map(C => ({ C, Unix: C.estimated_arrival_unix || C.scheduled_arrival_unix })).filter(C => C.Unix * 1000 >= Passa && C.Unix * 1000 - Passa < 2700000).sort((A, B) => A.Unix - B.Unix)[0]
    if (!Prox) continue
    const Perna1 = { ...P.Sai, Fim: { P: P.X, D: 0, Seq: Em.stop_sequence } }
    const Perna2 = { Padrao: P.Id, Linha: Short(Prox.C.line_id), Cab: Prox.C.headsign, Ini: { P: P.Y, D: Metros([P.X.Lat, P.X.Lon], [P.Y.Lat, P.Y.Lon]) }, Seq: Seg[0].stop_sequence, Unix: Prox.Unix, Vivo: !!Prox.C.estimated_arrival_unix, Fim: P.F }
    Fora.push({ Pernas: [Perna1, Perna2], Chegada: Prox.Unix * 1000 + (P.F.Seq - Seg[0].stop_sequence) * 100000 + Andar(P.F.D) * 60000 })
  }
  return Fora
}

const Planear = async Alvo => {
  if (!Pos) return Localizar(() => Planear(Alvo))
  Destino = Alvo
  Viagens = []
  const Futuro = GetViagens(Pos, [Alvo.Lat, Alvo.Lon]).catch(() => [])
  Refresh = null
  Pedido = null
  if (LinhaAtiva) SairLinha()
  Abrir(`<div class="Cab"><div><h2>Para ${Alvo.Nome}</h2></div><button class="Fechar" data-fechar>×</button></div><div class="Esq"></div><div class="Esq"></div><div class="Esq"></div>`)
  const Fim = [Alvo.Lat, Alvo.Lon]
  const Perto = (Ponto, Raio, N) => Paragens.map(P => ({ P, D: Metros(Ponto, [P.Lat, P.Lon]) })).filter(X => X.D < Raio).sort((A, B) => A.D - B.D).slice(0, N)
  const Ini = Perto(Pos, 700, 6)
  const Dest = Perto(Fim, 800, 8)
  const Dados = await Promise.all([...Ini, ...Dest].map(X => GetArrivals(X.P.Id)))
  const Chegam = new Map()
  Dest.forEach((X, I) => Dados[Ini.length + I].forEach(C => {
    const Id = Short(C.pattern_id)
    const Atual = Chegam.get(Id)
    if (!Atual || X.D < Atual.D) Chegam.set(Id, { ...X, Seq: C.stop_sequence })
  }))
  const Saidas = new Map()
  Ini.forEach((X, I) => Dados[I].forEach(C => {
    const Id = Short(C.pattern_id)
    const Unix = C.estimated_arrival_unix || C.scheduled_arrival_unix
    if (Minutos(Unix) < Andar(X.D) - 1) return
    const Atual = Saidas.get(Id)
    if (!Atual || Unix < Atual.Unix) Saidas.set(Id, { Padrao: Id, Linha: Short(C.line_id), Cab: C.headsign, Ini: X, Seq: C.stop_sequence, Unix, Vivo: !!C.estimated_arrival_unix })
  }))
  const Lista = []
  for (const [Id, Sai] of Saidas) {
    const F = Chegam.get(Id)
    if (!F || F.Seq <= Sai.Seq) continue
    Lista.push({ Pernas: [{ ...Sai, Fim: F }], Chegada: Math.max(Sai.Unix * 1000, Date.now() + Andar(Sai.Ini.D) * 60000) + ((F.Seq - Sai.Seq) * 100 + Andar(F.D) * 60) * 1000 })
  }
  if (Lista.length < 4) Lista.push(...await Trocas(Saidas, Chegam, Fim))
  Opcoes = Lista.sort((A, B) => A.Chegada - B.Chegada).slice(0, 8)
  Viagens = await Futuro
  if (Destino == Alvo) MostrarOpcoes()
}

const VerRota = async I => {
  const O = Opcoes[I]
  const Pernas = O.Pernas
  LinhaAtiva = Pernas.map(X => X.Linha)
  Filtrar()
  LimparLinha()
  const Pads = await Promise.all(Pernas.map(async X => Padroes[X.Padrao] || (Padroes[X.Padrao] = await GetPattern(X.Padrao))))
  const Formas = await Promise.all(Pads.map(X => GetShape(X.shape_id)))
  if (!LinhaAtiva || LinhaAtiva[0] != Pernas[0].Linha) return
  const Reta = (A, B) => ({ type: "Feature", geometry: { type: "LineString", coordinates: [[A[1], A[0]], [B[1], B[0]]] }, properties: { t: "p" } })
  const Parag = (P, C) => ({ type: "Feature", geometry: { type: "Point", coordinates: [P.Lon, P.Lat] }, properties: { t: "s", c: C, i: P.Id } })
  const Cor = X => Linhas[X.Linha] ? Linhas[X.Linha].color : "#444"
  const Ultima = Pernas[Pernas.length - 1]
  const Feicoes = Formas.map((F, N) => ({ type: "Feature", geometry: F.geojson.geometry, properties: { t: "l", c: Cor(Pernas[N]) } }))
  Feicoes.push(Reta(Pos, [Pernas[0].Ini.P.Lat, Pernas[0].Ini.P.Lon]), Reta([Ultima.Fim.P.Lat, Ultima.Fim.P.Lon], [Destino.Lat, Destino.Lon]), Parag(Pernas[0].Ini.P, "#12b55b"), Parag(Ultima.Fim.P, "#e5484d"))
  if (Pernas.length > 1) {
    const X = Pernas[0].Fim.P
    const Y = Pernas[1].Ini.P
    Feicoes.push(Reta([X.Lat, X.Lon], [Y.Lat, Y.Lon]), Parag(X, "#f5a623"), Parag(Y, "#f5a623"))
  }
  Revelar(Feicoes)
  Pinos.push(Pino([Destino.Lat, Destino.Lon], Destino.Nome))
  Encaixar([Pos, [Destino.Lat, Destino.Lon], ...Pernas.flatMap(X => [[X.Ini.P.Lat, X.Ini.P.Lon], [X.Fim.P.Lat, X.Fim.P.Lon]])])
  const Viagens = Pernas.map((X, N) => {
    const Tempos = Pads[N].trips[0].schedule
    const A = Tempos.find(T => T.stop_sequence == X.Seq)
    const B = Tempos.find(T => T.stop_sequence == X.Fim.Seq)
    return A && B ? Math.round((Segundos(B.arrival_time) - Segundos(A.arrival_time)) / 60) : (X.Fim.Seq - X.Seq) * 2
  })
  let Chega = Math.max(Pernas[0].Unix * 1000, Date.now() + Andar(Pernas[0].Ini.D) * 60000) + Viagens[0] * 60000
  if (Pernas[1]) Chega = Math.max(Chega + Andar(Pernas[1].Ini.D) * 60000, Pernas[1].Unix * 1000) + Viagens[1] * 60000
  Chega += Andar(Ultima.Fim.D) * 60000
  const Passos = Pernas.map((X, N) => `
    ${N ? `<div class="Passo"><b>Troca · ${Andar(X.Ini.D)} min a pé</b>Até ${X.Ini.P.Nome}</div>` : `<div class="Passo"><b>A pé · ${Andar(X.Ini.D)} min</b>Até ${X.Ini.P.Nome} (${Distancia(Pos, X.Ini.P)})</div>`}
    <div class="Passo">${Emb(X.Linha)}<b>${Quando(X.Unix)} · ${X.Vivo ? "tempo real" : "horário previsto"}</b>Autocarro para ${X.Cab}</div>
    <div class="Passo"><b>Viagem · ${Viagens[N]} min</b>${X.Fim.Seq - X.Seq} paragens, sai em ${X.Fim.P.Nome}</div>
  `).join("")
  Abrir(`
    <div class="Cab"><div><h2>Para ${Destino.Nome}</h2><div class="Sub">Chegas por volta das ${Hora(Chega / 1000)}</div></div><button class="Fechar" data-fechar>×</button></div>
    ${Passos}
    <div class="Passo"><b>A pé · ${Andar(Ultima.Fim.D)} min</b>Até ${Destino.Nome}</div>
    <button class="Botao" data-voltar>Outras opções</button>
  `)
}

const VerNovidades = () => {
  Abrir(`
    <div class="Cab"><div><h2>Novidades</h2><div class="Sub">Versão atual: v${Versao}</div></div><button class="Fechar" data-fechar>×</button></div>
    ${Versoes.map(X => `<div class="Aviso"><b>v${X.v} · ${X.data}</b><ul>${X.itens.map(I => `<li>${I}</li>`).join("")}</ul></div>`).join("")}
    <div class="Aviso"><b>Créditos</b><ul><li>Autocarros ao vivo: Carris Metropolitana (dados abertos)</li><li>Metro, comboio e outras ligações: Transitous</li><li>Mapa: © OpenStreetMap, OpenFreeMap e OpenMapTiles</li><li>Motor de mapas: MapLibre GL JS</li><li>Animações: Motion</li></ul></div>
  `)
}

Estado.addEventListener("click", VerNovidades)

// Events
Corpo.addEventListener("click", E => {
  const B = E.target.closest("button")
  if (!B) return
  const D = B.dataset
  if ("fechar" in D) Fechar()
  else if (D.stop) VerParagem(ParagemPorId[D.stop])
  else if (D.bus) VerBus(D.bus)
  else if (D.linha) VerLinha(D.linha)
  else if (D.local) {
    const X = Locais()[+D.local]
    VerPerto([X.Lat, X.Lon], X.Nome)
  } else if (D.apagar) {
    localStorage.setItem("Locais", JSON.stringify(Locais().filter((X, I) => I != +D.apagar)))
    DesenharLocais()
    VerPerto()
  } else if ("guardar" in D) FormLocal()
  else if (D.nome) document.getElementById("NomeLocal").value = D.nome
  else if ("aqui" in D) {
    const Nome = document.getElementById("NomeLocal").value.trim() || "Sítio"
    if (Pos) Guardar(Nome, Pos)
    else Localizar(() => Guardar(Nome, Pos))
  } else if ("mapa" in D) {
    const Nome = document.getElementById("NomeLocal").value.trim() || "Sítio"
    document.body.classList.remove("Aberta")
    Dica.textContent = `Toca no mapa para marcar «${Nome}»`
    Marcar = Ponto => Guardar(Nome, Ponto)
  } else if (D.rota) VerRota(+D.rota)
  else if (D.viagem) VerViagem(+D.viagem)
  else if ("novidades" in D) VerNovidades()
  else if ("voltar" in D) {
    SairLinha()
    MostrarOpcoes()
  } else if (D.ir) Planear(Locais()[+D.ir])
  else if ("iralvo" in D) Planear(Ultimo)
  else if (D.fav) {
    const Lista = Favoritas()
    const Nova = Lista.includes(D.fav) ? Lista.filter(X => X != D.fav) : [...Lista, D.fav]
    localStorage.setItem("Favoritas", JSON.stringify(Nova))
    B.classList.toggle("On")
  }
})

document.addEventListener("pointerdown", E => {
  const B = E.target.closest("button")
  if (!B || Reduz) return
  animate(B, { scale: 0.93 }, { type: "spring", stiffness: 600, damping: 22 })
  const Soltar2 = () => {
    animate(B, { scale: 1 }, { type: "spring", stiffness: 420, damping: 13 }).then(() => { B.style.transform = "" })
    removeEventListener("pointerup", Soltar2)
    removeEventListener("pointercancel", Soltar2)
  }
  addEventListener("pointerup", Soltar2)
  addEventListener("pointercancel", Soltar2)
})

const Menu = document.getElementById("Menu")
const Lente = document.getElementById("Lente")
const Abas = ["Mapa", "Perto", "Linhas", "Avisos"]
let Dedo = null

const IrAba = Nome => {
  const Ic = document.querySelector(`#Menu [data-aba="${Nome}"] svg`)
  if (Ic && !Reduz) animate(Ic, { transform: ["scale(1) rotate(0deg)", "scale(1.4) rotate(-14deg)", "scale(1) rotate(0deg)"] }, { duration: 0.55 })
  if (LinhaAtiva) SairLinha()
  Refresh = null
  Pedido = null
  Aba(Nome)
  if (Nome == "Mapa") Fechar()
  if (Nome == "Perto") VerPerto()
  if (Nome == "Linhas") VerLinhas()
  if (Nome == "Avisos") VerAvisos()
}

Menu.addEventListener("click", E => {
  const B = E.target.closest("button")
  if (B) IrAba(B.dataset.aba)
})

Menu.addEventListener("touchstart", E => {
  const R = Menu.getBoundingClientRect()
  Dedo = { X: E.touches[0].clientX, U: E.touches[0].clientX, Perto: false, Larg: (R.width - 24) / 4, Esq: R.left + 6, Atual: Abas.findIndex(A => document.querySelector(`#Menu [data-aba="${A}"]`).classList.contains("On")) }
}, { passive: true })

Menu.addEventListener("touchmove", E => {
  if (!Dedo) return
  const X = E.touches[0].clientX
  if (!Dedo.Perto && Math.abs(X - Dedo.X) < 8) return
  E.preventDefault()
  if (!Dedo.Perto) Menu.classList.add("Toca")
  Dedo.Perto = true
  const Passo = Dedo.Larg + 4
  const Px = Math.min(3 * Passo, Math.max(0, X - Dedo.Esq - Dedo.Larg / 2))
  const Esticar = Math.min(0.25, Math.abs(X - Dedo.U) * 0.02)
  Dedo.U = X
  Lente.style.transition = "none"
  Lente.style.transform = `translateX(${Px}px) scale(${1.1 + Esticar}, 1.1)`
  document.querySelectorAll("#Menu button").forEach((B, I) => B.classList.toggle("On", I == Math.round(Px / Passo)))
  Dedo.N = Math.round(Px / Passo)
}, { passive: false })

const Largou = E => {
  if (!Dedo) return
  const Foi = Dedo.Perto
  const N = Dedo.N
  Dedo = null
  Menu.classList.remove("Toca")
  if (!Foi) return
  E.preventDefault()
  Lente.style.transition = ""
  Lente.style.transform = ""
  IrAba(Abas[N])
}

Menu.addEventListener("touchend", Largou)
Menu.addEventListener("touchcancel", Largou)

document.getElementById("Localizar").onclick = () => {
  if (Pos) Voar(Pos, 16)
  else Localizar()
}

Busca.addEventListener("input", () => {
  const Texto = Busca.value.trim()
  const T = Tirar(Texto)
  clearTimeout(Espera)
  if (!T) return Resultados.innerHTML = ""
  const Ss = Locais().map((X, I) => [X, I]).filter(([X]) => Tirar(X.Nome).includes(T))
  const Ls = Object.values(Linhas).filter(X => X.short_name.startsWith(T) || Tirar(X.long_name).includes(T)).slice(0, 4)
  const Ps = Paragens.filter(P => P.Id.startsWith(T) || P.Norm.includes(T)).slice(0, 5)
  Resultados.innerHTML = (Ss.length ? `<div class="Grupo">Os meus sítios</div>` + Ss.map(([X, I]) => `<button class="Linha" data-ir="${I}"><span class="Ico">★</span><div><div class="Nome">${X.Nome}</div><div class="Det">Sítio guardado</div></div><span class="Ir">Ir</span></button>`).join("") : "")
    + (T.length > 2 ? `<div class="Grupo">Locais</div><div id="Lugares"><p class="Det Espera">A procurar locais…</p></div>` : "")
    + (Ls.length || Ps.length ? `<div class="Grupo">Linhas e paragens</div>` : "")
    + Ls.map(X => `<button class="Linha" data-linha="${X.id}">${Emb(X.id)}<div><div class="Nome">${X.long_name}</div><div class="Det">Linha</div></div></button>`).join("")
    + Ps.map(P => `<button class="Linha" data-stop="${P.Id}"><span class="Ico">P</span><div><div class="Nome">${P.Nome}</div><div class="Det">Paragem ${P.Id}</div></div></button>`).join("")
  if (T.length < 3) return
  Espera = setTimeout(async () => {
    const Lista = await Procurar(Texto).catch(() => [])
    if (Busca.value.trim() != Texto) return
    Lugares = Lista.map(X => ({ Nome: X.name || X.display_name.split(",")[0], Det: X.display_name.split(",").slice(1, 3).join(","), Lat: +X.lat, Lon: +X.lon }))
    document.getElementById("Lugares").innerHTML = Lugares.length ? Lugares.map((X, I) => `<button class="Linha" data-lugar="${I}"><span class="Ico">⌖</span><div><div class="Nome">${X.Nome}</div><div class="Det">${X.Det}</div></div><span class="Ir">Ir</span></button>`).join("") : `<p class="Det Espera">Nenhum local encontrado.</p>`
  }, 500)
})

Resultados.addEventListener("click", E => {
  const B = E.target.closest("button")
  if (!B) return
  Busca.value = ""
  Busca.blur()
  Resultados.innerHTML = ""
  if (B.dataset.linha) VerLinha(B.dataset.linha)
  else if (B.dataset.lugar) Planear(Lugares[+B.dataset.lugar])
  else if (B.dataset.ir) Planear(Locais()[+B.dataset.ir])
  else VerParagem(ParagemPorId[B.dataset.stop])
})

Mapa.on("moveend", () => {
  Indexar()
  Forcar = true
})

Mapa.on("move", () => {
  Forcar = true
})

Mapa.on("click", E => {
  if (Marcar) {
    const Cb = Marcar
    Marcar = null
    return Cb([E.lngLat.lat, E.lngLat.lng])
  }
  const Caixa = [[E.point.x - 14, E.point.y - 14], [E.point.x + 14, E.point.y + 14]]
  const Achou = Mapa.queryRenderedFeatures(Caixa, { layers: ["bus-ponto", "bus", "paragens", "rota-pontos"] })[0]
  if (!Achou) return
  if (Achou.layer.id.startsWith("bus")) VerBus(Achou.properties.id)
  else VerParagem(ParagemPorId[Achou.properties.i || Achou.properties.id])
})

const Cortes = [0.34, 0.55, 0.86]
let Arrasto = null

const Iniciar = (Y, Alvo) => {
  Arrasto = { Y, H: Folha.offsetHeight, U: Y, T: performance.now(), V: 0, Modo: Alvo.closest(".Pega, .Cab, #Corpo > h2") ? "folha" : null, Topo: Corpo.scrollTop }
}

const Mover = (Y, Parar) => {
  const Dy = Arrasto.Y - Y
  if (!Arrasto.Modo && Math.abs(Dy) > 6) {
    const Cheia = Arrasto.H >= innerHeight * 0.86 - 2
    Arrasto.Modo = (Dy > 0 && !Cheia) || (Dy < 0 && Arrasto.Topo <= 0) ? "folha" : "lista"
  }
  if (Arrasto.Modo != "folha") return
  Parar()
  Folha.classList.add("Arrasta")
  const Agora = performance.now()
  Arrasto.V = (Arrasto.U - Y) / Math.max(1, Agora - Arrasto.T)
  Arrasto.U = Y
  Arrasto.T = Agora
  document.documentElement.style.setProperty("--Alt", Math.min(innerHeight * 0.88, Math.max(60, Arrasto.H + Dy)) + "px")
}

const Soltou = () => {
  if (!Arrasto) return
  const Foi = Arrasto.Modo == "folha"
  const Alt = Folha.offsetHeight
  const H = Alt / innerHeight
  const V = Arrasto.V
  Arrasto = null
  if (!Foi) return
  let Corte = Cortes.reduce((A, B) => Math.abs(B - H) < Math.abs(A - H) ? B : A)
  if (V > 0.5) Corte = Cortes.find(C => C > H + 0.03) || Cortes[2]
  if (V < -0.5) Corte = [...Cortes].reverse().find(C => C < H - 0.03)
  const Fim = () => {
    Folha.classList.remove("Arrasta")
    document.documentElement.style.setProperty("--Alt", (Corte || 0.46) * 100 + "vh")
  }
  if (!Corte || H < 0.22) {
    Folha.classList.remove("Arrasta")
    Fechar()
    return setTimeout(() => document.documentElement.style.setProperty("--Alt", "46vh"), 600)
  }
  if (Reduz) return Fim()
  animate(Alt, Corte * innerHeight, { type: "spring", stiffness: 260, damping: 26, velocity: V * 1000, onUpdate: Y => document.documentElement.style.setProperty("--Alt", Y + "px"), onComplete: Fim })
}

Folha.addEventListener("touchstart", E => Iniciar(E.touches[0].clientY, E.target), { passive: true })
Folha.addEventListener("touchmove", E => Arrasto && Mover(E.touches[0].clientY, () => E.preventDefault()), { passive: false })
Folha.addEventListener("touchend", Soltou)
Folha.addEventListener("touchcancel", Soltou)

Folha.addEventListener("pointerdown", E => {
  if (E.pointerType != "mouse" || !E.target.closest(".Pega, .Cab, #Corpo > h2") || E.target.closest("button, input, a")) return
  Iniciar(E.clientY, E.target)
  Folha.setPointerCapture(E.pointerId)
})
Folha.addEventListener("pointermove", E => E.pointerType == "mouse" && Arrasto && Mover(E.clientY, () => {}))
Folha.addEventListener("pointerup", E => E.pointerType == "mouse" && Soltou())

// Start
await new Promise(R => Mapa.on("load", R))

const Onibus = Cor => {
  const C = document.createElement("canvas")
  C.width = 72
  C.height = 136
  const X = C.getContext("2d")
  X.shadowColor = "rgba(8, 20, 40, .4)"
  X.shadowBlur = 8
  X.shadowOffsetY = 3
  X.fillStyle = Cor
  X.beginPath()
  X.roundRect(14, 8, 44, 120, 13)
  X.fill()
  X.shadowColor = "transparent"
  X.lineWidth = 4
  X.strokeStyle = "#8a6a00"
  X.stroke()
  X.fillStyle = "rgba(255, 255, 255, .3)"
  X.beginPath()
  X.roundRect(22, 42, 28, 66, 7)
  X.fill()
  X.fillStyle = "#1b2733"
  X.beginPath()
  X.roundRect(20, 15, 32, 18, 6)
  X.fill()
  X.beginPath()
  X.roundRect(24, 113, 24, 9, 3)
  X.fill()
  X.fillStyle = "#ffe27a"
  X.beginPath()
  X.arc(23, 12, 2.6, 0, 7)
  X.arc(49, 12, 2.6, 0, 7)
  X.fill()
  return X.getImageData(0, 0, 72, 136)
}

Mapa.addSource("bus", { type: "geojson", data: Vazio })
Mapa.addSource("paragens", { type: "geojson", data: Vazio })
Mapa.addSource("linha", { type: "geojson", data: Vazio })
Mapa.addLayer({ id: "rota", type: "line", source: "linha", filter: ["==", ["get", "t"], "l"], layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": ["get", "c"], "line-width": ["interpolate", ["linear"], ["zoom"], 10, 3, 16, 7], "line-opacity": 0.9 } })
Mapa.addLayer({ id: "rota-passos", type: "line", source: "linha", filter: ["==", ["get", "t"], "p"], layout: { "line-cap": "round" }, paint: { "line-color": "#1a73e8", "line-width": 4, "line-dasharray": [0.1, 2] } })
Mapa.addLayer({ id: "paragens", type: "circle", source: "paragens", minzoom: 14.5, paint: { "circle-radius": ["interpolate", ["linear"], ["zoom"], 14.5, 3, 18, 7], "circle-color": "#fff", "circle-stroke-color": "#46515c", "circle-stroke-width": 2 } })
Mapa.addLayer({ id: "rota-pontos", type: "circle", source: "linha", filter: ["==", ["get", "t"], "s"], paint: { "circle-radius": ["interpolate", ["linear"], ["zoom"], 11, 3, 16, 7], "circle-color": "#fff", "circle-stroke-color": ["get", "c"], "circle-stroke-width": 3 } })
Mapa.addLayer({ id: "bus-ponto", type: "circle", source: "bus", maxzoom: 12.5, paint: { "circle-radius": ["interpolate", ["linear"], ["zoom"], 8, 3.5, 12.5, 6.5], "circle-color": ["get", "c"], "circle-stroke-color": "#8a6a00", "circle-stroke-width": 1.2 } })
Mapa.addLayer({ id: "bus", type: "symbol", source: "bus", minzoom: 12.5, layout: { "icon-image": ["concat", "b", ["get", "c"]], "icon-rotate": ["get", "r"], "icon-rotation-alignment": "map", "icon-allow-overlap": true, "icon-ignore-placement": true, "icon-size": ["interpolate", ["linear"], ["zoom"], 12.5, 0.28, 14, 0.48, 16, 0.85, 18, 1.2] } })
Mapa.addLayer({ id: "bus-nome", type: "symbol", source: "bus", minzoom: 15.2, layout: { "text-field": ["get", "n"], "text-font": ["Noto Sans Bold"], "text-size": ["interpolate", ["linear"], ["zoom"], 15.2, 9, 17, 12.5], "text-allow-overlap": true, "text-ignore-placement": true }, paint: { "text-color": ["get", "t"], "text-halo-color": ["get", "c"], "text-halo-width": 1.6 } })

const [ListaLinhas, ListaParagens] = await Promise.all([GetLines(), GetStops()])
Linhas = Object.fromEntries(ListaLinhas.map(X => [X.id, X]))
Mapa.addImage("b#ffc928", Onibus("#ffc928"), { pixelRatio: 2 })
Paragens = ListaParagens.map(([Id, Nome, Lat, Lon]) => ({ Id, Nome, Lat, Lon, Norm: Tirar(Nome) }))
ListaParagens.forEach(([Id, , , , Pids], I) => Pids.forEach(Pid => {
  if (!PadraoParagens.has(Pid)) PadraoParagens.set(Pid, [])
  PadraoParagens.get(Pid).push(Paragens[I])
}))
ParagemPorId = Object.fromEntries(Paragens.map(P => [P.Id, P]))
Mapa.getSource("paragens").setData({ type: "FeatureCollection", features: Paragens.map(P => ({ type: "Feature", geometry: { type: "Point", coordinates: [P.Lon, P.Lat] }, properties: { id: P.Id } })) })
DesenharLocais()
await Carregar()
setInterval(Carregar, 6000)
requestAnimationFrame(Quadro)
Mapa.once("idle", Indexar)
const Abertura = document.getElementById("Abertura")
if (Reduz) Abertura.remove()
else animate(Abertura, { opacity: 0, transform: "scale(1.12)" }, { duration: 0.6, delay: 0.5 }).then(() => Abertura.remove())
setInterval(() => Refresh && Refresh(), 15000)
fetch("version.json", { cache: "no-store" }).then(R => R.json()).then(async V => {
  if (V.v == Versao || sessionStorage.getItem("Recarga") == V.v) return
  sessionStorage.setItem("Recarga", V.v)
  for (const R of await navigator.serviceWorker.getRegistrations()) await R.unregister()
  for (const K of await caches.keys()) await caches.delete(K)
  location.replace(location.pathname + "?v=" + V.v)
})

if ("serviceWorker" in navigator) {
  const Tinha = navigator.serviceWorker.controller
  navigator.serviceWorker.register("sw.js")
  navigator.serviceWorker.addEventListener("controllerchange", () => Tinha && location.reload())
}

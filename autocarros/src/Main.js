import { GetVehicles, GetLines, GetStops, GetArrivals, GetAlerts, GetPattern, GetShape, Short } from "./Api.js"

// Map
const Mapa = L.map("Mapa", { zoomControl: false, attributionControl: false }).setView([38.74, -9.15], 12)
L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", { maxZoom: 19, subdomains: "abcd" }).addTo(Mapa)
L.control.attribution({ position: "bottomleft", prefix: false }).addAttribution("© OpenStreetMap · © CARTO").addTo(Mapa)

const CamadaLinha = L.layerGroup().addTo(Mapa)
const CamadaParagens = L.layerGroup().addTo(Mapa)
const CamadaBus = L.layerGroup().addTo(Mapa)
const CamadaLocais = L.layerGroup().addTo(Mapa)
const Canvas = L.canvas({ padding: 0.3 })
const Marcadores = new Map()
const Padroes = {}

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

const Folha = document.getElementById("Folha")
const Corpo = document.getElementById("Corpo")
const Busca = document.getElementById("Busca")
const Resultados = document.getElementById("Resultados")
const Estado = document.getElementById("Estado")
const Dica = document.getElementById("Dica")

// Helpers
const Tirar = T => T.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()

const Emb = Id => {
  const L1 = Linhas[Id]
  return `<span class="Emb" style="background:${L1.color};color:${L1.text_color}">${L1.short_name}</span>`
}

const Minutos = Unix => Math.round((Unix * 1000 - Date.now()) / 60000)

const Hora = Unix => new Date(Unix * 1000).toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" })

const Favoritas = () => JSON.parse(localStorage.getItem("Favoritas") || "[]")

const Locais = () => JSON.parse(localStorage.getItem("Locais") || "[]")

const Distancia = (Centro, P) => {
  const D = Mapa.distance(Centro, [P.Lat, P.Lon])
  return D < 1000 ? Math.round(D / 10) * 10 + " m" : (D / 1000).toFixed(1) + " km"
}

const Abrir = Html => {
  Corpo.innerHTML = Html
  Corpo.scrollTop = 0
  document.body.classList.add("Aberta")
}

const Fechar = () => {
  document.body.classList.remove("Aberta")
  Refresh = null
  Pedido = null
  if (LinhaAtiva) SairLinha()
  Aba("Mapa")
}

const Aba = Nome => {
  document.querySelectorAll("#Menu button").forEach(B => B.classList.toggle("On", B.dataset.aba == Nome))
}

// Vehicles
const Icone = V => {
  const L1 = Linhas[V.line_id]
  const Cor = L1 ? L1.color : "#444"
  const Txt = L1 ? L1.text_color : "#fff"
  return L.divIcon({
    className: "",
    iconSize: [36, 22],
    iconAnchor: [18, 11],
    html: `<div class="Bus" style="background:${Cor};color:${Txt}"><i style="color:${Cor};transform:rotate(${V.bearing}deg)"></i>${L1 ? L1.short_name : V.line_id}</div>`
  })
}

const Desenhar = () => {
  const Lim = Mapa.getBounds().pad(0.3)
  const Vistos = new Set()
  for (const V of Veiculos) {
    if (LinhaAtiva && V.line_id != LinhaAtiva) continue
    if (!Lim.contains([V.lat, V.lon])) continue
    Vistos.add(V.id)
    let M = Marcadores.get(V.id)
    if (!M) {
      M = L.marker([V.lat, V.lon], { icon: Icone(V) }).on("click", () => VerBus(V.id)).addTo(CamadaBus)
      Marcadores.set(V.id, M)
    } else {
      M.setLatLng([V.lat, V.lon])
      M.getElement().querySelector("i").style.transform = `rotate(${V.bearing}deg)`
    }
  }
  for (const [Id, M] of Marcadores) {
    if (Vistos.has(Id)) continue
    M.remove()
    Marcadores.delete(Id)
  }
}

const Carregar = async () => {
  const Dados = await GetVehicles().catch(() => null)
  if (!Dados) {
    Estado.className = "Off"
    Estado.textContent = "Sem ligação"
    return
  }
  const Limite = Date.now() - 600000
  Veiculos = Dados.filter(V => V.timestamp > Limite)
  VeiculoPorId = Object.fromEntries(Veiculos.map(V => [V.id, V]))
  Estado.className = ""
  Estado.textContent = `Ao vivo · ${Veiculos.length} autocarros`
  Desenhar()
  if (Pedido) Pedido()
}

const DesenharParagens = () => {
  CamadaParagens.clearLayers()
  if (Mapa.getZoom() < 15) return
  const Lim = Mapa.getBounds()
  let N = 0
  for (const P of Paragens) {
    if (!Lim.contains([P.Lat, P.Lon])) continue
    L.circleMarker([P.Lat, P.Lon], { renderer: Canvas, radius: 6, weight: 2.5, color: "#46515c", fillColor: "#fff", fillOpacity: 1 }).on("click", () => VerParagem(P)).addTo(CamadaParagens)
    if (++N > 600) break
  }
}

const VerBus = async Id => {
  const V = VeiculoPorId[Id]
  const L1 = Linhas[V.line_id]
  const Lugar = ParagemPorId[V.stop_id]
  const Estados = { STOPPED_AT: "Parado em", IN_TRANSIT_TO: "A caminho de", INCOMING_AT: "A chegar a" }
  const Seg = Math.max(0, Math.round((Date.now() - V.timestamp) / 1000))
  Pedido = () => {
    if (VeiculoPorId[Id]) Mapa.panTo([VeiculoPorId[Id].lat, VeiculoPorId[Id].lon])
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
  Mapa.flyTo([V.lat, V.lon], Math.max(Mapa.getZoom(), 15))
  const P = Padroes[Short(V.pattern_id)] || (Padroes[Short(V.pattern_id)] = await GetPattern(Short(V.pattern_id)))
  const Dest = document.getElementById("Destino")
  if (Dest) Dest.textContent = "Para " + P.headsign
}

// Stops
const VerParagem = async P => {
  Mapa.flyTo([P.Lat, P.Lon], Math.max(Mapa.getZoom(), 16))
  const Fav = Favoritas().includes(P.Id)
  Abrir(`
    <div class="Cab">
      <div><h2>${P.Nome}</h2><div class="Sub">Paragem ${P.Id}</div></div>
      <button class="Fav ${Fav ? "On" : ""}" data-fav="${P.Id}">★</button>
      <button class="Fechar" data-fechar>×</button>
    </div>
    <div id="Chegadas"><p class="Vazio">A carregar…</p></div>
  `)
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
  }
  Refresh()
}

// Lines
const SairLinha = () => {
  LinhaAtiva = null
  CamadaLinha.clearLayers()
  Desenhar()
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
  Desenhar()
  const Todos = await Promise.all(L1.pattern_ids.map(async P => Padroes[P] || (Padroes[P] = await GetPattern(P))))
  const Formas = await Promise.all(Todos.map(P => GetShape(P.shape_id)))
  if (LinhaAtiva != Id) return
  CamadaLinha.clearLayers()
  const Rotas = Formas.map(F => L.geoJSON(F.geojson, { style: { color: L1.color, weight: 5, opacity: 0.85 } }).addTo(CamadaLinha))
  Mapa.fitBounds(L.featureGroup(Rotas).getBounds(), { paddingTopLeft: [20, 130], paddingBottomRight: [20, innerHeight * 0.46 + 70] })
  const Vistos = new Set()
  for (const P of Todos) for (const S of P.path) {
    const Ps = ParagemPorId[S.stop_id]
    if (!Ps || Vistos.has(S.stop_id)) continue
    Vistos.add(S.stop_id)
    L.circleMarker([Ps.Lat, Ps.Lon], { renderer: Canvas, radius: 5, weight: 3, color: L1.color, fillColor: "#fff", fillOpacity: 1 }).on("click", () => VerParagem(Ps)).addTo(CamadaLinha)
  }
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
    Eu = L.marker(Pos, { icon: L.divIcon({ className: "", html: `<div class="Eu"></div>`, iconSize: [16, 16] }), interactive: false, zIndexOffset: -500 }).addTo(Mapa)
    navigator.geolocation.watchPosition(X => {
      Pos = [X.coords.latitude, X.coords.longitude]
      Eu.setLatLng(Pos)
    })
    Mapa.flyTo(Pos, 16)
    if (Depois) Depois()
  }, () => Abrir(`<p class="Vazio">Não consegui obter a tua localização. Ativa a localização para este site.</p>`))
}

const DesenharLocais = () => {
  CamadaLocais.clearLayers()
  Locais().forEach(X => {
    L.marker([X.Lat, X.Lon], { icon: L.divIcon({ className: "", html: `<div class="Pin">${X.Nome}</div>`, iconSize: [0, 0] }) })
      .on("click", () => VerPerto([X.Lat, X.Lon], X.Nome)).addTo(CamadaLocais)
  })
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
  const Perto = Paragens.map(P => [Mapa.distance(Centro, [P.Lat, P.Lon]), P]).sort((A, B) => A[0] - B[0]).slice(0, 8).map(X => X[1])
  Mapa.flyTo(Centro, 16)
  const Sitios = Locais().map((X, I) => `<div class="Linha"><button class="Grande" data-local="${I}"><div class="Nome">${X.Nome}</div><div class="Det">${Pos ? Distancia(Pos, { Lat: X.Lat, Lon: X.Lon }) + " de ti" : "Ver paragens"}</div></button><button class="Fechar" data-apagar="${I}">×</button></div>`).join("")
  Abrir(`<h2>${Titulo || "Paragens perto de ti"}</h2>${Meu ? `<div class="Grupo">Os meus sítios</div>${Sitios}<button class="Botao" data-guardar>+ Guardar sítio</button>` : ""}${VerFavoritas()}<div class="Grupo">Mais próximas</div><div id="Perto">${Perto.map(P => `<button class="Linha" data-stop="${P.Id}"><div><div class="Nome">${P.Nome}</div><div class="Det">${Distancia(Centro, P)}</div><div class="Mini" id="P${P.Id}"></div></div></button>`).join("")}</div>`)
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
  Abrir(`<h2>Avisos de serviço</h2><p class="Vazio">A carregar…</p>`)
  const Lista = await GetAlerts()
  const Texto = X => X.translation.find(T => T.language == "pt")?.text || X.translation[0].text
  Abrir(`<h2>Avisos de serviço</h2>${Lista.slice(0, 40).map(A => `<div class="Aviso"><b>${A.header_text ? Texto(A.header_text) : ""}</b>${A.description_text ? Texto(A.description_text) : ""}</div>`).join("") || `<p class="Vazio">Sem avisos.</p>`}`)
}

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
    Mapa.once("click", E => Guardar(Nome, [E.latlng.lat, E.latlng.lng]))
  } else if (D.fav) {
    const Lista = Favoritas()
    const Nova = Lista.includes(D.fav) ? Lista.filter(X => X != D.fav) : [...Lista, D.fav]
    localStorage.setItem("Favoritas", JSON.stringify(Nova))
    B.classList.toggle("On")
  }
})

document.getElementById("Menu").addEventListener("click", E => {
  const B = E.target.closest("button")
  if (!B) return
  if (LinhaAtiva) SairLinha()
  Refresh = null
  Pedido = null
  Aba(B.dataset.aba)
  if (B.dataset.aba == "Mapa") Fechar()
  if (B.dataset.aba == "Perto") VerPerto()
  if (B.dataset.aba == "Linhas") VerLinhas()
  if (B.dataset.aba == "Avisos") VerAvisos()
})

document.getElementById("Localizar").onclick = () => {
  if (Pos) Mapa.flyTo(Pos, 16)
  else Localizar()
}

Busca.addEventListener("input", () => {
  const T = Tirar(Busca.value.trim())
  if (!T) return Resultados.innerHTML = ""
  const Ls = Object.values(Linhas).filter(X => X.short_name.startsWith(T) || Tirar(X.long_name).includes(T)).slice(0, 5)
  const Ps = Paragens.filter(P => P.Id.startsWith(T) || P.Norm.includes(T)).slice(0, 8)
  Resultados.innerHTML = Ls.map(X => `<button class="Linha" data-linha="${X.id}">${Emb(X.id)}<div><div class="Nome">${X.long_name}</div></div></button>`).join("")
    + Ps.map(P => `<button class="Linha" data-stop="${P.Id}"><div><div class="Nome">${P.Nome}</div><div class="Det">Paragem ${P.Id}</div></div></button>`).join("")
})

Resultados.addEventListener("click", E => {
  const B = E.target.closest("button")
  if (!B) return
  Busca.value = ""
  Busca.blur()
  Resultados.innerHTML = ""
  if (B.dataset.linha) VerLinha(B.dataset.linha)
  else VerParagem(ParagemPorId[B.dataset.stop])
})

Mapa.on("moveend", () => {
  document.getElementById("Mapa").classList.toggle("Longe", Mapa.getZoom() < 14)
  Desenhar()
  DesenharParagens()
})

// Start
const [ListaLinhas, ListaParagens] = await Promise.all([GetLines(), GetStops()])
Linhas = Object.fromEntries(ListaLinhas.map(X => [X.id, X]))
Paragens = ListaParagens.map(([Id, Nome, Lat, Lon]) => ({ Id, Nome, Lat, Lon, Norm: Tirar(Nome) }))
ParagemPorId = Object.fromEntries(Paragens.map(P => [P.Id, P]))
DesenharLocais()
await Carregar()
setInterval(Carregar, 6000)
setInterval(() => Refresh && Refresh(), 15000)
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js")

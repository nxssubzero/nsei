import { GetVehicles, GetLines, GetStops, GetArrivals, GetAlerts, GetPattern, GetShape, Procurar, Short } from "./Api.js"

// Map
const Mapa = L.map("Mapa", { zoomControl: false, attributionControl: false }).setView([38.74, -9.15], 12)
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19 }).addTo(Mapa)
L.control.attribution({ position: "bottomleft", prefix: false }).addAttribution("© OpenStreetMap").addTo(Mapa)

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
let Destino = null
let Opcoes = []
let Lugares = []
let Espera = null
let Ultimo = null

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
  if (!L1) return `<span class="Emb">${Id}</span>`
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
  if (Titulo) Ultimo = { Nome: Titulo, Lat: Centro[0], Lon: Centro[1] }
  const Perto = Paragens.map(P => [Mapa.distance(Centro, [P.Lat, P.Lon]), P]).sort((A, B) => A[0] - B[0]).slice(0, 8).map(X => X[1])
  Mapa.flyTo(Centro, 16)
  const Sitios = Locais().map((X, I) => `<div class="Linha"><button class="Grande" data-local="${I}"><div class="Nome">${X.Nome}</div><div class="Det">${Pos ? Distancia(Pos, { Lat: X.Lat, Lon: X.Lon }) + " de ti" : "Ver paragens"}</div></button><button class="Ir" data-ir="${I}">Ir</button><button class="Fechar" data-apagar="${I}">×</button></div>`).join("")
  Abrir(`<h2>${Titulo || "Paragens perto de ti"}</h2>${Titulo ? `<button class="Botao" data-iralvo>Como chegar aqui</button>` : ""}${Meu ? `<div class="Grupo">Os meus sítios</div>${Sitios}<button class="Botao" data-guardar>+ Guardar sítio</button>` : ""}${VerFavoritas()}<div class="Grupo">Mais próximas</div><div id="Perto">${Perto.map(P => `<button class="Linha" data-stop="${P.Id}"><div><div class="Nome">${P.Nome}</div><div class="Det">${Distancia(Centro, P)}</div><div class="Mini" id="P${P.Id}"></div></div></button>`).join("")}</div>`)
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

// Route
const Andar = M => Math.max(1, Math.round(M * 1.3 / 75))

const Segundos = H => {
  const [A, B] = H.split(":")
  return A * 3600 + B * 60
}

const Ponto = (P, Cor) => L.circleMarker([P.Lat, P.Lon], { renderer: Canvas, radius: 8, weight: 4, color: Cor, fillColor: "#fff", fillOpacity: 1 }).addTo(CamadaLinha)

const MostrarOpcoes = () => {
  Abrir(`
    <div class="Cab"><div><h2>Para ${Destino.Nome}</h2><div class="Sub">A partir de onde estás agora</div></div><button class="Fechar" data-fechar>×</button></div>
    ${Opcoes.length ? Opcoes.map((O, I) => {
      const Min = Minutos(O.Unix)
      return `<button class="Linha" data-rota="${I}">${Emb(O.Linha)}
        <div><div class="Nome">Para ${O.Cab}</div><div class="Det">A pé ${Andar(O.Embarque.D)} min até ${O.Embarque.P.Nome}</div><div class="Det">Sai em ${O.Desembarque.P.Nome}</div></div>
        <div class="Tempo ${O.Vivo ? "Vivo" : ""}">${Min < 1 ? "Agora" : Min < 60 ? Min + " min" : Hora(O.Unix)}<small>${O.Vivo ? "tempo real" : "previsto"}</small></div>
      </button>`
    }).join("") : `<p class="Vazio">Não encontrei autocarros diretos entre onde estás e este destino. Ainda não faço transbordos.</p>`}
  `)
}

const Planear = async Alvo => {
  if (!Pos) return Localizar(() => Planear(Alvo))
  Destino = Alvo
  Refresh = null
  Pedido = null
  if (LinhaAtiva) SairLinha()
  Abrir(`<div class="Cab"><div><h2>Para ${Alvo.Nome}</h2></div><button class="Fechar" data-fechar>×</button></div><p class="Vazio">A procurar ligações…</p>`)
  const Perto = (Ponto, Raio, N) => Paragens.map(P => ({ P, D: Mapa.distance(Ponto, [P.Lat, P.Lon]) })).filter(X => X.D < Raio).sort((A, B) => A.D - B.D).slice(0, N)
  const Ini = Perto(Pos, 700, 6)
  const Fim = Perto([Alvo.Lat, Alvo.Lon], 800, 8)
  const Dados = await Promise.all([...Ini, ...Fim].map(X => GetArrivals(X.P.Id)))
  const Chegam = new Map()
  Fim.forEach((X, I) => Dados[Ini.length + I].forEach(C => {
    const Id = Short(C.pattern_id)
    const Atual = Chegam.get(Id)
    if (!Atual || X.D < Atual.D) Chegam.set(Id, { ...X, Seq: C.stop_sequence })
  }))
  const Melhor = new Map()
  Ini.forEach((X, I) => Dados[I].forEach(C => {
    const Id = Short(C.pattern_id)
    const F = Chegam.get(Id)
    const Unix = C.estimated_arrival_unix || C.scheduled_arrival_unix
    if (!F || F.Seq <= C.stop_sequence || Minutos(Unix) < Andar(X.D) - 1) return
    const Atual = Melhor.get(Id)
    if (!Atual || Unix < Atual.Unix) Melhor.set(Id, { Padrao: Id, Linha: Short(C.line_id), Cab: C.headsign, Embarque: X, Seq: C.stop_sequence, Desembarque: F, Unix, Vivo: !!C.estimated_arrival_unix })
  }))
  Opcoes = [...Melhor.values()].sort((A, B) => A.Unix - B.Unix).slice(0, 8)
  if (Destino == Alvo) MostrarOpcoes()
}

const VerRota = async I => {
  const O = Opcoes[I]
  const L1 = Linhas[O.Linha]
  const Cor = L1 ? L1.color : "#444"
  LinhaAtiva = O.Linha
  Desenhar()
  CamadaLinha.clearLayers()
  const P = Padroes[O.Padrao] || (Padroes[O.Padrao] = await GetPattern(O.Padrao))
  const F = await GetShape(P.shape_id)
  if (LinhaAtiva != O.Linha) return
  const Ini = O.Embarque.P
  const Fim = O.Desembarque.P
  const Passos = { color: "#1a73e8", weight: 4, dashArray: "2 8", lineCap: "round" }
  L.geoJSON(F.geojson, { style: { color: Cor, weight: 5, opacity: 0.9 } }).addTo(CamadaLinha)
  L.polyline([Pos, [Ini.Lat, Ini.Lon]], Passos).addTo(CamadaLinha)
  L.polyline([[Fim.Lat, Fim.Lon], [Destino.Lat, Destino.Lon]], Passos).addTo(CamadaLinha)
  Ponto(Ini, "#12b55b")
  Ponto(Fim, "#e5484d")
  L.marker([Destino.Lat, Destino.Lon], { icon: L.divIcon({ className: "", html: `<div class="Pin">${Destino.Nome}</div>`, iconSize: [0, 0] }) }).addTo(CamadaLinha)
  Mapa.fitBounds(L.latLngBounds([Pos, [Ini.Lat, Ini.Lon], [Fim.Lat, Fim.Lon], [Destino.Lat, Destino.Lon]]), { paddingTopLeft: [30, 130], paddingBottomRight: [30, innerHeight * 0.46 + 70] })
  const Tempos = P.trips[0].schedule
  const A = Tempos.find(X => X.stop_sequence == O.Seq)
  const B = Tempos.find(X => X.stop_sequence == O.Desembarque.Seq)
  const Viagem = A && B ? Math.round((Segundos(B.arrival_time) - Segundos(A.arrival_time)) / 60) : (O.Desembarque.Seq - O.Seq) * 2
  const Chega = Math.max(O.Unix * 1000, Date.now() + Andar(O.Embarque.D) * 60000) + (Viagem + Andar(O.Desembarque.D)) * 60000
  const Min = Minutos(O.Unix)
  Abrir(`
    <div class="Cab"><div><h2>Para ${Destino.Nome}</h2><div class="Sub">Chegas por volta das ${Hora(Chega / 1000)}</div></div><button class="Fechar" data-fechar>×</button></div>
    <div class="Passo"><b>A pé · ${Andar(O.Embarque.D)} min</b>Até ${Ini.Nome} (${Distancia(Pos, Ini)})</div>
    <div class="Passo">${Emb(O.Linha)}<b>${Min < 1 ? "Agora" : "Em " + Min + " min"} · ${O.Vivo ? "tempo real" : "horário previsto"}</b>Autocarro para ${O.Cab}</div>
    <div class="Passo"><b>Viagem · ${Viagem} min</b>${O.Desembarque.Seq - O.Seq} paragens, sai em ${Fim.Nome}</div>
    <div class="Passo"><b>A pé · ${Andar(O.Desembarque.D)} min</b>Até ${Destino.Nome}</div>
    <button class="Botao" data-voltar>Outras opções</button>
  `)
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
  } else if (D.rota) VerRota(+D.rota)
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
  const Texto = Busca.value.trim()
  const T = Tirar(Texto)
  clearTimeout(Espera)
  if (!T) return Resultados.innerHTML = ""
  const Ss = Locais().map((X, I) => [X, I]).filter(([X]) => Tirar(X.Nome).includes(T))
  const Ls = Object.values(Linhas).filter(X => X.short_name.startsWith(T) || Tirar(X.long_name).includes(T)).slice(0, 4)
  const Ps = Paragens.filter(P => P.Id.startsWith(T) || P.Norm.includes(T)).slice(0, 5)
  Resultados.innerHTML = Ss.map(([X, I]) => `<button class="Linha" data-ir="${I}"><div><div class="Nome">Ir para ${X.Nome}</div><div class="Det">Sítio guardado</div></div></button>`).join("")
    + Ls.map(X => `<button class="Linha" data-linha="${X.id}">${Emb(X.id)}<div><div class="Nome">${X.long_name}</div></div></button>`).join("")
    + Ps.map(P => `<button class="Linha" data-stop="${P.Id}"><div><div class="Nome">${P.Nome}</div><div class="Det">Paragem ${P.Id}</div></div></button>`).join("")
    + `<div id="Lugares"></div>`
  if (T.length < 3) return
  Espera = setTimeout(async () => {
    const Lista = await Procurar(Texto)
    if (Busca.value.trim() != Texto) return
    Lugares = Lista.map(X => ({ Nome: X.name || X.display_name.split(",")[0], Det: X.display_name, Lat: +X.lat, Lon: +X.lon }))
    document.getElementById("Lugares").innerHTML = Lugares.map((X, I) => `<button class="Linha" data-lugar="${I}"><div><div class="Nome">Ir para ${X.Nome}</div><div class="Det">${X.Det}</div></div></button>`).join("")
  }, 600)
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

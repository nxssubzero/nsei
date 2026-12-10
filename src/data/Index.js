import { Store } from "../core/Store.js"
import Matematica from "./Subjects/Matematica.js"
import Portugues from "./Subjects/Portugues.js"
import Ingles from "./Subjects/Ingles.js"
import FisicoQuimica from "./Subjects/FisicoQuimica.js"
import CienciasNaturais from "./Subjects/CienciasNaturais.js"
import Historia from "./Subjects/Historia.js"
import Geografia from "./Subjects/Geografia.js"
import Frances from "./Subjects/Frances.js"
import MatematicaExtra from "./Extras/Matematica.js"
import PortuguesExtra from "./Extras/Portugues.js"
import InglesExtra from "./Extras/Ingles.js"
import FisicoQuimicaExtra from "./Extras/FisicoQuimica.js"
import CienciasNaturaisExtra from "./Extras/CienciasNaturais.js"
import HistoriaExtra from "./Extras/Historia.js"
import GeografiaExtra from "./Extras/Geografia.js"
import MatematicaMore from "./More/Matematica.js"
import PortuguesMore from "./More/Portugues.js"
import InglesMore from "./More/Ingles.js"
import FisicoQuimicaMore from "./More/FisicoQuimica.js"
import CienciasNaturaisMore from "./More/CienciasNaturais.js"
import HistoriaMore from "./More/Historia.js"
import GeografiaMore from "./More/Geografia.js"
import FrancesMore from "./More/Frances.js"
import PortuguesFull from "./Full/Portugues.js"
import MatematicaFull from "./Full/Matematica.js"
import InglesFull from "./Full/Ingles.js"
import FrancesFull from "./Full/Frances.js"
import FisicoQuimicaFull from "./Full/FisicoQuimica.js"
import CienciasNaturaisFull from "./Full/CienciasNaturais.js"
import HistoriaFull from "./Full/Historia.js"
import GeografiaFull from "./Full/Geografia.js"

const Merge = (Subject, Extra = {}, More = []) => ({
  ...Subject,
  Chapters: [...Subject.Chapters.map(C => ({
    ...C,
    Sections: [...C.Sections, ...(Extra[C.Id]?.Sections || [])],
    Questions: [...C.Questions, ...(Extra[C.Id]?.Questions || [])]
  })), ...More]
})

export const Subjects = [
  Merge(Portugues, PortuguesExtra, [...PortuguesMore, ...PortuguesFull]), Merge(Matematica, MatematicaExtra, [...MatematicaMore, ...MatematicaFull]), Merge(Ingles, InglesExtra, [...InglesMore, ...InglesFull]), Merge(Frances, {}, [...FrancesMore, ...FrancesFull]),
  Merge(FisicoQuimica, FisicoQuimicaExtra, [...FisicoQuimicaMore, ...FisicoQuimicaFull]), Merge(CienciasNaturais, CienciasNaturaisExtra, [...CienciasNaturaisMore, ...CienciasNaturaisFull]), Merge(Historia, HistoriaExtra, [...HistoriaMore, ...HistoriaFull]),
  Merge(Geografia, GeografiaExtra, [...GeografiaMore, ...GeografiaFull])
]

export const FindSubject = Id => Subjects.find(S => S.Id === Id)
export const FindChapter = (SubjectId, ChapterId) => FindSubject(SubjectId)?.Chapters.find(C => C.Id === ChapterId)
export const ChapterKey = (Subject, Chapter) => Subject.Id + "/" + Chapter.Id

export function SubjectProgress(Subject) {
  const Done = Subject.Chapters.filter(C => Store.Get().Done[ChapterKey(Subject, C)]).length
  return Math.round((Done / Subject.Chapters.length) * 100)
}

export function TotalProgress() {
  const All = Subjects.flatMap(S => S.Chapters.map(C => ChapterKey(S, C)))
  const Done = All.filter(K => Store.Get().Done[K]).length
  return { Done, Total: All.length, Pct: Math.round((Done / All.length) * 100) }
}

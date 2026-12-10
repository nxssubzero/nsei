import { Store } from "../core/Store.js"
import Matematica from "./Subjects/Matematica.js"
import Portugues from "./Subjects/Portugues.js"
import Ingles from "./Subjects/Ingles.js"
import FisicoQuimica from "./Subjects/FisicoQuimica.js"
import CienciasNaturais from "./Subjects/CienciasNaturais.js"
import Historia from "./Subjects/Historia.js"
import Geografia from "./Subjects/Geografia.js"
import Tic from "./Subjects/Tic.js"
import EducacaoFisica from "./Subjects/EducacaoFisica.js"
import Cidadania from "./Subjects/Cidadania.js"

export const Subjects = [Portugues, Matematica, Ingles, FisicoQuimica, CienciasNaturais, Historia, Geografia, Tic, EducacaoFisica, Cidadania]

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

// Core
import { Route, Start } from "./core/Router.js"
import "./core/Store.js"

// Pages
import { Header } from "./components/Header.js"
import { Home } from "./pages/Home.js"
import { Subject } from "./pages/Subject.js"
import { Chapter } from "./pages/Chapter.js"
import { Test } from "./pages/Test.js"
import { Progress } from "./pages/Progress.js"
import { Search } from "./pages/Search.js"
import { NotFound } from "./pages/NotFound.js"

document.getElementById("Header").replaceWith(Header())

Route("/", Home)
Route("/disciplina/:Id", Subject)
Route("/disciplina/:Id/:Chapter", Chapter)
Route("/teste/:Id", Test)
Route("/progresso", Progress)
Route("/pesquisa/:Text", Search)

Start(NotFound)

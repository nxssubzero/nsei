const Key = "AulaDigital9"
const State = JSON.parse(localStorage.getItem(Key) || "{}")

State.Done ??= {}
State.Scores ??= {}
State.Tests ??= []
State.Theme ??= matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"

const Save = () => localStorage.setItem(Key, JSON.stringify(State))

export const Store = {
  Get: () => State,

  Done(Id) {
    State.Done[Id] = true
    Save()
  },

  Score(Id, Pct) {
    State.Scores[Id] = Math.max(State.Scores[Id] || 0, Pct)
    if (Pct >= 50) State.Done[Id] = true
    Save()
  },

  AddTest(Entry) {
    State.Tests.unshift(Entry)
    State.Tests = State.Tests.slice(0, 30)
    Save()
  },

  Theme(Value) {
    State.Theme = Value
    document.documentElement.dataset.theme = Value
    Save()
  },

  Reset() {
    State.Done = {}
    State.Scores = {}
    State.Tests = []
    Save()
  }
}

document.documentElement.dataset.theme = State.Theme

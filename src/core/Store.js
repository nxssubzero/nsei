const Key = "Estuda9"
const State = JSON.parse(localStorage.getItem(Key) || "{}")

State.Done ??= {}
State.Scores ??= {}
State.Tests ??= []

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

  Reset() {
    State.Done = {}
    State.Scores = {}
    State.Tests = []
    Save()
  }
}


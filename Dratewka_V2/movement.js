// movement.js - logika ruchu gracza po mapie

import { locations } from "./const.js"

let txt = document.querySelector("#txt")

// Zwraca true jeśli ruch się udał, false jeśli zablokowany
export function move(cmd, current, dragonDead, render, inventory) {
  let currentLoc = locations["l" + current.i + current.j]
  document.querySelector("#txt").textContent = ""
  if (cmd == "N" || cmd == "NORTH") {
    if (currentLoc.canN) {
      
      current.i--
    }
    return true
  }

  if (cmd == "E" || cmd == "EAST") {
    if (currentLoc.canE) current.j++
    return true
  }

  if (cmd == "S" || cmd == "SOUTH") {
    if (currentLoc.canS) current.i++
    return true
  }

 if (cmd == "W" || cmd == "WEST") {
  if (currentLoc.canW) {
    if (current.j - 1 == 2 && current.i == 4 && !dragonDead) {
      txt.textContent = "There is a dragon inside..."
      setTimeout(() => { txt.textContent = "You are too scared to enter!" }, 1500)
      return false
    }
    current.j--
  }
  
  return true
}

  return false // nie było to polecenie ruchu
}
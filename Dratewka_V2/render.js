// render.js - odświeżanie widoku gry

import { locations, items } from "./const.js"

// Referencje do elementów DOM
let loc   = document.querySelector("#loc")
let zdj   = document.querySelector("#zdj")
let where = document.querySelector("#where")
let see   = document.querySelector("#see")
let hold  = document.querySelector("#hold")
let kN    = document.querySelector("#kN")
let kE    = document.querySelector("#kE")
let kS    = document.querySelector("#kS")
let kW    = document.querySelector("#kW")

export function render(current, inventory) {
  let key        = "l" + current.i + current.j
  let currentLoc = locations[key]

  // Nazwa lokacji
  loc.textContent = currentLoc.text

  // Obrazek (img może być string lub tablica - bierzemy pierwszy)
  let imgSrc = Array.isArray(currentLoc.img) ? currentLoc.img[0] : currentLoc.img
  zdj.innerHTML = `<img src="${imgSrc}">`

  // Kompas - zielony gdy można iść, przezroczysty gdy nie
  kN.style.color = currentLoc.canN ? "#b8ff40" : "transparent"
  kE.style.color = currentLoc.canE ? "#b8ff40" : "transparent"
  kS.style.color = currentLoc.canS ? "#b8ff40" : "transparent"
  kW.style.color = currentLoc.canW ? "#b8ff40" : "transparent"

  // "You can go"
  let dirs = []
  if (currentLoc.canN) dirs.push("NORTH")
  if (currentLoc.canE) dirs.push("EAST")
  if (currentLoc.canS) dirs.push("SOUTH")
  if (currentLoc.canW) dirs.push("WEST")
  where.textContent = "You can go " + dirs.join(", ")

  // "You see" - przedmioty leżące na tej lokacji
  let visible = []
  for (let id in items) { if (items[id].location == key) visible.push(items[id].nameInSentence) }
  see.textContent = "You see " + (visible.length ? visible.join(", ") : "nothing")

  // "You are carrying"
  hold.textContent = inventory
    ? "You are carrying " + inventory.nameInSentence
    : "You are carrying nothing"
}
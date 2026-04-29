// commands.js - obsługa poleceń T, D, U, V, G

import { items, uses } from "./const.js"

let txt         = document.querySelector("#txt")
let overlay     = document.querySelector("#overlay")
let overlayText = document.querySelector("#overlay-text")

// TAKE - podniesienie przedmiotu
export function handleTake(arg, key, inventory, locations) {
  let found = null
  for (let id in items) {
    if (items[id].name == arg && items[id].location == key) { found = items[id]; break }
  }
  if (!found) {
    txt.textContent = "There isn't anything like that here"
  } else if (found.interactive == 0) {
    txt.textContent = "You can't carry it"
  } else if (inventory != null) {
    txt.textContent = "You are carrying something"
  } else {
    found.location = "inventory"
    txt.textContent = "You are taking " + found.nameInSentence
    return found // zwraca nowy inventory
  }
  return inventory // bez zmian
}

// DROP - odłożenie przedmiotu
export function handleDrop(arg, key, inventory) {
  if (inventory == null) {
    txt.textContent = "You are not carrying anything"
    return inventory
  }
  if (arg && inventory.name != arg) {
    txt.textContent = "You are not carrying it"
    return inventory
  }
  // max 3 przedmioty z interactive=1 na lokacji
  let count = 0
  for (let id in items) { if (items[id].location == key && items[id].interactive == 1) count++ }
  if (count >= 3) {
    txt.textContent = "You can't store any more here"
    return inventory
  }
  txt.textContent = "You are about to drop " + inventory.nameInSentence
  inventory.location = key
  return null // ręce puste
}

// USE - użycie przedmiotu
// Zwraca obiekt { inventory, okCount, dragonDead, gameOver } ze zaktualizowanym stanem
export function handleUse(key, inventory, okCount, dragonDead, locations, overlay, overlayText, render, current) {
  if (!inventory) {
    txt.textContent = "You aren't carrying anything like that"
    return { inventory, okCount, dragonDead, gameOver: false }
  }

  // Szukamy pasującej reguły USE
  let use = null
  for (let u of uses) { if (u.item == inventory.name && u.loc == key) { use = u; break } }

  if (!use) {
    txt.textContent = "Nothing happened"
    return { inventory, okCount, dragonDead, gameOver: false }
  }

  // Znajdź przedmiot wynikowy
  let resultItem = null
  for (let id in items) { if (items[id].name == use.result) { resultItem = items[id]; break } }

  // Zużyj przedmiot
  inventory.location = null
  inventory = null

  if (use.ok) {
    // Część owcy ląduje na l43 (przedpole jaskini)
    okCount++
    if (resultItem) resultItem.location = "l43"

    // Po 6 częściach owca pojawia się w rękach
    if (okCount >= 6) {
      let sheep = null
      for (let id in items) { if (items[id].name == "SHEEP") { sheep = items[id]; break } }
      if (sheep) { sheep.location = "inventory"; inventory = sheep }
    }
  } else if (use.result == "dead dragon") {
    // martwy smok ląduje na lokacji, nie w rękach
    dragonDead = true
    if (resultItem) resultItem.location = key
  } else if (resultItem) {
    resultItem.location = "inventory"
    inventory = resultItem
  }

  // Kopanie siarki - dwa timeouty
  if (use.timeout) {
    txt.textContent = "You are digging..."
    setTimeout(() => {
      txt.textContent = "and digging..."
      setTimeout(() => { txt.textContent = use.msg; render(current, inventory) }, 1500)
    }, 1500)
    return { inventory, okCount, dragonDead, gameOver: false, async: true }
  }

  // Smok zjada owcę i ginie - timeout z komunikatem
  if (use.result == "dead dragon") {
    txt.textContent = "The dragon noticed your gift..."
    setTimeout(() => {
      txt.textContent = "The dragon ate your sheep and died!"
      locations["l42"].img = "img/42dead.gif"
      render(current, inventory)
    }, 2000)
    return { inventory, okCount, dragonDead, gameOver: false, async: true }
  }

  // Koniec gry - buty dla króla
  if (use.result == "PRIZE") {
    txt.textContent = use.msg
    setTimeout(() => {
      overlayText.innerHTML = `<img src="img/win.gif" style="width:100%"><br>YOU WIN! Congratulations Dratewka!`
      overlay.style.display = "block"
    }, 2000)
    return { inventory, okCount, dragonDead, gameOver: true, async: true }
  }

  txt.textContent = use.msg
  return { inventory, okCount, dragonDead, gameOver: false }
}

// VOCABULARY - ekran pomocy
export function handleVocabulary() {
  overlayText.innerHTML =
    "NORTH or N, SOUTH or S<br>WEST or W, EAST or E<br>TAKE (object) or T (object)<br>DROP (object) or D (object)<br>USE (object) or U (object)<br>GOSSIPS or G, VOCABULARY or V"
  overlay.style.display = "block"
}

// GOSSIPS - plotki
export function handleGossips() {
  overlayText.innerHTML =
    "The woodcutter lost his home key...<br>The butcher likes fruit... The cooper<br>is greedy... Dratewka plans to make a<br>poisoned bait for the dragon... The<br>tavern owner is buying food from the<br>pickers... Making a rag from a bag..."
  overlay.style.display = "block"
}
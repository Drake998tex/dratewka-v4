export class Item {
  constructor(id, nameInSentence, interactive, name, location) {
    this.id = id;
    this.nameInSentence = nameInSentence;
    this.interactive = interactive;
    this.name = name;
    this.location = location;
  }
}

export default class Location {
  constructor(text, img, color, canN, canE, canS, canW, i, j) {
    this.text = text;
    this.img = img;
    this.color = color;
    this.canN = canN;
    this.canE = canE;
    this.canS = canS;
    this.canW = canW;
    this.i = i;
    this.j = j;
  }
}
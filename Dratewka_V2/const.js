import Location from "./classed.js"

/* ===== WIERSZ 1 ===== */
const l11 = new Location("You are inside a brimstone mine","img/11.gif","rgb(235,211,64)",false,true,false,false,1,1);
const l12 = new Location("You are at the entrance to the mine","img/12.gif","rgb(89,93,87)",false,true,false,true,1,2);
const l13 = new Location("A hill","img/13.gif","rgb(117,237,243)",false,true,true,true,1,3);
const l14 = new Location("Some bushes","img/14.gif","rgb(202,230,51)",false,true,false,true,1,4);
const l15 = new Location("An old deserted hut","img/15.gif","rgb(220,204,61)",false,true,false,true,1,5);
const l16 = new Location("The edge of a forest","img/16.gif","rgb(167,245,63)",false,true,false,true,1,6);
const l17 = new Location("A dark forest","img/17.gif","rgb(140,253,99)",false,false,true,true,1,7);

/* ===== WIERSZ 2 ===== */
const l21 = new Location("A man nearby making tar","img/21.gif","rgb(255,190,99)",false,true,true,false,2,1);
const l22 = new Location("A timber yard","img/22.gif","rgb(255,190,99)",false,true,true,true,2,2);
const l23 = new Location("You are by a roadside shrine","img/23.gif","rgb(167,245,63)",true,true,true,true,2,3);
const l24 = new Location("You are by a small chapel","img/24.gif","rgb(212,229,36)",false,true,false,true,2,4);
const l25 = new Location("You are on a road leading to a wood","img/25.gif","rgb(167,245,63)",false,true,true,true,2,5);
const l26 = new Location("You are in a forest","img/26 i 65.gif","rgb(167,245,63)",false,true,false,true,2,6);
const l27 = new Location("You are in a deep forest","img/27 i 67.gif","rgb(140,253,99)",true,false,false,true,2,7);

/* ===== WIERSZ 3 ===== */
const l31 = new Location("You are by the Vistula River","img/31.gif","rgb(122,232,252)",true,true,false,false,3,1);
const l32 = new Location("You are by the Vistula River","img/32.gif","rgb(140,214,255)",true,false,false,true,3,2);
const l33 = new Location("You are on a bridge over river","img/33.gif","rgb(108,181,242)",true,false,true,false,3,3);
const l34 = new Location("You are by the old tavern","img/34.gif","rgb(255,189,117)",false,true,false,false,3,4);
const l35 = new Location("You are at the town's end","img/35.gif","rgb(255,190,99)",true,false,true,true,3,5);
const l36 = new Location("You are in a butcher's shop","img/36.gif","rgb(255,188,102)",false,false,true,false,3,6);
const l37 = new Location("You are in a cooper's house", "img/37.gif", "rgb(255,188,102)",false,false,true,false,3,7);

/* ===== WIERSZ 4 ===== */
const l41 = new Location("You are in the Wawel Castle","img/41.gif","rgb(255,176,141)",false,true,false,false,4,1);
const l42 = new Location("You are inside a dragon's cave","img/42.gif","rgb(198,205,193)",false,true,false,true,4,2);
const l43 = new Location("A perfect place to set a trap","img/43.gif","rgb(255,176,141)",true,false,false,true,4,3);
const l44 = new Location("You are by the water mill","img/44.gif","rgb(255,190,99)",false,true,false,false,4,4);
const l45 = new Location("You are at a main crossroad","img/45.gif","rgb(255,190,99)",true,true,true,true,4,5);
const l46 = new Location("You are on a town street","img/46.gif","rgb(255,190,99)",true,true,false,true,4,6);
const l47 = new Location("You are in a frontyard of your house","img/47.gif","rgb(255,190,99)",true,false,true,true,4,7);

/* ===== WIERSZ 5 ===== */
const l54 = new Location("You are by a swift stream","img/54.gif","rgb(108,181,242)",false,true,false,false,5,4);
const l55 = new Location("You are on a street leading forest","img/55.gif","rgb(255,190,99)",true,false,true,true,5,5);
const l56 = new Location("You are in a woodcutter's backyard","img/56.gif","rgb(255,190,99)",false,false,true,false,5,6);
const l57 = new Location("You are in a shoemaker's house","img/57.gif","rgb(254,194,97)",true,false,false,false,5,7);

/* ===== WIERSZ 6 ===== */
const l64 = new Location("You are in a bleak funeral house","img/64.gif","rgb(254,194,97)",false,true,false,false,6,4);
const l65 = new Location("You are on a path leading to the wood","img/26 i 65.gif","rgb(167,245,63)",true,true,false,true,6,5);
const l66 = new Location("You are at the edge of a forest","img/66.gif","rgb(167,245,63)",true,true,false,true,6,6);
const l67 = new Location("You are in a deep forest","img/27 i 67.gif","rgb(140,253,99)",false,false,false,true,6,7);

export const locations = {
  l11,l12,l13,l14,l15,l16,l17,
  l21,l22,l23,l24,l25,l26,l27,
  l31,l32,l33,l34,l35,l36,l37,
  l41,l42,l43,l44,l45,l46,l47,
  l54,l55,l56,l57,
  l64,l65,l66,l67
}

import { Item } from "./classed.js"

const i10 = new Item(10, "a KEY",          1, "KEY",           "l23")
const i11 = new Item(11, "an AXE",         1, "AXE",           null)
const i12 = new Item(12, "STICKS",         1, "STICKS",        null)
const i13 = new Item(13, "sheeplegs",      0, "sheeplegs",     null)
const i14 = new Item(14, "MUSHROOMS",      1, "MUSHROOMS",     "l17")
const i15 = new Item(15, "MONEY",          1, "MONEY",         null)
const i16 = new Item(16, "a BARREL",       1, "BARREL",        null)
const i17 = new Item(17, "a sheeptrunk",   0, "sheeptrunk",    null)
const i18 = new Item(18, "BERRIES",        1, "BERRIES",       "l27")
const i19 = new Item(19, "WOOL",           1, "WOOL",          null)
const i20 = new Item(20, "a sheepskin",    0, "sheepskin",     null)
const i21 = new Item(21, "a BAG",          1, "BAG",           "l44")
const i22 = new Item(22, "a RAG",          1, "RAG",           null)
const i23 = new Item(23, "a sheephead",    0, "sheephead",     null)
const i24 = new Item(24, "a SPADE",        1, "SPADE",         "l64")
const i25 = new Item(25, "SULPHUR",        1, "SULPHUR",       null)
const i26 = new Item(26, "a solid poison", 0, "solid poison",  null)
const i27 = new Item(27, "a BUCKET",       1, "BUCKET",        "l15")
const i28 = new Item(28, "TAR",            1, "TAR",           null)
const i29 = new Item(29, "a liquid poison",0, "liquid poison", null)
const i30 = new Item(30, "a dead dragon",  0, "dead dragon",   null)
const i31 = new Item(31, "a STONE",        1, "STONE",         "l13")
const i32 = new Item(32, "a FISH",         1, "FISH",          "l32")
const i33 = new Item(33, "a KNIFE",        1, "KNIFE",         "l55")
const i34 = new Item(34, "a DRAGONSKIN",   1, "DRAGONSKIN",    null)
const i35 = new Item(35, "dragonskin SHOES",1,"SHOES",         null)
const i36 = new Item(36, "a PRIZE",        1, "PRIZE",         null)
const i37 = new Item(37, "a SHEEP",        1, "SHEEP",         null)

export const items = {
  i10,i11,i12,i13,i14,i15,i16,i17,i18,i19,
  i20,i21,i22,i23,i24,i25,i26,i27,i28,i29,
  i30,i31,i32,i33,i34,i35,i36,i37
}

export const uses = [
  { item: "KEY",      loc: "l56", result: "AXE",          msg: "You opened a tool shed and took an axe",                                ok: false },
  { item: "AXE",      loc: "l67", result: "STICKS",        msg: "You cut sticks for sheeplegs",                                          ok: false },
  { item: "STICKS",   loc: "l43", result: "sheeplegs",     msg: "You prepared legs for your fake sheep",                                 ok: true  },
  { item: "MUSHROOMS",loc: "l34", result: "MONEY",         msg: "The tavern owner paid you money",                                       ok: false },
  { item: "MONEY",    loc: "l37", result: "BARREL",        msg: "The cooper sold you a new barrel",                                      ok: false },
  { item: "BARREL",   loc: "l43", result: "sheeptrunk",    msg: "You made a nice sheeptrunk",                                            ok: true  },
  { item: "BERRIES",  loc: "l36", result: "WOOL",          msg: "The butcher gave you wool",                                             ok: false },
  { item: "WOOL",     loc: "l43", result: "sheepskin",     msg: "You prepared skin for your fake sheep",                                 ok: true  },
  { item: "BAG",      loc: "l57", result: "RAG",           msg: "You used your tools to make a rag",                                     ok: false },
  { item: "RAG",      loc: "l43", result: "sheephead",     msg: "You made a fake sheephead",                                             ok: true  },
  { item: "SPADE",    loc: "l11", result: "SULPHUR",       msg: "You are digging... and digging... That's enough sulphur for you",       ok: false, timeout: true },
  { item: "SULPHUR",  loc: "l43", result: "solid poison",  msg: "You prepared a solid poison",                                           ok: true  },
  { item: "BUCKET",   loc: "l21", result: "TAR",           msg: "You got a bucket full of tar",                                          ok: false },
  { item: "TAR",      loc: "l43", result: "liquid poison", msg: "You prepared a liquid poison",                                           ok: true  },
  { item: "SHEEP",    loc: "l43", result: "dead dragon",   msg: "The dragon noticed your gift... The dragon ate your sheep and died!",   ok: false },
  { item: "KNIFE",    loc: "l43", result: "DRAGONSKIN",    msg: "You cut a piece of dragon's skin",                                      ok: false },
  { item: "DRAGONSKIN",loc: "l57",result: "SHOES",         msg: "You used your tools to make shoes",                                     ok: false },
  { item: "SHOES",    loc: "l41", result: "PRIZE",         msg: "The King is impressed by your shoes",                                   ok: false },
]
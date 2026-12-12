// Static data: regions, gear, hazards, beasts. All names/glyphs original.
export const REGION_NAMES=['Trailhead Pines','Scree Slope','Frozen Tarn','Wind Gap','Goat Ledge','Old Mine Mouth','Blizzard Col','Echo Cave','Summit Shrine'];
export const GEAR={
 crampons:{glyph:'%',name:'Iron Crampons',desc:'walk ice without sliding',gate:'ice'},
 rope:{glyph:'~',name:'Goat Rope',desc:'climb cliff faces',gate:'cliff'},
 lantern:{glyph:'!',name:'Storm Lantern',desc:'see inside dark caves',gate:'dark'},
 cloak:{glyph:'^',name:'Wool Cloak',desc:'cross blizzard unharmed',gate:'storm'},
 bell:{glyph:'o',name:'Silver Bell',desc:'drive beasts back a step',gate:'beast'},
 pick:{glyph:'+',name:'Iron Pick',desc:'crack cursed stone',gate:'curse'},
};
export const HAZARD={
 ice:{glyph:'=',name:'black ice',gear:'crampons',warn:'You slide! Crampons would bite here.'},
 cliff:{glyph:'|',name:'cliff face',gear:'rope',warn:'Sheer rock. A rope would get you up.'},
 dark:{glyph:':',name:'pitch dark',gear:'lantern',warn:'Too dark to read the floor. A lantern…'},
 storm:{glyph:'*',name:'blizzard',gear:'cloak',warn:'The wind strips your warmth. A cloak…'},
};
export const BEASTS=[
 {glyph:'w',name:'pass wolf',hp:5,dmg:2,speed:1},
 {glyph:'G',name:'crag goat',hp:7,dmg:2,speed:1},
 {glyph:'B',name:'snow bear',hp:11,dmg:3,speed:1},
 {glyph:'r',name:'rock raven',hp:4,dmg:1,speed:2},
];
export const QUESTS={
 relic:{title:'RECOVER THE RELIC',verb:'recover'},
 curse:{title:'BREAK THE CURSE',verb:'break'},
 beast:{title:'DRIVE OUT THE BEAST',verb:'drive out'},
};

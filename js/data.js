/* ombra. — catalogue data */
window.OMBRA = (function () {
  const IMG = "images/";

  /* front-view silhouettes, viewBox 0 0 240 140, base at y=140 */
  const SHAPES = {
    sofa:     '<rect x="8" y="64" width="224" height="68" rx="30"/><rect x="22" y="34" width="196" height="50" rx="25"/><rect x="30" y="130" width="180" height="10" rx="2"/>',
    corner:   '<rect x="2" y="66" width="236" height="66" rx="28"/><rect x="14" y="38" width="150" height="46" rx="23"/><rect x="150" y="30" width="80" height="56" rx="24"/><rect x="20" y="130" width="200" height="10" rx="2"/>',
    armchair: '<rect x="46" y="62" width="148" height="70" rx="32"/><rect x="60" y="26" width="120" height="58" rx="29"/><rect x="66" y="130" width="108" height="10" rx="2"/>',
    pouf:     '<rect x="66" y="78" width="108" height="54" rx="27"/><rect x="76" y="130" width="88" height="10" rx="2"/>',
    lounge:   '<path d="M58 74 Q58 34 98 28 L168 18 Q186 16 186 34 L186 96 Q186 112 170 112 L72 112 Q58 112 58 98 Z"/><rect x="76" y="110" width="7" height="30"/><rect x="162" y="110" width="7" height="30"/>',
    chair:    '<rect x="86" y="6" width="68" height="74" rx="22"/><rect x="78" y="76" width="84" height="22" rx="10"/><rect x="86" y="96" width="5" height="44"/><rect x="149" y="96" width="5" height="44"/>',
    stool:    '<rect x="84" y="40" width="72" height="20" rx="10"/><rect x="94" y="58" width="5" height="82"/><rect x="141" y="58" width="5" height="82"/><rect x="94" y="106" width="52" height="4"/>',
    table:    '<rect x="6" y="44" width="228" height="16" rx="3"/><rect x="36" y="60" width="46" height="80"/><rect x="158" y="60" width="46" height="80"/>',
    sidetable:'<rect x="70" y="62" width="100" height="12" rx="6"/><rect x="104" y="74" width="32" height="66"/>',
    console:  '<rect x="26" y="52" width="188" height="14" rx="2"/><rect x="38" y="66" width="34" height="74"/><rect x="168" y="66" width="34" height="74"/>',
    chest:    '<rect x="36" y="34" width="168" height="94" rx="6"/><rect x="50" y="128" width="6" height="12"/><rect x="184" y="128" width="6" height="12"/>',
    sideboard:'<rect x="4" y="58" width="232" height="70" rx="4"/><rect x="18" y="128" width="5" height="12"/><rect x="217" y="128" width="5" height="12"/>',
    cabinet:  '<rect x="72" y="2" width="96" height="126" rx="4"/><rect x="80" y="128" width="5" height="12"/><rect x="155" y="128" width="5" height="12"/>'
  };

  const COLLECTIONS = {
    lava: {
      id: "lava", name: "Lava", no: "01",
      tagline: "Cooled for ten thousand years.",
      material: "Charcoal velvet, copper veins",
      image: IMG + "collections/collection-lava.jpg",
      hero: IMG + "collections/collection-lava.jpg",
      designer: "Elena Moretti",
      quote: "I wanted a sofa that looks like it was poured, not built. Then cooled overnight.",
      story: [
        "LAVA began with a piece of basalt Elena Moretti brought back from Stromboli: black, soft to the touch, crossed by thin lines of rust.",
        "We spent a year finding a velvet that could hold that feeling. The copper veins are woven into the pile by hand, so no two pieces carry the same map."
      ],
      palette: [["Carbone","#1c1a18"],["Ash","#4a4744"],["Terra","#5a2e1e"],["Copper thread","#c06a2b"]],
      gallery: [IMG+"lava/lava-hero.jpg", IMG+"collections/manifesto-velvet.jpg", IMG+"collections/collection-lava.jpg", IMG+"collections/manifesto-hands.jpg", IMG+"lava/lava-interior.jpg"],
      dark: true, next: "notte", detail: [IMG+"collections/manifesto-velvet.jpg", "50% 50%", 1]
    },
    notte: {
      id: "notte", name: "Notte", no: "02",
      tagline: "Made for the hours after dinner.",
      material: "Oxblood leather, warm walnut",
      image: IMG + "collections/collection-notte.jpg",
      hero: IMG + "collections/collection-notte.jpg",
      designer: "Studio ombra.",
      quote: "Leather gets better at night. It warms up, it softens, it starts to remember you.",
      story: [
        "NOTTE is our evening collection: deep chairs, low tables and a chest for the things you keep close.",
        "Vegetable-tanned leather from Tuscany, solid walnut carved in Meda, brass details turned by hand."
      ],
      palette: [["Oxblood","#5a1f1c"],["Walnut","#6b4428"],["Brass","#b8914a"]],
      gallery: [IMG+"collections/collection-notte.jpg", IMG+"collections/manifesto-hands.jpg"],
      dark: true, next: "marmo", detail: [IMG+"products/product-notte-lounge-detail.jpg", "50% 50%", 1]
    },
    marmo: {
      id: "marmo", name: "Marmo", no: "03",
      tagline: "Built like a monument. Sits like a cloud.",
      material: "Travertine, cream bouclé",
      image: IMG + "collections/collection-marmo.jpg",
      hero: IMG + "collections/collection-marmo.jpg",
      designer: "Elena Moretti",
      quote: "Stone is the most patient material there is. We just carve away what it doesn't need.",
      story: [
        "MARMO pieces start as single blocks of Roman travertine, cut and hollowed in a quarry workshop near Tivoli.",
        "The stone is left honed, never polished, so its pores stay open and catch the light."
      ],
      palette: [["Travertine","#d9cbb2"],["Bouclé","#f3ede2"],["Sand","#c9b391"]],
      gallery: [IMG+"collections/collection-marmo.jpg", IMG+"collections/manifesto-stone.jpg"],
      dark: false, next: "velluto", detail: [IMG+"products/product-marmo-armchair-detail.jpg", "50% 50%", 1]
    },
    velluto: {
      id: "velluto", name: "Velluto", no: "04",
      tagline: "Reserved for long dinners.",
      material: "Emerald velvet, brushed brass",
      image: IMG + "collections/collection-velluto.jpg",
      hero: IMG + "collections/collection-velluto.jpg",
      designer: "Studio ombra.",
      quote: "A dining chair has one job: to make you stay for another glass.",
      story: [
        "VELLUTO dresses the dining room: chairs, stools and cabinets in a deep emerald velvet that turns almost black in candlelight.",
        "Every leg is solid brass, brushed by hand and left to age naturally."
      ],
      palette: [["Emerald","#1f4535"],["Brass","#c9a45a"],["Nero","#1a1816"]],
      gallery: [IMG+"collections/collection-velluto.jpg", IMG+"collections/manifesto-velvet.jpg"],
      dark: true, next: "lava", detail: [IMG+"products/product-velluto-chair-detail.jpg", "50% 50%", 1]
    }
  };

  const CATS = { sofas:"Sofas", armchairs:"Armchairs", chairs:"Chairs", tables:"Tables", storage:"Storage", poufs:"Poufs" };

  const P = (o) => Object.assign({ photos: [], badge: "", weeks: "6–10" }, o);
  const PRODUCTS = [
    P({ id:"lava-sofa", img:IMG+"products/card/product-lava-sofa.jpg", pos:"50% 50%", scene:IMG+"lava/lava-hero.jpg", spos:"50% 60%",        no:"001", name:"Lava Sofa",          col:"lava",    cat:"sofas",     shape:"sofa",      price:8400,  dims:[320,105,72], material:"Velvet, copper thread, beech frame", photos:[IMG+"lava/lava-hero.jpg", IMG+"lava/lava-interior.jpg"], badge:"New", weeks:"6–10" }),
    P({ id:"lava-corner", img:IMG+"products/card/product-lava-corner.jpg", pos:"50% 50%", scene:IMG+"collections/collection-lava.jpg", spos:"55% 75%",      no:"002", name:"Lava Corner Sofa",   col:"lava",    cat:"sofas",     shape:"corner",    price:11800, dims:[380,200,72], material:"Velvet, copper thread, beech frame", weeks:"8–12" }),
    P({ id:"lava-armchair", img:IMG+"products/card/product-lava-armchair.jpg", pos:"50% 50%", scene:IMG+"lava/lava-hero.jpg", spos:"8% 60%",    no:"003", name:"Lava Armchair",      col:"lava",    cat:"armchairs", shape:"armchair",  price:3900,  dims:[110,98,72],  material:"Velvet, copper thread, beech frame" }),
    P({ id:"lava-pouf", img:IMG+"products/card/product-lava-pouf.jpg", pos:"50% 50%", scene:IMG+"collections/manifesto-velvet.jpg", spos:"40% 50%",        no:"004", name:"Lava Pouf",          col:"lava",    cat:"poufs",     shape:"pouf",      price:1600,  dims:[80,80,42],   material:"Velvet, copper thread" }),
    P({ id:"notte-lounge", img:IMG+"products/card/product-notte-lounge.jpg", pos:"50% 50%", scene:IMG+"collections/collection-notte.jpg", spos:"30% 70%",     no:"005", name:"Notte Lounge Chair", col:"notte",   cat:"armchairs", shape:"lounge",    price:5200,  dims:[86,92,78],   material:"Vegetable-tanned leather, solid walnut", photos:[IMG+"collections/collection-notte.jpg"], badge:"Icon" }),
    P({ id:"notte-sofa", img:IMG+"products/card/product-notte-sofa.jpg", pos:"50% 50%", scene:IMG+"collections/collection-notte.jpg", spos:"20% 40%",       no:"006", name:"Notte Sofa",         col:"notte",   cat:"sofas",     shape:"sofa",      price:9200,  dims:[260,98,76],  material:"Vegetable-tanned leather, solid walnut", weeks:"10–14" }),
    P({ id:"notte-side-table", img:IMG+"products/card/product-notte-side-table.jpg", pos:"50% 50%", scene:IMG+"collections/collection-notte.jpg", spos:"60% 80%", no:"007", name:"Notte Side Table",   col:"notte",   cat:"tables",    shape:"sidetable", price:1900,  dims:[50,50,55],   material:"Solid walnut, brass ring" }),
    P({ id:"notte-chest", img:IMG+"products/card/product-notte-chest.jpg", pos:"50% 50%", scene:IMG+"collections/manifesto-hands.jpg", spos:"30% 50%",      no:"008", name:"Notte Chest",        col:"notte",   cat:"storage",   shape:"chest",     price:6100,  dims:[160,48,90],  material:"Solid walnut, leather pulls" }),
    P({ id:"marmo-armchair", img:IMG+"products/card/product-marmo-armchair.jpg", pos:"50% 50%", scene:IMG+"collections/collection-marmo.jpg", spos:"48% 70%",   no:"009", name:"Marmo Armchair",     col:"marmo",   cat:"armchairs", shape:"armchair",  price:6400,  dims:[104,96,74],  material:"Travertine, cream bouclé", photos:[IMG+"collections/collection-marmo.jpg"], badge:"New", weeks:"10–14" }),
    P({ id:"marmo-table", img:IMG+"products/card/product-marmo-table.jpg", pos:"50% 50%", scene:IMG+"collections/manifesto-stone.jpg", spos:"50% 50%",      no:"010", name:"Marmo Dining Table", col:"marmo",   cat:"tables",    shape:"table",     price:7800,  dims:[240,100,74], material:"Honed travertine", weeks:"10–14" }),
    P({ id:"marmo-console", img:IMG+"products/card/product-marmo-console.jpg", pos:"50% 50%", scene:IMG+"collections/collection-marmo.jpg", spos:"70% 85%",    no:"011", name:"Marmo Console",      col:"marmo",   cat:"tables",    shape:"console",   price:4300,  dims:[180,40,80],  material:"Honed travertine" }),
    P({ id:"marmo-pouf", img:IMG+"products/card/product-marmo-pouf.jpg", pos:"50% 50%", scene:IMG+"collections/collection-marmo.jpg", spos:"46% 72%",       no:"012", name:"Marmo Pouf",         col:"marmo",   cat:"poufs",     shape:"pouf",      price:1400,  dims:[60,60,42],   material:"Cream bouclé, travertine base" }),
    P({ id:"velluto-chair", img:IMG+"products/card/product-velluto-chair.jpg", pos:"50% 50%", scene:IMG+"collections/collection-velluto.jpg", spos:"30% 75%",    no:"013", name:"Velluto Chair",      col:"velluto", cat:"chairs",    shape:"chair",     price:1450,  dims:[52,56,84],   material:"Emerald velvet, brushed brass", photos:[IMG+"collections/collection-velluto.jpg"] }),
    P({ id:"velluto-stool", img:IMG+"products/card/product-velluto-stool.jpg", pos:"50% 50%", scene:IMG+"collections/collection-velluto.jpg", spos:"90% 75%",    no:"014", name:"Velluto Bar Stool",  col:"velluto", cat:"chairs",    shape:"stool",     price:1250,  dims:[44,44,76],   material:"Emerald velvet, brushed brass" }),
    P({ id:"velluto-cabinet", img:IMG+"products/card/product-velluto-cabinet.jpg", pos:"50% 50%", scene:IMG+"collections/collection-velluto.jpg", spos:"10% 30%",  no:"015", name:"Velluto Cabinet",    col:"velluto", cat:"storage",   shape:"cabinet",   price:6900,  dims:[90,45,190],  material:"Lacquered ash, brushed brass" }),
    P({ id:"velluto-sideboard", img:IMG+"products/card/product-velluto-sideboard.jpg", pos:"50% 50%", scene:IMG+"collections/collection-velluto.jpg", spos:"50% 70%",no:"016", name:"Velluto Sideboard",  col:"velluto", cat:"storage",   shape:"sideboard", price:7400,  dims:[240,50,78],  material:"Lacquered ash, brushed brass", weeks:"8–12" })
  ];
  PRODUCTS.forEach(p => { p.colors = COLLECTIONS[p.col].palette.slice(0, 3); p.designer = COLLECTIONS[p.col].designer; if (!p.photos.length) p.photos = [p.img]; });

  const SHOWROOMS = [
    { id:"brera", name:"Brera Flagship", city:"Milano", addr:"Via Solferino 12, 20121 Milano", hours:"Mon–Sat · 10:00–19:00", img:IMG+"showroom-brera.jpg", note:"Our home. Every collection, every fabric, every finish under one roof.", pos:[58,44] },
    { id:"meda",  name:"Atelier & Archive", city:"Meda (MB)", addr:"Via Cavour 31, 20821 Meda (MB)", hours:"By appointment · Tue–Fri", img:IMG+"showroom-meda.jpg", note:"Watch your piece being made. Visits are guided by our head of atelier.", pos:[46,22] },
    { id:"paris", name:"Paris Gallery", city:"Paris", addr:"18 Rue de Turenne, 75004 Paris", hours:"Tue–Sat · 11:00–19:00", img:IMG+"showroom-paris.jpg", note:"A small gallery in the Marais, with a rotating selection of pieces.", pos:[30,70] }
  ];

  const fmt = (n) => "€" + n.toLocaleString("en-US");
  const byId = (id) => PRODUCTS.find(p => p.id === id);

  return { IMG, SHAPES, COLLECTIONS, CATS, PRODUCTS, SHOWROOMS, fmt, byId };
})();

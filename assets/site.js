
/* =========================================================
   SITE SETTINGS: edit everything here
   ========================================================= */
const LOGO = "/images/the-grindhouse-sports-photography-logo.webp";
const EMBLEM = "/images/the-grindhouse-emblem.webp";
const ABOUT_PHOTO = "/images/chris-harrison-sports-photographer-lovell-wyoming.webp";
const IMG = { p11:"/images/football-stiff-arm-game-action.webp", p12:"/images/football-sideline-battle.webp", p13:"/images/football-matchup-at-dusk.webp", p9:"/images/basketball-pull-up-jump-shot.webp", p10:"/images/dance-portrait-center-stage.webp", p7:"/images/volleyball-block-at-the-net.webp", p8:"/images/volleyball-dig-game-action.webp", p6:"/images/basketball-jump-shot-over-defender.webp", p5:"/images/basketball-layup-game-action.webp", p4:"/images/basketball-sports-portrait-black-and-white.webp", p1:"/images/football-senior-portrait-smoke-helmet.webp", p2:"/images/football-senior-athlete-portrait-powder-burst.webp", p3:"/images/football-senior-portrait-stadium-lights.webp", p14:"/images/motocross-rider-airborne.webp", p15:"/images/football-turn-the-corner-game-action.webp", p16:"/images/football-call-it-out-sideline.webp" };
const CONFIG = {
  version: "v2.9", // site version: bump with every update
  brand: "The Grindhouse",
  brandSub: "Sports Photography",
  logoSrc: LOGO,
  emblemSrc: EMBLEM,
  tagline: "Action, athlete, and team photography out of Lovell, Wyoming. Every play, every moment.",
  email: "Chris.Harrison@TheGrindhousePhoto.com",
  phone: "307-272-0931",
  serviceArea: "Lovell, Wyoming",
  hours: "Mon to Fri, 9am to 7pm. Sat, 8am to 3pm",

  calendarUrl: "https://calendly.com/thegrindhousephoto/session", // Calendly
  portraitSiteUrl: "https://wyomingnomad.com",
  invoicePayUrl: "https://www.paypal.com/ncp/payment/N37NMWEP8HSMN", // PayPal: customer enters amount
  formEndpoint: "https://script.google.com/macros/s/AKfycbyDc78SABLEvo9fghInzrYRjzXqIl67_tJbvP9kkbB0HEb3a4hjqekqPAzp5XZb1UuelQ/exec",      // Google Apps Script web app (Grindhouse Orders sheet)
  social: { TikTok: "https://www.tiktok.com/@thegrindhousephoto", Instagram: "https://www.instagram.com/thegrindhousephoto", Facebook: "https://www.facebook.com/TheGrindhousePhoto", LinkedIn: "" }, // only filled-in links show on the site

  showSetupChecklist: false, // set false at launch

  // Client galleries: encrypted files made with the Gallery Builder go in this folder
  galleryFolder: "/galleries/",

  // Print shop catalog. Products are made by Miller's Professional Imaging.
  // mock = product preview style. sample = which portfolio photo to show on the Shop page.
  // options: pct = percent added to price, add = dollars added.
  pricing: {
    samplePrices: false,
    note: "Every product is made by Miller's Professional Imaging, the pro lab I trust for color and quality. Order from inside your private gallery so each product uses your own photos.",
    taxRate: 0,        // example: 0.04 for 4 percent
    groups: ["Prints", "Wall Art", "Sports and Team", "Gifts and Keepsakes", "Digital"],
    categories: [
      { name:"Photo Prints", group:"Prints", mock:"print", sample:1,
        desc:"Professional lab prints, color corrected by hand. Lustre finish standard.",
        options:[{label:"Lustre finish"},{label:"Metallic paper (extra pop)", pct:20}],
        items:[ { size:"Wallets (set of 4)", price:10 }, { size:"4x6", price:5 }, { size:"5x7", price:10 }, { size:"8x10", price:20 },
          { size:"11x14", price:35 }, { size:"16x20", price:60 }, { size:"20x30", price:95 }, { size:"24x36", price:145 } ] },
      { name:"Team Photos", group:"Prints", mock:"print", sample:6,
        desc:"The full team on one print. Great for lockers, coaches, and grandparents.",
        items:[ { size:"5x7 team photo", price:10 }, { size:"8x10 team photo", price:15 } ] },

      { name:"Canvas Gallery Wraps", group:"Wall Art", mock:"canvas", sample:0,
        desc:"Your photo wrapped around a wood frame, ready to hang. No frame needed.",
        options:[{label:"Standard 1.5 inch depth"},{label:"Deep 2.5 inch depth", pct:20}],
        items:[ { size:"8x10", price:129 }, { size:"11x14", price:159 }, { size:"12x18", price:179 }, { size:"16x20", price:209 },
          { size:"16x24", price:229 }, { size:"20x30", price:299 }, { size:"24x36", price:399 } ] },
      { name:"Metal Prints", group:"Wall Art", mock:"metal", sample:2,
        desc:"Printed on aluminum for punchy color and a glossy finish. Built for action shots.",
        options:[{label:"Ready to hang"},{label:"With desk easel (11x14 and smaller)", add:10}],
        items:[ { size:"5x7", price:49 }, { size:"8x10", price:75 }, { size:"11x14", price:119 }, { size:"12x18", price:149 },
          { size:"16x20", price:189 }, { size:"20x30", price:329 }, { size:"24x36", price:499 } ] },
      { name:"Acrylic Prints", group:"Wall Art", mock:"acrylic", sample:3,
        desc:"Behind a thick layer of clear acrylic. Deep, gallery style, ready to hang.",
        items:[ { size:"16x16", price:385 }, { size:"12x24", price:415 }, { size:"16x24", price:449 }, { size:"20x30", price:579 }, { size:"24x36", price:729 } ] },
      { name:"Wood Prints", group:"Wall Art", mock:"wood", sample:7,
        desc:"Printed directly on wood. Rustic and warm, perfect for a Wyoming wall.",
        items:[ { size:"5x7", price:99 }, { size:"8x10", price:119 }, { size:"12x18", price:189 }, { size:"16x24", price:249 }, { size:"20x30", price:329 } ] },

      { name:"Trading Cards", group:"Sports and Team", mock:"card", sample:1,
        desc:"Pro style player cards. Double sided cards add team name, position, and stats on the back.",
        options:[{label:"Standard paper"},{label:"Metallic paper", pct:25}],
        items:[ { size:"Single sided (set of 8)", price:20 }, { size:"Double sided with stats (set of 8)", price:30 } ] },
      { name:"Memory Mates", group:"Sports and Team", mock:"memorymate", sample:5,
        desc:"Your athlete and the team photo together in one design.",
        items:[ { size:"8x10 Memory Mate", price:25 }, { size:"Hinged Memory Mate (desk display)", price:45 } ] },
      { name:"Magazine Covers", group:"Sports and Team", mock:"magazine", sample:4,
        desc:"Your athlete on the cover, sports magazine style. 8x10 print.",
        items:[ { size:"8x10 Magazine Cover", price:25 } ] },
      { name:"Banners", group:"Sports and Team", mock:"banner", sample:2,
        desc:"Heavy vinyl with grommets. Senior night, the fence line, or the bedroom wall.",
        items:[ { size:"2x3 ft", price:75 }, { size:"2x4 ft", price:85 }, { size:"3x6 ft", price:149 } ] },
      { name:"Stand Ups and Statuettes", group:"Sports and Team", mock:"cutout", sample:3,
        desc:"Your athlete cut out from the background and mounted so they stand on their own.",
        items:[ { size:"Stand Up", price:35 }, { size:"5x7 Statuette", price:45 }, { size:"8x10 Statuette", price:65 } ] },
      { name:"Plaques", group:"Sports and Team", mock:"plaque", sample:0,
        desc:"Mounted under acrylic on a cherry wood base. A season award they will keep.",
        items:[ { size:"5x7 Classic Plaque", price:35 }, { size:"8x10 Classic Plaque", price:45 }, { size:"8x10 Modern Plaque", price:55 } ] },
      { name:"Desk Displays", group:"Sports and Team", mock:"block", sample:4,
        desc:"Small displays for a desk, shelf, or locker.",
        items:[ { size:"4x6 Acrylic Block", price:45 }, { size:"4x6 Metal Print with Easel", price:35 }, { size:"8x10 Metal Print with Easel", price:49 } ] },
      { name:"Game Day Tickets", group:"Sports and Team", mock:"card", sample:5,
        desc:"Commemorative tickets with your athlete's photo and name. Sheet of 5.",
        items:[ { size:"Sheet of 5 tickets", price:15 } ] },

      { name:"Magnets and Buttons", group:"Gifts and Keepsakes", mock:"button", sample:1,
        desc:"Fridge, locker, or backpack. Parents love these on game day.",
        items:[ { size:"4x5 Photo Magnet", price:10 }, { size:"2.5x3.5 Magnet Frame", price:12 }, { size:"3.5 inch Button", price:10 } ] },
      { name:"Keychains and Tags", group:"Gifts and Keepsakes", mock:"tag", sample:3,
        desc:"Carry your athlete everywhere. Bag tags clip right onto a gear bag.",
        items:[ { size:"Photo Keychain", price:10 }, { size:"Metal Keychain", price:15 }, { size:"Bag Tag", price:12 },
          { size:"Photo Dog Tag", price:12 }, { size:"Metal Dog Tag", price:18 }, { size:"Key Tag Traders (set of 3)", price:15 } ] },
      { name:"Drinkware", group:"Gifts and Keepsakes", mock:"mug", sample:4,
        desc:"Your photo on the cup you use every day.",
        items:[ { size:"16 oz Thermal Mug", price:25 }, { size:"15 oz Ceramic Mug", price:29 }, { size:"Tumbler with Straw", price:25 },
          { size:"Water Bottle", price:25 }, { size:"Stainless Steel Water Bottle", price:35 } ] },
      { name:"Metal Ornaments", group:"Gifts and Keepsakes", mock:"ornament", sample:6,
        desc:"Mark every season on the tree. Printed on aluminum.",
        items:[ { size:"Circle Ornament", price:25 }, { size:"Square Ornate Ornament", price:25 } ] },

      { name:"Digital Downloads", group:"Digital", mock:"digital", sample:0,
        desc:"Full resolution files, no watermark, print release for personal use.",
        items:[ { size:"Single image", price:25 }, { size:"Full gallery", price:150, perGallery:true } ] }
    ],
    delivery: [
      { id:"pickup", name:"Pickup in Lovell", price:0 },
      { id:"ship", name:"Ship to me", price:12, needsAddress:true },
      { id:"digital", name:"Digital delivery only", price:0 }
    ]
  },

  // PayPal Checkout. Paste your PayPal REST app Client ID here to take card and PayPal
  // payments for the exact cart total. Leave "" to use the invoice payment link instead.
  paypalClientId: "",

  // Sitting fees. payUrl = PayPal payment link for each session
  sessions: [
    { id:"athlete",  name:"Athlete Portrait Session", fee:175, unit:"sitting fee", time:"45 min",
      desc:"One athlete, in uniform, on location at your field or gym.",
      includes:["30 edited digital images included","Up to 3 poses or setups","Action and posed shots","Private online gallery","Ready for recruiting profiles"], payUrl:"https://www.paypal.com/ncp/payment/2G4XJ5EREKVL8" },
    { id:"senior",   name:"Senior Athlete Session", fee:250, unit:"sitting fee", time:"90 min", featured:true,
      desc:"The senior season session. Uniform plus casual looks, two locations.",
      includes:["30 edited digital images included","Two locations","Uniform and casual outfits","Banner and poster ready crops","Private online gallery"], payUrl:"https://www.paypal.com/ncp/payment/2QBEJDLCT8Y84" },
    { id:"game",     name:"Game Coverage", fee:250, unit:"sitting fee", time:"Full game",
      desc:"Live action coverage of one game, focused on your athlete or the whole team.",
      includes:["Full game, start to finish","48 hour sneak peeks","Edited action gallery","Jersey number focus on request"], payUrl:"https://www.paypal.com/ncp/payment/HT2UHCY2XWABS" },
    { id:"team",     name:"Team and League Day", fee:300, unit:"sitting fee", time:"Half day",
      desc:"Team photos, individual photos, and trading card style shots for the whole roster.",
      includes:["Team group photo","Individual photos per player","Parent packages from $25 per player","Coach and banner photos"], payUrl:"https://www.paypal.com/ncp/payment/6VNTEAVXGG5ZY" }
  ],

  // Team and League Day parent packages (per player). payUrl = PayPal payment link
  parentPackages: [
    { id:"pp_rookie",  name:"Rookie", fee:25, unit:"per player",
      desc:"The essentials, ready to share.",
      includes:["1 edited individual digital image","Team photo digital file"], payUrl:"https://www.paypal.com/ncp/payment/79ZNJJEJASLAC" },
    { id:"pp_starter", name:"Starter", fee:45, unit:"per player",
      desc:"Digital files plus a print for the wall.",
      includes:["3 edited individual digital images","Team photo digital file","One 8x10 print (individual or team)"], payUrl:"https://www.paypal.com/ncp/payment/U677WXMMX8JAG" },
    { id:"pp_mvp",     name:"MVP", fee:69, unit:"per player", featured:true,
      desc:"Every shot of your athlete, plus the fan favorites.",
      includes:["All edited images of your athlete (digital)","Team photo digital file","One 8x10 print","Set of 8 trading cards"], payUrl:"https://www.paypal.com/ncp/payment/Y8EKWTDSU43DU" },
    { id:"pp_allstar", name:"All-Star", fee:99, unit:"per player",
      desc:"The complete season keepsake.",
      includes:["Everything in MVP","One 11x14 individual print","8x10 memory mate (team and individual together)","3.5x5 magnet"], payUrl:"https://www.paypal.com/ncp/payment/QM6HU8BEMUMMJ" }
  ],
  parentAddOns: "Add-ons: extra 8x10 print $20 · trading cards (set of 8) $20 · magnet $10 · 2x4 ft banner $85. Pay add-ons with the invoice payment link and list them in the note.",

  // Portfolio. src = PLACEHOLDER image path. Leave "" to show a photo slot.
  // Tip: upload web-size (2000px long edge) watermarked files only.
  gallery: [
    { src:IMG.p2, sport:"Football", title:"Ignition",         exif:"Senior Athlete Session", alt:"Senior football player holding the ball in front of an orange powder burst", featured:true },
    { src:IMG.p1, sport:"Football", title:"Game Face",        exif:"Senior Athlete Session", alt:"Football player adjusting his helmet in front of drifting smoke", featured:true },
    { src:IMG.p3, sport:"Football", title:"Under the Lights", exif:"Senior Athlete Session", alt:"Senior football player in helmet under stadium lights with smoke", featured:true },
    { src:IMG.p14, sport:"Motocross", title:"Airborne", exif:"Action Coverage", alt:"Motocross rider in the air over a jump", featured:true },
    { src:IMG.p15, sport:"Football", title:"Turn the Corner", exif:"Game Coverage", alt:"Football ball carrier turning the corner during a game", featured:true },
    { src:IMG.p16, sport:"Football", title:"Call It Out", exif:"Game Coverage", alt:"Football player calling out a play on the sideline", featured:true },
    { src:IMG.p11, sport:"Football", title:"Stiff Arm", exif:"Game Coverage", alt:"Football ball carrier delivering a stiff arm" },
    { src:IMG.p4, sport:"Basketball", title:"Guard at Your Own Risk", exif:"Sports Portrait", alt:"Black and white basketball portrait beside a guard at your own risk sign" },
    { src:IMG.p5, sport:"Basketball", title:"Off the Glass", exif:"Game Coverage", alt:"Basketball player rising for a layup during a game" },
    { src:IMG.p6, sport:"Basketball", title:"Over the Top", exif:"Game Coverage", alt:"Basketball player shooting over a defender" },
    { src:IMG.p9, sport:"Basketball", title:"Pull-Up", exif:"Game Coverage", alt:"Basketball player pulling up for a jump shot" },
    { src:"", sport:"Soccer",     title:"Header",             exif:"1/2500s · f/2.8 · ISO 800 · 400mm" },
    { src:"", sport:"Wrestling",  title:"Takedown",           exif:"1/1000s · f/2.8 · ISO 5000 · 70mm" },
    { src:IMG.p7, sport:"Volleyball", title:"The Wall", exif:"Game Coverage", alt:"Two volleyball players jumping to block at the net" },
    { src:IMG.p12, sport:"Football", title:"Sideline Battle", exif:"Game Coverage", alt:"Football players battling near the sideline" },
    { src:"", sport:"Track",      title:"Lean at the Line",   exif:"1/4000s · f/2.8 · ISO 640 · 300mm" },
    { src:"", sport:"Softball",   title:"Windmill",           exif:"1/3200s · f/4 · ISO 320 · 400mm" },
    { src:"", sport:"Soccer",     title:"Breakaway",          exif:"1/2000s · f/4 · ISO 400 · 400mm" },
    { src:"", sport:"Wrestling",  title:"Hand Raised",        exif:"1/640s · f/2.8 · ISO 4000 · 70mm" },
    { src:"", sport:"Track",      title:"Over the Bar",       exif:"1/3200s · f/2.8 · ISO 500 · 200mm" },
    { src:IMG.p8, sport:"Volleyball", title:"The Dig", exif:"Game Coverage", alt:"Volleyball player diving to dig the ball" },
    { src:IMG.p10, sport:"Dance", title:"Center Stage", exif:"Dance Portrait", alt:"Dance portrait on stage" },
    { src:IMG.p13, sport:"Football", title:"Matchup at Dusk", exif:"Game Coverage", alt:"Football matchup at the line at dusk" },
    { src:"", sport:"Softball",   title:"Slide",              exif:"1/2500s · f/4 · ISO 400 · 300mm" },
    { src:"", sport:"Soccer",     title:"Keeper",             exif:"1/2000s · f/2.8 · ISO 1000 · 400mm" }
  ],
  // Real Google reviews only. Example: { text:"...", name:"Parent first name", sport:"Football" }
  reviews: [],
  googleReviewUrl: "", // paste the Google Business Profile review link to show the Leave a Review button
  heroIndex: 0,   // which gallery photo is the home hero
  aboutPhoto: ABOUT_PHOTO  // Chris Harrison headshot
};

/* ========================================================= */
const $ = s => document.querySelector(s) || document.createElement("div"); // v2.3: pages are separate files, missing elements are safe
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money = n => "$" + Number(n).toLocaleString("en-US");
const HUES = {Football:["#3b2a14","#14202b"],Basketball:["#40220f","#1b1b24"],Baseball:["#1d2a1a","#2a1717"],Softball:["#2b2a12","#16212a"],Soccer:["#15301f","#141a24"],Wrestling:["#2a1530","#1a1a1a"],Volleyball:["#14263a","#2a2013"],Motocross:["#3a2a18","#161412"],Track:["#3a1818","#141c28"]};

function bgFor(item, el){
  if(item.src){ el.style.backgroundImage = `url("${item.src}")`; el.classList.remove("ph"); el.innerHTML = ""; }
  else{
    const h = HUES[item.sport] || ["#222","#111"];
    el.classList.add("ph"); el.dataset.sport = item.sport;
    el.style.setProperty("--h1", h[0]); el.style.setProperty("--h2", h[1]);
    el.innerHTML = '<div class="af"></div>';
  }
}

function brandHTML(){
  if(CONFIG.emblemSrc) return `<img src="${esc(CONFIG.emblemSrc)}" alt="" width="220" height="220" draggable="false"><span class="word">${esc(CONFIG.brand)}<small>${esc(CONFIG.brandSub)}</small></span>`;
  return CONFIG.logoSrc
    ? `<img src="${esc(CONFIG.logoSrc)}" alt="${esc(CONFIG.brand + " " + CONFIG.brandSub)}" width="833" height="701" draggable="false">`
    : `<span class="word">${esc(CONFIG.brand)}<small>${esc(CONFIG.brandSub)}</small></span>`;
}

function wmHTML(){ const w = CONFIG.logoSrc || CONFIG.emblemSrc; return w ? (w===CONFIG.logoSrc ? `<img src="${w.replace(/\.webp$/, "-200.webp")}" alt="" width="200" height="168" draggable="false">` : `<img src="${w}" alt="" width="220" height="220" draggable="false">`) : `© ${esc(CONFIG.brand)}`; }
const DIMS = {"/images/soc-instagram.png": [128, 128], "/images/football-sideline-battle.webp": [619, 1100], "/images/football-matchup-at-dusk.webp": [620, 1100], "/images/favicon.png": [64, 64], "/images/chris-harrison-sports-photographer-lovell-wyoming.webp": [527, 1100], "/images/motocross-rider-airborne.webp": [1024, 1024], "/images/soc-tiktok.png": [128, 128], "/images/basketball-jump-shot-over-defender.webp": [589, 1100], "/images/basketball-pull-up-jump-shot.webp": [619, 1100], "/images/soc-facebook.png": [128, 128], "/images/volleyball-block-at-the-net.webp": [687, 1100], "/images/football-stiff-arm-game-action.webp": [690, 1100], "/images/the-grindhouse-sports-photography-logo.webp": [833, 701], "/images/football-turn-the-corner-game-action.webp": [682, 1100], "/images/football-call-it-out-sideline.webp": [619, 1100], "/images/basketball-layup-game-action.webp": [619, 1100], "/images/apple-touch-icon.png": [180, 180], "/images/dance-portrait-center-stage.webp": [734, 1100], "/images/football-senior-portrait-smoke-helmet.webp": [619, 1100], "/images/the-grindhouse-emblem.webp": [220, 220], "/images/football-senior-portrait-stadium-lights.webp": [620, 1100], "/images/basketball-sports-portrait-black-and-white.webp": [880, 1100], "/images/volleyball-dig-game-action.webp": [755, 1100], "/images/football-senior-athlete-portrait-powder-burst.webp": [618, 1100]};
function tileImg(item, el, eager){
  if(!item.src) return;
  const d = DIMS[item.src] || [800,1100], small = item.src.replace(".webp","-480.webp");
  const srcset = /\/p?[a-z-]+\.webp$/.test(item.src) && d[0] > 520 ? ` srcset="${small} 480w, ${item.src} ${d[0]}w" sizes="(max-width:767px) 50vw, 400px"` : "";
  el.innerHTML = `<img src="${item.src}"${srcset} alt="${esc(item.alt || (item.sport + " photo: " + item.title))}" width="${d[0]}" height="${d[1]}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" draggable="false">`;
}
function tile(item, idx, onOpen){
  const b = document.createElement("button");
  b.className = "tile"; b.type = "button"; b.dataset.idx = idx;
  b.setAttribute("aria-label", `${item.title}, ${item.sport} · ${item.exif}. Open larger view`);
  const img = document.createElement("div"); img.className = "img"; if(!item.src) bgFor(item, img); tileImg(item, img, idx === CONFIG.heroIndex);
  b.append(img);
  b.insertAdjacentHTML("beforeend", `<span class="wm">${wmHTML()}</span><span class="cap"><strong>${esc(item.title)}</strong> <span class="exif">${esc(item.sport)} · ${esc(item.exif)}</span></span><span class="shield"></span>`);
  b.addEventListener("click", () => (onOpen || openLB)(idx));
  return b;
}

/* ---------- Packages ---------- */
function pkgCard(s, mode){
  const actions = (mode === "pay" || mode === "parent")
    ? `<a class="btn primary" href="#" data-pay="${s.id}">${mode === "parent" ? "Order" : "Pay"} ${money(s.fee)}</a>`
    : `<a class="btn primary" href="/book/">Book</a><a class="btn" href="/pay/">Pay Fee</a>`;
  const list = mode === "home" ? "" : `<ul>${s.includes.map(i => `<li>${esc(i)}</li>`).join("")}</ul>`;
  return `<article class="pkg${s.featured ? " featured" : ""}" id="${s.id}">
    ${s.featured ? `<span class="tag">${s.unit === "per player" ? "Best Value" : "Most Booked"}</span>` : ""}
    <h2 class="h3">${esc(s.name)}</h2>
    <div class="price">${money(s.fee)}<small>${esc(s.unit)}</small></div>
    ${s.time ? `<span class="exif">${esc(s.time)}</span>` : ""}
    <p>${esc(s.desc)}</p>${list}
    <div class="actions">${actions}</div></article>`;
}

/* ---------- Gallery ---------- */
let currentFilter = "All", visible = [];
function renderGallery(){
  const sports = ["All", ...new Set(CONFIG.gallery.filter(g => g.src).map(g => g.sport))];
  $("#filters").innerHTML = sports.map(s => `<button class="chip" type="button" aria-pressed="${s === currentFilter}" data-f="${esc(s)}">${esc(s)}</button>`).join("");
  $$("#filters .chip").forEach(c => c.addEventListener("click", () => { currentFilter = c.dataset.f; renderGallery(); }));
  const grid = $("#galleryGrid"); grid.innerHTML = "";
  visible = CONFIG.gallery.map((g,i) => i).filter(i => CONFIG.gallery[i].src && (currentFilter === "All" || CONFIG.gallery[i].sport === currentFilter));
  visible.forEach(i => grid.append(tile(CONFIG.gallery[i], i)));
  $("#galleryCount").textContent = `${visible.length} photo${visible.length === 1 ? "" : "s"}`;
}

/* ---------- Lightbox ---------- */
let lbList = [], lbPos = 0, lastFocus = null;
function openLB(idx){
  LB_ITEMS = null;
  lbList = document.body.dataset.page === "portfolio" ? visible.slice() : CONFIG.gallery.map((g,i)=>i).filter(i=>CONFIG.gallery[i].featured);
  lbPos = Math.max(0, lbList.indexOf(idx));
  lastFocus = document.activeElement;
  $("#lightbox").hidden = false; document.body.style.overflow = "hidden";
  showLB(); $("#lbClose").focus();
}
function showLB(){
  const g = (LB_ITEMS || CONFIG.gallery)[lbList[lbPos]];
  $("#lbActs").hidden = !LB_ITEMS; $("#lbWm").hidden = !!LB_ITEMS;
  if(LB_ITEMS) $("#lbFav").setAttribute("aria-pressed", GAL.favs.has(g.id));
  const el = $("#lbImg"); el.className = "img"; el.removeAttribute("style"); bgFor(g, el);
  $("#lbTitle").textContent = g.title;
  $("#lbExif").textContent = LB_ITEMS ? `${GAL.meta.title} · ${g.exif}` : `${g.sport} · ${g.exif}`;
  $("#lbCount").textContent = `${lbPos + 1} / ${lbList.length}`;
  $("#lbWm").innerHTML = wmHTML();
}
function closeLB(){ $("#lightbox").hidden = true; document.body.style.overflow = ""; lastFocus && lastFocus.focus(); }
$("#lbClose").onclick = closeLB;
$("#lbPrev").onclick = () => { lbPos = (lbPos - 1 + lbList.length) % lbList.length; showLB(); };
$("#lbNext").onclick = () => { lbPos = (lbPos + 1) % lbList.length; showLB(); };
$("#lightbox").addEventListener("click", e => { if(e.target.id === "lightbox" || e.target.classList.contains("stage")) closeLB(); });
let tx = null;
$("#lightbox").addEventListener("touchstart", e => tx = e.touches[0].clientX, {passive:true});
$("#lightbox").addEventListener("touchend", e => { if(tx === null) return; const d = e.changedTouches[0].clientX - tx; if(Math.abs(d) > 50) (d < 0 ? $("#lbNext") : $("#lbPrev")).click(); tx = null; });

/* ---------- Photo protection ---------- */
document.addEventListener("contextmenu", e => { if(e.target.closest(".protected, .tile, #heroShot")){ e.preventDefault(); toast("Photos are protected"); } });
document.addEventListener("dragstart", e => { if(e.target.closest(".protected, .tile, img")) e.preventDefault(); });
document.addEventListener("keydown", e => {
  const k = e.key.toLowerCase();
  if((e.ctrlKey || e.metaKey) && (k === "s" || k === "p" || k === "u")){ e.preventDefault(); toast("Photos are protected"); }
  if(!$("#lightbox").hidden){
    if(e.key === "Escape") closeLB();
    if(e.key === "ArrowRight") $("#lbNext").click();
    if(e.key === "ArrowLeft") $("#lbPrev").click();
  } else if(e.key === "Escape"){ if(!$("#orderPick").hidden) $("#orderPick").hidden = true; else if(!$("#cart").hidden) $("#cart").hidden = true; else if(!$("#modal").hidden) closeModal(); }
});

/* ---------- External links with placeholder fallback ---------- */
function setupLink(a, url, name){
  if(url){ a.href = url; a.target = "_blank"; a.rel = "noopener"; }
  else{
    a.href = "#"; a.addEventListener("click", e => { e.preventDefault();
      modal("Coming Soon", `The ${name} is being connected. In the meantime, send a message and I will get you set up.`,
        [{label:"Contact Me", href:"#contact", primary:true},{label:"Close"}]);
    });
  }
}
function wireExternal(){
  $$("[data-ext]").forEach(a => setupLink(a, CONFIG[a.dataset.ext], a.dataset.extName));
  $$("[data-pay]").forEach(a => {
    const s = CONFIG.sessions.concat(CONFIG.parentPackages).find(x => x.id === a.dataset.pay);
    setupLink(a, s.payUrl, `secure checkout for the ${s.name}`);
  });
}

/* ---------- Modal / toast ---------- */
function modal(title, body, actions){
  $("#modalTitle").textContent = title; $("#modalBody").innerHTML = body;
  const box = $("#modalActions"); box.innerHTML = "";
  actions.forEach(a => {
    const el = document.createElement(a.href ? "a" : "button");
    el.className = "btn" + (a.primary ? " primary" : ""); el.textContent = a.label;
    if(a.href) el.href = a.href;
    el.addEventListener("click", closeModal);
    box.append(el);
  });
  $("#modal").hidden = false; box.firstChild && box.firstChild.focus();
}
function closeModal(){ $("#modal").hidden = true; }
$("#modal").addEventListener("click", e => { if(e.target.id === "modal") closeModal(); });
let tt; function toast(msg){ const t = $("#toast"); t.textContent = msg; t.hidden = false; clearTimeout(tt); tt = setTimeout(() => t.hidden = true, 2200); }

/* ---------- Forms ---------- */
function validate(form){
  let ok = true;
  form.querySelectorAll(".err").forEach(e => e.remove());
  form.querySelectorAll("[aria-invalid]").forEach(e => e.removeAttribute("aria-invalid"));
  form.querySelectorAll("[required]").forEach(f => {
    let msg = "";
    if(f.type === "checkbox" && !f.checked) msg = "Please check this box to continue.";
    else if(f.type !== "checkbox" && !f.value.trim()) msg = "This field is required.";
    else if(f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value)) msg = "Enter an email like name@example.com.";
    else if(f.type === "date" && new Date(f.value + "T23:59") < new Date()) msg = "Pick a date that has not passed.";
    if(msg){ ok = false; f.setAttribute("aria-invalid","true");
      const s = document.createElement("span"); s.className = "err"; s.textContent = msg;
      (f.type === "checkbox" ? f.parentElement : f).insertAdjacentElement("afterend", s); }
  });
  const first = form.querySelector("[aria-invalid]"); first && first.focus();
  return ok;
}
/* Sends any form to the order and message inbox (Google Apps Script web app).
   text/plain keeps the request simple so the browser does not need a preflight check. */
async function sendForm(data){
  try{
    const r = await fetch(CONFIG.formEndpoint, {method:"POST", headers:{"Content-Type":"text/plain;charset=utf-8"}, body:JSON.stringify(data), redirect:"follow"});
    if(!r.ok) return {ok:false, error:"The server did not accept the form."};
    let j = null; try{ j = await r.json(); }catch(x){}
    if(j && j.ok === false) return {ok:false, error:j.error || "The form was not accepted."};
    return {ok:true, id:j && j.id};
  }catch(x){ return {ok:false, error:"Could not reach the server. Check your connection and try again."}; }
}
const FORM_TYPES = {"Booking Request":"booking", "Contact Message":"contact", "Print Order":"order"};
async function handleSubmit(e){
  e.preventDefault();
  const form = e.target;
  if(form._gotcha && form._gotcha.value) return;
  if(!validate(form)) return;
  const data = Object.fromEntries(new FormData(form));
  delete data._gotcha; data._subject = `${form.dataset.form} from ${data.name}`; data.formType = FORM_TYPES[form.dataset.form] || "contact"; data.page = location.href.split("#")[0];
  const btn = form.querySelector("button[type=submit]"); const label = btn.textContent;
  btn.disabled = true; btn.textContent = "Sending...";
  let sent = false, err = "";
  if(CONFIG.formEndpoint){
    const res = await sendForm(data); sent = res.ok; if(!sent) err = res.error;
  }
  btn.disabled = false; btn.textContent = label;
  if(CONFIG.formEndpoint && !sent){
    const s = document.createElement("span"); s.className = "err"; s.textContent = `${err} You can also email ${CONFIG.email}.`;
    btn.insertAdjacentElement("afterend", s); return;
  }
  const wrap = form.parentElement;
  wrap.innerHTML = `<div class="done" tabindex="-1"><h3>${sent ? "Sent. Thank you" : "Request Ready"}, ${esc(data.name.split(" ")[0])}</h3>
    <p>${sent ? "Your message is on its way. I will reply to " + esc(data.email) + " within one business day." :
      "Form delivery is not connected yet (site setup). Please email " + esc(CONFIG.email) + " so your request is not missed."}</p>
    <div class="row"><a class="btn" href="/portfolio/">Browse the Portfolio</a><a class="btn primary" href="/pay/">Pay a Sitting Fee</a></div></div>`;
  wrap.firstChild.focus();
}

/* ---------- Social icons ---------- */
const SOC_ICONS = {
  Instagram:'<i class="soc-ic" style="--ic:url(/images/soc-instagram.png)"></i>',
  TikTok:'<i class="soc-ic" style="--ic:url(/images/soc-tiktok.png)"></i>',
  Facebook:'<i class="soc-ic" style="--ic:url(/images/soc-facebook.png)"></i>',
  LinkedIn:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="7.5" width="17" height="12" rx="1"/><path d="M8.5 7.5V5.2h7v2.3M3.5 12.5h17"/></svg>'
};
function socialIconsHTML(){
  const links = Object.keys(CONFIG.social).filter(k => CONFIG.social[k]);
  if(!links.length) return "";
  return `<span class="soc-row">${links.map(k => `<a class="soc" href="#" data-soc="${k}" aria-label="The Grindhouse on ${k}" title="${k}">${SOC_ICONS[k] || esc(k.slice(0,2))}</a>`).join("")}</span>`;
}

/* ---------- Contact info ---------- */
function copyRow(label, val){
  return `<div><b>${label}</b><span class="copyable"><span>${esc(val)}</span><button type="button" data-copy="${esc(val)}">Copy</button></span></div>`;
}
function renderContact(){
  const social = socialIconsHTML();
  $("#contactInfo").innerHTML = copyRow("Email", CONFIG.email) + copyRow("Phone", CONFIG.phone) +
    `<div><b>Service Area</b><span>${esc(CONFIG.serviceArea)}</span></div><div><b>Hours</b><span>${esc(CONFIG.hours)}</span></div>${social ? `<div><b>Social</b><span>${social}</span></div>` : ""}
     <div><b>Portraits</b><a href="#" data-ext="portraitSiteUrl" data-ext-name="Portrait Sessions website">Visit my portrait site</a></div>`;
  $$("[data-copy]").forEach(b => b.addEventListener("click", () => {
    const v = b.dataset.copy;
    navigator.clipboard.writeText(v).then(() => toast("Copied"), () => {
      const r = document.createRange(); r.selectNodeContents(b.previousElementSibling);
      const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); toast("Selected. Press copy");
    });
  }));
  const fs = $("#footSocial"); fs.querySelectorAll("[data-gen]").forEach(n => n.remove());
  fs.insertAdjacentHTML("afterbegin", `<li data-gen><a href="tel:${CONFIG.phone.replace(/[^0-9]/g,"")}">${esc(CONFIG.phone)}</a></li><li data-gen><a href="mailto:${esc(CONFIG.email)}" style="overflow-wrap:anywhere">${esc(CONFIG.email)}</a></li><li data-gen style="color:var(--fg-mute)">${esc(CONFIG.serviceArea)}</li>`);
  if(socialIconsHTML()) fs.insertAdjacentHTML("beforeend", `<li data-gen>${socialIconsHTML()}</li>`);
  $$("[data-soc]").forEach(a => setupLink(a, CONFIG.social[a.dataset.soc], `${a.dataset.soc} page`));
}

/* ---------- Setup checklist (owner only) ---------- */
function setupChecklist(){
  if(!CONFIG.showSetupChecklist) return;
  const items = [
    ["Logo", !!CONFIG.logoSrc], ["Portfolio photos", CONFIG.gallery.some(g => g.src)], ["About photo", !!CONFIG.aboutPhoto],
    ["Booking calendar link", !!CONFIG.calendarUrl], ["Sitting fee checkout links", CONFIG.sessions.every(s => s.payUrl)],
    ["Invoice payment link", !!CONFIG.invoicePayUrl], ["Portrait website link", !!CONFIG.portraitSiteUrl],
    ["Form delivery service", !!CONFIG.formEndpoint], ["Email and phone", !!CONFIG.email && !!CONFIG.phone],
    ["Social links", Object.values(CONFIG.social).some(Boolean)],
    ["Print and product pricing", !CONFIG.pricing.samplePrices]
  ];
  const left = items.filter(i => !i[1]).length;
  if(!left) return;
  const b = $("#setupBtn"); b.hidden = false; b.textContent = `Setup: ${left} left`;
  b.onclick = () => modal("Setup Checklist",
    `<span class="setup"><ol>${items.map(([n,d]) => `<li class="${d?"ok":"todo"}">${d?"Done":"Needed"}: ${n}</li>`).join("")}</ol></span><br><span class="note">Visible only while showSetupChecklist is on. Turn it off at launch.</span>`,
    [{label:"Close", primary:true}]);
}

/* ---------- Router ---------- */
const PAGES = $$(".page").map(p => p.dataset.page);
const PATHS = {"home": "/", "portfolio": "/portfolio/", "sessions": "/sessions/", "seniors": "/senior-sessions/", "teams": "/team-photos/", "book": "/book/", "pay": "/pay/", "pricing": "/prints/", "about": "/about/", "faq": "/faq/", "contact": "/contact/", "policies": "/policies/", "galleries": "/client-galleries/", "blog": "/blog/"};
function route(){
  const cur = document.body.dataset.page || "home";
  const h = location.hash.replace("#","");
  let id = cur;
  if(h && PAGES.includes(h)){
    if(h === "gallery" || h === cur) id = h;
  } else if(h && PATHS[h] && PATHS[h] !== location.pathname){ location.replace(PATHS[h]); return; }
  if(id === "gallery" && !GAL.meta){ history.replaceState(null, "", location.pathname); id = "galleries"; }
  $$(".page").forEach(p => p.hidden = p.dataset.page !== id);
  $$("nav.main a").forEach(a => a.getAttribute("href") === location.pathname ? a.setAttribute("aria-current","page") : a.removeAttribute("aria-current"));
  $("#mainNav").classList.remove("open"); $("#menuBtn").setAttribute("aria-expanded","false");
  if(id === "gallery") window.scrollTo(0,0);
}
window.addEventListener("hashchange", route);
$("#menuBtn").addEventListener("click", () => { const o = $("#mainNav").classList.toggle("open"); $("#menuBtn").setAttribute("aria-expanded", o); });

/* =========================================================
   CLIENT GALLERIES (encrypted, password protected)
   Gallery files are made with the Grindhouse Gallery Builder
   and uploaded to the folder in CONFIG.galleryFolder.
   ========================================================= */
const GAL = { code:null, meta:null, items:[], urls:[], favs:new Set(), filter:"all", cart:[] };
const store = {
  get(k, d){ try{ const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; }catch(e){ return d; } },
  set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
};
const normCode = c => String(c).trim().toLowerCase().replace(/\s+/g,"-").replace(/[^a-z0-9_-]/g,"");
const fmt = n => "$" + Number(n).toFixed(2).replace(/\.00$/,"");
const fmt2 = n => "$" + Number(n).toFixed(2);

async function loadGalleryFile(code, pass){
  let r;
  try{ r = await fetch(CONFIG.galleryFolder + code + ".json", {cache:"no-store"}); }
  catch(e){ throw {code:"network"}; }
  if(!r.ok) throw {code:"notfound"};
  let wrap; try{ wrap = await r.json(); }catch(e){ throw {code:"notfound"}; }
  if(!wrap || wrap.format !== "grindhouse-gallery" || typeof wrap.data !== "string") throw {code:"notfound"};
  const bin = atob(wrap.data), buf = new Uint8Array(bin.length);
  for(let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
  if(buf.length < 40 || String.fromCharCode(...buf.slice(0,4)) !== "GHG1") throw {code:"notfound"};
  const dv = new DataView(buf.buffer, buf.byteOffset);
  const iter = dv.getUint32(4), salt = buf.slice(8,24), iv = buf.slice(24,36), ct = buf.subarray(36);
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(pass), "PBKDF2", false, ["deriveKey"]);
  const key = await crypto.subtle.deriveKey({name:"PBKDF2", hash:"SHA-256", salt, iterations:iter}, base, {name:"AES-GCM", length:256}, false, ["decrypt"]);
  let plain;
  try{ plain = new Uint8Array(await crypto.subtle.decrypt({name:"AES-GCM", iv}, key, ct)); }
  catch(e){ throw {code:"badpass"}; }
  const jl = new DataView(plain.buffer).getUint32(0);
  const meta = JSON.parse(new TextDecoder().decode(plain.subarray(4, 4 + jl)));
  const blobs = plain.subarray(4 + jl);
  const part = ([o,l,t]) => URL.createObjectURL(new Blob([blobs.subarray(o, o + l)], {type:t}));
  return { meta, part };
}

function lockGallery(){
  GAL.urls.forEach(u => URL.revokeObjectURL(u));
  Object.assign(GAL, {code:null, meta:null, items:[], urls:[], favs:new Set(), cart:[], filter:"all"});
  $("#gv_grid").innerHTML = ""; $("#cart").hidden = true;
}

$("#galleryLogin").addEventListener("submit", async e => {
  e.preventDefault();
  const form = e.target; if(!validate(form)) return;
  const code = normCode($("#g_code").value), pass = $("#g_pass").value;
  const st = $("#g_status"), btn = $("#g_submit");
  st.textContent = "Unlocking..."; st.style.color = ""; btn.disabled = true;
  try{
    const { meta, part } = await loadGalleryFile(code, pass);
    if(meta.expires && new Date(meta.expires + "T23:59:59") < new Date()){
      throw {code:"expired", date:meta.expires};
    }
    lockGallery();
    GAL.code = code; GAL.meta = meta;
    GAL.items = meta.photos.map((p,i) => {
      const t = part(p.t), f = part(p.f); GAL.urls.push(t, f);
      return { id:p.n, src:t, full:f, title:p.n, sport:"Photo", exif:`${i+1} of ${meta.photos.length}` };
    });
    GAL.favs = new Set(store.get("gh-fav-" + code, []));
    GAL.cart = store.get("gh-cart-" + code, []);
    $("#g_pass").value = ""; st.textContent = "";
    location.hash = "gallery"; renderGalleryView();
  }catch(err){
    st.style.color = "var(--err)";
    st.textContent = err.code === "badpass" ? "That password does not match this gallery. Check your email and try again."
      : err.code === "notfound" ? "No gallery found with that code. Check the spelling from your email."
      : err.code === "expired" ? `This gallery expired on ${err.date}. Contact me to reopen it.`
      : err.code === "network" ? "Could not reach the site. Check your connection and try again."
      : "Something went wrong opening this gallery. Contact me and I will sort it out.";
  }
  btn.disabled = false;
});

function renderGalleryView(){
  const m = GAL.meta; if(!m) return;
  $("#gv_eyebrow").textContent = m.sport ? `Client Gallery · ${m.sport}` : "Client Gallery";
  $("#gv_title").textContent = m.title;
  const bits = [m.client, m.date, `${GAL.items.length} photos`]; if(m.expires) bits.push(`Available until ${m.expires}`);
  $("#gv_meta").textContent = bits.filter(Boolean).join(" · ");
  $("#gv_note").textContent = m.note || ""; $("#gv_note").hidden = !m.note;
  $$("[data-gf]").forEach(c => c.setAttribute("aria-pressed", c.dataset.gf === GAL.filter));
  $('[data-gf="fav"]').textContent = `Favorites (${GAL.favs.size})`;
  const grid = $("#gv_grid"); grid.innerHTML = "";
  const list = GAL.items.map((g,i) => i).filter(i => GAL.filter === "all" || GAL.favs.has(GAL.items[i].id));
  list.forEach(i => {
    const g = GAL.items[i], w = document.createElement("div"); w.className = "gtile";
    w.append(tile(g, i, idx => openGalleryLB(idx, list)));
    w.insertAdjacentHTML("beforeend", `<div class="gt-bar"><button class="gt-btn fav" type="button" aria-pressed="${GAL.favs.has(g.id)}" aria-label="Favorite ${esc(g.title)}">Fav</button><button class="gt-btn buy" type="button">Order</button></div>`);
    w.querySelector(".fav").onclick = () => toggleFav(g.id);
    w.querySelector(".buy").onclick = () => openPicker(i);
    grid.append(w);
  });
  $("#gv_empty").hidden = !(GAL.filter === "fav" && !list.length);
  updateCartBtn();
}
$$("[data-gf]").forEach(c => c.addEventListener("click", () => { GAL.filter = c.dataset.gf; renderGalleryView(); }));
$("#gv_lock").onclick = () => { lockGallery(); location.hash = "galleries"; toast("Gallery locked"); };

function toggleFav(id){
  GAL.favs.has(id) ? GAL.favs.delete(id) : GAL.favs.add(id);
  store.set("gh-fav-" + GAL.code, [...GAL.favs]);
  renderGalleryView(); if(!$("#lightbox").hidden && LB_ITEMS) showLB();
}

/* lightbox in gallery mode */
let LB_ITEMS = null;
function openGalleryLB(idx, list){
  LB_ITEMS = GAL.items.map(g => ({...g, src:g.full}));
  lbList = list.slice(); lbPos = Math.max(0, lbList.indexOf(idx));
  lastFocus = document.activeElement;
  $("#lightbox").hidden = false; document.body.style.overflow = "hidden";
  showLB(); $("#lbClose").focus();
}
$("#lbFav").onclick = () => toggleFav(LB_ITEMS[lbList[lbPos]].id);
$("#lbBuy").onclick = () => openPicker(lbList[lbPos]);

/* ---------- Order picker ---------- */
let pickIdx = null;
const CATS = () => CONFIG.pricing.categories;
function optPrice(base, o){ if(!o) return base; return Math.round(base * (1 + (o.pct || 0) / 100)) + (o.add || 0); }
function mockHTML(c, src, cls){ return `<div class="mk mk-${c.mock || "print"}${cls ? " " + cls : ""}" style="--img:url('${src}')"><div class="f"></div></div>`; }
function setMock(el, c, src){ el.className = `mk mk-${c.mock || "print"}`; el.style.setProperty("--img", `url('${src}')`); }
function openPicker(i){
  pickIdx = i; const g = GAL.items[i];
  $("#op_title").textContent = g.title;
  $("#op_thumb").style.backgroundImage = `url("${g.src}")`;
  const P = CONFIG.pricing, groups = P.groups || [...new Set(P.categories.map(c => c.group || "Products"))];
  $("#op_cat").innerHTML = groups.map(gr => `<optgroup label="${esc(gr)}">${P.categories.map((c,ci) => (c.group || "Products") === gr ? `<option value="${ci}">${esc(c.name)}</option>` : "").join("")}</optgroup>`).join("");
  $("#op_qty").value = 1; fillItems();
  $("#orderPick").hidden = false; $("#op_cat").focus();
}
function fillItems(){
  const c = CATS()[$("#op_cat").value];
  $("#op_item").innerHTML = c.items.map((it,ii) => `<option value="${ii}">${esc(it.size)}${it.perGallery ? " (entire gallery)" : ""} · ${fmt(it.price)}</option>`).join("");
  const opts = c.options || [];
  $("#op_optWrap").hidden = !opts.length;
  $("#op_opt").innerHTML = opts.map((o,oi) => `<option value="${oi}">${esc(o.label)}${o.pct ? ` (+${o.pct}%)` : o.add ? ` (+${fmt(o.add)})` : ""}</option>`).join("");
  setMock($("#op_mock"), c, GAL.items[pickIdx].src);
  $("#op_desc").textContent = c.desc || ""; pickTotal();
}
function pickSel(){
  const c = CATS()[$("#op_cat").value], it = c.items[$("#op_item").value];
  const o = (c.options || [])[$("#op_opt").value] || null;
  const q = Math.max(1, Math.min(99, parseInt($("#op_qty").value) || 1));
  return { c, it, o, q, unit: optPrice(it.price, o) };
}
function pickTotal(){ const p = pickSel(); $("#op_total").textContent = fmt2(p.unit * p.q); }
$("#op_cat").onchange = fillItems; $("#op_item").onchange = pickTotal; $("#op_opt").onchange = pickTotal; $("#op_qty").oninput = pickTotal;
const closePicker = () => { $("#orderPick").hidden = true; };
$("#op_cancel").onclick = closePicker;
$("#orderPick").addEventListener("click", e => { if(e.target.id === "orderPick") closePicker(); });
$("#op_add").onclick = () => {
  const { c, it, o, q, unit } = pickSel();
  const optLabel = o && (o.pct || o.add) ? o.label : "";
  const photo = it.perGallery ? "Entire gallery" : GAL.items[pickIdx].id;
  const option = it.size + (optLabel ? `, ${optLabel}` : "");
  const key = `${photo}|${c.name}|${option}`;
  const ex = GAL.cart.find(x => x.key === key);
  if(ex) ex.qty = it.perGallery ? 1 : Math.min(99, ex.qty + q);
  else GAL.cart.push({ key, photo, thumb: it.perGallery ? null : pickIdx, product:c.name, option, price:unit, qty: it.perGallery ? 1 : q });
  saveCart(); closePicker(); toast("Added to cart");
};
function saveCart(){ store.set("gh-cart-" + GAL.code, GAL.cart); updateCartBtn(); }
function updateCartBtn(){ const n = GAL.cart.reduce((s,x) => s + x.qty, 0); $("#gv_cartBtn").textContent = `Cart (${n})`; }

/* ---------- Cart + checkout ---------- */
function cartTotals(){
  const sub = GAL.cart.reduce((s,x) => s + x.price * x.qty, 0);
  const sh = CONFIG.pricing.delivery.find(d => d.id === $("#co_ship").value) || CONFIG.pricing.delivery[0];
  const ship = GAL.cart.length ? sh.price : 0;
  const tax = Math.round(sub * (CONFIG.pricing.taxRate || 0) * 100) / 100;
  return { sub, ship, shipName: sh.name, tax, total: sub + ship + tax };
}
function renderCart(){
  const box = $("#cartItems");
  if(!GAL.cart.length){ box.innerHTML = '<p class="note">Your cart is empty. Tap Order on any photo to add prints or files.</p>'; $("#cartCheckout").hidden = true; return; }
  $("#cartCheckout").hidden = false;
  box.innerHTML = GAL.cart.map((x,i) => `<div class="ci"><div class="th" style="${x.thumb !== null && GAL.items[x.thumb] ? `background-image:url('${GAL.items[x.thumb].src}')` : "background:var(--bg)"}"></div>
    <div class="nm"><b>${esc(x.product)} · ${esc(x.option)}</b><span>${esc(x.photo)} · Qty ${x.qty} × ${fmt(x.price)}</span></div>
    <div class="rt"><span>${fmt2(x.price * x.qty)}</span><button type="button" data-rm="${i}">Remove</button></div></div>`).join("");
  $$("[data-rm]").forEach(b => b.onclick = () => { GAL.cart.splice(+b.dataset.rm, 1); saveCart(); renderCart(); });
  const t = cartTotals();
  $("#cartTotals").innerHTML = `<div><span>Subtotal</span><span>${fmt2(t.sub)}</span></div><div><span>${esc(t.shipName)}</span><span>${t.ship ? fmt2(t.ship) : "Free"}</span></div>${t.tax ? `<div><span>Sales tax</span><span>${fmt2(t.tax)}</span></div>` : ""}<div class="grand"><span>Total</span><span>${fmt2(t.total)}</span></div>`;
  $("#co_addrWrap").hidden = !(CONFIG.pricing.delivery.find(d => d.id === $("#co_ship").value) || {}).needsAddress;
  $("#co_addr").required = !$("#co_addrWrap").hidden;
}
$("#gv_cartBtn").onclick = () => {
  $("#co_ship").innerHTML = CONFIG.pricing.delivery.map(d => `<option value="${d.id}">${esc(d.name)}${d.price ? " · " + fmt(d.price) : " · Free"}</option>`).join("");
  renderCart(); $("#cart").hidden = false; $("#cartClose").focus();
};
$("#co_ship").onchange = renderCart;
$("#cartClose").onclick = () => { $("#cart").hidden = true; };
$("#cart").addEventListener("click", e => { if(e.target.id === "cart") $("#cart").hidden = true; });

$("#checkoutForm").addEventListener("submit", async e => {
  e.preventDefault();
  const form = e.target; if(form._gotcha.value) return;
  if(!validate(form) || !GAL.cart.length) return;
  const t = cartTotals(), d = new Date();
  const orderNo = `GH-${String(d.getFullYear()).slice(2)}${String(d.getMonth()+1).padStart(2,"0")}${String(d.getDate()).padStart(2,"0")}-${Math.random().toString(36).slice(2,6).toUpperCase()}`;
  const lines = GAL.cart.map(x => `${x.qty} x ${x.product} ${x.option}, photo ${x.photo}: ${fmt2(x.price * x.qty)}`);
  const summary = [`Order ${orderNo}`, `Gallery: ${GAL.meta.title} (${GAL.code})`, "", ...lines, "",
    `Subtotal: ${fmt2(t.sub)}`, `${t.shipName}: ${t.ship ? fmt2(t.ship) : "Free"}`, ...(t.tax ? [`Sales tax: ${fmt2(t.tax)}`] : []), `Total: ${fmt2(t.total)}`].join("\n");
  const data = Object.fromEntries(new FormData(form)); delete data._gotcha;
  Object.assign(data, { formType:"order", _subject:`Print order ${orderNo} from ${data.name}`, order_number:orderNo, gallery:GAL.code, gallery_title:GAL.meta.title,
    delivery:t.shipName, items:lines.join("\n"), subtotal:fmt2(t.sub), shipping:t.ship ? fmt2(t.ship) : "Free", tax:fmt2(t.tax), order:summary, total:fmt2(t.total), page:location.href.split("#")[0] });
  const btn = form.querySelector("button[type=submit]"); btn.disabled = true; btn.textContent = "Placing order...";
  let sent = false;
  if(CONFIG.formEndpoint){
    const res = await sendForm(data); sent = res.ok;
    if(!sent){ btn.disabled = false; btn.textContent = "Place Order";
      const s = document.createElement("span"); s.className = "err"; s.textContent = `The order did not go through. Try again, or email ${CONFIG.email}.`; btn.insertAdjacentElement("afterend", s); return; }
  }
  if(sent){ GAL.cart = []; saveCart(); }
  $("#cartItems").innerHTML = "";
  $("#cartCheckout").innerHTML = `<div class="done" tabindex="-1"><h3>${sent ? "Order Placed" : "Order Ready"}</h3>
    <p>${sent ? `Thanks, ${esc(data.name.split(" ")[0])}. I will confirm your order at ${esc(data.email)} and send payment details. Order number <b>${orderNo}</b>.`
      : `Order delivery is not connected yet (site setup). Copy this summary and email it to ${esc(CONFIG.email)}.`}</p>
    <div class="order-sum" id="orderSum">${esc(summary)}</div>
    <div id="ppButtons"></div>
    <div class="row"><button class="btn" type="button" id="copyOrder">Copy Summary</button><a class="btn primary" href="#" id="payOrder">Pay ${fmt2(t.total)}</a></div>
    <p class="note" id="payNote">On the payment page, enter your total and order number.</p></div>`;
  setupLink($("#payOrder"), CONFIG.invoicePayUrl, "online payment page");
  if(sent) paypalCheckout(t.total, orderNo, data);
  $("#copyOrder").onclick = () => navigator.clipboard.writeText(summary).then(() => toast("Copied"), () => {
    const r = document.createRange(); r.selectNodeContents($("#orderSum")); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); toast("Selected. Press copy"); });
  $("#cartCheckout .done").focus(); updateCartBtn();
});


/* ---------- PayPal Checkout (exact cart total) ---------- */
let ppLoading = null;
function loadPayPal(){
  if(window.paypal) return Promise.resolve(window.paypal);
  if(ppLoading) return ppLoading;
  ppLoading = new Promise((res, rej) => {
    const sc = document.createElement("script");
    sc.src = "https://www.paypal.com/sdk/js?client-id=" + encodeURIComponent(CONFIG.paypalClientId) + "&currency=USD&intent=capture&enable-funding=venmo";
    sc.onload = () => res(window.paypal); sc.onerror = () => { ppLoading = null; rej(new Error("PayPal did not load")); };
    document.head.append(sc);
  });
  return ppLoading;
}
function paypalCheckout(total, orderNo, data){
  if(!CONFIG.paypalClientId) return;
  loadPayPal().then(pp => {
    $("#payOrder").hidden = true; $("#payNote").textContent = `Pay ${fmt2(total)} securely below. Your order number is ${orderNo}.`;
    pp.Buttons({
      style:{ layout:"vertical", color:"gold", shape:"rect", label:"pay" },
      createOrder: (d, actions) => actions.order.create({ purchase_units:[{ reference_id:orderNo, invoice_id:orderNo,
        description:`The Grindhouse print order ${orderNo}`.slice(0,127), amount:{ currency_code:"USD", value: total.toFixed(2) } }] }),
      onApprove: (d, actions) => actions.order.capture().then(() => {
        $("#ppButtons").innerHTML = `<p class="paid">Paid. Thank you!</p>`;
        $("#payNote").textContent = `Payment received for order ${orderNo}. A receipt is on its way from PayPal.`;
        if(CONFIG.formEndpoint) sendForm({ formType:"contact", name:data.name, email:data.email, topic:"Payment received",
          message:`PayPal payment received for order ${orderNo}: ${fmt2(total)}.`, _subject:`Paid: order ${orderNo}` });
      }),
      onError: () => { $("#payOrder").hidden = false; $("#payNote").textContent = "PayPal had a problem. Use the Pay button above instead."; }
    }).render("#ppButtons");
  }).catch(() => {});
}

/* ---------- Public price list ---------- */
function renderPricing(){
  const P = CONFIG.pricing, pics = CONFIG.gallery.filter(g => g.src);
  const pic = n => pics.length ? pics[(n || 0) % pics.length].src : "";
  const groups = P.groups || [...new Set(P.categories.map(c => c.group || "Products"))];
  const slug = g => "shop-" + g.toLowerCase().replace(/[^a-z]+/g, "-");
  $("#pr_note").textContent = P.note;
  $("#shopNav").innerHTML = groups.map(g => `<button class="chip" type="button" data-jump="${slug(g)}">${esc(g)}</button>`).join("");
  $$("#shopNav [data-jump]").forEach(b => b.onclick = () => document.getElementById(b.dataset.jump).scrollIntoView({ behavior:"smooth" }));
  $("#shopGroups").innerHTML = groups.map(g => `<section class="shop-group" id="${slug(g)}"><h2>${esc(g)}</h2><div class="prod-grid">${
    P.categories.filter(c => (c.group || "Products") === g).map(c => {
      const from = Math.min(...c.items.map(it => it.price));
      const opts = (c.options || []).filter(o => o.pct || o.add).map(o => `${o.label} ${o.pct ? "+" + o.pct + "%" : "+" + fmt(o.add)}`).join(" · ");
      return `<article class="prod">${mockHTML(c, pic(c.sample), "protected")}<div class="prod-b"><h3>${esc(c.name)}</h3><p>${esc(c.desc || "")}</p>
        <span class="from">${c.items.length > 1 ? "From " : ""}${fmt(from)}</span>
        <details><summary>Sizes and prices</summary><table><tbody>${c.items.map(it => `<tr><td>${esc(it.size)}${it.perGallery ? " (entire gallery)" : ""}</td><td>${fmt(it.price)}</td></tr>`).join("")}</tbody></table>${opts ? `<span class="opt-note">Options: ${esc(opts)}</span>` : ""}</details></div></article>`;
    }).join("")}</div></section>`).join("");
  $("#shopDelivery").innerHTML = P.delivery.map(d => `<tr><td>${esc(d.name)}</td><td>${d.price ? fmt(d.price) : "Free"}</td></tr>`).join("");
  if(P.samplePrices && CONFIG.showSetupChecklist) $("#pr_note").insertAdjacentHTML("afterend", '<span class="sample-flag">Sample prices. Replace before launch</span>');
}

/* ---------- Init ---------- */
function init(){
  $("#brandLink").innerHTML = brandHTML(); $("#footBrand").innerHTML = CONFIG.logoSrc ? `<img src="${CONFIG.logoSrc.replace(/\.webp$/, "-480.webp")}" alt="${esc(CONFIG.brand + " " + CONFIG.brandSub)}" width="480" height="404" loading="lazy" draggable="false">` : brandHTML();
  $("#footTag").textContent = CONFIG.tagline;
  $("#heroLogo").src = CONFIG.logoSrc; $("#heroLogo").hidden = !CONFIG.logoSrc;
  $("#copyLine").textContent = `© ${new Date().getFullYear()} ${CONFIG.brand} ${CONFIG.brandSub} · ${CONFIG.version}`;
  const hero = CONFIG.gallery[CONFIG.heroIndex]; const ht = tile(hero, CONFIG.heroIndex); ht.classList.add("hero-photo","protected"); ht.id = "heroShot"; const hs = document.getElementById("heroSlot") || document.getElementById("heroShot"); if(hs) hs.replaceWith(ht);
  const fg = $("#featureGrid"); fg.innerHTML = ""; CONFIG.gallery.forEach((g,i) => g.featured && fg.append(tile(g,i)));
  $("#homePackages").innerHTML = CONFIG.sessions.map(s => pkgCard(s,"home")).join("");
  $("#allPackages").innerHTML = CONFIG.sessions.map(s => pkgCard(s,"full")).join("");
  $("#payPackages").innerHTML = CONFIG.sessions.map(s => pkgCard(s,"pay")).join("");
  $("#parentPackages").innerHTML = CONFIG.parentPackages.map(s => pkgCard(s,"parent")).join("");
  $("#payParentPackages").innerHTML = CONFIG.parentPackages.map(s => pkgCard(s,"pay")).join("");
  $("#parentAddOns").textContent = CONFIG.parentAddOns;
  bgFor({src:CONFIG.aboutPhoto, sport:"About"}, $("#aboutPhoto"));
  $("#aboutPhoto").insertAdjacentHTML("beforeend", '<div class="shield"></div>');
  $("#b_type").innerHTML = '<option value="">Select a session</option>' + CONFIG.sessions.map(s => `<option>${esc(s.name)}</option>`).join("") + "<option>Tournament or multi-day event</option><option>Not sure yet</option>";
  $("#b_sport").innerHTML += [...new Set(CONFIG.gallery.map(g => g.sport))].map(s => `<option>${esc(s)}</option>`).join("") + "<option>Other</option>";
  $("#b_date").min = new Date().toISOString().slice(0,10);
  renderGallery(); renderContact(); renderPricing(); wireExternal(); setupChecklist();
  $("#demoHint").hidden = !CONFIG.showSetupChecklist;
  $("#bookForm").addEventListener("submit", handleSubmit);
  $("#contactForm").addEventListener("submit", handleSubmit);
  try{
    const rs = document.getElementById("reviewsSlot");
    if(rs && (CONFIG.reviews.length || CONFIG.googleReviewUrl)) rs.outerHTML = `<section class="block" id="reviews" hidden>
  <div class="wrap stack" style="gap:28px">
    <div class="stack" style="gap:8px"><span class="eyebrow">From Parents and Coaches</span><h2>Reviews</h2></div>
    <div class="reviews" id="reviewGrid"></div>
    <a class="btn" id="reviewBtn" href="#" hidden style="align-self:flex-start">Leave a Google Review</a>
  </div>
</section>`;
    if(CONFIG.reviews.length){ $("#reviewGrid").innerHTML = CONFIG.reviews.map(r => `<blockquote class="review"><div class="stars">★★★★★</div><p>${esc(r.text)}</p><cite>${esc(r.name)}${r.sport ? " · " + esc(r.sport) : ""}</cite></blockquote>`).join(""); $("#reviews").hidden = false; }
    if(CONFIG.googleReviewUrl){ const rb = $("#reviewBtn"); rb.href = CONFIG.googleReviewUrl; rb.target = "_blank"; rb.rel = "noopener"; rb.hidden = false; $("#reviews").hidden = false; }
  }catch(e){ console.error(e); }
  route();
}
try{ init(); }catch(err){
  console.error(err);
  document.querySelectorAll(".page").forEach(p => p.hidden = p.dataset.page !== "home");
}

export const id = 80;
export const ids = [80];
export const modules = {
  53612: (EE, mE, XE) => {
    var uE = {
      "./bedwars/bedwarsClient": [64453, 144, 213, 146, 282, 10],
      "./bridgeBattle/bridgeBattleClient": [64577, 11],
      "./buildAFactory2/buildAFactory2Client": [64585, 102, 101, 103, 99, 210, 12],
      "./carDash/carDashClient": [64638, 103, 13],
      "./classic/classicClient": [64643, 14],
      "./classic/smp2/smp2Client": [64648, 15],
      "./clutch/clutchClient": [64666, 16],
      "./containmentBreach/containmentBreachClient": [64672, 17],
      "./cooking/cookingClient": [64827, 18],
      "./defusal/defusalClient": [64836, 19],
      "./frontline/frontlineClient": [64838, 102, 101, 103, 99, 216, 20],
      "./goalRush/goalRushClient": [64857, 21],
      "./greenville/greenvilleClient": [64864, 215, 211, 22],
      "./hideseek/hideseekClient": [64954, 23],
      "./luckyBedwars/luckyBedwarsClient": [64956, 144, 213, 146, 282, 24],
      "./murderMystery/murderMysteryClient": [64961, 25],
      "./ninetyNineNights/ninetyNineNightsClient": [64966, 26],
      "./oneBlock/oneBlockClient": [64974, 27],
      "./plots/plotsClient": [64993, 210, 28],
      "./pvpCiv/pvpCivClient": [65065, 29],
      "./secretSanta/secretSantaClient": [65070, 318, 215, 30],
      "./shooting/shootingClient": [65077, 213, 146, 216, 31],
      "./skyIslands/skyIslandsClient": [65080, 32],
      "./skyblock/skyblockClient": [65082, 102, 314, 125, 211, 33],
      "./snowballForts/snowballFortsClient": [65175, 213, 215, 34],
      "./tsunami/tsunamiClient": [65181, 35]
    };

    function OE(EE) {
      if (!XE.o(uE, EE)) return Promise.resolve().then((() => {
        var mE = new Error("Cannot find module '" + EE + "'");
        throw mE.code = "MODULE_NOT_FOUND", mE
      }));
      var mE = uE[EE],
        OE = mE[0];
      return Promise.all(mE.slice(1).map(XE.e)).then((() => XE(OE)))
    }
    OE.keys = () => Object.keys(uE), OE.id = 53612, EE.exports = OE
  },
  44827: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => pE,
      e: () => lE
    });
    var uE = XE(170),
      OE = XE(38891);

    function pE(EE, mE) {
      return "pet" === EE || "aura" === EE ? (0, OE.d)(mE, EE) : null
    }

    function lE(EE, mE) {
      var XE, pE, lE;
      return null !== (XE = null !== (pE = (0, uE.e)(EE, mE)) && void 0 !== pE ? pE : null === (lE = (0, OE.g)(mE)) || void 0 === lE ? void 0 : lE.ownInFirstPerson) && void 0 !== XE && XE
    }
  },
  53603: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => pE,
      f: () => OE
    });
    const uE = new Map;

    function OE(EE, mE) {
      uE.set(EE, mE)
    }

    function pE(EE) {
      return EE ? uE.get(EE) : void 0
    }
  },
  41596: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => CE,
      c: () => UE,
      d: () => qE,
      h: () => DE,
      i: () => JE
    });
    var uE = XE(765),
      OE = XE(2401),
      pE = XE(7849);
    class lE {
      constructor(EE, mE) {
        this.width = EE, this.capacity = mE, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(EE * mE)
      }
      push(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const XE = this.data,
          uE = this.next * this.width;
        for (let OE = 0; OE < this.width; OE++) XE[uE + OE] = EE[mE + OE];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const XE = [],
          uE = (this.next - this.size + this.capacity) % this.capacity;
        for (let OE = 0; OE < this.size; OE++) {
          const pE = (uE + OE) % this.capacity * this.width;
          this.data[pE + EE] >= mE && XE.push(Array.from(this.data.subarray(pE, pE + this.width)))
        }
        return XE
      }
      lines() {
        return this.rows().map((EE => EE.join(",")))
      }
    }
    const UE = 16,
      DE = {
        idle: 0,
        II: 1,
        BmE: 2,
        fmE: 3,
        jL: 4
      },
      qE = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      CE = {
        lockGained: 1,
        lockLost: 2,
        lockError: 3,
        visible: 4,
        hidden: 5,
        focus: 6,
        blur: 7,
        jsClient: 8,
        wasmClient: 9,
        droppedCopies: 10,
        stepsLost: 11,
        cameraSetsLost: 12
      },
      IE = 12e3,
      cE = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      LE = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      ME = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      eE = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      AE = ["nowMs", "change", "count"];

    function PE(EE) {
      return "js" === EE ? CE.jsClient : CE.wasmClient
    }
    class oE {
      constructor() {
        this.steps = new lE(UE, IE), this.events = new lE(LE.length, IE), this.frames = new lE(ME.length, IE), this.cameraSets = new lE(pE.w, 256), this.changes = new lE(AE.length, 256)
      }
    }
    const JE = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(LE.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(EE, mE) {
        this.startedClient = EE, this.startedAtMs = performance.now(), null !== this.rings ? this.change(PE(EE)) : mE && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(CE.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new oE, null !== this.startedClient && this.changeAt(this.startedAtMs, PE(this.startedClient), 1))
      }
      step(EE, mE) {
        var XE;
        EE[mE + 6] !== DE.jL && (null === (XE = this.rings) || void 0 === XE || XE.steps.push(EE, mE))
      }
      cameraSet(EE, mE) {
        var XE;
        null === (XE = this.rings) || void 0 === XE || XE.cameraSets.push(EE, mE)
      }
      mouseMove(EE, mE) {
        const XE = this.rings;
        if (null === XE) return;
        const uE = this.sample;
        uE[0] = EE.timeStamp, uE[1] = performance.now(), uE[2] = EE.movementX, uE[3] = EE.movementY, uE[4] = mE ? 1 : 0, XE.events.push(uE)
      }
      frame(EE, mE, XE, uE) {
        const OE = this.rings;
        if (null === OE || uE === qE.none) return;
        const pE = this.sample;
        pE[0] = performance.now(), pE[1] = EE, pE[2] = mE, pE[3] = XE, pE[4] = uE, OE.frames.push(pE)
      }
      change(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), EE, mE)
      }
      changeAt(EE, mE, XE) {
        const uE = this.rings;
        if (null === uE) return;
        const OE = this.sample;
        OE[0] = EE, OE[1] = mE, OE[2] = XE, uE.changes.push(OE)
      }
      dumpText() {
        var EE, mE;
        const XE = this.rings;
        return [`look records (${this.startedClient}): ${cE.join(",")}`, ...null !== (EE = null === XE || void 0 === XE ? void 0 : XE.steps.lines()) && void 0 !== EE ? EE : [], `mousemove events: ${LE.join(",")}`, ...null !== (mE = null === XE || void 0 === XE ? void 0 : XE.events.lines()) && void 0 !== mE ? mE : []].join("\n")
      }
      toJson(EE, mE) {
        var XE;
        const OE = EE - 6e4,
          pE = this.rings,
          lE = function(EE, mE) {
            var XE;
            let uE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const pE = null !== (XE = null === EE || void 0 === EE ? void 0 : EE.rows(uE, OE)) && void 0 !== XE ? XE : [];
            return {
              columns: mE,
              fromMs: 0 === pE.length ? null : pE[0][uE],
              rows: pE
            }
          };
        return {
          version: uE.d,
          client: null !== (XE = this.startedClient) && void 0 !== XE ? XE : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: EE,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          yL: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...mE,
          outcomes: DE,
          frameKinds: qE,
          changes: CE,
          lookSteps: lE(null === pE || void 0 === pE ? void 0 : pE.steps, cE),
          mouseMoves: lE(null === pE || void 0 === pE ? void 0 : pE.events, LE, 1),
          frames: lE(null === pE || void 0 === pE ? void 0 : pE.frames, ME),
          cameraSets: lE(null === pE || void 0 === pE ? void 0 : pE.cameraSets, eE),
          pageChanges: lE(null === pE || void 0 === pE ? void 0 : pE.changes, AE)
        }
      }
      save(EE) {
        const mE = JSON.stringify(this.toJson(performance.now(), EE));
        (0, OE.b)(new Blob([mE], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  44823: (EE, mE, XE) => {
    function uE(EE) {
      switch (EE.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    XE.d(mE, {
      e: () => pE,
      h: () => lE,
      j: () => OE,
      k: () => uE
    });
    const OE = 8,
      pE = 4,
      lE = 3
  },
  38554: (EE, mE, XE) => {
    function uE(EE, mE) {
      return mE < 0 || EE < mE ? EE : EE - mE
    }
    XE.d(mE, {
      c: () => uE
    })
  },
  12921: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE
    });
    var uE = XE(25),
      OE = XE(1182),
      pE = XE(129);

    function lE() {
      const EE = uE.e.get("clientEscMenuOptions");
      return uE.e.get("isTouchScreen") || (0, pE.isMobile)() ? (0, OE.q)(EE) : EE.mouseSensitivity
    }
  },
  12766: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => OE,
      f: () => lE,
      i: () => UE,
      l: () => DE
    });
    var uE = XE(33);
    const OE = "touchSprintChanged";
    let pE = !0;

    function lE() {
      return pE
    }

    function UE(EE) {
      EE !== pE && (pE = EE, uE.n.DI(OE, EE))
    }

    function DE(EE, mE) {
      return null !== EE && null !== mE && EE > mE
    }
  },
  53596: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => uE,
      e: () => OE
    });
    const uE = ["recording", "freecam", "keyframe"];

    function OE() {
      const EE = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(EE[1]) << 32n | BigInt(EE[0])
    }
  },
  43542: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => qE,
      g: () => DE,
      h: () => UE
    });
    var uE = XE(1595),
      OE = XE(43524);
    const pE = new TextDecoder,
      lE = new TextEncoder;

    function UE(EE, mE) {
      const XE = EE.queries.entityName(mE);
      if (XE === OE.Oc) return;
      const lE = EE.memoryData(EE.scratch(), 4 + XE, 4, "entity_name's answer");
      if (!lE) return;
      const UE = lE.getUint32(0, !0),
        DE = pE.decode(new Uint8Array(lE.buffer, lE.byteOffset + 4, XE));
      return (0, uE.e)(DE, !1, UE === OE._d ? null : UE)
    }

    function DE(EE, mE, XE) {
      const uE = lE.encode(XE);
      if (uE.length > OE.Cb) return !1;
      const pE = EE.memoryView(Uint8Array, EE.scratch(), uE.length, "has_effect's name");
      return !!pE && (pE.set(uE), 1 === EE.queries.hasEffect(mE, uE.length))
    }

    function qE(EE, mE, XE, uE) {
      const lE = EE.queries.blockData(mE, XE, uE);
      if (lE === OE.Oc) return;
      const UE = EE.memoryView(Uint8Array, EE.scratch(), lE, "block_data's answer");
      return UE ? JSON.parse(pE.decode(UE)) : void 0
    }
  },
  38747: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => UE,
      f: () => DE
    });
    var uE = XE(25);
    const OE = 24,
      pE = "farNametags",
      lE = 1e5;

    function UE() {
      var EE;
      return null === (EE = uE.e.get("showDistantNametags")) || void 0 === EE || EE
    }

    function DE() {
      var EE;
      return null !== (EE = function() {
        const EE = new URLSearchParams(window.location.search).get(pE),
          mE = null === EE || "" === EE ? NaN : Number(EE);
        return Number.isFinite(mE) && mE >= 0 ? Math.min(mE, lE) : null
      }()) && void 0 !== EE ? EE : UE() ? 0 : OE
    }
  },
  44816: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      blockIdOf: () => sL,
      clearWasmCameraScreen: () => JU,
      creativeItemIds: () => ql.creativeItemIds,
      decodeMapSettings: () => fL,
      drainTextRerasters: () => AI.d,
      enchantmentPerksOf: () => ql.enchantmentPerksOf,
      endGameHost: () => VL,
      followCursorAim: () => BL,
      followMenuPrefs: () => yD,
      loadAudio: () => FL,
      loadClientGame: () => NL,
      loadTextIcons: () => AI.g,
      rasterText: () => eI.d,
      readBoardToEdit: () => iL,
      readDrawCensus: () => KL.h,
      setTextHost: () => AI.p,
      setTextLocalPlayer: () => AI.t,
      showInCreativeInvenOf: () => ql.showInCreativeInvenOf,
      startGameHost: () => nL,
      startShellAnalytics: () => rc,
      startSkyFeed: () => kI,
      textChanged: () => AI.B,
      warmText: () => eI.j,
      wasmCameraScreen: () => oU,
      watchTouchWalkKeys: () => CL
    });
    var uE = XE(105),
      OE = (XE(41732), XE(1394)),
      pE = XE(42063),
      lE = XE(460);
    const UE = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    var DE = XE(33),
      qE = XE(6445),
      CE = XE(42057),
      IE = XE(1649),
      cE = XE(743),
      LE = XE(469),
      ME = XE(751);
    const eE = [...["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...ME.l.map((EE => `${EE} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "Splash Speed Potion", "Splash Speed Potion II", "Splash Defense Potion", "Splash Defense Potion II", "Splash Strength Potion", "Splash Strength Potion II", "Splash Invisibility Potion", "Splash Jump Potion", "Splash Jump Potion II", "Splash Knockback Potion", "Splash Knockback Potion II", "Splash Poison Potion", "Splash Poison Potion II", "Splash Slowness Potion", "Splash Slowness Potion II", "Splash Weakness Potion", "Splash Weakness Potion II", "Splash Milk Potion", "Splash Instant Damage Potion", "Splash Instant Damage Potion II", "Splash Regeneration Potion", "Splash Regeneration Potion II", "Splash Instant Healing Potion", "Splash Instant Healing Potion II", "Splash Haste Potion", "Splash Haste Potion II", "Splash Shield Potion", "Splash Shield Potion II", "Splash Double Jump Potion", "Splash Heat Resistance Potion", "Splash X-Ray Vision Potion", "Splash Mining Yield Potion", "Splash Mining Yield Potion II", "Splash Brain Rot Potion", "Yellow Paintball Gun", "White Paintball Gun", "Red Paintball Gun", "Purple Paintball Gun", "Pink Paintball Gun", "Orange Paintball Gun", "Magenta Paintball Gun", "Lime Paintball Gun", "Light Gray Paintball Gun", "Light Blue Paintball Gun", "Green Paintball Gun", "Gray Paintball Gun", "Cyan Paintball Gun", "Brown Paintball Gun", "Blue Paintball Gun", "Black Paintball Gun", "Yellow Heavy Paintball Gun", "White Heavy Paintball Gun", "Red Heavy Paintball Gun", "Purple Heavy Paintball Gun", "Pink Heavy Paintball Gun", "Orange Heavy Paintball Gun", "Magenta Heavy Paintball Gun", "Lime Heavy Paintball Gun", "Light Gray Heavy Paintball Gun", "Light Blue Heavy Paintball Gun", "Green Heavy Paintball Gun", "Gray Heavy Paintball Gun", "Cyan Heavy Paintball Gun", "Brown Heavy Paintball Gun", "Blue Heavy Paintball Gun", "Black Heavy Paintball Gun", "Toxin Ball", "Splash Aura XP Potion", "Splash Aura XP Potion II", "Firecracker", "Rainbow Firecracker", "White Firecracker", "Orange Firecracker", "Magenta Firecracker", "Light Blue Firecracker", "Yellow Firecracker", "Lime Firecracker", "Pink Firecracker", "Gray Firecracker", "Light Gray Firecracker", "Cyan Firecracker", "Purple Firecracker", "Blue Firecracker", "Brown Firecracker", "Green Firecracker", "Red Firecracker", "Black Firecracker", "Firecracker Pebble", "Rainbow Firecracker Pebble", "White Firecracker Pebble", "Orange Firecracker Pebble", "Magenta Firecracker Pebble", "Light Blue Firecracker Pebble", "Yellow Firecracker Pebble", "Lime Firecracker Pebble", "Pink Firecracker Pebble", "Gray Firecracker Pebble", "Light Gray Firecracker Pebble", "Cyan Firecracker Pebble", "Purple Firecracker Pebble", "Blue Firecracker Pebble", "Brown Firecracker Pebble", "Green Firecracker Pebble", "Red Firecracker Pebble", "Black Firecracker Pebble", "Blinding Pebble", "Poop", "Wood Boomerang", "Stone Boomerang", "Iron Boomerang", "Gold Boomerang", "Diamond Boomerang", "Moonstone Boomerang", ...LE.j, "67 Base Projectile", "67 Boosted Projectile", "Capitano Grenade", "Scatter Pellet", "Lucky Bomb", "Unlucky Bomb", "Swap Orb"], "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regeneration", "Arrow of Instant Healing", "Arrow of Haste", "Arrow of Shield", "Arrow of Double Jump", "Arrow of Heat Resistance", "Arrow of X-Ray Vision", "Arrow of Mining Yield", "Arrow of Brain Rot", "Arrow of Aura XP", "Bullet"];
    var AE = XE(7843),
      PE = XE(41392),
      oE = XE(43524);
    const JE = oE.Gb / 4,
      TE = oE.l.PlaySound,
      yE = oE.l.SoundReset,
      bE = AE.eb.ReplayFailed,
      HE = AE.eb.RecorderEvent;
    class hE {
      constructor(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = EE, this.memory = mE, this.audio = XE, this.serverIds = new Int32Array(256).fill(oE.fd), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(oE.s.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new oE.W(EE, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.sEE(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(EE, mE) {
        const XE = this.eventView();
        return new Uint8Array(XE.buffer, XE.byteOffset + EE, mE)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return oE.s.localId(this.apiView, 0)
      }
      localDeaths() {
        return oE.s.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const EE = this.apiView,
          mE = oE.s.entRenderPtr(EE, 0),
          XE = oE.s.entVisPtr(EE, 0),
          uE = oE.s.entCapacity(EE, 0);
        if (mE !== this.renderPtr || XE !== this.visPtr || uE !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = mE, this.visPtr = XE, this.capacity = uE, this.renderBuffer = this.buffer;
          const EE = this.memoryView(Float32Array, mE, uE * JE, "the render array"),
            OE = this.memoryView(Uint8Array, XE, uE, "the visibility array");
          this.renderCapacity = EE && OE ? uE : 0, this.render = EE && OE ? EE : new Float32Array(0), this.vis = EE && OE ? OE : new Uint8Array(0)
        }
      }
      memoryView(EE, mE, XE, uE) {
        try {
          return (0, PE.m)(EE, this.memory().buffer, mE, XE, uE)
        } catch (OE) {
          return this.keepCorruption(OE), null
        }
      }
      memoryData(EE, mE, XE, uE) {
        try {
          return (0, PE.d)(this.memory().buffer, EE, mE, XE, uE)
        } catch (OE) {
          return this.keepCorruption(OE), null
        }
      }
      scratchData(EE, mE) {
        const XE = this.scratch(),
          uE = this.scratchView;
        return (null === uE || void 0 === uE ? void 0 : uE.buffer) === this.memory().buffer && uE.byteOffset === XE && uE.byteLength >= EE ? uE : (this.scratchView = this.memoryData(XE, EE, 8, mE), this.scratchView)
      }
      reportCorruption(EE) {
        this.keepCorruption(new PE.c(EE))
      }
      keepCorruption(EE) {
        if (!(EE instanceof PE.c)) throw EE;
        this.corruption ??= EE
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(EE, mE, XE) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: uE,
          len: OE
        } = EE;
        this.eventsPtr = uE, this.eventsLen = OE, this.eventsBuffer = null;
        const pE = this.eventView();
        for (let qE = 0; qE < OE;) {
          const EE = pE.getUint32(qE, !0),
            XE = 65535 & EE,
            uE = EE >>> 16,
            OE = qE + AE.db;
          if (XE === oE.l.EntitySpawned) {
            var lE;
            if (uE !== oE.Kb.BYTES) throw iE(XE, qE, uE);
            const EE = oE.Kb.serverId(pE, OE);
            this.spawned(EE, oE.Kb.index(pE, OE), oE.Kb.kind(pE, OE)), null === (lE = mE.entityAdded) || void 0 === lE || lE.call(mE, EE)
          } else if ((XE === oE.l.ChunkSlot || XE === oE.l.EntityInfoChanged) && !(0, oE.ne)(XE, pE, OE, uE, mE)) throw iE(XE, qE, uE);
          qE = OE + (0, AE.Ce)(uE)
        }
        try {
          var UE;
          null === (UE = mE.afterPrescan) || void 0 === UE || UE.call(mE), this.throwCorruption(), !XE() && this.dispatch(EE, mE, XE) && (this.throwCorruption(), this.applyListener(), void 0 !== EE.afterWalkMs && (EE.afterWalkMs = performance.now()), mE.afterWalk(EE.kind)), this.throwCorruption()
        } catch (DE) {
          throw DE instanceof PE.c && (this.corruption ??= DE), DE
        } finally {
          XE() || null !== this.corruption || this.applyDespawns(OE, mE)
        }
      }
      applyDespawns(EE, mE) {
        const XE = this.eventView();
        for (let OE = 0; OE < EE;) {
          const EE = XE.getUint32(OE, !0),
            pE = OE + AE.db;
          if ((65535 & EE) === oE.l.EntityDespawned && EE >>> 16 === oE.Kb.BYTES) {
            const EE = oE.Kb.serverId(XE, pE);
            var uE;
            if (this.despawned(EE, oE.Kb.index(XE, pE))) null === (uE = mE.entityRemoved) || void 0 === uE || uE.call(mE, EE)
          }
          OE = pE + (0, AE.Ce)(EE >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(EE, mE, XE) {
        const {
          len: uE,
          net: OE,
          netOffsets: pE
        } = EE;
        let lE = this.eventView(),
          UE = 0;
        const DE = mE.netBatch;
        for (let hE = 0; hE < uE;) {
          const EE = lE.getUint32(hE, !0),
            jE = 65535 & EE,
            zE = EE >>> 16,
            QE = hE + AE.db,
            sE = UE < OE.length && pE[UE] === hE;
          if (sE && null !== DE && void 0 !== DE && DE.joins(OE[UE])) {
            const EE = UE;
            let qE = QE + (0, AE.Ce)(zE);
            for (UE++; qE < uE && UE < OE.length && pE[UE] === qE && DE.joins(OE[UE]);) qE += AE.db + (0, AE.Ce)(lE.getUint32(qE, !0) >>> 16), UE++;
            const CE = UE;
            if (DE.run((() => {
                for (let uE = EE; uE < CE && !XE(); uE++) mE.netEvent(OE[uE])
              })), XE()) return !1;
            lE = this.eventView(), hE = qE;
            continue
          }
          let RE = !1;
          if (sE) mE.netEvent(OE[UE]), UE++, RE = !0;
          else if (jE === AE.eb.LocalPlayerBound) {
            var qE;
            if (zE !== AE.Wb) throw iE(jE, hE, zE);
            null === (qE = mE.localPlayerBound) || void 0 === qE || qE.call(mE, lE.getInt32(QE, !0)), RE = !0
          } else if (jE === AE.eb.LocalHurt) {
            var CE;
            if (zE !== AE.Tb) throw iE(jE, hE, zE);
            null === (CE = mE.localHurt) || void 0 === CE || CE.call(mE, lE.getInt32(QE, !0), lE.getFloat32(QE + 4, !0), lE.getUint32(QE + 8, !0)), RE = !0
          } else if (jE === AE.eb.AttackHit) {
            var IE;
            if (zE !== AE.l) throw iE(jE, hE, zE);
            const EE = lE.getFloat32(QE, !0),
              XE = lE.getFloat32(QE + 4, !0),
              uE = lE.getFloat32(QE + 8, !0),
              OE = lE.getUint32(QE + 12, !0);
            null === (IE = mE.attackHit) || void 0 === IE || IE.call(mE, EE, XE, uE, 0 !== (OE & AE.w.Crit), 0 !== (OE & AE.w.HitSelf))
          } else if (jE === AE.eb.PhysicsType) {
            var cE;
            if (zE !== AE.vc) throw iE(jE, hE, zE);
            null === (cE = mE.physicsType) || void 0 === cE || cE.call(mE, lE.getUint32(QE, !0), lE.getInt32(QE + 4, !0)), RE = !0
          } else if (jE === AE.eb.VehicleEffect) {
            var LE;
            const EE = SE(lE, QE, zE);
            if (null === EE) throw iE(jE, hE, zE);
            null === (LE = mE.vehicleEffect) || void 0 === LE || LE.call(mE, EE.op, EE.name, EE.icon, EE.level, EE.durationMs), RE = !0
          } else if (jE === AE.eb.ZoomChanged) {
            var ME;
            if (zE !== AE.me) throw iE(jE, hE, zE);
            null === (ME = mE.zoomChanged) || void 0 === ME || ME.call(mE, lE.getFloat32(QE, !0), lE.getUint8(QE + 4)), RE = !0
          } else if (jE === AE.eb.ZoomDisabled) {
            var eE;
            if (0 !== zE) throw iE(jE, hE, zE);
            null === (eE = mE.zoomDisabled) || void 0 === eE || eE.call(mE), RE = !0
          } else if (jE === AE.eb.BhopDisabled) {
            var PE;
            if (0 !== zE) throw iE(jE, hE, zE);
            null === (PE = mE.bhopDisabled) || void 0 === PE || PE.call(mE), RE = !0
          } else if (jE === AE.eb.GameCamera) {
            var JE;
            null === (JE = mE.gameCamera) || void 0 === JE || JE.call(mE, new Uint8Array(lE.buffer, lE.byteOffset + QE, zE).slice()), RE = !0
          } else if (jE === oE.l.ChunkSlot || jE === oE.l.EntityInfoChanged);
          else if (jE >= TE && jE <= yE) {
            if (this.audio && !this.audio.onAudioEvent(jE, lE, QE, zE)) throw iE(jE, hE, zE)
          } else if (jE >= bE && jE <= HE) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(jE, lE, QE, zE)) throw iE(jE, hE, zE);
              RE = !0
            }
          } else if (jE >= oE.td && jE <= oE.xd && jE !== AE.eb.EnvLighting) {
            if (!(0, oE.ne)(jE, lE, QE, zE, mE)) throw iE(jE, hE, zE);
            RE = !0
          }
          if (RE) {
            if (XE()) return !1;
            lE = this.eventView()
          }
          hE = QE + (0, AE.Ce)(zE)
        }
        return !XE()
      }
      applyListener() {
        var EE;
        if (!this.audio) return;
        const mE = oE.s.audioViewPtr(this.apiView, 0),
          XE = this.memory().buffer;
        let uE = this.audioView;
        (null === (EE = uE) || void 0 === EE ? void 0 : EE.buffer) === XE && uE.byteOffset === mE || (uE = (0, PE.d)(XE, mE, oE.w.BYTES, 8, "the audio view"), this.audioView = uE), uE && this.audio.applyListener(uE)
      }
      indexOf(EE) {
        return this.indexById.get("number" === typeof EE ? EE : +EE)
      }
      isLocal(EE) {
        return EE !== oE.fd && EE === oE.s.localId(this.apiView, 0)
      }
      Fy(EE) {
        const mE = [0, 0, 0];
        return this.readPosition("number" === typeof EE ? EE : +EE, mE) ? mE : null
      }
      readPosition(EE, mE) {
        const XE = this.apiView;
        if (void 0 !== this.indexById.get(EE) && this.isLocal(EE)) {
          for (let EE = 0; EE < 3; EE++) mE[EE] = oE.s.localPos(XE, 0, EE);
          return !0
        }
        return this.readDrawnPosition(EE, mE)
      }
      readDrawnPosition(EE, mE) {
        const XE = this.apiView,
          uE = this.indexById.get(EE);
        if (void 0 === uE || uE >= this.renderCapacity) return mE[0] = mE[1] = mE[2] = NaN, !1;
        const OE = uE * JE;
        for (let pE = 0; pE < 3; pE++) mE[pE] = this.render[OE + pE] + oE.s.origin(XE, 0, pE);
        return !0
      }
      checkValid(EE) {
        return void 0 !== this.indexOf(EE)
      }
      isAlive(EE) {
        const mE = this.indexOf(EE);
        if (void 0 === mE) return null;
        if (this.ensureViews(), mE >= this.renderCapacity) return null;
        const XE = this.vis[mE];
        return 0 === XE ? null : 0 !== (XE & oE.me.Alive)
      }
      getEntityType(EE) {
        const mE = this.indexOf(EE);
        return void 0 === mE ? this.isLocal("number" === typeof EE ? EE : +EE) ? "Player" : null : zE(this.kinds[mE])
      }
      spawned(EE, mE, XE) {
        if (mE >= 1048576) throw new PE.c(`entity ${EE} spawned at index ${mE}`);
        this.ensureIndex(mE), this.serverIds[mE] === EE && null !== this.idStr[mE] || (this.idStr[mE] = String(EE)), this.serverIds[mE] = EE, this.kinds[mE] = XE, this.indexById.set(EE, mE)
      }
      despawned(EE, mE) {
        let XE = !1;
        return this.indexById.get(EE) === mE && (this.indexById.delete(EE), XE = !0), mE < this.serverIds.length && this.serverIds[mE] === EE && (this.serverIds[mE] = oE.fd, this.kinds[mE] = 0, this.idStr[mE] = null), XE
      }
      ensureIndex(EE) {
        const mE = this.serverIds.length;
        if (EE < mE) return;
        let XE = 2 * mE;
        for (; XE <= EE;) XE *= 2;
        const uE = new Int32Array(XE).fill(oE.fd);
        uE.set(this.serverIds), this.serverIds = uE;
        const OE = new Uint16Array(XE);
        OE.set(this.kinds), this.kinds = OE;
        for (let pE = mE; pE < XE; pE++) this.idStr.push(null)
      }
      eventView() {
        const EE = this.memory().buffer;
        return EE !== this.eventsBuffer && (this.eventsBuffer = EE, this.events = new DataView(EE, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const EE = this.memory().buffer;
        this.buffer = EE, this.viewPtr < 0 && (this.viewPtr = this.core.B_()), this.view = new DataView(EE, this.viewPtr, oE.s.BYTES), this.rereadDirectory()
      }
    }

    function jE(EE) {
      return EE >>> oE.d === oE.o.Item
    }

    function zE(EE) {
      var mE, XE;
      const uE = EE & oE.e;
      switch (EE >>> oE.d) {
        case oE.o.Lifeform:
          return null !== (mE = cE.g[uE]) && void 0 !== mE ? mE : null;
        case oE.o.Throwable:
          return null !== (XE = eE[uE]) && void 0 !== XE ? XE : null;
        case oE.o.Mesh:
          return "Mesh";
        case oE.o.Audio:
          return "AudioEntity";
        case oE.o.Item:
          return "Item";
        default:
          return null
      }
    }
    const QE = new TextDecoder;

    function SE(EE, mE, XE) {
      if (XE < AE.Rd.HEAD_BYTES) return null;
      const uE = EE.getUint32(mE, !0),
        OE = EE.getUint32(mE + 20, !0),
        pE = EE.getUint32(mE + 24, !0),
        lE = AE.Rd.HEAD_BYTES + (0, AE.Ce)(OE);
      if (uE !== AE.Rd.UPDATE && uE !== AE.Rd.REMOVE || OE > XE || lE + pE > XE) return null;
      const UE = (XE, uE) => QE.decode(new Uint8Array(EE.buffer, EE.byteOffset + mE + XE, uE)),
        DE = EE.getFloat64(mE + 12, !0);
      return {
        op: uE,
        level: EE.getFloat64(mE + 4, !0),
        durationMs: Number.isNaN(DE) ? null : DE,
        name: UE(AE.Rd.HEAD_BYTES, OE),
        icon: UE(lE, pE)
      }
    }

    function iE(EE, mE, XE) {
      return new PE.c(`event ${EE} at ${mE} of ${XE} bytes`)
    }
    var sE = XE(42235),
      RE = XE(441);
    var BE = XE(5845),
      fE = XE(42084),
      KE = XE(2647),
      gE = XE(12553),
      WE = XE(43883),
      xE = XE(2595),
      NE = XE(41986);
    const FE = ["linear", "easeIn", "easeOut", "easeInOut"],
      wE = ["feet", "eye"],
      GE = ["movement", "camera", "cursor"],
      vE = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud", "switchSeq"];

    function nE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (EE === mE || Number.isNaN(EE) && Number.isNaN(mE)) return !0;
      if ("object" !== typeof EE || "object" !== typeof mE || null === EE || null === mE || Array.isArray(EE) !== Array.isArray(mE)) return !1;
      const uE = EE,
        OE = mE;
      for (const pE of new Set([...Object.keys(uE), ...Object.keys(OE)]))
        if (!XE.includes(pE) && !nE(uE[pE], OE[pE])) return !1;
      return !0
    }
    const VE = 1e4,
      YE = 10,
      kE = 120,
      rE = 128,
      ZE = 5e3,
      dE = 1e4,
      aE = 5e3,
      tE = 200,
      Em = 333,
      mm = 180,
      Xm = 64,
      um = 6e5,
      Om = 64,
      pm = 128,
      lm = 360,
      Um = 90,
      Dm = 1e6,
      qm = 1e-6,
      Cm = -1,
      Im = 2,
      cm = "#000000";
    var Lm = XE(42286);

    function Mm(EE, mE, XE, uE) {
      if (!(uE > 0)) return mE;
      const OE = mE > EE ? Math.min(mE, EE + XE / uE) : Math.max(mE, EE - XE / uE);
      return Math.abs(mE - OE) < 1e-9 ? mE : OE
    }
    class em {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.uG = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: cm,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(EE) {
        !this.isGoingOut() && this.sinceTurnMs < Em ? this.waiting = {
          turn: "out",
          transition: EE
        } : (this.waiting = null, this.startOut(EE))
      }
      fadeIn(EE) {
        this.isGoingOut() ? this.sinceTurnMs < Em ? this.waiting = {
          turn: "in",
          minMs: EE
        } : (this.waiting = null, this.startIn(EE)) : this.waiting = null
      }
      advance(EE) {
        const mE = this.waiting;
        if (null === mE) return this.step(EE);
        const XE = Em - this.sinceTurnMs;
        if (XE > EE) return this.step(EE);
        const uE = this.step(XE);
        return this.waiting = null, "out" === mE.turn ? this.startOut(mE.transition) : this.startIn(mE.minMs), this.step(EE - XE) || uE
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(EE) {
        ("in" === this.phase || null === this.phase && this.clearMs < Em) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = EE.colour), this.outMs = EE.outMs, this.holdMs = EE.holdMs, this.inMs = EE.inMs
      }
      startIn(EE) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(EE, this.inMs)
      }
      step(EE) {
        const mE = this.screen;
        this.sinceTurnMs += EE, null === this.phase && (this.clearMs += EE);
        let XE = !1,
          uE = EE;
        if ("out" === this.phase) {
          const OE = (1 - mE.alpha) * this.outMs;
          if (mE.alpha = Mm(mE.alpha, 1, EE, this.outMs), mE.alpha < 1) return !1;
          this.phase = "hold", this.uG = 0, uE = Math.max(0, EE - OE), XE = !0
        }
        let OE = EE;
        if ("hold" === this.phase) {
          this.uG += uE;
          const EE = Math.min(this.uG - this.holdMs, this.sinceTurnMs - Em);
          if (EE < 0 || XE) return XE;
          this.phase = "in", this.sinceTurnMs = EE, OE = EE
        }
        return "in" === this.phase && (mE.alpha = Mm(mE.alpha, 0, OE, this.inMs), mE.alpha <= 0 && (this.phase = null, this.clearMs = 0)), XE
      }
    }
    const Am = {
      Gw: 0,
      mG: 0
    };

    function Pm(EE, mE) {
      return mE[0] = EE[0], mE[1] = EE[1], mE[2] = EE[2], mE
    }

    function om(EE, mE) {
      return Pm(EE.position, mE.position), mE.heading = EE.heading, mE.pitch = EE.pitch, mE.fov = EE.fov, mE
    }

    function Jm(EE, mE) {
      return Array.isArray(EE) && EE.length === mE && EE.every(Number.isFinite)
    }

    function Tm(EE) {
      return Jm(EE.position, 3) && Number.isFinite(EE.heading) && Number.isFinite(EE.pitch) && Number.isFinite(EE.fov)
    }
    const ym = FE,
      bm = GE,
      Hm = wE;

    function hm(EE, mE, XE, uE) {
      return Number.isFinite(EE) ? Math.min(XE, Math.max(mE, EE)) : uE
    }

    function jm(EE, mE, XE) {
      return void 0 !== EE && Number.isFinite(EE) ? Math.min(XE, Math.max(mE, EE)) : void 0
    }

    function zm(EE) {
      const mE = Dm;
      return [Math.min(mE, Math.max(-mE, EE[0])), Math.min(mE, Math.max(-mE, EE[1])), Math.min(mE, Math.max(-mE, EE[2]))]
    }

    function Qm(EE) {
      return "string" === typeof EE ? EE : Jm(EE, 3) ? zm(EE) : void 0
    }
    const Sm = new RegExp("^-[1-9][0-9]*$");

    function im(EE) {
      return "string" === typeof EE && Sm.test(EE)
    }

    function sm(EE) {
      const mE = [];
      if (!Array.isArray(EE)) return mE;
      for (const XE of EE.slice(0, Om)) {
        const EE = Qm(XE);
        void 0 === EE || "string" === typeof EE && !im(EE) || mE.push(EE)
      }
      return mE
    }

    function Rm(EE) {
      if (!Jm(EE, 3)) return;
      const mE = Math.max(Math.abs(EE[0]), Math.abs(EE[1]), Math.abs(EE[2])),
        XE = Math.hypot(EE[0] / mE, EE[1] / mE, EE[2] / mE);
      return 0 === mE || mE * XE < qm ? void 0 : [EE[0] / mE / XE, EE[1] / mE / XE, EE[2] / mE / XE]
    }

    function Bm(EE) {
      if (void 0 !== EE) return "string" === typeof EE ? ym.includes(EE) ? EE : void 0 : Jm(EE, 4) ? [hm(EE[0], 0, 1, 0), hm(EE[1], Cm, Im, 0), hm(EE[2], 0, 1, 1), hm(EE[3], Cm, Im, 1)] : "linear"
    }

    function fm(EE) {
      if (EE) return {
        maxYaw: hm(EE.maxYaw, 0, mm, 0),
        maxPitch: hm(EE.maxPitch, 0, mm, 0),
        returnMs: jm(EE.returnMs, 0, dE)
      }
    }
    const Km = new RegExp("^#[0-9a-fA-F]{6}$");

    function gm(EE) {
      var mE;
      if ("object" !== typeof EE || null === EE) return;
      const XE = aE,
        uE = tE;
      return {
        colour: "string" === typeof EE.colour && Km.test(EE.colour) ? EE.colour : cm,
        outMs: hm(EE.outMs, uE, XE, uE),
        holdMs: hm(null !== (mE = EE.holdMs) && void 0 !== mE ? mE : 0, 0, XE, 0),
        inMs: hm(EE.inMs, uE, XE, uE)
      }
    }

    function Wm(EE) {
      return !0 === EE || void 0
    }

    function xm(EE) {
      if ("object" !== typeof EE || null === EE) return !1;
      const mE = EE.lookAt;
      return Number.isFinite(EE.timeMs) && Jm(EE.position, 3) && (void 0 === mE || "string" === typeof mE || Jm(mE, 3))
    }

    function Nm(EE) {
      return {
        ...EE,
        timeMs: hm(EE.timeMs, 0, um, 0),
        position: zm(EE.position),
        lookAt: Qm(EE.lookAt),
        lookDirection: Rm(EE.lookDirection),
        fov: jm(EE.fov, YE, kE),
        easing: Bm(EE.easing)
      }
    }

    function Fm(EE) {
      const mE = [];
      if (!Array.isArray(EE)) return mE;
      for (const XE of EE.slice(0, Xm)) {
        if (!xm(XE)) continue;
        const EE = Nm(XE);
        (0 === mE.length || EE.timeMs > mE[mE.length - 1].timeMs) && mE.push(EE)
      }
      return mE
    }
    var wm = XE(42288),
      Gm = XE(41793);

    function nm(EE, mE) {
      for (let XE = 0; XE < mE.length; XE++) mE[XE] = EE[XE]
    }

    function Vm(EE, mE) {
      var XE;
      return null !== (XE = EE.fov) && void 0 !== XE ? XE : mE.getDefaultFov()
    }

    function Ym(EE, mE, XE, uE, OE) {
      const pE = 2 / uE,
        lE = Math.exp(-pE * OE);
      for (let UE = 0; UE < EE.length; UE++) {
        const uE = EE[UE] - XE[UE],
          DE = (mE[UE] + pE * uE) * OE;
        EE[UE] = XE[UE] + (uE + DE) * lE, mE[UE] = (mE[UE] - pE * DE) * lE
      }
    }
    class km {
      constructor(EE, mE, XE, uE) {
        var OE, pE, lE, UE, DE;
        this.settings = EE, this.NI = mE, this.targets = XE, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.sK = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, NE.u)((0, xE.k)(null !== (OE = EE.viewHeading) && void 0 !== OE ? OE : 0)),
          pitch: (0, NE.k)((0, xE.k)(null !== (pE = EE.viewElevation) && void 0 !== pE ? pE : 45))
        }, this.closestDistance = null !== (lE = EE.closestDistance) && void 0 !== lE ? lE : Math.min(6, null !== (UE = EE.furthestDistance) && void 0 !== UE ? UE : 1 / 0), this.furthestDistance = null !== (DE = EE.furthestDistance) && void 0 !== DE ? DE : Math.max(64, this.closestDistance);
        const qE = (0, NE.h)(this.base.heading, this.base.pitch, this.forward),
          CE = uE.position,
          IE = this.closestDistance;
        this.goal = [CE[0] + qE[0] * IE, CE[1] + qE[1] * IE, CE[2] + qE[2] * IE, IE, this.base.heading, this.base.pitch]
      }
      update(EE, mE, XE) {
        var uE, OE;
        this.placeGoal(null !== (uE = this.settings.fov) && void 0 !== uE ? uE : this.NI.getBaseFov()), this.goal[4] = (0, NE.B)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const pE = null !== (OE = this.settings.smoothMs) && void 0 !== OE ? OE : 400;
        !this.started || pE < 1 ? (nm(this.goal, this.smoothed), this.sK.fill(0), this.started = !0) : Ym(this.smoothed, this.sK, this.goal, pE, EE), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, NE.k)(this.smoothed[5]), mE.apply(this.angles, XE);
        const lE = (0, NE.h)(XE.heading, XE.pitch, this.forward);
        for (let UE = 0; UE < 3; UE++) XE.position[UE] = this.smoothed[UE] - lE[UE] * this.smoothed[3];
        XE.fov = Vm(this.settings, this.NI)
      }
      continueFrom(EE) {
        EE instanceof km && (nm(EE.goal, this.goal), nm(EE.smoothed, this.smoothed), nm(EE.sK, this.sK), this.framedTargets = EE.framedTargets, this.started = EE.started)
      }
      reset() {
        this.sK.fill(0), this.started = !1
      }
      placeGoal(EE) {
        var mE;
        let XE = 0;
        for (const qE of this.settings.targets) {
          const EE = this.targets.currentAimPoint(qE);
          EE && Pm(EE, this.pointAt(XE++))
        }
        if (XE > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const EE = this.targets.aimPoint(this.NI.localPlayerId);
          EE && Pm(EE, this.pointAt(XE++))
        }
        const uE = this.goal;
        if (0 === XE) return void(uE[3] = this.withinDistances(uE[3]));
        for (let qE = 0; qE < 3; qE++) {
          let EE = 1 / 0,
            mE = -1 / 0;
          for (let uE = 0; uE < XE; uE++) EE = Math.min(EE, this.points[uE][qE]), mE = Math.max(mE, this.points[uE][qE]);
          uE[qE] = (EE + mE) / 2
        }
        let OE = 0;
        for (let qE = 0; qE < XE; qE++) {
          const EE = this.points[qE];
          OE = Math.max(OE, Math.hypot(EE[0] - uE[0], EE[1] - uE[1], EE[2] - uE[2]))
        }
        const pE = Math.tan((0, xE.k)(EE) / 2),
          lE = Math.atan(pE * (!0 === this.settings.letterbox ? Gm.c : 1)),
          UE = Math.atan(pE * this.NI.getAspectRatio()),
          DE = (OE + (null !== (mE = this.settings.padding) && void 0 !== mE ? mE : 2)) / Math.sin(Math.min(lE, UE));
        uE[3] = this.withinDistances(DE)
      }
      withinDistances(EE) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, EE))
      }
      pointAt(EE) {
        return EE === this.points.length && this.points.push([0, 0, 0]), this.points[EE]
      }
    }
    class rm {
      constructor(EE) {
        this.limits = EE, this.yawOffset = 0, this.pitchOffset = 0, this.fN = 0, this.pointedAt = null
      }
      continueFrom(EE) {
        this.limits && (this.yawOffset = EE.yawOffset, this.pitchOffset = EE.pitchOffset, this.fN = EE.fN)
      }
      update(EE, mE) {
        const XE = this.limits;
        if (!XE) return;
        const uE = Number.isFinite(mE.Gw) ? mE.Gw : 0,
          OE = Number.isFinite(mE.mG) ? mE.mG : 0;
        if (mE.pointedAt) this.fN = 0, this.pointedAt = {
          heading: mE.pointedAt.heading,
          pitch: mE.pointedAt.pitch
        };
        else if (0 !== uE || 0 !== OE) this.fN = 0, this.yawOffset += uE, this.pitchOffset += OE;
        else {
          const mE = Math.max(0, this.fN + EE - 200) - Math.max(0, this.fN - 200);
          if (this.fN += EE, void 0 !== XE.returnMs && mE > 0) {
            const EE = XE.returnMs > 0 ? Math.exp(-3 * mE / XE.returnMs) : 0;
            this.yawOffset *= EE, this.pitchOffset *= EE
          }
        }
        this.clampOffsets(XE)
      }
      clampOffsets(EE) {
        if (EE.maxYaw >= 180) this.yawOffset = (0, NE.y)(0, this.yawOffset);
        else {
          const mE = (0, xE.k)(EE.maxYaw);
          this.yawOffset = Math.max(-mE, Math.min(mE, this.yawOffset))
        }
        const mE = (0, xE.k)(EE.maxPitch);
        this.pitchOffset = Math.max(-mE, Math.min(mE, this.pitchOffset))
      }
      apply(EE, mE) {
        this.pointedAt && this.limits && (this.yawOffset = (0, NE.y)(EE.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - EE.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const XE = (0, NE.k)(EE.pitch + this.pitchOffset);
        this.pitchOffset = XE - EE.pitch, mE.heading = (0, NE.u)(EE.heading + this.yawOffset), mE.pitch = XE
      }
      unapply(EE, mE) {
        mE.heading = (0, NE.u)(EE.heading - this.yawOffset), mE.pitch = (0, NE.k)(EE.pitch - this.pitchOffset)
      }
    }
    const Zm = 1e-6;

    function dm(EE) {
      return Math.sqrt(EE[0] * EE[0] + EE[1] * EE[1] + EE[2] * EE[2])
    }

    function am(EE, mE, XE, uE, OE) {
      const pE = OE * OE,
        lE = pE * OE;
      return (2 * lE - 3 * pE + 1) * EE + (lE - 2 * pE + OE) * mE + (-2 * lE + 3 * pE) * XE + (lE - pE) * uE
    }

    function tm(EE, mE, XE, uE, OE) {
      const pE = OE * OE;
      return (6 * pE - 6 * OE) * EE + (3 * pE - 4 * OE + 1) * mE + (-6 * pE + 6 * OE) * XE + (3 * pE - 2 * OE) * uE
    }

    function EX(EE, mE) {
      const XE = mE[0] - EE[0],
        uE = mE[1] - EE[1],
        OE = mE[2] - EE[2];
      return Math.sqrt(XE * XE + uE * uE + OE * OE)
    }

    function mX(EE, mE, XE, uE, OE, pE) {
      for (let lE = 0; lE < 3; lE++) pE[lE] = OE ? EE[lE] * uE : XE[lE] - mE[lE];
      return OE && function(EE, mE) {
        const XE = dm(EE);
        if (XE > mE) {
          const uE = mE / XE;
          EE[0] *= uE, EE[1] *= uE, EE[2] *= uE
        }
      }(pE, 3 * EX(mE, XE)), pE
    }

    function XX(EE, mE, XE, uE) {
      for (let OE = 0; OE < 3; OE++) uE[OE] = 6 * (mE[OE] - EE[OE]) - 2 * XE[OE];
      if (dm(uE) < Zm)
        for (let OE = 0; OE < 3; OE++) uE[OE] = mE[OE] - EE[OE];
      return uE
    }

    function uX(EE, mE) {
      return [2 * mE[0] - EE[0], 2 * mE[1] - EE[1], 2 * mE[2] - EE[2]]
    }

    function OX(EE, mE, XE, uE, OE, pE, lE) {
      if (!pE && !lE) return 0;
      const UE = pE ? EE : 2 * mE - XE,
        DE = lE ? XE : 2 * mE - EE,
        qE = pE ? uE : OE,
        CE = lE ? OE : uE,
        IE = (mE - UE) / qE,
        cE = (DE - mE) / CE;
      if (IE * cE <= 0) return 0;
      const LE = (DE - UE) / (qE + CE),
        ME = 3 * Math.min(Math.abs(IE), Math.abs(cE));
      return Math.max(-ME, Math.min(ME, LE))
    }

    function pX(EE, mE, XE, uE, OE, pE, lE) {
      const {
        u: UE,
        segmentMs: DE
      } = EE;
      if (!EE.curved) return XE + (uE - XE) * UE;
      return am(XE, OX(mE, XE, uE, EE.beforeMs, DE, pE, !0) * DE, uE, OX(XE, uE, OE, DE, EE.afterMs, !0, lE) * DE, UE)
    }

    function lX(EE) {
      return Math.abs(EE.pitch) >= NE.b
    }
    class UX {
      constructor(EE, mE, XE, uE, OE) {
        this.nodes = EE, this.prevNodes = XE, this.nextNodes = uE, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
          heading: 0,
          pitch: 0
        }, this.fromAngles = {
          heading: 0,
          pitch: 0
        }, this.toAngles = {
          heading: 0,
          pitch: 0
        }, this.afterAngles = {
          heading: 0,
          pitch: 0
        }, this.borrowedAngles = {
          heading: 0,
          pitch: 0
        }, this.tangents = EE.map(((EE, XE) => this.nodeTangent(mE, OE, XE)))
      }
      sample(EE, mE, XE) {
        const {
          index: uE,
          toIndex: OE,
          segmentMs: pE,
          curved: lE
        } = EE, UE = this.fromAngles, DE = this.toAngles, qE = this.nodeAngles(uE, XE.position, mE, UE), CE = this.nodeAngles(OE, XE.position, mE, DE);
        if (pE > 0 && "aim" !== qE && "aim" !== CE && this.liveTangent(EE, UE)) return XE.heading = (0, NE.u)(UE.heading), void(XE.pitch = UE.pitch);
        if ("none" === qE && "none" === CE) return;
        !lE && pE > 0 && ("tangent" === qE && this.liveTangent(EE, UE), "tangent" === CE && this.liveTangent(EE, DE)), "none" === qE ? (0, NE.n)(DE, UE) : "none" === CE && (0, NE.n)(UE, DE);
        const IE = lE && EE.beforeIndex >= 0 && "none" !== this.nodeAngles(EE.beforeIndex, XE.position, mE, this.beforeAngles),
          cE = lE && EE.afterIndex >= 0 && "none" !== this.nodeAngles(EE.afterIndex, XE.position, mE, this.afterAngles),
          LE = (0, NE.B)(UE.heading, DE.heading),
          ME = pX(EE, IE ? (0, NE.B)(UE.heading, this.beforeAngles.heading) : 0, UE.heading, LE, cE ? (0, NE.B)(LE, this.afterAngles.heading) : 0, IE, cE);
        XE.heading = (0, NE.u)(ME), XE.pitch = (0, NE.k)(pX(EE, this.beforeAngles.pitch, UE.pitch, DE.pitch, this.afterAngles.pitch, IE, cE))
      }
      nodeAngles(EE, mE, XE, uE) {
        const OE = this.rawNodeAngles(EE, mE, XE, uE);
        return "none" !== OE && lX(uE) && !this.borrowHeading(this.prevNodes[EE], mE, XE, uE) && this.borrowHeading(this.nextNodes[EE], mE, XE, uE), OE
      }
      borrowHeading(EE, mE, XE, uE) {
        const OE = this.borrowedAngles;
        return !(EE < 0 || "none" === this.rawNodeAngles(EE, mE, XE, OE) || lX(OE)) && (uE.heading = OE.heading, !0)
      }
      rawNodeAngles(EE, mE, XE, uE) {
        const OE = this.nodes[EE].keyframe;
        if (OE.lookDirection) return (0, NE.p)(OE.lookDirection, uE), "aim";
        if (void 0 !== OE.lookAt) {
          const EE = XE(OE.lookAt);
          if (EE) return (0, NE.s)(mE, EE, uE), "aim"
        }
        const pE = this.tangents[EE];
        return pE ? ((0, NE.n)(pE, uE), "tangent") : "none"
      }
      liveTangent(EE, mE) {
        const XE = this.nodes[EE.index].position,
          uE = this.nodes[EE.toIndex].position,
          OE = this.derivative;
        for (let pE = 0; pE < 3; pE++) OE[pE] = tm(XE[pE], EE.fromTangent[pE], uE[pE], EE.toTangent[pE], EE.u);
        return dm(OE) > 1e-9 ? ((0, NE.p)(OE, mE), !0) : !(EX(XE, uE) < Zm) && ((0, NE.p)(XX(XE, uE, EE.u < .5 ? EE.toTangent : EE.fromTangent, OE), mE), !0)
      }
      nodeTangent(EE, mE, XE) {
        var uE;
        const OE = EE[XE];
        if (dm(OE) > 1e-9) return (0, NE.p)(OE, {
          heading: 0,
          pitch: 0
        });
        const pE = null !== (uE = this.restDirectionTo(XE, XE + 1, EE, mE)) && void 0 !== uE ? uE : this.restDirectionTo(XE, XE - 1, EE, mE);
        return pE ? (0, NE.p)(pE, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(EE, mE, XE, uE) {
        const OE = this.nodes[EE],
          pE = this.nodes[mE];
        if (!pE || EX(OE.position, pE.position) < Zm) return null;
        const [lE, UE] = mE > EE ? [OE, pE] : [pE, OE], DE = mX(XE[mE], lE.position, UE.position, UE.timeMs - lE.timeMs, uE, [0, 0, 0]);
        return XX(lE.position, UE.position, DE, [0, 0, 0])
      }
    }

    function DX(EE, mE) {
      const XE = EE.lookDirection || mE.lookDirection ? function(EE, mE) {
        if (!EE || !mE) return EE === mE;
        const XE = dm(EE),
          uE = dm(mE);
        return Math.hypot(EE[0] / XE - mE[0] / uE, EE[1] / XE - mE[1] / uE, EE[2] / XE - mE[2] / uE) < Zm
      }(EE.lookDirection, mE.lookDirection) : (uE = EE.lookAt, OE = mE.lookAt, "object" !== typeof uE || "object" !== typeof OE ? uE === OE : EX(uE, OE) < Zm);
      var uE, OE;
      return EX(EE.position, mE.position) < Zm && EE.fov === mE.fov && XE
    }
    class qX {
      constructor(EE, mE, XE) {
        if (this.smooth = mE, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
            index: 0,
            toIndex: 0,
            u: 0,
            segmentMs: 0,
            curved: !1,
            beforeIndex: -1,
            afterIndex: -1,
            beforeMs: 0,
            afterMs: 0,
            fromTangent: [0, 0, 0],
            toTangent: [0, 0, 0]
          }, 0 === EE.length) throw new Error("A camera path needs at least one keyframe");
        for (let lE = 1; lE < EE.length; lE++)
          if (!(EE[lE].timeMs > EE[lE - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = EE.map((EE => {
          var mE;
          return {
            timeMs: EE.timeMs,
            position: [...EE.position],
            keyframe: EE,
            easing: (0, Lm.q)(null !== (mE = EE.easing) && void 0 !== mE ? mE : "linear")
          }
        }));
        const uE = this.nodes[0],
          OE = this.nodes[this.nodes.length - 1],
          pE = XE && this.nodes.length > 1;
        pE && !DX(uE.keyframe, OE.keyframe) && this.nodes.push({
          ...uE,
          timeMs: OE.timeMs + (OE.timeMs - uE.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = pE ? this.nodes[this.nodes.length - 1].timeMs - uE.timeMs : 0, this.prevNodes = this.nodes.map(((EE, mE) => this.neighbour(mE, -1))), this.nextNodes = this.nodes.map(((EE, mE) => this.neighbour(mE, 1))), this.prevGaps = this.prevNodes.map(((EE, mE) => EE >= 0 ? this.gapMs(mE, -1) : 0)), this.nextGaps = this.nextNodes.map(((EE, mE) => EE >= 0 ? this.gapMs(mE, 1) : 0)), this.velocities = this.nodes.map(((EE, mE) => {
          const XE = this.prevNodes[mE],
            uE = this.nextNodes[mE];
          return function(EE, mE, XE, uE, OE, pE) {
            if (pE[0] = 0, pE[1] = 0, pE[2] = 0, !EE && !XE) return pE;
            const lE = null !== EE && void 0 !== EE ? EE : uX(null !== XE && void 0 !== XE ? XE : mE, mE),
              UE = null !== XE && void 0 !== XE ? XE : uX(null !== EE && void 0 !== EE ? EE : mE, mE),
              DE = EE ? uE : OE,
              qE = XE ? OE : uE,
              CE = EX(lE, mE),
              IE = EX(mE, UE);
            if (CE < Zm || IE < Zm) return pE;
            const cE = Math.sqrt(CE),
              LE = Math.sqrt(IE),
              ME = (cE + LE) / (DE + qE);
            for (let eE = 0; eE < 3; eE++) {
              const EE = (mE[eE] - lE[eE]) / cE - (UE[eE] - lE[eE]) / (cE + LE) + (UE[eE] - mE[eE]) / LE;
              pE[eE] = EE * ME
            }
            return pE
          }(XE >= 0 ? this.nodes[XE].position : null, EE.position, uE >= 0 ? this.nodes[uE].position : null, this.prevGaps[mE], this.nextGaps[mE], [0, 0, 0])
        })), this.aim = new UX(this.nodes, this.velocities, this.prevNodes, this.nextNodes, mE)
      }
      sample(EE, mE, XE, uE) {
        const OE = this.findSegment(this.pathTime(EE));
        this.samplePosition(OE, uE.position), this.aim.sample(OE, mE, uE);
        const {
          beforeIndex: pE,
          afterIndex: lE
        } = OE;
        uE.fov = pX(OE, pE >= 0 ? this.fovAt(pE, XE) : 0, this.fovAt(OE.index, XE), this.fovAt(OE.toIndex, XE), lE >= 0 ? this.fovAt(lE, XE) : 0, pE >= 0, lE >= 0)
      }
      pathTime(EE) {
        const mE = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || EE <= mE) return EE;
        const XE = EE - mE;
        return mE + XE - this.loopMs * Math.floor(XE / this.loopMs)
      }
      findSegment(EE) {
        const mE = this.nodes,
          XE = this.segment;
        let uE = XE.index;
        for (EE < mE[uE].timeMs && (uE = 0); uE < mE.length - 2 && mE[uE + 1].timeMs <= EE;) uE++;
        const OE = Math.min(uE + 1, mE.length - 1),
          pE = mE[OE].timeMs - mE[uE].timeMs;
        return XE.index = uE, XE.toIndex = OE, XE.segmentMs = pE, XE.u = pE > 0 ? (0, Lm.o)((EE - mE[uE].timeMs) / pE, mE[uE].easing) : 1, XE.curved = this.smooth && pE > 0, XE.beforeIndex = this.prevNodes[uE], XE.afterIndex = this.nextNodes[OE], XE.beforeMs = this.prevGaps[uE], XE.afterMs = this.nextGaps[OE], XE
      }
      samplePosition(EE, mE) {
        const {
          fromTangent: XE,
          toTangent: uE,
          curved: OE
        } = EE, pE = this.nodes[EE.index].position, lE = this.nodes[EE.toIndex].position;
        mX(this.velocities[EE.index], pE, lE, EE.segmentMs, OE, XE), mX(this.velocities[EE.toIndex], pE, lE, EE.segmentMs, OE, uE);
        const UE = EE.u;
        for (let DE = 0; DE < 3; DE++) mE[DE] = OE ? am(pE[DE], XE[DE], lE[DE], uE[DE], UE) : pE[DE] + (lE[DE] - pE[DE]) * UE
      }
      fovAt(EE, mE) {
        var XE;
        return null !== (XE = this.nodes[EE].keyframe.fov) && void 0 !== XE ? XE : mE
      }
      neighbour(EE, mE) {
        const XE = this.nodes.length - 1,
          uE = EE + mE;
        return uE >= 0 && uE <= XE ? uE : this.loopMs <= 0 || XE < 2 ? -1 : uE < 0 ? XE - 1 : 1
      }
      gapMs(EE, mE) {
        const XE = this.nodes.length - 1;
        if (1 === mE) {
          const mE = EE === XE ? 0 : EE;
          return this.nodes[mE + 1].timeMs - this.nodes[mE].timeMs
        }
        const uE = 0 === EE ? XE : EE;
        return this.nodes[uE].timeMs - this.nodes[uE - 1].timeMs
      }
    }

    function CX(EE, mE, XE) {
      return null !== XE && Number.isFinite(XE) ? (EE.set(mE, XE), XE) : EE.get(mE)
    }
    class IX {
      constructor(EE) {
        this.NI = EE, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = mE => EE.getEntityPosition(mE), this.readAimPoint = mE => EE.getEntityAimPoint(mE)
      }
      aimPoint(EE) {
        return "string" !== typeof EE ? Jm(EE, 3) ? EE : null : this.resolve(EE, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(EE) {
        const mE = "string" === typeof EE ? this.NI.getEntityAimPoint(EE) : EE;
        return mE && Jm(mE, 3) ? mE : null
      }
      feetPosition(EE) {
        return this.resolve(EE, this.readFeet, this.lastFeet)
      }
      heading(EE) {
        const mE = CX(this.lastHeadings, EE, this.NI.getEntityHeading(EE));
        return void 0 !== mE ? mE : EE === this.NI.localPlayerId ? 0 : this.heading(this.NI.localPlayerId)
      }
      pitch(EE) {
        var mE;
        return null !== (mE = CX(this.lastPitches, EE, this.NI.getEntityPitch(EE))) && void 0 !== mE ? mE : 0
      }
      lookHeading(EE) {
        var mE;
        return null !== (mE = CX(this.lastLookHeadings, EE, this.NI.getEntityLookHeading(EE))) && void 0 !== mE ? mE : this.heading(EE)
      }
      resolve(EE, mE, XE) {
        const uE = mE(EE);
        let OE = XE.get(EE);
        return uE && Jm(uE, 3) ? (OE || (OE = [0, 0, 0], XE.set(EE, OE)), OE[0] = uE[0], OE[1] = uE[1], OE[2] = uE[2], OE) : OE || (EE === this.NI.localPlayerId ? null : this.resolve(this.NI.localPlayerId, mE, XE))
      }
    }
    const cX = 20 * Math.PI / 180,
      LX = Math.cos(cX);
    class MX {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(EE, mE, XE, uE) {
        this.advance(uE);
        const OE = this.slice;
        EE < mE && (EE < this.nearest[OE] || !this.holdsAlong(OE, XE)) && (this.nearest[OE] = EE, this.nearestDir.set(XE, 3 * OE));
        let pE = Math.min(EE, mE);
        for (let DE = 0; DE < 8; DE++) this.nearest[DE] < pE && this.holdsAlong(DE, XE) && (pE = this.nearest[DE]);
        const lE = this.distance,
          UE = lE < 0 || pE <= lE ? pE : pE + (lE - pE) * Math.exp(-uE / 150);
        return mE - UE < .001 ? (this.reset(), mE) : (this.distance = UE, UE)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      KmE(EE) {
        this.distance = EE.distance, this.nearest.set(EE.nearest), this.nearestDir.set(EE.nearestDir), this.slice = EE.slice, this.sliceLeftMs = EE.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(EE, mE) {
        const XE = 3 * EE;
        return mE[0] * this.nearestDir[XE] + mE[1] * this.nearestDir[XE + 1] + mE[2] * this.nearestDir[XE + 2] >= LX
      }
      advance(EE) {
        if (EE >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= EE; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function eX(EE) {
      return {
        heading: EE.heading,
        pitch: EE.pitch
      }
    }

    function AX(EE, mE) {
      Number.isFinite(EE.heading) && Number.isFinite(EE.pitch) || (0, NE.n)(mE, EE)
    }

    function PX(EE, mE, XE, uE, OE) {
      if (mE) return void(0, NE.p)(mE, OE);
      const pE = uE.aimPoint(XE);
      pE && (0, NE.s)(EE, pE, OE)
    }
    class oX {
      constructor(EE, mE, XE, uE) {
        this.settings = EE, this.NI = mE, this.targets = XE, this.base = void 0, this.base = eX(uE)
      }
      update(EE, mE, XE) {
        var uE;
        const OE = this.settings;
        Pm(OE.position, XE.position), PX(OE.position, OE.lookDirection, null !== (uE = OE.lookAt) && void 0 !== uE ? uE : this.NI.localPlayerId, this.targets, this.base), mE.apply(this.base, XE), XE.fov = Vm(OE, this.NI)
      }
      continueFrom(EE) {
        EE instanceof oX && (0, NE.n)(EE.base, this.base)
      }
      reset(EE) {
        AX(this.base, EE)
      }
    }
    class JX {
      constructor(EE, mE, XE, uE) {
        this.settings = EE, this.NI = mE, this.targets = XE, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.sK = [0, 0, 0], this.started = !1, this.pull = new MX, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new wm.c, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = eX(uE), this.goal = [...uE.position]
      }
      update(EE, mE, XE, uE) {
        var OE, pE;
        const lE = this.settings,
          UE = null !== (OE = lE.target) && void 0 !== OE ? OE : this.NI.localPlayerId,
          DE = this.targets.feetPosition(UE),
          qE = "eye" === lE.anchor,
          CE = qE && !lE.lookDirection && void 0 === lE.lookAt;
        this.drag.update(uE);
        let IE = !1;
        var cE, LE;
        DE && (IE = this.foundFeet && EX(this.lastFeet, DE) > 32 + .1 * EE, Pm(DE, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (cE = qE ? this.targets.aimPoint(UE) : null) && void 0 !== cE ? cE : DE, UE), CE || this.drag.orbit(this.goal, null !== (LE = this.targets.aimPoint(UE)) && void 0 !== LE ? LE : DE));
        const ME = null !== (pE = lE.smoothMs) && void 0 !== pE ? pE : 0;
        !this.started || ME < 1 || IE ? (Pm(this.goal, this.smoothed), this.sK.fill(0), this.started = !0) : Ym(this.smoothed, this.sK, this.goal, ME, EE), IE && this.pull.reset(), Pm(this.smoothed, XE.position);
        const eE = !0 === lE.avoidTerrain ? this.pullIn(UE, EE, XE) : 1;
        let AE = this.goal;
        if ("target" === lE.offsetSpace) AE = XE.position;
        else if (eE < 1) {
          AE = this.aimOrigin;
          for (let EE = 0; EE < 3; EE++) AE[EE] = XE.position[EE] + (this.goal[EE] - this.smoothed[EE]) * eE
        }
        if (CE) {
          const mE = this.targets.lookHeading(UE),
            XE = this.targets.pitch(UE),
            uE = 1 - Math.exp(-EE / 50),
            OE = (0, NE.u)(this.eyeHeading + (0, NE.y)(this.eyeHeading, mE) * uE),
            pE = this.eyePitch + (XE - this.eyePitch) * uE,
            lE = UE !== this.NI.localPlayerId && Number.isFinite(OE) && Number.isFinite(pE) && !IE;
          this.eyeHeading = lE ? OE : (0, NE.u)(mE), this.eyePitch = lE ? pE : XE, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var PE;
          this.eyeHeading = NaN, this.eyePitch = NaN, PX(AE, lE.lookDirection, null !== (PE = lE.lookAt) && void 0 !== PE ? PE : UE, this.targets, this.base)
        }
        mE.apply(CE && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, XE), XE.fov = Vm(lE, this.NI)
      }
      continueFrom(EE) {
        EE instanceof JX && nE(EE.settings.target, this.settings.target) && ((0, NE.n)(EE.base, this.base), Pm(EE.goal, this.goal), Pm(EE.lastFeet, this.lastFeet), this.foundFeet = EE.foundFeet, Pm(EE.smoothed, this.smoothed), Pm(EE.sK, this.sK), this.started = EE.started, this.eyeHeading = EE.eyeHeading, this.eyePitch = EE.eyePitch, EE.settings.anchor === this.settings.anchor && this.drag.KmE(EE.drag), !0 === EE.settings.avoidTerrain && this.pull.KmE(EE.pull))
      }
      reset(EE) {
        AX(this.base, EE), this.sK.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(EE, mE, XE) {
        const uE = this.targets.aimPoint(EE),
          OE = XE.position,
          pE = uE ? EX(uE, OE) : NaN;
        if (!uE || !(pE > 0)) return this.pull.reset(), 1;
        const lE = this.toCamera;
        for (let DE = 0; DE < 3; DE++) lE[DE] = (OE[DE] - uE[DE]) / pE;
        const UE = this.pull.update(function(EE, mE, XE, uE) {
          const OE = EE.raycastTerrain(mE, XE, uE);
          return null !== OE && Number.isFinite(OE) ? Math.min(uE, Math.max(0, OE - .2)) : uE
        }(this.NI, uE, lE, pE), pE, lE, mE);
        if (UE >= pE) return 1;
        for (let DE = 0; DE < 3; DE++) OE[DE] = uE[DE] + lE[DE] * UE;
        return UE / pE
      }
      placeGoal(EE, mE) {
        const XE = this.settings.offset;
        let uE = XE[0],
          OE = XE[2];
        if ("target" === this.settings.offsetSpace) {
          const EE = this.targets.heading(mE),
            pE = Math.cos(EE),
            lE = Math.sin(EE);
          uE = XE[0] * pE + XE[2] * lE, OE = -XE[0] * lE + XE[2] * pE
        }
        this.goal[0] = EE[0] + uE, this.goal[1] = EE[1] + XE[1], this.goal[2] = EE[2] + OE
      }
    }
    class TX {
      constructor(EE, mE, XE, uE) {
        var OE, pE;
        this.settings = EE, this.NI = mE, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = EE.keyframes.length > 0 ? new qX(EE.keyframes, null === (OE = EE.smooth) || void 0 === OE || OE, null !== (pE = EE.loop) && void 0 !== pE && pE) : null, this.base = om(uE, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.resolveTarget = EE => XE.aimPoint(EE)
      }
      update(EE, mE, XE) {
        this.elapsedMs += EE;
        const uE = Vm(this.settings, this.NI);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, uE, this.base) : this.base.fov = uE, Pm(this.base.position, XE.position), XE.fov = this.base.fov, mE.apply(this.base, XE)
      }
      continueFrom(EE) {
        EE instanceof TX && nE(EE.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = EE.elapsedMs, om(EE.base, this.base))
      }
      reset(EE) {
        AX(this.base, EE), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function yX(EE, mE) {
      return function(EE, mE) {
        return nE(EE, mE, vE)
      }(EE, mE)
    }
    class bX {
      constructor(EE, mE, XE) {
        var uE;
        this.settings = EE, this.NI = mE, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const OE = null !== XE && XE.settings.mode === EE.mode,
          pE = OE ? XE.pose : mE.getDefaultPose();
        this.pose = om(pE, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.lastGoodPose = om(OE ? XE.lastGoodPose : pE, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.look = new rm(EE.playerLook), this.targets = null !== (uE = null === XE || void 0 === XE ? void 0 : XE.targets) && void 0 !== uE ? uE : new IX(mE);
        const lE = om(pE, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        });
        OE && XE.look.unapply(lE, lE), this.mode = function(EE, mE, XE, uE) {
          switch (EE.mode) {
            case "fixed":
              return new oX(EE, mE, XE, uE);
            case "follow":
              return new JX(EE, mE, XE, uE);
            case "path":
              return new TX(EE, mE, XE, uE);
            case "frame":
              return new km(EE, mE, XE, uE)
          }
        }(EE, mE, this.targets, lE), OE && (this.look.continueFrom(XE.look), this.mode.continueFrom(XE.mode))
      }
      update(EE, mE) {
        return this.look.update(EE, mE), this.mode.update(EE, this.look, this.pose, mE), Tm(this.pose) ? om(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), om(this.lastGoodPose, this.pose), this.mode.reset(Tm(this.lastGoodPose) ? this.lastGoodPose : this.NI.getDefaultPose())), this.pose
      }
    }

    function HX(EE) {
      return [0, 0, EE[2], EE[3]]
    }
    class hX {
      constructor(EE) {
        this.NI = EE, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new em, this.shot = null, this.blend = null, this.mixed = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.output = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.hasOutput = !1, this.loadingPositions = [], this.loadingSlots = Array.from({
          length: 3
        }, (() => [0, 0, 0]))
      }
      setSettings(EE) {
        const mE = function(EE) {
          if ("object" !== typeof EE || null === EE) return {
            mode: "default"
          };
          const mE = {
              blendInMs: jm(EE.blendInMs, 0, VE),
              blendEasing: Bm(EE.blendEasing),
              transition: gm(EE.transition),
              letterbox: Wm(EE.letterbox),
              hideHud: Wm(EE.hideHud)
            },
            XE = {
              mode: "default",
              ...mE
            };
          if ("default" === EE.mode || "fixed" === EE.mode && !Jm(EE.position, 3)) return XE;
          const uE = {
            ...mE,
            fov: jm(EE.fov, YE, kE),
            playerFacing: (OE = EE.playerFacing, bm.includes(OE) ? OE : void 0),
            playerLook: fm(EE.playerLook)
          };
          var OE, pE, lE;
          switch (EE.mode) {
            case "fixed":
              return {
                ...EE, ...uE, position: zm(EE.position), lookAt: Qm(EE.lookAt), lookDirection: Rm(EE.lookDirection)
              };
            case "follow":
              return {
                ...EE, ...uE, target: "string" === typeof EE.target ? EE.target : void 0, anchor: (lE = EE.anchor, Hm.includes(lE) ? lE : void 0), lookAt: Qm(EE.lookAt), offset: (pE = EE.offset, Array.isArray(pE) ? [hm(pE[0], -rE, rE, 0), hm(pE[1], -rE, rE, 0), hm(pE[2], -rE, rE, 0)] : [0, 0, 0]), lookDirection: Rm(EE.lookDirection), smoothMs: jm(EE.smoothMs, 0, ZE)
              };
            case "path":
              return {
                ...EE, ...uE, keyframes: Fm(EE.keyframes)
              };
            case "frame":
              return {
                ...EE, ...uE, targets: sm(EE.targets), viewHeading: jm(EE.viewHeading, -lm, lm), viewElevation: jm(EE.viewElevation, 0, Um), padding: jm(EE.padding, 0, pm), closestDistance: jm(EE.closestDistance, 0, pm), furthestDistance: jm(EE.furthestDistance, 0, pm), smoothMs: jm(EE.smoothMs, 0, ZE)
              };
            default:
              return XE
          }
        }(EE);
        if (nE(mE, this.pending ? this.pending.settings : this.settings)) return;
        const XE = yX(this.settings, mE);
        if (void 0 !== mE.transition && !XE) return this.pending = {
          settings: mE,
          shot: "default" === mE.mode ? null : new bX(mE, this.NI, null)
        }, void this.fade.fadeOut(mE.transition);
        const uE = null !== this.pending;
        this.pending = null, !uE && XE || this.fade.fadeIn(tE), this.show(mE, !1)
      }
      show(EE, mE) {
        var XE, uE;
        if (nE(EE, this.settings)) return;
        const OE = !mE && yX(this.settings, EE);
        this.settings = EE;
        const pE = null !== this.blend && this.blend.elapsedMs > 0,
          lE = om(this.hasOutput ? this.output : this.NI.getDefaultPose(), {
            position: [0, 0, 0],
            heading: 0,
            pitch: 0,
            fov: 0
          });
        if (this.shot = "default" === EE.mode ? null : new bX(EE, this.NI, mE ? null : this.shot), OE) return;
        const UE = mE || !this.shot && !this.hasOutput ? 0 : null !== (XE = EE.blendInMs) && void 0 !== XE ? XE : 0;
        if (UE <= 0) return void(this.blend = null);
        const DE = (0, Lm.q)(null !== (uE = EE.blendEasing) && void 0 !== uE ? uE : "easeInOut");
        this.blend = {
          from: lE,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: UE,
          easing: pE ? HX(DE) : DE
        }
      }
      getSettings() {
        return this.settings
      }
      getScreenFade() {
        return this.fade.getScreen()
      }
      getLoadingPositions() {
        return this.loadingPositions
      }
      isActive() {
        return null !== this.shot || null !== this.blend
      }
      update(EE, mE) {
        const XE = Number.isFinite(EE) && EE > 0 ? EE : 0;
        if (this.fade.advance(XE) && null !== this.pending) {
          const {
            settings: EE
          } = this.pending;
          this.pending = null, this.show(EE, !0)
        }
        this.loadingPositions.length = 0;
        const uE = this.pending;
        if (null !== uE && void 0 !== uE && uE.shot) {
          const EE = "path" === uE.settings.mode ? 0 : XE;
          this.noteLoadingPosition(uE.shot.update(EE, Am).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const OE = this.shot ? this.shot.update(XE, mE) : this.NI.getDefaultPose();
        this.shot && this.noteLoadingPosition(OE.position);
        const pE = this.blend;
        if (!pE) return this.writeOutput(OE);
        pE.elapsedMs += XE;
        const lE = Math.min(1, pE.elapsedMs / pE.durationMs);
        if (pE.headingDelta = Number.isFinite(pE.headingDelta) ? (0, NE.B)(pE.headingDelta, OE.heading - pE.from.heading) : (0, NE.y)(pE.from.heading, OE.heading), function(EE, mE, XE, uE, OE) {
            for (let pE = 0; pE < 3; pE++) OE.position[pE] = EE.position[pE] + (mE.position[pE] - EE.position[pE]) * uE;
            OE.heading = (0, NE.u)(EE.heading + XE * uE), OE.pitch = EE.pitch + (mE.pitch - EE.pitch) * uE, OE.fov = EE.fov + (mE.fov - EE.fov) * uE
          }(pE.from, OE, pE.headingDelta, (0, Lm.o)(lE, pE.easing), this.mixed), lE >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else pE.fromScripted && this.noteLoadingPosition(pE.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(EE) {
        if (EE.every(Number.isFinite)) {
          const mE = this.loadingPositions;
          mE.push(Pm(EE, this.loadingSlots[mE.length]))
        }
      }
      writeOutput(EE) {
        const mE = this.output;
        Tm(EE) ? om(EE, mE) : this.hasOutput || om(this.NI.getDefaultPose(), mE), mE.pitch = (0, NE.k)(mE.pitch);
        const XE = this.NI.getDefaultFov(),
          uE = Number.isFinite(XE) && XE > 0 && XE < 180,
          OE = uE ? Math.min(YE, XE) : YE,
          pE = uE ? Math.max(kE, XE) : kE;
        return mE.fov = Number.isFinite(mE.fov) ? Math.min(pE, Math.max(OE, mE.fov)) : pE, this.hasOutput = !0, mE
      }
    }
    var jX = XE(43559),
      zX = XE(4221),
      QX = XE(452);

    function SX(EE, mE) {
      switch (EE) {
        case QX.r.next:
          return 1;
        case QX.r.previous:
          return -1;
        case QX.r.view:
          return mE.viewClickSwitches ? 1 : 0;
        default:
          return null
      }
    }
    class iX {
      constructor(EE, mE) {
        this.now = EE, this.core = mE, this.serverSeq = void 0, this.sent = 0, this.lastClickAt = -1 / 0, this.afterReset = !1, this.predicted = null
      }
      shown() {
        var EE, mE;
        return null !== (EE = null === (mE = this.predicted) || void 0 === mE ? void 0 : mE.settings) && void 0 !== EE ? EE : null
      }
      serverCamera(EE) {
        const mE = this.afterReset || null === EE || void 0 === EE ? void 0 : EE.switchSeq;
        this.afterReset = !1;
        const XE = "number" === typeof mE && Number.isInteger(mE) && mE >= 0 ? mE : void 0,
          uE = this.serverSeq;
        if (this.serverSeq = XE, void 0 === XE || void 0 !== uE && XE < uE) return this.sent = null !== XE && void 0 !== XE ? XE : 0, this.drop(), !0;
        this.sent = Math.max(this.sent, XE);
        const OE = this.predicted;
        return null === OE || ("follow" !== (null === EE || void 0 === EE ? void 0 : EE.mode) ? (this.drop(), !0) : !(XE < OE.seq) && (this.predicted = null, !0))
      }
      click(EE, mE, XE, uE) {
        var OE, pE;
        if (!mE || null === SX(EE, mE) || void 0 === this.serverSeq) return null;
        const lE = this.now();
        lE - this.lastClickAt > 1500 && (this.drop(), this.sent = this.serverSeq), this.lastClickAt = lE;
        const UE = ++this.sent,
          DE = function(EE, mE, XE, uE) {
            const OE = SX(EE, mE),
              {
                order: pE
              } = mE;
            if (null === OE || 0 === OE || "follow" !== XE.mode || void 0 === XE.target) return null;
            const lE = (0, QX.Lc)(pE, XE.target, OE);
            if (null === lE || lE === XE.target) return null;
            const UE = uE(lE);
            if (null === UE) return null;
            const [DE, qE, CE] = UE, IE = pE.includes(XE.target) ? uE(XE.target) : null, cE = null !== IE && Math.hypot(IE[0] - DE, IE[1] - qE, IE[2] - CE) <= QX.t;
            return {
              ...XE,
              target: lE,
              blendInMs: cE ? QX.v : 0
            }
          }(EE, mE, null !== (OE = null === (pE = this.predicted) || void 0 === pE ? void 0 : pE.settings) && void 0 !== OE ? OE : XE, uE);
        if ("follow" !== (null === DE || void 0 === DE ? void 0 : DE.mode) || void 0 === DE.target) return null;
        this.predicted = {
          seq: UE,
          settings: DE
        };
        const qE = Number(DE.target);
        var CE;
        Number.isInteger(qE) && (null === (CE = this.core) || void 0 === CE || CE.predict(qE, UE));
        return DE
      }
      expire() {
        return !(null === this.predicted || this.now() - this.lastClickAt <= 1500) && (this.drop(), !0)
      }
      reset() {
        this.predicted = null, this.serverSeq = void 0, this.sent = 0, this.lastClickAt = -1 / 0, this.afterReset = !0
      }
      drop() {
        var EE;
        null !== this.predicted && (this.predicted = null, null === (EE = this.core) || void 0 === EE || EE.clear())
      }
    }

    function sX(EE) {
      if (!im(EE)) return null;
      const mE = Number(EE);
      return (0 | mE) === mE ? mE : null
    }
    class RX {
      constructor(EE) {
        this.api = EE, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.wO = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = oE.fd, this.localName = String(oE.fd)
      }
      readView() {
        this.defaultPoseRead = !1, this.wO = null;
        const EE = this.api.queries.directorView() >= oE.wb.BYTES ? this.api.scratchData(oE.wb.BYTES, "the director's view") : null;
        null !== EE && (this.defaultFov = (0, xE.v)(oE.wb.fov(EE, 0)), this.baseFov = (0, xE.v)(oE.wb.baseFov(EE, 0)), this.aspect = oE.wb.aspect(EE, 0), this.bodyHeading = oE.wb.bodyHeading(EE, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(EE) {
        this.viewHeading = EE
      }
      get localPlayerId() {
        const EE = oE.s.localId(this.api.apiView, 0);
        return EE !== this.localId && (this.localId = EE, this.localName = String(EE)), this.localName
      }
      getEntityPosition(EE) {
        return this.readEntity(EE) ? this.entityFeet : null
      }
      getEntityAimPoint(EE) {
        return this.readEntity(EE) ? this.entityAim : null
      }
      getEntityHeading(EE) {
        const mE = sX(EE);
        if (null === mE) return null;
        const XE = oE.s.localId(this.api.apiView, 0);
        return mE === XE && XE !== oE.fd ? this.viewHeading : this.readEntity(EE) ? this.entityHeading : null
      }
      getEntityPitch(EE) {
        return this.readEntity(EE) ? this.entityPitch : null
      }
      getEntityLookHeading(EE) {
        return this.readEntity(EE) ? this.entityLookHeading : null
      }
      raycastTerrain(EE, mE, XE) {
        const uE = this.api.queries.cameraSweep(EE[0], EE[1], EE[2], mE[0], mE[1], mE[2], XE);
        return uE < XE - 1e-6 ? uE : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const EE = this.defaultPose;
        EE.fov = this.defaultFov;
        const mE = this.api.queries.directorDefaultPose() >= oE.nb.BYTES ? this.api.scratchData(oE.nb.BYTES, "the director's default pose") : null;
        if (null === mE) return EE;
        for (let XE = 0; XE < 3; XE++) EE.position[XE] = oE.nb.eye(mE, 0, XE);
        return EE.heading = oE.nb.heading(mE, 0), EE.pitch = oE.nb.pitch(mE, 0), EE
      }
      getDefaultFov() {
        return this.defaultFov
      }
      getBaseFov() {
        return this.baseFov
      }
      getAspectRatio() {
        return this.aspect
      }
      readEntity(EE) {
        const mE = sX(EE);
        if (null === mE) return !1;
        if (mE === this.wO) return this.entityLive;
        this.wO = mE;
        const XE = this.api.queries.directorEntity(mE) >= oE.pb.BYTES ? this.api.scratchData(oE.pb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== XE, null === XE) return !1;
        for (let pE = 0; pE < 3; pE++) this.entityFeet[pE] = oE.pb.feet(XE, 0, pE), this.entityAim[pE] = this.entityFeet[pE];
        this.entityAim[1] += oE.pb.eyeHeight(XE, 0), this.entityHeading = oE.pb.heading(XE, 0);
        const uE = oE.pb.pitch(XE, 0);
        this.entityPitch = Number.isNaN(uE) ? null : uE;
        const OE = oE.pb.lookHeading(XE, 0);
        return this.entityLookHeading = Number.isNaN(OE) ? null : OE, !0
      }
    }
    const BX = {
        mode: "default"
      },
      fX = {
        show: () => {},
        clear: () => {}
      };

    function KX() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class gX {
      constructor(EE) {
        this.options = EE, this.NI = void 0, this.director = void 0, this.latest = BX, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          Gw: 0,
          mG: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = oE.lb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.UW = new Int32Array(3 * oE.Yd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * oE.Yd), this.switchPrediction = void 0, this.NI = new RX(EE.api), this.director = new hX(this.NI), this.switchPrediction = new iX((() => this.now()), EE.watched)
      }
      settingsChanged(EE) {
        let mE = BX;
        if (EE.length > 0) try {
          mE = (0, jX.e)(EE)
        } catch {}
        this.latest = mE, this.switchPrediction.serverCamera(mE) && (this.pending = mE)
      }
      predictSpectatorSwitch(EE, mE) {
        const XE = this.switchPrediction.click(EE, mE, this.latest, (EE => this.NI.getEntityPosition(EE)));
        null !== XE && (this.pending = XE)
      }
      call(EE, mE, XE, uE, OE, pE) {
        var lE, UE;
        this.holding = !1;
        const DE = this.answeredPose && 0 === (uE & oE.sb.Held);
        let qE;
        try {
          qE = this.answer(EE, mE, XE, uE, OE, pE), this.threw = !1
        } catch (CE) {
          this.options.reportError(CE);
          qE = !this.threw && this.answeredPose && !DE ? this.sendLastPose() : oE.lb.None, this.threw = !0
        }
        return this.answeredPose = qE !== oE.lb.None, this.holding = this.answeredPose && !DE, null === (lE = (UE = this.options).showFacing) || void 0 === lE || lE.call(UE, this.holding ? this.facing : null), qE
      }
      holdsView() {
        return this.holding
      }
      answer(EE, mE, XE, uE, OE, pE) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          NI: lE
        } = this;
        lE.readView();
        if (0 !== (uE & oE.sb.Held) || lE.setViewHeading((0, NE.u)(lE.bodyHeading)), this.switchPrediction.expire() && (this.pending = this.latest), void 0 !== this.pending) {
          const EE = this.pending;
          this.pending = void 0, this.director.setSettings(EE), this.syncShownSettings()
        }
        this.readLook((0, zX.c)(mE), (0, zX.c)(XE), uE, (0, zX.c)(OE), (0, zX.c)(pE));
        const UE = this.director.update(EE / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !UE) return oE.lb.None;
        const DE = this.lastPose;
        return Pm(UE.position, DE.position), DE.heading = (0, NE.u)(UE.heading), DE.pitch = (0, NE.k)(UE.pitch), DE.fovRadians = (0, xE.k)(UE.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return oE.lb.Pose;
        switch (this.facing) {
          case "camera":
            return oE.lb.FaceCamera;
          case "cursor":
            return oE.lb.FaceCursor;
          default:
            return oE.lb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: EE,
          heading: mE,
          pitch: XE,
          fovRadians: uE
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(EE[0], EE[1], EE[2], mE, XE, uE) ? oE.lb.None : this.lastAnswer
      }
      afterFrame(EE) {
        EE ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = BX, this.switchPrediction.reset(), this.idle()
      }
      restart() {
        const EE = this.holding;
        this.idle(), this.holding = EE
      }
      idle() {
        var EE, mE, XE;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new hX(this.NI), this.pending = null !== (EE = this.switchPrediction.shown()) && void 0 !== EE ? EE : this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (mE = (XE = this.options).showFacing) || void 0 === mE || mE.call(XE, null), this.setCentres(0)
      }
      syncShownSettings() {
        const EE = this.director.getSettings();
        if (EE === this.shownSettings) return;
        this.shownSettings = EE;
        const mE = function(EE) {
          var mE;
          const XE = "default" === EE.mode ? "movement" : null !== (mE = EE.playerFacing) && void 0 !== mE ? mE : "movement";
          return "cursor" === XE ? {
            facing: XE,
            mouseTurns: null
          } : {
            facing: XE,
            mouseTurns: "default" !== EE.mode && void 0 !== EE.playerLook ? "look" : "view"
          }
        }(EE);
        this.facing = mE.facing, this.mouseTurns = mE.mouseTurns
      }
      readLook(EE, mE, XE, uE, OE) {
        const pE = this.look;
        (0, wm.l)(pE);
        const lE = 0 !== (XE & oE.sb.LookPointed);
        if (null === this.mouseTurns && !lE) return pE.Gw = 0, pE.mG = 0, void(pE.pointedAt = void 0);
        let UE;
        lE && (this.pointedAt.heading = uE, this.pointedAt.pitch = OE, UE = this.pointedAt);
        const {
          NI: DE
        } = this;
        DE.setViewHeading(function(EE, mE, XE, uE, OE, pE) {
          return pE.Gw = 0, pE.mG = 0, pE.pointedAt = void 0, void 0 !== uE ? OE ? (pE.pointedAt = uE, EE) : (0, NE.u)(uE.heading) : OE ? (pE.Gw = mE, pE.mG = XE, EE) : (0, NE.u)(EE + mE)
        }(DE.getViewHeading(), EE, mE, UE, "look" === this.mouseTurns, pE))
      }
      writeCentres(EE) {
        const mE = this.next,
          XE = Math.min(EE.length, oE.Yd);
        for (let uE = 0; uE < XE; uE++)
          for (let XE = 0; XE < 3; XE++) mE[3 * uE + XE] = Math.floor(EE[uE][XE] / oE.D);
        this.setCentres(XE)
      }
      setCentres(EE) {
        const {
          UW: mE,
          next: XE
        } = this;
        let uE = EE === this.centresLen;
        for (let OE = 0; uE && OE < 3 * EE; OE++) uE = mE[OE] === XE[OE];
        uE || (mE.fill(0), mE.set(XE.subarray(0, 3 * EE)), this.centresLen = EE, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const EE = this.options.cmd();
        null !== EE && (0, oE.dg)(EE, 0, this.UW, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var EE, mE, XE;
        return null !== (EE = null === (mE = (XE = this.options).screen) || void 0 === mE ? void 0 : mE.call(XE)) && void 0 !== EE ? EE : fX
      }
      hidden() {
        var EE;
        return (null !== (EE = this.options.isPageHidden) && void 0 !== EE ? EE : KX)()
      }
      now() {
        var EE, mE, XE;
        return null !== (EE = null === (mE = (XE = this.options).now) || void 0 === mE ? void 0 : mE.call(XE)) && void 0 !== EE ? EE : performance.now()
      }
    }
    var WX = XE(939);
    var xX = XE(41400);
    const NX = oE.D * oE.D * oE.D,
      FX = Math.log2(oE.D),
      wX = oE.D - 1,
      GX = 65535,
      vX = oE.N.BYTES / 4,
      nX = new Uint16Array(NX);

    function VX(EE, mE, XE) {
      return EE * oE.D * oE.D + mE * oE.D + XE
    }
    class YX {
      constructor(EE) {
        this.chunk = EE
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(EE, mE, XE) {
        return VX(EE, mE, XE)
      }
    }
    class kX {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class rX {
      constructor(EE, mE, XE, uE) {
        this.table = EE, this.slot = mE, this.generation = XE, this.epoch = uE, this.dc = new YX(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = nX, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get xmE() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get gmE() {
        const EE = this.gameVoxels(),
          mE = this.layers ??= new Uint16Array(oE.D);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let XE = 0; 0 !== this.staleLayers; XE++) {
          const uE = 1 << XE;
          0 !== (this.staleLayers & uE) && (this.staleLayers &= ~uE, mE[XE] = ZX(EE, XE))
        }
        return mE
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const EE = this.voxelData(),
          mE = this.writes;
        if (null === mE || 0 === mE.ids.size) return EE;
        if (mE.from !== EE) {
          const XE = mE.patched ??= new Uint16Array(NX);
          XE.set(EE);
          for (const [EE, uE] of mE.ids) XE[EE] = uE;
          mE.from = EE
        }
        return mE.patched
      }
      written(EE) {
        var mE;
        return null === (mE = this.writes) || void 0 === mE ? void 0 : mE.ids.get(EE)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(EE, mE, XE) {
        const uE = this.writes ??= new kX;
        uE.ids.set(EE, mE), XE && uE.cleared.add(EE), null !== uE.from && (uE.patched[EE] = mE);
        const OE = 1 << (EE >> FX & wX);
        uE.layers |= OE, this.staleLayers |= OE, this.writeCount++
      }
      clearWrites() {
        const EE = this.writes;
        null !== EE && (this.staleLayers |= EE.layers, EE.ids.clear(), EE.cleared.clear(), EE.layers = 0, EE.from = null)
      }
      dataCleared(EE) {
        var mE;
        return !0 === (null === (mE = this.writes) || void 0 === mE ? void 0 : mE.cleared.has(EE))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const EE = this.table.slotWords(),
          mE = this.slot * vX;
        if (this.epoch !== this.table.epoch || mE + vX > EE.length || 0 === EE[mE + 3] || EE[mE + 2] !== this.generation) return this.data = nX, this.dataPtr = 0, nX;
        this.version = EE[mE + 1];
        const XE = EE[mE + 0],
          uE = EE.buffer;
        return XE === this.dataPtr && uE === this.dataBuffer || (this.dataPtr = XE, this.dataBuffer = uE, this.data = this.table.voxelsAt(uE, XE)), this.data
      }
    }

    function ZX(EE, mE) {
      const XE = EE[mE * oE.D];
      for (let uE = 0; uE < oE.D; uE++) {
        const OE = VX(uE, mE, 0);
        for (let mE = 0; mE < oE.D; mE++)
          if (EE[OE + mE] !== XE) return GX
      }
      return XE
    }
    const dX = new Uint32Array(0);

    function aX(EE, mE, XE) {
      return VX(EE & wX, mE & wX, XE & wX)
    }
    class tX {
      constructor(EE, mE) {
        this.memory = EE, this.apiView = mE, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = dX, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = dX, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(EE, mE, XE, uE, OE, pE) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, pE === oE.Q.ResetAll) return this.chunks.clear(), this.epoch++, "reset";
        if (pE !== oE.Q.Stored && pE !== oE.Q.Unloaded) throw new PE.c(`ChunkSlot flags ${pE}`);
        const lE = (0, xX.c)(EE, mE, XE);
        if (lE < 0) return null;
        if (pE === oE.Q.Unloaded) return this.chunks.delete(lE), null;
        const UE = this.chunks.get(lE);
        return (null === UE || void 0 === UE ? void 0 : UE.slot) === uE && UE.generation === OE || this.chunks.set(lE, new rX(this, uE, OE, this.epoch)), void 0 === UE ? "arrived" : null
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const EE = this.apiView(),
          mE = oE.s.chunkSlotsPtr(EE, 0),
          XE = oE.s.chunkSlotsLen(EE, 0);
        mE === this.slotsPtr && XE === this.slotsLen || (this.slotsPtr = mE, this.slotsLen = XE, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const EE = this.apiView(),
          mE = oE.s.walkThroughPtr(EE, 0),
          XE = oE.s.walkThroughLen(EE, 0);
        mE === this.walkPtr && XE === this.walkLen || (this.walkPtr = mE, this.walkLen = XE, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const EE of this.written) EE.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const EE = this.memory().buffer;
        var mE;
        EE !== this.slotsBuffer && (this.slotsBuffer = EE, this.slots = null !== (mE = (0, PE.m)(Uint32Array, EE, this.slotsPtr, this.slotsLen * vX, "the chunk directory")) && void 0 !== mE ? mE : dX);
        return this.slots
      }
      voxelsAt(EE, mE) {
        try {
          var XE;
          return null !== (XE = (0, PE.m)(Uint16Array, EE, mE, NX, "a chunk's voxels")) && void 0 !== XE ? XE : nX
        } catch (uE) {
          if (!(uE instanceof PE.c)) throw uE;
          return this.corruption ??= uE, nX
        }
      }
      chunk(EE, mE, XE) {
        var uE;
        return null !== (uE = this.chunks.get((0, xX.c)(EE, mE, XE))) && void 0 !== uE ? uE : null
      }
      isLoaded(EE, mE, XE) {
        return void 0 !== this.chunkAt(Math.floor(EE), Math.floor(mE), Math.floor(XE))
      }
      TD(EE, mE, XE) {
        var uE;
        const OE = Math.floor(EE),
          pE = Math.floor(mE),
          lE = Math.floor(XE),
          UE = this.chunkAt(OE, pE, lE);
        if (!UE) return 0;
        const DE = aX(OE, pE, lE);
        return null !== (uE = UE.written(DE)) && void 0 !== uE ? uE : UE.voxelData()[DE]
      }
      setOverlay(EE, mE, XE, uE) {
        let OE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const pE = this.chunkAt(EE, mE, XE);
        return !!pE && (pE.hasWrites() || this.written.push(pE), pE.write(aX(EE, mE, XE), uE, OE), !0)
      }
      version(EE, mE, XE) {
        var uE, OE;
        return null !== (uE = null === (OE = this.chunks.get((0, xX.c)(EE, mE, XE))) || void 0 === OE ? void 0 : OE.xmE) && void 0 !== uE ? uE : null
      }
      scan(EE, mE, XE, uE, OE, pE, lE, UE) {
        const DE = oE.D;
        let qE = 0;
        for (let CE = Math.floor(mE / DE); CE * DE < OE; CE++) {
          const IE = CE * DE,
            cE = Math.min(OE - IE, DE);
          for (let OE = Math.floor(EE / DE); OE * DE < uE; OE++) {
            const LE = OE * DE,
              ME = Math.min(uE - LE, DE);
            for (let uE = Math.floor(XE / DE); uE * DE < pE; uE++) {
              const eE = this.chunks.get((0, xX.c)(OE, CE, uE));
              if (!eE) continue;
              const AE = uE * DE,
                PE = Math.max(XE - AE, 0),
                oE = Math.min(pE - AE, DE),
                JE = eE.gmE,
                TE = eE.gameVoxels();
              for (let XE = Math.max(mE - IE, 0); XE < cE; XE++) {
                const mE = JE[XE];
                if (mE === GX || 0 !== lE[mE]) {
                  qE++;
                  for (let mE = Math.max(EE - LE, 0); mE < ME; mE++) {
                    const EE = VX(mE, XE, 0);
                    for (let uE = PE; uE < oE; uE++) {
                      const OE = TE[EE + uE];
                      0 !== lE[OE] && UE.push(LE + mE, IE + XE, AE + uE, OE)
                    }
                  }
                }
              }
            }
          }
        }
        return qE
      }
      columnTops(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
        ! function(EE, mE, XE, uE, OE, pE, lE, UE, DE, qE, CE) {
          const IE = WX.f.hI,
            cE = OE - XE;
          let LE = cE * (pE - uE);
          qE.fill(0, 0, LE);
          for (let ME = Math.floor((UE - 1) / IE);
            (ME + 1) * IE > lE; ME--) {
            const eE = ME * IE;
            for (let AE = Math.floor(XE / IE); AE * IE < OE; AE++) {
              const PE = AE * IE,
                oE = Math.max(XE - PE, 0),
                JE = Math.min(OE - PE, IE);
              for (let OE = Math.floor(uE / IE); OE * IE < pE; OE++) {
                const TE = EE(AE, ME, OE);
                if (!TE) continue;
                const yE = OE * IE,
                  bE = Math.max(uE - yE, 0),
                  HE = Math.min(pE - yE, IE),
                  hE = TE.gmE,
                  jE = TE.dc,
                  zE = jE.data;
                for (let EE = Math.min(UE - 1 - eE, IE - 1); EE >= Math.max(lE - eE, 0); EE--) {
                  const OE = hE[EE],
                    pE = OE === mE;
                  if (pE || 0 !== DE[OE]) {
                    for (let mE = oE; mE < JE; mE++)
                      for (let lE = bE; lE < HE; lE++) {
                        const UE = (yE + lE - uE) * cE + PE + mE - XE;
                        if (0 !== qE[UE]) continue;
                        const IE = pE ? zE[jE.index(mE, EE, lE)] : OE;
                        0 !== DE[IE] && (qE[UE] = IE, CE[UE] = eE + EE, LE--)
                      }
                    if (0 === LE) return
                  }
                }
              }
            }
          }
        }(((EE, mE, XE) => {
          var uE;
          return null !== (uE = this.chunks.get((0, xX.c)(EE, mE, XE))) && void 0 !== uE ? uE : null
        }), GX, EE, mE, XE, uE, OE, pE, lE, UE, DE)
      }
      dataCleared(EE, mE, XE) {
        var uE;
        const OE = Math.floor(EE),
          pE = Math.floor(mE),
          lE = Math.floor(XE);
        return !0 === (null === (uE = this.chunkAt(OE, pE, lE)) || void 0 === uE ? void 0 : uE.dataCleared(aX(OE, pE, lE)))
      }
      isWalkThrough(EE) {
        if (!Number.isInteger(EE) || EE < 0 || EE > 65535) return !1;
        const mE = this.walkWords(),
          XE = EE >>> 5;
        return XE < mE.length && 1 === (mE[XE] >>> (31 & EE) & 1)
      }
      walkWords() {
        const EE = this.memory().buffer;
        var mE;
        EE !== this.walkBuffer && (this.walkBuffer = EE, this.walk = null !== (mE = (0, PE.m)(Uint32Array, EE, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== mE ? mE : dX);
        return this.walk
      }
      chunkAt(EE, mE, XE) {
        if ((0 | EE) !== EE || (0 | mE) !== mE || (0 | XE) !== XE) return;
        const uE = (0, xX.c)(EE >> FX, mE >> FX, XE >> FX);
        return uE !== this.lastKey && (this.lastKey = uE, this.lastChunk = this.chunks.get(uE)), this.lastChunk
      }
    }
    var Eu = XE(44823),
      mu = XE(53585),
      Xu = XE(9704),
      uu = XE(53591);
    const Ou = {
        oC: .25,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 2,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: 0,
        canAutoStep: !1,
        canAutoStepByBlock: Object.fromEntries(lE.$b.map((EE => [EE, !0]))),
        pose: "sitting",
        effect: {
          name: "Boating",
          icon: "Boating"
        },
        speedMultiplier: .25,
        fluidSpeedMultiplier: 40,
        airSpeedMultiplier: 32,
        speedMultiplierByBlock: Object.fromEntries(lE.$b.map((EE => [EE, 40]))),
        movementForceMultiplier: .03,
        maxPushDistance: 7.3,
        standingFriction: .4,
        disableFootstepSounds: !0
      },
      pu = {
        [sE.f.WOOD]: {},
        [sE.f.OBSIDIAN]: {
          effect: {
            name: "Boating",
            icon: "Obsidian Boating"
          }
        },
        [sE.f.SPEED]: {
          fluidSpeedMultiplier: 60,
          airSpeedMultiplier: 56,
          movementForceMultiplier: .07,
          steering: {
            turnRate: 1.6,
            corneringSpeedDamping: .2,
            gripStrength: 4.5,
            gripInFluid: !0
          },
          horizontalBounciness: .2,
          fluidDragVertical: 1,
          fluidSkip: {
            minSpeed: 11,
            launchSpeedFraction: .4,
            launchApproachRate: 25
          }
        }
      },
      lu = {
        turnRate: 3,
        corneringSpeedDamping: .25,
        gripStrength: 10,
        gripInFluid: !1
      },
      Uu = {
        oC: 2.5,
        fluidDrag: 1,
        fluidDragHorizontal: 1,
        fluidDragVertical: 0,
        gravityMultiplier: 3,
        width: .25,
        height: 1.1,
        canRun: !1,
        jumpMultiplier: 2.25,
        canAutoStep: !0,
        riderOffset: [0, .25, -.5],
        pose: "driving",
        effect: {
          name: "Driving",
          icon: "Red Kart"
        },
        speedMultiplier: 12,
        fluidSpeedMultiplier: .4 / 12,
        movementForceMultiplier: .5,
        maxPushDistance: 10,
        standingFriction: 2,
        disableFootstepSounds: !0,
        horizontalBounciness: .6,
        steering: lu
      },
      Du = {
        ...lu,
        gripStrength: 5,
        turnRate: 2.2
      },
      qu = {
        oC: 3,
        gravityMultiplier: 4,
        jumpMultiplier: 3,
        speedMultiplier: 10,
        fluidSpeedMultiplier: .04,
        riderOffset: [0, .25, -.2],
        effect: {
          name: "Driving",
          icon: "Off Roader"
        },
        horizontalBounciness: .3,
        verticalBounciness: .4,
        steering: Du,
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .025,
          maxIntensity: .5,
          durationMs: 250
        }
      };

    function Cu(EE, mE) {
      return {
        ...qu,
        speedMultiplier: mE,
        fluidSpeedMultiplier: .02,
        effect: {
          name: "Driving",
          icon: EE
        },
        horizontalBounciness: 0,
        steering: {
          ...Du,
          turnRate: 1.65
        }
      }
    }
    const Iu = {
      [sE.h.KART]: {},
      [sE.h.OFF_ROADER]: qu,
      [sE.h.CAR]: {
        oC: 2.75,
        gravityMultiplier: 3.5,
        jumpMultiplier: 2.625,
        speedMultiplier: 11,
        fluidSpeedMultiplier: .0367,
        riderOffset: [0, 0, -.25],
        effect: {
          name: "Driving",
          icon: "Light Blue Car"
        },
        horizontalBounciness: .45,
        steering: {
          ...lu,
          gripStrength: 7.5,
          turnRate: 2.6
        },
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .0125,
          maxIntensity: .25,
          durationMs: 250
        },
        speedMultiplierByBlock: Object.fromEntries(["Dirt", "Messy Dirt", "Rocky Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Overgrown Grass Block", "Overgrown Pine Grass Block", "Overgrown Jungle Grass Block", "Dry Grass Block", "Overgrown Dry Grass Block", "Sand", "Red Sand", "Gravel", "Clay", "Snow", "Packed Snow"].map((EE => [EE, .6])))
      },
      [sE.h.GOLD_MINING_DRILL]: Cu("Gold Mining Drill", 5),
      [sE.h.IRON_MINING_DRILL]: Cu("Iron Mining Drill", 4),
      [sE.h.DIAMOND_MINING_DRILL]: Cu("Diamond Mining Drill", 6),
      [sE.h.MOONSTONE_MINING_DRILL]: Cu("Moonstone Mining Drill", 7),
      [sE.h.ARMORED_CAR]: {
        oC: 4.5,
        gravityMultiplier: 4,
        jumpMultiplier: 2.5,
        speedMultiplier: 9,
        fluidSpeedMultiplier: .4 / 9,
        riderOffset: [0, .25, -.2],
        effect: {
          name: "Driving",
          icon: "Armored Car"
        },
        standingFriction: 1.6,
        horizontalBounciness: .15,
        verticalBounciness: .15,
        steering: {
          ...lu,
          gripStrength: 6,
          turnRate: 1.6,
          corneringSpeedDamping: .35
        },
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .03,
          maxIntensity: .5,
          durationMs: 300
        }
      }
    };

    function cu(EE) {
      return {
        model: "cameraDirection",
        maxSpeed: EE,
        minSpeed: .5,
        pitchAcceleration: .0125,
        friction: 0,
        impulseDecayTicks: 100,
        biasMagnitude: 1.5,
        excessVelocityBleedPerTick: .5
      }
    }
    const Lu = {
        gravityMultiplier: 0,
        width: .5,
        height: 1.4,
        canRun: !0,
        canAutoStep: !0,
        pose: "gliding",
        effect: {
          name: "Gliding",
          icon: "Gliding"
        },
        airborneMode: {
          activeMovementType: sE.m.GLIDING,
          durationMs: null,
          exitsVehicleOnEnd: !1
        },
        airborneMovement: cu(13)
      },
      Mu = {
        [sE.l.WOOD]: {},
        [sE.l.IRON]: {
          airborneMovement: cu(17)
        },
        [sE.l.GOLD]: {
          airborneMovement: cu(21)
        },
        [sE.l.DIAMOND]: {
          airborneMovement: cu(25)
        }
      },
      eu = {
        gravityMultiplier: 0,
        upwardImpulseOnUse: 20,
        ...Pu("Red"),
        airborneMode: {
          activeMovementType: sE.m.FLOATING,
          durationMs: 16e3,
          exitsVehicleOnEnd: !0
        },
        airborneMovement: {
          model: "heading"
        },
        airborneFallSpeedLimit: {
          maxFallSpeed: 3,
          slowDownSeconds: .15,
          compensateGravity: !0
        }
      },
      Au = {
        [sE.e.YELLOW]: Pu("Yellow"),
        [sE.e.WHITE]: Pu("White"),
        [sE.e.RED]: Pu("Red"),
        [sE.e.PURPLE]: Pu("Purple"),
        [sE.e.PINK]: Pu("Pink"),
        [sE.e.ORANGE]: Pu("Orange"),
        [sE.e.MAGENTA]: Pu("Magenta"),
        [sE.e.LIME]: Pu("Lime"),
        [sE.e.LIGHT_GRAY]: Pu("Light Gray"),
        [sE.e.LIGHT_BLUE]: Pu("Light Blue"),
        [sE.e.GREEN]: Pu("Green"),
        [sE.e.GRAY]: Pu("Gray"),
        [sE.e.CYAN]: Pu("Cyan"),
        [sE.e.BROWN]: Pu("Brown"),
        [sE.e.BLUE]: Pu("Blue"),
        [sE.e.BLACK]: Pu("Black")
      };

    function Pu(EE) {
      return {
        effect: {
          name: "Floating",
          icon: `${EE} Balloon`,
          duration: 16e3
        }
      }
    }
    const ou = {
      [sE.r.ROTATION_1]: {
        fixedHeading: 0
      },
      [sE.r.ROTATION_2]: {
        fixedHeading: Math.PI / 2
      },
      [sE.r.ROTATION_3]: {
        fixedHeading: Math.PI
      },
      [sE.r.ROTATION_4]: {
        fixedHeading: -Math.PI / 2
      }
    };
    var Ju = function(EE) {
      return EE[EE.Unset = 0] = "Unset", EE[EE.Off = 1] = "Off", EE[EE.On = 2] = "On", EE
    }(Ju || {});
    class Tu {
      constructor(EE, mE) {
        this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
          ...uu.d,
          ...EE
        };
        const XE = {};
        for (const DE in mE) {
          const EE = Number(DE);
          XE[EE] = {
            ...this.baseSettings,
            ...mE[EE]
          }
        }
        this.tierSettings = {
          ...XE
        };
        const uE = {},
          OE = {};
        for (const DE in this.baseSettings) {
          const EE = this.baseSettings[DE];
          if ("number" !== typeof EE) continue;
          let mE = EE,
            XE = EE;
          for (const uE in this.tierSettings) {
            const EE = this.tierSettings[uE][DE];
            "number" === typeof EE && (EE > XE && (XE = EE), EE < mE && (mE = EE))
          }
          uE[DE] = mE, OE[DE] = XE
        }
        this.minSettings = {
          ...uE
        }, this.maxSettings = {
          ...OE
        };
        const pE = this.buildTierLookups((EE => EE.speedMultiplierByBlock), yu),
          lE = this.buildTierLookups((EE => EE.canAutoStepByBlock), bu);
        this.baseBlockLookups = {
          speedMultiplier: pE.base,
          canAutoStep: lE.base
        };
        const UE = {};
        for (const DE in this.tierSettings) {
          const EE = Number(DE);
          UE[EE] = {
            speedMultiplier: pE.tiers[EE],
            canAutoStep: lE.tiers[EE]
          }
        }
        this.tierBlockLookups = UE
      }
      getAllSettingsForTier(EE) {
        return null === EE ? this.baseSettings : this.tierSettings[EE]
      }
      getBlockLookupsForTier(EE) {
        return null === EE ? this.baseBlockLookups : this.tierBlockLookups[EE]
      }
      getMinSetting(EE) {
        return this.minSettings[EE]
      }
      getMaxSetting(EE) {
        return this.maxSettings[EE]
      }
      buildTierLookups(EE, mE) {
        const XE = EE(this.baseSettings),
          uE = mE(XE),
          OE = {};
        for (const pE in this.tierSettings) {
          const lE = Number(pE),
            UE = EE(this.tierSettings[lE]);
          OE[lE] = UE === XE ? uE : mE(UE)
        }
        return {
          base: uE,
          tiers: OE
        }
      }
    }

    function yu(EE) {
      return (0, lE.dc)(EE) ? null : (0, lE.I)(Xu.l, (mE => {
        var XE;
        return null !== (XE = EE[(0, Xu.d)(mE)]) && void 0 !== XE ? XE : 1
      }), Float64Array)
    }

    function bu(EE) {
      return (0, lE.dc)(EE) ? null : (0, lE.I)(Xu.l, (mE => {
        const XE = EE[(0, Xu.d)(mE)];
        return void 0 === XE ? Ju.Unset : XE ? Ju.On : Ju.Off
      }), Uint8Array)
    }
    const Hu = {
      [sE.q.DEFAULT]: new Tu(uu.d, {}),
      [sE.q.BOAT]: new Tu(Ou, pu),
      [sE.q.GLIDER]: new Tu(Lu, Mu),
      [sE.q.BALLOON]: new Tu(eu, Au),
      [sE.q.SLEEPING]: new Tu({
        canRun: !1,
        jumpMultiplier: 0,
        speedMultiplier: 0,
        pose: "sleeping",
        effect: {
          name: "Sleeping",
          icon: "Red Bed"
        },
        movementForceMultiplier: 0,
        disableBaseMovement: !0
      }, ou),
      [sE.q.RIDING_MOB]: new Tu({
        oC: 1,
        fluidDrag: 4,
        gravityMultiplier: 6,
        canRun: !0,
        jumpMultiplier: 1,
        canAutoStep: !0,
        height: 1.5,
        pose: "riding",
        effect: {
          name: "Riding",
          icon: "Riding"
        },
        speedMultiplier: 2.25,
        movementForceMultiplier: .9
      }, {}),
      [sE.q.CAR]: new Tu(Uu, Iu),
      [sE.q.HOVERCRAFT]: new Tu({
        oC: .5,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 3,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: .7,
        canAutoStep: !0,
        riderOffset: [0, .25, -.25],
        pose: "driving",
        effect: {
          name: "Hovering",
          icon: "Hovercraft"
        },
        speedMultiplier: 9,
        movementForceMultiplier: .11,
        maxPushDistance: 6,
        standingFriction: .4,
        disableFootstepSounds: !0
      }, {})
    };
    const hu = (0, Xu.j)("Water"),
      ju = (0, Xu.j)("Lava"),
      zu = ((0, Xu.j)("Air"), (0, Xu.j)("River Water"), {
        physicsState: {
          type: sE.q.CAR,
          tier: sE.h.KART
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      }),
      Qu = {
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .75, -.35]
        }]
      };

    function Su(EE, mE, XE) {
      return {
        meshItemName: `INTERNAL_MESH_${EE}`,
        physicsState: {
          type: sE.q.CAR,
          tier: mE
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .25, -.2]
        }],
        settings: {
          effect: {
            name: "Driving",
            icon: EE
          },
          ...XE
        }
      }
    }
    const iu = (su = sE.q.CAR, Ru = sE.h.OFF_ROADER, Hu[su].getAllSettingsForTier(Ru));
    var su, Ru;
    const Bu = {
      Boat: {
        meshItemName: "INTERNAL_MESH_Boat",
        physicsState: {
          type: sE.q.BOAT,
          tier: sE.f.WOOD
        },
        validBlockIds: [hu, ju],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      "Obsidian Boat": {
        meshItemName: "INTERNAL_MESH_Obsidian Boat",
        physicsState: {
          type: sE.q.BOAT,
          tier: sE.f.OBSIDIAN
        },
        validBlockIds: [hu, ju],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Speedboat: {
        meshItemName: "INTERNAL_MESH_Speedboat",
        physicsState: {
          type: sE.q.BOAT,
          tier: sE.f.SPEED
        },
        validBlockIds: [hu],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Hovercraft: {
        meshItemName: "INTERNAL_MESH_Hovercraft",
        physicsState: {
          type: sE.q.HOVERCRAFT,
          tier: null
        },
        validBlockIds: "solidBlocksOrFluid",
        meshSize: 4,
        placeSound: null
      },
      "Yellow Kart": {
        ...zu,
        meshItemName: "INTERNAL_MESH_Yellow Kart"
      },
      "White Kart": {
        ...zu,
        meshItemName: "INTERNAL_MESH_White Kart"
      },
      "Red Kart": {
        ...zu,
        meshItemName: "INTERNAL_MESH_Red Kart"
      },
      "Purple Kart": {
        ...zu,
        meshItemName: "INTERNAL_MESH_Purple Kart"
      },
      "Pink Kart": {
        ...zu,
        meshItemName: "INTERNAL_MESH_Pink Kart"
      },
      "Orange Kart": {
        ...zu,
        meshItemName: "INTERNAL_MESH_Orange Kart"
      },
      "Magenta Kart": {
        ...zu,
        meshItemName: "INTERNAL_MESH_Magenta Kart"
      },
      "Lime Kart": {
        ...zu,
        meshItemName: "INTERNAL_MESH_Lime Kart"
      },
      "Light Gray Kart": {
        ...zu,
        meshItemName: "INTERNAL_MESH_Light Gray Kart"
      },
      "Light Blue Kart": {
        ...zu,
        meshItemName: "INTERNAL_MESH_Light Blue Kart"
      },
      "Green Kart": {
        ...zu,
        meshItemName: "INTERNAL_MESH_Green Kart"
      },
      "Gray Kart": {
        ...zu,
        meshItemName: "INTERNAL_MESH_Gray Kart"
      },
      "Cyan Kart": {
        ...zu,
        meshItemName: "INTERNAL_MESH_Cyan Kart"
      },
      "Brown Kart": {
        ...zu,
        meshItemName: "INTERNAL_MESH_Brown Kart"
      },
      "Blue Kart": {
        ...zu,
        meshItemName: "INTERNAL_MESH_Blue Kart"
      },
      "Black Kart": {
        ...zu,
        meshItemName: "INTERNAL_MESH_Black Kart"
      },
      "Off Roader": {
        meshItemName: "INTERNAL_MESH_Off Roader",
        physicsState: {
          type: sE.q.CAR,
          tier: sE.h.OFF_ROADER
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .25, -.2]
        }, {
          role: "passenger",
          localOffset: [0, .25, -1.2]
        }]
      },
      "Gold Mining Drill": {
        ...Qu,
        meshItemName: "INTERNAL_MESH_Gold Mining Drill",
        physicsState: {
          type: sE.q.CAR,
          tier: sE.h.GOLD_MINING_DRILL
        }
      },
      "Iron Mining Drill": {
        ...Qu,
        meshItemName: "INTERNAL_MESH_Iron Mining Drill",
        physicsState: {
          type: sE.q.CAR,
          tier: sE.h.IRON_MINING_DRILL
        }
      },
      "Diamond Mining Drill": {
        ...Qu,
        meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
        physicsState: {
          type: sE.q.CAR,
          tier: sE.h.DIAMOND_MINING_DRILL
        }
      },
      "Moonstone Mining Drill": {
        ...Qu,
        meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
        physicsState: {
          type: sE.q.CAR,
          tier: sE.h.MOONSTONE_MINING_DRILL
        }
      },
      "Armored Car": {
        meshItemName: "INTERNAL_MESH_Armored Car",
        physicsState: {
          type: sE.q.CAR,
          tier: sE.h.ARMORED_CAR
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .25, -.2]
        }, {
          role: "passenger",
          localOffset: [0, .25, -1.2]
        }]
      },
      "Light Blue Car": {
        meshItemName: "INTERNAL_MESH_Car",
        physicsState: {
          type: sE.q.CAR,
          tier: sE.h.CAR
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      "City Mini": Su("City Mini", sE.h.CAR),
      "Muscle Car": Su("Muscle Car", sE.h.CAR),
      "Police Car": Su("Police Car", sE.h.CAR),
      "F1 Racer": Su("F1 Racer", sE.h.KART),
      Truck: Su("Truck", sE.h.ARMORED_CAR),
      "Monster Truck": Su("Monster Truck", sE.h.OFF_ROADER),
      "Amphibious Buggy": {
        ...Su("Amphibious Buggy", sE.h.OFF_ROADER, {
          oC: .5,
          jumpMultiplier: .5 * iu.jumpMultiplier / iu.oC,
          fluidDragVertical: 2,
          fluidDragHorizontal: .5,
          fluidSpeedMultiplier: .6,
          steering: {
            ...iu.steering,
            gripInFluid: !0
          }
        }),
        validBlockIds: "solidBlocksOrFluid",
        parkedBodySize: {
          width: .5,
          height: 1.2
        }
      },
      Motorcycle: Su("Motorcycle", sE.h.KART)
    };
    Object.values(Bu).map((EE => EE.meshItemName));
    const fu = {
        meshAttachment: {
          size: .12,
          offset: [0, 1.8, -.24],
          rotation: [0, 0, 0]
        }
      },
      Ku = {
        "Yellow Balloon": {
          ...fu,
          physicsState: {
            type: sE.q.BALLOON,
            tier: sE.e.YELLOW
          }
        },
        "White Balloon": {
          ...fu,
          physicsState: {
            type: sE.q.BALLOON,
            tier: sE.e.WHITE
          }
        },
        "Red Balloon": {
          ...fu,
          physicsState: {
            type: sE.q.BALLOON,
            tier: sE.e.RED
          }
        },
        "Purple Balloon": {
          ...fu,
          physicsState: {
            type: sE.q.BALLOON,
            tier: sE.e.PURPLE
          }
        },
        "Pink Balloon": {
          ...fu,
          physicsState: {
            type: sE.q.BALLOON,
            tier: sE.e.PINK
          }
        },
        "Orange Balloon": {
          ...fu,
          physicsState: {
            type: sE.q.BALLOON,
            tier: sE.e.ORANGE
          }
        },
        "Magenta Balloon": {
          ...fu,
          physicsState: {
            type: sE.q.BALLOON,
            tier: sE.e.MAGENTA
          }
        },
        "Lime Balloon": {
          ...fu,
          physicsState: {
            type: sE.q.BALLOON,
            tier: sE.e.LIME
          }
        },
        "Light Gray Balloon": {
          ...fu,
          physicsState: {
            type: sE.q.BALLOON,
            tier: sE.e.LIGHT_GRAY
          }
        },
        "Light Blue Balloon": {
          ...fu,
          physicsState: {
            type: sE.q.BALLOON,
            tier: sE.e.LIGHT_BLUE
          }
        },
        "Green Balloon": {
          ...fu,
          physicsState: {
            type: sE.q.BALLOON,
            tier: sE.e.GREEN
          }
        },
        "Gray Balloon": {
          ...fu,
          physicsState: {
            type: sE.q.BALLOON,
            tier: sE.e.GRAY
          }
        },
        "Cyan Balloon": {
          ...fu,
          physicsState: {
            type: sE.q.BALLOON,
            tier: sE.e.CYAN
          }
        },
        "Brown Balloon": {
          ...fu,
          physicsState: {
            type: sE.q.BALLOON,
            tier: sE.e.BROWN
          }
        },
        "Blue Balloon": {
          ...fu,
          physicsState: {
            type: sE.q.BALLOON,
            tier: sE.e.BLUE
          }
        },
        "Black Balloon": {
          ...fu,
          physicsState: {
            type: sE.q.BALLOON,
            tier: sE.e.BLACK
          }
        }
      };
    const gu = {
        meshAttachment: {
          size: 3,
          offset: [0, .72, .3],
          rotation: [-Math.PI / 2, Math.PI, Math.PI]
        }
      },
      Wu = {
        "Wood Hang Glider": {
          ...gu,
          physicsState: {
            type: sE.q.GLIDER,
            tier: sE.l.WOOD
          }
        },
        "Iron Hang Glider": {
          ...gu,
          physicsState: {
            type: sE.q.GLIDER,
            tier: sE.l.IRON
          }
        },
        "Gold Hang Glider": {
          ...gu,
          physicsState: {
            type: sE.q.GLIDER,
            tier: sE.l.GOLD
          }
        },
        "Diamond Hang Glider": {
          ...gu,
          physicsState: {
            type: sE.q.GLIDER,
            tier: sE.l.DIAMOND
          }
        }
      };
    const xu = new Set(Object.values(Ku).map((EE => EE.physicsState.type))),
      Nu = new Set(Object.values(Wu).map((EE => EE.physicsState.type)));

    function Fu(EE) {
      return EE === sE.q.DEFAULT || function(EE) {
        return xu.has(EE) || Nu.has(EE)
      }(EE)
    }
    var wu = XE(38453),
      Gu = XE(25),
      vu = XE(44827),
      nu = XE(41971),
      Vu = XE(38760),
      Yu = XE(44831);
    const ku = {
        now: () => performance.now(),
        after: (EE, mE) => {
          const XE = setTimeout(mE, EE);
          return () => {
            clearTimeout(XE)
          }
        }
      },
      ru = Yu.h / Yu.m * 1e3 + 200;
    class Zu {
      constructor(EE, mE, XE) {
        this.send = EE, this.isSuspended = mE, this.clock = XE, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(EE, mE) {
        const XE = (0, Yu.q)(EE, mE);
        null !== XE && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(EE)}: 100 are already waiting to be sent`) : (this.held.push({
          message: XE,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(XE))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < Yu.h || this.clock.now() - this.sentAt[0] >= ru
      }
      sendNow(EE) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > Yu.h && this.sentAt.shift(), this.send(EE)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= Yu.l) return;
        const EE = this.held.map((EE => {
          let {
            message: mE
          } = EE;
          return mE.mq
        }));
        this.held.length = 0, console.warn(`Dropping ${EE.length} game messages, the oldest held over ${Yu.l} ms: ${JSON.stringify(EE)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const EE = this.isSuspended() ? 250 : this.sentAt[0] + ru - this.clock.now();
        this.cancelFlush = this.clock.after(EE, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const EE = this.held[0];
            this.held.shift(), this.sendNow(EE.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
    var du = XE(4321),
      au = XE.n(du);
    const tu = [1, 1, 1];

    function EO(EE) {
      if (!EE) return [...tu];
      try {
        const [mE, XE, uE] = au()(EE).rgb().array();
        return [mE / 255, XE / 255, uE / 255]
      } catch (mE) {
        return console.warn(`Invalid groundArrowPath colour "${EE}":`, mE), [...tu]
      }
    }
    var mO = XE(38448),
      XO = XE(38439);
    const uO = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      OO = [
        ["ZombieGrunt1", 34],
        ["ZombieGrunt2", 34],
        ["ZombieGrunt3", 34],
        ["ZombieHurt1", 34],
        ["ZombieHurt2", 34],
        ["ZombieHurt3", 34],
        ["ZombieHurt4", 34],
        ["bass", 35],
        ["bassattack", 35],
        ["bd", 35],
        ["bearRoar1", 15],
        ["bearRoar2", 15],
        ["bearRoar3", 15],
        ["bearRoar4", 15],
        ["bearRoar5", 15],
        ["beep", 38],
        ["bigDrumSwish1", 35],
        ["bigDrumSwish2", 35],
        ["bigDrumSwish3", 35],
        ["bow", 45],
        ["bucketEmpty1", 45],
        ["bucketEmpty2", 45],
        ["bucketEmpty3", 45],
        ["bucketFill1", 45],
        ["bucketFill2", 45],
        ["bucketFill3", 45],
        ["bullet_shell_bounce_general_07", 8],
        ["bullet_shell_bounce_general_08", 8],
        ["burp", 45],
        ["cameraShutter", 36],
        ["cannonFire1", 39],
        ["cannonFire2", 39],
        ["cannonFire3", 39],
        ["carCrash", 1],
        ["carDoorClose", 1],
        ["carDoorOpen", 1],
        ["carDriveLoop", 1],
        ["carEngineStart", 1],
        ["carHorn", 1],
        ["carIdleLoop", 1],
        ["carLockChirp", 1],
        ["cashRegister", 40],
        ["catHiss1", 16],
        ["catHiss2", 16],
        ["catHiss3", 16],
        ["catHiss4", 16],
        ["catHurt1", 16],
        ["catHurt2", 16],
        ["catHurt3", 16],
        ["catMeow1", 16],
        ["catMeow2", 16],
        ["catMeow3", 16],
        ["catMeow4", 16],
        ["catMeow5", 16],
        ["caughtFish", 6],
        ["chestClose", 45],
        ["chestOpen", 45],
        ["cloth1", 4],
        ["cloth2", 4],
        ["cloth3", 4],
        ["cloth4", 4],
        ["coinsDrop", 36],
        ["cowHurt1", 17],
        ["cowMoo1", 17],
        ["cowMoo2", 17],
        ["cowMoo3", 17],
        ["croneAttack1", 18],
        ["croneHurt1", 18],
        ["croneIdle1", 18],
        ["crowdAmbience", 2],
        ["crowdCheer", 2],
        ["crowdMurmur", 52],
        ["cryptWhoosh", 3],
        ["deerGrunt1", 19],
        ["deerHurt1", 19],
        ["dogBark1", 20],
        ["dogBark2", 20],
        ["dogBark3", 20],
        ["dogGrowl1", 20],
        ["dogGrowl2", 20],
        ["dogGrowl3", 20],
        ["dogHurt1", 20],
        ["dogHurt2", 20],
        ["doorClose", 45],
        ["doorClose2", 45],
        ["doorKnock", 3],
        ["doorOpen-bloxd1", 45],
        ["doorOpen-bloxd2", 45],
        ["doorbell", 52],
        ["drink", 45],
        ["drumSwish1", 35],
        ["drumSwish2", 35],
        ["eat1", 45],
        ["equip_leather1", 45],
        ["exp_collect", 41],
        ["exp_levelup", 41],
        ["extinguisherSpray", 5],
        ["fallsmall", 42],
        ["fennecYip1", 21],
        ["fennecYip2", 21],
        ["fennecYip3", 21],
        ["fireAlarmBell", 5],
        ["fireBurn", 43],
        ["fireCrackle", 5],
        ["fireTruckHorn", 5],
        ["firecracker1", 44],
        ["firecracker2", 44],
        ["firecracker3", 44],
        ["firecracker4", 44],
        ["futureStrangePulse", 3],
        ["game_start_countdown_01", 7],
        ["game_start_countdown_02", 7],
        ["game_start_countdown_03", 7],
        ["game_start_countdown_final", 7],
        ["gateCreak", 52],
        ["glass1", 4],
        ["glass2", 4],
        ["glass3", 4],
        ["golemGrunt1", 22],
        ["golemGrunt2", 22],
        ["gorillaIdle1", 23],
        ["gorillaIdle2", 23],
        ["gorillaIdle3", 23],
        ["gorillaIdle4", 23],
        ["gorillaRoar1", 23],
        ["grass1", 4],
        ["grass2", 4],
        ["grass3", 4],
        ["grass4", 4],
        ["gravel1", 4],
        ["gravel2", 4],
        ["gravel3", 4],
        ["gravel4", 4],
        ["handcuffsLock", 37],
        ["harp_pling", 35],
        ["hat", 35],
        ["hauntedHorrorImpact", 3],
        ["headshot_04", 8],
        ["headshot_06", 8],
        ["headshot_08", 8],
        ["headshot_11", 8],
        ["hit1", 50],
        ["hit2", 50],
        ["hit3", 50],
        ["hoeTill1", 45],
        ["hoeTill2", 45],
        ["hoeTill3", 45],
        ["hoeTill4", 45],
        ["horrorAccent1", 3],
        ["horrorFright", 3],
        ["horrorMaleDrone", 3],
        ["horseHurt1", 24],
        ["horseHurt2", 24],
        ["horseIdle1", 24],
        ["horseIdle2", 24],
        ["horseIdle3", 24],
        ["indicatorTick", 1],
        ["intensiveRainLoop", 3],
        ["jobComplete", 36],
        ["keysJingle", 52],
        ["kidsPlaying", 52],
        ["knightGrunt1", 25],
        ["knightGrunt2", 25],
        ["knightGrunt3", 25],
        ["laugh1", 46],
        ["laugh2", 46],
        ["laugh3", 46],
        ["lavaEnter", 14],
        ["lavaExit", 14],
        ["lavaFlow", 0],
        ["lavaNear", 14],
        ["lavaPop1", 14],
        ["lavaPop2", 14],
        ["lavaPop3", 14],
        ["levelup", 35],
        ["lowDrum1", 35],
        ["lowDrum2", 35],
        ["lowDrum3", 35],
        ["magicAccent1", 47],
        ["magicAccent2", 47],
        ["magicAccent3", 47],
        ["magicAccent4", 47],
        ["messageReceive", 36],
        ["metalDoorKnock", 3],
        ["ominousBellHit", 3],
        ["parkBirds", 52],
        ["phoneNotify", 36],
        ["phoneTap", 36],
        ["phoneVibrate", 36],
        ["pickUp", 4],
        ["pigHurt1", 26],
        ["pigHurt2", 26],
        ["pigHurt3", 26],
        ["pigOink1", 26],
        ["pigOink2", 26],
        ["pigOink3", 26],
        ["pigOink4", 26],
        ["pigOink5", 26],
        ["pistol_cock_01", 9],
        ["pistol_cock_02", 9],
        ["pistol_cock_03", 9],
        ["pistol_cock_06", 9],
        ["pistol_magazine_load_01", 9],
        ["pistol_magazine_load_02", 9],
        ["pistol_magazine_load_03", 9],
        ["pistol_magazine_unload_01", 9],
        ["pistol_magazine_unload_02", 9],
        ["pistol_magazine_unload_03", 9],
        ["pistol_shot_01", 9],
        ["pistol_shot_02", 9],
        ["pistol_shot_03", 9],
        ["pistol_shot_04", 9],
        ["pistol_shot_05", 9],
        ["pulseFromTheDark", 3],
        ["radioBeep", 37],
        ["radioChatter", 37],
        ["rainLoop", 53],
        ["rainOnRoofLoop", 53],
        ["reaverAttack1", 27],
        ["reaverAttack2", 27],
        ["reaverAttack3", 27],
        ["reaverGrunt1", 27],
        ["reaverGrunt2", 27],
        ["reaverGrunt3", 27],
        ["reel", 6],
        ["refereeWhistle", 2],
        ["reverseBeep", 1],
        ["rifle_cock_01", 10],
        ["rifle_cock_02", 10],
        ["rifle_magazine_load_01", 10],
        ["rifle_magazine_load_02", 10],
        ["rifle_magazine_load_03", 10],
        ["rifle_magazine_unload_01", 10],
        ["rifle_magazine_unload_02", 10],
        ["rifle_magazine_unload_04", 10],
        ["rifle_shot_01", 10],
        ["rifle_shot_02", 10],
        ["rifle_shot_03", 10],
        ["rifle_shot_04", 10],
        ["rocketEngineLoop", 51],
        ["rpgBeltCloth1", 49],
        ["rpgBeltCloth2", 49],
        ["rpgBeltHandle1", 49],
        ["rpgBeltHandle2", 49],
        ["rpgBookClose", 49],
        ["rpgBookFlip1", 49],
        ["rpgBookFlip2", 49],
        ["rpgBookFlip3", 49],
        ["rpgBookOpen", 49],
        ["rpgBookPlace1", 49],
        ["rpgBookPlace2", 49],
        ["rpgBookPlace3", 49],
        ["rpgChop", 49],
        ["rpgCloth1", 49],
        ["rpgCloth2", 49],
        ["rpgCloth3", 49],
        ["rpgCloth4", 49],
        ["rpgCreak1", 49],
        ["rpgCreak2", 49],
        ["rpgCreak3", 49],
        ["rpgDoorClose1", 49],
        ["rpgDoorClose2", 49],
        ["rpgDoorClose3", 49],
        ["rpgDoorClose4", 49],
        ["rpgDoorOpen1", 49],
        ["rpgDoorOpen2", 49],
        ["rpgDrawKnife1", 49],
        ["rpgDrawKnife2", 49],
        ["rpgDrawKnife3", 49],
        ["rpgDropLeather", 49],
        ["rpgFootstep00", 49],
        ["rpgFootstep01", 49],
        ["rpgFootstep02", 49],
        ["rpgFootstep03", 49],
        ["rpgFootstep04", 49],
        ["rpgFootstep05", 49],
        ["rpgFootstep06", 49],
        ["rpgFootstep07", 49],
        ["rpgFootstep08", 49],
        ["rpgFootstep09", 49],
        ["rpgHandleCoins1", 49],
        ["rpgHandleCoins2", 49],
        ["rpgHandleSmallLeather1", 49],
        ["rpgHandleSmallLeather2", 49],
        ["rpgKnifeSlice1", 49],
        ["rpgKnifeSlice2", 49],
        ["rpgMetalClick", 49],
        ["rpgMetalLatch", 49],
        ["rpgMetalPot1", 49],
        ["rpgMetalPot2", 49],
        ["rpgMetalPot3", 49],
        ["runningSteps", 37],
        ["sand1", 4],
        ["sand2", 4],
        ["sand3", 4],
        ["sand4", 4],
        ["seatbeltClick", 1],
        ["semiAuto_cock_01", 11],
        ["semiAuto_cock_02", 11],
        ["semiAuto_cock_03", 11],
        ["semiAuto_cock_04", 11],
        ["semiAuto_cock_05", 11],
        ["semiAuto_first_shot_01", 11],
        ["semiAuto_magazine_load_01", 11],
        ["semiAuto_magazine_load_02", 11],
        ["semiAuto_magazine_load_03", 11],
        ["semiAuto_magazine_load_04", 11],
        ["semiAuto_magazine_load_05", 11],
        ["semiAuto_magazine_unload_01", 11],
        ["semiAuto_magazine_unload_02", 11],
        ["semiAuto_magazine_unload_03", 11],
        ["semiAuto_magazine_unload_04", 11],
        ["semiAuto_shot_01", 11],
        ["semiAuto_shot_02", 11],
        ["semiAuto_shot_03", 11],
        ["semiAuto_shot_04", 11],
        ["semiAuto_shot_05", 11],
        ["semiAuto_shot_06", 11],
        ["semiAuto_shot_07", 11],
        ["semiAuto_shot_08", 11],
        ["semiAuto_tail_only_shot_01", 11],
        ["sheepBaa1", 28],
        ["sheepBaa2", 28],
        ["sheepBaa3", 28],
        ["sheepBaa4", 28],
        ["sheepHurt1", 28],
        ["shopDoorbell", 52],
        ["shotgun_cock_01", 12],
        ["shotgun_cock_02", 12],
        ["shotgun_cock_03", 12],
        ["shotgun_cock_04", 12],
        ["shotgun_cock_05", 12],
        ["shotgun_load_bullet_01", 12],
        ["shotgun_load_bullet_02", 12],
        ["shotgun_load_bullet_03", 12],
        ["shotgun_load_bullet_04", 12],
        ["shotgun_load_bullet_05", 12],
        ["shotgun_load_bullet_06", 12],
        ["shotgun_load_bullet_07", 12],
        ["shotgun_load_bullet_08", 12],
        ["shotgun_shot_01", 12],
        ["shotgun_shot_02", 12],
        ["shotgun_shot_03", 12],
        ["shotgun_shot_04", 12],
        ["sirenChirp", 37],
        ["sirenWail", 37],
        ["sirenYelp", 37],
        ["skeletonRattle1", 29],
        ["skeletonRattle2", 29],
        ["skeletonRattle3", 29],
        ["skeletonRattle4", 29],
        ["snare", 35],
        ["snow1", 4],
        ["snow2", 4],
        ["snow3", 4],
        ["snow4", 4],
        ["sonarBeep", 35],
        ["splash1", 48],
        ["stagGrunt1", 30],
        ["stagHurt1", 30],
        ["stalkerAttack1", 31],
        ["stalkerIdle1", 31],
        ["step_cloth1", 50],
        ["step_cloth2", 50],
        ["step_cloth3", 50],
        ["step_cloth4", 50],
        ["step_grass1", 50],
        ["step_grass2", 50],
        ["step_grass3", 50],
        ["step_grass4", 50],
        ["step_grass5", 50],
        ["step_gravel1", 50],
        ["step_gravel2", 50],
        ["step_gravel3", 50],
        ["step_gravel4", 50],
        ["step_sand2", 50],
        ["step_sand3", 50],
        ["step_sand4", 50],
        ["step_sand5", 50],
        ["step_snow1", 50],
        ["step_snow2", 50],
        ["step_snow3", 50],
        ["step_snow4", 50],
        ["step_stone1", 50],
        ["step_stone2", 50],
        ["step_stone3", 50],
        ["step_stone4", 50],
        ["step_stone5", 50],
        ["step_stone6", 50],
        ["step_wood1", 50],
        ["step_wood2", 50],
        ["step_wood3", 50],
        ["step_wood4", 50],
        ["step_wood5", 50],
        ["step_wood6", 50],
        ["stone1", 4],
        ["stone2", 4],
        ["stone3", 4],
        ["stone4", 4],
        ["stunZap", 37],
        ["submachine_cock_01", 13],
        ["submachine_cock_02", 13],
        ["submachine_cock_03", 13],
        ["submachine_cock_04", 13],
        ["submachine_first_shot_01", 13],
        ["submachine_magazine_load_01", 13],
        ["submachine_magazine_load_02", 13],
        ["submachine_magazine_load_03", 13],
        ["submachine_magazine_load_04", 13],
        ["submachine_magazine_unload_01", 13],
        ["submachine_magazine_unload_02", 13],
        ["submachine_magazine_unload_03", 13],
        ["submachine_shot_01", 13],
        ["submachine_shot_02", 13],
        ["submachine_shot_03", 13],
        ["submachine_shot_04", 13],
        ["submachine_shot_05", 13],
        ["submachine_shot_06", 13],
        ["submachine_shot_07", 13],
        ["submachine_shot_08", 13],
        ["submachine_shot_09", 13],
        ["submachine_tail_only_shot_01", 13],
        ["successfulBowHit", 45],
        ["suspenseRiser", 3],
        ["sweep6", 50],
        ["thunderRain", 53],
        ["tillPurchase", 36],
        ["trapdoorOpen", 45],
        ["trumpetFlare", 35],
        ["trumpetNote1", 35],
        ["trumpetNote2", 35],
        ["trumpetNote3", 35],
        ["tyreScreech", 1],
        ["uiClick", 36],
        ["vanIdleLoop", 1],
        ["warperGrunt1", 32],
        ["warperGrunt2", 32],
        ["warperGrunt3", 32],
        ["warperGrunt4", 32],
        ["warperGrunt5", 32],
        ["warperPhase1", 32],
        ["warperPhase2", 32],
        ["waterBubble1", 14],
        ["waterBubble2", 14],
        ["waterBubble3", 14],
        ["waterDive", 14],
        ["waterEnter1", 14],
        ["waterEnter2", 14],
        ["waterMove", 14],
        ["waterSwim1", 14],
        ["waterSwim2", 14],
        ["waterSwim3", 14],
        ["waterSwim4", 14],
        ["waterUnder", 14],
        ["whistle", 37],
        ["wood1", 4],
        ["wood2", 4],
        ["wood3", 4],
        ["wood4", 4],
        ["wraithGrunt1", 33],
        ["wraithGrunt2", 33],
        ["wraithHurt", 33],
        ["zapAccent1", 3],
        ["zapAccent2", 3]
      ],
      pO = OO.map((EE => {
        let [mE] = EE;
        return mE
      })),
      lO = Uint8Array.from(OO, (EE => {
        let [, mE] = EE;
        return mE
      })),
      UO = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      DO = 8,
      qO = [
        [20, 3],
        [23, 3],
        [26, 2],
        [30, 3],
        [57, 4],
        [83, 2],
        [86, 2],
        [115, 3],
        [125, 4],
        [129, 4],
        [137, 4],
        [171, 3],
        [198, 4],
        [202, 3],
        [205, 3],
        [208, 5],
        [227, 2],
        [229, 3],
        [232, 3],
        [235, 4],
        [292, 4],
        [297, 5],
        [303, 5],
        [308, 4],
        [312, 8],
        [327, 5],
        [332, 8],
        [340, 4],
        [352, 4],
        [362, 4],
        [366, 5],
        [371, 4],
        [375, 4],
        [379, 4],
        [383, 6],
        [389, 6],
        [395, 4],
        [400, 4],
        [405, 4],
        [409, 3],
        [412, 9],
        [442, 3],
        [446, 2],
        [449, 4],
        [455, 4]
      ];
    var CO = XE(13256),
      IO = XE(38410),
      cO = XE(1726),
      LO = XE(38446);
    const MO = "waterEnter",
      eO = "waterDive",
      AO = "waterSwim",
      PO = "waterUnder",
      oO = "waterMove",
      JO = "waterBubble",
      TO = [PO, oO],
      yO = [MO, eO, AO, JO, ...TO];
    var bO = XE(38407),
      HO = XE(962);
    class hO {
      constructor(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : HO.g;
        this.sound = EE, this.onError = mE, this.idle = XE, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = EE => {
          this.cancelIdle = null;
          try {
            if (EE.timeRemaining() >= 1) {
              let EE = this.queue.shift();
              for (; void 0 !== EE && !this.load(EE);) EE = this.queue.shift()
            }
          } catch (mE) {
            this.onError(mE)
          } finally {
            this.schedule()
          }
        }
      }
      preload(EE) {
        const mE = [...EE].sort(((EE, mE) => EE - mE));
        for (const XE of mE) this.asked.has(XE) || (this.asked.add(XE), this.queue.push(XE));
        this.schedule()
      }
      cancel() {
        var EE;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (EE = this.cancelIdle) || void 0 === EE || EE.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(EE) {
        const mE = this.sound(EE, !1),
          XE = this.sound(EE, !0),
          [uE, OE] = "unloaded" === mE.state() && "unloaded" !== XE.state() ? [XE, mE] : [mE, XE],
          pE = this.gen,
          lE = () => {
            try {
              pE === this.gen && "unloaded" === OE.state() && OE.load()
            } catch (EE) {
              this.onError(EE)
            }
          },
          UE = uE.state();
        return "unloaded" === UE ? (uE.once("load", lE), uE.load(), !0) : "unloaded" === OE.state() && ("loading" === UE ? (uE.once("load", lE), !1) : (OE.load(), !0))
      }
    }
    var jO = XE(43720);

    function zO(EE) {
      var mE;
      const XE = function(EE) {
        let mE = 0,
          XE = pO.length;
        for (; mE < XE;) {
          const uE = mE + XE >>> 1;
          pO[uE] < EE ? mE = uE + 1 : XE = uE
        }
        return mE
      }(EE);
      if ("" === EE || null === (mE = pO[XE]) || void 0 === mE || !mE.startsWith(EE)) return null;
      if (pO[XE] === EE) return [XE, 1];
      let uE = XE + 1;
      for (; uE < pO.length && pO[uE].startsWith(EE);) uE++;
      return [XE, uE - XE]
    }

    function QO(EE) {
      let [mE, XE] = EE, uE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === XE ? mE : mE + Math.floor(uE() * XE)
    }

    function SO(EE) {
      for (const mE of qO)
        if (mE[0] <= EE && EE < mE[0] + mE[1]) return mE;
      return null
    }

    function iO(EE) {
      const mE = [];
      for (const XE of EE) {
        const EE = zO(XE);
        if (null !== EE)
          for (let XE = EE[0]; XE < EE[0] + EE[1]; XE++) mE.push(XE)
      }
      return mE
    }

    function sO(EE) {
      const mE = [];
      for (let XE = 0; XE < lO.length; XE++) lO[XE] === EE && mE.push(XE);
      return mE
    }
    const RO = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      BO = WX.f.QL * WX.f.playerEyeToHeightRatio,
      fO = [0, 0, -1, 0, 1, 0],
      KO = uO.indexOf("note");

    function gO(EE) {
      return EE >= 0 ? Math.min(1, EE) : 0
    }
    class WO {
      constructor(EE, mE, XE, uE, OE) {
        this.group = EE, this.loudness = mE, this.startMs = XE, this.howl = uE, this.host = OE, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const EE = this.host.alive(this.id);
        return EE ? 1e3 * this.howl.duration(this.id) / EE.rate : 0
      }
      isAlive() {
        return void 0 !== this.host.alive(this.id)
      }
      canStop() {
        return this.isAlive() && (this.direct || this.host.started(this.id)) && this.howl.playing(this.id) && !this.howl._playLock
      }
      stop() {
        this.host.drop(this.id)
      }
    }
    class xO {
      constructor(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          uE = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = EE, this.listener = mE, this.now = XE, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new bO.b, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: EE => this.aliveVoice(EE),
          started: EE => this.started.has(EE),
          drop: EE => {
            var mE;
            null === (mE = this.live.get(EE)) || void 0 === mE || mE.howl.stop(EE), this.forget(EE)
          }
        }, this.handlers = {
          playSound: (EE, mE, XE, uE, OE, pE, lE, UE, DE) => {
            if (uE >= pO.length) return;
            const qE = 0 !== (OE & oE.ge.Loop);
            (0, cO.k)("audio") && pO[uE].startsWith("water") && (0, cO.f)("audio", `water: play ${pO[uE]} volume ${lE.toFixed(2)}${qE?" loop":""}${OE&oE.ge.TwoD?"":" spatial (not the local player's)"}`), OE & oE.ge.TwoD ? this.start(uE, !1, lE, pE, UE, qE, SO(uE)) : this.startSpatial(uE, lE, pE, UE, qE, EE, mE, XE, DE, this.earDistSq(EE, mE, XE), SO(uE))
          },
          soundPos: (EE, mE, XE, uE) => {
            const OE = this.core.get(uE);
            var pE;
            void 0 !== OE && (null === (pE = this.live.get(OE)) || void 0 === pE || pE.howl.pos(XE, mE, EE, OE))
          },
          soundSet: (EE, mE, XE, uE) => {
            const OE = this.core.get(EE),
              pE = void 0 === OE ? void 0 : this.live.get(OE);
            void 0 !== OE && pE && (this.setRel(OE, mE), pE.rate = XE, pE.howl.rate(XE, OE), pE.spatial && pE.howl.pannerAttr({
              refDistance: uE
            }, OE))
          },
          soundFade: (EE, mE, XE, uE) => {
            const OE = this.core.get(EE);
            void 0 !== OE && this.fade(OE, mE, XE, 0 !== (uE & oE.ee.StopAfter))
          },
          soundStop: EE => {
            const mE = this.core.get(EE);
            var XE;
            void 0 !== mE && (null === (XE = this.live.get(mE)) || void 0 === XE || XE.howl.stop(mE), this.forget(mE))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new hO(((EE, mE) => this.howl(EE, mE)), (EE => {
          this.errors++, console.error("Audio preload failed", EE)
        }), uE)
      }
      preload(EE) {
        this.loader.preload(EE)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let EE = 0; EE < pO.length; EE++) {
          if (IO.c.has(uO[lO[EE]])) continue;
          const mE = [];
          for (const XE of [!1, !0]) {
            const uE = NO(EE, XE),
              OE = this.howls.get(uE);
            void 0 !== OE && "loading" !== OE.state() && mE.push({
              key: uE,
              howl: OE
            })
          }
          if (mE.some((EE => {
              let {
                howl: mE
              } = EE;
              return "loaded" === mE.state()
            })))
            for (const {
                key: EE,
                howl: XE
              }
              of mE) this.howls.delete(EE), "loaded" === XE.state() ? (0, CO.h)(XE) : XE.unload()
        }
      }
      onAudioEvent(EE, mE, XE, uE) {
        if (EE < oE.l.PlaySound || EE > oE.l.SoundReset) return !1;
        try {
          return (0, oE.ne)(EE, mE, XE, uE, this.handlers)
        } catch (OE) {
          return this.errors++, console.error("Audio event failed", OE), !0
        }
      }
      applyListener(EE) {
        const mE = 0 !== oE.w.underwater(EE, 0);
        mE !== this.underwater && (this.underwater = mE, this.listener.muffle(mE));
        const XE = 0 !== oE.w.waterNear(EE, 0);
        if (XE !== this.waterNear && (this.waterNear = XE, XE)) try {
          for (const EE of iO(TO)) {
            const mE = this.howl(EE, !1);
            "unloaded" === mE.state() && mE.load()
          }
        } catch (pE) {
          this.errors++, console.error("Audio preload failed", pE)
        }
        const uE = this.nextPose;
        for (let lE = 0; lE < 3; lE++) uE[2 - lE] = oE.w.listener(EE, 0, lE), uE[5 - lE] = oE.w.forward(EE, 0, lE), uE[8 - lE] = oE.w.up(EE, 0, lE);
        0 === uE[3] && 0 === uE[4] && 0 === uE[5] && uE.set(this.posed ? this.pose.subarray(3) : fO, 3);
        for (let lE = 0; lE < 9; lE++)
          if (!Number.isFinite(uE[lE])) return;
        const OE = this.pose;
        if (this.posed) {
          let EE = !0;
          for (let mE = 0; mE < 9 && EE; mE++) EE = uE[mE] === OE[mE];
          if (EE) return
        }
        this.listener.apply(uE) && (OE.set(uE), this.posed = !0)
      }
      playGame(EE, mE, XE, uE, OE, pE, lE) {
        const UE = zO(EE);
        if (null === UE) return jO.c;
        const DE = QO(UE),
          qE = UE[1] > 1 ? UE : null;
        if (!XE) {
          const {
            howl: EE,
            id: XE
          } = this.start(DE, !1, mE, 0, 1, lE, qE);
          return this.gameSound(EE, XE, !1)
        }
        const CE = XE[0],
          IE = XE[1] + BO,
          cE = XE[2];
        if (!Number.isFinite(CE) || !Number.isFinite(IE) || !Number.isFinite(cE)) return jO.c;
        let LE;
        if (uE) {
          const EE = CE - uE[0],
            mE = IE - uE[1],
            XE = cE - uE[2];
          if (LE = EE * EE + mE * mE + XE * XE, LE > OE * OE) return jO.c
        } else LE = this.earDistSq(CE, IE, cE);
        const ME = this.startSpatial(DE, mE, 0, 1, lE, CE, IE, cE, pE, LE, qE);
        return ME ? this.gameSound(ME.howl, ME.id, !0) : jO.c
      }
      setMaster(EE, mE) {
        this.level = gO(EE);
        const XE = mE ? this.level : 0;
        if (XE !== this.master) {
          this.master = XE;
          for (const [EE, mE] of this.live) mE.fadeMs = 0, mE.gain = mE.rel * this.master, (0, CO.f)(mE.howl, mE.gain, EE)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const mE of [...this.core.values()]) {
          var EE;
          null === (EE = this.live.get(mE)) || void 0 === EE || EE.howl.stop(mE)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [EE, mE] of [...this.live]) mE.howl.stop(EE), this.forget(EE);
        this.core.clear()
      }
      gameSound(EE, mE, XE) {
        const uE = {
          stop: () => (this.live.has(mE) && EE.stop(mE), uE),
          fade: (EE, XE, OE) => {
            var pE, lE;
            const UE = this.level > 0 ? XE / this.level : XE > 0 && null !== (pE = null === (lE = this.live.get(mE)) || void 0 === lE ? void 0 : lE.rel) && void 0 !== pE ? pE : 0;
            return this.fade(mE, UE, OE, !1), uE
          },
          rate: XE => {
            const OE = this.live.get(mE);
            return OE && (OE.rate = function(EE) {
              return EE > 0 && EE < 1 / 0 ? EE : 1
            }(XE), EE.rate(OE.rate, mE)), uE
          },
          getVolume: () => {
            var EE, XE;
            return (null !== (EE = null === (XE = this.live.get(mE)) || void 0 === XE ? void 0 : XE.rel) && void 0 !== EE ? EE : 0) * this.level
          },
          getRelativeVolume: () => {
            var EE, XE;
            return null !== (EE = null === (XE = this.live.get(mE)) || void 0 === XE ? void 0 : XE.rel) && void 0 !== EE ? EE : 0
          },
          setRelativeVolume: EE => (this.setRel(mE, EE), uE),
          setPannerAttr: OE => {
            if (XE && this.live.has(mE)) {
              const XE = {
                ...RO,
                refDistance: wu.f
              };
              for (const [EE, mE] of Object.entries(OE)) "number" !== typeof mE && "string" !== typeof mE || (XE[EE] = mE);
              EE.pannerAttr({
                coneOuterAngle: XE.coneOuterAngle
              }, mE), EE.pannerAttr(XE, mE)
            }
            return uE
          },
          setPosition: OE => (XE && this.live.has(mE) && Number.isFinite(OE[0] + OE[1] + OE[2]) && EE.pos(OE[2], OE[1], OE[0], mE), uE),
          setMuffle: XE => (this.live.has(mE) && this.listener.muffleSound(EE, mE, XE), uE)
        };
        return uE
      }
      startSpatial(EE, mE, XE, uE, OE, pE, lE, UE, DE, qE, CE) {
        const IE = this.howl(EE, !0);
        let cE = null;
        if (!OE) {
          if (this.failed.has(IE)) return null;
          const XE = lO[EE] === KO ? null : (0, bO.j)(pO[EE]),
            uE = (0, bO.f)(gO(mE), Math.sqrt(qE), DE);
          if (cE = new WO(XE, uE, this.now(), IE, this.voiceHost), !this.voices.admit(cE)) return null
        }
        this.loadOnFirstPlay(IE, CE, !0);
        const LE = function(EE, mE, XE, uE, OE) {
          if ("loaded" !== EE.state() || 0 !== EE._queue.length || !Number.isFinite(mE + XE + uE)) return OE();
          EE._pos = [uE, XE, mE];
          try {
            return OE()
          } finally {
            EE._pos = null
          }
        }(IE, pE, lE, UE, (() => this.start(EE, !0, mE, XE, uE, OE, CE)));
        return cE && (cE.id = LE.id, cE.direct = "loaded" === IE.state() && !IE._playLock), IE.pannerAttr({
          coneOuterAngle: 360
        }, LE.id), IE.pannerAttr({
          ...RO,
          refDistance: DE
        }, LE.id), IE.pos(UE, lE, pE, LE.id), !OE && this.posed && (0, LO.i)() && (0, LO.h)(uO[lO[EE]], pO[EE], pE - this.pose[2], UE - this.pose[0]), LE
      }
      aliveVoice(EE) {
        const mE = this.live.get(EE);
        if (!mE) return;
        const XE = mE.howl._soundById(EE);
        if (XE && !XE._ended) return mE;
        this.forget(EE)
      }
      earDistSq(EE, mE, XE) {
        if (!this.posed) return 0;
        const uE = EE - this.pose[2],
          OE = mE - this.pose[1],
          pE = XE - this.pose[0];
        return uE * uE + OE * OE + pE * pE
      }
      start(EE, mE, XE, uE, OE, pE, lE) {
        const UE = gO(XE),
          DE = this.howl(EE, mE);
        this.loadOnFirstPlay(DE, lE, mE);
        const qE = DE.play(CO.b),
          CE = UE * this.master;
        return (0, CO.f)(DE, CE, qE), this.live.set(qE, {
          howl: DE,
          rel: UE,
          gain: CE,
          fadeFrom: CE,
          fadeAt: 0,
          fadeMs: 0,
          rate: OE,
          handle: uE,
          spatial: mE,
          stopTimer: void 0
        }), 0 !== uE && this.core.set(uE, qE), 1 !== OE && DE.rate(OE, qE), pE && DE.loop(!0, qE), {
          howl: DE,
          id: qE
        }
      }
      loadOnFirstPlay(EE, mE, XE) {
        "unloaded" === EE.state() && (EE.load(), null !== mE && this.loadPick(mE, XE))
      }
      loadPick(EE, mE) {
        let [XE, uE] = EE;
        for (let pE = XE; pE < XE + uE; pE++) {
          var OE;
          const EE = this.howl(pE, mE);
          "unloaded" === EE.state() && "loading" !== (null === (OE = this.howls.get(NO(pE, !mE))) || void 0 === OE ? void 0 : OE.state()) && EE.load()
        }
      }
      howl(EE, mE) {
        const XE = NO(EE, mE);
        let uE = this.howls.get(XE);
        if (!uE) {
          const OE = this.createHowl(pO[EE], mE);
          OE.on("end", (EE => {
            OE.loop(EE) || this.forget(EE)
          })), OE.on("stop", (EE => {
            this.forget(EE)
          })), OE.on("play", (EE => {
            this.live.has(EE) && this.started.add(EE)
          })), OE.on("loaderror", (EE => {
            if ("loaded" !== OE.state()) {
              this.failed.add(OE);
              for (const [EE, mE] of this.live) mE.howl === OE && this.forget(EE)
            } else "number" === typeof EE && this.forget(EE)
          })), this.howls.set(XE, OE), uE = OE
        }
        return uE
      }
      setRel(EE, mE) {
        const XE = this.live.get(EE);
        XE && (FO(XE), XE.fadeMs = 0, XE.rel = gO(mE), XE.gain = XE.rel * this.master, (0, CO.f)(XE.howl, XE.gain, EE))
      }
      fade(EE, mE, XE, uE) {
        const OE = this.live.get(EE);
        if (!OE) return;
        FO(OE);
        const {
          howl: pE
        } = OE, lE = this.gainNow(OE);
        OE.rel = gO(mE), OE.gain = OE.rel * this.master;
        const UE = XE > 0 ? Math.min(XE, 65535) : 0,
          DE = "loaded" !== pE.state() || pE._playLock,
          qE = 0 === UE || lE === OE.gain || DE && pE._queue.some((EE => "fade" === EE.event));
        OE.fadeMs = qE ? 0 : UE, qE ? (0, CO.f)(pE, OE.gain, EE) : (OE.fadeFrom = lE, OE.fadeAt = this.now(), pE.fade(lE, OE.gain, UE, EE)), uE && (qE ? pE.stop(EE) : OE.stopTimer = setTimeout((() => {
          OE.stopTimer = void 0, pE.stop(EE)
        }), UE))
      }
      gainNow(EE) {
        if (EE.fadeMs > 0) {
          const mE = (this.now() - EE.fadeAt) / EE.fadeMs;
          if (mE < 1) return EE.fadeFrom + (EE.gain - EE.fadeFrom) * Math.max(0, mE);
          EE.fadeMs = 0
        }
        return EE.gain
      }
      forget(EE) {
        this.started.delete(EE);
        const mE = this.live.get(EE);
        mE && (FO(mE), this.live.delete(EE), 0 !== mE.handle && this.core.get(mE.handle) === EE && this.core.delete(mE.handle))
      }
    }

    function NO(EE, mE) {
      return 2 * EE + (mE ? 1 : 0)
    }

    function FO(EE) {
      void 0 !== EE.stopTimer && (clearTimeout(EE.stopTimer), EE.stopTimer = void 0)
    }
    var wO = XE(43542);

    function GO(EE, mE) {
      return mE.set(EE), mE
    }
    class vO {
      constructor(EE, mE, XE, uE) {
        this.key = EE, this.model = mE, this.host = uE, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.vG = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.KL = !1, this.capacity = Math.max(1, Math.ceil(XE)), this.records = new Float32Array(this.capacity * Eu.e), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * oE.vc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(uE.cmd())
      }
      setOrigin(EE, mE, XE) {
        this.origin[0] = EE, this.origin[1] = mE, this.origin[2] = XE
      }
      markDirty(EE) {
        !this.KL && EE >= 0 && EE < this.capacity && EE < oE.vc.Max && this.JF(EE, EE + 1)
      }
      commit(EE) {
        if (this.KL) return;
        (EE = Math.min(Math.max(Math.floor(EE), 0), this.capacity, oE.vc.Max)) > this.count && this.JF(this.count, EE), this.count = EE;
        const {
          origin: mE,
          sentOrigin: XE,
          dirtyList: uE
        } = this, OE = this.vG !== EE, pE = XE[0] !== mE[0] || XE[1] !== mE[1] || XE[2] !== mE[2];
        if (0 === uE.length && !OE && !pE) return;
        const lE = this.host.cmd();
        if (!lE || !this.make(lE)) return;
        const UE = uE.length,
          {
            records: DE,
            tailView: qE
          } = this;
        for (let CE = 0; CE < UE; CE++) {
          const EE = uE[CE],
            mE = EE * Eu.e,
            XE = CE * oE.vc.Bytes,
            OE = 0 !== DE[mE + Eu.h] ? oE.vc.Hidden : 0;
          qE.setUint32(XE, (EE | OE) >>> 0, !0), qE.setFloat32(XE + 4, DE[mE], !0), qE.setFloat32(XE + 8, DE[mE + 1], !0), qE.setFloat32(XE + 12, DE[mE + 2], !0)
        }
        if ((0, oE.Ve)(lE, 0, this.key, EE, mE, UE, this.tailOf(UE))) {
          for (let EE = 0; EE < UE; EE++) this.isDirty[uE[EE]] = 0;
          uE.length = 0, this.vG = EE, XE[0] = mE[0], XE[1] = mE[1], XE[2] = mE[2]
        }
      }
      grow(EE) {
        (EE = Math.ceil(EE)) <= this.capacity || this.KL || (this.records = GO(this.records, new Float32Array(EE * Eu.e)), this.isDirty = GO(this.isDirty, new Uint8Array(EE)), this.tail = new Uint8Array(EE * oE.vc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = EE)
      }
      dispose() {
        this.KL || (this.KL = !0, this.host.KL(this, this.made ? this.key : null))
      }
      make(EE) {
        if (!this.made && EE) {
          const {
            item: mE,
            scale: XE,
            yaw: uE
          } = this.model;
          this.made = (0, oE._e)(EE, 0, this.key, mE, XE, uE)
        }
        return this.made
      }
      tailOf(EE) {
        const mE = EE * oE.vc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === mE || (this.tailCut = this.tail.subarray(0, mE)), this.tailCut
      }
      JF(EE, mE) {
        const {
          dirtyList: XE,
          isDirty: uE
        } = this;
        for (let OE = EE; OE < mE; OE++) 0 === uE[OE] && (uE[OE] = 1, XE.push(OE))
      }
    }
    var nO = XE(44838);
    const VO = new TextEncoder,
      YO = new Uint8Array(0),
      kO = [0, 0, 0];
    class rO {
      constructor(EE, mE) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: EE,
          serverId: mE,
          owes: EE => {
            this.owing.add(EE)
          },
          settled: (EE, mE) => {
            this.owing.delete(EE), mE && this.live.delete(EE)
          }
        }
      }
      create(EE, mE) {
        return function(EE) {
          return ME.i.includes(EE)
        }(EE) ? this.add({
          lifeform: cE.g.indexOf(EE)
        }, mE) : null
      }
      createCosmetic(EE, mE) {
        const XE = nO.COSMETIC_MODEL_KEYS.get(EE);
        return void 0 === XE ? null : this.add({
          attachment: XE
        }, mE)
      }
      add(EE, mE) {
        const XE = new ZO(++this.keys, EE, mE, this.host);
        return this.live.add(XE), XE
      }
      disposeAll() {
        for (const EE of [...this.live]) EE.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const EE = this.host.cmd();
        for (const mE of this.owing)
          if (!mE.sync(EE)) return
      }
    }
    class ZO {
      constructor(EE, mE, XE, uE) {
        this.key = EE, this.source = mE, this.scale = XE, this.host = uE, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = YO, this.perch = null, this.opacity = 1, this.owed = 1, this.KL = !1, this.sync()
      }
      setPose(EE, mE) {
        this.KL || (this.feet[0] = EE[0], this.feet[1] = EE[1], this.feet[2] = EE[2], this.yaw = mE, this.owed |= 2, this.sync())
      }
      setVisible(EE) {
        this.KL || EE === this.visible || (this.visible = EE, this.owed |= 4, this.sync())
      }
      setClip(EE) {
        this.KL || EE === this.clip || (this.clip = EE, this.clipBytes = null === EE ? YO : VO.encode(EE), this.owed |= 16, this.sync())
      }
      setPerch(EE) {
        this.KL || (this.perch = EE, this.owed |= 32, this.sync())
      }
      setOpacity(EE) {
        !this.KL && EE !== this.opacity && Number.isFinite(EE) && (this.opacity = EE, this.owed |= 64, this.sync())
      }
      dispose() {
        this.KL || (this.KL = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(EE) ? (this.host.settled(this, this.KL), !0) : (this.host.owes(this), !1)
      }
      write(EE) {
        if (!EE) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, oE.jf)(EE, 0, this.key, this.source.lifeform, this.scale) : (0, oE.ze)(EE, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: mE,
          perch: XE
        } = this, uE = (2 & mE ? oE.Xc.Pose : 0) | (4 & mE ? oE.Xc.Visible : 0) | (16 & mE ? oE.Xc.Clip : 0) | (32 & mE ? oE.Xc.Perch : 0) | (64 & mE ? oE.Xc.Opacity : 0);
        if (0 !== uE) {
          var OE, pE;
          if (!(0, oE.ff)(EE, 0, this.key, uE, this.visible ? 1 : 0, XE ? 1 : 0, this.feet, this.yaw, XE ? this.host.serverId(XE.wO) : 0, null !== (OE = null === XE || void 0 === XE ? void 0 : XE.offset) && void 0 !== OE ? OE : kO, null !== (pE = null === XE || void 0 === XE ? void 0 : XE.yaw) && void 0 !== pE ? pE : 0, this.opacity, 16 & mE ? this.clipBytes : YO)) return !1;
          this.owed &= -119
        }
        if (8 & this.owed) {
          if (!(0, oE.cf)(EE, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var dO = XE(43864);

    function aO(EE, mE, XE, uE) {
      return (0, dO.c)(), (0, oE.eg)(EE, mE, XE, uE)
    }
    var tO = XE(43536),
      Ep = XE(43876);
    const mp = [0, 0, 0],
      Xp = [0, 0, 0],
      Op = [0, 0, 0],
      pp = [0, 0, 0],
      lp = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      Up = [0, 0, 0],
      Dp = [0, 0],
      qp = [1, 1, 1],
      Cp = 1 / 3;
    const Ip = mu.g;

    function cp(EE) {
      const mE = mu.c[EE],
        XE = mE && mu.g[mE.mainMultiblock];
      return XE && {
        main: XE,
        x: mE.compX,
        y: mE.compY,
        z: mE.compZ
      }
    }

    function Lp(EE) {
      if (null === EE || void 0 === EE) return oE.fd;
      const mE = +EE;
      return Number.isInteger(mE) && mE >= -2147483648 && mE <= 2147483647 && String(mE) === String(EE) ? mE : oE.fd
    }

    function Mp(EE, mE, XE) {
      return (0, oE.kg)(EE, 0, mE, null !== XE && void 0 !== XE ? XE : Number.NaN)
    }
    class ep {
      constructor(EE) {
        this.deps = EE, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new rO((() => this.deps.cmd()), Lp), this.owedFrees = [], this.pendingStyle = void 0, this.pendingLava = new Float32Array(4 * Eu.j), this.lavaOwed = !1, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new Zu((EE => {
          const mE = this.deps.sendCmd();
          null !== mE && aO(mE, 0, tO.d.GameCodeMessage, (0, jX.f)((0, tO.B)(EE)))
        }), (() => this.deps.connectionSuspended()), ku), this.poolHost = {
          cmd: () => this.deps.cmd(),
          KL: (EE, mE) => {
            this.livePools.delete(EE), null !== mE && (this.owedFrees.push(mE), this.flushOwed())
          }
        }, this.api = EE.api, this.live = EE.live, this.chunks = EE.chunks, this.items = EE.items, this.tables = EE.tables
      }
      isLocal(EE) {
        return null !== EE && void 0 !== EE && +EE === this.api.localId
      }
      assertLocal(EE, mE) {
        if (!this.isLocal(EE)) throw new Error(`Attempted to ${mE} for a player that is not the local player`)
      }
      Fy(EE) {
        const mE = this.api.Fy(EE);
        if (!mE) throw new Error(`Entity ${EE} has no replicated position`);
        return mE
      }
      checkValid(EE) {
        return !!this.deps.isSessionLive() && (null === EE || void 0 === EE || this.api.checkValid(EE))
      }
      isAlive(EE) {
        return !1 !== this.api.isAlive(EE)
      }
      getItemStat(EE, mE, XE) {
        return this.isLocal(EE) || null !== EE && "Player" === this.api.getEntityType(EE) ? this.tables.getItemStat(mE, XE) : this.tables.getDefaultItemStat(mE, XE)
      }
      getClientOption(EE, mE) {
        return this.assertLocal(EE, "get a client option"), this.tables.getClientOption(mE)
      }
      openShop(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          XE = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(EE, "open shop"), DE.n.DI("showShopFromServer", {
          toggle: mE,
          rp: XE
        }, !0)
      }
      sendMessage(EE, mE, XE) {
        this.assertLocal(EE, "send a message");
        const uE = "string" === typeof mE ? [{
          str: mE,
          style: XE
        }] : mE;
        DE.n.DI("chat", {
          content: uE
        }, !0)
      }
      getEntityType(EE) {
        return this.api.getEntityType(EE)
      }
      getEntityName(EE) {
        const mE = Lp(EE);
        return mE === oE.fd ? void 0 : (0, wO.h)(this.api, mE)
      }
      hasEffect(EE, mE) {
        const XE = Lp(EE);
        return XE !== oE.fd && (0, wO.g)(this.api, XE, mE)
      }
      getMetaInfo(EE) {
        return this.tables.getMetaInfo(EE)
      }
      getPlayerDbId(EE) {
        return this.assertLocal(EE, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(EE, mE, XE) {
        if (!this.chunks.dataCleared(EE, mE, XE)) return (0, wO.d)(this.api, EE, mE, XE)
      }
      cc(EE, mE, XE, uE) {
        this.setBlockId(EE, mE, XE, this.tables.getItemId(uE))
      }
      setOtherEntitySetting(EE, mE, XE, uE) {
        if (!this.isLocal(EE)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(oE.sd, XE)) throw new Error(`Unknown other-entity setting ${XE}`);
        const OE = oE.sd[XE],
          pE = Lp(mE);
        if (pE === oE.fd || !this.deps.beforeWrite()) return;
        const lE = (0, jX.f)(uE);
        if (lE.length > 16384) throw new Error(`The other-entity setting ${XE}'s value is over 16384 bytes`);
        const UE = this.api.memoryView(Uint8Array, this.api.scratch(), lE.length, "set_other_entity_setting's value");
        UE && (UE.set(lE), this.api.queries.setOtherEntitySetting(pE, OE, lE.length))
      }
      getPositionView(EE) {
        return this.live.position(+EE)
      }
      readDrawnPosition(EE, mE) {
        return this.api.readDrawnPosition(Lp(EE), mE)
      }
      getDrawnHeading(EE) {
        const mE = this.drawnEntity(EE);
        if (!mE) return null;
        if (1 === oE.pb.headingIsDrawn(mE, 0)) return oE.pb.heading(mE, 0);
        const XE = this.api.apiView;
        return this.isLocal(EE) && 0 === (oE.s.playerFlags(XE, 0) & oE.Qd.FreeCam) ? oE.s.heading(XE, 0) : null
      }
      getDrawnEyeHeight(EE) {
        const mE = this.drawnEntity(EE),
          XE = mE ? oE.pb.eyeHeight(mE, 0) : 0;
        return XE > 0 ? XE : null
      }
      getServerOpacity(EE) {
        const mE = this.drawnEntity(EE);
        return mE ? oE.pb.opacity(mE, 0) : 1
      }
      isArmourPartWorn(EE, mE) {
        const XE = this.drawnEntity(EE);
        return null !== XE && 0 !== (oE.pb.armourWorn(XE, 0) & 1 << cE.e.indexOf(mE))
      }
      drawnEntity(EE) {
        const mE = Lp(EE);
        return mE === oE.fd || this.api.queries.directorEntity(mE) < oE.pb.BYTES ? null : this.api.scratchData(oE.pb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(EE) {
        const mE = Lp(EE);
        return mE !== oE.fd && 1 === this.api.queries.entityDrawn(mE)
      }
      getPlayerIds() {
        return Ep.h.ids()
      }
      getPlayerCosmetics(EE) {
        var mE;
        return null !== (mE = (0, Ep.l)(EE)) && void 0 !== mE ? mE : null
      }
      getLocalPlayerMovement() {
        const EE = oE.s.playerFlags(this.api.apiView, 0);
        return 0 === (EE & oE.Qd.Replay) && this.api.readDrawnPosition(this.api.localId, Op) ? {
          onGround: 0 !== (EE & oE.Qd.OnGround),
          jumpHeld: 0 !== (EE & oE.Qd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return !Fu(EE = this.deps.localPhysicsType()) && EE !== sE.q.SLEEPING;
        var EE
      }
      GV(EE) {
        return this.isLocal(EE) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var EE, mE;
        return "Gun" === (null === (EE = this.aliveHeld()) || void 0 === EE || null === (mE = EE.typeObj) || void 0 === mE ? void 0 : mE.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var EE, mE;
        const XE = (0, nu.b)(Gu.e.get("crosshairGameView"), Gu.e.get("crosshairShownOverride"));
        if (null !== XE) return XE;
        const uE = null === (EE = this.aliveHeld()) || void 0 === EE ? void 0 : EE.typeObj,
          OE = "Gun" === (null === uE || void 0 === uE ? void 0 : uE.type),
          pE = OE || !0 === (null === uE || void 0 === uE ? void 0 : uE.showsAimingUi),
          lE = 0 === (oE.s.playerFlags(this.api.apiView, 0) & oE.Qd.ZoomFirstPerson),
          UE = null !== (mE = this.tables.getClientOption("gunshotOrigin")) && void 0 !== mE ? mE : null;
        return (0, nu.i)({
          gun: OE,
          aimable: pE
        }, lE, (0, Vu.c)(), UE)
      }
      setCrosshairShown(EE) {
        Gu.e.set({
          crosshairShownOverride: EE
        })
      }
      getInventoryFreeSlotCount(EE) {
        return this.isLocal(EE) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(EE) {
        return this.isLocal(EE) ? this.items.selectedSlot : null
      }
      getItemSlot(EE, mE) {
        return this.isLocal(EE) ? this.items.slot(mE) : null
      }
      swapInventorySlots(EE, mE) {
        return this.items.swap(EE, mE)
      }
      isPlayerCrouching(EE) {
        if (this.isLocal(EE)) return 0 !== (oE.s.playerFlags(this.api.apiView, 0) & oE.Qd.Crouching);
        const mE = Lp(EE);
        return mE !== oE.fd && 1 === this.api.queries.entityCrouching(mE)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (oE.s.playerFlags(this.api.apiView, 0) & oE.Qd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.tV()
      }
      getActionRay() {
        const EE = this.api.apiView;
        for (let mE = 0; mE < 3; mE++) lp.origin[mE] = oE.s.FmE(EE, 0, mE), lp.direction[mE] = oE.s.actionDir(EE, 0, mE);
        return lp
      }
      canModifyBlockAt(EE, mE, XE) {
        return 1 === this.api.queries.canModify(EE, mE, XE)
      }
      isSolidToPlayerBlockId(EE) {
        return this.tables.isSolidBlockId(EE) && !this.chunks.isWalkThrough(EE)
      }
      blockNameToBlockId(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(EE, mE)
      }
      blockIdToBlockName(EE) {
        return this.tables.nameOfId(EE)
      }
      wmE(EE, mE, XE, uE, OE) {
        return 1 === this.api.queries.terrainBlocked(uE, EE, mE, XE, Lp(null !== OE && void 0 !== OE ? OE : null))
      }
      getChunkVersion(EE, mE, XE) {
        return this.chunks.version(EE, mE, XE)
      }
      scanBlocks(EE, mE, XE, uE, OE, pE, lE, UE) {
        return this.chunks.scan(EE, mE, XE, uE, OE, pE, lE, UE)
      }
      readColumnTops(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
        this.chunks.columnTops(EE, mE, XE, uE, OE, pE, lE, UE, DE)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(EE, mE, XE) {
        return this.chunks.isLoaded(EE, mE, XE)
      }
      getBlockId(EE, mE, XE) {
        return this.chunks.TD(EE, mE, XE)
      }
      playSound(EE, mE, XE, uE, OE) {
        let pE = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(EE)) return null;
        const lE = this.playSoundFrom(mE, XE, OE, pE);
        return 1 === uE ? lE : lE.rate(uE)
      }
      preloadSounds(EE) {
        var mE, XE;
        null === (mE = (XE = this.deps).preloadSounds) || void 0 === mE || mE.call(XE, EE)
      }
      prepareSoundMuffle(EE) {
        (0, mO.f)(EE)
      }
      setLavaMuffle(EE) {
        (0, XO.e)(EE)
      }
      playSoundFrom(EE, mE, XE, uE) {
        var OE, pE;
        const lE = this.deps.playSound;
        if (!lE) return jO.c;
        const UE = null === XE || void 0 === XE ? void 0 : XE.Sm,
          DE = null !== (OE = null === XE || void 0 === XE ? void 0 : XE.maxHearDist) && void 0 !== OE ? OE : wu.d,
          qE = null !== (pE = null === XE || void 0 === XE ? void 0 : XE.refDistance) && void 0 !== pE ? pE : wu.f;
        let CE = null;
        if (Array.isArray(UE)) mp[0] = UE[0], mp[1] = UE[1], mp[2] = UE[2], CE = mp;
        else if (void 0 !== UE && null !== UE) {
          const EE = Lp(UE);
          if (!this.api.isLocal(EE)) {
            if (!this.api.readPosition(EE, mp)) return jO.c;
            CE = mp
          }
        }
        return lE(EE, mE, CE, CE && this.ear(), DE, qE, uE)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, Xp)) Xp[1] += BO;
        else {
          const EE = this.api.apiView;
          if (0 === oE.s.viewProj(EE, 0, 3) && 0 === oE.s.viewProj(EE, 0, 7) && 0 === oE.s.viewProj(EE, 0, 11)) return null;
          for (let mE = 0; mE < 3; mE++) Xp[mE] = oE.s.eye(EE, 0, mE)
        }
        return Number.isFinite(Xp[0] + Xp[1] + Xp[2]) ? Xp : null
      }
      setBlockId(EE, mE, XE, uE) {
        if (!Number.isInteger(uE) || uE < 0 || uE > 65535) throw new Error(`Invalid block id ${uE}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(EE, mE, XE)) return;
        const OE = Math.floor(EE),
          pE = Math.floor(mE),
          lE = Math.floor(XE),
          UE = this.predictedCells(OE, pE, lE, uE);
        if (1 === this.api.queries.cc(OE, pE, lE, uE)) {
          for (let EE = 0; EE < UE.length; EE += 5) this.chunks.setOverlay(UE[EE], UE[EE + 1], UE[EE + 2], UE[EE + 3], 1 === UE[EE + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      showOwnInFirstPerson(EE) {
        return (0, vu.e)(Gu.e.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, EE)
      }
      createParticles(EE, mE) {
        return this.deps.particles.create(EE, mE)
      }
      playParticleEffect(EE) {
        this.deps.particles.playEffect(EE)
      }
      burstParticlePreset(EE, mE, XE) {
        this.deps.particles.burstPreset(EE, mE, XE)
      }
      createGameMesh(EE, mE, XE) {
        const uE = ++this.meshKeys,
          OE = this.deps.cmd();
        if (!OE) return uE;
        const {
          look: pE,
          colour: lE
        } = function(EE) {
          switch (EE.kind) {
            case void 0:
            case "flatEmissive":
              return EE.onTop ? {
                look: oE._b.FlatOnTop,
                colour: [...EE.rgb, EE.alpha]
              } : EE.opaque ? {
                look: oE._b.FlatOpaque,
                colour: [...EE.rgb, 1]
              } : {
                look: oE._b.Flat,
                colour: [...EE.rgb, EE.alpha]
              };
            case "chevronPath":
              return {
                look: oE._b.Chevrons, colour: [...EO(EE.colour), EE.alpha]
              };
            case "furnaceFire":
              return {
                look: oE._b.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(mE), UE = Math.floor(EE.positions.length / 3), DE = function(EE, mE) {
          const XE = Math.floor(EE.positions.length / 3),
            uE = EE.indices.length,
            OE = XE * (mE ? 5 : 3),
            pE = new Uint8Array(4 * (OE + uE)),
            lE = new DataView(pE.buffer);
          for (let qE = 0; qE < 3 * XE; qE++) lE.setFloat32(4 * qE, EE.positions[qE], !0);
          if (mE) {
            var UE;
            const mE = null !== (UE = EE.uvs) && void 0 !== UE ? UE : [];
            for (let EE = 0; EE < 2 * XE; EE++) {
              var DE;
              lE.setFloat32(4 * (3 * XE + EE), null !== (DE = mE[EE]) && void 0 !== DE ? DE : 0, !0)
            }
          }
          for (let qE = 0; qE < uE; qE++) lE.setUint32(4 * (OE + qE), EE.indices[qE], !0);
          return pE
        }(EE, (0, Eu.k)(mE));
        return (0, oE.Je)(OE, 0, uE, pE, lE, XE, UE, EE.indices.length, DE) && this.liveMeshes.add(uE), uE
      }
      setGameMesh(EE, mE) {
        var XE;
        const uE = this.deps.cmd();
        if (!uE) return;
        let OE = 0;
        mE.anchor && (OE |= oE.cc.Anchor, Up[0] = mE.anchor[0], Up[1] = mE.anchor[1], Up[2] = mE.anchor[2]), void 0 !== mE.visible && (OE |= oE.cc.Visible), mE.uvOffset && (OE |= oE.cc.UvOffset, Dp[0] = mE.uvOffset[0], Dp[1] = mE.uvOffset[1]);
        const pE = null !== (XE = mE.visibility) && void 0 !== XE ? XE : 1;
        void 0 !== mE.visibility && (OE |= oE.cc.Visibility), mE.scale && (OE |= oE.cc.Scale, qp[0] = mE.scale[0], qp[1] = mE.scale[1], qp[2] = mE.scale[2]), 0 !== OE && (0, oE.Qe)(uE, 0, EE, OE, mE.visible ? 1 : 0, Up, Dp, pE, qp)
      }
      disposeGameMesh(EE) {
        const mE = this.deps.cmd();
        mE && !(0, oE.Ne)(mE, 0, EE) || this.liveMeshes.delete(EE)
      }
      hasPackModel(EE) {
        var mE, XE, uE;
        return null !== (mE = null === (XE = (uE = this.deps).hasPackModel) || void 0 === XE ? void 0 : XE.call(uE, EE)) && void 0 !== mE && mE
      }
      disposeGameOutput() {
        const EE = EE => {
          try {
            EE()
          } catch (mE) {
            console.error("Error freeing client game output", mE)
          }
        };
        for (const mE of [...this.liveMeshes]) EE((() => {
          this.disposeGameMesh(mE)
        }));
        for (const mE of [...this.livePools]) EE((() => {
          mE.dispose()
        }));
        EE((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), EE((() => {
          this.setGroundArrowStyle(null)
        })), EE((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), EE((() => {
          this.setCrosshairShown(null)
        })), EE((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), EE((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(EE, mE) {
        const XE = this.tables.idOf(EE.item);
        if (void 0 === XE) return null;
        const uE = new vO(++this.poolKeys, {
          item: XE,
          scale: EE.scale,
          yaw: EE.yaw
        }, mE, this.poolHost);
        return this.livePools.add(uE), uE
      }
      createMobModel(EE, mE) {
        return this.mobModels.create(EE, mE)
      }
      createCosmeticModel(EE, mE) {
        return this.mobModels.createCosmetic(EE, mE)
      }
      setRouteChevrons(EE) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !EE || 0 === EE.cells.length) return;
        const mE = `${EE.colour} ${EE.alpha}`;
        mE !== this.routeLook && (this.routeLook = mE, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(EE) {
          const [mE, XE, uE] = EE[0].pos, OE = [], pE = [], lE = [];
          return EE.forEach(((EE, UE) => {
            let {
              pos: DE,
              way: [qE, CE]
            } = EE;
            const IE = DE[0] - mE + .5,
              cE = DE[1] - XE + .04,
              LE = DE[2] - uE + .5,
              [ME, eE] = [.35 * -CE, .35 * qE],
              [AE, PE] = [UE * Cp, (UE + 1) * Cp],
              oE = OE.length / 3;
            OE.push(IE - .5 * qE + ME, cE, LE - .5 * CE + eE), OE.push(IE - .5 * qE - ME, cE, LE - .5 * CE - eE), OE.push(IE + .5 * qE + ME, cE, LE + .5 * CE + eE), OE.push(IE + .5 * qE - ME, cE, LE + .5 * CE - eE), pE.push(0, AE, 1, AE, 0, PE, 1, PE), lE.push(oE, oE + 1, oE + 2, oE + 1, oE + 3, oE + 2)
          })), {
            positions: OE,
            uvs: pE,
            indices: lE
          }
        }(EE.cells), {
          kind: "chevronPath",
          colour: EE.colour,
          alpha: EE.alpha
        }, EE.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(EE) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(EE, 250) / 1e3 * 1.2 * Cp) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(EE) {
        this.pendingStyle = EE, this.flushOwed()
      }
      setLavaLights(EE, mE) {
        const XE = 4 * Math.max(0, Math.min(mE, Eu.j));
        for (let uE = 0; uE < this.pendingLava.length; uE++) this.pendingLava[uE] = uE < XE ? EE[uE] : 0;
        this.lavaOwed = !0, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const EE = this.owedFrees;
        if (0 === EE.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn && !this.lavaOwed) return;
        const mE = this.deps.cmd();
        if (!mE) return EE.length = 0, this.pendingFar = void 0, this.pendingTurn = void 0, void(this.lavaOwed = !1);
        let XE = 0;
        for (; XE < EE.length && (0, oE.Ye)(mE, 0, EE[XE]);) XE++;
        EE.splice(0, XE);
        const uE = this.pendingStyle;
        if (void 0 !== uE) {
          (uE ? (0, oE.lg)(mE, 0, uE.width, uE.alpha, 1, uE.endAtSolidFace ? 1 : 0) : (0, oE.lg)(mE, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const OE = this.pendingFar;
        void 0 !== OE && (0, oE.jg)(mE, 0, null !== OE && void 0 !== OE ? OE : 0, null === OE ? 1 : 0) && (this.pendingFar = void 0);
        const pE = this.pendingTurn;
        void 0 !== pE && (0, oE.se)(mE, 0, pE.direction, pE.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, oE.qg)(mE, 0, this.pendingLava) && (this.lavaOwed = !1)
      }
      setNametagOffset(EE, mE) {
        const XE = this.deps.cmd(),
          uE = Lp(EE);
        XE && uE !== oE.fd && (0, oE.tg)(XE, 0, uE, mE)
      }
      setFacingTolerance(EE, mE) {
        const XE = this.deps.cmd(),
          uE = Lp(EE);
        XE && uE !== oE.fd && Mp(XE, uE, mE)
      }
      forEachEntity(EE) {
        const {
          api: mE
        } = this;
        for (let XE = 0; XE < mE.idStr.length; XE++) {
          const uE = mE.idStr[XE];
          null === uE || jE(mE.kinds[XE]) || EE(uE)
        }
      }
      getEntityInfo(EE) {
        return this.deps.entityInfo.get(EE)
      }
      isEntityInteractable(EE) {
        const mE = Lp(EE);
        return mE !== oE.fd && 1 === this.api.queries.entityInteractable(mE)
      }
      isLocalPlayer(EE) {
        return this.isLocal(EE)
      }
      getLineOwner(EE) {
        var mE;
        const XE = null === (mE = this.deps.entityInfo.get(EE)) || void 0 === mE ? void 0 : mE.meshOpts;
        if (!XE) return null;
        try {
          const {
            lineToEId: EE
          } = JSON.parse(XE);
          return null !== EE && void 0 !== EE ? EE : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const EE = this.api.apiView;
        return pp[0] = oE.s.eye(EE, 0, 0), pp[1] = oE.s.eye(EE, 0, 1), pp[2] = oE.s.eye(EE, 0, 2), pp
      }
      getCameraFar() {
        return oE.s.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(EE) {
        null !== EE && (this.farSet = !0), this.pendingFar = EE, this.flushOwed()
      }
      turnCamera(EE, mE) {
        this.writeTurn({
          direction: [EE[0], EE[1], EE[2]],
          ms: mE
        })
      }
      writeTurn(EE) {
        const mE = this.deps.cmd();
        this.pendingTurn = mE && !(0, oE.se)(mE, 0, EE.direction, EE.ms) ? EE : void 0
      }
      clearPickupDelay(EE) {
        const mE = this.deps.cmd(),
          XE = Lp(EE);
        mE && XE !== oE.fd && (0, oE.ve)(mE, 0, XE)
      }
      sendChat(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const XE = this.deps.sendCmd();
        return null !== XE && aO(XE, 0, tO.d.Chat, (0, jX.f)((0, tO.o)({
          iD: EE,
          sD: mE
        })))
      }
      sendMessageToServer(EE, mE) {
        this.gameMessages.push(EE, mE)
      }
      predictedCells(EE, mE, XE, uE) {
        const OE = this.chunks,
          pE = [],
          lE = (EE, mE, XE, uE, OE) => {
            pE.push(EE, mE, XE, uE, this.tables.blockRootId(OE) === this.tables.blockRootId(uE) ? 0 : 1)
          },
          UE = OE.TD(EE, mE, XE),
          DE = cp(UE);
        if (DE) {
          const [uE, pE, qE] = [EE - DE.x, mE - DE.y, XE - DE.z], CE = Ip[OE.TD(uE, pE, qE)], IE = null === CE || void 0 === CE ? void 0 : CE.positions.some((EE => EE.id === UE && EE.x === DE.x && EE.y === DE.y && EE.z === DE.z));
          for (const EE of (IE && CE ? CE : DE.main).positions) OE.TD(uE + EE.x, pE + EE.y, qE + EE.z) === EE.id && lE(uE + EE.x, pE + EE.y, qE + EE.z, 0, EE.id)
        }
        const qE = cp(uE);
        if (qE)
          for (const IE of qE.main.positions) {
            const [uE, pE, UE] = [EE + IE.x - qE.x, mE + IE.y - qE.y, XE + IE.z - qE.z];
            lE(uE, pE, UE, IE.id, OE.TD(uE, pE, UE))
          } else lE(EE, mE, XE, uE, UE);
        const CE = this.tables;
        if ((0 !== CE.attachedTopOf(UE) || 0 !== CE.attachedTopOf(uE)) && OE.isLoaded(EE, mE + 1, XE)) {
          let DE = OE.TD(EE, mE + 1, XE);
          for (let uE = 0; uE < pE.length; uE += 5) pE[uE] === EE && pE[uE + 1] === mE + 1 && pE[uE + 2] === XE && (DE = pE[uE + 3]);
          const qE = this.attachedTopWrite(UE, uE, DE);
          void 0 !== qE && lE(EE, mE + 1, XE, qE, DE)
        }
        return pE
      }
      attachedTopWrite(EE, mE, XE) {
        const uE = this.tables,
          OE = uE.attachedTopOf(EE),
          pE = uE.attachedTopOf(mE),
          lE = 0 !== OE && 0 !== XE && uE.blockRootId(XE) === uE.blockRootId(OE);
        return 0 !== OE && 0 !== pE && uE.blockRootId(EE) === uE.blockRootId(mE) ? lE && XE !== pE ? pE : void 0 : 0 === pE || !lE && 0 !== XE ? lE ? 0 : void 0 : pE
      }
    }
    const Ap = oE.oc + oE.rc * oE.Bc.BYTES,
      Pp = 2147483647,
      op = new TextDecoder,
      Jp = new TextEncoder,
      Tp = Object.freeze({
        VC: 0,
        yC: null,
        amountAddedToSlot: 0
      }),
      yp = new Proxy({}, {
        get: () => () => oE.od
      });

    function bp(EE) {
      return Number.isInteger(EE) && EE >= 0 && EE <= 65535
    }

    function Hp(EE) {
      return Number.isInteger(EE) && EE >= 0 && EE <= 4294967295
    }
    class hp {
      constructor(EE) {
        this.deps = EE, this.Km = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(oE.rc), this.ids = new Uint16Array(oE.rc), this.amounts = new Uint16Array(oE.rc), this.attrRead = new Float64Array(oE.rc).fill(-1), this.stale = new Uint16Array(oE.rc), this.staleVersion = new Uint32Array(oE.rc), this.instances = new Uint32Array(oE.rc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
      }
      get length() {
        return this.len
      }
      get selectedSlot() {
        return this.selected
      }
      get slotIcon() {
        return this.slotIconId
      }
      get changes() {
        return this.version
      }
      slot(EE) {
        var mE;
        return Number.isInteger(EE) && EE >= 0 && EE < this.len && 0 !== this.ids[EE] && null !== (mE = this.facades[EE]) && void 0 !== mE ? mE : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const EE = [];
        for (let mE = 0; mE < Math.min(oE.Bd, this.len); mE++) EE.push(this.slot(mE));
        return EE
      }
      freeSlots() {
        let EE = 0;
        for (let mE = 0; mE < Math.min(oE.Bd - oE.f, this.len); mE++) 0 === this.ids[mE] && EE++;
        return EE
      }
      amountOf(EE) {
        let mE = 0;
        for (let uE = 0; uE < Math.min(oE.Bd, this.len); uE++) {
          const OE = this.slot(uE);
          var XE;
          if ((null === OE || void 0 === OE ? void 0 : OE.name) === EE) mE += null !== (XE = OE.amount) && void 0 !== XE ? XE : 1
        }
        return mE
      }
      instance(EE) {
        var mE;
        return null !== (mE = this.instances[EE]) && void 0 !== mE ? mE : 0
      }
      watch(EE) {
        return this.listeners.add(EE), () => {
          this.listeners.delete(EE)
        }
      }
      touch() {
        this.version++
      }
      flush(EE) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const XE of [...this.listeners]) try {
            XE()
          } catch (mE) {
            EE(mE)
          }
        }
      }
      chestOpened(EE, mE, XE) {
        this.Km[0] = EE, this.Km[1] = mE, this.Km[2] = XE, this.version++
      }
      refresh() {
        const EE = this.deps.api.apiView,
          mE = oE.s.inventoryViewPtr(EE, 0),
          XE = oE.s.inventoryVersion(EE, 0),
          uE = oE.s.selectedSlot(EE, 0);
        uE !== this.selected && (this.selected = uE, this.version++);
        const OE = oE.s.slotIcon(EE, 0);
        if (OE !== this.slotIconId && (this.slotIconId = OE, this.iconChanged = !0), mE === this.viewPtr && XE === this.viewVersion) return;
        this.viewPtr = mE, this.viewVersion = XE;
        const pE = this.deps.api.memoryData(mE, Ap, 4, "the inventory view"),
          lE = pE ? Math.min(pE.getUint32(0, !0), oE.rc) : 0;
        lE !== this.len && (this.len = lE, this.version++);
        let UE = 0;
        for (let DE = 0; DE < oE.rc; DE++) {
          const EE = oE.oc + DE * oE.Bc.BYTES,
            mE = null !== pE && DE < lE ? oE.Bc.item(pE, EE) : 0;
          if (0 === mE || null === pE) {
            0 !== this.ids[DE] && (this.ids[DE] = 0, this.attrRead[DE] = -1, this.instances[DE]++, this.version++);
            continue
          }
          const XE = oE.Bc.amount(pE, EE),
            uE = oE.Bc.attrVersion(pE, EE);
          mE === this.ids[DE] && XE === this.amounts[DE] || this.fill(DE, mE, XE), uE !== this.attrRead[DE] && (this.stale[UE] = DE, this.staleVersion[UE] = uE, UE++)
        }
        UE > 0 && this.fetchAttributes(UE)
      }
      fill(EE, mE, XE) {
        const {
          tables: uE
        } = this.deps, OE = mE !== this.ids[EE];
        let pE = this.facades[EE];
        pE || (pE = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[EE] = pE), OE && (pE.name = uE.nameOfId(mE), pE.typeObj = uE.itemType(mE), pE.attributes = {
          customAttributes: {}
        }, this.attrRead[EE] = -1, this.instances[EE]++), pE.amount = 0 === XE ? null : XE, this.ids[EE] = mE, this.amounts[EE] = XE, this.version++
      }
      fetchAttributes(EE) {
        const {
          api: mE,
          onError: XE
        } = this.deps, uE = mE.memoryView(Uint16Array, mE.scratch(), EE, "item_attributes_batch's slots");
        if (!uE) return void this.markRead(EE);
        uE.set(this.stale.subarray(0, EE));
        const OE = mE.queries.itemAttributesBatch(EE),
          pE = 4294967295 === OE ? null : mE.memoryData(mE.scratch(), OE, 4, "item_attributes_batch's answer");
        if (!pE) return void this.markRead(EE);
        const lE = new Uint8Array(pE.buffer, pE.byteOffset, OE);
        for (let DE = 0; DE + 8 <= OE;) {
          const EE = pE.getUint16(DE, !0),
            mE = pE.getUint32(DE + 4, !0),
            uE = lE.subarray(DE + 8, DE + 8 + mE);
          DE += 8 + (0, AE.Ce)(mE);
          const OE = this.facades[EE];
          if (OE && 0 !== this.ids[EE] && 0 !== mE) {
            try {
              OE.attributes = JSON.parse(op.decode(uE))
            } catch (UE) {
              XE(UE)
            }
            this.version++
          }
        }
        this.markRead(EE)
      }
      markRead(EE) {
        for (let mE = 0; mE < EE; mE++) this.attrRead[this.stale[mE]] = this.staleVersion[mE]
      }
      swap(EE, mE) {
        return bp(EE) && bp(mE) && this.settle(this.queries().invSwap(EE, mE))
      }
      move(EE, mE, XE) {
        return bp(EE) && bp(mE) && Hp(XE) && this.settle(this.queries().invMove(EE, mE, XE))
      }
      quickMove(EE, mE, XE, uE) {
        var OE, pE;
        if (!bp(EE) || !bp(mE) || !bp(XE) || null !== uE && !Hp(uE)) return null;
        const lE = this.queries().invQuickMove(EE, mE, XE, null === uE ? -1 : Math.min(uE, Pp)),
          UE = lE === oE.od ? oE.Jb : null !== (OE = null === (pE = this.extras()) || void 0 === pE ? void 0 : pE[1]) && void 0 !== OE ? OE : oE.Jb;
        return this.settle(lE), UE === oE.Jb ? null : UE
      }
      remove(EE, mE, XE) {
        return bp(EE) && Hp(mE) && this.settle(this.queries().invRemove(EE, mE, XE ? 1 : 0))
      }
      selectSlot(EE) {
        return bp(EE) && this.settle(this.queries().selectSlot(EE))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(EE, mE, XE) {
        if (!bp(EE) || !Number.isInteger(mE)) return !1;
        const [uE, OE, pE] = XE;
        return this.settle(this.queries().invEnchant(EE, mE, Math.floor(uE), Math.floor(OE), Math.floor(pE)))
      }
      craft(EE, mE, XE) {
        let uE;
        try {
          uE = this.deps.tables.getItemId(EE)
        } catch {
          return Tp
        }
        if (!bp(mE) || null !== XE && (Number.isNaN(XE) || XE < 0)) return Tp;
        const OE = null === XE || XE > Pp ? -1 : Math.floor(XE),
          pE = this.queries().craft(uE, mE, OE);
        let lE = Tp;
        const UE = pE === oE.od ? null : this.extras();
        if (UE) {
          const [EE, mE, XE] = UE;
          lE = {
            VC: EE,
            yC: mE === oE.Jb ? null : mE,
            amountAddedToSlot: XE
          }
        }
        return this.settle(pE), lE
      }
      salvage(EE, mE, XE) {
        let uE;
        try {
          uE = this.deps.tables.getItemId(mE)
        } catch {
          return !1
        }
        return bp(EE) && Number.isInteger(XE) && this.settle(this.queries().salvage(EE, uE, Math.max(Math.min(XE, Pp), -Pp)))
      }
      craftingView(EE, mE, XE) {
        var uE;
        if (this.stopped) return null;
        const {
          api: OE,
          onError: pE
        } = this.deps, lE = EE ? Jp.encode(EE) : null;
        if (null !== lE) {
          if (lE.length > 1024) return pE(new Error(`The crafting station ${EE}'s name is over 1024 bytes`)), null;
          const mE = OE.memoryView(Uint8Array, OE.scratch(), lE.length, "crafting_view's station");
          if (!mE) return null;
          mE.set(lE)
        }
        const UE = bp(mE) && bp(XE),
          DE = OE.queries.craftingView(null !== (uE = null === lE || void 0 === lE ? void 0 : lE.length) && void 0 !== uE ? uE : 0, UE ? mE : 0, UE ? XE : 0);
        return DE < oE.kb.BYTES ? (OE.reportCorruption(`crafting_view's answer of ${DE} bytes`), null) : OE.memoryData(OE.scratch(), DE, 1, "crafting_view's answer")
      }
      queries() {
        var EE, mE;
        return !1 === (null === (EE = (mE = this.deps).beforeOp) || void 0 === EE ? void 0 : EE.call(mE)) ? (this.stopped = !0, yp) : this.deps.api.queries
      }
      extras() {
        const {
          api: EE
        } = this.deps;
        return EE.memoryView(Uint32Array, EE.scratch(), 3, "a sync query's extra words")
      }
      settle(EE) {
        if (EE === oE.md)(0, dO.c)();
        else if (EE !== oE.od) {
          const mE = this.deps.cmd();
          mE && function(EE, mE, XE) {
            return (0, dO.c)(), (0, oE.Bg)(EE, mE, XE)
          }(mE, 0, EE) || this.deps.onError(new Error(`Sync op ${EE}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), EE !== oE.od
      }
    }
    const jp = 1 / .6,
      zp = [0, 1, 0],
      Qp = [0, 0, 0],
      Sp = new Uint8Array(0),
      ip = 1.2 * WX.f.zL,
      sp = new TextEncoder,
      Rp = [0, 0, 0],
      Bp = [0, 0, 0],
      fp = new Map;

    function Kp(EE) {
      let mE = fp.get(EE);
      return mE || (fp.size >= 64 && fp.clear(), mE = sp.encode(`{"emitRate":${EE}}`), fp.set(EE, mE)), mE
    }

    function gp(EE) {
      return Number.isFinite(EE) && EE > 0 ? EE : 0
    }

    function Wp(EE, mE) {
      for (let XE = 0; XE < 3; XE++) {
        const uE = Math.abs(mE[XE]);
        Rp[XE] = EE[XE] - uE, Bp[XE] = 2 * uE
      }
      return Number.isFinite(Rp[0] + Rp[1] + Rp[2] + Bp[0] + Bp[1] + Bp[2])
    }

    function xp(EE, mE) {
      return "pos1" === EE || "pos2" === EE ? void 0 : mE
    }

    function Np(EE, mE, XE) {
      return EE.length > oE.Nd.MaxOpts ? (XE(new Error(`${mE}'s particle opts are over ${oE.Nd.MaxOpts} bytes of JSON`)), null) : EE
    }
    const Fp = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class wp {
      constructor(EE) {
        this.deps = EE, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(EE, mE) {
        var XE;
        const uE = this.sink(),
          OE = null !== (XE = mE.half) && void 0 !== XE ? XE : Qp;
        if (!uE || this.live >= oE.Nd.MaxLiveKeys || this.nextKey > oE.Nd.MaxKey || !Wp(mE.pos, OE)) return Fp;
        const pE = this.nextKey,
          lE = Np(function(EE) {
            var mE, XE, uE;
            const OE = JSON.stringify({
              texture: "string" === typeof EE.texture ? EE.texture : "smokePuff",
              capacity: EE.capacity,
              minLifeTime: EE.minLifeTime,
              maxLifeTime: EE.maxLifeTime,
              minSize: EE.minSize,
              maxSize: EE.maxSize,
              minEmitPower: EE.minEmitPower,
              maxEmitPower: EE.maxEmitPower,
              emitRate: gp(EE.emitRate),
              gravity: null !== (mE = EE.gravity) && void 0 !== mE ? mE : Qp,
              dir1: null !== (XE = EE.dir1) && void 0 !== XE ? XE : zp,
              dir2: null !== (uE = EE.dir2) && void 0 !== uE ? uE : zp,
              colorGradients: EE.colorGradients,
              blendMode: EE.blendMode,
              shrinkFrom: EE.shrinkFrom
            });
            return sp.encode(OE)
          }(EE), "createParticles", this.deps.onError),
          UE = EE.isLocal ? oE.Nd.Local : 0;
        return lE && (0, oE.xf)(uE, 0, pE, 0, oE.Nd.PresetNone, UE, Rp, Bp, lE) ? (this.nextKey++, this.live++, this.started = !0, new Gp(this, this.session, pE, EE, OE)) : Fp
      }
      playEffect(EE) {
        const mE = this.sink(),
          {
            pos1: XE,
            pos2: uE
          } = EE;
        if (!mE || !XE || !uE) return;
        for (let pE = 0; pE < 3; pE++) Rp[pE] = Math.min(XE[pE], uE[pE]), Bp[pE] = Math.abs(uE[pE] - XE[pE]);
        if (!Number.isFinite(Rp[0] + Rp[1] + Rp[2] + Bp[0] + Bp[1] + Bp[2])) return;
        const OE = Np(sp.encode(JSON.stringify(EE, xp)), "playParticleEffect", this.deps.onError);
        OE && (0, oE.rf)(mE, 0, 0, oE.Nd.PresetNone, oE.Nd.HasBox, 0, Rp, Bp, OE)
      }
      burstPreset(EE, mE, XE) {
        const uE = this.sink(),
          OE = Math.min(Math.floor(XE), oE.Nd.MaxBurst);
        if (!uE || !Object.hasOwn(oE.gc, EE) || !(OE > 0)) return;
        const pE = ip;
        for (let lE = 0; lE < 3; lE++) Rp[lE] = mE[lE] - pE / 2, Bp[lE] = pE;
        Number.isFinite(Rp[0] + Rp[1] + Rp[2]) && (0, oE.rf)(uE, 0, 0, oE.gc[EE], oE.Nd.HasBox, OE, Rp, Bp, Sp)
      }
      sessionEnded() {
        this.session++;
        const EE = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !EE || (0, oE.Af)(EE, 0)
      }
      isSession(EE) {
        return EE === this.session
      }
      sinkFor(EE) {
        return this.isSession(EE) ? this.deps.cmd() : null
      }
      stop(EE, mE) {
        const XE = this.sinkFor(EE);
        XE && (0, oE.Df)(XE, 0, mE) && this.live--
      }
    }
    class Gp {
      constructor(EE, mE, XE, uE, OE) {
        this.owner = EE, this.session = mE, this.key = XE, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(OE[0]), Math.abs(OE[1]), Math.abs(OE[2])], this.rate = gp(uE.emitRate), this.emitted = this.rate > 0;
        const pE = uE.maxLifeTime * jp * 1e3 + 250;
        this.stopDelayMs = pE >= 0 ? Math.min(pE, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(EE, mE) {
        const XE = this.sink();
        if (XE) {
          if (mE)
            for (let EE = 0; EE < 3; EE++) this.half[EE] = Math.abs(mE[EE]);
          Wp(EE, this.half) && (0, oE.Hf)(XE, 0, this.key, oE.Nd.HasBox, Rp, Bp, Sp)
        }
      }
      setEmitRate(EE) {
        const mE = this.sink(),
          XE = gp(EE);
        mE && XE !== this.rate && (0, oE.Hf)(mE, 0, this.key, 0, Qp, Qp, Kp(XE)) && (this.rate = XE, this.emitted ||= XE > 0)
      }
      emit(EE) {
        const mE = this.sink(),
          XE = Math.min(Math.floor(EE), oE.Nd.MaxBurst);
        mE && XE > 0 && (0, oE.rf)(mE, 0, this.key, oE.Nd.PresetNone, 0, XE, Qp, Qp, Sp) && (this.emitted = !0)
      }
      emitPoints(EE, mE, XE) {
        const uE = this.sink(),
          OE = Math.min(Math.floor(XE), oE.Nd.MaxPoints, Math.floor(mE.length / 4));
        if (!uE || !(OE > 0) || !Number.isFinite(EE[0] + EE[1] + EE[2])) return;
        const pE = new Uint8Array(mE.buffer, mE.byteOffset, OE * oE.Nd.PointBytes);
        (0, oE.uf)(uE, 0, this.key, OE, EE, pE) && (this.emitted = !0)
      }
      setDirections(EE, mE) {
        const XE = this.sink();
        if (!XE || !Number.isFinite(EE[0] + EE[1] + EE[2] + mE[0] + mE[1] + mE[2])) return;
        const uE = sp.encode(JSON.stringify({
          dir1: [EE[0], EE[1], EE[2]],
          dir2: [mE[0], mE[1], mE[2]]
        }));
        (0, oE.Hf)(XE, 0, this.key, 0, Qp, Qp, uE)
      }
      stop() {
        const EE = this.sink();
        this.stopped = !0, EE && (this.emitted ? (this.rate > 0 && (0, oE.Hf)(EE, 0, this.key, 0, Qp, Qp, Kp(0)), setTimeout((() => {
          this.free()
        }), this.stopDelayMs)) : this.free())
      }
      isLive() {
        return !this.stopped && this.owner.isSession(this.session)
      }
      dispose() {
        this.stopped = !0, this.free()
      }
      free() {
        this.freed || (this.freed = !0, this.owner.stop(this.session, this.key))
      }
    }
    const vp = ME.j,
      np = new TextDecoder;

    function Vp(EE, mE) {
      const {
        serverIds: XE,
        kinds: uE
      } = EE;
      let OE = 0;
      for (let pE = 0; pE < XE.length; pE++) {
        const EE = XE[pE];
        if (EE !== oE.fd && !jE(uE[pE])) {
          if (OE === mE.length) {
            const EE = new Int32Array(Math.max(64, 2 * OE));
            EE.set(mE), mE = EE
          }
          mE[OE++] = EE
        }
      }
      return {
        ids: mE,
        count: OE
      }
    }

    function Yp(EE, mE) {
      return EE.length >= mE ? EE : new Int32Array(Math.max(mE, 2 * EE.length))
    }

    function kp(EE, mE, XE, uE) {
      for (let OE = 0; OE < XE; OE += 4096) {
        const pE = Math.min(4096, XE - OE),
          lE = EE.memoryView(Int32Array, EE.scratch(), pE, "entity_info_batch's ids");
        if (!lE) return !1;
        lE.set(mE.subarray(OE, OE + pE));
        const UE = EE.queries.entityInfoBatch(pE),
          DE = 4294967295 === UE ? null : EE.memoryData(EE.scratch(), UE, 4, "entity_info_batch's records");
        if (!DE) return !1;
        for (let EE = 0; EE + oE.Rb.BYTES <= UE;) {
          const mE = oE.Rb.len(DE, EE);
          uE(oE.Rb.serverId(DE, EE), rp(DE, EE, mE)), EE += oE.Rb.BYTES + (0, AE.Ce)(mE)
        }
      }
      return !0
    }

    function rp(EE, mE, XE) {
      var uE, OE, pE;
      const lE = oE.Rb.kind(EE, mE),
        UE = 0 === lE ? null : zE(lE);
      if (null === UE) return null;
      const DE = oE.Rb.variation(EE, mE),
        qE = oE.Rb.pose(EE, mE),
        CE = oE.Rb.meta(EE, mE),
        IE = oE.Rb.mesh(EE, mE),
        cE = 0 !== (oE.Rb.flags(EE, mE) & oE.Nb.HasOpts),
        LE = vp[UE];
      return Object.freeze({
        type: UE,
        variation: DE === oE.kd ? void 0 : null !== (uE = null !== (OE = null === LE || void 0 === LE ? void 0 : LE[DE]) && void 0 !== OE ? OE : null === LE || void 0 === LE ? void 0 : LE[0]) && void 0 !== uE ? uE : "default",
        pose: qE === oE.nc ? void 0 : null !== (pE = oE.Eb[qE]) && void 0 !== pE ? pE : oE.Eb[0],
        metaInfo: CE === oE.nc ? void 0 : oE.Vc[CE],
        meshKind: IE === oE.nc ? void 0 : oE.Rc[IE],
        meshOpts: cE ? np.decode(new Uint8Array(EE.buffer, EE.byteOffset + mE + oE.Rb.BYTES, XE)) : void 0
      })
    }
    const Zp = 1,
      dp = 2;
    class ap {
      constructor(EE) {
        this.deps = EE, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(EE, mE) {
        this.wanted = mE ? this.wanted | EE : this.wanted & ~EE;
        const XE = 0 !== this.wanted;
        if (XE === this.held) return;
        const uE = this.deps.cmd();
        null !== uE ? (0, oE.Gg)(uE, 0, XE ? 1 : 0) ? (this.held = XE, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class tp {
      constructor(EE) {
        this.deps = EE, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(EE) {
        var mE;
        return this.complete || this.fill(), null !== (mE = this.entries.get("string" === typeof EE ? EE : String(EE))) && void 0 !== mE ? mE : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(EE) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const EE = new Int32Array(2 * this.pending.length);
            EE.set(this.pending), this.pending = EE
          }
          this.pending[this.pendingCount++] = EE
        }
      }
      removed(EE) {
        this.entries.size > 0 && this.entries.delete(String(EE))
      }
      refresh() {
        const EE = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (EE > 0 && this.complete) {
          const {
            api: mE
          } = this.deps;
          let XE = 0;
          const uE = this.ids = Yp(this.ids, EE);
          for (let OE = 0; OE < EE; OE++) {
            const EE = this.pending[OE],
              pE = mE.indexById.get(EE);
            void 0 === pE || jE(mE.kinds[pE]) ? this.entries.delete(String(EE)) : uE[XE++] = EE
          }
          XE > 0 && !this.batch(uE, XE) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(Zp, !1)
      }
      fill() {
        const {
          api: EE
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: EE
          } = this.deps, mE = EE.on;
          EE.want(Zp, !0), !mE && EE.on && (this.refill = this.midFrame)
        }
        const {
          ids: mE,
          count: XE
        } = Vp(EE, this.ids);
        this.ids = mE, XE > 0 && !this.batch(mE, XE) && (this.refill = !0)
      }
      batch(EE, mE) {
        return kp(this.deps.api, EE, mE, ((EE, mE) => {
          null === mE ? this.entries.delete(String(EE)) : this.entries.set(String(EE), mE)
        }))
      }
    }
    var El = XE(7849);

    function ml(EE) {
      if ("message" !== EE.type || EE.iD !== El.Fc.NewClientOptions || EE.payloadKind !== AE.xc.Msgpack) return null;
      const mE = (0, jX.e)(EE.payload);
      if (null === mE || "object" !== typeof mE || Array.isArray(mE)) throw new Error("NewClientOptions whose body isn't an object of options");
      return mE
    }
    var Xl = XE(787),
      ul = XE(41980);

    function Ol(EE, mE, XE, uE, pE, lE, UE) {
      var qE, CE, IE;
      switch (EE) {
        case oE.he.ToggleMenu: {
          const EE = oE.J[mE];
          OE.f.toggleDialog("inventory", null !== EE && void 0 !== EE ? EE : null);
          break
        }
        case oE.he.EditBoard:
          DE.n.DI("EditBoard", {
            pos: 0 === mE ? null : XE
          });
          break;
        case oE.he.EditCodeBlock:
        case oE.he.ViewCodeBlock:
          DE.n.DI("EditCodeBlock", {
            pos: XE,
            canChangePos: EE === oE.he.EditCodeBlock,
            source: "code_block"
          });
          break;
        case oE.he.EditCustomLobbyBlock:
          DE.n.DI("EditCustomLobbyBlock", {
            pos: XE
          });
          break;
        case oE.he.OpenIronChest:
          DE.n.DI("OpenIronChest", {
            pos: XE
          });
          break;
        case oE.he.EditNameTag:
          DE.n.DI("EditNameTag", null !== (qE = null === (CE = pE.held()) || void 0 === CE || null === (IE = CE.attributes.customAttributes) || void 0 === IE ? void 0 : IE.text) && void 0 !== qE ? qE : "");
          break;
        case oE.he.EditBook: {
          var cE, LE, ME;
          const EE = null === (cE = pE.held()) || void 0 === cE ? void 0 : cE.attributes;
          DE.n.DI("EditBook", {
            pages: (0, Xl.U)(null === EE || void 0 === EE || null === (LE = EE.customAttributes) || void 0 === LE ? void 0 : LE.pages),
            title: null !== (ME = null === EE || void 0 === EE ? void 0 : EE.customDisplayName) && void 0 !== ME ? ME : "Title",
            isPublished: !(null === EE || void 0 === EE || !EE.customDescription)
          });
          break
        }
        case oE.he.CantChangeBlock:
          ! function(EE, mE) {
            const XE = mE.getClientOption("cantChangeError"),
              uE = mE.getClientOption(EE ? "cantBuildError" : "cantBreakError"),
              OE = EE ? XE : uE;
            (mE.getClientOption("canChange") || OE || "You cannot modify this block" !== XE) && DE.n.DI("showBottomMessage", {
              message: uE || XE,
              type: "Error"
            })
          }(1 === mE, lE);
          break;
        case oE.he.MiddleBarStart:
          DE.n.DI("middleScreenBarInitiate", {
            duration: uE,
            aE: 1 === XE[0],
            horizBarRemOffset: mE
          });
          break;
        case oE.he.MiddleBarStop:
          DE.n.DI("middleScreenBarRemove");
          break;
        case oE.he.Hitmarker:
          DE.n.DI("localGunHitmarker", {
            Lp: 1 === mE
          });
          break;
        case oE.he.ShotsLeft:
          DE.n.DI("localPlayerNewShotsLeft", uE);
          break;
        case oE.he.AimingOverlay:
          DE.n.DI("aimingOverlay", 3 === (3 & mE) ? "sniper" : "none");
          break;
        case oE.he.BottomMessage:
          DE.n.DI("showBottomMessage", JSON.parse(UE()));
          break;
        case oE.he.Crosshair:
          pE.inaccuracy = (0, zX.c)(uE), (0, ul.c)().crosshairAccuracy(pE.inaccuracy);
          break;
        case oE.he.ChargeStage:
          break;
        case oE.he.EmoteWheelClose:
          DE.n.DI("requestEmoteWheelClose");
          break;
        case oE.he.BlockMined:
          DE.n.DI("localBlockMined");
          break;
        default:
          throw new PE.c(`UiEvent of no kind: what ${EE}`)
      }
    }

    function pl(EE, mE) {
      var XE;
      mE || (mE = {});
      const uE = null !== (XE = mE.customAttributes) && void 0 !== XE ? XE : {};
      var OE, pE, lE;
      "Gun" === (null === EE || void 0 === EE ? void 0 : EE.type) && (uE.shotsLeft = null !== (OE = null !== (pE = uE.shotsLeft) && void 0 !== pE ? pE : null === (lE = uE.gunStats) || void 0 === lE ? void 0 : lE.clipSize) && void 0 !== OE ? OE : EE.clipSize);
      if (uE.enchantmentTier && (uE.enchantmentTier = uE.enchantmentTier.toString()), uE.enchantments)
        for (const IE in uE.enchantments) {
          const EE = uE.enchantments[IE];
          if ("number" !== typeof EE) {
            const mE = parseInt(EE);
            isNaN(mE) || mE < 0 ? uE.enchantments[IE] = void 0 : uE.enchantments[IE] = mE > 1e9 ? 1e9 : mE
          }
        }
      if (uE.enchantmentData)
        for (const IE in uE.enchantmentData) {
          const EE = uE.enchantmentData[IE];
          if (!EE) continue;
          if ("object" !== typeof EE) {
            uE.enchantmentData[IE] = void 0;
            continue
          }
          const mE = EE.icon,
            XE = EE.description;
          var UE, DE, qE, CE;
          if ("string" !== typeof mE) uE.enchantmentData[IE].icon = null !== (UE = null === mE || void 0 === mE || null === (DE = mE.toString) || void 0 === DE ? void 0 : DE.call(mE)) && void 0 !== UE ? UE : void 0;
          if ("string" !== typeof XE) uE.enchantmentData[IE].description = null !== (qE = null === XE || void 0 === XE || null === (CE = XE.toString) || void 0 === CE ? void 0 : CE.call(XE)) && void 0 !== qE ? qE : void 0
        }
      return mE.customAttributes = uE, mE
    }
    var ll = XE(38819),
      Ul = XE(2669),
      Dl = XE(42052),
      ql = XE(38848),
      Cl = XE(7832);
    const Il = 10,
      cl = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      Ll = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      Ml = {
        gun: !1,
        aimable: !1,
        chargeName: null,
        dashName: null
      };

    function el(EE, mE) {
      let XE, uE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        OE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const pE = () => (XE = (0, Ul.k)(XE, mE()), XE);
      return {
        current: pE,
        watch(mE) {
          const XE = () => {
              mE(pE())
            },
            lE = [EE.watch(XE)];
          return null !== uE && lE.push((0, Ul.n)((EE => {
            EE.some(uE) && XE()
          }))), null !== OE && lE.push(OE(XE)), () => {
            for (const EE of lE) EE()
          }
        }
      }
    }

    function Al(EE) {
      return EE && {
        name: EE.name,
        amount: EE.amount,
        attributes: EE.attributes
      }
    }
    const Pl = new WeakMap;

    function ol(EE) {
      let mE = Pl.get(EE);
      return void 0 === mE && (mE = (0, ql.creativeItemIds)().map((mE => ({
        name: EE.nameOfId(mE),
        amount: EE.isStackableId(mE) ? 1 : null,
        attributes: pl("Gun" === (0, ql.itemTypeOf)(mE) ? {
          type: "Gun",
          clipSize: (0, ql.clipSizeOf)(mE)
        } : void 0)
      }))), Pl.set(EE, mE)), mE
    }

    function Jl(EE, mE, XE, uE) {
      const OE = mE => (EE.flush(uE), mE),
        pE = XE => {
          var uE, OE, pE, lE, UE, DE, qE;
          const CE = EE.slot(XE);
          if (!CE) return null;
          const {
            rootName: IE,
            metaStr: cE
          } = mE.getMetaInfo(CE.name);
          return {
            name: CE.name,
            amount: CE.amount,
            attributes: CE.attributes,
            instance: EE.instance(XE),
            displayName: null !== (uE = CE.attributes.customDisplayName) && void 0 !== uE ? uE : mE.getDisplayName(IE),
            requiresAmmo: "RequiresAmmo" === cE,
            clipSize: null !== (OE = null !== (pE = null === (lE = CE.attributes.customAttributes) || void 0 === lE || null === (UE = lE.gunStats) || void 0 === UE ? void 0 : UE.clipSize) && void 0 !== pE ? pE : null === (DE = mE.getGunStats(IE)) || void 0 === DE ? void 0 : DE.clipSize) && void 0 !== OE ? OE : null === (qE = CE.typeObj) || void 0 === qE ? void 0 : qE.clipSize
          }
        },
        lE = function(EE, mE) {
          let XE = null,
            uE = {
              focus: null,
              recipes: [],
              detail: null
            },
            OE = -1,
            pE = !1;
          const lE = new Set;
          return {
            read() {
              var lE, UE, DE;
              if (null === XE) return null !== uE.focus && (uE = {
                ...uE,
                focus: null
              }), uE;
              const qE = OE === EE.changes;
              if (uE.focus === XE && qE) return uE;
              const CE = qE && pE && (null === (lE = uE.focus) || void 0 === lE ? void 0 : lE.station) === XE.station ? uE.recipes : null;
              if (OE = EE.changes, 0 === EE.length) return uE = {
                focus: XE,
                recipes: [],
                detail: null
              }, uE;
              let IE = 0;
              if (null !== XE.recipe) try {
                IE = mE.getItemId(XE.recipe.name)
              } catch {}
              const cE = EE.craftingView(XE.station, IE, null !== (UE = null === (DE = XE.recipe) || void 0 === DE ? void 0 : DE.nC) && void 0 !== UE ? UE : 0);
              return pE = null !== cE, uE = null === cE ? {
                focus: XE,
                recipes: [],
                detail: null
              } : function(EE, mE, XE, uE) {
                const OE = null === uE ? function(EE, mE) {
                    let XE = oE.kb.BYTES;
                    const uE = [];
                    for (let OE = oE.kb.recipes(EE, 0); OE > 0; OE--) {
                      const OE = oE.eb.flags(EE, XE),
                        pE = {
                          name: mE.nameOfId(oE.eb.item(EE, XE)),
                          nC: oE.eb.recipe(EE, XE),
                          requires: [],
                          produces: oE.eb.produces(EE, XE),
                          haveIngredients: 0 !== (OE & oE.ab.HaveIngredients),
                          listed: 0 !== (OE & oE.ab.Listed)
                        };
                      XE = hl(EE, XE, ((XE, uE, OE) => {
                        pE.requires.push({
                          items: bl(EE, uE, XE, mE),
                          amt: OE
                        })
                      })), uE.push(pE)
                    }
                    return {
                      recipes: uE,
                      at: XE
                    }
                  }(EE, mE) : {
                    recipes: uE,
                    at: Hl(EE)
                  },
                  {
                    recipes: pE
                  } = OE;
                let {
                  at: lE
                } = OE;
                const UE = oE.kb.flags(EE, 0);
                if (null === XE.recipe || 0 === (UE & oE.gb.Detail)) return {
                  focus: XE,
                  recipes: pE,
                  detail: null
                };
                const DE = {},
                  qE = {};
                for (let cE = oE.kb.ingredients(EE, 0); cE > 0; cE--) {
                  const XE = oE.Z.item(EE, lE),
                    uE = oE.Z.from(EE, lE),
                    OE = oE.Z.amount(EE, lE);
                  lE += oE.Z.BYTES;
                  const pE = uE === oE.F ? null : bl(EE, lE, uE, mE);
                  if (null !== pE && (lE += 2 * uE), 0 === XE) continue;
                  const UE = mE.nameOfId(XE);
                  DE[UE] = OE, null !== pE && (qE[UE] = pE)
                }
                const {
                  name: CE,
                  nC: IE
                } = XE.recipe;
                return {
                  focus: XE,
                  recipes: pE,
                  detail: {
                    name: CE,
                    nC: IE,
                    craftAllTimes: oE.kb.craftAllTimes(EE, 0),
                    roomForOne: 0 !== (UE & oE.gb.RoomForOne),
                    resultStackable: Boolean(mE.getItemStat(CE, "stackable")),
                    amounts: DE,
                    ingredientsCraftedFrom: qE
                  }
                }
              }(cE, mE, XE, CE), uE
            },
            setFocus(EE) {
              XE = EE;
              for (const mE of [...lE]) mE()
            },
            watchFocus: EE => (lE.add(EE), () => {
              lE.delete(EE)
            })
          }
        }(EE, mE);
      return {
        states: {
          inventory: el(EE, (() => {
            const XE = EE.length;
            if (0 === XE) return cl;
            const uE = [];
            for (let mE = 0; mE < oE.Bd; mE++) uE.push(Al(EE.slot(mE)));
            const OE = EE.slotIcon,
              pE = uE[EE.selectedSlot];
            0 !== OE && pE && (uE[EE.selectedSlot] = {
              ...pE,
              icon: mE.nameOfId(OE)
            });
            const lE = !0 === mE.getClientOption("creative");
            let UE = [],
              DE = null;
            if (XE > oE.Bd) {
              for (let mE = oE.Bd; mE < XE; mE++) UE.push(Al(EE.slot(mE)));
              DE = {
                type: null,
                pos: [...EE.Km],
                numSlots: XE - oE.Bd,
                ironChest: null
              }
            } else lE && (UE = ol(mE));
            return {
              player: uE,
              chestOrCreative: UE,
              chest: DE,
              creative: lE,
              selectedSlot: EE.selectedSlot,
              freeSlots: EE.freeSlots()
            }
          }), (0, Ul.f)("creative")),
          hotbar: el(EE, (() => {
            if (0 === EE.length) return Ll;
            const mE = [];
            for (let EE = 0; EE < Il; EE++) mE.push(pE(EE));
            return {
              items: mE,
              ammo: EE.amountOf("Ammo"),
              selectedSlot: EE.selectedSlot
            }
          }), (0, Ul.e)("DisplayName", "GunStats")),
          crafting: el(EE, lE.read, null, lE.watchFocus),
          heldItemAim: el(EE, (() => {
            var uE;
            if (!XE()) return Ml;
            const OE = null === (uE = EE.held()) || void 0 === uE ? void 0 : uE.typeObj,
              pE = "Gun" === (null === OE || void 0 === OE ? void 0 : OE.type),
              lE = void 0 !== OE && void 0 !== mE.getItemStat(OE.name, "dashImpulse");
            return {
              gun: pE,
              aimable: pE || !0 === (null === OE || void 0 === OE ? void 0 : OE.showsAimingUi),
              chargeName: "Chargeable" === (null === OE || void 0 === OE ? void 0 : OE.type) ? OE.name : null,
              dashName: lE ? OE.name : null
            }
          }), null, (EE => function(EE, mE) {
            let XE = EE();
            return (0, Cl.x)((() => {
              const uE = EE();
              uE !== XE && (XE = uE, mE(uE))
            }))
          }(XE, EE)))
        },
        events: {
          hotbarSlotRequested: (0, Ul.c)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, Ul.c)("ScrollInventorySlot"),
          numberKeyPressed: (0, Ul.c)("numkeyPressed"),
          inventoryDropRequested: (0, Ul.c)("DropInvenItem"),
          chestToggled: (0, Ul.c)("chestToggleFromServer"),
          chestRefreshed: (0, Ul.c)("chestRefreshedFromServer", yl),
          inventorySynced: (0, Ul.c)("syncedInvenFromServer", yl),
          enchantingTableOpened: (0, Ul.c)("enchantingTable", (EE => {
            let {
              position: XE,
              TD: uE
            } = EE;
            return {
              position: [...XE],
              blockName: mE.getMetaInfo(uE).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(mE) {
            EE.selectSlot(mE), EE.flush(uE)
          },
          removeInventoryItem(mE) {
            let {
              slot: XE,
              amount: uE,
              drop: pE
            } = mE;
            return OE(EE.remove(XE, uE, pE))
          },
          swapInventorySlots(mE) {
            let {
              a: XE,
              b: uE
            } = mE;
            return OE(EE.swap(XE, uE))
          },
          moveInventoryItem(mE) {
            let {
              from: XE,
              to: uE,
              amount: pE
            } = mE;
            return OE(EE.move(XE, uE, pE))
          },
          quickMoveInventoryItem(mE) {
            let {
              slot: XE,
              start: uE,
              end: pE,
              amount: lE
            } = mE;
            return OE(EE.quickMove(XE, uE, pE, lE))
          },
          closeChest() {
            EE.closeChest(), EE.flush(uE), DE.n.DI("chestClosedByPlayer")
          },
          focusCrafting(EE) {
            lE.setFocus(EE)
          },
          craftRecipe(mE) {
            let {
              name: XE,
              nC: uE,
              times: pE
            } = mE;
            return OE(EE.craft(XE, uE, pE))
          },
          salvageItem(mE) {
            let {
              slot: XE,
              name: uE,
              amount: pE
            } = mE;
            return OE(EE.salvage(XE, uE, pE))
          },
          enchantItem(mE) {
            let {
              slot: XE,
              level: uE,
              tablePos: OE
            } = mE;
            EE.enchant(XE, uE, OE)
          }
        },
        queries: {
          enchantingOffer(XE) {
            let {
              slot: uE,
              blockName: OE
            } = XE;
            return function(EE, mE, XE, uE) {
              const OE = EE.slot(XE);
              if (!OE || !mE.getClientOption("canCraft") || !(0, ll.i)(uE) || (0, ll.h)(OE.attributes)) return Tl;
              const pE = (0, ql.enchantmentPerksOf)(mE.getItemId(OE.name));
              if (0 === pE.length) return Tl;
              const lE = [];
              for (let UE = 0; UE < Dl.c; UE++) {
                const {
                  commonProb: EE,
                  uncommonProb: mE,
                  rareProb: XE,
                  epicProb: OE,
                  legendaryProb: pE,
                  level: DE
                } = (0, ll.b)(uE, UE);
                lE.push({
                  level: DE,
                  odds: [EE, mE, XE, OE, pE].map((EE => 100 * EE))
                })
              }
              return {
                perks: [...pE],
                options: lE
              }
            }(EE, mE, uE, OE)
          }
        }
      }
    }
    const Tl = Object.freeze({
      perks: [],
      options: []
    });

    function yl() {
      return null
    }

    function bl(EE, mE, XE, uE) {
      const OE = [];
      for (let pE = 0; pE < XE; pE++) {
        const XE = EE.getUint16(mE + 2 * pE, !0);
        0 !== XE && OE.push(uE.nameOfId(XE))
      }
      return OE
    }

    function Hl(EE) {
      let mE = oE.kb.BYTES;
      for (let XE = oE.kb.recipes(EE, 0); XE > 0; XE--) mE = hl(EE, mE);
      return mE
    }

    function hl(EE, mE, XE) {
      let uE = oE.eb.requires(EE, mE);
      for (mE += oE.eb.BYTES; uE > 0; uE--) {
        const uE = oE.fb.items(EE, mE);
        null === XE || void 0 === XE || XE(uE, mE + oE.fb.BYTES, oE.fb.amount(EE, mE)), mE += oE.fb.BYTES + 2 * uE
      }
      return mE
    }
    class jl {
      constructor(EE) {
        this.api = EE, this.positions = new Map, this.targeted = {
          TY: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          GK: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(EE) {
        let mE = this.positions.get(EE);
        return mE || (this.api.checkValid(EE) || this.api.isLocal(EE) ? (mE = [NaN, NaN, NaN], this.api.readPosition(EE, mE), this.positions.set(EE, mE), mE) : null)
      }
      tV() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [mE, XE] of this.positions) this.api.readPosition(mE, XE) || this.api.checkValid(mE) || this.api.isLocal(mE) || this.positions.delete(mE);
        const EE = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (oE.s.playerFlags(EE, 0) & oE.Qd.Breaking) && oE.s.breakingProgress(EE, 0) >= 0, this.isBreaking)
          for (let mE = 0; mE < 3; mE++) this.breaking[mE] = oE.s.breakingPos(EE, 0, mE)
      }
      refreshTarget() {
        const EE = this.api.apiView,
          mE = oE.s.targetBlockId(EE, 0);
        if (this.hasTarget = mE !== oE.jd, this.hasTarget) {
          const XE = this.targeted;
          XE.TY = mE;
          for (let mE = 0; mE < 3; mE++) XE.position[mE] = oE.s.targetBlock(EE, 0, mE), XE.normal[mE] = oE.s.targetNormal(EE, 0, mE), XE.GK[mE] = oE.s.targetAdjacent(EE, 0, mE)
        }
      }
      despawned(EE) {
        const mE = this.positions.get(EE);
        mE && !this.api.isLocal(EE) && (mE.fill(NaN), this.positions.delete(EE))
      }
    }
    var zl = XE(43562),
      Ql = XE(43546),
      Sl = XE(41596),
      il = XE(38456);
    const sl = 1,
      Rl = 2;
    class Bl {
      constructor() {
        this.game = new il.b, this.client = new il.b, this.held = 0, this.movesFly = null
      }
      setGame(EE) {
        if (null === EE || "object" !== typeof EE) return !1;
        const {
          key: mE,
          value: XE
        } = EE;
        return "string" === typeof mE && (this.game.setBooleanType(mE, Boolean(XE)), !0)
      }
      setClient(EE, mE) {
        this.client.setBooleanType(EE, mE)
      }
      clearGame() {
        this.game = new il.b, this.movesFly = null
      }
      setMovesFly(EE) {
        this.movesFly = EE
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? sl : 0) | (this.client._getTotalBooleanVal() ? Rl : 0)
      }
      write(EE) {
        const mE = this.perms(),
          {
            movesFly: XE
          } = this;
        if (mE === this.held && null === XE) return !0;
        let uE = oE.Sb.Keep;
        return null !== XE && (uE = XE ? oE.Sb.On : oE.Sb.Off), !(!EE || !(0, oE.Be)(EE, 0, uE, mE, XE ? 1 : 0)) && (this.held = mE, this.movesFly = null, !0)
      }
    }
    var fl = XE(43756);
    class Kl {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = EE, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: qE.e,
          get y() {
            return mE()
          }
        }
      }
      get hasView() {
        const EE = this.api.apiView,
          mE = oE.s.viewProj;
        return 0 !== mE(EE, 0, 3) || 0 !== mE(EE, 0, 7) || 0 !== mE(EE, 0, 11) || 0 !== mE(EE, 0, 15)
      }
      get cameraPosition() {
        const EE = this.api.apiView,
          {
            eye: mE
          } = this;
        for (let XE = 0; XE < 3; XE++) mE[XE] = oE.s.eye(EE, 0, XE);
        return mE
      }
      get cameraDirection() {
        const EE = this.api.apiView,
          mE = oE.s.viewProj,
          XE = mE(EE, 0, 3),
          uE = mE(EE, 0, 7),
          OE = mE(EE, 0, 11),
          pE = Math.hypot(XE, uE, OE),
          {
            forward: lE
          } = this;
        return pE > 0 && (lE[0] = XE / pE, lE[1] = uE / pE, lE[2] = OE / pE), lE
      }
      get cameraHeading() {
        return oE.s.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return oE.s.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return oE.s.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return oE.s.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(EE) {
        return this.screenPos(EE, !0)
      }
      screenPos(EE, mE) {
        this.clip(EE, mE);
        const {
          clipX: XE,
          clipY: uE,
          clipW: OE
        } = this;
        if (OE > 0) {
          const EE = XE / OE * 50,
            mE = -uE / OE * 50;
          return Math.abs(EE) <= this.screenBandPct.x && Math.abs(mE) <= this.screenBandPct.y ? {
            x: 50 + EE,
            y: 50 + mE
          } : this.clampToBand(EE, mE)
        }
        const pE = this.cameraPosition,
          lE = Math.hypot(EE[0] - pE[0], EE[1] - pE[1], EE[2] - pE[2]),
          UE = this.api.apiView,
          DE = oE.s.viewProj,
          qE = lE > 0 ? XE / lE : 0,
          CE = lE > 0 ? -uE / lE : 0,
          IE = Math.hypot(DE(UE, 0, 1), DE(UE, 0, 5), DE(UE, 0, 9)),
          cE = qE / Math.hypot(DE(UE, 0, 0), DE(UE, 0, 4), DE(UE, 0, 8)),
          LE = CE / IE,
          ME = !(Math.abs(cE) >= .001 || Math.abs(LE) >= .001);
        return this.clampToBand(qE, ME ? -(IE || 1) : CE)
      }
      projectDirectionToScreenPos(EE) {
        if (!this.hasView) return;
        const mE = this.cameraPosition,
          XE = this.along;
        for (let uE = 0; uE < 3; uE++) XE[uE] = mE[uE] + 10 * EE[uE];
        return this.screenPos(XE, !1)
      }
      projectWorldPosToViewport(EE) {
        this.clip(EE, !0);
        const {
          clipX: mE,
          clipY: XE,
          clipW: uE
        } = this;
        return uE > 0 ? {
          x: 50 + mE / uE * 50,
          y: 50 - XE / uE * 50
        } : null
      }
      clip(EE, mE) {
        mE && (0, fl.e)();
        const XE = this.api.apiView,
          uE = EE[0] - oE.s.origin(XE, 0, 0),
          OE = EE[1] - oE.s.origin(XE, 0, 1),
          pE = EE[2] - oE.s.origin(XE, 0, 2),
          lE = oE.s.viewProj;
        this.clipX = lE(XE, 0, 0) * uE + lE(XE, 0, 4) * OE + lE(XE, 0, 8) * pE + lE(XE, 0, 12), this.clipY = lE(XE, 0, 1) * uE + lE(XE, 0, 5) * OE + lE(XE, 0, 9) * pE + lE(XE, 0, 13), this.clipW = lE(XE, 0, 3) * uE + lE(XE, 0, 7) * OE + lE(XE, 0, 11) * pE + lE(XE, 0, 15)
      }
      clampToBand(EE, mE) {
        return (0, qE.i)(EE, mE, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var gl = XE(7861);
    const Wl = new TextEncoder,
      xl = new Uint8Array(oE.M * oE.K);
    class Nl {
      constructor() {
        this.buttons = [], this.held = !0
      }
      set(EE) {
        this.buttons = EE, this.held = !1
      }
      attached() {
        this.held = 0 === this.buttons.length
      }
      write(EE) {
        if (this.held) return;
        const mE = new Uint8Array(oE.M),
          XE = new Uint8Array(oE.M);
        let uE = 0,
          OE = 0;
        for (const {
            id: pE,
            keycode: lE
          }
          of this.buttons) {
          if (uE === oE.M) break;
          const {
            read: EE,
            written: UE
          } = Wl.encodeInto(pE, xl.subarray(OE, OE + oE.K));
          if (EE < pE.length) continue;
          const DE = gl.k[lE];
          mE[uE] = "number" === typeof DE ? DE : 0, XE[uE] = UE, uE++, OE += UE
        }
        this.held = (0, oE.qe)(EE, 0, uE, mE, XE, xl.subarray(0, OE))
      }
    }

    function Fl(EE, mE, XE) {
      const uE = Wl.encode(mE);
      return uE.length <= oE.K && function(EE, mE, XE, uE) {
        return (0, dO.c)(), (0, oE.Nf)(EE, mE, XE, uE)
      }(EE, 0, XE ? 1 : 0, uE)
    }
    const wl = {
        message: [{
          translationKey: "general:bunnyHoppingDisabled"
        }],
        timeoutLength: 2e3,
        type: "Error"
      },
      Gl = new TextDecoder,
      vl = new TextEncoder,
      nl = new Uint8Array(0),
      Vl = [0, 0, 0],
      Yl = {
        off: oE.Sd.Off,
        key: oE.Sd.Key,
        touch: oE.Sd.Touch
      };
    class kl {
      constructor(EE) {
        var mE;
        this.options = EE, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new Nl, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = sE.q.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new Bl, this.stopped = () => !1, this.onError = void 0, this.netBatch = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.AI = EE => {
          if ((0, PE.h)(EE)) throw EE;
          this.onError(EE)
        }, this.api = EE.api, this.tables = EE.tables, this.onError = null !== (mE = EE.onError) && void 0 !== mE ? mE : EE => {
          console.error("Error in client game callback", EE)
        };
        const XE = EE.batchUpdates;
        this.netBatch = XE ? function(EE, mE) {
          return {
            joins: EE => "message" === EE.type && EE.iD === El.Fc.NewClientOptions,
            run: XE => {
              const uE = {};
              try {
                EE((() => {
                  try {
                    XE()
                  } catch (EE) {
                    uE.threw = !0, uE.error = EE
                  }
                }))
              } catch (OE) {
                mE(OE)
              }
              if (uE.threw) throw uE.error
            }
          }
        }(XE, this.onError) : void 0, this.renderFrame = new Kl(this.api, EE.screenBandY), this.live = new jl(this.api), this.chunks = new tX(this.api.memory, (() => this.api.apiView)), this.items = new hp({
          api: this.api,
          tables: EE.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: EE.beforeOp
        });
        const uE = () => this.stopped() ? null : this.cmd,
          OE = () => this.sessionLive;
        this.entityInfoWatch = new ap({
          cmd: uE,
          onError: this.onError
        }), this.entityInfo = new tp({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: OE
        }), this.particles = new wp({
          cmd: uE,
          isSessionLive: OE,
          onError: this.onError
        }), this.clientApi = new ep({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: EE.tables,
          cmd: uE,
          sendCmd: () => this.sendCmd(),
          isSessionLive: OE,
          beforeWrite: () => {
            var mE;
            if (this.stopped()) return !1;
            const XE = this.generation;
            return !1 !== (null === (mE = EE.beforeWrite) || void 0 === mE ? void 0 : mE.call(EE)) && XE === this.generation
          },
          playerDbId: () => {
            const EE = this.session;
            if (null === EE) throw new Error("No game session has started, so the local player has no DB id");
            return EE.playerDbId
          },
          playSound: EE.playSound,
          preloadSounds: EE.preloadSounds,
          hasPackModel: EE.hasPackModel,
          connectionSuspended: EE.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new gX({
          api: this.api,
          reportError: mE => {
            var XE;
            this.AI(mE), null === (XE = EE.reportCameraFault) || void 0 === XE || XE.call(EE, mE)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: EE.cameraScreen,
          showFacing: EE.showCameraFacing,
          watched: {
            predict: (EE, mE) => {
              this.predictFollowTarget(EE, mE)
            },
            clear: () => {
              this.clearFollowPrediction()
            }
          }
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= Jl(this.items, this.tables, (() => this.localPlayerAlive()), this.AI), this.itemSources
      }
      get isSessionLive() {
        return this.sessionLive
      }
      get isCoreRunning() {
        return this.sessionLive && !this.stopped()
      }
      localPlayerAlive() {
        return !this.sessionLive || this.stopped() || !1 !== this.api.isAlive(this.boundId)
      }
      localDeaths() {
        return this.isCoreRunning ? this.api.localDeaths() : null
      }
      clickCodeBlock(EE) {
        const mE = this.sessionLive ? this.sendCmd() : null;
        return null !== mE && (XE = mE, uE = 0, OE = EE[0], pE = EE[1], lE = EE[2], (0, dO.c)(), (0, oE.ye)(XE, uE, OE, pE, lE));
        var XE, uE, OE, pE, lE
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(EE) {
        const mE = this.liveCmd();
        return null === mE ? (this.pendingZoom = EE, !1) : (this.pendingZoom = null, (0, oE.Ag)(mE, 0, EE, 1))
      }
      kF(EE) {
        const mE = this.stopped() ? null : this.cmd;
        return null !== mE && (0, oE.xg)(mE, 0, EE ? 1 : 0)
      }
      respawn() {
        const EE = this.sessionLive ? this.sendCmd() : null;
        return null !== EE && (mE = EE, XE = 0, (0, dO.c)(), (0, oE.$f)(mE, XE));
        var mE, XE
      }
      bindCustomButtonKeys(EE) {
        this.customButtons.set(EE)
      }
      pressCustomButton(EE, mE) {
        const XE = this.sessionLive ? this.sendCmd() : null;
        return null !== XE && Fl(XE, EE, mE)
      }
      predictSpectatorSwitch(EE, mE) {
        this.sessionLive && this.scriptedCamera.predictSpectatorSwitch(EE, mE)
      }
      padMove(EE, mE, XE, uE, OE, pE) {
        const lE = this.liveCmd();
        return null !== lE && (0, oE.nf)(lE, 0, EE, mE, XE, uE, OE, pE)
      }
      thirdPersonFor(EE) {
        const mE = this.liveCmd();
        return null !== mE && (0, oE.Cg)(mE, 0, null !== EE && void 0 !== EE ? EE : 1 / 0)
      }
      predictFollowTarget(EE, mE) {
        const XE = this.liveCmd();
        return null !== XE && (0, oE.Jf)(XE, 0, EE, mE, 0)
      }
      clearFollowPrediction() {
        const EE = this.liveCmd();
        return null !== EE && (0, oE.Jf)(EE, 0, 0, 0, 1)
      }
      send(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const uE = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== uE && aO(uE, XE ? AE.Ed : 0, EE, (0, jX.f)(mE))
      }
      socketAttached(EE) {
        this.openSocket = EE, this.socketLeftSinceAttach = !1
      }
      socketDetached(EE) {
        this.openSocket === EE && (this.openSocket = 0)
      }
      socketLeft() {
        this.openSocket = 0, this.socketLeftSinceAttach = !0
      }
      sendCmd() {
        return this.socketLeftSinceAttach || this.stopped() ? null : this.cmd
      }
      liveCmd() {
        return this.isCoreRunning ? this.cmd : null
      }
      attach(EE) {
        const mE = () => EE.isStopped;
        this.stopped = mE, this.cmd = EE.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const XE = this.api.apiView;
        this.overflowGen = oE.s.eventOverflowGen(XE, 0), this.resyncOwed = 0 !== oE.s.eventOverflowMask(XE, 0), EE.setGameHost(this), EE.setEventWalker((EE => {
          this.api.walk(EE, this, mE)
        }))
      }
      watchPromptPick(EE) {
        this.promptWatch = EE, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : rl(oE.s.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? oE.yc.None : oE.s.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : oE.s.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === EE || EE >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, EE, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(EE) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(EE)
      }
      netEvent(EE) {
        "connection" === EE.type ? EE.phase === AE.R.Activated && EE.conn !== this.activeConn && EE.conn > this.closedThrough ? (this.endSession(), this.activeConn = EE.conn, this.endGameGrants(), this.dropGameCamera()) : EE.phase !== AE.R.Left && EE.phase !== AE.R.Closed || EE.conn !== this.activeConn ? EE.phase === AE.R.Resumed && 0 !== this.activeConn && EE.conn > this.closedThrough && (this.activeConn = EE.conn) : this.closeGame() : EE.conn === this.activeConn && 0 !== EE.conn && (EE.iD === Ql.v ? this.gunHit(EE.payload) : EE.iD === El.Fc.EditItemCraftingRecipes || EE.iD === Ql.W ? this.items.touch() : (this.serverOptions(EE), this.gameMessage(EE)));
        const mE = this.options.onNetEvent;
        mE && this.guard((() => {
          mE(EE)
        }))
      }
      serverOptions(EE) {
        const mE = this.options.serverOptions,
          XE = mE ? this.decoded(ml, EE) : null;
        if (mE && XE) {
          this.guard((() => {
            mE.applyNewClientOptions(XE)
          }));
          const EE = XE.holdThirdPerson;
          void 0 !== EE && (this.thirdPersonWanted = EE, this.writeOwedThirdPerson())
        }
      }
      gameMessage(EE) {
        let mE = null;
        try {
          mE = function(EE) {
            if ("message" !== EE.type || EE.iD !== El.Fc.GameCodeMessage || EE.payloadKind !== AE.xc.Msgpack) return null;
            const mE = (0, jX.e)(EE.payload);
            if (null === mE || "object" !== typeof mE || "string" !== typeof mE.messageType) throw new Error("GameCodeMessage without a messageType");
            return mE
          }(EE)
        } catch (XE) {
          this.sessionLive && this.onError(XE)
        }
        if (mE) {
          const {
            messageType: EE,
            data: XE
          } = mE;
          if ((0, fE.f)(EE)) return void this.guard((() => {
            (0, fE.e)(EE, XE)
          }));
          "freeCamPerms" === EE && this.freeCam.setGame(XE) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (mE => {
            mE.onReceivedMessageFromServer(EE, XE)
          }))
        }
      }
      decoded(EE, mE) {
        try {
          return EE(mE)
        } catch (XE) {
          return this.onError(XE), null
        }
      }
      setClientFreeCameraGrant(EE, mE) {
        this.freeCam.setClient(EE, mE), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(EE) {
        this.freeCam.setMovesFly(EE), this.writeFreeCam()
      }
      setBlockHighlight(EE) {
        this.highlight = EE, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const EE = this.thirdPersonWanted;
        EE !== this.thirdPersonHeld && this.thirdPersonFor(EE ? void 0 : 0) && (this.thirdPersonHeld = EE)
      }
      writeOwedHighlight() {
        const EE = this.liveCmd();
        if (null === EE || !this.highlightOwed) return;
        const mE = this.highlight;
        this.highlightOwed = null === mE ? !(0, oE.Te)(EE, 0, Vl, Vl, 0) : !(0, oE.Te)(EE, 0, mE.pos, mE.normal, 1)
      }
      localPlayerBound(EE) {
        var mE, XE;
        if (0 === this.activeConn || this.sessionLive && EE === this.boundId) return;
        const uE = this.sessionLive;
        let OE, pE, UE, DE;
        this.endSession(), uE && this.restartGameCamera();
        try {
          var qE;
          this.session = null;
          const EE = this.options.sessionInfo(this.activeConn);
          if (this.session = EE, !EE) return;
          OE = EE.gameNameWithVariation, pE = null !== (qE = (0, lE.ub)(OE)) && void 0 !== qE ? qE : void 0, UE = (0, RE.m)(EE.lobbyName), DE = (0, RE.y)(EE.lobbyName)
        } catch (JE) {
          return void this.onError(JE)
        }
        const CE = {
          localPlayerId: String(EE)
        };
        let IE = {},
          cE = [];
        try {
          var LE, ME;
          IE = null !== (LE = null === (ME = this.options.gameFactory((0, lE.Ab)(OE))) || void 0 === ME ? void 0 : ME(DE, UE, pE, CE)) && void 0 !== LE ? LE : {}
        } catch (JE) {
          this.AI(JE)
        }
        try {
          var eE, AE;
          cE = function(EE, mE) {
            return Object.values({
              ...EE,
              ...mE
            }).filter((EE => null !== EE))
          }(null === (eE = (AE = this.options).defaultPlugins) || void 0 === eE ? void 0 : eE.call(AE, DE, UE, pE, CE), IE.plugins)
        } catch (JE) {
          this.AI(JE)
        }
        const PE = [IE, ...cE];
        this.owners = PE, this.tickers = PE.filter((EE => void 0 !== EE.KI)), this.renderers = PE.filter((EE => void 0 !== EE.onAfterRender)), this.receivers = PE.filter((EE => void 0 !== EE.onReceivedMessageFromServer)), this.writeAltVeto(PE), this.writeHooks(PE), this.writePublicLobby(DE), this.writeLocalDbId(null !== (mE = null === (XE = this.session) || void 0 === XE ? void 0 : XE.playerDbId) && void 0 !== mE ? mE : null), this.boundId = EE, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(PE, (EE => {
          var mE;
          null === (mE = EE.onCreate) || void 0 === mE || mE.call(EE, this.clientApi)
        }));
        const oE = this.generation;
        setTimeout((() => {
          oE === this.generation && !0 === this.tables.getClientOption("creative") && ol(this.tables)
        }), 0)
      }
      chunkSlot(EE, mE, XE, uE, OE, pE) {
        const lE = this.chunks.apply(EE, mE, XE, uE, OE, pE);
        "arrived" === lE ? (0, BE.f)() : "reset" === lE && (0, BE.d)()
      }
      entityAdded(EE) {
        var mE;
        this.entityInfo.stale(EE), null === (mE = this.options.replayEntities) || void 0 === mE || mE.entityAdded(EE)
      }
      entityInfoChanged(EE) {
        var mE;
        this.entityInfo.stale(EE), null === (mE = this.options.replayEntities) || void 0 === mE || mE.entityInfoChanged(EE)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const EE = performance.now();
          this.round(this.tickers, Zl), (0, Cl.d)(performance.now() - EE)
        }
      }
      afterWalk(EE) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const mE = this.options.replayEntities;
        mE && this.guard((() => {
          this.entityInfoWatch.want(dp, mE.wantsWatch), mE.flush(this.entityInfoWatch.on)
        }));
        const XE = this.api.apiView,
          uE = oE.s.frameMs(XE, 0);
        Sl.i.frame(uE, oE.s.heading(XE, 0), oE.s.pitch(XE, 0), Sl.d[EE]);
        const OE = (0, Cl.k)(EE, uE);
        if (null !== OE) {
          const EE = this.renderFrame;
          this.guard((() => {
            (0, ul.c)().turnDamageIndicators(EE.cameraHeading), (0, ul.c)().turnSoundCues(EE.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(OE)
          })), this.round(this.renderers, (mE => {
            mE.onAfterRender(OE, EE)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== OE)
        } catch (lE) {
          this.AI(lE)
        }
        this.showZoom(), this.items.flush(this.AI), this.writePromptWatch(), this.writeCustomButtons();
        const pE = this.ticks;
        this.ticks = 0, (0, Cl.h)(pE, EE, OE, this.AI)
      }
      entityRemoved(EE) {
        this.live.despawned(EE), this.entityInfo.removed(EE)
      }
      ackEventOverflow() {
        const EE = this.api.apiView,
          mE = oE.s.eventOverflowGen(EE, 0),
          XE = mE - this.overflowGen >>> 0;
        if (0 === XE && !this.resyncOwed) return;
        this.overflowGen = mE;
        const uE = oE.s.eventOverflowMask(EE, 0),
          OE = this.cmd;
        0 === uE || null === OE || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, oE.Ae)(OE, 0, uE);
        const pE = this.options.onEventOverflow;
        0 !== XE && pE && this.guard((() => {
          pE(uE, XE)
        }))
      }
      gameCall(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
        if (EE === oE.kc.Director) try {
          return this.scriptedCamera.call(mE, XE, uE, OE, pE, lE)
        } catch (qE) {
          return this.AI(qE), oE.lb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return EE === oE.kc.AltVeto ? oE.h.Allow : 0;
        try {
          return this.callGames(EE, mE, XE, uE, OE, pE, lE, UE)
        } catch (qE) {
          throw (0, PE.h)(qE) && (this.fault = qE), qE
        }
      }
      takeFault() {
        const EE = this.fault;
        return this.fault = void 0, EE
      }
      callGames(EE, mE, XE, uE, OE, pE, lE, UE) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: DE
        } = this.options, qE = String(this.boundId);
        switch (EE) {
          case oE.kc.AltVeto:
          case oE.kc.AltAction: {
            const UE = 0 !== lE,
              [CE, IE, cE] = UE ? [mE, XE, uE] : [void 0, void 0, void 0],
              LE = UE ? DE.nameOfId(OE) : "Air",
              ME = rl(pE);
            if (EE === oE.kc.AltAction) return this.first((EE => {
              var mE;
              return null === (mE = EE.onPlayerAltAction) || void 0 === mE ? void 0 : mE.call(EE, qE, CE, IE, cE, LE, ME)
            })), 0;
            const eE = this.first((EE => {
              var mE;
              return null === (mE = EE.onPlayerAttemptAltAction) || void 0 === mE ? void 0 : mE.call(EE, qE, CE, IE, cE, LE, ME)
            }));
            return "preventAction" === eE ? oE.h.Prevent : "preventPlacement" === eE ? oE.h.PreventPlacement : oE.h.Allow
          }
          case oE.kc.Click: {
            const EE = UE,
              CE = 0 !== (EE & oE.U.Alt),
              IE = 0 !== (EE & oE.U.HasPos),
              cE = IE ? DE.nameOfId(OE) : "Air",
              [LE, ME, eE] = IE ? [mE, XE, uE] : [null, null, null],
              AE = rl(pE),
              PE = 0 !== (EE & oE.U.Up),
              JE = rl(lE);
            if (0 === (EE & oE.U.AttackOnly) && this.first((EE => {
                var mE, XE;
                return PE ? null === (mE = EE.onPlayerClickUp) || void 0 === mE ? void 0 : mE.call(EE, qE, CE, LE, ME, eE, cE, AE) : null === (XE = EE.onPlayerClick) || void 0 === XE ? void 0 : XE.call(EE, qE, CE, LE, ME, eE, cE, AE)
              })), !PE && !CE && null !== JE) {
              const EE = this.clientApi.getPositionView(JE),
                mE = EE ? [EE[0], EE[1], EE[2]] : [0, 0, 0];
              this.first((EE => {
                var XE;
                return null === (XE = EE.onPlayerAttackEntity) || void 0 === XE ? void 0 : XE.call(EE, qE, JE, mE)
              }))
            }
            return 0
          }
          case oE.kc.ChangeBlock: {
            const EE = DE.nameOfId(OE),
              lE = DE.nameOfId(pE);
            return this.first((OE => {
              var pE;
              return null === (pE = OE.onPlayerChangeBlock) || void 0 === pE ? void 0 : pE.call(OE, qE, mE, XE, uE, EE, lE)
            })), 0
          }
          case oE.kc.DropItem: {
            const EE = DE.nameOfId(mE);
            return this.first((mE => {
              var OE;
              return null === (OE = mE.onPlayerDropItem) || void 0 === OE ? void 0 : OE.call(mE, qE, EE, XE, uE)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${EE}`)), 0
        }
      }
      changeBlockFail(EE, mE, XE, uE, OE, pE, lE) {
        const UE = OE === oE.Zc ? null : Gl.decode(this.api.eventBytes(pE, Math.min(OE, lE)));
        this.failures.push({
          PO: [EE, mE, XE],
          oO: uE,
          JO: UE
        })
      }
      changeBlockFailEnd() {
        const EE = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (mE => {
          var XE;
          null === (XE = mE.onChangeBlockFail) || void 0 === XE || XE.call(mE, EE)
        })), this.DI("blockChangeRefused", null), this.DI("EditBoard", {
          pos: null
        }), this.DI("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(EE, mE, XE, uE, OE, pE) {
        EE === oE.Fc.ChestOpened ? this.items.chestOpened(XE, uE, OE) : EE !== oE.Fc.Synced && EE !== oE.Fc.ChestClosed && EE !== oE.Fc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(EE, mE, XE, uE) {
            switch (EE) {
              case oE.Fc.Synced:
                DE.n.DI("syncedInvenFromServer");
                break;
              case oE.Fc.ChestOpened:
              case oE.Fc.ChestClosed:
                DE.n.DI("chestToggleFromServer", EE === oE.Fc.ChestOpened, !0);
                break;
              case oE.Fc.ChestRefreshed:
                DE.n.DI("chestRefreshedFromServer");
                break;
              case oE.Fc.EnchantingTable:
                DE.n.DI("enchantingTable", {
                  TD: uE,
                  position: XE
                });
                break;
              case oE.Fc.HotbarRequest:
                DE.n.DI("setSelectedInventorySlotI", mE, !0);
                break;
              case oE.Fc.Scrolled:
                DE.n.DI("ScrollInventorySlot", mE);
                break;
              case oE.Fc.NumberKey:
                DE.n.DI("numkeyPressed", mE + 1);
                break;
              case oE.Fc.DropRequested:
                DE.n.DI("DropInvenItem", 0 !== mE);
                break;
              default:
                throw new PE.c(`InventoryEvent of no kind: what ${EE}`)
            }
          }(EE, mE, [XE, uE, OE], pE)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(EE, mE, XE, uE) {
        this.DI("shotPlayer", {
          playerId: String(EE),
          damage: mE,
          wasCrit: 0 !== uE,
          distance: XE
        })
      }
      localHurt(EE, mE, XE) {
        if (0 === (XE & AE._b.Watched)) this.DI("closeShopOnDamaged", null);
        else if (!(0, gE.d)()) return;
        this.guard((() => {
          DE.n.DI("damagedByOtherPlayer", {
            RE: null,
            direction: Number.isNaN(mE) ? null : mE,
            yp: EE
          })
        }))
      }
      attackHit(EE, mE, XE, uE, OE) {
        this.guard((() => {
          DE.n.DI("yourAttackHit", {
            Lp: uE,
            screenPos: this.renderFrame.projectDirectionToScreenPos([EE, mE, XE]),
            hitSelf: OE
          })
        }))
      }
      physicsType(EE) {
        this.localPhysicsType = EE, this.DI("PlayerPhysicsTypeUpdate", EE)
      }
      vehicleEffect(EE, mE, XE, uE, OE) {
        this.guard((() => {
          EE === AE.Rd.UPDATE ? (0, WE.h)(mE, {
            icon: XE,
            level: uE,
            displayName: null,
            durationMs: OE
          }) : KE.d.remove(mE)
        }))
      }
      zoomChanged(EE) {
        this.zoom = EE, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.DI("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.DI("showBottomMessage", wl)
      }
      showZoom() {
        const EE = this.scriptedCamera.holdsView();
        !this.zoomUnshown || EE && this.zoomHeld || (this.zoomUnshown = !1, this.DI("cameraZoomSet", this.zoom)), this.zoomHeld = EE
      }
      gunHit(EE) {
        this.guard((() => {
          const {
            RE: mE,
            fE: XE
          } = (0, zl.e)(Ql.v, EE);
          DE.n.DI("damagedByOtherPlayer", {
            RE: mE,
            direction: XE
          })
        }))
      }
      uiEvent(EE, mE, XE, uE, OE, pE, lE, UE) {
        this.guard((() => {
          Ol(EE, mE, [XE, uE, OE], pE, this.items, this.options.tables, (() => Gl.decode(this.api.eventBytes(lE, UE))))
        }))
      }
      writeAltVeto(EE) {
        const mE = this.cmd;
        if (!mE) return;
        let XE;
        try {
          XE = function(EE, mE) {
            const XE = new Set;
            let uE = !1;
            for (const OE of EE)
              if (OE.onPlayerAttemptAltAction) {
                if (uE = !0, !OE.altVetoBlocks) return {
                  mode: oE.le.All,
                  roots: []
                };
                for (const EE of OE.altVetoBlocks) XE.add(mE.getMetaInfo(EE).rootId)
              } return uE ? XE.size > oE.Qc ? {
              mode: oE.le.All,
              roots: []
            } : {
              mode: oE.le.Filter,
              roots: [...XE]
            } : {
              mode: oE.le.Off,
              roots: []
            }
          }(EE, this.options.tables)
        } catch (OE) {
          this.onError(OE), XE = {
            mode: oE.le.All,
            roots: []
          }
        }
        if (XE.mode === oE.le.Off && !this.vetoSet) return;
        const uE = new Uint8Array(new Uint32Array(XE.roots).buffer);
        (0, oE.gg)(mE, 0, XE.mode, XE.roots.length, uE) ? this.vetoSet = XE.mode !== oE.le.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(EE) {
        const mE = this.cmd;
        if (!mE) return;
        const XE = function(EE) {
          let mE = 0;
          for (const XE of EE) XE.onPlayerAltAction && (mE |= 1 << oE.kc.AltAction), (XE.onPlayerClick || XE.onPlayerClickUp || XE.onPlayerAttackEntity) && (mE |= 1 << oE.kc.Click), XE.onPlayerChangeBlock && (mE |= 1 << oE.kc.ChangeBlock), XE.onPlayerDropItem && (mE |= 1 << oE.kc.DropItem);
          return mE
        }(EE);
        (0 !== XE || this.hooksSet) && ((0, oE.mg)(mE, 0, XE) ? this.hooksSet = 0 !== XE : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const EE = this.cmd;
        EE && !this.stopped() && this.customButtons.write(EE)
      }
      writePromptWatch() {
        const EE = this.cmd,
          mE = this.promptWatch;
        mE !== this.promptWatchSent && EE && !this.stopped() && (0, oE.Kg)(EE, 0, Yl[mE]) && (this.promptWatchSent = mE)
      }
      writePublicLobby(EE) {
        const mE = this.cmd;
        mE && EE !== this.writtenPublicLobby && ((0, oE.yg)(mE, 0, EE ? 1 : 0) ? this.writtenPublicLobby = EE : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(EE) {
        const mE = this.cmd;
        mE && ((0, oE.sg)(mE, 0, null === EE ? 0 : 1, null === EE ? nl : vl.encode(EE)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(EE) {
        const mE = this.generation;
        for (const uE of this.owners) {
          if (mE !== this.generation) break;
          try {
            const mE = EE(uE);
            if (void 0 !== mE) return mE
          } catch (XE) {
            this.AI(XE)
          }
        }
      }
      DI(EE, mE) {
        this.guard((() => {
          DE.n.DI(EE, mE)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (EE) {
          this.AI(EE)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (EE) {
          this.AI(EE)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = sE.q.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const EE = this.owners;
        let mE;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (uE) {
          mE = uE
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (uE) {
          mE ??= uE
        }
        this.round(EE, dl, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (uE) {
          mE ??= uE
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (uE) {
          mE ??= uE
        }
        const XE = this.options.onSessionEnd;
        if (XE) try {
          XE()
        } catch (uE) {
          this.onError(uE)
        }
        void 0 !== mE && this.AI(mE)
      }
      round(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const uE = this.generation;
        for (const pE of EE) {
          if (uE !== this.generation) break;
          try {
            mE(pE)
          } catch (OE) {
            XE ? this.onError(OE) : this.AI(OE)
          }
        }
      }
      guard(EE) {
        try {
          EE()
        } catch (mE) {
          this.AI(mE)
        }
      }
    }

    function rl(EE) {
      return EE === oE.bd ? null : String(EE)
    }

    function Zl(EE) {
      EE.KI(AE.Jd)
    }

    function dl(EE) {
      var mE;
      null === (mE = EE.onClose) || void 0 === mE || mE.call(EE)
    }

    function al(EE, mE) {
      EE.watch((() => {
        const XE = function(EE) {
          const mE = [],
            XE = Math.min(Il, EE.length);
          for (let OE = 0; OE < XE; OE++) {
            var uE;
            const XE = null === (uE = EE.slot(OE)) || void 0 === uE ? void 0 : uE.typeObj,
              pE = XE ? (0, ql.gunTypeOf)(XE.id) : void 0;
            void 0 !== pE && mE.push(UO[pE])
          }
          return mE
        }(EE);
        XE.length > 0 && (mE.preload(XE.flatMap((EE => sO(EE)))), mE.preload(sO(DO)))
      }))
    }
    const tl = "lavaEnter",
      EU = "lavaExit",
      mU = "lavaPop",
      XU = [tl, EU, mU];
    const uU = [...XU, ...yO];
    var OU = XE(38422),
      pU = XE(38398),
      lU = XE(7917),
      UU = XE(13259),
      DU = XE(38427);

    function qU(EE) {
      const mE = (0, pU.countDecodesAs)(new lU.Howl({
          src: [...(0, UU.k)(EE).src],
          pool: 15,
          preload: !1
        }), "sound"),
        XE = mE.load.bind(mE);
      return mE.load = () => (mE._preload = !0, (0, DU.d)(EE), XE()), mE
    }

    function CU(EE, mE, XE) {
      const uE = EE.listener;
      if (uE.positionX) IU(uE.positionX, mE, XE, 0), IU(uE.positionY, mE, XE, 1), IU(uE.positionZ, mE, XE, 2), IU(uE.forwardX, mE, XE, 3), IU(uE.forwardY, mE, XE, 4), IU(uE.forwardZ, mE, XE, 5), IU(uE.upX, mE, XE, 6), IU(uE.upY, mE, XE, 7), IU(uE.upZ, mE, XE, 8);
      else {
        let EE = !1;
        for (let uE = 0; uE < 9; uE++) EE ||= mE[uE] !== XE[uE];
        EE && (uE.setPosition(mE[0], mE[1], mE[2]), uE.setOrientation(mE[3], mE[4], mE[5], mE[6], mE[7], mE[8]), XE.set(mE))
      }
    }

    function IU(EE, mE, XE, uE) {
      mE[uE] !== XE[uE] && (EE.value = mE[uE], XE[uE] = mE[uE])
    }
    class cU {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(EE) {
        this.pose.set(EE);
        const mE = lU.Howler.ctx;
        return !!mE && (mE !== this.watchedCtx && (this.watchedCtx = mE, this.written.fill(Number.NaN), mE.addEventListener("statechange", (() => {
          "running" === mE.state && CU(mE, this.pose, this.written)
        }))), "running" === mE.state && CU(mE, EE, this.written), !0)
      }
      muffle(EE) {
        (0, XO.g)(EE)
      }
      muffleSound(EE, mE, XE) {
        (0, mO.c)(EE, mE, XE)
      }
    }
    var LU = XE(41791);
    class MU {
      constructor(EE) {
        this.screen = EE, this.hidesHud = !1
      }
      show(EE, mE) {
        this.screen.setFade(EE.colour, EE.alpha), this.screen.setLetterbox(!0 === mE.letterbox, EE.alpha < 1), this.setHudHidden(!0 === mE.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(EE) {
        this.hidesHud !== EE && (this.hidesHud = EE, Gu.e.set({
          isUiHiddenByCamera: EE
        }))
      }
    }
    let eU = null,
      AU = null;

    function PU() {
      return null === eU && (eU = document.createElement("div"), eU.className = "WasmCameraLayer", eU.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(eU)), eU
    }

    function oU() {
      return AU ??= new MU(new LU.h(PU)), AU
    }

    function JU() {
      var EE;
      null === (EE = AU) || void 0 === EE || EE.clear(), TU(null)
    }

    function TU(EE) {
      Gu.e.get("scriptedCameraFacing") !== EE && Gu.e.set({
        scriptedCameraFacing: EE
      })
    }
    var yU = XE(9813),
      bU = XE(9741),
      HU = XE(43598),
      hU = XE(43914),
      jU = XE(6334);
    const zU = Object.entries(oE.ic).reduce(((EE, mE) => {
      let [XE, uE] = mE;
      return EE[uE] = XE, EE
    }), []);

    function QU(EE, mE) {
      var XE;
      return 0 !== ((null !== (XE = EE.itemFlags[mE]) && void 0 !== XE ? XE : 0) & oE.Gc.Stackable)
    }
    const SU = /^(0|[1-9][0-9]*)$/,
      iU = {
        displayName: (EE, mE) => (0, ql.displayNameOf)(mE),
        description: (EE, mE) => (0, ql.descriptionOf)(mE),
        type: (EE, mE) => (0, ql.itemTypeOf)(mE),
        clipSize: (EE, mE) => (0, ql.clipSizeOf)(mE),
        armourReduction: (EE, mE) => (0, ql.armourReductionOf)(mE),
        dashImpulse: (EE, mE) => (0, ql.dashImpulseOf)(mE),
        scopeType: (EE, mE) => (0, ql.scopeTypeOf)(mE),
        stackable: QU,
        harvestType: (EE, mE) => zU[EE.blockHarvestTypes[mE]],
        harvestLevel: (EE, mE) => {
          const XE = EE.blockHarvestLevels[mE];
          return XE === oE.Lc ? void 0 : XE
        },
        harvests: (EE, mE) => {
          var XE;
          const uE = null !== (XE = EE.itemHarvests[mE]) && void 0 !== XE ? XE : 0;
          return 0 !== uE ? zU[uE] : void 0 === (0, ql.harvestsNullLevelOf)(mE) ? void 0 : null
        },
        level: (EE, mE) => {
          var XE, uE;
          const OE = null !== (XE = EE.itemLevels[mE]) && void 0 !== XE ? XE : oE.Lc;
          return OE !== oE.Lc ? OE : null !== (uE = (0, ql.harvestsNullLevelOf)(mE)) && void 0 !== uE ? uE : void 0
        }
      };

    function sU(EE, mE, XE) {
      return BU(new Uint8Array(Math.floor(EE.length / mE)), EE, mE, XE)
    }

    function RU(EE, mE, XE) {
      return BU(new Uint16Array(Math.floor(EE.length / mE)), EE, mE, XE)
    }

    function BU(EE, mE, XE, uE) {
      const OE = new DataView(mE.buffer, mE.byteOffset, mE.byteLength);
      for (let pE = 0; pE < EE.length; pE++) EE[pE] = uE(OE, pE * XE);
      return EE
    }
    class fU {
      constructor(EE, mE) {
        this.options = mE, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = EE => {
          const mE = this.idOf(EE);
          if (void 0 === mE) throw new Error(`No item is named ${EE}, an item's root`);
          return mE
        };
        const XE = mE => {
            const XE = mE();
            return new Uint8Array(EE.memory().buffer, EE.scratch(), XE).slice()
          },
          uE = (new TextDecoder).decode(XE((() => EE.queries.itemNames()))).split("\n"),
          OE = XE((() => EE.queries.blockProps())),
          pE = XE((() => EE.queries.itemProps()));
        this.props = {
          blockFlags: sU(OE, oE.B.BYTES, oE.B.flags),
          blockHarvestTypes: sU(OE, oE.B.BYTES, oE.B.harvestType),
          blockHarvestLevels: sU(OE, oE.B.BYTES, oE.B.harvestLevel),
          blockAttachedTops: RU(OE, oE.B.BYTES, oE.B.attachedTop),
          itemFlags: sU(pE, oE.Kc.BYTES, oE.Kc.flags),
          itemHarvests: sU(pE, oE.Kc.BYTES, oE.Kc.harvests),
          itemLevels: sU(pE, oE.Kc.BYTES, oE.Kc.level)
        }, (0, jU.h)(Object.freeze(uE)), (0, hU.g)()
      }
      idOf(EE) {
        if ("number" === typeof EE) return void 0 === (0, jU.d)(EE) ? void 0 : EE;
        const mE = (0, jU.c)(EE);
        return void 0 === mE && SU.test(EE) ? void 0 === (0, jU.d)(+EE) ? void 0 : +EE : mE
      }
      getMetaInfo(EE) {
        if (!EE || EE === yU.d) return yU.g;
        const mE = this.idOf(EE);
        if (void 0 === mE) throw new Error(`Item ${EE} not found in registry`);
        return this.metaOf(mE)
      }
      blockRootId(EE) {
        return 0 !== EE && void 0 !== (0, jU.d)(EE) ? this.metaOf(EE).rootId : EE
      }
      metaOf(EE) {
        return this.metas[EE] ??= (0, bU.o)((0, jU.d)(EE), EE, this.rootIdOf, (0, ql.rootMetaDescOf)(EE))
      }
      getItemId(EE) {
        if (!EE || EE === yU.d) return 0;
        const mE = this.idOf(EE);
        if (void 0 === mE) throw new Error(`Invalid block name. You sent ${EE}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return mE
      }
      getItemName(EE) {
        if (!EE || EE === yU.d) return yU.d;
        const mE = this.idOf(EE);
        if (void 0 === mE) throw new Error(`Item ${EE} not found in registry`);
        return (0, jU.d)(mE)
      }
      blockNameToBlockId(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (EE === yU.d) return 0;
        let XE = this.idOf(EE);
        if (void 0 === XE || !this.isBlockId(XE)) {
          const mE = EE.indexOf("|"),
            uE = mE > 0 ? (0, jU.c)(EE.slice(0, mE)) : void 0;
          XE = void 0 !== uE && this.isBlockId(uE) && (0, ql.rootMetaDescOf)(uE) === EE ? uE : void 0
        }
        if (void 0 !== XE) return XE;
        if (!mE) throw new Error(`Invalid block name. You sent ${EE}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(EE) {
        return EE > 0 && EE < this.props.blockFlags.length
      }
      nameOfId(EE) {
        return 0 !== EE && (0, jU.d)(EE) || yU.d
      }
      itemType(EE) {
        const mE = EE ? this.idOf(EE) : void 0;
        if (!mE) return null;
        let XE = this.types.get(mE);
        return void 0 === XE && (XE = Object.freeze({
          id: mE,
          name: (0, jU.d)(mE),
          meta: this.getMetaInfo(mE),
          stackable: QU(this.props, mE),
          type: (0, ql.itemTypeNameOf)(mE),
          clipSize: (0, ql.clipSizeOf)(mE),
          scopeType: (0, ql.scopeTypeOf)(mE),
          showsAimingUi: (0, ql.showsAimingUi)(mE)
        }), this.types.set(mE, XE)), XE
      }
      getItemStat(EE, mE) {
        if (HU.d.has(mE)) {
          const XE = "minChargeStateToUse" === mE ? this.getMetaInfo(EE).rootName : this.getItemName(EE),
            uE = this.options.get((0, HU.h)(XE, mE));
          if (null !== uE && void 0 !== uE) return uE
        }
        return this.defaultStat(EE, mE, this.statOf(mE))
      }
      getDisplayName(EE) {
        return this.getItemStat(EE, "displayName")
      }
      getDefaultItemStat(EE, mE) {
        return this.defaultStat(EE, mE, this.statOf(mE))
      }
      statOf(EE) {
        const mE = iU[EE];
        return void 0 === mE && function(EE, mE) {
          throw new Error(`ClientApi.${EE} is not available yet in the wasm client (${mE})`)
        }(`getItemStat("${EE}")`, `a table of the stat: the wasm client answers ${Object.keys(iU).join(", ")}`), mE
      }
      defaultStat(EE, mE, XE) {
        const uE = this.idOf(EE),
          OE = void 0 === uE ? void 0 : XE(this.props, uE);
        return null !== OE && void 0 !== OE || "displayName" !== mE ? OE : this.getItemName(EE)
      }
      getClientOption(EE) {
        return this.options.get(EE)
      }
      getGunStats(EE) {
        return this.getClientOption(`${EE}GunStats`)
      }
      watchClientOption(EE, mE) {
        return this.options.subscribe(EE, mE)
      }
      isSolidBlockId(EE) {
        var mE;
        return 0 !== ((null !== (mE = this.props.blockFlags[EE]) && void 0 !== mE ? mE : 0) & oE.y.Solid)
      }
      isStackableId(EE) {
        return QU(this.props, EE)
      }
      isFluidBlockId(EE) {
        var mE;
        return 0 !== ((null !== (mE = this.props.blockFlags[EE]) && void 0 !== mE ? mE : 0) & oE.y.Fluid)
      }
      canPlaceOverBlockId(EE) {
        var mE;
        return 0 !== ((null !== (mE = this.props.blockFlags[EE]) && void 0 !== mE ? mE : 0) & oE.y.PlaceOver)
      }
      attachedTopOf(EE) {
        var mE;
        return null !== (mE = this.props.blockAttachedTops[EE]) && void 0 !== mE ? mE : 0
      }
      isDroplessBlockId(EE) {
        return (0, ql.dropsNothing)(EE)
      }
    }

    function KU(EE, mE) {
      const XE = new Map;
      return (uE, OE) => {
        const pE = mE.idOf(uE),
          lE = void 0 === pE ? null : (uE => {
            let OE = XE.get(uE);
            if (void 0 === OE) {
              const pE = EE.queries.salvageRecipe(uE),
                lE = new DataView(EE.memory().buffer, EE.scratch(), pE),
                UE = [];
              for (let EE = 0; EE + oE.$d.BYTES <= pE; EE += oE.$d.BYTES) UE.push(Object.freeze({
                item: mE.nameOfId(oE.$d.item(lE, EE)),
                amt: oE.$d.amount(lE, EE)
              }));
              OE = 0 === UE.length ? null : Object.freeze(UE), XE.set(uE, OE)
            }
            return OE
          })(pE);
        if (null === lE || void 0 === OE) return lE;
        const UE = OE <= 0 ? 1 : OE;
        return lE.map((EE => {
          let {
            item: mE,
            amt: XE
          } = EE;
          return {
            item: mE,
            amt: XE * UE
          }
        }))
      }
    }
    var gU = XE(41383),
      WU = XE(1661),
      xU = XE(38801),
      NU = XE(39050),
      FU = XE(12875),
      wU = XE(41715),
      GU = XE(1244),
      vU = XE(6049),
      nU = XE(42423),
      VU = XE(53596);
    const YU = -1,
      kU = new Uint8Array(0),
      rU = new TextEncoder;

    function ZU(EE) {
      if (null === EE) return null;
      const mE = rU.encode(EE);
      return mE.byteLength < AE.Oc ? mE : mE.subarray(0, AE.Oc - 1)
    }
    class dU {
      constructor(EE) {
        this.deps = EE, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = YU, this.keyframesSettled = !1, this.reloadFrom = YU
      }
      reloadKeyframes() {
        var EE, mE;
        this.keyframesVersion = YU, this.reloadFrom = null !== (EE = null === (mE = this.view()) || void 0 === mE ? void 0 : mE.version) && void 0 !== EE ? EE : YU
      }
      setPlayback(EE) {
        const mE = 1 === this.deps.core.wEE(EE);
        return mE && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = YU, this.reloadFrom = YU), mE
      }
      async open(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const uE = await this.deps.replay.open(EE, mE, XE);
        return "opening" === uE && (this.reloadKeyframes(), this.deps.recorder.prefetch()), uE
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(EE)), mE)
      }
      setSpeed(EE) {
        this.deps.replay.setSpeed(EE)
      }
      setCameraMode(EE) {
        this.deps.replay.setCameraMode(VU.b.indexOf(EE))
      }
      view() {
        var EE;
        const mE = oE.s.replayViewPtr(this.deps.apiView(), 0);
        if (0 === mE) return this.lastView = null, null;
        const XE = new DataView(this.deps.buffer(), mE, oE.Xd.BYTES),
          uE = oE.Xd.version(XE, 0),
          OE = this.lastView;
        if (null !== OE && OE.version === uE) return OE;
        const pE = oE.Xd.markIn(XE, 0),
          lE = {
            version: uE,
            state: oE.Xd.state(XE, 0),
            cameraMode: null !== (EE = VU.b[oE.Xd.cameraMode(XE, 0)]) && void 0 !== EE ? EE : "recording",
            KI: oE.Xd.KI(XE, 0),
            totalTicks: oE.Xd.totalTicks(XE, 0),
            speed: oE.Xd.speed(XE, 0),
            mark: pE === oE.Vd ? null : {
              inTick: pE,
              outTick: oE.Xd.markOut(XE, 0)
            },
            editVersion: oE.Xd.editVersion(XE, 0)
          };
        return this.lastView = lE, lE
      }
      keyframes() {
        const EE = this.view();
        if (null === EE) return [];
        EE.version !== this.reloadFrom && (this.reloadFrom = YU);
        const mE = this.reloadFrom === YU && EE.state !== AE.Ad.Cropping && EE.state !== AE.Ad.None,
          XE = mE ? EE.editVersion : EE.version;
        if (XE === this.keyframesVersion && mE === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: uE
        } = this.deps, OE = uE.bEE(), pE = uE.oL(), lE = [];
        if (0 !== pE && OE > 0) {
          const EE = new DataView(this.deps.buffer(), pE, OE * AE.Fc);
          for (let mE = 0; mE < OE; mE++) {
            const XE = mE * AE.Fc,
              uE = mE => EE.getFloat64(XE + mE, !0);
            lE.push({
              KI: EE.getUint32(XE + AE.Lc, !0),
              position: [uE(AE.Jc), uE(AE.Jc + 8), uE(AE.Jc + 16)],
              direction: [uE(AE.Gc), uE(AE.Gc + 8), uE(AE.Gc + 16)],
              easing: [uE(AE.Hc), uE(AE.Hc + 8), uE(AE.Hc + 16), uE(AE.Hc + 24)]
            })
          }
        }
        return this.keyframesVersion = XE, this.keyframesSettled = mE, this.lastKeyframes = lE, lE
      }
      addKeyframe() {
        const EE = this.deps.apiView(),
          mE = [oE.s.eye(EE, 0, 0), oE.s.eye(EE, 0, 1), oE.s.eye(EE, 0, 2)];
        return this.deps.replay.addKeyframe(mE, function(EE, mE) {
          const XE = Math.cos(mE);
          return [XE * Math.sin(EE), -Math.sin(mE), XE * Math.cos(EE)]
        }(oE.s.heading(EE, 0), oE.s.pitch(EE, 0)))
      }
      setKeyframe(EE) {
        return this.deps.replay.setKeyframe(EE.KI, Float64Array.from([...EE.position, ...EE.direction, ...EE.easing]))
      }
      moveKeyframe(EE, mE) {
        return this.deps.replay.moveKeyframe(EE, mE)
      }
      deleteKeyframes(EE, mE) {
        return this.deps.replay.deleteKeyframes(EE, mE)
      }
      setMark(EE) {
        var mE, XE;
        return this.deps.replay.setMark(null !== (mE = null === EE || void 0 === EE ? void 0 : EE.inTick) && void 0 !== mE ? mE : -1, null !== (XE = null === EE || void 0 === EE ? void 0 : EE.outTick) && void 0 !== XE ? XE : -1)
      }
      crop(EE, mE) {
        const XE = this.deps.replay.crop(EE, mE);
        return XE && this.reloadKeyframes(), XE
      }
      save(EE) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(EE)
      }
      recorderControl(EE) {
        this.deps.recorder.control(EE)
      }
      recorderPrefs(EE, mE) {
        this.deps.recorder.prefs(EE, mE)
      }
      recorderOption(EE, mE) {
        const XE = this.deps.cmd();
        return null !== XE && (0, oE.Xf)(XE, 0, EE, null === mE ? kU : rU.encode(mE))
      }
      recordFlyingText(EE, mE, XE, uE) {
        const OE = this.deps.cmd(),
          pE = Math.max(0, Math.min(4294967295, Math.round(uE)));
        return null !== OE && (0, oE.Qf)(OE, 0, mE, XE, pE, rU.encode(EE))
      }
      recordPlayerKilled(EE, mE, XE, uE) {
        const OE = this.deps.cmd();
        return null !== OE && (0, oE.Yf)(OE, 0, EE, mE, Math.max(0, XE), rU.encode(uE))
      }
      recordKillfeed(EE, mE, XE) {
        var uE, OE;
        const pE = this.deps.cmd(),
          lE = function(EE) {
            const mE = EE.reduce(((EE, mE) => {
                var XE;
                return EE + El.Kb + (null !== (XE = null === mE || void 0 === mE ? void 0 : mE.byteLength) && void 0 !== XE ? XE : 0)
              }), 0),
              XE = new Uint8Array(mE),
              uE = new DataView(XE.buffer);
            let OE = 0;
            for (const lE of EE) {
              var pE;
              uE.setUint16(OE, null !== (pE = null === lE || void 0 === lE ? void 0 : lE.byteLength) && void 0 !== pE ? pE : AE.Oc, !0), OE += El.Kb, null !== lE && (XE.set(lE, OE), OE += lE.byteLength)
            }
            return XE
          }([ZU(EE.name), ZU(EE.colour), ZU(mE.name), ZU(mE.colour), ZU(XE)]);
        return null !== pE && (0, oE.Uf)(pE, 0, null !== (uE = EE.id) && void 0 !== uE ? uE : oE.fd, null !== (OE = mE.id) && void 0 !== OE ? OE : oE.fd, lE)
      }
      recorderSession(EE, mE) {
        this.deps.recorder.session({
          session: mE,
          lobbyType: EE.lobbyType,
          game: EE.gameNameWithVariation,
          lobby: EE.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.oEE()
      }
      filePartDone(EE, mE) {
        this.deps.recorder.filePartDone(EE, mE)
      }
      fileDone(EE) {
        this.deps.recorder.fileDone(EE)
      }
    }
    const aU = -2147483648;
    class tU {
      constructor(EE) {
        var mE;
        this.deps = EE, this.state = Dl.b, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (mE = EE.now) && void 0 !== mE ? mE : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var EE, mE, XE;
        return null === (EE = null === (mE = (XE = this.deps).live) || void 0 === mE ? void 0 : mE.call(XE)) || void 0 === EE || EE
      }
      activated(EE) {
        var mE, XE;
        this.live && (this.viewerShown(!0 === (null === (mE = (XE = this.deps).viewerOpen) || void 0 === mE ? void 0 : mE.call(XE))), this.deps.client.recorderSession(EE, (0, VU.e)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var EE, mE;
        this.live && (this.state.recording || !0 !== (null === (EE = (mE = this.deps).viewerOpen) || void 0 === EE ? void 0 : EE.call(mE))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(AE.hd.ToggleRecording)) : this.deps.notify(FU.c.appCantSave) : this.deps.notify(FU.c.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(AE.hd.SaveClip) : this.deps.notify(FU.c.appCantSave) : this.deps.notify(FU.c.clippingNotOn)
      }
      viewerShown(EE) {
        this.live && this.deps.client.recorderControl(EE ? AE.hd.ViewerOpened : AE.hd.ViewerClosed)
      }
      setPrefs(EE, mE) {
        if (this.live) {
          const XE = EE && this.deps.canDownload();
          XE && this.releaseOptions(), this.deps.client.recorderPrefs(XE, mE)
        }
      }
      setAllOptions(EE) {
        var mE;
        this.live && (null === (mE = this.heldOptions) || void 0 === mE || mE.clear(), EE.forEach(((EE, mE) => {
          this.sendOption(mE, EE)
        })))
      }
      setOption(EE, mE) {
        this.live && (this.heldOptions ? this.heldOptions.set(EE, mE) : this.sendOption(EE, mE))
      }
      releaseOptions() {
        const EE = this.heldOptions;
        if (EE) {
          this.heldOptions = null;
          for (const [mE, XE] of EE) this.sendOption(mE, XE)
        }
      }
      sendOption(EE, mE) {
        var XE;
        this.deps.client.recorderOption(EE, void 0 === mE || null === mE ? null : null !== (XE = JSON.stringify(mE)) && void 0 !== XE ? XE : null)
      }
      recordFlyingText(EE, mE, XE, uE) {
        this.live && this.deps.client.recordFlyingText(EE, mE, XE, uE)
      }
      recordPlayerKilled(EE, mE, XE, uE) {
        this.live && this.deps.client.recordPlayerKilled(EE, mE, XE, uE)
      }
      recordKillfeed(EE, mE, XE) {
        this.live && this.deps.client.recordKillfeed(EE, mE, XE)
      }
      KI() {
        let EE = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, EE = {
            ...EE,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const mE = Math.floor((this.now() - this.recordingSince) / 1e3);
          mE !== EE.seconds && (EE = {
            ...EE,
            seconds: mE
          })
        }
        this.set(EE)
      }
      onEvent(EE) {
        var mE, XE;
        const {
          notify: uE
        } = this.deps, OE = FU.c;
        switch (EE.what) {
          case AE.ed.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), uE(OE.recordingStarted);
            break;
          case AE.ed.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && uE(OE.recordingStopped), this.saveState(AE.td.Recording, "saving");
            break;
          case AE.ed.RecordingDiscarded:
            this.stopRecording(), uE(OE.recordingDiscarded);
            break;
          case AE.ed.RecordingTurnedOff:
            this.stopRecording(), uE(OE.recordingTurnedOff);
            break;
          case AE.ed.LimitReached:
            this.deps.canDownload() && uE(OE.limitReached);
            break;
          case AE.ed.ClipSaved:
            this.saveState(AE.td.Clip, "saving");
            break;
          case AE.ed.ClipEmpty:
            uE(OE.clipEmpty);
            break;
          case AE.ed.ClippingNotOn:
            uE(OE.clippingNotOn);
            break;
          case AE.ed.Disallowed:
            uE(OE.disallowed);
            break;
          case AE.ed.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case AE.ed.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case AE.ed.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case AE.ed.SaveBusy:
            null === (mE = (XE = this.deps).onSaveState) || void 0 === mE || mE.call(XE, EE.kind, "busy"), uE(OE.saveBusy);
            break;
          case AE.ed.CloseViewerFirst:
            uE(OE.closeViewerFirst)
        }
      }
      fileReady(EE, mE) {
        if (!this.deps.canDownload()) return this.saveState(EE, "failed"), void this.deps.notify(FU.c.appCantSave);
        this.deps.download(mE), this.saveState(EE, "done"), this.deps.notify(EE === AE.td.Clip ? FU.c.clipSaved : FU.c.recordingSaved)
      }
      failed(EE) {
        this.saveState(EE, "failed"), this.deps.notify(EE === AE.td.Clip ? FU.c.clipFailed : FU.c.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(Dl.b)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(EE, mE) {
        var XE, uE;
        null === (XE = (uE = this.deps).onSaveState) || void 0 === XE || XE.call(uE, EE, mE)
      }
      set(EE) {
        EE !== this.state && (this.state = EE, this.deps.onState(EE))
      }
    }
    const ED = new TextDecoder;

    function mD(EE, mE, XE, uE) {
      const OE = [];
      for (let pE = 0; pE < uE; pE++) {
        if (mE + El.Kb > XE) return null;
        const uE = EE.getUint16(mE, !0);
        if (mE += El.Kb, uE !== AE.Oc) {
          if (mE + uE > XE) return null;
          OE.push(ED.decode(new Uint8Array(EE.buffer, EE.byteOffset + mE, uE))), mE += uE
        } else OE.push(null)
      }
      return mE === XE ? OE : null
    }

    function XD(EE, mE) {
      let XE = new DataView(new ArrayBuffer(0)),
        uE = !0;
      const OE = {
        replayFailed: (mE, XE, uE) => {
          EE.replayFailed({
            reason: mE,
            code: XE,
            version: uE
          })
        },
        replayOption: (mE, OE, pE, lE) => {
          const UE = function(EE, mE, XE, uE) {
            switch (mE) {
              case AE.vd.Cleared:
                return 0 === uE ? null : void 0;
              case AE.vd.Text:
                return ED.decode(new Uint8Array(EE.buffer, EE.byteOffset + XE, uE));
              case AE.vd.Int:
                return uE === Int32Array.BYTES_PER_ELEMENT ? EE.getInt32(XE, !0) : void 0;
              case AE.vd.Double:
                return uE === Float64Array.BYTES_PER_ELEMENT ? EE.getFloat64(XE, !0) : void 0;
              default:
                return
            }
          }(XE, OE, pE, lE);
          void 0 !== UE ? EE.replayOption({
            key: mE,
            value: UE
          }) : uE = !1
        },
        replayUiEvent: (mE, OE, pE, lE, UE, DE) => {
          const qE = function(EE, mE, XE, uE, OE, pE, lE) {
            const UE = pE + lE;
            switch (mE) {
              case AE.xd.FlyingText: {
                const lE = mD(EE, pE, UE, 1);
                return null !== lE && null !== lE[0] ? {
                  what: mE,
                  wE: XE,
                  FE: uE,
                  angle: OE,
                  contentJson: lE[0]
                } : null
              }
              case AE.xd.PlayerKilled: {
                const uE = mD(EE, pE, UE, 3);
                return uE ? {
                  what: mE,
                  killstreak: XE,
                  dead: uE[0],
                  killer: uE[1],
                  withItem: uE[2]
                } : null
              }
              case AE.xd.Killfeed: {
                const XE = mD(EE, pE, UE, 7);
                return XE ? {
                  what: mE,
                  killerId: XE[0],
                  killerName: XE[1],
                  killerColour: XE[2],
                  victimId: XE[3],
                  victimName: XE[4],
                  victimColour: XE[5],
                  withItem: XE[6]
                } : null
              }
              default:
                return null
            }
          }(XE, mE, OE, pE, lE, UE, DE);
          null !== qE ? EE.replayUiEvent(qE) : uE = !1
        },
        replayFilePart: (XE, OE, pE, lE) => {
          const UE = mE();
          pE + lE > UE.byteLength ? uE = !1 : EE.filePart(XE, OE, new Uint8Array(UE, pE, lE).slice())
        },
        replayFileReady: (mE, XE, uE, OE) => {
          EE.fileReady({
            save: mE,
            kind: XE,
            parts: uE,
            bytes: OE
          })
        },
        recorderEvent: (mE, XE, uE) => {
          EE.recorderEvent({
            what: mE,
            kind: XE,
            save: uE
          })
        },
        replayOpened: (mE, uE, OE) => {
          EE.replayOpened(ED.decode(new Uint8Array(XE.buffer, XE.byteOffset + uE, OE)))
        }
      };
      return (EE, mE, pE, lE) => !(EE < AE.eb.ReplayFailed || EE > AE.eb.RecorderEvent) && (XE = mE, uE = !0, (0, oE.ne)(EE, mE, pE, lE, OE) && uE)
    }

    function uD(EE) {
      let mE = null;
      const XE = XD(EE, (() => {
        if (null === mE) throw new Error("a recorder event read outside recorderEventReader's call");
        return mE.buffer
      }));
      return (EE, uE) => {
        mE = uE;
        try {
          ! function(EE, mE) {
            const XE = EE.slice(),
              uE = new DataView(XE.buffer);
            for (let OE = 0; OE < XE.byteLength;) {
              if (OE + AE.db > XE.byteLength) throw new Error(`the recorder module's events end mid-head at ${OE}`);
              const EE = uE.getUint32(OE, !0),
                pE = 65535 & EE,
                lE = EE >>> 16,
                UE = OE + AE.db;
              if (UE + lE > XE.byteLength || !mE(pE, uE, UE, lE)) throw new Error(`the recorder module wrote a malformed event ${pE} (${lE} bytes) at ${OE}`);
              OE = UE + (0, AE.Ce)(lE)
            }
          }(EE, XE)
        } finally {
          mE = null
        }
      }
    }
    class OD {
      constructor(EE, mE) {
        this.acks = EE, this.handlers = mE, this.parts = new Map
      }
      onPart(EE, mE, XE) {
        let uE = this.parts.get(EE);
        uE || (uE = [], this.parts.set(EE, uE)), uE[mE] = XE, this.acks.filePartDone(EE, mE)
      }
      onReady(EE) {
        var mE;
        const XE = null !== (mE = this.parts.get(EE.save)) && void 0 !== mE ? mE : [];
        this.parts.delete(EE.save);
        const uE = function(EE, mE, XE) {
          if (EE.length !== mE) return null;
          let uE = 0;
          for (let lE = 0; lE < mE; lE++) {
            if (void 0 === EE[lE]) return null;
            uE += EE[lE].byteLength
          }
          if (uE !== XE) return null;
          if (1 === mE) return EE[0];
          const OE = new Uint8Array(XE);
          let pE = 0;
          for (const lE of EE) OE.set(lE, pE), pE += lE.byteLength;
          return OE
        }(XE, EE.parts, EE.bytes);
        this.acks.fileDone(EE.save), null === uE ? this.handlers.fileIncomplete(EE.save, EE.kind) : this.handlers.fileReady(EE.save, EE.kind, uE)
      }
      onDiscarded(EE) {
        this.parts.delete(EE)
      }
    }

    function pD() {
      return XE.e(84).then((() => XE(64353)))
    }
    class lD {
      constructor(EE) {
        var mE;
        this.deps = EE, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: XE
        } = EE;
        this.recorder = new tU({
          client: XE,
          live: () => {
            var EE;
            return !0 !== (null === (EE = this.viewer) || void 0 === EE ? void 0 : EE.inPlayback)
          },
          viewerOpen: EE.viewerOpen,
          notify: EE.notify,
          download: mE => {
            var XE;
            null === (XE = EE.download) || void 0 === XE || XE.call(EE, mE)
          },
          canDownload: null !== (mE = EE.canDownload) && void 0 !== mE ? mE : () => !0,
          onState: EE.onRecorderState,
          onSaveState: EE.onSaveState
        }), this.parts = new OD(XE, {
          fileReady: (EE, mE, XE) => {
            var uE;
            mE === AE.td.Edited ? null === (uE = this.viewer) || void 0 === uE || uE.saveDone(XE) : this.recorder.fileReady(mE, XE)
          },
          fileIncomplete: (EE, mE) => {
            this.saveFailed(mE)
          }
        });
        const uE = {
          replayFailed: EE => {
            var mE;
            null === (mE = this.viewer) || void 0 === mE || mE.onFailed(EE)
          },
          replayOption: mE => {
            var XE;
            null === (XE = EE.onReplayOption) || void 0 === XE || XE.call(EE, mE)
          },
          replayUiEvent: mE => {
            var XE;
            null === (XE = EE.onReplayUiEvent) || void 0 === XE || XE.call(EE, mE)
          },
          filePart: (EE, mE, XE) => {
            this.parts.onPart(EE, mE, XE)
          },
          fileReady: EE => {
            this.parts.onReady(EE)
          },
          replayOpened: mE => {
            var XE;
            null === (XE = EE.onReplayOpened) || void 0 === XE || XE.call(EE, mE)
          },
          recorderEvent: EE => {
            var mE;
            switch (EE.what) {
              case AE.ed.FileDiscarded:
                this.parts.onDiscarded(EE.save);
                break;
              case AE.ed.SaveFailed:
                this.saveFailed(EE.kind);
                break;
              case AE.ed.SaveBusy:
                if (null !== (mE = this.viewer) && void 0 !== mE && mE.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(EE);
                break;
              default:
                this.recorder.onEvent(EE)
            }
          }
        };
        this.sink = function(EE, mE) {
          return {
            onReplayEvent: XD(EE, mE)
          }
        }(uE, EE.buffer), this.recorderEvents = uD(uE)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var EE;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (EE = this.deps.loadViewer) && void 0 !== EE ? EE : pD)().catch((EE => {
          throw this.viewerChunk = null, EE
        })), this.viewerChunk.then((EE => (this.viewer ??= new EE.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var EE, mE;
            null === (EE = (mE = this.deps).onViewerChange) || void 0 === EE || EE.call(mE)
          }
        }), this.viewer))))
      }
      activated(EE) {
        this.recorder.activated(EE)
      }
      afterFrame(EE) {
        try {
          EE > 0 && this.recorder.KI()
        } finally {
          var mE;
          null === (mE = this.viewer) || void 0 === mE || mE.afterFrame()
        }
      }
      end() {
        var EE;
        null === (EE = this.viewer) || void 0 === EE || EE.end()
      }
      saveFailed(EE) {
        var mE;
        EE === AE.td.Edited ? null === (mE = this.viewer) || void 0 === mE || mE.saveFailed(!1) : this.recorder.failed(EE)
      }
    }
    var UD = XE(43553),
      DD = XE(43571),
      qD = XE(7858),
      CD = XE(43759);
    class ID {
      constructor(EE) {
        this.deps = EE, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(EE, mE) {
        if (!this.deps.live() || 0 === EE && 0 === mE) return;
        const XE = (0, zX.j)(0, performance.now()),
          uE = this.deps.dragScale();
        (0, CD.f)((() => {
          (0, zX.n)(AE.Cb.MouseDown, 0, 0, 0, XE), (0, zX.n)(AE.Cb.MouseMove, 0, EE * uE, mE * uE, 0), (0, zX.n)(AE.Cb.MouseUp, 0, 0, 0, XE)
        }))
      }
      move(EE) {
        var mE, XE;
        this.analogue[0] = null !== (mE = null === EE || void 0 === EE ? void 0 : EE.x) && void 0 !== mE ? mE : 0, this.analogue[1] = null !== (XE = null === EE || void 0 === EE ? void 0 : EE.y) && void 0 !== XE ? XE : 0, this.send()
      }
      holdVertical(EE, mE) {
        const XE = "freeCamUp" === EE ? oE.Wb.Up : oE.Wb.Down;
        this.keys = mE ? this.keys | XE : this.keys & ~XE, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const EE = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== EE && !(0, oE.Fe)(EE, 0, this.analogue, this.keys)
      }
    }
    var cD = XE(6586),
      LD = XE(1182),
      MD = XE(129),
      eD = XE(12921),
      AD = XE(38747),
      PD = XE(12766),
      oD = XE(5828);

    function JD() {
      const EE = Gu.e.get("clientEscMenuOptions"),
        mE = (0, LD.q)(EE);
      return {
        mouse: (0, MD.isMobile)() ? mE : EE.mouseSensitivity,
        touch: mE,
        fovPercent: (0, LD.i)(EE)
      }
    }

    function TD() {
      const EE = (0, eD.c)(),
        mE = JD().mouse;
      return mE > 0 ? EE / mE : 1
    }

    function yD(EE) {
      const mE = () => {
        EE.setSoundPrefs(Gu.e.get("soundVolume"), Gu.e.get("soundOnFromAd"))
      };
      let XE = null;
      const uE = () => {
        const {
          showFog: mE,
          enableLighting: uE,
          fogChunkDistance: OE,
          chunkFadeIn: pE
        } = Gu.e.get("clientEscMenuOptions"), lE = {
          showFog: mE,
          lighting: uE,
          fogChunks: OE,
          chunkFade: pE,
          cellLight: (0, cD.i)("cellLight") ? (0, cD.i)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        XE && (0, AE.pe)(XE) === (0, AE.pe)(lE) && XE.fogChunks === OE || (XE = lE, EE.setEnvPrefs(XE))
      };
      let OE = null;
      const pE = () => {
        const mE = function() {
          const EE = Gu.e.get("clientEscMenuOptions");
          return {
            nametagsHidden: Gu.e.get("areNametagsHidden"),
            crouchToggle: EE.crouchIsToggle,
            bhopDisabled: EE.disableBunnyHopping,
            disableBobbing: EE.disableBobbing,
            ezTowering: EE.ezTowering,
            ezBridging: EE.ezBridging,
            showChunkBorders: EE.showChunkBorders,
            touchWalk: !(0, PD.f)(),
            edgeGuard: EE.touchEdgeGuard,
            nametagCutDistance: (0, AD.f)(),
            plainOthers: (0, oD.j)()
          }
        }();
        (0, lE.ad)(OE, mE) || (OE = mE, EE.setUiPrefs(mE))
      };
      let UE = null;
      const qE = () => {
        const mE = JD();
        (0, lE.ad)(UE, mE) || (UE = mE, EE.setLookPrefs(mE))
      };
      mE(), uE(), pE(), qE();
      const CE = [(0, DE.q)("appManagerUpdated|soundVolume", mE), (0, DE.q)("appManagerUpdated|soundOnFromAd", mE), (0, DE.q)("appManagerUpdated|clientEscMenuOptions", (() => {
        uE(), pE(), qE()
      })), (0, DE.q)(PD.d, pE), (0, DE.q)("appManagerUpdated|enabledDebugFeatures", uE), (0, DE.q)("appManagerUpdated|areNametagsHidden", pE), (0, DE.q)("appManagerUpdated|showDistantNametags", pE), (0, LD.t)(qE)];
      return () => {
        for (const EE of CE) EE()
      }
    }
    var bD = XE(43723),
      HD = XE(43730);
    var hD = (0, HD.c)("lend"),
      jD = (0, HD.c)("starting"),
      zD = (0, HD.c)("generation"),
      QD = (0, HD.c)("end");
    class SD {
      constructor(EE) {
        this.deps = EE, Object.defineProperty(this, QD, {
          value: iD
        }), Object.defineProperty(this, hD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, jD, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, zD, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, bD.d)(this, hD)[hD] || (0, bD.d)(this, jD)[jD]
      }
      async start(EE) {
        if (this.active) return "busy";
        const mE = (0, bD.d)(this, zD)[zD];
        (0, bD.d)(this, jD)[jD] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, bD.d)(this, jD)[jD] = !1
        }
        if (mE !== (0, bD.d)(this, zD)[zD]) return "refused";
        const XE = this.deps.beginSave();
        if (!XE) return "refused";
        const uE = Number(BigInt.asUintN(32, EE)),
          OE = Number(BigInt.asUintN(32, EE >> 32n));
        let pE = "refused";
        return this.deps.recorderCall(((EE, mE) => {
          const lE = XE.editState,
            UE = EE.stage(lE.length);
          0 !== UE ? (new Uint8Array(mE.buffer, UE, lE.length).set(lE), EE.nmE(XE.headLen, uE, OE) && (pE = "sealing")) : pE = "tooLarge"
        }), !0), "sealing" !== pE ? (XE.end(), pE) : ((0, bD.d)(this, hD)[hD] = XE, "sealing")
      }
      beforeRecorderStep() {
        const EE = (0, bD.d)(this, hD)[hD];
        if (!EE) return null;
        let mE = -1,
          XE = 0;
        if (!this.deps.recorderCall((EE => {
            mE = EE.VmE(), mE > 0 && (XE = EE.YmE())
          }))) return (0, bD.d)(this, QD)[QD](EE, "stopped");
        if (mE < 0) return (0, bD.d)(this, QD)[QD](EE, "read");
        if (0 === mE) return null;
        const uE = EE.head(XE, mE);
        let OE = !1;
        if (uE && this.deps.recorderCall(((EE, XE) => {
            const pE = EE.stage(mE);
            0 !== pE && (new Uint8Array(XE.buffer, pE, mE).set(uE), OE = !0)
          }), !0), OE) return null;
        const pE = EE.givenUp();
        this.deps.recorderCall((EE => {
          EE.kmE()
        }));
        const lE = (0, bD.d)(this, QD)[QD](EE, pE ? "givenUp" : "stopped");
        return pE && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), lE
      }
      stop() {
        (0, bD.d)(this, zD)[zD]++;
        const EE = (0, bD.d)(this, hD)[hD];
        EE && (this.deps.recorderCall((EE => {
          EE.kmE()
        })), (0, bD.d)(this, QD)[QD](EE, "stopped"))
      }
    }

    function iD(EE, mE) {
      return (0, bD.d)(this, hD)[hD] = null, EE.end(), mE
    }

    function sD(EE, mE) {
      const XE = new Uint8Array(4),
        uE = new DataView(XE.buffer);
      return uE.setUint8(0, EE ? 1 : 0), uE.setUint16(2, Math.max(0, Math.min(65535, Math.round(mE))), !0), XE
    }

    function RD(EE, mE) {
      return EE > function(EE) {
        return 16777216 + 314572.8 * Math.max(0, EE)
      }(mE) + 33554432
    }
    let BD = null;

    function fD(EE) {
      return BD ??= async function(EE) {
        const mE = EE.loadInFlight();
        mE && await mE.catch((() => {}));
        if (EE.trapped()) return "trapped";
        if (EE.busy() || !RD(EE.memoryBytes(), EE.clipSeconds())) return "II";
        EE.unload();
        let XE = !1;
        try {
          XE = await EE.load()
        } catch {
          XE = !1
        }
        if (!XE) return EE.trapped() ? "trapped" : EE.KL() ? "KL" : "failed";
        return "recycled"
      }(EE).finally((() => {
        BD = null
      })), BD
    }
    const KD = "Replay recording couldn't load, so try again.",
      gD = "Replay recording stopped working, so reload the page to record replays again.",
      WD = new Set([AE.hd.ToggleRecording, AE.hd.SaveClip]);
    let xD = 0;
    const ND = new WeakSet;
    var FD = (0, HD.c)("bindings"),
      wD = (0, HD.c)("module"),
      GD = (0, HD.c)("memory"),
      vD = (0, HD.c)("trapped"),
      nD = (0, HD.c)("busyAtStep"),
      VD = (0, HD.c)("KL"),
      YD = (0, HD.c)("recycleDue"),
      kD = (0, HD.c)("loading"),
      rD = (0, HD.c)("generation"),
      ZD = (0, HD.c)("viewDrawn"),
      dD = (0, HD.c)("refusedByGame"),
      aD = (0, HD.c)("loadedAhead"),
      tD = (0, HD.c)("clip"),
      Eq = (0, HD.c)("session"),
      mq = (0, HD.c)("control"),
      Xq = (0, HD.c)("deferred"),
      uq = (0, HD.c)("coreU8"),
      Oq = (0, HD.c)("coreU32"),
      pq = (0, HD.c)("moduleU8"),
      lq = (0, HD.c)("edited"),
      Uq = (0, HD.c)("sendSession"),
      Dq = (0, HD.c)("checkNotInEvents"),
      qq = (0, HD.c)("clipping"),
      Cq = (0, HD.c)("busy"),
      Iq = (0, HD.c)("useHeldClipping"),
      cq = (0, HD.c)("loadAhead"),
      Lq = (0, HD.c)("reportLoad"),
      Mq = (0, HD.c)("unloadOvertaken"),
      eq = (0, HD.c)("dropLoadAhead"),
      Aq = (0, HD.c)("use"),
      Pq = (0, HD.c)("ensureLoaded"),
      oq = (0, HD.c)("loadOnce"),
      Jq = (0, HD.c)("recycleAfterStep"),
      Tq = (0, HD.c)("settleRecycle"),
      yq = (0, HD.c)("load"),
      bq = (0, HD.c)("attach"),
      Hq = (0, HD.c)("resendHeld"),
      hq = (0, HD.c)("recycle"),
      jq = (0, HD.c)("send"),
      zq = (0, HD.c)("unload"),
      Qq = (0, HD.c)("moduleGone"),
      Sq = (0, HD.c)("dropModule"),
      iq = (0, HD.c)("coreBytes"),
      sq = (0, HD.c)("coreWords"),
      Rq = (0, HD.c)("moduleBytes"),
      Bq = (0, HD.c)("loadFailed"),
      fq = (0, HD.c)("call"),
      Kq = (0, HD.c)("guard"),
      gq = (0, HD.c)("trapOn");
    class Wq {
      constructor(EE) {
        this.deps = EE, Object.defineProperty(this, gq, {
          value: LC
        }), Object.defineProperty(this, Kq, {
          value: cC
        }), Object.defineProperty(this, fq, {
          value: IC
        }), Object.defineProperty(this, Bq, {
          value: CC
        }), Object.defineProperty(this, Rq, {
          value: qC
        }), Object.defineProperty(this, sq, {
          value: DC
        }), Object.defineProperty(this, iq, {
          value: UC
        }), Object.defineProperty(this, Sq, {
          value: lC
        }), Object.defineProperty(this, Qq, {
          value: pC
        }), Object.defineProperty(this, zq, {
          value: OC
        }), Object.defineProperty(this, jq, {
          value: uC
        }), Object.defineProperty(this, hq, {
          value: XC
        }), Object.defineProperty(this, Hq, {
          value: mC
        }), Object.defineProperty(this, bq, {
          value: EC
        }), Object.defineProperty(this, yq, {
          value: tq
        }), Object.defineProperty(this, Tq, {
          value: aq
        }), Object.defineProperty(this, Jq, {
          value: dq
        }), Object.defineProperty(this, oq, {
          value: Zq
        }), Object.defineProperty(this, Pq, {
          value: rq
        }), Object.defineProperty(this, Aq, {
          value: kq
        }), Object.defineProperty(this, eq, {
          value: Yq
        }), Object.defineProperty(this, Mq, {
          value: Vq
        }), Object.defineProperty(this, Lq, {
          value: nq
        }), Object.defineProperty(this, cq, {
          value: vq
        }), Object.defineProperty(this, Iq, {
          value: Gq
        }), Object.defineProperty(this, Cq, {
          value: wq
        }), Object.defineProperty(this, qq, {
          value: Fq
        }), Object.defineProperty(this, Dq, {
          value: Nq
        }), Object.defineProperty(this, Uq, {
          value: xq
        }), Object.defineProperty(this, FD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, wD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, GD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, vD, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, nD, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, VD, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, YD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, kD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, rD, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, ZD, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, dD, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, aD, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, tD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Eq, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, mq, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Xq, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, uq, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Oq, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, pq, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, lq, {
          writable: !0,
          value: void 0
        }), (0, bD.d)(this, lq)[lq] = new SD({
          ensureLoaded: () => (0, bD.d)(this, Pq)[Pq]("edited"),
          recorderCall: (EE, mE) => {
            mE && (0, bD.d)(this, Dq)[Dq]("an edited save's stage");
            const XE = (0, bD.d)(this, fq)[fq](((mE, XE) => (EE(mE, XE), !0)));
            return null !== XE && void 0 !== XE && XE
          },
          beginSave: EE.beginSave,
          givenUp: EE.givenUp
        })
      }
      get active() {
        return null !== (0, bD.d)(this, wD)[wD]
      }
      get trapped() {
        return (0, bD.d)(this, vD)[vD]
      }
      get busy() {
        return (0, bD.d)(this, nD)[nD]
      }
      get loading() {
        return null !== (0, bD.d)(this, kD)[kD]
      }
      prefetch() {
        (0, bD.d)(this, VD)[VD] || (0, bD.d)(this, vD)[vD] || (0, bD.d)(this, wD)[wD] || (0, bD.d)(this, kD)[kD] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, bD.d)(this, ZD)[ZD] = !0, (0, bD.d)(this, Iq)[Iq]("clip")
      }
      gateOpened() {
        (0, bD.d)(this, dD)[dD] && (0, bD.d)(this, Iq)[Iq]("gate")
      }
      gateClosed() {
        (0, bD.d)(this, eq)[eq]()
      }
      prefs(EE, mE) {
        (0, bD.d)(this, tD)[tD] = {
          on: EE,
          seconds: mE
        }, (0, bD.d)(this, jq)[jq](AE.ad.Prefs, sD(EE, mE)), EE || (0, bD.d)(this, eq)[eq](), (0, bD.d)(this, Iq)[Iq]("clip")
      }
      control(EE) {
        const mE = function(EE) {
          return new Uint8Array([EE, 0, 0, 0])
        }(EE);
        if (WD.has(EE)) {
          if (!(0, bD.d)(this, vD)[vD]) return (0, bD.d)(this, wD)[wD] ? void(0, bD.d)(this, jq)[jq](AE.ad.Control, mE) : ((0, bD.d)(this, mq)[mq] = mE, void(0, bD.d)(this, Aq)[Aq]("press"));
          this.deps.failed(gD)
        } else(0, bD.d)(this, VD)[VD] || this.deps.coreCommand(AE.ad.Control, mE)
      }
      session(EE) {
        (0, bD.d)(this, Eq)[Eq] = EE, (0, bD.d)(this, Uq)[Uq](EE)
      }
      filePartDone(EE, mE) {
        (0, bD.d)(this, jq)[jq](AE.ad.FilePartDone, function(EE, mE) {
          const XE = new Uint8Array(8),
            uE = new DataView(XE.buffer);
          return uE.setUint32(0, EE, !0), uE.setUint32(4, mE, !0), XE
        }(EE, mE))
      }
      fileDone(EE) {
        return (0, bD.d)(this, jq)[jq](AE.ad.FileDone, function(EE) {
          const mE = new Uint8Array(4);
          return new DataView(mE.buffer).setUint32(0, EE, !0), mE
        }(EE)), (0, bD.d)(this, Jq)[Jq]()
      }
      saveEdited(EE) {
        return (0, bD.d)(this, Dq)[Dq]("saveEdited"), (0, bD.d)(this, lq)[lq].start(EE)
      }
      afterFrame() {
        if (!(0, bD.d)(this, wD)[wD]) return;
        "read" === (0, bD.d)(this, lq)[lq].beforeRecorderStep() && (0, bD.d)(this, Jq)[Jq]();
        const EE = (0, bD.d)(this, YD)[YD];
        (0, bD.d)(this, YD)[YD] = null;
        const mE = (0, bD.d)(this, wD)[wD],
          XE = (0, bD.d)(this, GD)[GD];
        if (!mE || !XE) return void(null === EE || void 0 === EE || EE.resolve((0, bD.d)(this, vD)[vD] ? "trapped" : "II"));
        const {
          core: uE
        } = this.deps, OE = uE.AEE(2);
        let pE, lE, UE, DE, qE = 0,
          CE = 0;
        if (0 !== OE) {
          var IE, cE;
          const EE = (0, bD.d)(this, sq)[sq]();
          qE = null !== (IE = EE[OE >>> 2]) && void 0 !== IE ? IE : 0, CE = null !== (cE = EE[1 + (OE >>> 2)]) && void 0 !== cE ? cE : 0
        }
        try {
          if (CE > 0) {
            const EE = mE.feed(CE);
            0 !== EE && (0, bD.d)(this, Rq)[Rq](XE).set((0, bD.d)(this, iq)[iq]().subarray(qE, qE + CE), EE)
          }
          pE = mE.step(), lE = mE.amE(), UE = mE.tmE(), DE = mE.EXE()
        } catch (ME) {
          if (!(0, bD.d)(this, gq)[gq](ME)) throw null === EE || void 0 === EE || EE.resolve("II"), ME;
          return void(null === EE || void 0 === EE || EE.resolve("trapped"))
        }
        if (pE > 0) {
          const EE = uE.MEE(2, pE);
          0 !== EE && (0, bD.d)(this, iq)[iq]().set((0, bD.d)(this, Rq)[Rq](XE).subarray(lE, lE + pE), EE)
        }
        if (UE > 0) {
          (0, bD.d)(this, Xq)[Xq] = [];
          try {
            this.deps.events(new Uint8Array(XE.buffer, DE, UE), XE)
          } catch (ME) {
            throw null === EE || void 0 === EE || EE.resolve("II"), ME
          } finally {
            const EE = (0, bD.d)(this, Xq)[Xq];
            (0, bD.d)(this, Xq)[Xq] = null;
            for (const [mE, XE] of EE)(0, bD.d)(this, jq)[jq](mE, XE)
          }
        }
        const LE = (0, bD.d)(this, Cq)[Cq]();
        if (!(0, bD.d)(this, qq)[qq]() && !LE) return (0, bD.d)(this, zq)[zq](), void(null === EE || void 0 === EE || EE.resolve("II"));
        LE !== (0, bD.d)(this, nD)[nD] && null !== (0, bD.d)(this, wD)[wD] && ((0, bD.d)(this, nD)[nD] = LE, this.deps.busyOrModuleChanged()), null === EE || void 0 === EE || EE.resolve((0, bD.d)(this, hq)[hq]())
      }
      dispose() {
        (0, bD.d)(this, VD)[VD] = !0, (0, bD.d)(this, zq)[zq]()
      }
    }

    function xq(EE) {
      (0, bD.d)(this, jq)[jq](AE.ad.Session, function(EE) {
        const mE = new TextEncoder,
          XE = mE.encode(EE.game).subarray(0, 65535),
          uE = mE.encode(EE.lobby).subarray(0, 65535),
          OE = new Uint8Array(22 + XE.length + 2 + uE.length),
          pE = new DataView(OE.buffer);
        pE.setFloat64(0, EE.unixMs, !0), pE.setBigUint64(8, BigInt.asUintN(64, EE.session), !0), pE.setUint8(16, EE.lobbyType);
        let lE = 20;
        for (const UE of [XE, uE]) pE.setUint16(lE, UE.length, !0), OE.set(UE, lE + 2), lE += 2 + UE.length;
        return OE
      }({
        ...EE,
        unixMs: this.deps.unixNow()
      }))
    }

    function Nq(EE) {
      false
    }

    function Fq() {
      var EE, mE;
      return null !== (EE = null === (mE = (0, bD.d)(this, tD)[tD]) || void 0 === mE ? void 0 : mE.on) && void 0 !== EE && EE
    }

    function wq() {
      const EE = (0, bD.d)(this, wD)[wD];
      let mE = !0;
      if (EE) try {
        mE = EE.busy()
      } catch (XE) {
        if (!(0, bD.d)(this, gq)[gq](XE)) throw XE
      }
      return mE || (0, bD.d)(this, lq)[lq].active
    }

    function Gq(EE) {
      (0, bD.d)(this, qq)[qq]() && ((0, bD.d)(this, ZD)[ZD] ? (0, bD.d)(this, Aq)[Aq](EE) : (0, bD.d)(this, cq)[cq]())
    }

    function vq() {
      if ((0, bD.d)(this, aD)[aD] || (0, bD.d)(this, VD)[VD] || (0, bD.d)(this, vD)[vD] || (0, bD.d)(this, wD)[wD] || (0, bD.d)(this, kD)[kD] || !this.deps.loadsAhead()) return;
      (0, bD.d)(this, aD)[aD] = !0;
      const EE = (0, bD.d)(this, rD)[rD],
        mE = ++xD,
        XE = performance.now();
      this.deps.load().then((uE => {
        (0, bD.d)(this, Lq)[Lq](uE, "clip", "loading", XE), EE !== (0, bD.d)(this, rD)[rD] && (0, bD.d)(this, Mq)[Mq](mE)
      }), (EE => {
        console.warn("[bloxd-wasm-client] the recorder module didn't load ahead of the first view, so the first view loads it:", EE)
      }))
    }

    function nq(EE, mE, XE, uE) {
      try {
        const OE = EE.rmE();
        if ("object" !== typeof OE || null === OE || ND.has(OE)) return;
        ND.add(OE), this.deps.loaded(mE, XE, performance.now() - uE)
      } catch (OE) {
        console.warn("[bloxd-wasm-client] recorder_load wasn't reported:", OE)
      }
    }

    function Vq(EE) {
      EE === xD && this.deps.unload()
    }

    function Yq() {
      !(0, bD.d)(this, aD)[aD] || (0, bD.d)(this, wD)[wD] || (0, bD.d)(this, kD)[kD] || (0, bD.d)(this, zq)[zq]()
    }
    async function kq(EE) {
      if (!(0, bD.d)(this, VD)[VD]) return this.deps.allowed() ? void await (0, bD.d)(this, Pq)[Pq](EE) : ((0, bD.d)(this, mq)[mq] = null, void((0, bD.d)(this, dD)[dD] = !0));
      (0, bD.d)(this, mq)[mq] = null
    }

    function rq(EE) {
      return (0, bD.d)(this, vD)[vD] || (0, bD.d)(this, VD)[VD] ? Promise.resolve(!1) : (0, bD.d)(this, wD)[wD] ? Promise.resolve(!0) : ((0, bD.d)(this, dD)[dD] = !1, (0, bD.d)(this, kD)[kD] ??= (0, bD.d)(this, oq)[oq](EE), (0, bD.d)(this, kD)[kD])
    }
    async function Zq(EE) {
      let mE = !1;
      try {
        return mE = await (0, bD.d)(this, yq)[yq](EE), mE
      } finally {
        mE || ((0, bD.d)(this, mq)[mq] = null), (0, bD.d)(this, kD)[kD] = null
      }
    }

    function dq() {
      if (!(0, bD.d)(this, wD)[wD]) return Promise.resolve((0, bD.d)(this, vD)[vD] ? "trapped" : "II");
      if (!(0, bD.d)(this, YD)[YD]) {
        let EE = () => {};
        const mE = new Promise((mE => {
          EE = mE
        }));
        (0, bD.d)(this, YD)[YD] = {
          promise: mE,
          resolve: EE
        }
      }
      return (0, bD.d)(this, YD)[YD].promise
    }

    function aq(EE) {
      const mE = (0, bD.d)(this, YD)[YD];
      (0, bD.d)(this, YD)[YD] = null, null === mE || void 0 === mE || mE.resolve(EE)
    }
    async function tq(EE) {
      let mE = (0, bD.d)(this, FD)[FD];
      if (!mE) {
        const XE = (0, bD.d)(this, rD)[rD],
          OE = ++xD,
          pE = (0, bD.d)(this, ZD)[ZD] ? "in_game" : "loading",
          lE = performance.now();
        try {
          mE = await this.deps.load()
        } catch (uE) {
          return XE === (0, bD.d)(this, rD)[rD] && await (0, bD.d)(this, Bq)[Bq](uE), !1
        }
        if ((0, bD.d)(this, Lq)[Lq](mE, EE, pE, lE), XE !== (0, bD.d)(this, rD)[rD]) return (0, bD.d)(this, Mq)[Mq](OE), !1;
        const UE = mE,
          DE = (0, bD.d)(this, Kq)[Kq]((() => UE.HEE()));
        if (void 0 === DE) return !1;
        const qE = this.deps.core.hEE();
        if (DE !== qE) return await (0, bD.d)(this, Bq)[Bq](new Error(`recorder port version ${DE}, the core's ${qE}`)), !1;
        (0, bD.d)(this, FD)[FD] = mE
      }
      const XE = mE;
      try {
        if (!(0, bD.d)(this, Kq)[Kq]((() => ((0, bD.d)(this, wD)[wD] = new XE.dmE, (0, bD.d)(this, GD)[GD] = XE.rmE(), !0)))) return !1;
        (0, bD.d)(this, Hq)[Hq]();
        const EE = (0, bD.d)(this, mq)[mq];
        return (0, bD.d)(this, mq)[mq] = null, EE && (0, bD.d)(this, jq)[jq](AE.ad.Control, EE), (0, bD.d)(this, bq)[bq]()
      } catch (uE) {
        return (0, bD.d)(this, zq)[zq](), await (0, bD.d)(this, Bq)[Bq](uE), !1
      }
    }

    function EC() {
      return this.deps.core.eEE(0), 1 === this.deps.core.eEE(1) || ((0, bD.d)(this, zq)[zq](), this.deps.failed(KD), !1)
    }

    function mC() {
      (0, bD.d)(this, tD)[tD] && (0, bD.d)(this, jq)[jq](AE.ad.Prefs, sD((0, bD.d)(this, tD)[tD].on, (0, bD.d)(this, tD)[tD].seconds)), (0, bD.d)(this, Eq)[Eq] && (0, bD.d)(this, Uq)[Uq]((0, bD.d)(this, Eq)[Eq])
    }

    function XC() {
      return fD({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var EE, mE;
          return null !== (EE = null === (mE = (0, bD.d)(this, tD)[tD]) || void 0 === mE ? void 0 : mE.seconds) && void 0 !== EE ? EE : 0
        },
        trapped: () => (0, bD.d)(this, vD)[vD],
        busy: () => (0, bD.d)(this, Cq)[Cq](),
        loadInFlight: () => (0, bD.d)(this, kD)[kD],
        KL: () => (0, bD.d)(this, VD)[VD],
        unload: () => {
          (0, bD.d)(this, zq)[zq]()
        },
        load: () => (0, bD.d)(this, Pq)[Pq]("recycle")
      })
    }

    function uC(EE, mE) {
      (0, bD.d)(this, Xq)[Xq] ? (0, bD.d)(this, Xq)[Xq].push([EE, mE]): (0, bD.d)(this, fq)[fq](((XE, uE) => {
        const OE = XE.ZmE(mE.length);
        0 !== OE && (new Uint8Array(uE.buffer, OE, mE.length).set(mE), XE.command(EE, mE.length))
      }))
    }

    function OC() {
      (0, bD.d)(this, rD)[rD]++, (0, bD.d)(this, aD)[aD] = !1, (0, bD.d)(this, Tq)[Tq]("II"), (0, bD.d)(this, lq)[lq].stop(), this.deps.core.eEE(0), (0, bD.d)(this, Sq)[Sq](), (0, bD.d)(this, vD)[vD] || ((0, bD.d)(this, FD)[FD] = null, this.deps.unload()), (0, bD.d)(this, Qq)[Qq]()
    }

    function pC() {
      (0, bD.d)(this, nD)[nD] = !1, this.deps.busyOrModuleChanged()
    }

    function lC() {
      (0, bD.d)(this, fq)[fq]((EE => {
        EE.free()
      })), (0, bD.d)(this, wD)[wD] = null, (0, bD.d)(this, GD)[GD] = null, (0, bD.d)(this, pq)[pq] = null
    }

    function UC() {
      var EE;
      const mE = this.deps.coreBuffer();
      return (null === (EE = (0, bD.d)(this, uq)[uq]) || void 0 === EE ? void 0 : EE.buffer) !== mE && ((0, bD.d)(this, uq)[uq] = new Uint8Array(mE)), (0, bD.d)(this, uq)[uq]
    }

    function DC() {
      var EE;
      const mE = this.deps.coreBuffer();
      return (null === (EE = (0, bD.d)(this, Oq)[Oq]) || void 0 === EE ? void 0 : EE.buffer) !== mE && ((0, bD.d)(this, Oq)[Oq] = new Uint32Array(mE, 0, mE.byteLength >>> 2)), (0, bD.d)(this, Oq)[Oq]
    }

    function qC(EE) {
      var mE;
      const XE = EE.buffer;
      return (null === (mE = (0, bD.d)(this, pq)[pq]) || void 0 === mE ? void 0 : mE.buffer) !== XE && ((0, bD.d)(this, pq)[pq] = new Uint8Array(XE)), (0, bD.d)(this, pq)[pq]
    }
    async function CC(EE) {
      await this.deps.staleOr(EE, (() => {
        this.deps.failed(KD)
      }))
    }

    function IC(EE) {
      const mE = (0, bD.d)(this, wD)[wD],
        XE = (0, bD.d)(this, GD)[GD];
      if (mE && XE) return (0, bD.d)(this, Kq)[Kq]((() => EE(mE, XE)))
    }

    function cC(EE) {
      if (!(0, bD.d)(this, vD)[vD]) try {
        return EE()
      } catch (mE) {
        if (!(0, bD.d)(this, gq)[gq](mE)) throw mE;
        return
      }
    }

    function LC(EE) {
      return EE instanceof WebAssembly.RuntimeError && ((0, bD.d)(this, vD)[vD] = !0, (0, bD.d)(this, wD)[wD] = null, (0, bD.d)(this, GD)[GD] = null, (0, bD.d)(this, pq)[pq] = null, (0, bD.d)(this, FD)[FD] = null, (0, bD.d)(this, mq)[mq] = null, (0, bD.d)(this, Qq)[Qq](), (0, bD.d)(this, Tq)[Tq]("trapped"), this.deps.core.eEE(0), (0, bD.d)(this, lq)[lq].stop(), this.deps.crash(this.deps.markTrapped(EE)), this.deps.failed(gD), !0)
    }
    var MC = XE(53603);
    const eC = new Map([
      ["skyblock", () => XE.e(68).then((() => XE(64451)))]
    ]);

    function AC(EE) {
      const mE = eC.get(EE);
      return mE ? mE().then((() => {
        const mE = (0, MC.e)(EE);
        if (!mE) throw new Error(`${EE}'s replay hook module registered no hook`);
        return mE
      })) : null
    }
    class PC {
      constructor(EE) {
        this.deps = EE, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(EE) {
        if (this.pending.clear(), EE === this.game && null !== this.hook) return void(this.all = !0);
        const mE = ++this.generation;
        this.game = EE, this.hook = null, this.all = !1;
        const XE = this.deps.loadHook(EE);
        null === XE || void 0 === XE || XE.then((EE => {
          mE === this.generation && (this.hook = EE, this.all = !0)
        }), (EE => {
          mE === this.generation && this.deps.onError(EE)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(EE) {
        null === this.hook || this.all || this.pending.set(EE, !0)
      }
      entityInfoChanged(EE) {
        null === this.hook || this.all || this.pending.has(EE) || this.pending.set(EE, !1)
      }
      flush(EE) {
        const {
          hook: mE
        } = this;
        if (null === mE || !EE || !this.all && 0 === this.pending.size) return;
        const XE = this.deps.cmd();
        if (null === XE) return;
        const {
          api: uE
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: EE,
            count: mE
          } = Vp(uE, this.ids);
          this.ids = EE;
          for (let XE = 0; XE < mE; XE++) this.pending.set(EE[XE], !0)
        }
        const OE = this.ids = Yp(this.ids, this.pending.size);
        let pE = 0;
        for (const qE of this.pending.keys()) OE[pE++] = qE;
        const lE = [],
          UE = kp(uE, OE, pE, ((EE, mE) => {
            null !== mE && lE.push({
              serverId: EE,
              info: mE,
              spawned: !0 === this.pending.get(EE)
            })
          }));
        if (UE) {
          this.pending.clear();
          for (const {
              serverId: EE,
              info: uE,
              spawned: OE
            }
            of lE) try {
            mE(uE, {
              setFacingTolerance: mE => {
                null === mE && OE || Mp(XE, EE, mE) || this.pending.set(EE, OE)
              }
            })
          } catch (DE) {
            this.deps.onError(DE)
          }
        }
      }
    }
    var oC = (0, HD.c)("bindings"),
      JC = (0, HD.c)("module"),
      TC = (0, HD.c)("memory"),
      yC = (0, HD.c)("trapped"),
      bC = (0, HD.c)("generation"),
      HC = (0, HD.c)("loading"),
      hC = (0, HD.c)("lend"),
      jC = (0, HD.c)("givenUp"),
      zC = (0, HD.c)("afterSave"),
      QC = (0, HD.c)("opens"),
      SC = (0, HD.c)("saveAskedAt"),
      iC = (0, HD.c)("unload"),
      sC = (0, HD.c)("dropModule"),
      RC = (0, HD.c)("loadFailed"),
      BC = (0, HD.c)("saveReadsBody"),
      fC = (0, HD.c)("command"),
      KC = (0, HD.c)("call"),
      gC = (0, HD.c)("guard"),
      WC = (0, HD.c)("trapOn");
    class xC {
      constructor(EE) {
        this.deps = EE, Object.defineProperty(this, WC, {
          value: YC
        }), Object.defineProperty(this, gC, {
          value: VC
        }), Object.defineProperty(this, KC, {
          value: nC
        }), Object.defineProperty(this, fC, {
          value: vC
        }), Object.defineProperty(this, BC, {
          get: GC,
          set: void 0
        }), Object.defineProperty(this, RC, {
          value: wC
        }), Object.defineProperty(this, sC, {
          value: FC
        }), Object.defineProperty(this, iC, {
          value: NC
        }), Object.defineProperty(this, oC, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, JC, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, TC, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, yC, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, bC, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, HC, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, hC, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, jC, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, zC, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, QC, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, SC, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, bD.d)(this, JC)[JC] && null === (0, bD.d)(this, zC)[zC]
      }
      async open(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if ((0, bD.d)(this, yC)[yC]) return AE.pd.ModuleTrap;
        let uE = (0, bD.d)(this, oC)[oC];
        if (!uE) {
          const EE = (0, bD.d)(this, bC)[bC];
          (0, bD.d)(this, HC)[HC]++;
          try {
            uE = await this.deps.load()
          } catch (pE) {
            return (0, bD.d)(this, HC)[HC]--, EE !== (0, bD.d)(this, bC)[bC] ? "stopped" : (0, bD.d)(this, RC)[RC](pE, mE)
          }
          if ((0, bD.d)(this, HC)[HC]--, EE !== (0, bD.d)(this, bC)[bC]) return (0, bD.d)(this, oC)[oC] || 0 !== (0, bD.d)(this, HC)[HC] || (0, bD.d)(this, yC)[yC] || this.deps.unload(), "stopped";
          if ((0, bD.d)(this, yC)[yC]) return AE.pd.ModuleTrap;
          const XE = uE.HEE(),
            OE = this.deps.core.hEE();
          if (XE !== OE) return (0, bD.d)(this, RC)[RC](new Error(`replay port version ${XE}, the core's ${OE}`), mE);
          (0, bD.d)(this, oC)[oC] = uE
        }
        if (!(0, bD.d)(this, JC)[JC]) {
          const EE = uE;
          if (!(0, bD.d)(this, gC)[gC]((() => {
              (0, bD.d)(this, JC)[JC] = new EE.mXE, (0, bD.d)(this, TC)[TC] = EE.XXE()
            }))) return AE.pd.ModuleTrap
        }
        let OE = !1;
        return (0, bD.d)(this, KC)[KC](((mE, uE) => {
          null !== (0, bD.d)(this, zC)[zC] && mE.step(0, 0);
          const pE = mE.stage(EE.length);
          0 !== pE && (new Uint8Array(uE.buffer, pE, EE.length).set(EE), mE.open(), null !== XE && mE.uXE(XE), (0, bD.d)(this, jC)[jC] = (0, bD.d)(this, hC)[hC], (0, bD.d)(this, zC)[zC] = null, (0, bD.d)(this, QC)[QC]++, OE = !0)
        })) ? OE ? "opening" : AE.pd.TooLarge : AE.pd.ModuleTrap
      }
      beforeFrame(EE) {
        const mE = (0, bD.d)(this, JC)[JC],
          XE = (0, bD.d)(this, TC)[TC];
        if (!mE || !XE || null !== (0, bD.d)(this, zC)[zC]) return;
        const {
          core: uE
        } = this.deps, OE = uE.yEE(EE);
        if (OE < 0) return;
        const pE = Math.floor(OE);
        let lE, UE;
        try {
          lE = mE.step(pE, OE - pE), UE = mE.amE()
        } catch (qE) {
          return void(0, bD.d)(this, WC)[WC](qE)
        }
        const DE = uE.MEE(1, lE);
        if (0 === DE) {
          const EE = (0, bD.d)(this, KC)[KC]((EE => {
            EE.close()
          }));
          if (!EE) return;
          return (0, bD.d)(this, BC)[BC] ? (0, bD.d)(this, zC)[zC] = "drop" : (0, bD.d)(this, sC)[sC](), void uE.TEE(AE.pd.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), DE, lE).set(new Uint8Array(XE.buffer, UE, lE))
      }
      play() {
        (0, bD.d)(this, fC)[fC]((EE => {
          EE.play()
        }))
      }
      pause() {
        (0, bD.d)(this, fC)[fC]((EE => {
          EE.pause()
        }))
      }
      seek(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, bD.d)(this, fC)[fC]((XE => {
          XE.seek(EE, mE)
        }))
      }
      setMark(EE, mE) {
        return (0, bD.d)(this, fC)[fC]((XE => {
          XE.OXE(EE, mE)
        }))
      }
      addKeyframe(EE, mE) {
        return (0, bD.d)(this, fC)[fC]((XE => {
          XE.pXE(EE[0], EE[1], EE[2], mE[0], mE[1], mE[2])
        }))
      }
      setKeyframe(EE, mE) {
        return (0, bD.d)(this, fC)[fC]((XE => {
          XE.lXE(EE, mE)
        }))
      }
      moveKeyframe(EE, mE) {
        return (0, bD.d)(this, fC)[fC]((XE => {
          XE.UXE(EE, mE)
        }))
      }
      deleteKeyframes(EE, mE) {
        return (0, bD.d)(this, fC)[fC]((XE => {
          XE.DXE(EE, mE)
        }))
      }
      crop(EE, mE) {
        return null === (0, bD.d)(this, hC)[hC] && (0, bD.d)(this, fC)[fC]((XE => {
          XE.crop(EE, mE)
        }))
      }
      beginSave() {
        const EE = (0, bD.d)(this, SC)[SC];
        if ((0, bD.d)(this, SC)[SC] = null, null !== EE && EE !== (0, bD.d)(this, QC)[QC]) return null;
        let mE = 0,
          XE = null;
        if ((0, bD.d)(this, KC)[KC](((EE, uE) => {
            mE = EE.save(), 0 !== mE && (XE = new Uint8Array(uE.buffer, EE.qXE(), EE.CXE()).slice())
          })), 0 === mE || !XE) return null;
        const uE = {
          headLen: mE,
          editState: XE,
          givenUp: () => (0, bD.d)(this, jC)[jC] === uE,
          head: (EE, mE) => {
            if ((0, bD.d)(this, hC)[hC] !== uE || !(0, bD.d)(this, BC)[BC]) return null;
            let XE = null;
            return (0, bD.d)(this, KC)[KC](((uE, OE) => {
              const pE = uE.IXE();
              0 !== pE && EE >= 0 && mE >= 0 && EE + mE <= pE && (XE = new Uint8Array(OE.buffer, uE.cXE() + EE, mE))
            })), XE
          },
          end: () => {
            if ((0, bD.d)(this, hC)[hC] !== uE) return;
            (0, bD.d)(this, hC)[hC] = null, (0, bD.d)(this, jC)[jC] = null, (0, bD.d)(this, KC)[KC]((EE => {
              EE.LXE()
            }));
            const EE = (0, bD.d)(this, zC)[zC];
            (0, bD.d)(this, zC)[zC] = null, "unload" === EE ? (0, bD.d)(this, iC)[iC]() : "drop" === EE && (0, bD.d)(this, sC)[sC]()
          }
        };
        return (0, bD.d)(this, hC)[hC] = uE, uE
      }
      askSave() {
        (0, bD.d)(this, SC)[SC] = (0, bD.d)(this, QC)[QC]
      }
      setSpeed(EE) {
        (0, bD.d)(this, fC)[fC]((mE => {
          mE.MXE(EE)
        }))
      }
      setCameraMode(EE) {
        (0, bD.d)(this, fC)[fC]((mE => {
          mE.eXE(EE)
        }))
      }
      close() {
        (0, bD.d)(this, fC)[fC]((EE => {
          EE.close()
        }))
      }
      stop() {
        (0, bD.d)(this, bC)[bC]++, (0, bD.d)(this, BC)[BC] && ((0, bD.d)(this, KC)[KC]((EE => {
          EE.close()
        })), (0, bD.d)(this, JC)[JC]) ? (0, bD.d)(this, zC)[zC] = "unload" : (0, bD.d)(this, iC)[iC]()
      }
    }

    function NC() {
      (0, bD.d)(this, sC)[sC](), (0, bD.d)(this, yC)[yC] || ((0, bD.d)(this, oC)[oC] = null, this.deps.unload())
    }

    function FC() {
      (0, bD.d)(this, KC)[KC]((EE => {
        EE.free()
      })), (0, bD.d)(this, JC)[JC] = null, (0, bD.d)(this, TC)[TC] = null
    }
    async function wC(EE, mE) {
      return await this.deps.staleOr(EE, (() => {}), {
        beforeReload: mE
      }) ? "reloading" : AE.pd.ModuleLoad
    }

    function GC() {
      return null !== (0, bD.d)(this, hC)[hC] && (0, bD.d)(this, jC)[jC] !== (0, bD.d)(this, hC)[hC]
    }

    function vC(EE) {
      return null === (0, bD.d)(this, zC)[zC] && (0, bD.d)(this, KC)[KC](EE)
    }

    function nC(EE) {
      const mE = (0, bD.d)(this, JC)[JC],
        XE = (0, bD.d)(this, TC)[TC];
      return !(!mE || !XE) && (0, bD.d)(this, gC)[gC]((() => {
        EE(mE, XE)
      }))
    }

    function VC(EE) {
      if ((0, bD.d)(this, yC)[yC]) return !1;
      try {
        return EE(), !0
      } catch (mE) {
        return (0, bD.d)(this, WC)[WC](mE), !1
      }
    }

    function YC(EE) {
      if (!(EE instanceof WebAssembly.RuntimeError)) throw EE;
      (0, bD.d)(this, yC)[yC] = !0, (0, bD.d)(this, JC)[JC] = null, (0, bD.d)(this, TC)[TC] = null, (0, bD.d)(this, oC)[oC] = null, this.deps.crash(this.deps.markTrapped(EE)), this.deps.core.TEE(AE.pd.ModuleTrap)
    }
    var kC = XE(9548),
      rC = XE(43894);
    const ZC = "[bloxd-wasm-client]";
    const dC = String(aU);

    function aC(EE) {
      return null === EE || EE === dC ? void 0 : EE
    }

    function tC(EE) {
      var mE, XE, uE, OE, pE, lE, UE;
      switch (EE.what) {
        case AE.xd.FlyingText: {
          let mE;
          try {
            mE = JSON.parse(EE.contentJson)
          } catch (qE) {
            return void console.warn(`${ZC} a replay's flying text isn't JSON`, qE)
          }
          DE.n.DI("forceFlyingMiddleMessage", {
            content: mE,
            FE: EE.FE,
            angle: EE.angle,
            wE: EE.wE
          });
          break
        }
        case AE.xd.PlayerKilled:
          (0, rC.h)({
            kind: "killed",
            body: {
              deadEId: null !== (mE = aC(EE.dead)) && void 0 !== mE ? mE : "",
              killerEId: aC(EE.killer),
              withItem: null !== (XE = EE.withItem) && void 0 !== XE ? XE : "",
              killstreak: EE.killstreak
            }
          });
          break;
        case AE.xd.Killfeed:
          (0, rC.h)({
            kind: "custom",
            body: {
              killer: {
                eId: aC(EE.killerId),
                name: null !== (uE = EE.killerName) && void 0 !== uE ? uE : void 0,
                colour: null !== (OE = EE.killerColour) && void 0 !== OE ? OE : void 0
              },
              victim: {
                eId: aC(EE.victimId),
                name: null !== (pE = EE.victimName) && void 0 !== pE ? pE : void 0,
                colour: null !== (lE = EE.victimColour) && void 0 !== lE ? lE : void 0
              },
              withItem: null !== (UE = EE.withItem) && void 0 !== UE ? UE : ""
            }
          })
      }
    }
    const EI = "[bloxd-wasm-client]";

    function mI(EE) {
      if (void 0 === EE || null === EE || "" === EE) return null;
      const mE = Number(EE);
      return Number.isInteger(mE) && mE > aU && mE <= 2147483647 ? mE : null
    }

    function XI(EE) {
      return {
        id: mI(EE.eId),
        name: "string" === typeof EE.name ? EE.name : null,
        colour: "string" === typeof EE.colour ? EE.colour : null
      }
    }

    function uI(EE) {
      const mE = (0, DD.o)(El.Fc.PlayerKilled, (mE => {
          var XE, uE;
          const OE = (0, UD.g)(mE);
          if (!(0, UD.b)(OE)) return;
          const {
            deadEId: pE,
            killerEId: lE,
            withItem: UE,
            killstreak: DE
          } = OE;
          EE.recordPlayerKilled(null !== (XE = mI(pE)) && void 0 !== XE ? XE : aU, null !== (uE = mI(lE)) && void 0 !== uE ? uE : aU, "number" === typeof DE ? DE : 0, "string" === typeof UE ? UE : "")
        })),
        XE = (0, DD.o)(El.Fc.CustomKillfeed, (mE => {
          const XE = (0, UD.g)(mE);
          if (!(0, UD.b)(XE) || !(0, UD.b)(XE.killer) || !(0, UD.b)(XE.victim)) return;
          const {
            killer: uE,
            victim: OE,
            withItem: pE
          } = XE;
          EE.recordKillfeed(XI(uE), XI(OE), "string" === typeof pE ? pE : null)
        }));
      return () => {
        mE(), XE()
      }
    }

    function OI(EE) {
      let mE = null;
      const XE = () => {
        const {
          enableClipping: XE,
          clipDurationSeconds: uE
        } = Gu.e.get("clientEscMenuOptions"), OE = `${XE}:${uE}`;
        OE !== mE && (mE = OE, EE.recorder.setPrefs(XE, uE))
      };
      return XE(), (0, DE.q)("appManagerUpdated|clientEscMenuOptions", XE)
    }

    function pI(EE) {
      return !0 === EE.get("canRecordReplays")
    }

    function lI(EE) {
      return !1 === EE.get("canRecordReplays")
    }
    const UI = "replayModule",
      DI = "recorderModule",
      qI = 64 << 20;

    function CI(EE, mE, XE) {
      return function() {
        return EE.isStopped ? XE : mE(...arguments)
      }
    }
    const II = {
      open: () => Promise.reject(new Error(FU.c.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function cI() {
      return XE.e(90).then((() => XE(64431)))
    }

    function LI(EE) {
      (0, FU.h)({
        text: EE,
        type: "Error"
      })
    }
    class MI {
      constructor(EE) {
        this.deps = EE, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: mE,
          api: uE,
          core: OE
        } = EE, pE = () => EE.memory().buffer, UE = () => mE.isStopped ? null : mE.rings.cmd, DE = CI(mE, ((EE, mE) => OE.MEE(EE, mE)), 0), qE = () => OE.hEE();
        let CE = null;
        this.replay = new xC({
          core: {
            yEE: CI(mE, (EE => OE.yEE(EE)), -1),
            MEE: DE,
            hEE: qE,
            TEE: CI(mE, (EE => {
              OE.TEE(EE)
            }), void 0)
          },
          coreBuffer: pE,
          load: async () => (CE = await XE.e(91).then((() => XE(64440))), CE.loadReplayModule()),
          unload: () => {
            var EE;
            null === (EE = CE) || void 0 === EE || EE.unloadReplayModule()
          },
          markTrapped: EE => CE ? CE.markReplayTrapped(EE) : new Error(String(EE)),
          staleOr: (mE, XE, uE) => EE.staleOr(UI, mE, XE, uE),
          crash: mE => {
            EE.reportFault(UI, mE)
          }
        });
        let IE = null;
        const cE = () => {
          var EE, mE;
          return null !== (EE = null === (mE = IE) || void 0 === mE ? void 0 : mE.recorderMemoryBytes()) && void 0 !== EE ? EE : 0
        };
        this.recorder = new Wq({
          core: {
            eEE: CI(mE, (EE => OE.eEE(EE)), 0),
            AEE: CI(mE, (EE => OE.AEE(EE)), 0),
            MEE: DE,
            hEE: qE
          },
          coreCommand: (EE, mE) => {
            var XE, uE;
            return null !== (XE = null === (uE = UE()) || void 0 === uE ? void 0 : uE.writeCmd(EE, 0, mE)) && void 0 !== XE && XE
          },
          coreBuffer: pE,
          load: async () => (IE = await cI(), IE.loadRecorderModule()),
          prefetch: () => {
            cI().then((EE => EE.prefetchRecorderModule())).catch((EE => {
              console.warn(`${EI} the recorder module didn't prefetch, so a save loads it:`, EE)
            }))
          },
          unload: () => {
            var EE;
            null === (EE = IE) || void 0 === EE || EE.unloadRecorderModule()
          },
          markTrapped: EE => IE ? IE.markRecorderTrapped(EE) : new Error(String(EE)),
          memoryBytes: cE,
          staleOr: (mE, XE) => EE.staleOr(DI, mE, XE),
          crash: mE => {
            EE.reportFault(DI, mE)
          },
          allowed: () => pI(EE.options),
          loadsAhead: () => !lI(EE.options) && (0, vU.b)(),
          loaded: (EE, mE, XE) => {
            (0, WU.E)({
              cause: EE,
              phase: mE,
              ms: XE
            })
          },
          failed: EE => {
            this.runtime.recorder.stopped(), LI(EE)
          },
          events: (EE, mE) => {
            this.runtime.recorderEvents(EE, mE)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: LI,
          unixNow: () => Date.now(),
          busyOrModuleChanged: () => {
            eE()
          }
        });
        const LE = new dU({
          core: {
            wEE: CI(mE, (EE => OE.wEE(EE)), 0),
            oEE: CI(mE, (() => {
              OE.oEE()
            }), void 0),
            oL: CI(mE, (() => OE.oL()), 0),
            bEE: CI(mE, (() => OE.bEE()), 0)
          },
          buffer: pE,
          apiView: () => uE.apiView,
          cmd: UE,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new PC({
          api: uE,
          cmd: UE,
          loadHook: AC,
          onError: EE => {
            console.warn(`${EI} the recorded game's replay hooks:`, EE)
          }
        });
        let ME = null;
        const eE = () => {
            var EE;
            const mE = (0, nU.c)(AE.recorder.current, this.recorder.busy, cE()),
              XE = null !== (EE = null === mE || void 0 === mE ? void 0 : mE.recState) && void 0 !== EE ? EE : null;
            XE !== ME && (ME = XE, (0, GU.W)())
          },
          AE = new lD({
            client: LE,
            buffer: pE,
            setHoldDraws: EE => {
              mE.setHoldDraws(EE)
            },
            notify: FU.h,
            onRecorderState: () => {
              var EE;
              null === (EE = (0, nU.f)()) || void 0 === EE || EE.recorderChanged(), eE()
            },
            onViewerChange: () => {
              var EE;
              null === (EE = (0, nU.f)()) || void 0 === EE || EE.viewerChanged()
            },
            onReplayOption: mE => {
              ! function(EE, mE) {
                var XE, uE;
                const OE = El.Gb[mE.key];
                if (void 0 === OE) return;
                let pE = null !== (XE = mE.value) && void 0 !== XE ? XE : JSON.parse(JSON.stringify(null !== (uE = kC.c[OE]) && void 0 !== uE ? uE : null));
                if (null !== mE.value && mE.key < El.jc.Environment && "string" === typeof pE) try {
                  pE = JSON.parse(pE)
                } catch (lE) {
                  return void console.warn(`${ZC} a replay's ${OE} isn't JSON`, lE)
                }
                EE.applyNewClientOptions({
                  [OE]: pE
                })
              }(EE.options, mE)
            },
            onReplayUiEvent: tC,
            onReplayOpened: mE => {
              this.entityHooks.opened((0, lE.Ab)(mE)), EE.replayShaderPack(mE)
            },
            meshPending: () => {
              var EE, XE;
              return null !== (EE = null === (XE = mE.lastHeader) || void 0 === XE ? void 0 : XE.renderPending) && void 0 !== EE ? EE : 0
            },
            viewerOpen: wU.e,
            download: EE => {
              (0, xU.f)(EE)
            },
            canDownload: xU.e
          });
        this.runtime = AE, uE.replay = AE.sink, (0, nU.r)(AE, {
          memoryBytes: cE,
          busy: () => this.recorder.busy
        });
        const PE = new ID({
          live: () => {
            var EE;
            return !mE.isStopped && !0 === (null === (EE = AE.currentViewer) || void 0 === EE ? void 0 : EE.inPlayback)
          },
          cmd: UE,
          dragScale: TD
        });
        var oE, JE, TE;
        this.freecam = PE, (0, nU.p)(PE), this.recordedOptions = function(EE, mE) {
          const XE = El.Gb,
            uE = XE.map(((XE, uE) => mE.subscribe(XE, (mE => {
              EE.setOption(uE, mE)
            }))));
          return {
            sendAll() {
              EE.setAllOptions(XE.map((EE => mE.get(EE))))
            },
            stop() {
              for (const EE of uE) EE()
            }
          }
        }(AE.recorder, EE.options), this.stops = [(0, Cl.n)((EE => {
          PE.flush();
          try {
            this.replay.beforeFrame(EE)
          } catch (mE) {
            this.deps.reportFault("replayFrame", mE)
          }
        })), (0, Cl.A)(((EE, mE) => {
          try {
            this.recorder.afterFrame(), mE && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (XE) {
            this.deps.reportFault("recorderFrame", XE)
          }
          try {
            AE.afterFrame(EE)
          } catch (XE) {
            this.deps.reportFault("replayRuntime", XE)
          }
        })), OI(AE), (oE = EE.options, JE = () => {
          this.recorder.gateOpened()
        }, TE = () => {
          this.recorder.gateClosed()
        }, oE.subscribe("canRecordReplays", (() => {
          pI(oE) ? JE() : lI(oE) && TE()
        }))), () => {
          this.recordedOptions.stop()
        }, uI(AE.recorder), (0, qD.i)((EE => {
          let {
            action: mE,
            down: XE
          } = EE;
          var uE;
          XE && (null === (uE = (0, nU.f)()) || void 0 === uE || uE.keyDown(mE))
        }))];
        const yE = () => {
          const EE = AE.currentViewer;
          return !0 === (null === EE || void 0 === EE ? void 0 : EE.isOpen) ? EE : null
        };
        (0, NU.g)({
          open: (EE, mE) => this.open(EE, mE),
          replayKey: () => {
            var EE, mE;
            return null !== (EE = null === (mE = yE()) || void 0 === mE ? void 0 : mE.id) && void 0 !== EE ? EE : null
          },
          maxBytes: qI,
          saveRefusal: () => {
            var EE, mE;
            return null !== (EE = null === (mE = yE()) || void 0 === mE ? void 0 : mE.saveRefusal) && void 0 !== EE ? EE : null
          },
          encode: () => {
            var EE, mE;
            return null !== (EE = null === (mE = yE()) || void 0 === mE ? void 0 : mE.save()) && void 0 !== EE ? EE : Promise.resolve(null)
          },
          fileHandle: () => {
            var EE, mE;
            return null !== (EE = null === (mE = AE.currentViewer) || void 0 === mE ? void 0 : mE.fileHandle) && void 0 !== EE ? EE : null
          },
          markSaved: (EE, mE) => {
            var XE;
            null === (XE = AE.currentViewer) || void 0 === XE || XE.markSaved(EE, mE)
          }
        })
      }
      netEvent(EE) {
        if ("connection" === EE.type)
          if (EE.phase === AE.R.Activated) {
            this.activeConn = EE.conn;
            const mE = this.deps.sessionInfo(EE.conn);
            null !== mE && (this.runtime.activated({
              lobbyType: (0, RE.m)(mE.lobbyName),
              gameNameWithVariation: mE.gameNameWithVariation,
              lobbyName: mE.lobbyName
            }), this.recordedOptions.sendAll())
          } else EE.phase !== AE.R.Left && EE.phase !== AE.R.Closed || EE.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const EE of this.stops) EE();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, nU.m)() === this.runtime && (0, nU.r)(null), (0, nU.i)() === this.freecam && (0, nU.p)(null), (0, NU.g)(II), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(EE, mE) {
        const {
          running: XE
        } = this.deps;
        if (XE.isStopped) throw new Error(FU.c.coreStopped.text);
        if (EE.byteLength > qI) throw new Error(FU.c.cantOpen.text);
        const uE = performance.now();
        let OE;
        try {
          OE = await async function(EE) {
            const mE = await EE.loadViewer();
            return mE.inPlayback || (0, Cl.H)().leaveGame(null), mE
          }(this.runtime)
        } catch (pE) {
          throw console.warn(`${EI} the replay viewer didn't load`, pE), new Error(FU.c.viewerLoadFailed.text)
        }
        if (XE.isStopped) throw new Error(FU.c.coreStopped.text);
        await OE.open(EE, mE), (0, WU.G)(performance.now() - uE)
      }
    }
    var eI = XE(41151),
      AI = XE(41221),
      PI = XE(43797),
      oI = XE(43861),
      JI = XE(3375);

    function TI(EE) {
      if ("undefined" === typeof Worker) throw new Error("no Worker");
      const mE = URL.createObjectURL(new Blob([EE], {
        type: "text/javascript"
      }));
      let XE;
      try {
        XE = new Worker(mE)
      } catch (uE) {
        throw URL.revokeObjectURL(mE), uE
      }
      return {
        worker: XE,
        stop: () => {
          XE.terminate(), URL.revokeObjectURL(mE)
        }
      }
    }
    const yI = new class {
        constructor() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TI;
          this.start = EE, this.running = null, this.jobs = new Map, this.nextJob = 1, this.deadline = null
        }
        decode(EE, mE) {
          return new Promise(((XE, uE) => {
            let OE;
            try {
              var pE;
              OE = null !== (pE = this.running) && void 0 !== pE ? pE : this.started()
            } catch (DE) {
              return void uE(DE)
            }
            const lE = this.nextJob++;
            this.jobs.set(lE, {
              resolve: XE,
              reject: uE
            }), this.deadline ??= setTimeout((() => {
              this.stop(new Error("no answer in 2000 ms"))
            }), 2e3);
            const UE = EE.slice();
            OE.worker.postMessage({
              job: lE,
              png: UE.buffer,
              maxSide: mE
            }, [UE.buffer])
          }))
        }
        started() {
          const EE = this.start('"use strict"\n\nasync function greyTexels(png, maxSide) {\n\tconst bytes = new Uint8Array(png)\n\tconst view = new DataView(png)\n\tconst signature = [137, 80, 78, 71, 13, 10, 26, 10]\n\tif (bytes.length < 8 || signature.some((b, i) => bytes[i] !== b)) {\n\t\tthrow new Error("not a PNG")\n\t}\n\tlet at = 8\n\tlet width = 0\n\tlet height = 0\n\tlet depth = 0\n\tlet colour = 0\n\tlet palette = null\n\tlet ended = false\n\tconst idat = []\n\twhile (!ended && at + 12 <= bytes.length) {\n\t\tconst length = view.getUint32(at)\n\t\tconst type = String.fromCharCode(bytes[at + 4], bytes[at + 5], bytes[at + 6], bytes[at + 7])\n\t\tconst data = bytes.subarray(at + 8, at + 8 + length)\n\t\tif (data.length !== length) {\n\t\t\tthrow new Error("a PNG chunk runs past the file")\n\t\t}\n\t\tif (type === "IHDR") {\n\t\t\twidth = view.getUint32(at + 8)\n\t\t\theight = view.getUint32(at + 12)\n\t\t\tdepth = data[8]\n\t\t\tcolour = data[9]\n\t\t\t// Greyscale or indexed at 1, 2, 4 or 8 bits, deflate, adaptive filters, not interlaced\n\t\t\tif (length !== 13 || ![1, 2, 4, 8].includes(depth) || (colour !== 0 && colour !== 3) || data[10] !== 0 || data[11] !== 0 || data[12] !== 0) {\n\t\t\t\tthrow new Error("not a greyscale or grey-palette PNG of 1-8 bits, uninterlaced")\n\t\t\t}\n\t\t} else if (type === "PLTE") {\n\t\t\t// Indexed only, every entry grey (red = green = blue): a texel is its entry\'s level, the bitmap path\'s red\n\t\t\tif (colour !== 3 || length % 3 !== 0 || length / 3 > 1 << depth) {\n\t\t\t\tthrow new Error("a PNG palette that doesn\'t fit its header")\n\t\t\t}\n\t\t\tpalette = new Uint8Array(length / 3)\n\t\t\tfor (let i = 0; i < palette.length; i++) {\n\t\t\t\tif (data[i * 3] !== data[i * 3 + 1] || data[i * 3] !== data[i * 3 + 2]) {\n\t\t\t\t\tthrow new Error("a PNG palette with colour")\n\t\t\t\t}\n\t\t\t\tpalette[i] = data[i * 3]\n\t\t\t}\n\t\t} else if (type === "IDAT") {\n\t\t\tidat.push(data)\n\t\t} else if (type === "IEND") {\n\t\t\tended = true\n\t\t} else if (["tRNS", "gAMA", "iCCP", "sRGB", "cHRM", "sBIT", "cICP"].includes(type)) {\n\t\t\tthrow new Error("a PNG with " + type + ", which could change its decode")\n\t\t}\n\t\tat += 12 + length\n\t}\n\tif (!ended || width < 1 || height < 1 || width > maxSide || height > maxSide) {\n\t\tthrow new Error("a PNG of " + width + "x" + height + ", or cut short: not a face R8 texels show unscaled")\n\t}\n\tif (typeof DecompressionStream === "undefined") {\n\t\tthrow new Error("no DecompressionStream")\n\t}\n\tif (colour === 3 && palette === null) {\n\t\tthrow new Error("an indexed PNG with no palette")\n\t}\n\tconst stream = new Blob(idat).stream().pipeThrough(new DecompressionStream("deflate"))\n\tconst rows = new Uint8Array(await new Response(stream).arrayBuffer())\n\t// A row\'s bytes: its samples packed most significant first; the filters work on bytes, a byte back (all depths here)\n\tconst rowBytes = Math.ceil((width * depth) / 8)\n\tconst stride = rowBytes + 1\n\tif (rows.length !== stride * height) {\n\t\tthrow new Error("a PNG\'s image data is " + rows.length + " bytes, not " + stride * height)\n\t}\n\tconst texels = new Uint8Array(width * height)\n\tlet line = new Uint8Array(rowBytes)\n\tlet above = new Uint8Array(rowBytes)\n\tconst mask = (1 << depth) - 1\n\t// A greyscale sample\'s level: scaled to 8 bits as the PNG spec (and the bitmap path) does; 255, 85, 17 or 1 a step\n\tconst step = 255 / mask\n\tfor (let y = 0; y < height; y++) {\n\t\tconst filter = rows[y * stride]\n\t\tconst from = y * stride + 1\n\t\tfor (let x = 0; x < rowBytes; x++) {\n\t\t\tconst left = x > 0 ? line[x - 1] : 0\n\t\t\tconst up = above[x]\n\t\t\tconst upLeft = x > 0 ? above[x - 1] : 0\n\t\t\tlet predicted\n\t\t\tif (filter === 0) {\n\t\t\t\tpredicted = 0\n\t\t\t} else if (filter === 1) {\n\t\t\t\tpredicted = left\n\t\t\t} else if (filter === 2) {\n\t\t\t\tpredicted = up\n\t\t\t} else if (filter === 3) {\n\t\t\t\tpredicted = (left + up) >> 1\n\t\t\t} else if (filter === 4) {\n\t\t\t\tconst p = left + up - upLeft\n\t\t\t\tconst pa = Math.abs(p - left)\n\t\t\t\tconst pb = Math.abs(p - up)\n\t\t\t\tconst pc = Math.abs(p - upLeft)\n\t\t\t\tpredicted = pa <= pb && pa <= pc ? left : pb <= pc ? up : upLeft\n\t\t\t} else {\n\t\t\t\tthrow new Error("a PNG row filter " + filter)\n\t\t\t}\n\t\t\tline[x] = (rows[from + x] + predicted) & 255\n\t\t}\n\t\tconst to = y * width\n\t\tif (depth === 8 && colour === 0) {\n\t\t\ttexels.set(line, to)\n\t\t} else {\n\t\t\tfor (let x = 0; x < width; x++) {\n\t\t\t\tconst bit = x * depth\n\t\t\t\tconst sample = (line[bit >> 3] >> (8 - depth - (bit & 7))) & mask\n\t\t\t\tif (colour === 3) {\n\t\t\t\t\tif (sample >= palette.length) {\n\t\t\t\t\t\tthrow new Error("a PNG palette index past its palette")\n\t\t\t\t\t}\n\t\t\t\t\ttexels[to + x] = palette[sample]\n\t\t\t\t} else {\n\t\t\t\t\ttexels[to + x] = sample * step\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\tconst swap = above\n\t\tabove = line\n\t\tline = swap\n\t}\n\treturn { width, height, texels }\n}\n\nlet queue = Promise.resolve()\nself.onmessage = (event) => {\n\tconst { job, png, maxSide } = event.data\n\tqueue = queue.then(async () => {\n\t\ttry {\n\t\t\tconst { width, height, texels } = await greyTexels(png, maxSide)\n\t\t\tself.postMessage({ job, width, height, texels }, [texels.buffer])\n\t\t} catch (error) {\n\t\t\tself.postMessage({ job, error: String(error && error.message ? error.message : error) })\n\t\t}\n\t})\n}\n');
          return EE.worker.onmessage = EE => {
            this.answered(EE.data)
          }, EE.worker.onerror = () => {
            this.stop(new Error("the R8 texels worker failed"))
          }, EE.worker.onmessageerror = () => {
            this.stop(new Error("an R8 texels answer couldn't be read"))
          }, this.running = EE, EE
        }
        answered(EE) {
          const mE = null !== EE && void 0 !== EE ? EE : {},
            XE = "number" === typeof mE.job ? this.jobs.get(mE.job) : void 0;
          if (void 0 === XE) return;
          this.jobs.delete(mE.job);
          const {
            width: uE,
            height: OE,
            texels: pE
          } = mE;
          "number" === typeof uE && "number" === typeof OE && pE instanceof Uint8Array && pE.length === uE * OE && uE > 0 ? XE.resolve({
            texels: pE,
            width: uE,
            height: OE
          }) : XE.reject(new Error("string" === typeof mE.error ? mE.error : "an R8 texels answer of the wrong shape")), 0 === this.jobs.size && this.stop(null)
        }
        stop(EE) {
          const mE = this.running;
          this.running = null, null !== this.deadline && (clearTimeout(this.deadline), this.deadline = null);
          const XE = [...this.jobs.values()];
          this.jobs.clear();
          for (const uE of XE) uE.reject(null !== EE && void 0 !== EE ? EE : new Error("the R8 texels worker stopped"));
          null === mE || void 0 === mE || mE.stop()
        }
      },
      bI = {
        takes: PI.w,
        decode: (EE, mE) => yI.decode(EE, mE),
        register: EE => {
          let {
            texels: mE,
            width: XE,
            height: uE
          } = EE;
          return (0, PI.q)(mE, XE, uE)
        }
      },
      HI = new Set;

    function hI(EE, mE) {
      const XE = mE instanceof Error ? mE.message : String(mE);
      !HI.has(XE) && HI.size < 4 && (HI.add(XE), console.warn(`skyTexels: ${EE} didn't decode to R8 texels; the stars load as bitmaps`, mE))
    }
    const jI = [1e3, 3e3, 9e3],
      zI = 1024;
    class QI {
      constructor(EE) {
        this.host = EE, this.sets = new Map, this.table = [], this.generation = 0, this.KL = !1
      }
      onEvent(EE) {
        const mE = function(EE) {
          if (EE.byteLength !== AE.Gd) return null;
          const mE = new DataView(EE.buffer, EE.byteOffset, EE.byteLength);
          return {
            want: mE.getUint16(0, !0),
            release: mE.getUint16(2, !0)
          }
        }(EE);
        mE && !this.KL && (mE.release !== AE.Hd && this.release(mE.release), mE.want !== AE.Hd && this.want(mE.want))
      }
      reset(EE) {
        if (!this.KL) {
          for (const [EE, mE] of this.sets) "ready" === mE.state && this.releaseAll(mE.distinct), this.sets.delete(EE);
          this.table = EE, this.generation++
        }
      }
      dispose() {
        if (this.KL) return;
        this.KL = !0, this.generation++, this.table = [];
        const EE = [...this.sets.values()];
        this.sets.clear();
        let mE = null;
        for (const uE of EE)
          for (const EE of "ready" === uE.state ? uE.distinct : []) try {
            this.host.J_(EE)
          } catch (XE) {
            mE ??= {
              error: XE
            }
          }
        if (mE) throw mE.error
      }
      isReady(EE) {
        var mE;
        return "ready" === (null === (mE = this.sets.get(EE)) || void 0 === mE ? void 0 : mE.state)
      }
      want(EE) {
        const mE = this.sets.get(EE);
        if ("loading" === (null === mE || void 0 === mE ? void 0 : mE.state)) return mE.wanted = !0, void this.capAnswer(EE, mE);
        if ("ready" === (null === mE || void 0 === mE ? void 0 : mE.state)) return void this.host.sendReady(iI(EE, mE.images, mE.size));
        const XE = this.table[EE];
        if (!XE || 1 !== XE.urls.length && XE.urls.length !== El.Cc.CubeFaces) return this.host.sendReady(sI(EE)), void this.host.onLoadFailed(EE, "", new Error(`no image set ${EE}`));
        const uE = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(EE, uE), this.load(EE, XE, uE, this.generation, 0), this.capAnswer(EE, uE)
      }
      capAnswer(EE, mE) {
        this.host.wait(4e3, (() => {
          this.sets.get(EE) === mE && mE.wanted && this.host.sendReady(sI(EE))
        }))
      }
      load(EE, mE, XE, uE, OE) {
        const pE = [...new Set(mE.urls)];
        Promise.allSettled(pE.map((EE => this.host.loadImage(EE, mE)))).then((lE => {
          const UE = lE.flatMap((EE => "fulfilled" === EE.status ? [EE.value] : [])),
            DE = uE === this.generation && this.sets.get(EE) === XE,
            qE = lE.findIndex((EE => "rejected" === EE.status));
          if (!DE || !XE.wanted) return this.KL ? void this.releaseAfterDispose(UE.map(SI)) : (this.releaseAll(UE.map(SI)), void(DE && this.sets.delete(EE)));
          qE < 0 ? this.loaded(EE, mE, pE, UE) : (this.releaseAll(UE.map(SI)), this.host.sendReady(sI(EE)), OE < jI.length ? this.host.wait(jI[OE], (() => {
            uE === this.generation && this.sets.get(EE) === XE && (XE.wanted ? this.load(EE, mE, XE, uE, OE + 1) : this.sets.delete(EE))
          })) : (this.sets.delete(EE), this.host.onLoadFailed(EE, pE[qE], lE[qE].reason)))
        }))
      }
      loaded(EE, mE, XE, uE) {
        const [OE] = uE, pE = [OE.width, OE.height], lE = uE.every((EE => EE.width === pE[0] && EE.height === pE[1])), UE = mE.urls.length === El.Cc.CubeFaces;
        if (!lE || pE[0] <= 0 || pE[1] <= 0 || pE[0] > 65535 || pE[1] > 65535 || UE && pE[0] !== pE[1]) {
          this.releaseAll(uE.map(SI)), this.sets.delete(EE), this.host.sendReady(sI(EE));
          const XE = uE.map((EE => `${EE.width}x${EE.height}`));
          return void this.host.onLoadFailed(EE, mE.urls[0], new Error(`set ${EE}'s images can't make its texture: ${XE.join(", ")}`))
        }
        const DE = mE.urls.map((EE => uE[XE.indexOf(EE)].id)),
          qE = uE.map(SI);
        this.sets.set(EE, {
          state: "ready",
          images: DE,
          distinct: qE,
          size: pE
        }), this.host.sendReady(iI(EE, DE, pE))
      }
      release(EE) {
        const mE = this.sets.get(EE);
        "loading" === (null === mE || void 0 === mE ? void 0 : mE.state) ? mE.wanted = !1: "ready" === (null === mE || void 0 === mE ? void 0 : mE.state) && (this.releaseAll(mE.distinct), this.sets.delete(EE))
      }
      releaseAll(EE) {
        for (const mE of EE) this.host.J_(mE)
      }
      releaseAfterDispose(EE) {
        for (const mE of EE) try {
          this.host.J_(mE)
        } catch {}
      }
    }

    function SI(EE) {
      return EE.id
    }

    function iI(EE, mE, XE) {
      const uE = new Uint8Array(El.Cc.SkyImagesReadyBytes),
        OE = new DataView(uE.buffer);
      return OE.setUint16(0, EE, !0), OE.setUint16(2, mE.length, !0), OE.setUint16(4, XE[0], !0), OE.setUint16(6, XE[1], !0), mE.slice(0, El.Cc.CubeFaces).forEach(((EE, mE) => {
        OE.setUint32(8 + 4 * mE, EE, !0)
      })), uE
    }

    function sI(EE) {
      const mE = new Uint8Array(El.Cc.SkyImagesReadyBytes),
        XE = new DataView(mE.buffer);
      return XE.setUint16(0, EE, !0), XE.setUint16(2, El.Cc.Failed, !0), mE
    }
    let RI = Promise.resolve();
    async function BI(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bI;
      const {
        orientation: uE
      } = mE;
      let OE;
      try {
        OE = await (0, JI.F)(EE)
      } catch (UE) {
        throw new PI.d("fetch", EE, {
          cause: UE
        })
      }
      if (!0 === mE.r8 && "none" === uE && XE.takes()) {
        const mE = await async function(EE, mE, XE, uE) {
          let OE;
          try {
            OE = await uE.decode(EE, XE)
          } catch (lE) {
            return hI(mE, lE), null
          }
          const pE = uE.register(OE);
          return null === pE ? (hI(mE, new Error("the renderer no longer takes R8 texels")), null) : {
            id: pE,
            width: OE.width,
            height: OE.height
          }
        }(OE, EE, 1024, XE);
        if (null !== mE) return mE
      }
      const pE = RI.then((() => async function(EE, mE) {
        const XE = new Blob([EE.slice()]);
        let uE = await createImageBitmap(XE, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: mE
        });
        const OE = zI / Math.max(uE.width, uE.height);
        if (OE < 1) {
          const EE = uE;
          try {
            uE = await createImageBitmap(EE, {
              resizeWidth: Math.max(1, Math.round(EE.width * OE)),
              resizeHeight: Math.max(1, Math.round(EE.height * OE)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            EE.close()
          }
        }
        return uE
      }(OE, uE)));
      let lE;
      RI = pE.catch((() => {}));
      try {
        lE = await pE
      } catch (UE) {
        throw new PI.d("decode", EE, {
          cause: UE
        })
      }
      return {
        id: (0, PI.n)(lE),
        width: lE.width,
        height: lE.height
      }
    }
    var fI = XE(3007),
      KI = XE(38293),
      gI = (XE(1001), XE(5862));
    const WI = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/;

    function xI(EE) {
      return EE.map((EE => EE.replace(WI, "/textures/skyBoxes/$1/1024/$2")))
    }
    const NI = fI.g.length,
      FI = new Set([...fI.g, "earth"]);

    function wI(EE) {
      const mE = [],
        XE = [],
        uE = (EE, uE) => {
          if ("custom" === uE.type) {
            XE.push({
              id: EE,
              kind: El.Cc.KindCustom,
              set: mE.length,
              earth: null
            });
            const OE = [uE.px, uE.py, uE.pz, uE.nx, uE.ny, uE.nz];
            mE.push({
              urls: xI(OE),
              orientation: "none"
            })
          } else XE.push({
            id: EE,
            kind: El.Cc.KindEarth,
            set: 0,
            earth: uE
          })
        };
      fI.g.forEach(((mE, XE) => {
        var OE;
        uE(XE, null !== (OE = GI(EE[mE])) && void 0 !== OE ? OE : KI.k[mE])
      }));
      const OE = GI(EE.earth);
      "earth" === (null === OE || void 0 === OE ? void 0 : OE.type) && uE(NI, OE);
      const pE = new TextEncoder,
        lE = [],
        UE = [];
      for (const [LE, ME] of Object.entries(EE)) {
        const EE = FI.has(LE) ? null : GI(ME);
        if (null === EE) continue;
        const mE = pE.encode(LE);
        mE.length > 255 ? UE.push(`Ignoring texture pack skybox ${LE}, whose name is over 255 bytes`) : lE.length === El.Cc.MaxAdded ? UE.push(`Ignoring texture pack skybox ${LE}, past the ${El.Cc.MaxAdded} skies a pack can add`) : (lE.push(mE), uE(El.Cc.AddedId, EE))
      }
      const DE = mE.length;
      mE.push({
        urls: KI.d.map((EE => KI.e + EE)),
        orientation: "none",
        r8: !0
      }), mE.push({
        urls: [KI.i],
        orientation: "flipY"
      }), mE.push({
        urls: [KI.c],
        orientation: "flipY"
      });
      const qE = El.Cc.SkyTableHeaderBytes + XE.length * El.Cc.SkyTableEntryBytes,
        CE = new Uint8Array(qE + lE.reduce(((EE, mE) => EE + 1 + mE.length), 0)),
        IE = new DataView(CE.buffer);
      IE.setUint16(0, DE, !0), IE.setUint16(2, DE + 1, !0), IE.setUint16(4, DE + 2, !0), IE.setUint16(6, XE.length, !0), XE.forEach(((EE, mE) => {
        const XE = El.Cc.SkyTableHeaderBytes + mE * El.Cc.SkyTableEntryBytes;
        IE.setUint16(XE, EE.id, !0), IE.setUint8(XE + 2, EE.kind);
        const uE = XE + 4;
        EE.earth ? function(EE, mE, XE) {
          const uE = EE;
          let OE = 0,
            pE = 0;
          for (const [lE, UE] of vI) {
            const EE = uE[lE];
            "number" === typeof EE && Number.isFinite(EE) && (mE.setFloat32(XE + 4 * UE, EE, !0), OE |= 1 << UE)
          }
          for (const [lE, UE, DE] of nI) {
            const EE = uE[lE];
            Array.isArray(EE) && 3 === EE.length && EE.every((EE => "number" === typeof EE && Number.isFinite(EE))) && (EE.forEach(((EE, uE) => {
              mE.setFloat32(XE + DE + 4 * uE, EE, !0)
            })), OE |= UE)
          }
          VI.forEach(((EE, pE) => {
            let [lE, UE] = EE;
            const DE = uE[lE];
            "number" === typeof DE && Number.isFinite(DE) && (mE.setFloat32(XE + El.I.CameraOffsetAt + 4 * pE, DE, !0), OE |= UE)
          }));
          for (const [lE, UE] of YI) {
            const EE = uE[lE];
            null !== EE && void 0 !== EE && (OE |= UE, EE && (pE |= UE >>> 14))
          }
          mE.setUint32(XE + El.I.PresentAt, OE, !0), mE.setUint8(XE + El.I.FlagsAt, pE)
        }(EE.earth, IE, uE) : IE.setUint16(uE, EE.set, !0)
      }));
      let cE = qE;
      for (const LE of lE) CE[cE] = LE.length, CE.set(LE, cE + 1), cE += 1 + LE.length;
      return {
        payload: CE,
        sets: mE,
        leftOut: UE
      }
    }

    function GI(EE) {
      if ("object" !== typeof EE || null === EE) return null;
      const mE = EE;
      if ("earth" === mE.type) return EE;
      return "custom" === mE.type && ["px", "py", "pz", "nx", "ny", "nz"].every((EE => {
        const XE = mE[EE];
        return "string" === typeof XE && XE.length > 0
      })) ? EE : null
    }
    const vI = [
        ["inclination", El.I.Inclination],
        ["turbidity", El.I.Turbidity],
        ["luminance", El.I.Luminance],
        ["rayleigh", El.I.Rayleigh],
        ["mieCoefficient", El.I.MieCoefficient],
        ["mieDirectionalG", El.I.MieDirectionalG],
        ["distance", El.I.Distance],
        ["azimuth", El.I.Azimuth]
      ],
      nI = [
        ["sunPosition", El.I.SunPosition, El.I.SunPositionAt],
        ["up", El.I.Up, El.I.UpAt],
        ["vertexTint", El.I.VertexTint, El.I.VertexTintAt]
      ],
      VI = [
        ["xCameraOffset", El.I.CameraOffsetX],
        ["yCameraOffset", El.I.CameraOffsetY],
        ["zCameraOffset", El.I.CameraOffsetZ]
      ],
      YI = [
        ["useSunPosition", El.I.UseSunPosition],
        ["dithering", El.I.Dithering],
        ["infiniteDistance", El.I.InfiniteDistance]
      ];

    function kI(EE, mE, XE) {
      const uE = new ZI({
        writeCmd: EE,
        warn: mE,
        followPack: rI(XE, mE)
      });
      return uE.start(), uE
    }

    function rI(EE, mE) {
      return XE => {
        let uE = () => {};
        const OE = EE((EE => {
          uE(), uE = () => {}, null !== EE ? uE = EE.subscribe((EE => {
            XE(function(EE, mE, XE) {
              if ("object" !== typeof EE || null === EE) return null;
              const uE = EE.skyBoxes;
              if ("object" !== typeof uE || null === uE) return null;
              if ("player" === mE) return uE;
              return Object.fromEntries(Object.entries(uE).filter((EE => {
                let [mE, uE] = EE;
                return !! function(EE) {
                  if ("object" !== typeof EE || null === EE) return !1;
                  return "earth" === EE.type || Object.entries(EE).every((EE => {
                    let [mE, XE] = EE;
                    return "type" === mE || ("" === (uE = XE) || null !== function(EE) {
                      var mE, XE, uE;
                      return "string" !== typeof EE ? null : null !== (mE = null === (XE = dI.exec(EE)) || void 0 === XE || null === (uE = XE.groups) || void 0 === uE ? void 0 : uE.base64) && void 0 !== mE ? mE : null
                    }(uE));
                    var uE
                  }))
                }(uE) || (XE(`Ignoring texture pack skybox ${mE}, whose faces are not all data URLs`, null), !1)
              })))
            }(EE.pack, null === EE.gameSource ? "player" : "customGame", mE))
          })) : XE(null)
        }));
        return () => {
          OE(), uE()
        }
      }
    }
    class ZI {
      constructor(EE) {
        var mE, XE, uE;
        this.host = EE, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.KL = !1, this.wait = null !== (mE = EE.wait) && void 0 !== mE ? mE : (EE, mE) => {
          setTimeout(mE, EE)
        }, this.loader = new QI({
          loadImage: null !== (XE = EE.loadImage) && void 0 !== XE ? XE : BI,
          J_: null !== (uE = EE.J_) && void 0 !== uE ? uE : PI.s,
          sendReady: EE => {
            this.queue.push({
              kind: El.Cc.SkyImagesReady,
              payload: EE
            })
          },
          onLoadFailed: (mE, XE, uE) => {
            EE.warn(`sky image set ${mE} (${XE}) didn't load: the last sky stays`, uE)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(oI.b, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((EE => {
          this.write(null !== EE && void 0 !== EE ? EE : {})
        }))
      }
      onEvent(EE) {
        this.loader.onEvent(EE)
      }
      drain() {
        if (0 === this.queue.length) return;
        let EE = 0;
        for (; EE < this.queue.length && this.host.writeCmd(this.queue[EE].kind, 0, this.queue[EE].payload);) EE++;
        EE > 0 && this.queue.splice(0, EE)
      }
      dispose() {
        this.KL = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(EE) {
        if (this.KL) return;
        const mE = wI(EE);
        if (!(this.written && (XE = this.written, uE = mE, XE.payload.length === uE.payload.length && XE.payload.every(((EE, mE) => EE === uE.payload[mE])) && XE.sets.length === uE.sets.length && XE.sets.every(((EE, mE) => {
            const XE = uE.sets[mE];
            return EE.orientation === XE.orientation && EE.urls.length === XE.urls.length && EE.urls.every(((EE, mE) => EE === XE.urls[mE]))
          }))))) {
          var XE, uE;
          for (const EE of mE.leftOut) this.host.warn(EE, null);
          this.written = mE, this.loader.reset(mE.sets), this.queue = this.queue.filter((EE => EE.kind !== El.Cc.SkyImagesReady)), this.queue.push({
            kind: El.Cc.SkyTable,
            payload: mE.payload
          })
        }
      }
    }
    const dI = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var aI = XE(3901),
      tI = XE(5822),
      Ec = XE(5835),
      mc = XE(5883),
      Xc = XE(5901),
      uc = XE(1824);
    class Oc {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, DD.o)(Ql.L, (EE => {
          this.onReply((0, UD.f)(Ql.L, EE), performance.now())
        }))
      }
      onFrame(EE, mE) {
        null === this.id ? this.id = EE : EE !== this.id && (this.id = EE, this.sentMs = document.hidden ? null : mE)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(EE, mE) {
        EE === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(mE - this.sentMs), (0, uc.n)(this.roundTripMs, mE), this.sentMs = null)
      }
      take() {
        const EE = this.roundTripMs;
        return this.roundTripMs = null, EE
      }
      stop() {
        this.stopReplies()
      }
    }
    class pc {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(EE, mE, XE, uE) {
        const OE = EE - this.sampled >>> 0,
          pE = mE - this.timed >>> 0,
          lE = XE - this.frameUs >>> 0,
          UE = this.primed;
        return this.sampled = EE, this.timed = mE, this.frameUs = XE, this.primed = !0, !(!UE || OE > 64 || pE > 64) && (uE && lE <= 1e6 * pE && (this.windowTimed += pE, this.windowUs += lE), uE && OE > 0)
      }
      reset() {}
      snapshotAndReset() {
        const EE = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: EE,
          submitToDoneMs: null
        }
      }
    }
    const lc = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class Uc {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(EE, mE) {
        const XE = Math.min(4096, this.count + mE);
        this.samples.fill(EE, this.count, XE), this.count = XE
      }
      clear() {
        this.count = 0
      }
      take() {
        const EE = this.count;
        if (this.count = 0, EE < 30) return {
          lagP50Ms: null,
          lagP90Ms: null
        };
        const mE = this.samples.subarray(0, EE).sort(),
          XE = XE => mE[Math.min(EE - 1, Math.floor(XE * EE))];
        return {
          lagP50Ms: XE(.5),
          lagP90Ms: XE(.9)
        }
      }
    }
    class Dc {
      constructor() {
        this.held = 0, this.drawn = 0
      }
      add(EE) {
        "held" === EE ? this.held++ : this.drawn++
      }
      clear() {
        this.held = 0, this.drawn = 0
      }
      take() {
        const EE = this.held + this.drawn,
          mE = EE >= 60 ? this.held / EE : null;
        return this.clear(), mE
      }
    }
    class qc {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new Uc, this.frames = new Dc
      }
      onFrame(EE, mE, XE) {
        const uE = EE.headerWord(El.W.Pacing),
          OE = EE.headerWord(El.W.PacingLagUs),
          pE = (uE >>> El.mb.LagsShift) - (this.word >>> El.mb.LagsShift) & El.mb.CountMask,
          lE = pE > 0 ? (OE - this.lagUs >>> 0) / pE / 1e3 : 0,
          UE = this.primed && pE <= 64 && lE <= 6e4;
        this.word = uE, this.lagUs = OE, this.primed = !0, mE && this.atDefault() && (UE && pE > 0 && this.lags.add(lE, pE), "paced" === XE ? this.frames.add("held") : "drawn" === XE && this.frames.add("drawn"))
      }
      onPeekHeld(EE) {
        EE && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & El.mb.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(EE) {
        return EE ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), lc)
      }
    }
    var Cc = XE(38554);
    const Ic = {
      busyness: null,
      tasksPerMin: null,
      keptPerMin: null,
      replacedPerMin: null
    };
    class cc {
      constructor(EE) {
        this.source = EE, this.now = {
          results: 0,
          workerMs: 0,
          II: 0,
          replaced: 0
        }, this.before = {
          results: 0,
          workerMs: 0,
          II: 0,
          replaced: 0
        }, this.beforeMs = -1, this.generated = !1
      }
      snapshot(EE, mE) {
        if (!this.source(this.now)) return this.beforeMs = -1, Ic;
        const {
          now: XE,
          before: uE
        } = this, OE = EE - this.beforeMs, pE = this.beforeMs < 0;
        if (this.before = XE, this.now = uE, this.beforeMs = EE, this.generated ||= XE.results > 0, pE || OE <= 0 || !mE || !this.generated) return Ic;
        const lE = EE => 6e4 * EE / OE,
          UE = (0, Cc.c)(XE.II, uE.II),
          DE = (0, Cc.c)(XE.replaced, uE.replaced),
          qE = UE + DE > 0;
        return {
          busyness: Math.min(1, (0, Cc.c)(XE.workerMs, uE.workerMs) / OE),
          tasksPerMin: lE((0, Cc.c)(XE.results, uE.results)),
          keptPerMin: qE ? lE(UE) : null,
          replacedPerMin: qE ? lE(DE) : null
        }
      }
    }
    var Lc = XE(5849),
      Mc = XE(5815);
    class ec {
      constructor() {
        this.steps = [], this.cancel = null, this.waitingSinceMs = 0, this.onIdle = EE => {
          this.cancel = null;
          const mE = !0 === EE.didTimeout || performance.now() - this.waitingSinceMs >= 500;
          let XE = !1;
          for (; this.steps.length > 0 && (EE.timeRemaining() >= 4 || !XE && mE) && (this.runStep(), XE = !0, (0, HO.e)()););
          XE && (this.waitingSinceMs = performance.now()), this.schedule()
        }
      }
      start(EE) {
        this.drain(), this.steps = EE, this.waitingSinceMs = performance.now(), this.schedule()
      }
      drain() {
        this.unschedule();
        try {
          for (; this.steps.length > 0;) this.runStep()
        } catch (EE) {
          queueMicrotask((() => {
            throw EE
          }))
        }
      }
      runStep() {
        const EE = this.steps,
          mE = EE.shift();
        if (void 0 !== mE) try {
          mE() || this.steps !== EE || EE.unshift(mE)
        } catch (XE) {
          throw this.steps = [], XE
        }
      }
      schedule() {
        if (this.steps.length > 0 && null === this.cancel) {
          let EE = !1;
          const mE = Math.max(1, 500 - (performance.now() - this.waitingSinceMs)),
            XE = (0, HO.g)((mE => {
              EE = !0, this.onIdle(mE)
            }), {
              timeoutMs: mE
            });
          EE || (this.cancel = XE)
        }
      }
      unschedule() {
        var EE;
        null === (EE = this.cancel) || void 0 === EE || EE.call(this), this.cancel = null
      }
    }
    var Ac = XE(1663),
      Pc = XE(2200),
      oc = XE(1048),
      Jc = XE(7839),
      Tc = XE(43889);
    const yc = {
      webgpu: "webgpu",
      webgl: "webgl2",
      webgl1: "webgl1"
    };
    class bc {
      constructor(EE) {
        this.deps = EE, this.hiddenAtMs = -1, this.hiddenFromStart = void 0, this.menuSeen = !1, this.sent = 0, this.show = null, this.shows = 0, this.hiddenAtMs = EE.startedHiddenAtMs, this.hiddenFromStart = EE.startedHiddenAtMs >= 0
      }
      visibilityChanged(EE, mE) {
        if (EE) return this.end(mE, !0), this.hiddenAtMs = mE, void(this.hiddenFromStart = !1);
        if (this.hiddenAtMs < 0) return;
        const XE = mE - this.hiddenAtMs,
          uE = this.hiddenFromStart,
          OE = uE ? Tc.h : this.deps.hideCauses.causeAt(this.hiddenAtMs);
        this.hiddenAtMs = -1, this.hiddenFromStart = !1, this.shows = Math.min(this.shows + 1, 5), this.deps.hideCauses.shown(mE);
        const pE = this.deps.menuOpen(),
          lE = pE && !this.menuSeen;
        this.menuSeen ||= pE, !this.deps.sampled || XE < 1e3 || this.sent >= 5 || (this.show = {
          showMs: mE,
          hiddenMs: XE,
          showIndex: this.shows,
          hideCause: OE,
          startedHidden: uE,
          menuOpen: pE,
          firstMenuShow: lE,
          inGame: this.deps.inGame(),
          lossesAtShow: this.deps.renderLosses(),
          longFrames: this.deps.longFrames(),
          firstRafMs: -1,
          lastRafMs: -1,
          firstGapMs: -1,
          longestGapMs: -1,
          coreRenderUs: -1,
          frameSkipped: !1
        })
      }
      animationFrame(EE) {
        this.deps.sampled && !this.menuSeen && (this.menuSeen = this.deps.menuOpen());
        const mE = this.show;
        if (null !== mE) {
          if (mE.firstRafMs < 0) mE.firstRafMs = EE;
          else {
            const XE = EE - mE.lastRafMs;
            mE.firstGapMs < 0 && (mE.firstGapMs = XE), mE.longestGapMs = Math.max(mE.longestGapMs, XE)
          }
          mE.lastRafMs = EE, EE - mE.showMs >= 2e3 && this.end(EE, !1)
        }
      }
      frameRan(EE, mE) {
        const XE = this.show;
        null !== XE && ("skipped" === mE ? XE.frameSkipped = !0 : (0, Jc.d)(mE) && XE.coreRenderUs < 0 && (XE.coreRenderUs = EE.headerWord(El.W.RenderUs)))
      }
      stop() {
        var EE, mE;
        null === (EE = this.show) || void 0 === EE || null === (mE = EE.longFrames) || void 0 === mE || mE.stop(), this.show = null, this.deps.hideCauses.stop()
      }
      end(EE, mE) {
        const XE = this.show;
        if (null === XE) return;
        this.show = null, this.sent++;
        const uE = {
          hidden_ms: Math.round(XE.hiddenMs),
          window_ms: Math.round(EE - XE.showMs),
          show_index: XE.showIndex
        };
        Number.isNaN(XE.hideCause.blurToHideMs) || (uE.blur_to_hide_ms = Math.round(XE.hideCause.blurToHideMs)), Number.isNaN(XE.hideCause.lockLossToHideMs) || (uE.lock_loss_to_hide_ms = Math.round(XE.hideCause.lockLossToHideMs)), XE.firstRafMs >= 0 && (uE.show_to_first_raf_ms = Math.round(Math.max(0, XE.firstRafMs - XE.showMs))), XE.firstGapMs >= 0 && (uE.first_gap_ms = Math.round(XE.firstGapMs), uE.longest_gap_2s_ms = Math.round(XE.longestGapMs)), null !== XE.longFrames && (uE.loaf_blocking_2s_ms = Math.round(XE.longFrames.blockingBetween(XE.showMs, Math.min(EE, XE.showMs + 2e3))), XE.longFrames.stop()), XE.coreRenderUs >= 0 && (uE.core_render_us = XE.coreRenderUs), this.deps.send({
          values: uE,
          context: {
            client: "wasm",
            renderer: yc[this.deps.backend],
            device_lost: String(this.deps.renderLosses() !== XE.lossesAtShow),
            frame_skipped: String(XE.frameSkipped),
            menu_open_at_show: String(XE.menuOpen),
            first_menu_show_this_page: String(XE.firstMenuShow),
            in_game: String(XE.inGame),
            rehid: String(mE),
            started_hidden: String(XE.startedHidden),
            hide_reason: XE.hideCause.reason
          }
        })
      }
    }

    function Hc() {
      var EE, mE;
      if ("undefined" === typeof PerformanceObserver || null === (EE = null === (mE = PerformanceObserver.supportedEntryTypes) || void 0 === mE ? void 0 : mE.includes("long-animation-frame")) || void 0 === EE || !EE) return null;
      const XE = [],
        uE = EE => {
          XE.push(...EE)
        },
        OE = new PerformanceObserver((EE => {
          uE(EE.getEntries())
        }));
      return OE.observe({
        type: "long-animation-frame"
      }), {
        blockingBetween(EE, mE) {
          uE(OE.takeRecords());
          let pE = 0;
          for (const uE of XE) uE.startTime + uE.duration > EE && uE.startTime < mE && (pE += uE.blockingDuration);
          return pE
        },
        stop() {
          OE.disconnect()
        }
      }
    }
    var hc = XE(38740),
      jc = XE(43713),
      zc = XE(5840),
      Qc = XE(5866),
      Sc = XE(3893),
      ic = XE(835),
      sc = XE(930),
      Rc = XE(974),
      Bc = XE(981),
      fc = XE(5856),
      Kc = XE(6088),
      gc = XE(799),
      Wc = XE(5744),
      xc = XE(6082),
      Nc = XE(5726),
      Fc = XE(5893),
      wc = XE(41515),
      Gc = XE(41450),
      vc = XE(38731);
    const nc = {
      none: !0,
      compatibility_mode: !0,
      not_requested: !1,
      webgl_holdback: !1,
      off_after_loss: !1,
      old_intel_driver: !1,
      old_intel_selftest: !0,
      intel_gen9: !1,
      gpu_class_webgl: !1,
      gpu_wasm_arm: !1,
      safari_26: !1,
      safari_27: !1,
      ios_27: !1,
      few_wasm_memories: !1,
      firefox_148: !1,
      win_old_chromium: !1,
      no_webgpu_api: !1,
      no_adapter: !0,
      compatibility_held: !0,
      software_adapter: !0,
      adapter_error: !0,
      load_failed: !0,
      start_no_adapter: !0,
      device_failed: !0,
      start_failed: !0,
      _unloaded: null
    };
    class Vc {
      constructor(EE) {
        this.update = EE, this.data = {}, this.fields = (Yc ??= (0, Sc.f)(), Yc), this.next = 0, this.deviceLabels = void 0, this.deviceLabels = (0, fc.g)({
          refreshHz: EE.frame.refreshHz,
          msaa: EE.shell.msaa(),
          autoMsaaOff: (0, vc.c)()
        })
      }
      step(EE) {
        const mE = Math.min(this.fields.length, this.next + EE);
        for (; this.next < mE; this.next++) {
          const EE = this.fields[this.next].name;
          this.data[EE] = kc(EE, this.update, this.deviceLabels)
        }
        return this.next === this.fields.length
      }
    }
    let Yc = null;

    function kc(EE, mE, XE) {
      var uE, OE, pE, lE, UE;
      const {
        shell: DE,
        frame: qE,
        pacing: CE,
        fps: IE,
        initialFps: cE,
        lightFailures: LE,
        colyseusPing: ME,
        page: eE,
        spotDrawn: AE,
        worn: PE,
        worldgen: oE
      } = mE, {
        canvas: JE
      } = DE;
      let TE;
      if ((0, ic.Rb)(EE)) TE = (0, mc.e)(EE);
      else if ((0, mc.j)(EE)) TE = eE[EE];
      else if ((0, fc.i)(EE)) TE = XE[EE];
      else switch (EE) {
        case "fps":
          TE = IE;
          break;
        case "Al":
          TE = cE;
          break;
        case "yl":
          TE = (0, gI.y)((0, jc.f)().n);
          break;
        case "bl":
          TE = Math.max(JE.width, JE.height);
          break;
        case "Hl":
          TE = Math.min(JE.width, JE.height);
          break;
        case "hl":
          TE = navigator.hardwareConcurrency || null;
          break;
        case "jl":
          TE = (0, MD.getWebGpuSupported)();
          break;
        case "zl":
          TE = null === DE.fallbackReason ? null : nc[DE.fallbackReason];
          break;
        case "Ql":
          TE = qE.cpuFrameMs;
          break;
        case "Sl":
          TE = qE.refreshHz;
          break;
        case "il":
          TE = qE.cpuBottleneck;
          break;
        case "sl":
          TE = qE.frameIntervalCv;
          break;
        case "Rl":
          TE = qE.frameMs;
          break;
        case "Bl":
          TE = qE.tickMs;
          break;
        case "Nl":
          TE = qE.mainBusyShare;
          break;
        case "Fl":
          TE = qE.mainProbeDelayMs;
          break;
        case "fl":
          TE = qE.longAnimationFramesPerMin;
          break;
        case "Kl":
          TE = qE.longAnimationFrameTimeShare;
          break;
        case "gl":
          TE = qE.longAnimationFrameScriptShare;
          break;
        case "Wl":
          TE = qE.framesOver50msPerMin;
          break;
        case "xl":
          TE = qE.framesOver100msPerMin;
          break;
        case "wl":
          TE = qE.gpuPassMs;
          break;
        case "Gl":
          TE = qE.gpuSubmitToDoneMs;
          break;
        case "vl":
          TE = CE.lagP50Ms;
          break;
        case "nl":
          TE = CE.lagP90Ms;
          break;
        case "Vl":
          TE = CE.heldShare;
          break;
        case "OU":
          TE = (0, aI.i)(LE);
          break;
        case "Tl":
          TE = ME;
          break;
        case "Yl":
        case "kl":
        case "rl":
        case "Zl":
        case "dl":
        case "al":
        case "tl":
        case "EU":
        case "mU":
        case "XU":
        case "uU":
        case "qU":
        case "CU":
          TE = null;
          break;
        case "pU":
          TE = oE.busyness;
          break;
        case "lU":
          TE = oE.tasksPerMin;
          break;
        case "UU":
          TE = oE.keptPerMin;
          break;
        case "DU":
          TE = oE.replacedPerMin;
          break;
        case "IU":
          TE = PE.wearers;
          break;
        case "iU":
          TE = (0, MD.getPlatformType)();
          break;
        case "sU":
          TE = (0, MD.getGpuVendor)();
          break;
        case "RU":
          TE = wc.e[DE.backend];
          break;
        case "BU":
          TE = (0, gc.d)();
          break;
        case "fU":
          TE = (0, MD.getOperatingSystem)();
          break;
        case "KU":
          TE = (0, MD.getTrafficSource)();
          break;
        case "gU":
          TE = null !== (uE = Gu.e.get("gameEntrySource")) && void 0 !== uE ? uE : sc.k;
          break;
        case "WU":
          TE = null !== (OE = qE.frameLimiter) && void 0 !== OE ? OE : sc.k;
          break;
        case "xU":
          TE = (0, Rc.j)();
          break;
        case "NU":
          TE = null !== (pE = (0, Bc.f)()) && void 0 !== pE ? pE : sc.k;
          break;
        case "FU":
          TE = (0, Rc.c)(JE.width, JE.height);
          break;
        case "wU":
          TE = (0, Sc.j)(-(new Date).getTimezoneOffset());
          break;
        case "ZU":
          TE = null !== (lE = DE.fallbackReason) && void 0 !== lE ? lE : sc.k;
          break;
        case "tU":
          TE = "ready";
          break;
        case "ED":
          TE = (0, MD.getSoftwareRenderer)();
          break;
        case "vU":
          TE = (0, Wc.d)();
          break;
        case "nU":
          TE = (0, xc.c)().replayState;
          break;
        case "VU":
          TE = (0, xc.c)().replaySelection;
          break;
        case "YU":
          TE = null !== DE.shaderPackReach() ? "true" : "false";
          break;
        case "kU":
          TE = Nc.shaderPackPage.presetLabel(null !== DE.shaderPackReach());
          break;
        case "rU": {
          const EE = DE.shaderPackImpl();
          TE = null === EE ? "none" : (0, Gc.j)(EE, AE);
          break
        }
        case "mD":
          TE = null !== (UE = DE.shaderPackReach()) && void 0 !== UE && UE.sceneDepth ? "true" : "false";
          break;
        case "XD": {
          const EE = DE.shaderPackReach();
          TE = null !== EE && void 0 !== EE && EE.sunShadow ? "all" : null !== EE && void 0 !== EE && EE.airShadow ? "air" : "none";
          break
        }
        case "uD":
          TE = (0, Fc.e)();
          break;
        case "OD":
          TE = oc.H;
          break;
        case "cD":
          TE = (0, mc.m)();
          break;
        case "LD":
          TE = Kc.d;
          break;
        case "MD":
          TE = PE.shownBand;
          break;
        case "eD":
          TE = PE.nearBand;
          break;
        case "GU": {
          const EE = DE.Kx();
          TE = null === EE ? sc.k : String(EE);
          break
        }
        case "dU":
        case "aU":
          TE = sc.k;
          break;
        default:
          throw new Error(`Unhandled field name: ${EE}`)
      }
      if (void 0 === TE) throw new Error(`Metric ${EE} has no value`);
      return TE
    }

    function rc(EE) {
      return new Zc(EE)
    }
    class Zc {
      constructor(EE) {
        this.shell = EE, this.tracker = new Ec.d, this.gpu = new pc, this.pacing = new qc, this.worldgen = void 0, this.flushTimer = void 0, this.sending = new ec, this.firstFlushPoll = null, this.inGameAtLastFlush = !1, this.ranSinceFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.spotFramesAtLastFlush = null, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new Oc, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new Lc.c(this.tracker, ((EE, mE, XE, uE) => {
          this.shell.mainStalled(EE, mE, XE, uE)
        }), (EE => this.shell.kN(EE))), this.showFrames = void 0, this.pollFirstFlush = () => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0), this.stopFirstFlushPoll())
        }, this.onVisibility = EE => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now()), this.showFrames.visibilityChanged(document.hidden, EE.timeStamp), document.hidden && (this.ranSinceFlush = !1, this.sending.drain(), this.shell.sendWrittenCmds())
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, this.onPageHide = () => {
          this.sending.drain()
        }, this.showFrames = function(EE) {
          const mE = Ac.thisPageLoadSampled;
          let XE = 0;
          mE && "webgpu" !== EE.backend && EE.canvas.addEventListener("webglcontextlost", (() => {
            XE++
          }));
          const uE = new Tc.e,
            OE = new bc({
              sampled: mE,
              backend: EE.backend,
              menuOpen: Pc.v,
              inGame: () => EE.inGame(),
              renderLosses: () => XE + oc.L.inPage(),
              startedHiddenAtMs: document.hidden ? performance.now() : -1,
              longFrames: Hc,
              hideCauses: uE,
              send: EE => {
                let {
                  values: mE,
                  context: XE
                } = EE;
                (0, Ac.logClientMeasurement)("tab_show_frames", mE, XE)
              }
            });
          return mE && uE.listen(), OE
        }(EE), this.worldgen = new cc(EE.readWorldgenCounts), (0, hc.d)(EE.backend, EE.canvas, EE.adapterVendor), this.tracker.start((() => !EE.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), window.addEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), (0, zc.d)("wasm", (() => {
          const {
            n: mE,
            sampleCount: XE
          } = (0, jc.f)();
          return `${EE.backend}, quality steps aim at up to ${Qc.b.target.maxFps} fps, pixel n ${mE}, msaa ${XE}`
        }), (mE => {
          mE.setLoadCounts(EE.readLoadCounts), this.frameDebug = mE
        })), this.flushTimer = setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), this.armFirstFlushPoll()
      }
      animationFrame(EE) {
        var mE;
        this.mainStall.animationFrame(), this.showFrames.animationFrame(EE), this.tracker.onAnimationFrame(EE), null === (mE = this.frameDebug) || void 0 === mE || mE.animationFrame()
      }
      sendsWent(EE, mE, XE) {
        this.ping.onFrame(EE.headerWord(El.W.PingSent), mE), this.sendsStartMs = mE, this.sendsEndMs = XE
      }
      frameRan(EE, mE, XE, uE) {
        var OE;
        this.ping.onFrame(EE.headerWord(El.W.PingSent), XE);
        const pE = this.tracker;
        this.pacing.onFrame(EE, pE.isSampling(), uE);
        const lE = EE.headerWord(El.W.TickUs) / 1e3 + (0, Cl.K)();
        var UE;
        (pE.Ry(lE), this.showFrames.frameRan(EE, uE), null === (OE = this.frameDebug) || void 0 === OE || OE.wasmFrame(EE, mE, XE, uE, pE.isSampling(), lE), null !== this.game) && (null === (UE = this.frameDebug) || void 0 === UE || UE.inGame());
        const DE = this.sendsStartMs >= mE ? this.sendsEndMs - this.sendsStartMs : 0,
          qE = Math.max(0, XE - mE - lE - DE);
        if ("drawn" !== uE) return void("paced" === uE ? (this.pacedCpuMs += qE, this.mainStall.paced()) : "skipped" === uE && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(mE), pE.onFrameStart(mE);
        this.gpu.onFrame(EE.headerWord(El.W.GpuSampled), EE.headerWord(El.W.GpuTimed), EE.headerWord(El.W.GpuFrameUs), pE.isSampling()) && pE.onGpuSampleStarted(), pE.onFrameCpu(qE + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(mE)
      }
      framePaced() {
        var EE;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (EE = this.frameDebug) || void 0 === EE || EE.wasmPeekPaced(this.tracker.isSampling())
      }
      joinedGameChanging() {
        this.shell.canSend() && this.sending.drain(), this.armFirstFlushPoll()
      }
      stop() {
        clearInterval(this.flushTimer), this.stopFirstFlushPoll(), this.sending.drain(), document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), window.removeEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), this.mainStall.stop(), this.showFrames.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const EE = this.shell.joinedGame();
        if (EE !== this.game) {
          const XE = null === this.game;
          var mE;
          if (this.game = EE, null !== EE) null === (mE = this.frameDebug) || void 0 === mE || mE.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.armFirstFlushPoll(), this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, XE ? this.mainStall.newGame() : this.mainStall.reset()
        }
        return null !== EE
      }
      armFirstFlushPoll() {
        this.firstFlushPoll ??= setInterval(this.pollFirstFlush, 250)
      }
      stopFirstFlushPoll() {
        null !== this.firstFlushPoll && (clearInterval(this.firstFlushPoll), this.firstFlushPoll = null)
      }
      countFpsFrame(EE) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = EE
        }
        this.fpsFrames++;
        const mE = EE - this.fpsSpanStartMs;
        if (!(mE < Xc.d)) {
          if (!document.hidden) {
            const XE = 1e3 * this.fpsFrames / mE;
            this.firstSpanFps ??= XE, this.initialFps = this.firstSpanFps, this.fpsOverTime = XE, (0, uc.j)(XE, EE)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = EE
        }
      }
      flush() {
        this.sending.drain();
        const EE = this.followGame(),
          {
            cpuFrameMs: mE,
            refreshHz: XE,
            cpuBottleneck: uE,
            frameIntervalCv: OE,
            ...pE
          } = this.tracker.snapshotAndReset(),
          lE = this.shell.inGame(),
          UE = lE && this.inGameAtLastFlush,
          DE = UE ? pE : (0, tI.f)(pE),
          qE = this.pacing.snapshotAndReset(UE),
          CE = (0, Mc.h)();
        this.inGameAtLastFlush = lE;
        const IE = this.shell.canSend(),
          cE = this.worldgen.snapshot(performance.now(), this.ranSinceFlush && IE);
        this.ranSinceFlush = !document.hidden && IE, this.pendingLightFailures += this.shell.takeFailedMeshJobs();
        const LE = this.shell.shaderPackSpotFrames(),
          ME = this.spotFramesAtLastFlush,
          eE = null !== LE && null !== ME && LE !== ME && LE > 0;
        if (this.spotFramesAtLastFlush = LE, !EE || !IE) return;
        const AE = performance.now(),
          PE = (0, mc.v)((0, mc.u)(AE), this.unsentPage),
          JE = new Vc({
            shell: this.shell,
            frame: {
              cpuFrameMs: mE,
              refreshHz: XE,
              cpuBottleneck: uE,
              frameIntervalCv: OE,
              ...DE
            },
            pacing: qE,
            fps: this.fpsOverTime,
            initialFps: this.initialFps,
            lightFailures: this.pendingLightFailures,
            colyseusPing: this.ping.take(),
            page: PE,
            spotDrawn: eE,
            worn: CE,
            worldgen: cE
          }),
          TE = this.game;
        let yE = null,
          bE = !1;
        this.sending.start([() => JE.step(40), () => (yE = function(EE) {
          const mE = (0, jX.f)((0, tO.h)(EE)),
            XE = new Uint8Array(oE.be.BYTES + mE.length);
          return new DataView(XE.buffer).setUint16(0, tO.d.AnalyticsUpdate, !0), XE.set(mE, oE.be.BYTES), XE
        }(JE.data), !0), () => (bE = null !== yE && this.send(TE, PE, yE), !0), () => (bE && (0, mc.q)(JE.data, "wasm", AE), !0)]), document.hidden && this.sending.drain()
      }
      send(EE, mE, XE) {
        return this.shell.joinedGame() === EE && this.shell.canSend() ? function(EE, mE, XE) {
          return (0, dO.c)(), EE(oE.i.Send, mE, XE)
        }(this.shell.writeCmd, AE.Ed, XE) ? (this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, aI.h), !0) : (this.unsentPage = mE, 0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"), !1) : (this.unsentPage = mE, !1)
      }
    }
    var dc = XE(69),
      ac = XE(1912),
      tc = XE(1943),
      EL = XE(1263),
      mL = XE(848),
      XL = XE(41912),
      uL = XE(7710);
    const OL = new Set(["forward", "backward", "left", "right"].flatMap((EE => dc.h[EE]))),
      pL = new Set(["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"]);
    class lL {
      constructor(EE) {
        this.deps = EE, this.held = new Set, this.keys = new Set, this.since = null, this.maxSpeed = 0, this.padInHold = !1, this.padHolds = 0, this.stillHolds = 0, this.reported = !1
      }
      get timing() {
        return null !== this.since
      }
      get done() {
        return this.reported
      }
      keyDown(EE, mE, XE) {
        const uE = UL(EE, mE);
        !this.reported && null !== uE && this.deps.inTouchLayout() && (this.held.add(uE), this.keys.add(`${EE||"none"}/${mE}`), this.since ??= XE)
      }
      keyUp(EE, mE) {
        const XE = UL(EE, mE);
        null !== XE && this.held.delete(XE), 0 === this.held.size && this.endHold()
      }
      releaseAll() {
        this.held.clear(), this.endHold()
      }
      endHold() {
        this.since = null, this.maxSpeed = 0, this.padInHold = !1
      }
      sample(EE) {
        if (this.reported || null === this.since) return;
        const mE = this.deps.inTouchLayout() && !this.deps.joystickPushed() ? this.deps.speed() : null;
        if (null === mE) return void this.releaseAll();
        if (EE - this.since >= 500 && (this.maxSpeed = Math.max(this.maxSpeed, mE)), this.padInHold ||= this.deps.padActive(), EE - this.since < 1500) return;
        const XE = this.maxSpeed > .5;
        this.padInHold && this.padHolds++, XE || this.stillHolds++, (XE || this.stillHolds >= 3) && (this.reported = !0, this.deps.AI({
          moved: XE,
          keys: [...this.keys].join(","),
          holds: this.stillHolds + (XE ? 1 : 0),
          maxSpeed: this.maxSpeed,
          padHolds: this.padHolds
        })), this.releaseAll()
      }
    }

    function UL(EE, mE) {
      if ("" !== EE) return OL.has(EE) ? EE : null;
      const XE = mE.toLowerCase();
      return pL.has(XE) ? XE : null
    }

    function DL() {
      const EE = [..."function" === typeof navigator.getGamepads ? navigator.getGamepads() : []].flatMap((EE => EE ? [EE.id.slice(0, 60)] : []));
      return EE.length > 0 ? EE.join(" | ") : "none"
    }

    function qL(EE) {
      const mE = EE.moved ? "touch layout walk keys moved" : "touch layout walk keys still";
      (0, Ac.logClientLineFromEveryPage)(mE, {
        ...(0, EL.b)(),
        client: "wasm",
        keys: EE.keys.slice(0, 120),
        holds: String(EE.holds),
        max_speed: EE.maxSpeed.toFixed(2),
        active_device: Gu.e.get("activeInputDevice"),
        pads: DL().slice(0, 160),
        pad_holds: String(EE.padHolds),
        focused: String(document.hasFocus()),
        site: mL.siteUsed,
        mobile: String((0, MD.isMobile)()),
        BU: (0, gc.d)(),
        android: String((0, tc.b)(navigator.userAgent, navigator.platform)),
        android_webview: String((0, tc.h)(navigator.userAgent))
      })
    }

    function CL(EE) {
      const mE = new lL({
        speed: () => function(EE) {
          if (null === EE || void 0 === EE || !EE.isCoreRunning || !EE.localPlayerAlive()) return null;
          const mE = EE.api.apiView;
          return Math.hypot(oE.s.localVel(mE, 0, 0), oE.s.localVel(mE, 0, 2))
        }(EE()),
        inTouchLayout: () => Gu.e.get("isTouchScreen") && "inGame" === Gu.e.get("gameState") && !(0, Pc.v)(),
        joystickPushed: XL.f,
        padActive: ac.k,
        AI: qL
      });
      let XE = 0;
      const uE = () => {
          window.clearInterval(XE), XE = 0
        },
        OE = EE => {
          EE.repeat || (0, uL.f)(EE.target) || (mE.keyDown(EE.code, EE.key, performance.now()), mE.timing && 0 === XE && (XE = window.setInterval((() => {
            mE.sample(performance.now()), mE.done ? UE() : mE.timing || uE()
          }), 100)))
        },
        pE = EE => {
          mE.keyUp(EE.code, EE.key)
        },
        lE = () => {
          mE.releaseAll()
        };
      window.addEventListener("keydown", OE, {
        capture: !0,
        passive: !0
      }), window.addEventListener("keyup", pE, {
        capture: !0,
        passive: !0
      }), window.addEventListener("blur", lE);
      const UE = () => {
        uE(), window.removeEventListener("keydown", OE, {
          capture: !0
        }), window.removeEventListener("keyup", pE, {
          capture: !0
        }), window.removeEventListener("blur", lE)
      };
      return UE
    }
    var IL = XE(9731);
    const cL = (0, Xu.j)("Noticeboard"),
      LL = (0, Xu.j)("Standing Noticeboard|meta|rot4|lrud");

    function ML(EE) {
      return cL <= EE && EE <= LL
    }
    const eL = new Uint8Array(LL - cL + 1);
    for (let kL = cL; kL <= LL; kL++) eL[kL - cL] = (0, IL.p)(Xu.f[kL].meta.metaStr);
    const AL = 64,
      PL = AL * AL,
      [oL, JL, TL, yL] = [0, 1, 2, 3];

    function bL(EE) {
      var mE, XE;
      return "string" === typeof(null === EE || void 0 === EE || null === (mE = EE.persisted) || void 0 === mE || null === (XE = mE.shared) || void 0 === XE ? void 0 : XE.text)
    }

    function HL(EE, mE) {
      let [XE, , uE] = mE;
      const [OE, , pE] = IL.v[EE][JL];
      return XE * OE + uE * pE
    }

    function hL(EE, mE, XE) {
      return XE[1] - mE[1] || HL(EE, mE) - HL(EE, XE)
    }

    function jL(EE, mE, XE, uE, OE) {
      var pE;
      let lE = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : EE(mE[0], mE[1], mE[2]);
      if (!(eL[lE - cL] & 1 << XE)) return null;
      const [UE, DE, qE] = IL.v[OE][XE], CE = [mE[0] + UE, mE[1] + DE, mE[2] + qE], IE = EE(CE[0], CE[1], CE[2]), cE = null === (pE = Xu.f[IE]) || void 0 === pE ? void 0 : pE.meta;
      return (null === cE || void 0 === cE ? void 0 : cE.rootId) === uE && cE.rot === OE && eL[IE - cL] & 1 << (1 ^ XE) ? CE : null
    }

    function zL(EE, mE, XE, uE) {
      const OE = EE(mE, XE, uE);
      if (!ML(OE)) return null;
      const {
        rootId: pE,
        rot: lE
      } = Xu.f[OE].meta, UE = (mE, XE) => {
        let uE = mE,
          OE = 1;
        for (let UE = jL(EE, uE, XE, pE, lE); UE && OE < AL; UE = jL(EE, uE, XE, pE, lE)) uE = UE, OE++;
        return {
          end: uE,
          cells: OE
        }
      }, DE = UE(UE([mE, XE, uE], oL).end, TL).end, qE = UE(DE, JL).cells, [CE, , IE] = IL.v[lE][JL];
      let cE = 1;
      EE: for (; cE < AL; cE++)
        for (let mE = 0; mE < qE; mE++)
          if (!jL(EE, [DE[0] + CE * mE, DE[1] - cE + 1, DE[2] + IE * mE], yL, pE, lE)) break EE;
      return {
        anchor: DE,
        rootId: pE,
        rot: lE,
        width: qE,
        height: cE
      }
    }

    function QL(EE, mE) {
      for (const XE of function(EE) {
          let {
            anchor: mE,
            rot: XE,
            width: uE,
            height: OE
          } = EE;
          const [pE, , lE] = IL.v[XE][JL], UE = [];
          for (let DE = 0; DE < OE; DE++)
            for (let EE = 0; EE < uE; EE++) UE.push([mE[0] + pE * EE, mE[1] - DE, mE[2] + lE * EE]);
          return UE
        }(EE))
        if (bL(mE(XE[0], XE[1], XE[2]))) return XE;
      return null
    }

    function SL(EE, mE, XE, uE, OE) {
      const pE = EE(XE, uE, OE);
      if (!ML(pE)) return null;
      const {
        rootId: lE,
        rot: UE
      } = Xu.f[pE].meta, DE = [
        [XE, uE, OE]
      ], qE = new Set([DE[0].join()]);
      let CE = DE[0],
        IE = null;
      for (let cE = 0; cE < DE.length; cE++) {
        const XE = DE[cE];
        if (hL(UE, XE, CE) < 0 && (CE = XE), bL(mE(XE[0], XE[1], XE[2]))) {
          const mE = zL(EE, XE[0], XE[1], XE[2]);
          (!IE || hL(UE, mE.anchor, IE.anchor) < 0) && (IE = mE)
        }
        for (let mE = 0; mE < 4 && DE.length < PL; mE++) {
          const uE = jL(EE, XE, mE, lE, UE);
          uE && !qE.has(uE.join()) && (qE.add(uE.join()), DE.push(uE))
        }
      }
      return IE ??= zL(EE, CE[0], CE[1], CE[2]), {
        cells: DE,
        topLeft: CE,
        rect: IE,
        textCell: QL(IE, mE)
      }
    }

    function iL(EE, mE, XE) {
      const uE = new Map;
      return function(EE, mE, XE) {
        var uE, OE, pE, lE, UE, DE, qE;
        const CE = SL(EE, mE, XE[0], XE[1], XE[2]),
          IE = CE ? null !== (uE = CE.textCell) && void 0 !== uE ? uE : CE.rect.anchor : XE,
          cE = mE(IE[0], IE[1], IE[2]);
        return {
          pos: [XE[0], XE[1], XE[2]],
          noticeboardSpan: CE && {
            width: CE.rect.width,
            height: CE.rect.height
          },
          text: null !== (OE = null === cE || void 0 === cE || null === (pE = cE.persisted) || void 0 === pE || null === (lE = pE.shared) || void 0 === lE ? void 0 : lE.text) && void 0 !== OE ? OE : "",
          textSize: null !== (UE = null === cE || void 0 === cE || null === (DE = cE.persisted) || void 0 === DE || null === (qE = DE.shared) || void 0 === qE ? void 0 : qE.textSize) && void 0 !== UE ? UE : null
        }
      }(((EE, XE, uE) => mE.TD(EE, XE, uE)), ((mE, XE, OE) => {
        const pE = `${mE},${XE},${OE}`;
        return uE.has(pE) || uE.set(pE, (0, wO.d)(EE, mE, XE, OE)), uE.get(pE)
      }), XE)
    }

    function sL(EE) {
      if (EE === yU.d) return 0;
      const mE = (0, jU.c)(EE);
      if (void 0 !== mE && mE <= ql.MAX_BLOCK_ID) return mE;
      const XE = (0, jU.c)(EE.split("|")[0]);
      if (void 0 !== XE && XE <= ql.MAX_BLOCK_ID && (0, ql.rootMetaDescOf)(XE) === EE) return XE;
      throw new Error(`Invalid block name. You sent ${EE}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
    var RL = XE(43704);

    function BL(EE) {
      const mE = null !== EE && 0 !== (oE.s.playerFlags(EE.api.apiView, 0) & oE.Qd.CursorAim);
      mE !== (0, RL.o)() && (0, RL.I)(mE, null !== EE)
    }

    function fL(EE) {
      return (0, zl.e)(Ql.H, EE)
    }
    var KL = XE(43906);
    const gL = new class {
      constructor(EE) {
        this.importGame = EE, this.loads = new Map, this.loaded = new Map
      }
      load(EE) {
        const mE = (0, lE.Ab)(EE);
        if (!UE.has(mE)) return Promise.resolve(void 0);
        let XE = this.loads.get(mE);
        return XE || (XE = this.importGame(mE).then((EE => {
          const XE = EE.default;
          if ("function" !== typeof XE) throw new Error(`${mE}'s client code has no default-exported factory`);
          return this.loaded.set(mE, XE), XE
        })).catch((EE => {
          throw this.loads.delete(mE), EE
        })), this.loads.set(mE, XE)), XE
      }
      loadedFactory(EE) {
        const mE = (0, lE.Ab)(EE);
        if (!UE.has(mE)) return;
        const XE = this.loaded.get(mE);
        if (!XE) throw new Error(`${mE}'s client code started before it loaded`);
        return XE
      }
    }((EE => XE(53612)(`./${EE}/${EE}Client`)));
    let WL = null,
      xL = null;
    async function NL(EE) {
      WL ??= Promise.all([XE.e(125), XE.e(36)]).then((() => XE(64386))).then((EE => {
        xL = EE.createDefaultClientPlugins
      }), (EE => {
        throw WL = null, EE
      })), await Promise.all([gL.load(EE), WL])
    }

    function FL(EE) {
      EE.load(new xO(qU, new cU, void 0, OU.f))
    }
    let wL = !1;
    const GL = new WeakMap;

    function vL(EE) {
      try {
        EE()
      } catch (mE) {
        console.error("[bloxd-wasm-client] a session-end step failed", mE)
      }
    }

    function nL(EE, mE) {
      ! function() {
        var EE, mE;
        lU.Howler.volume();
        const XE = lU.Howler;
        null === (EE = XE._autoResume) || void 0 === EE || EE.call(XE), null === (mE = XE._autoSuspend) || void 0 === mE || mE.call(XE)
      }();
      const XE = new hE(mE.core, mE.memory, mE.audio);
      let lE;
      try {
        lE = new fU(XE, mE.options)
      } catch (LE) {
        return EE.crash(gU.v, LE), null
      }(0, CE.g)(KU(XE, lE));
      const UE = new MI({
        running: EE,
        api: XE,
        core: mE.core,
        memory: mE.memory,
        staleOr: mE.staleOr,
        reportFault: mE.reportReplayFault,
        options: mE.options,
        sessionInfo: mE.sessionInfo,
        replayShaderPack: mE.replayShaderPack
      });
      (0, Cl.C)();
      const cE = new kl({
        api: XE,
        tables: lE,
        sessionInfo: mE.sessionInfo,
        gameFactory: EE => gL.loadedFactory(EE),
        defaultPlugins: (EE, mE, XE, uE) => {
          if (null === xL) throw new Error("The default plugins started before they loaded");
          return xL(EE, mE, XE, uE)
        },
        serverOptions: mE.options,
        onNetEvent: EE => {
          UE.netEvent(EE), mE.onNetEvent(EE)
        },
        playSound: (EE, XE, uE, OE, pE, lE, UE) => mE.audio.playGame(EE, XE, uE, OE, pE, lE, UE),
        preloadSounds: EE => {
          mE.audio.preload(iO(EE))
        },
        onSessionEnd: () => {
          vL(pE.n), vL(JU), vL((() => {
            OE.f.closeDialog()
          })), vL((() => {
            mE.audio.endSession()
          }))
        },
        beforeWrite: mE.beforeWrite,
        beforeOp: mE.beforeOp,
        cameraScreen: oU,
        showCameraFacing: TU,
        reportCameraFault: mE.reportCameraFault,
        onEventOverflow: mE.onEventOverflow,
        screenBandY: qE.m,
        replayEntities: UE.entityHooks,
        hasPackModel: mE.hasPackModel,
        connectionSuspended: mE.connectionSuspended,
        batchUpdates: EE => {
          (0, uE.unstable_batchedUpdates)(EE)
        }
      });
      return cE.attach(EE), GL.set(cE, UE), al(cE.items, mE.audio), mE.audio.preload(iO(uU)),
        function(EE) {
          EE.setClientFreeCameraGrant("isDev", !1);
          const mE = mE => {
            EE.setClientFreeCameraGrant("hasDeveloperRank", mE.playerHasRank("developer"))
          };
          YL.set(EE, (0, DE.q)("userContextUpdated", mE))
        }(cE), wL || (wL = !0, (0, DE.q)("appManagerUpdated|menuStack", (EE => {
          0 === EE.length && (0, IE.o)().includes(IE.d) && (0, IE.p)(IE.d)
        }))), cE
    }

    function VL(EE) {
      try {
        EE.closeGame()
      } finally {
        var mE, XE;
        null === (mE = GL.get(EE)) || void 0 === mE || mE.stop(), GL.delete(EE), null === (XE = YL.get(EE)) || void 0 === XE || XE(), YL.delete(EE)
      }
    }
    const YL = new WeakMap
  },
  53585: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => cE,
      g: () => UE
    });
    var uE = XE(9721),
      OE = XE(9704),
      pE = XE(460),
      lE = XE(6265);
    const UE = {
      "Maple Door": {
        positions: [{
          block: "Maple Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot1|open": {
        positions: [{
          block: "Maple Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot2|closed": {
        positions: [{
          block: "Maple Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot2|open": {
        positions: [{
          block: "Maple Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot3|closed": {
        positions: [{
          block: "Maple Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot3|open": {
        positions: [{
          block: "Maple Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot4|closed": {
        positions: [{
          block: "Maple Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot4|open": {
        positions: [{
          block: "Maple Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door": {
        positions: [{
          block: "Pine Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot1|open": {
        positions: [{
          block: "Pine Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot2|closed": {
        positions: [{
          block: "Pine Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot2|open": {
        positions: [{
          block: "Pine Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot3|closed": {
        positions: [{
          block: "Pine Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot3|open": {
        positions: [{
          block: "Pine Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot4|closed": {
        positions: [{
          block: "Pine Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot4|open": {
        positions: [{
          block: "Pine Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door": {
        positions: [{
          block: "Plum Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot1|open": {
        positions: [{
          block: "Plum Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot2|closed": {
        positions: [{
          block: "Plum Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot2|open": {
        positions: [{
          block: "Plum Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot3|closed": {
        positions: [{
          block: "Plum Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot3|open": {
        positions: [{
          block: "Plum Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot4|closed": {
        positions: [{
          block: "Plum Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot4|open": {
        positions: [{
          block: "Plum Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door": {
        positions: [{
          block: "Cedar Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot1|open": {
        positions: [{
          block: "Cedar Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot2|closed": {
        positions: [{
          block: "Cedar Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot2|open": {
        positions: [{
          block: "Cedar Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot3|closed": {
        positions: [{
          block: "Cedar Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot3|open": {
        positions: [{
          block: "Cedar Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot4|closed": {
        positions: [{
          block: "Cedar Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot4|open": {
        positions: [{
          block: "Cedar Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door": {
        positions: [{
          block: "Aspen Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot1|open": {
        positions: [{
          block: "Aspen Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot2|closed": {
        positions: [{
          block: "Aspen Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot2|open": {
        positions: [{
          block: "Aspen Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot3|closed": {
        positions: [{
          block: "Aspen Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot3|open": {
        positions: [{
          block: "Aspen Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot4|closed": {
        positions: [{
          block: "Aspen Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot4|open": {
        positions: [{
          block: "Aspen Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door": {
        positions: [{
          block: "Jungle Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot1|open": {
        positions: [{
          block: "Jungle Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot2|closed": {
        positions: [{
          block: "Jungle Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot2|open": {
        positions: [{
          block: "Jungle Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot3|closed": {
        positions: [{
          block: "Jungle Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot3|open": {
        positions: [{
          block: "Jungle Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot4|closed": {
        positions: [{
          block: "Jungle Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot4|open": {
        positions: [{
          block: "Jungle Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door": {
        positions: [{
          block: "Palm Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot1|open": {
        positions: [{
          block: "Palm Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot2|closed": {
        positions: [{
          block: "Palm Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot2|open": {
        positions: [{
          block: "Palm Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot3|closed": {
        positions: [{
          block: "Palm Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot3|open": {
        positions: [{
          block: "Palm Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot4|closed": {
        positions: [{
          block: "Palm Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot4|open": {
        positions: [{
          block: "Palm Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door": {
        positions: [{
          block: "Pear Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot1|open": {
        positions: [{
          block: "Pear Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot2|closed": {
        positions: [{
          block: "Pear Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot2|open": {
        positions: [{
          block: "Pear Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot3|closed": {
        positions: [{
          block: "Pear Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot3|open": {
        positions: [{
          block: "Pear Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot4|closed": {
        positions: [{
          block: "Pear Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot4|open": {
        positions: [{
          block: "Pear Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door": {
        positions: [{
          block: "Cherry Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot1|open": {
        positions: [{
          block: "Cherry Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot2|closed": {
        positions: [{
          block: "Cherry Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot2|open": {
        positions: [{
          block: "Cherry Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot3|closed": {
        positions: [{
          block: "Cherry Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot3|open": {
        positions: [{
          block: "Cherry Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot4|closed": {
        positions: [{
          block: "Cherry Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot4|open": {
        positions: [{
          block: "Cherry Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door": {
        positions: [{
          block: "Spectral Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot1|open": {
        positions: [{
          block: "Spectral Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot2|closed": {
        positions: [{
          block: "Spectral Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot2|open": {
        positions: [{
          block: "Spectral Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot3|closed": {
        positions: [{
          block: "Spectral Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot3|open": {
        positions: [{
          block: "Spectral Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot4|closed": {
        positions: [{
          block: "Spectral Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot4|open": {
        positions: [{
          block: "Spectral Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door": {
        positions: [{
          block: "Mango Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot1|open": {
        positions: [{
          block: "Mango Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot2|closed": {
        positions: [{
          block: "Mango Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot2|open": {
        positions: [{
          block: "Mango Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot3|closed": {
        positions: [{
          block: "Mango Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot3|open": {
        positions: [{
          block: "Mango Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot4|closed": {
        positions: [{
          block: "Mango Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot4|open": {
        positions: [{
          block: "Mango Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "White Bed": {
        positions: [{
          block: "White Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "White Bed|meta|rot2": {
        positions: [{
          block: "White Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "White Bed|meta|rot3": {
        positions: [{
          block: "White Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "White Bed|meta|rot4": {
        positions: [{
          block: "White Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Orange Bed": {
        positions: [{
          block: "Orange Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Orange Bed|meta|rot2": {
        positions: [{
          block: "Orange Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Orange Bed|meta|rot3": {
        positions: [{
          block: "Orange Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Orange Bed|meta|rot4": {
        positions: [{
          block: "Orange Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Magenta Bed": {
        positions: [{
          block: "Magenta Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Magenta Bed|meta|rot2": {
        positions: [{
          block: "Magenta Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Magenta Bed|meta|rot3": {
        positions: [{
          block: "Magenta Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Magenta Bed|meta|rot4": {
        positions: [{
          block: "Magenta Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Light Blue Bed": {
        positions: [{
          block: "Light Blue Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Light Blue Bed|meta|rot2": {
        positions: [{
          block: "Light Blue Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Light Blue Bed|meta|rot3": {
        positions: [{
          block: "Light Blue Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Light Blue Bed|meta|rot4": {
        positions: [{
          block: "Light Blue Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Yellow Bed": {
        positions: [{
          block: "Yellow Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Yellow Bed|meta|rot2": {
        positions: [{
          block: "Yellow Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Yellow Bed|meta|rot3": {
        positions: [{
          block: "Yellow Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Yellow Bed|meta|rot4": {
        positions: [{
          block: "Yellow Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Lime Bed": {
        positions: [{
          block: "Lime Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Lime Bed|meta|rot2": {
        positions: [{
          block: "Lime Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Lime Bed|meta|rot3": {
        positions: [{
          block: "Lime Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Lime Bed|meta|rot4": {
        positions: [{
          block: "Lime Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Pink Bed": {
        positions: [{
          block: "Pink Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Pink Bed|meta|rot2": {
        positions: [{
          block: "Pink Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Pink Bed|meta|rot3": {
        positions: [{
          block: "Pink Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Pink Bed|meta|rot4": {
        positions: [{
          block: "Pink Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Gray Bed": {
        positions: [{
          block: "Gray Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Gray Bed|meta|rot2": {
        positions: [{
          block: "Gray Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Gray Bed|meta|rot3": {
        positions: [{
          block: "Gray Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Gray Bed|meta|rot4": {
        positions: [{
          block: "Gray Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Light Gray Bed": {
        positions: [{
          block: "Light Gray Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Light Gray Bed|meta|rot2": {
        positions: [{
          block: "Light Gray Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Light Gray Bed|meta|rot3": {
        positions: [{
          block: "Light Gray Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Light Gray Bed|meta|rot4": {
        positions: [{
          block: "Light Gray Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Cyan Bed": {
        positions: [{
          block: "Cyan Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Cyan Bed|meta|rot2": {
        positions: [{
          block: "Cyan Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Cyan Bed|meta|rot3": {
        positions: [{
          block: "Cyan Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Cyan Bed|meta|rot4": {
        positions: [{
          block: "Cyan Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Purple Bed": {
        positions: [{
          block: "Purple Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Purple Bed|meta|rot2": {
        positions: [{
          block: "Purple Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Purple Bed|meta|rot3": {
        positions: [{
          block: "Purple Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Purple Bed|meta|rot4": {
        positions: [{
          block: "Purple Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Blue Bed": {
        positions: [{
          block: "Blue Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Blue Bed|meta|rot2": {
        positions: [{
          block: "Blue Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Blue Bed|meta|rot3": {
        positions: [{
          block: "Blue Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Blue Bed|meta|rot4": {
        positions: [{
          block: "Blue Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Brown Bed": {
        positions: [{
          block: "Brown Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Brown Bed|meta|rot2": {
        positions: [{
          block: "Brown Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Brown Bed|meta|rot3": {
        positions: [{
          block: "Brown Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Brown Bed|meta|rot4": {
        positions: [{
          block: "Brown Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Green Bed": {
        positions: [{
          block: "Green Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Green Bed|meta|rot2": {
        positions: [{
          block: "Green Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Green Bed|meta|rot3": {
        positions: [{
          block: "Green Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Green Bed|meta|rot4": {
        positions: [{
          block: "Green Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Red Bed": {
        positions: [{
          block: "Red Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Red Bed|meta|rot2": {
        positions: [{
          block: "Red Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Red Bed|meta|rot3": {
        positions: [{
          block: "Red Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Red Bed|meta|rot4": {
        positions: [{
          block: "Red Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Black Bed": {
        positions: [{
          block: "Black Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Black Bed|meta|rot2": {
        positions: [{
          block: "Black Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Black Bed|meta|rot3": {
        positions: [{
          block: "Black Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Black Bed|meta|rot4": {
        positions: [{
          block: "Black Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Tall Grass": {
        positions: [{
          block: "Tall Grass",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "Tall Grass|Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Tall Grass": {
        positions: [{
          block: "Jungle Tall Grass",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "Jungle Tall Grass|Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "White Strongbed": {
        positions: [{
          block: "White Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "White Strongbed|meta|rot2": {
        positions: [{
          block: "White Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "White Strongbed|meta|rot3": {
        positions: [{
          block: "White Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "White Strongbed|meta|rot4": {
        positions: [{
          block: "White Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Orange Strongbed": {
        positions: [{
          block: "Orange Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Orange Strongbed|meta|rot2": {
        positions: [{
          block: "Orange Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Orange Strongbed|meta|rot3": {
        positions: [{
          block: "Orange Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Orange Strongbed|meta|rot4": {
        positions: [{
          block: "Orange Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Magenta Strongbed": {
        positions: [{
          block: "Magenta Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Magenta Strongbed|meta|rot2": {
        positions: [{
          block: "Magenta Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Magenta Strongbed|meta|rot3": {
        positions: [{
          block: "Magenta Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Magenta Strongbed|meta|rot4": {
        positions: [{
          block: "Magenta Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Light Blue Strongbed": {
        positions: [{
          block: "Light Blue Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Light Blue Strongbed|meta|rot2": {
        positions: [{
          block: "Light Blue Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Light Blue Strongbed|meta|rot3": {
        positions: [{
          block: "Light Blue Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Light Blue Strongbed|meta|rot4": {
        positions: [{
          block: "Light Blue Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Yellow Strongbed": {
        positions: [{
          block: "Yellow Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Yellow Strongbed|meta|rot2": {
        positions: [{
          block: "Yellow Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Yellow Strongbed|meta|rot3": {
        positions: [{
          block: "Yellow Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Yellow Strongbed|meta|rot4": {
        positions: [{
          block: "Yellow Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Lime Strongbed": {
        positions: [{
          block: "Lime Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Lime Strongbed|meta|rot2": {
        positions: [{
          block: "Lime Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Lime Strongbed|meta|rot3": {
        positions: [{
          block: "Lime Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Lime Strongbed|meta|rot4": {
        positions: [{
          block: "Lime Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Pink Strongbed": {
        positions: [{
          block: "Pink Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Pink Strongbed|meta|rot2": {
        positions: [{
          block: "Pink Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Pink Strongbed|meta|rot3": {
        positions: [{
          block: "Pink Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Pink Strongbed|meta|rot4": {
        positions: [{
          block: "Pink Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Gray Strongbed": {
        positions: [{
          block: "Gray Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Gray Strongbed|meta|rot2": {
        positions: [{
          block: "Gray Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Gray Strongbed|meta|rot3": {
        positions: [{
          block: "Gray Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Gray Strongbed|meta|rot4": {
        positions: [{
          block: "Gray Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Light Gray Strongbed": {
        positions: [{
          block: "Light Gray Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Light Gray Strongbed|meta|rot2": {
        positions: [{
          block: "Light Gray Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Light Gray Strongbed|meta|rot3": {
        positions: [{
          block: "Light Gray Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Light Gray Strongbed|meta|rot4": {
        positions: [{
          block: "Light Gray Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Cyan Strongbed": {
        positions: [{
          block: "Cyan Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Cyan Strongbed|meta|rot2": {
        positions: [{
          block: "Cyan Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Cyan Strongbed|meta|rot3": {
        positions: [{
          block: "Cyan Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Cyan Strongbed|meta|rot4": {
        positions: [{
          block: "Cyan Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Purple Strongbed": {
        positions: [{
          block: "Purple Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Purple Strongbed|meta|rot2": {
        positions: [{
          block: "Purple Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Purple Strongbed|meta|rot3": {
        positions: [{
          block: "Purple Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Purple Strongbed|meta|rot4": {
        positions: [{
          block: "Purple Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Blue Strongbed": {
        positions: [{
          block: "Blue Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Blue Strongbed|meta|rot2": {
        positions: [{
          block: "Blue Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Blue Strongbed|meta|rot3": {
        positions: [{
          block: "Blue Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Blue Strongbed|meta|rot4": {
        positions: [{
          block: "Blue Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Brown Strongbed": {
        positions: [{
          block: "Brown Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Brown Strongbed|meta|rot2": {
        positions: [{
          block: "Brown Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Brown Strongbed|meta|rot3": {
        positions: [{
          block: "Brown Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Brown Strongbed|meta|rot4": {
        positions: [{
          block: "Brown Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Green Strongbed": {
        positions: [{
          block: "Green Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Green Strongbed|meta|rot2": {
        positions: [{
          block: "Green Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Green Strongbed|meta|rot3": {
        positions: [{
          block: "Green Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Green Strongbed|meta|rot4": {
        positions: [{
          block: "Green Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Red Strongbed": {
        positions: [{
          block: "Red Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Red Strongbed|meta|rot2": {
        positions: [{
          block: "Red Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Red Strongbed|meta|rot3": {
        positions: [{
          block: "Red Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Red Strongbed|meta|rot4": {
        positions: [{
          block: "Red Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Black Strongbed": {
        positions: [{
          block: "Black Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Black Strongbed|meta|rot2": {
        positions: [{
          block: "Black Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Black Strongbed|meta|rot3": {
        positions: [{
          block: "Black Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Black Strongbed|meta|rot4": {
        positions: [{
          block: "Black Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Leaf Bed": {
        positions: [{
          block: "Leaf Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Leaf Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Leaf Bed|meta|rot2": {
        positions: [{
          block: "Leaf Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Leaf Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Leaf Bed|meta|rot3": {
        positions: [{
          block: "Leaf Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Leaf Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Leaf Bed|meta|rot4": {
        positions: [{
          block: "Leaf Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Leaf Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Vending Machine": {
        positions: [{
          block: "Vending Machine",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Vending Machine Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Vending Machine|meta|rot2": {
        positions: [{
          block: "Vending Machine|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Vending Machine Top|meta|rot2",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Vending Machine|meta|rot3": {
        positions: [{
          block: "Vending Machine|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Vending Machine Top|meta|rot3",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Vending Machine|meta|rot4": {
        positions: [{
          block: "Vending Machine|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Vending Machine Top|meta|rot4",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      ...DE("White"),
      ...DE("Orange"),
      ...DE("Magenta"),
      ...DE("Light Blue"),
      ...DE("Yellow"),
      ...DE("Lime"),
      ...DE("Pink"),
      ...DE("Gray"),
      ...DE("Light Gray"),
      ...DE("Cyan"),
      ...DE("Purple"),
      ...DE("Blue"),
      ...DE("Brown"),
      ...DE("Green"),
      ...DE("Red"),
      ...DE("Black"),
      ...DE("Draugr"),
      ...DE("Skull"),
      ...DE("Rainbow"),
      ...qE("Sheep"),
      ...qE("Cow"),
      ...qE("Pig"),
      ...qE("Horse"),
      ...qE("Camel"),
      ...qE("Wolf"),
      ...qE("Deer"),
      ...qE("Wildcat"),
      ...CE("Radar"),
      ...CE("Inactive Radar"),
      ...CE("Active Radar"),
      ...IE("Magenta"),
      ...IE("Light Gray"),
      ...IE("Red"),
      ...IE("White"),
      ...IE("Orange"),
      ...IE("Light Blue"),
      ...IE("Yellow"),
      ...IE("Lime"),
      ...IE("Pink"),
      ...IE("Gray"),
      ...IE("Cyan"),
      ...IE("Purple"),
      ...IE("Blue"),
      ...IE("Brown"),
      ...IE("Green"),
      ...IE("Black"),
      "Auto Miner": {
        positions: [{
          block: "Auto Miner",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Auto Miner Body",
          x: 0,
          y: 1,
          z: -1
        }, {
          block: "_Auto Miner Drill Front",
          x: 0,
          y: 1,
          z: -2
        }, {
          block: "_Auto Miner Drill Back",
          x: 0,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Foot Front",
          x: 0,
          y: 0,
          z: -2
        }]
      },
      "Auto Miner|meta|rot2": {
        positions: [{
          block: "Auto Miner|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Auto Miner Body|meta|rot2",
          x: -1,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Drill Front|meta|rot2",
          x: -2,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Drill Back|meta|rot2",
          x: 0,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Foot Front|meta|rot2",
          x: -2,
          y: 0,
          z: 0
        }]
      },
      "Auto Miner|meta|rot3": {
        positions: [{
          block: "Auto Miner|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Auto Miner Body|meta|rot3",
          x: 0,
          y: 1,
          z: 1
        }, {
          block: "_Auto Miner Drill Front|meta|rot3",
          x: 0,
          y: 1,
          z: 2
        }, {
          block: "_Auto Miner Drill Back|meta|rot3",
          x: 0,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Foot Front|meta|rot3",
          x: 0,
          y: 0,
          z: 2
        }]
      },
      "Auto Miner|meta|rot4": {
        positions: [{
          block: "Auto Miner|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Auto Miner Body|meta|rot4",
          x: 1,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Drill Front|meta|rot4",
          x: 2,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Drill Back|meta|rot4",
          x: 0,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Foot Front|meta|rot4",
          x: 2,
          y: 0,
          z: 0
        }]
      },
      ... function() {
        const EE = "Lunite Auto Miner";
        return {
          [EE]: {
            positions: [{
              block: EE,
              x: 0,
              y: 0,
              z: 0
            }, {
              block: "_Lunite Auto Miner Body",
              x: 0,
              y: 1,
              z: -1
            }, {
              block: "_Lunite Auto Miner Drill Front",
              x: 0,
              y: 1,
              z: -2
            }, {
              block: "_Lunite Auto Miner Drill Back",
              x: 0,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Foot Front",
              x: 0,
              y: 0,
              z: -2
            }]
          },
          [`${EE}|meta|rot2`]: {
            positions: [{
              block: `${EE}|meta|rot2`,
              x: 0,
              y: 0,
              z: 0
            }, {
              block: "_Lunite Auto Miner Body|meta|rot2",
              x: -1,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Drill Front|meta|rot2",
              x: -2,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Drill Back|meta|rot2",
              x: 0,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Foot Front|meta|rot2",
              x: -2,
              y: 0,
              z: 0
            }]
          },
          [`${EE}|meta|rot3`]: {
            positions: [{
              block: `${EE}|meta|rot3`,
              x: 0,
              y: 0,
              z: 0
            }, {
              block: "_Lunite Auto Miner Body|meta|rot3",
              x: 0,
              y: 1,
              z: 1
            }, {
              block: "_Lunite Auto Miner Drill Front|meta|rot3",
              x: 0,
              y: 1,
              z: 2
            }, {
              block: "_Lunite Auto Miner Drill Back|meta|rot3",
              x: 0,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Foot Front|meta|rot3",
              x: 0,
              y: 0,
              z: 2
            }]
          },
          [`${EE}|meta|rot4`]: {
            positions: [{
              block: `${EE}|meta|rot4`,
              x: 0,
              y: 0,
              z: 0
            }, {
              block: "_Lunite Auto Miner Body|meta|rot4",
              x: 1,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Drill Front|meta|rot4",
              x: 2,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Drill Back|meta|rot4",
              x: 0,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Foot Front|meta|rot4",
              x: 2,
              y: 0,
              z: 0
            }]
          }
        }
      }(),
      ... function() {
        const EE = {
            1: EE => ({
              x: 0,
              z: EE
            }),
            2: EE => ({
              x: EE,
              z: 0
            }),
            3: EE => ({
              x: 0,
              z: -EE
            }),
            4: EE => ({
              x: -EE,
              z: 0
            })
          },
          mE = {};
        for (let XE = 1; XE <= 4; XE++) {
          const OE = 1 === XE ? "" : `|meta|rot${XE}`;
          mE[`${uE.b[0].block}${OE}`] = {
            positions: uE.b.map((mE => {
              let {
                block: uE,
                y: pE,
                z: lE
              } = mE;
              return {
                block: `${uE}${OE}`,
                y: pE,
                ...EE[XE](lE)
              }
            }))
          }
        }
        return mE
      }(),
      ... function() {
        const EE = {};
        for (let mE = 1; mE <= uE.k; mE++) {
          const XE = (0, uE.Vb)(mE),
            OE = uE.n[mE - 1],
            pE = [{
              block: XE,
              x: 0,
              y: 0,
              z: 0
            }];
          for (const EE of uE.f)
            for (let mE = 1; mE <= OE; mE++) {
              if ("southwest" === EE && 1 === mE) continue;
              const {
                x: XE,
                z: OE
              } = uE.i[EE];
              pE.push({
                block: (0, uE.Ub)(EE, mE),
                x: XE,
                y: mE - 1,
                z: OE
              })
            }
          EE[XE] = {
            positions: pE
          }
        }
        return EE
      }(),
      "Solar Panel": {
        positions: [{
          block: "Solar Panel",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel SE",
          x: 1,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel NW",
          x: 0,
          y: 0,
          z: -1
        }, {
          block: "_Solar Panel NE",
          x: 1,
          y: 0,
          z: -1
        }]
      },
      "Solar Panel|meta|rot2": {
        positions: [{
          block: "Solar Panel|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel SE|meta|rot2",
          x: 0,
          y: 0,
          z: -1
        }, {
          block: "_Solar Panel NW|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel NE|meta|rot2",
          x: -1,
          y: 0,
          z: -1
        }]
      },
      "Solar Panel|meta|rot3": {
        positions: [{
          block: "Solar Panel|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel SE|meta|rot3",
          x: -1,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel NW|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }, {
          block: "_Solar Panel NE|meta|rot3",
          x: -1,
          y: 0,
          z: 1
        }]
      },
      "Solar Panel|meta|rot4": {
        positions: [{
          block: "Solar Panel|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel SE|meta|rot4",
          x: 0,
          y: 0,
          z: 1
        }, {
          block: "_Solar Panel NW|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel NE|meta|rot4",
          x: 1,
          y: 0,
          z: 1
        }]
      },
      ... function() {
        const EE = {};
        for (const mE in OE.f) {
          const {
            model: XE,
            meta: uE
          } = OE.f[mE];
          if ("door" === XE && !mE.includes("|") && !mE.startsWith("_") && mE === uE.rootName)
            for (let OE = 1; OE <= 4; OE++)
              for (const XE of [!1, !0]) {
                const uE = (0, lE.o)(mE, OE, XE);
                EE[uE] = {
                  positions: [{
                    block: uE,
                    x: 0,
                    y: 0,
                    z: 0
                  }, {
                    block: (0, lE.o)(`_${mE} Top`, OE, XE),
                    x: 0,
                    y: 1,
                    z: 0
                  }]
                }
              }
        }
        return EE
      }(),
      "Homestead Core": {
        positions: [{
          block: "Homestead Core",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Homestead Core Mid",
          x: 0,
          y: 1,
          z: 0
        }, {
          block: "_Homestead Core Top",
          x: 0,
          y: 2,
          z: 0
        }]
      }
    };

    function DE(EE) {
      return {
        [`${EE} Banner`]: {
          positions: [{
            block: `${EE} Banner`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${EE} Banner Flag|meta|rot1|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${EE} Banner|meta|rot2|bot`]: {
          positions: [{
            block: `${EE} Banner|meta|rot2|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${EE} Banner Flag|meta|rot2|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${EE} Banner|meta|rot3|bot`]: {
          positions: [{
            block: `${EE} Banner|meta|rot3|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${EE} Banner Flag|meta|rot3|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${EE} Banner|meta|rot4|bot`]: {
          positions: [{
            block: `${EE} Banner|meta|rot4|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${EE} Banner Flag|meta|rot4|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${EE} Banner|meta|rot1|side`]: {
          positions: [{
            block: `${EE} Banner|meta|rot1|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${EE} Banner Flag|meta|rot1|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${EE} Banner|meta|rot2|side`]: {
          positions: [{
            block: `${EE} Banner|meta|rot2|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${EE} Banner Flag|meta|rot2|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${EE} Banner|meta|rot3|side`]: {
          positions: [{
            block: `${EE} Banner|meta|rot3|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${EE} Banner Flag|meta|rot3|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${EE} Banner|meta|rot4|side`]: {
          positions: [{
            block: `${EE} Banner|meta|rot4|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${EE} Banner Flag|meta|rot4|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${EE} Banner|meta|rot1|top`]: {
          positions: [{
            block: `${EE} Banner|meta|rot1|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${EE} Banner Flag`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${EE} Banner|meta|rot2|top`]: {
          positions: [{
            block: `${EE} Banner|meta|rot2|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${EE} Banner Flag|meta|rot2|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${EE} Banner|meta|rot3|top`]: {
          positions: [{
            block: `${EE} Banner|meta|rot3|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${EE} Banner Flag|meta|rot3|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${EE} Banner|meta|rot4|top`]: {
          positions: [{
            block: `${EE} Banner|meta|rot4|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${EE} Banner Flag|meta|rot4|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        }
      }
    }

    function qE(EE) {
      const mE = (0, pE.Gb)(EE);
      return {
        [mE]: {
          positions: [{
            block: mE,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${mE} Top Left`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${mE} Top Right`,
            x: -1,
            y: 1,
            z: 0
          }, {
            block: `_${mE} Bottom Right`,
            x: -1,
            y: 0,
            z: 0
          }]
        },
        [`${mE}|meta|rot2`]: {
          positions: [{
            block: `${mE}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${mE} Top Left|meta|rot2`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${mE} Top Right|meta|rot2`,
            x: 0,
            y: 1,
            z: 1
          }, {
            block: `_${mE} Bottom Right|meta|rot2`,
            x: 0,
            y: 0,
            z: 1
          }]
        },
        [`${mE}|meta|rot3`]: {
          positions: [{
            block: `${mE}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${mE} Top Left|meta|rot3`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${mE} Top Right|meta|rot3`,
            x: 1,
            y: 1,
            z: 0
          }, {
            block: `_${mE} Bottom Right|meta|rot3`,
            x: 1,
            y: 0,
            z: 0
          }]
        },
        [`${mE}|meta|rot4`]: {
          positions: [{
            block: `${mE}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${mE} Top Left|meta|rot4`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${mE} Top Right|meta|rot4`,
            x: 0,
            y: 1,
            z: -1
          }, {
            block: `_${mE} Bottom Right|meta|rot4`,
            x: 0,
            y: 0,
            z: -1
          }]
        }
      }
    }

    function CE(EE) {
      const mE = `_${EE} Back`,
        XE = `_${EE} Dish`;
      return {
        [EE]: {
          positions: [{
            block: EE,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: mE,
            x: 0,
            y: 0,
            z: -1
          }, {
            block: XE,
            x: 0,
            y: 1,
            z: -1
          }]
        },
        [`${EE}|meta|rot2`]: {
          positions: [{
            block: `${EE}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${mE}|meta|rot2`,
            x: -1,
            y: 0,
            z: 0
          }, {
            block: `${XE}|meta|rot2`,
            x: -1,
            y: 1,
            z: 0
          }]
        },
        [`${EE}|meta|rot3`]: {
          positions: [{
            block: `${EE}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${mE}|meta|rot3`,
            x: 0,
            y: 0,
            z: 1
          }, {
            block: `${XE}|meta|rot3`,
            x: 0,
            y: 1,
            z: 1
          }]
        },
        [`${EE}|meta|rot4`]: {
          positions: [{
            block: `${EE}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${mE}|meta|rot4`,
            x: 1,
            y: 0,
            z: 0
          }, {
            block: `${XE}|meta|rot4`,
            x: 1,
            y: 1,
            z: 0
          }]
        }
      }
    }

    function IE(EE) {
      const mE = `Small ${EE} Pod`;
      return {
        [mE]: {
          positions: [{
            block: mE,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_Small ${EE} Pod Mid`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_Small ${EE} Pod Top`,
            x: 0,
            y: 2,
            z: 0
          }]
        }
      }
    }
    for (const LE in UE) {
      for (const EE of UE[LE].positions)
        if (EE.id = OE.f[EE.block].id, LE === EE.block && (0 !== EE.x || 0 !== EE.y || 0 !== EE.z)) throw new Error(`Multiblock "${LE}" has main block "${EE.block}" at non-origin position (${EE.x}, ${EE.y}, ${EE.z}) - if you need to do something like this, you'll need to rethink your approach: Banners are a good template to follow.`);
      UE[OE.f[LE].id] = UE[LE]
    }
    const cE = {};
    for (const LE in UE)
      for (const {
          block: EE,
          x: mE,
          y: XE,
          z: uE
        }
        of UE[LE].positions) {
        const pE = {
          mainMultiblock: LE,
          compX: mE,
          compY: XE,
          compZ: uE
        };
        cE[EE] = pE, cE[OE.f[EE].id] = pE
      }
  },
  38293: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => pE,
      d: () => UE,
      e: () => lE,
      i: () => OE,
      k: () => uE
    });
    const uE = {
        default: {
          type: "earth",
          vertexTint: [137, 207, 240]
        },
        gloomy: {
          type: "custom",
          nx: "/textures/skyBoxes/gloomy/_nx.jpg",
          ny: "/textures/skyBoxes/gloomy/_ny.jpg",
          nz: "/textures/skyBoxes/gloomy/_nz.jpg",
          px: "/textures/skyBoxes/gloomy/_px.jpg",
          py: "/textures/skyBoxes/gloomy/_py.jpg",
          pz: "/textures/skyBoxes/gloomy/_pz.jpg"
        },
        interstellar: {
          type: "custom",
          nx: "/textures/skyBoxes/interstellar/_nx.jpg",
          ny: "/textures/skyBoxes/interstellar/_ny.jpg",
          nz: "/textures/skyBoxes/interstellar/_nz.jpg",
          px: "/textures/skyBoxes/interstellar/_px.jpg",
          py: "/textures/skyBoxes/interstellar/_py.jpg",
          pz: "/textures/skyBoxes/interstellar/_pz.jpg"
        },
        space_blue: {
          type: "custom",
          nx: "/textures/skyBoxes/space_blue/_nx.jpg",
          ny: "/textures/skyBoxes/space_blue/_ny.jpg",
          nz: "/textures/skyBoxes/space_blue/_nz.jpg",
          px: "/textures/skyBoxes/space_blue/_px.jpg",
          py: "/textures/skyBoxes/space_blue/_py.jpg",
          pz: "/textures/skyBoxes/space_blue/_pz.jpg"
        },
        space_lightblue: {
          type: "custom",
          nx: "/textures/skyBoxes/space_lightblue/_nx.jpg",
          ny: "/textures/skyBoxes/space_lightblue/_ny.jpg",
          nz: "/textures/skyBoxes/space_lightblue/_nz.jpg",
          px: "/textures/skyBoxes/space_lightblue/_px.jpg",
          py: "/textures/skyBoxes/space_lightblue/_py.jpg",
          pz: "/textures/skyBoxes/space_lightblue/_pz.jpg"
        },
        space_red: {
          type: "custom",
          nx: "/textures/skyBoxes/space_red/_nx.jpg",
          ny: "/textures/skyBoxes/space_red/_ny.jpg",
          nz: "/textures/skyBoxes/space_red/_nz.jpg",
          px: "/textures/skyBoxes/space_red/_px.jpg",
          py: "/textures/skyBoxes/space_red/_py.jpg",
          pz: "/textures/skyBoxes/space_red/_pz.jpg"
        },
        underwater: {
          type: "custom",
          nx: "/textures/skyBoxes/underwater/water.jpg",
          ny: "/textures/skyBoxes/underwater/water.jpg",
          nz: "/textures/skyBoxes/underwater/water.jpg",
          px: "/textures/skyBoxes/underwater/water.jpg",
          py: "/textures/skyBoxes/underwater/water.jpg",
          pz: "/textures/skyBoxes/underwater/water.jpg"
        },
        starry: {
          type: "custom",
          nx: "/textures/skyBoxes/starry/_nx.jpg",
          ny: "/textures/skyBoxes/starry/_ny.jpg",
          nz: "/textures/skyBoxes/starry/_nz.jpg",
          px: "/textures/skyBoxes/starry/_px.jpg",
          py: "/textures/skyBoxes/starry/_py.jpg",
          pz: "/textures/skyBoxes/starry/_pz.jpg"
        },
        space_red_2: {
          type: "custom",
          nx: "/textures/skyBoxes/space_red_2/_nx.jpg",
          ny: "/textures/skyBoxes/space_red_2/_ny.jpg",
          nz: "/textures/skyBoxes/space_red_2/_nz.jpg",
          px: "/textures/skyBoxes/space_red_2/_px.jpg",
          py: "/textures/skyBoxes/space_red_2/_py.jpg",
          pz: "/textures/skyBoxes/space_red_2/_pz.jpg"
        },
        space_white: {
          type: "custom",
          nx: "/textures/skyBoxes/space_white/_nx.jpg",
          ny: "/textures/skyBoxes/space_white/_ny.jpg",
          nz: "/textures/skyBoxes/space_white/_nz.jpg",
          px: "/textures/skyBoxes/space_white/_px.jpg",
          py: "/textures/skyBoxes/space_white/_py.jpg",
          pz: "/textures/skyBoxes/space_white/_pz.jpg"
        }
      },
      OE = "/textures/dayNight/sun.png",
      pE = "/textures/dayNight/moon.png",
      lE = "/textures/dayNight/stars",
      UE = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  44831: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => DE,
      h: () => pE,
      l: () => UE,
      m: () => lE,
      q: () => qE
    });
    const uE = 64,
      OE = 8e3,
      pE = 20,
      lE = 10,
      UE = 5e3,
      DE = UE + 3e3;

    function qE(EE, mE) {
      const XE = JSON.stringify(mE);
      return 0 === EE.length || EE.length > uE || XE.length > OE ? (console.error(`Not sending game message ${JSON.stringify(EE.slice(0,uE))}: its type must be 1-${uE} characters and its data's JSON at most ${OE} (${XE.length})`), null) : {
        mq: EE,
        Xq: XE
      }
    }
  },
  43598: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => pE,
      h: () => UE
    });
    var uE = XE(460),
      OE = XE(9778);
    const pE = new Set(OE.j),
      lE = new Map;

    function UE(EE, mE) {
      let XE = lE.get(mE);
      void 0 === XE && (XE = new Map, lE.set(mE, XE));
      let OE = XE.get(EE);
      return void 0 === OE && (OE = `${EE}${(0,uE.n)(mE)}`, XE.set(EE, OE)), OE
    }
  },
  53591: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => uE
    });
    const uE = {
      oC: 1,
      fluidDrag: -1,
      fluidDragHorizontal: -1,
      fluidDragVertical: -1,
      gravityMultiplier: 2,
      width: .5,
      height: 1.8,
      canRun: !0,
      jumpMultiplier: 1,
      upwardImpulseOnUse: 0,
      canAutoStep: !0,
      canAutoStepByBlock: {},
      riderOffset: [0, 0, 0],
      pose: "standing",
      effect: null,
      standingFriction: 5,
      maxPushDistance: 0,
      movementForceMultiplier: 1,
      disableBaseMovement: !1,
      speedMultiplier: 1,
      landSpeedMultiplier: 1,
      fluidSpeedMultiplier: 1,
      airSpeedMultiplier: 1,
      speedMultiplierByBlock: {},
      disableFootstepSounds: !1,
      horizontalBounciness: 0,
      verticalBounciness: 0,
      minHorizontalSpeedToBounce: 0,
      minVerticalSpeedToBounce: 0,
      horizontalImpactCameraShake: null,
      verticalImpactCameraShake: null,
      steering: null,
      fixedHeading: null,
      fluidSkip: null,
      airborneMode: null,
      airborneMovement: null,
      airborneFallSpeedLimit: null
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);
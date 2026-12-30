export const id = 82;
export const ids = [82];
export const modules = {
  54668: (mm, xm, Qm) => {
    var am = {
      "./bedwars/bedwarsClient": [65818, 192, 230, 145, 234, 10],
      "./bridgeBattle/bridgeBattleClient": [65935, 11],
      "./buildAFactory2/buildAFactory2Client": [65937, 105, 104, 106, 101, 231, 12],
      "./carDash/carDashClient": [65993, 106, 13],
      "./classic/classicClient": [66001, 14],
      "./classic/smp2/smp2Client": [66007, 15],
      "./clutch/clutchClient": [66025, 16],
      "./containmentBreach/containmentBreachClient": [66033, 17],
      "./cooking/cookingClient": [66169, 18],
      "./defusal/defusalClient": [66175, 19],
      "./frontline/frontlineClient": [66181, 105, 104, 106, 101, 20],
      "./goalRush/goalRushClient": [66207, 21],
      "./greenville/greenvilleClient": [66209, 181, 22],
      "./hideseek/hideseekClient": [66298, 23],
      "./luckyBedwars/luckyBedwarsClient": [66303, 192, 230, 145, 234, 24],
      "./murderMystery/murderMysteryClient": [66305, 25],
      "./ninetyNineNights/ninetyNineNightsClient": [66310, 26],
      "./oneBlock/oneBlockClient": [66318, 27],
      "./plots/plotsClient": [66331, 231, 28],
      "./pvpCiv/pvpCivClient": [66398, 29],
      "./secretSanta/secretSantaClient": [66400, 30],
      "./shooting/shootingClient": [66411, 230, 145, 31],
      "./skyIslands/skyIslandsClient": [66418, 32],
      "./skyblock/skyblockClient": [66420, 105, 328, 134, 181, 33],
      "./snowballForts/snowballFortsClient": [66514, 230, 34],
      "./tsunami/tsunamiClient": [66517, 35]
    };

    function Xm(mm) {
      if (!Qm.o(am, mm)) return Promise.resolve().then((() => {
        var xm = new Error("Cannot find module '" + mm + "'");
        throw xm.code = "MODULE_NOT_FOUND", xm
      }));
      var xm = am[mm],
        Xm = xm[0];
      return Promise.all(xm.slice(1).map(Qm.e)).then((() => Qm(Xm)))
    }
    Xm.keys = () => Object.keys(am), Xm.id = 54668, mm.exports = Xm
  },
  54662: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => cm,
      f: () => Ym,
      j: () => Vm,
      k: () => um,
      m: () => bm
    });
    var am = Qm(892),
      Xm = Qm(4772),
      Om = Qm(3765),
      nm = Qm(428);
    const gm = Object.freeze({
      wearers: null,
      shownBand: am.g,
      nearBand: am.g
    });

    function Ym() {
      return {
        players: 0,
        aura: 0,
        pet: 0,
        cape: 0,
        other: 0
      }
    }

    function cm(mm) {
      for (const xm of Xm.n) mm[xm] = 0
    }
    const Km = {
      players: 0,
      aura: 0,
      pet: 0,
      cape: 0,
      other: 0
    };
    let ym = 0,
      em = 0;

    function Fm(mm, xm) {
      var Qm, am;
      const Xm = mm[xm];
      return void 0 !== Xm && "default" !== (null !== (Qm = null === (am = (0, Om.f)(xm, Xm)) || void 0 === am ? void 0 : am.cosmeticPack) && void 0 !== Qm ? Qm : "default")
    }

    function bm(mm, xm, Qm, am) {
      mm.players++, mm.aura += Qm ? 1 : 0, mm.pet += am ? 1 : 0, mm.cape += void 0 !== xm.cape && xm.cape !== nm.f ? 1 : 0, mm.other += Fm(xm, "walk") || Fm(xm, "hands") ? 1 : 0
    }

    function Vm(mm, xm) {
      for (const Qm of Xm.n) Km[Qm] += mm[Qm];
      ym += xm, em++
    }

    function Dm(mm, xm, Qm) {
      const am = Math.round(mm),
        Xm = xm.findIndex((mm => am < mm));
      return Qm[Xm < 0 ? xm.length : Xm]
    }

    function um() {
      if (0 === em) return gm;
      const mm = {
        wearers: Xm.n.map((mm => Km[mm] / em)),
        shownBand: Dm(ym / em, [1, 4, 12], am.J),
        nearBand: Dm(Km.players / em, [2, 6, 16], am.B)
      };
      return cm(Km), ym = 0, em = 0, mm
    }
  },
  45696: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Om,
      f: () => nm
    });
    var am = Qm(123),
      Xm = Qm(39816);

    function Om(mm, xm) {
      return "pet" === mm || "aura" === mm ? (0, Xm.e)(xm, mm) : null
    }

    function nm(mm, xm) {
      var Qm, Om, nm;
      return null !== (Qm = null !== (Om = (0, am.b)(mm, xm)) && void 0 !== Om ? Om : null === (nm = (0, Xm.i)(xm)) || void 0 === nm ? void 0 : nm.ownInFirstPerson) && void 0 !== Qm && Qm
    }
  },
  10882: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      g: () => Om
    });
    var am = Qm(10867);
    let Xm = {
      open: async () => {
        throw new Error(am.d.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Om(mm) {
      Xm = mm
    }

    function nm() {
      return Xm
    }
  },
  54650: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Om,
      f: () => Xm
    });
    const am = new Map;

    function Xm(mm, xm) {
      am.set(mm, xm)
    }

    function Om(mm) {
      return mm ? am.get(mm) : void 0
    }
  },
  10867: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      h: () => cm,
      l: () => Km,
      o: () => Ym
    });
    var am = Qm(23);
    const Xm = 1500,
      Om = 1e3,
      nm = {
        recordingStarted: {
          text: "Started recording",
          type: "Success"
        },
        recordingStopped: {
          text: "Stopped recording",
          type: "Success"
        },
        recordingSaved: {
          text: "Recording saved",
          type: "Success"
        },
        clipSaved: {
          text: "Clip saved",
          type: "Success"
        },
        limitReached: {
          text: "Your recording reached its size limit, so it was saved.",
          type: "Warning"
        },
        recordingDiscarded: {
          text: "Your recording stopped and couldn't be saved.",
          type: "Error"
        },
        recordingTurnedOff: {
          text: "This game turned off recording, so your recording was discarded",
          type: "Error",
          timeoutMs: 3e3
        },
        recordingFailed: {
          text: "Your recording couldn't be saved, so try again.",
          type: "Error"
        },
        clipFailed: {
          text: "Your clip couldn't be saved, so try again.",
          type: "Error"
        },
        clipEmpty: {
          text: "Clip buffer is empty",
          type: "Error"
        },
        clippingNotOn: {
          text: "Clipping is not enabled",
          type: "Error"
        },
        disallowed: {
          text: "Recording is turned off in this game",
          type: "Error"
        },
        closeViewerFirst: {
          text: "Close Replay Mode to start recording",
          type: "Error"
        },
        appCantSave: {
          text: "Saving replays and videos isn't in the app yet, so use bloxd.io in a browser.",
          type: "Error",
          timeoutMs: 3e3
        },
        saveBusy: {
          text: "Wait for the last save to finish, then try again.",
          type: "Error"
        },
        saveClosed: {
          text: "The replay closed or changed before it was saved, so save it again.",
          type: "Error"
        },
        cantOpen: {
          text: "This replay can't be opened, so try a different file.",
          type: "Error"
        },
        replayTooOld: {
          text: "This replay was made with an older version of Bloxd and can't be opened.",
          type: "Error"
        },
        replayNotKept: {
          text: "Bloxd updated as your replay opened, so open it again.",
          type: "Error"
        },
        matchDownloading: {
          text: "Loading the match's replay",
          type: "Success",
          timeoutMs: 12e4
        },
        matchNotKept: {
          text: "This match's replay is no longer kept.",
          type: "Error"
        },
        matchDownloadFailed: {
          text: "The match's replay didn't load, so try again shortly.",
          type: "Error"
        },
        cropFailed: {
          text: "The crop didn't work, so try again.",
          type: "Error"
        },
        cropBusy: {
          text: "Wait for the crop to finish, then try again.",
          type: "Error"
        },
        viewerLoadFailed: {
          text: "The replay viewer didn't load, so try again.",
          type: "Error"
        },
        coreStopped: {
          text: "Reload the page to watch another replay.",
          type: "Error"
        }
      },
      gm = new Set(Object.values(nm).filter((mm => "Error" === mm.type)).map((mm => mm.text)));

    function Ym(mm) {
      return mm instanceof Error && gm.has(mm.message) ? mm.message : void 0
    }

    function cm(mm) {
      am.k.LK("hideBottomMessage", mm.text)
    }

    function Km(mm) {
      var xm;
      const Qm = null !== (xm = mm.timeoutMs) && void 0 !== xm ? xm : "Error" === mm.type ? Xm : Om;
      am.k.LK("showBottomMessage", {
        message: mm.text,
        timeoutLength: Qm,
        type: mm.type
      })
    }
  },
  45687: (mm, xm, Qm) => {
    function am(mm) {
      switch (mm.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    Qm.d(xm, {
      e: () => Om,
      i: () => nm,
      k: () => Xm,
      o: () => am
    });
    const Xm = 8,
      Om = 4,
      nm = 3
  },
  54658: (mm, xm, Qm) => {
    function am(mm, xm) {
      return xm < 0 || mm < xm ? mm : mm - xm
    }
    Qm.d(xm, {
      c: () => am
    })
  },
  13756: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => nm
    });
    var am = Qm(16),
      Xm = Qm(1131),
      Om = Qm(89);

    function nm() {
      const mm = am.e.get("clientEscMenuOptions");
      return am.e.get("isTouchScreen") || (0, Om.isMobile)() ? (0, Xm.t)(mm) : mm.mouseSensitivity
    }
  },
  54647: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => am,
      g: () => Xm
    });
    const am = ["recording", "freecam", "keyframe"];

    function Xm() {
      const mm = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(mm[1]) << 32n | BigInt(mm[0])
    }
  },
  44397: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => cm,
      e: () => Ym,
      i: () => gm
    });
    var am = Qm(1518),
      Xm = Qm(44376);
    const Om = new TextDecoder,
      nm = new TextEncoder;

    function gm(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const nm = mm.queries.entityName(xm);
      if (nm === Xm.Nc) return;
      const gm = mm.memoryData(mm.scratch(), 4 + nm, 4, "entity_name's answer");
      if (!gm) return;
      const Ym = gm.getUint32(0, !0),
        cm = Om.decode(new Uint8Array(gm.buffer, gm.byteOffset + 4, nm));
      return (0, am.b)(cm, Qm, Ym === Xm.Zd ? null : Ym)
    }

    function Ym(mm, xm, Qm) {
      const am = nm.encode(Qm);
      if (am.length > Xm.Jb) return !1;
      const Om = mm.memoryView(Uint8Array, mm.scratch(), am.length, "has_effect's name");
      return !!Om && (Om.set(am), 1 === mm.queries.hasEffect(xm, am.length))
    }

    function cm(mm, xm, Qm, am) {
      const nm = mm.queries.blockData(xm, Qm, am);
      if (nm === Xm.Nc) return;
      const gm = mm.memoryView(Uint8Array, mm.scratch(), nm, "block_data's answer");
      return gm ? JSON.parse(Om.decode(gm)) : void 0
    }
  },
  39644: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => gm,
      d: () => Ym
    });
    var am = Qm(16);
    const Xm = 24,
      Om = "farNametags",
      nm = 1e5;

    function gm() {
      var mm;
      return null === (mm = am.e.get("showDistantNametags")) || void 0 === mm || mm
    }

    function Ym() {
      var mm;
      return null !== (mm = function() {
        const mm = new URLSearchParams(window.location.search).get(Om),
          xm = null === mm || "" === mm ? NaN : Number(mm);
        return Number.isFinite(xm) && xm >= 0 ? Math.min(xm, nm) : null
      }()) && void 0 !== mm ? mm : gm() ? 0 : Xm
    }
  },
  45683: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      blockIdOf: () => jF,
      clearWasmCameraScreen: () => Gg,
      creativeItemIds: () => Pn.creativeItemIds,
      decodeMapSettings: () => zF,
      drainTextRerasters: () => rK.d,
      enchantmentPerksOf: () => Pn.enchantmentPerksOf,
      endGameHost: () => nb,
      followCursorAim: () => qF,
      followMenuPrefs: () => hY,
      loadAudio: () => xb,
      loadClientGame: () => mb,
      loadTextIcons: () => rK.e,
      rasterText: () => TK.b,
      readBoardToEdit: () => WF,
      readDrawCensus: () => LF.g,
      reloadTextImages: () => rK.p,
      setTextHost: () => rK.q,
      setTextLocalPlayer: () => rK.u,
      showInCreativeInvenOf: () => Pn.showInCreativeInvenOf,
      startGameHost: () => Ob,
      startShellAnalytics: () => KF,
      startSkyFeed: () => cy,
      textChanged: () => rK.w,
      warmText: () => TK.g,
      wasmCameraScreen: () => sg,
      watchTouchWalkKeys: () => oF
    });
    var am = Qm(63),
      Xm = (Qm(42641), Qm(1351)),
      Om = Qm(42878),
      nm = Qm(135);
    const gm = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    var Ym = Qm(23),
      cm = Qm(7056),
      Km = Qm(42876),
      ym = Qm(1582),
      em = Qm(436),
      Fm = Qm(138),
      bm = Qm(438);
    const Vm = [...["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...bm.n.map((mm => `${mm} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "Splash Speed Potion", "Splash Speed Potion II", "Splash Defense Potion", "Splash Defense Potion II", "Splash Strength Potion", "Splash Strength Potion II", "Splash Invisibility Potion", "Splash Jump Potion", "Splash Jump Potion II", "Splash Knockback Potion", "Splash Knockback Potion II", "Splash Poison Potion", "Splash Poison Potion II", "Splash Slowness Potion", "Splash Slowness Potion II", "Splash Weakness Potion", "Splash Weakness Potion II", "Splash Milk Potion", "Splash Instant Damage Potion", "Splash Instant Damage Potion II", "Splash Regeneration Potion", "Splash Regeneration Potion II", "Splash Instant Healing Potion", "Splash Instant Healing Potion II", "Splash Haste Potion", "Splash Haste Potion II", "Splash Shield Potion", "Splash Shield Potion II", "Splash Double Jump Potion", "Splash Heat Resistance Potion", "Splash X-Ray Vision Potion", "Splash Mining Yield Potion", "Splash Mining Yield Potion II", "Splash Brain Rot Potion", "Yellow Paintball Gun", "White Paintball Gun", "Red Paintball Gun", "Purple Paintball Gun", "Pink Paintball Gun", "Orange Paintball Gun", "Magenta Paintball Gun", "Lime Paintball Gun", "Light Gray Paintball Gun", "Light Blue Paintball Gun", "Green Paintball Gun", "Gray Paintball Gun", "Cyan Paintball Gun", "Brown Paintball Gun", "Blue Paintball Gun", "Black Paintball Gun", "Yellow Heavy Paintball Gun", "White Heavy Paintball Gun", "Red Heavy Paintball Gun", "Purple Heavy Paintball Gun", "Pink Heavy Paintball Gun", "Orange Heavy Paintball Gun", "Magenta Heavy Paintball Gun", "Lime Heavy Paintball Gun", "Light Gray Heavy Paintball Gun", "Light Blue Heavy Paintball Gun", "Green Heavy Paintball Gun", "Gray Heavy Paintball Gun", "Cyan Heavy Paintball Gun", "Brown Heavy Paintball Gun", "Blue Heavy Paintball Gun", "Black Heavy Paintball Gun", "Toxin Ball", "Splash Aura XP Potion", "Splash Aura XP Potion II", "Firecracker", "Rainbow Firecracker", "White Firecracker", "Orange Firecracker", "Magenta Firecracker", "Light Blue Firecracker", "Yellow Firecracker", "Lime Firecracker", "Pink Firecracker", "Gray Firecracker", "Light Gray Firecracker", "Cyan Firecracker", "Purple Firecracker", "Blue Firecracker", "Brown Firecracker", "Green Firecracker", "Red Firecracker", "Black Firecracker", "Firecracker Pebble", "Rainbow Firecracker Pebble", "White Firecracker Pebble", "Orange Firecracker Pebble", "Magenta Firecracker Pebble", "Light Blue Firecracker Pebble", "Yellow Firecracker Pebble", "Lime Firecracker Pebble", "Pink Firecracker Pebble", "Gray Firecracker Pebble", "Light Gray Firecracker Pebble", "Cyan Firecracker Pebble", "Purple Firecracker Pebble", "Blue Firecracker Pebble", "Brown Firecracker Pebble", "Green Firecracker Pebble", "Red Firecracker Pebble", "Black Firecracker Pebble", "Blinding Pebble", "Poop", "Wood Boomerang", "Stone Boomerang", "Iron Boomerang", "Gold Boomerang", "Diamond Boomerang", "Moonstone Boomerang", ...Fm.i, "67 Base Projectile", "67 Boosted Projectile", "Capitano Grenade", "Scatter Pellet", "Lucky Bomb", "Unlucky Bomb", "Swap Orb"], "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regeneration", "Arrow of Instant Healing", "Arrow of Haste", "Arrow of Shield", "Arrow of Double Jump", "Arrow of Heat Resistance", "Arrow of X-Ray Vision", "Arrow of Mining Yield", "Arrow of Brain Rot", "Arrow of Aura XP", "Bullet"];
    var Dm = Qm(8528),
      um = Qm(42277),
      Pm = Qm(44376);
    const tm = Pm.Mb / 4,
      Jm = Pm.n.PlaySound,
      Am = Pm.n.SoundReset,
      Zm = Dm.cb.ReplayFailed,
      km = Dm.cb.RecorderEvent;
    class om {
      constructor(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = mm, this.memory = xm, this.audio = Qm, this.serverIds = new Int32Array(256).fill(Pm.gd), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(Pm.u.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new Pm.db(mm, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.I3(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(mm, xm) {
        const Qm = this.eventView();
        return new Uint8Array(Qm.buffer, Qm.byteOffset + mm, xm)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return Pm.u.localId(this.apiView, 0)
      }
      localDeaths() {
        return Pm.u.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const mm = this.apiView,
          xm = Pm.u.entRenderPtr(mm, 0),
          Qm = Pm.u.entVisPtr(mm, 0),
          am = Pm.u.entCapacity(mm, 0);
        if (xm !== this.renderPtr || Qm !== this.visPtr || am !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = xm, this.visPtr = Qm, this.capacity = am, this.renderBuffer = this.buffer;
          const mm = this.memoryView(Float32Array, xm, am * tm, "the render array"),
            Xm = this.memoryView(Uint8Array, Qm, am, "the visibility array");
          this.renderCapacity = mm && Xm ? am : 0, this.render = mm && Xm ? mm : new Float32Array(0), this.vis = mm && Xm ? Xm : new Uint8Array(0)
        }
      }
      memoryView(mm, xm, Qm, am) {
        try {
          return (0, um.p)(mm, this.memory().buffer, xm, Qm, am)
        } catch (Xm) {
          return this.keepCorruption(Xm), null
        }
      }
      memoryData(mm, xm, Qm, am) {
        try {
          return (0, um.h)(this.memory().buffer, mm, xm, Qm, am)
        } catch (Xm) {
          return this.keepCorruption(Xm), null
        }
      }
      scratchData(mm, xm) {
        const Qm = this.scratch(),
          am = this.scratchView;
        return (null === am || void 0 === am ? void 0 : am.buffer) === this.memory().buffer && am.byteOffset === Qm && am.byteLength >= mm ? am : (this.scratchView = this.memoryData(Qm, mm, 8, xm), this.scratchView)
      }
      reportCorruption(mm) {
        this.keepCorruption(new um.d(mm))
      }
      keepCorruption(mm) {
        if (!(mm instanceof um.d)) throw mm;
        this.corruption ??= mm
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(mm, xm, Qm) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: am,
          len: Xm
        } = mm;
        this.eventsPtr = am, this.eventsLen = Xm, this.eventsBuffer = null;
        const Om = this.eventView();
        for (let cm = 0; cm < Xm;) {
          const mm = Om.getUint32(cm, !0),
            Qm = 65535 & mm,
            am = mm >>> 16,
            Xm = cm + Dm.ab;
          if (Qm === Pm.n.EntitySpawned) {
            var nm;
            if (am !== Pm.Qb.BYTES) throw sm(Qm, cm, am);
            const mm = Pm.Qb.serverId(Om, Xm);
            this.spawned(mm, Pm.Qb.index(Om, Xm), Pm.Qb.kind(Om, Xm)), null === (nm = xm.entityAdded) || void 0 === nm || nm.call(xm, mm)
          } else if ((Qm === Pm.n.ChunkSlot || Qm === Pm.n.EntityInfoChanged) && !(0, Pm.ve)(Qm, Om, Xm, am, xm)) throw sm(Qm, cm, am);
          cm = Xm + (0, Dm.He)(am)
        }
        try {
          var gm;
          null === (gm = xm.afterPrescan) || void 0 === gm || gm.call(xm), this.throwCorruption(), !Qm() && this.dispatch(mm, xm, Qm) && (this.throwCorruption(), this.applyListener(), void 0 !== mm.afterWalkMs && (mm.afterWalkMs = performance.now()), xm.afterWalk(mm.kind)), this.throwCorruption()
        } catch (Ym) {
          throw Ym instanceof um.d && (this.corruption ??= Ym), Ym
        } finally {
          Qm() || null !== this.corruption || this.applyDespawns(Xm, xm)
        }
      }
      applyDespawns(mm, xm) {
        const Qm = this.eventView();
        for (let Xm = 0; Xm < mm;) {
          const mm = Qm.getUint32(Xm, !0),
            Om = Xm + Dm.ab;
          if ((65535 & mm) === Pm.n.EntityDespawned && mm >>> 16 === Pm.Qb.BYTES) {
            const mm = Pm.Qb.serverId(Qm, Om);
            var am;
            if (this.despawned(mm, Pm.Qb.index(Qm, Om))) null === (am = xm.entityRemoved) || void 0 === am || am.call(xm, mm)
          }
          Xm = Om + (0, Dm.He)(mm >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(mm, xm, Qm) {
        const {
          len: am,
          net: Xm,
          netOffsets: Om
        } = mm;
        let nm = this.eventView(),
          gm = 0;
        const Ym = xm.netBatch;
        for (let om = 0; om < am;) {
          const mm = nm.getUint32(om, !0),
            Sm = 65535 & mm,
            Tm = mm >>> 16,
            rm = om + Dm.ab,
            Gm = gm < Xm.length && Om[gm] === om;
          if (Gm && null !== Ym && void 0 !== Ym && Ym.joins(Xm[gm])) {
            const mm = gm;
            let cm = rm + (0, Dm.He)(Tm);
            for (gm++; cm < am && gm < Xm.length && Om[gm] === cm && Ym.joins(Xm[gm]);) cm += Dm.ab + (0, Dm.He)(nm.getUint32(cm, !0) >>> 16), gm++;
            const Km = gm;
            if (Ym.run((() => {
                for (let am = mm; am < Km && !Qm(); am++) xm.netEvent(Xm[am])
              })), Qm()) return !1;
            nm = this.eventView(), om = cm;
            continue
          }
          let fm = !1;
          if (Gm) xm.netEvent(Xm[gm]), gm++, fm = !0;
          else if (Sm === Dm.cb.LocalPlayerBound) {
            var cm;
            if (Tm !== Dm.Ob) throw sm(Sm, om, Tm);
            null === (cm = xm.localPlayerBound) || void 0 === cm || cm.call(xm, nm.getInt32(rm, !0)), fm = !0
          } else if (Sm === Dm.cb.LocalHurt) {
            var Km;
            if (Tm !== Dm.Nb) throw sm(Sm, om, Tm);
            null === (Km = xm.localHurt) || void 0 === Km || Km.call(xm, nm.getInt32(rm, !0), nm.getFloat32(rm + 4, !0), nm.getUint32(rm + 8, !0)), fm = !0
          } else if (Sm === Dm.cb.AttackHit) {
            var ym;
            if (Tm !== Dm.m) throw sm(Sm, om, Tm);
            const mm = nm.getFloat32(rm, !0),
              Qm = nm.getFloat32(rm + 4, !0),
              am = nm.getFloat32(rm + 8, !0),
              Xm = nm.getUint32(rm + 12, !0);
            null === (ym = xm.attackHit) || void 0 === ym || ym.call(xm, mm, Qm, am, 0 !== (Xm & Dm.u.Crit), 0 !== (Xm & Dm.u.HitSelf))
          } else if (Sm === Dm.cb.PhysicsType) {
            var em;
            if (Tm !== Dm.lc) throw sm(Sm, om, Tm);
            null === (em = xm.physicsType) || void 0 === em || em.call(xm, nm.getUint32(rm, !0), nm.getInt32(rm + 4, !0)), fm = !0
          } else if (Sm === Dm.cb.VehicleEffect) {
            var Fm;
            const mm = dm(nm, rm, Tm);
            if (null === mm) throw sm(Sm, om, Tm);
            null === (Fm = xm.vehicleEffect) || void 0 === Fm || Fm.call(xm, mm.op, mm.name, mm.icon, mm.level, mm.durationMs), fm = !0
          } else if (Sm === Dm.cb.ZoomChanged) {
            var bm;
            if (Tm !== Dm.me) throw sm(Sm, om, Tm);
            null === (bm = xm.zoomChanged) || void 0 === bm || bm.call(xm, nm.getFloat32(rm, !0), nm.getUint8(rm + 4)), fm = !0
          } else if (Sm === Dm.cb.ZoomDisabled) {
            var Vm;
            if (0 !== Tm) throw sm(Sm, om, Tm);
            null === (Vm = xm.zoomDisabled) || void 0 === Vm || Vm.call(xm), fm = !0
          } else if (Sm === Dm.cb.BhopDisabled) {
            var um;
            if (0 !== Tm) throw sm(Sm, om, Tm);
            null === (um = xm.bhopDisabled) || void 0 === um || um.call(xm), fm = !0
          } else if (Sm === Dm.cb.GameCamera) {
            var tm;
            null === (tm = xm.gameCamera) || void 0 === tm || tm.call(xm, new Uint8Array(nm.buffer, nm.byteOffset + rm, Tm).slice()), fm = !0
          } else if (Sm === Pm.n.ChunkSlot || Sm === Pm.n.EntityInfoChanged);
          else if (Sm >= Jm && Sm <= Am) {
            if (this.audio && !this.audio.onAudioEvent(Sm, nm, rm, Tm)) throw sm(Sm, om, Tm)
          } else if (Sm >= Zm && Sm <= km) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(Sm, nm, rm, Tm)) throw sm(Sm, om, Tm);
              fm = !0
            }
          } else if (Sm >= Pm.sd && Sm <= Pm.ud && Sm !== Dm.cb.EnvLighting) {
            if (!(0, Pm.ve)(Sm, nm, rm, Tm, xm)) throw sm(Sm, om, Tm);
            fm = !0
          }
          if (fm) {
            if (Qm()) return !1;
            nm = this.eventView()
          }
          om = rm + (0, Dm.He)(Tm)
        }
        return !Qm()
      }
      applyListener() {
        var mm;
        if (!this.audio) return;
        const xm = Pm.u.audioViewPtr(this.apiView, 0),
          Qm = this.memory().buffer;
        let am = this.audioView;
        (null === (mm = am) || void 0 === mm ? void 0 : mm.buffer) === Qm && am.byteOffset === xm || (am = (0, um.h)(Qm, xm, Pm.y.BYTES, 8, "the audio view"), this.audioView = am), am && this.audio.applyListener(am)
      }
      indexOf(mm) {
        return this.indexById.get("number" === typeof mm ? mm : +mm)
      }
      isLocal(mm) {
        return mm !== Pm.gd && mm === Pm.u.localId(this.apiView, 0)
      }
      gJ(mm) {
        const xm = [0, 0, 0];
        return this.readPosition("number" === typeof mm ? mm : +mm, xm) ? xm : null
      }
      readPosition(mm, xm) {
        const Qm = this.apiView;
        if (void 0 !== this.indexById.get(mm) && this.isLocal(mm)) {
          for (let mm = 0; mm < 3; mm++) xm[mm] = Pm.u.localPos(Qm, 0, mm);
          return !0
        }
        return this.readDrawnPosition(mm, xm)
      }
      readDrawnPosition(mm, xm) {
        const Qm = this.apiView,
          am = this.indexById.get(mm);
        if (void 0 === am || am >= this.renderCapacity) return xm[0] = xm[1] = xm[2] = NaN, !1;
        const Xm = am * tm;
        for (let Om = 0; Om < 3; Om++) xm[Om] = this.render[Xm + Om] + Pm.u.origin(Qm, 0, Om);
        return !0
      }
      checkValid(mm) {
        return void 0 !== this.indexOf(mm)
      }
      isAlive(mm) {
        const xm = this.indexOf(mm);
        if (void 0 === xm) return null;
        if (this.ensureViews(), xm >= this.renderCapacity) return null;
        const Qm = this.vis[xm];
        return 0 === Qm ? null : 0 !== (Qm & Pm.re.Alive)
      }
      getEntityType(mm) {
        const xm = this.indexOf(mm);
        return void 0 === xm ? this.isLocal("number" === typeof mm ? mm : +mm) ? "Player" : null : Tm(this.kinds[xm])
      }
      spawned(mm, xm, Qm) {
        if (xm >= 1048576) throw new um.d(`entity ${mm} spawned at index ${xm}`);
        this.ensureIndex(xm), this.serverIds[xm] === mm && null !== this.idStr[xm] || (this.idStr[xm] = String(mm)), this.serverIds[xm] = mm, this.kinds[xm] = Qm, this.indexById.set(mm, xm)
      }
      despawned(mm, xm) {
        let Qm = !1;
        return this.indexById.get(mm) === xm && (this.indexById.delete(mm), Qm = !0), xm < this.serverIds.length && this.serverIds[xm] === mm && (this.serverIds[xm] = Pm.gd, this.kinds[xm] = 0, this.idStr[xm] = null), Qm
      }
      ensureIndex(mm) {
        const xm = this.serverIds.length;
        if (mm < xm) return;
        let Qm = 2 * xm;
        for (; Qm <= mm;) Qm *= 2;
        const am = new Int32Array(Qm).fill(Pm.gd);
        am.set(this.serverIds), this.serverIds = am;
        const Xm = new Uint16Array(Qm);
        Xm.set(this.kinds), this.kinds = Xm;
        for (let Om = xm; Om < Qm; Om++) this.idStr.push(null)
      }
      eventView() {
        const mm = this.memory().buffer;
        return mm !== this.eventsBuffer && (this.eventsBuffer = mm, this.events = new DataView(mm, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const mm = this.memory().buffer;
        this.buffer = mm, this.viewPtr < 0 && (this.viewPtr = this.core.Mq()), this.view = new DataView(mm, this.viewPtr, Pm.u.BYTES), this.rereadDirectory()
      }
    }

    function Sm(mm) {
      return mm >>> Pm.c === Pm.q.Item
    }

    function Tm(mm) {
      var xm, Qm;
      const am = mm & Pm.e;
      switch (mm >>> Pm.c) {
        case Pm.q.Lifeform:
          return null !== (xm = em.f[am]) && void 0 !== xm ? xm : null;
        case Pm.q.Throwable:
          return null !== (Qm = Vm[am]) && void 0 !== Qm ? Qm : null;
        case Pm.q.Mesh:
          return "Mesh";
        case Pm.q.Audio:
          return "AudioEntity";
        case Pm.q.Item:
          return "Item";
        default:
          return null
      }
    }
    const rm = new TextDecoder;

    function dm(mm, xm, Qm) {
      if (Qm < Dm.Sd.HEAD_BYTES) return null;
      const am = mm.getUint32(xm, !0),
        Xm = mm.getUint32(xm + 20, !0),
        Om = mm.getUint32(xm + 24, !0),
        nm = Dm.Sd.HEAD_BYTES + (0, Dm.He)(Xm);
      if (am !== Dm.Sd.UPDATE && am !== Dm.Sd.REMOVE || Xm > Qm || nm + Om > Qm) return null;
      const gm = (Qm, am) => rm.decode(new Uint8Array(mm.buffer, mm.byteOffset + xm + Qm, am)),
        Ym = mm.getFloat64(xm + 12, !0);
      return {
        op: am,
        level: mm.getFloat64(xm + 4, !0),
        durationMs: Number.isNaN(Ym) ? null : Ym,
        name: gm(Dm.Sd.HEAD_BYTES, Xm),
        icon: gm(nm, Om)
      }
    }

    function sm(mm, xm, Qm) {
      return new um.d(`event ${mm} at ${xm} of ${Qm} bytes`)
    }
    var Gm = Qm(43041),
      fm = Qm(715),
      hm = Qm(44467);
    var Um = Qm(14132),
      Nm = Qm(42900),
      wm = Qm(2711),
      Im = Qm(13502),
      Em = Qm(44748),
      Bm = Qm(2651),
      pm = Qm(42797);
    const lm = ["linear", "easeIn", "easeOut", "easeInOut"],
      Mm = ["feet", "eye"],
      im = ["movement", "camera", "cursor"],
      Wm = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud", "switchSeq"];

    function jm(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (mm === xm || Number.isNaN(mm) && Number.isNaN(xm)) return !0;
      if ("object" !== typeof mm || "object" !== typeof xm || null === mm || null === xm || Array.isArray(mm) !== Array.isArray(xm)) return !1;
      const am = mm,
        Xm = xm;
      for (const Om of new Set([...Object.keys(am), ...Object.keys(Xm)]))
        if (!Qm.includes(Om) && !jm(am[Om], Xm[Om])) return !1;
      return !0
    }
    const qm = 1e4,
      zm = 10,
      Lm = 120,
      Cm = 128,
      Rm = 5e3,
      Hm = 1e4,
      mx = 5e3,
      xx = 200,
      Qx = 333,
      ax = 180,
      Xx = 64,
      Ox = 6e5,
      nx = 64,
      gx = 128,
      Yx = 360,
      vx = 90,
      cx = 1e6,
      Kx = 1e-6,
      yx = -1,
      ex = 2,
      Fx = "#000000";
    var bx = Qm(43091);

    function Vx(mm, xm, Qm, am) {
      if (!(am > 0)) return xm;
      const Xm = xm > mm ? Math.min(xm, mm + Qm / am) : Math.max(xm, mm - Qm / am);
      return Math.abs(xm - Xm) < 1e-9 ? xm : Xm
    }
    class Dx {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.xJ = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: Fx,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(mm) {
        !this.isGoingOut() && this.sinceTurnMs < Qx ? this.waiting = {
          turn: "out",
          transition: mm
        } : (this.waiting = null, this.startOut(mm))
      }
      fadeIn(mm) {
        this.isGoingOut() ? this.sinceTurnMs < Qx ? this.waiting = {
          turn: "in",
          minMs: mm
        } : (this.waiting = null, this.startIn(mm)) : this.waiting = null
      }
      advance(mm) {
        const xm = this.waiting;
        if (null === xm) return this.step(mm);
        const Qm = Qx - this.sinceTurnMs;
        if (Qm > mm) return this.step(mm);
        const am = this.step(Qm);
        return this.waiting = null, "out" === xm.turn ? this.startOut(xm.transition) : this.startIn(xm.minMs), this.step(mm - Qm) || am
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(mm) {
        ("in" === this.phase || null === this.phase && this.clearMs < Qx) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = mm.colour), this.outMs = mm.outMs, this.holdMs = mm.holdMs, this.inMs = mm.inMs
      }
      startIn(mm) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(mm, this.inMs)
      }
      step(mm) {
        const xm = this.screen;
        this.sinceTurnMs += mm, null === this.phase && (this.clearMs += mm);
        let Qm = !1,
          am = mm;
        if ("out" === this.phase) {
          const Xm = (1 - xm.alpha) * this.outMs;
          if (xm.alpha = Vx(xm.alpha, 1, mm, this.outMs), xm.alpha < 1) return !1;
          this.phase = "hold", this.xJ = 0, am = Math.max(0, mm - Xm), Qm = !0
        }
        let Xm = mm;
        if ("hold" === this.phase) {
          this.xJ += am;
          const mm = Math.min(this.xJ - this.holdMs, this.sinceTurnMs - Qx);
          if (mm < 0 || Qm) return Qm;
          this.phase = "in", this.sinceTurnMs = mm, Xm = mm
        }
        return "in" === this.phase && (xm.alpha = Vx(xm.alpha, 0, Xm, this.inMs), xm.alpha <= 0 && (this.phase = null, this.clearMs = 0)), Qm
      }
    }
    const ux = {
      jU: 0,
      mN: 0
    };

    function Px(mm, xm) {
      return xm[0] = mm[0], xm[1] = mm[1], xm[2] = mm[2], xm
    }

    function tx(mm, xm) {
      return Px(mm.position, xm.position), xm.heading = mm.heading, xm.pitch = mm.pitch, xm.fov = mm.fov, xm
    }

    function Jx(mm, xm) {
      return Array.isArray(mm) && mm.length === xm && mm.every(Number.isFinite)
    }

    function Ax(mm) {
      return Jx(mm.position, 3) && Number.isFinite(mm.heading) && Number.isFinite(mm.pitch) && Number.isFinite(mm.fov)
    }
    const Zx = lm,
      kx = im,
      ox = Mm;

    function Sx(mm, xm, Qm, am) {
      return Number.isFinite(mm) ? Math.min(Qm, Math.max(xm, mm)) : am
    }

    function Tx(mm, xm, Qm) {
      return void 0 !== mm && Number.isFinite(mm) ? Math.min(Qm, Math.max(xm, mm)) : void 0
    }

    function rx(mm) {
      const xm = cx;
      return [Math.min(xm, Math.max(-xm, mm[0])), Math.min(xm, Math.max(-xm, mm[1])), Math.min(xm, Math.max(-xm, mm[2]))]
    }

    function dx(mm) {
      return "string" === typeof mm ? mm : Jx(mm, 3) ? rx(mm) : void 0
    }
    const sx = new RegExp("^-[1-9][0-9]*$");

    function Gx(mm) {
      return "string" === typeof mm && sx.test(mm)
    }

    function fx(mm) {
      const xm = [];
      if (!Array.isArray(mm)) return xm;
      for (const Qm of mm.slice(0, nx)) {
        const mm = dx(Qm);
        void 0 === mm || "string" === typeof mm && !Gx(mm) || xm.push(mm)
      }
      return xm
    }

    function hx(mm) {
      if (!Jx(mm, 3)) return;
      const xm = Math.max(Math.abs(mm[0]), Math.abs(mm[1]), Math.abs(mm[2])),
        Qm = Math.hypot(mm[0] / xm, mm[1] / xm, mm[2] / xm);
      return 0 === xm || xm * Qm < Kx ? void 0 : [mm[0] / xm / Qm, mm[1] / xm / Qm, mm[2] / xm / Qm]
    }

    function Ux(mm) {
      if (void 0 !== mm) return "string" === typeof mm ? Zx.includes(mm) ? mm : void 0 : Jx(mm, 4) ? [Sx(mm[0], 0, 1, 0), Sx(mm[1], yx, ex, 0), Sx(mm[2], 0, 1, 1), Sx(mm[3], yx, ex, 1)] : "linear"
    }

    function Nx(mm) {
      if (mm) return {
        maxYaw: Sx(mm.maxYaw, 0, ax, 0),
        maxPitch: Sx(mm.maxPitch, 0, ax, 0),
        returnMs: Tx(mm.returnMs, 0, Hm)
      }
    }
    const wx = new RegExp("^#[0-9a-fA-F]{6}$");

    function Ix(mm) {
      var xm;
      if ("object" !== typeof mm || null === mm) return;
      const Qm = mx,
        am = xx;
      return {
        colour: "string" === typeof mm.colour && wx.test(mm.colour) ? mm.colour : Fx,
        outMs: Sx(mm.outMs, am, Qm, am),
        holdMs: Sx(null !== (xm = mm.holdMs) && void 0 !== xm ? xm : 0, 0, Qm, 0),
        inMs: Sx(mm.inMs, am, Qm, am)
      }
    }

    function Ex(mm) {
      return !0 === mm || void 0
    }

    function Bx(mm) {
      if ("object" !== typeof mm || null === mm) return !1;
      const xm = mm.lookAt;
      return Number.isFinite(mm.timeMs) && Jx(mm.position, 3) && (void 0 === xm || "string" === typeof xm || Jx(xm, 3))
    }

    function px(mm) {
      return {
        ...mm,
        timeMs: Sx(mm.timeMs, 0, Ox, 0),
        position: rx(mm.position),
        lookAt: dx(mm.lookAt),
        lookDirection: hx(mm.lookDirection),
        fov: Tx(mm.fov, zm, Lm),
        easing: Ux(mm.easing)
      }
    }

    function lx(mm) {
      const xm = [];
      if (!Array.isArray(mm)) return xm;
      for (const Qm of mm.slice(0, Xx)) {
        if (!Bx(Qm)) continue;
        const mm = px(Qm);
        (0 === xm.length || mm.timeMs > xm[xm.length - 1].timeMs) && xm.push(mm)
      }
      return xm
    }
    var Mx = Qm(43094),
      ix = Qm(4830);

    function Wx(mm, xm) {
      for (let Qm = 0; Qm < xm.length; Qm++) xm[Qm] = mm[Qm]
    }

    function jx(mm, xm) {
      var Qm;
      return null !== (Qm = mm.fov) && void 0 !== Qm ? Qm : xm.getDefaultFov()
    }

    function qx(mm, xm, Qm, am, Xm) {
      const Om = 2 / am,
        nm = Math.exp(-Om * Xm);
      for (let gm = 0; gm < mm.length; gm++) {
        const am = mm[gm] - Qm[gm],
          Ym = (xm[gm] + Om * am) * Xm;
        mm[gm] = Qm[gm] + (am + Ym) * nm, xm[gm] = (xm[gm] - Om * Ym) * nm
      }
    }
    class zx {
      constructor(mm, xm, Qm, am) {
        var Xm, Om, nm, gm, Ym;
        this.settings = mm, this.Jy = xm, this.targets = Qm, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.uG = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, pm.r)((0, Bm.g)(null !== (Xm = mm.viewHeading) && void 0 !== Xm ? Xm : 0)),
          pitch: (0, pm.l)((0, Bm.g)(null !== (Om = mm.viewElevation) && void 0 !== Om ? Om : 45))
        }, this.closestDistance = null !== (nm = mm.closestDistance) && void 0 !== nm ? nm : Math.min(6, null !== (gm = mm.furthestDistance) && void 0 !== gm ? gm : 1 / 0), this.furthestDistance = null !== (Ym = mm.furthestDistance) && void 0 !== Ym ? Ym : Math.max(64, this.closestDistance);
        const cm = (0, pm.i)(this.base.heading, this.base.pitch, this.forward),
          Km = am.position,
          ym = this.closestDistance;
        this.goal = [Km[0] + cm[0] * ym, Km[1] + cm[1] * ym, Km[2] + cm[2] * ym, ym, this.base.heading, this.base.pitch]
      }
      update(mm, xm, Qm) {
        var am, Xm;
        this.placeGoal(null !== (am = this.settings.fov) && void 0 !== am ? am : this.Jy.getBaseFov()), this.goal[4] = (0, pm.z)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const Om = null !== (Xm = this.settings.smoothMs) && void 0 !== Xm ? Xm : 400;
        !this.started || Om < 1 ? (Wx(this.goal, this.smoothed), this.uG.fill(0), this.started = !0) : qx(this.smoothed, this.uG, this.goal, Om, mm), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, pm.l)(this.smoothed[5]), xm.apply(this.angles, Qm);
        const nm = (0, pm.i)(Qm.heading, Qm.pitch, this.forward);
        for (let gm = 0; gm < 3; gm++) Qm.position[gm] = this.smoothed[gm] - nm[gm] * this.smoothed[3];
        Qm.fov = jx(this.settings, this.Jy)
      }
      continueFrom(mm) {
        mm instanceof zx && (Wx(mm.goal, this.goal), Wx(mm.smoothed, this.smoothed), Wx(mm.uG, this.uG), this.framedTargets = mm.framedTargets, this.started = mm.started)
      }
      reset() {
        this.uG.fill(0), this.started = !1
      }
      placeGoal(mm) {
        var xm;
        let Qm = 0;
        for (const cm of this.settings.targets) {
          const mm = this.targets.currentAimPoint(cm);
          mm && Px(mm, this.pointAt(Qm++))
        }
        if (Qm > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const mm = this.targets.aimPoint(this.Jy.localPlayerId);
          mm && Px(mm, this.pointAt(Qm++))
        }
        const am = this.goal;
        if (0 === Qm) return void(am[3] = this.withinDistances(am[3]));
        for (let cm = 0; cm < 3; cm++) {
          let mm = 1 / 0,
            xm = -1 / 0;
          for (let am = 0; am < Qm; am++) mm = Math.min(mm, this.points[am][cm]), xm = Math.max(xm, this.points[am][cm]);
          am[cm] = (mm + xm) / 2
        }
        let Xm = 0;
        for (let cm = 0; cm < Qm; cm++) {
          const mm = this.points[cm];
          Xm = Math.max(Xm, Math.hypot(mm[0] - am[0], mm[1] - am[1], mm[2] - am[2]))
        }
        const Om = Math.tan((0, Bm.g)(mm) / 2),
          nm = Math.atan(Om * (!0 === this.settings.letterbox ? ix.f : 1)),
          gm = Math.atan(Om * this.Jy.getAspectRatio()),
          Ym = (Xm + (null !== (xm = this.settings.padding) && void 0 !== xm ? xm : 2)) / Math.sin(Math.min(nm, gm));
        am[3] = this.withinDistances(Ym)
      }
      withinDistances(mm) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, mm))
      }
      pointAt(mm) {
        return mm === this.points.length && this.points.push([0, 0, 0]), this.points[mm]
      }
    }
    class Lx {
      constructor(mm) {
        this.limits = mm, this.yawOffset = 0, this.pitchOffset = 0, this.zN = 0, this.pointedAt = null
      }
      continueFrom(mm) {
        this.limits && (this.yawOffset = mm.yawOffset, this.pitchOffset = mm.pitchOffset, this.zN = mm.zN)
      }
      update(mm, xm) {
        const Qm = this.limits;
        if (!Qm) return;
        const am = Number.isFinite(xm.jU) ? xm.jU : 0,
          Xm = Number.isFinite(xm.mN) ? xm.mN : 0;
        if (xm.pointedAt) this.zN = 0, this.pointedAt = {
          heading: xm.pointedAt.heading,
          pitch: xm.pointedAt.pitch
        };
        else if (0 !== am || 0 !== Xm) this.zN = 0, this.yawOffset += am, this.pitchOffset += Xm;
        else {
          const xm = Math.max(0, this.zN + mm - 200) - Math.max(0, this.zN - 200);
          if (this.zN += mm, void 0 !== Qm.returnMs && xm > 0) {
            const mm = Qm.returnMs > 0 ? Math.exp(-3 * xm / Qm.returnMs) : 0;
            this.yawOffset *= mm, this.pitchOffset *= mm
          }
        }
        this.clampOffsets(Qm)
      }
      clampOffsets(mm) {
        if (mm.maxYaw >= 180) this.yawOffset = (0, pm.v)(0, this.yawOffset);
        else {
          const xm = (0, Bm.g)(mm.maxYaw);
          this.yawOffset = Math.max(-xm, Math.min(xm, this.yawOffset))
        }
        const xm = (0, Bm.g)(mm.maxPitch);
        this.pitchOffset = Math.max(-xm, Math.min(xm, this.pitchOffset))
      }
      apply(mm, xm) {
        this.pointedAt && this.limits && (this.yawOffset = (0, pm.v)(mm.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - mm.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const Qm = (0, pm.l)(mm.pitch + this.pitchOffset);
        this.pitchOffset = Qm - mm.pitch, xm.heading = (0, pm.r)(mm.heading + this.yawOffset), xm.pitch = Qm
      }
      unapply(mm, xm) {
        xm.heading = (0, pm.r)(mm.heading - this.yawOffset), xm.pitch = (0, pm.l)(mm.pitch - this.pitchOffset)
      }
    }
    const Cx = 1e-6;

    function Rx(mm) {
      return Math.sqrt(mm[0] * mm[0] + mm[1] * mm[1] + mm[2] * mm[2])
    }

    function Hx(mm, xm, Qm, am, Xm) {
      const Om = Xm * Xm,
        nm = Om * Xm;
      return (2 * nm - 3 * Om + 1) * mm + (nm - 2 * Om + Xm) * xm + (-2 * nm + 3 * Om) * Qm + (nm - Om) * am
    }

    function mQ(mm, xm, Qm, am, Xm) {
      const Om = Xm * Xm;
      return (6 * Om - 6 * Xm) * mm + (3 * Om - 4 * Xm + 1) * xm + (-6 * Om + 6 * Xm) * Qm + (3 * Om - 2 * Xm) * am
    }

    function xQ(mm, xm) {
      const Qm = xm[0] - mm[0],
        am = xm[1] - mm[1],
        Xm = xm[2] - mm[2];
      return Math.sqrt(Qm * Qm + am * am + Xm * Xm)
    }

    function QQ(mm, xm, Qm, am, Xm, Om) {
      for (let nm = 0; nm < 3; nm++) Om[nm] = Xm ? mm[nm] * am : Qm[nm] - xm[nm];
      return Xm && function(mm, xm) {
        const Qm = Rx(mm);
        if (Qm > xm) {
          const am = xm / Qm;
          mm[0] *= am, mm[1] *= am, mm[2] *= am
        }
      }(Om, 3 * xQ(xm, Qm)), Om
    }

    function aQ(mm, xm, Qm, am) {
      for (let Xm = 0; Xm < 3; Xm++) am[Xm] = 6 * (xm[Xm] - mm[Xm]) - 2 * Qm[Xm];
      if (Rx(am) < Cx)
        for (let Xm = 0; Xm < 3; Xm++) am[Xm] = xm[Xm] - mm[Xm];
      return am
    }

    function XQ(mm, xm) {
      return [2 * xm[0] - mm[0], 2 * xm[1] - mm[1], 2 * xm[2] - mm[2]]
    }

    function OQ(mm, xm, Qm, am, Xm, Om, nm) {
      if (!Om && !nm) return 0;
      const gm = Om ? mm : 2 * xm - Qm,
        Ym = nm ? Qm : 2 * xm - mm,
        cm = Om ? am : Xm,
        Km = nm ? Xm : am,
        ym = (xm - gm) / cm,
        em = (Ym - xm) / Km;
      if (ym * em <= 0) return 0;
      const Fm = (Ym - gm) / (cm + Km),
        bm = 3 * Math.min(Math.abs(ym), Math.abs(em));
      return Math.max(-bm, Math.min(bm, Fm))
    }

    function nQ(mm, xm, Qm, am, Xm, Om, nm) {
      const {
        u: gm,
        segmentMs: Ym
      } = mm;
      if (!mm.curved) return Qm + (am - Qm) * gm;
      return Hx(Qm, OQ(xm, Qm, am, mm.beforeMs, Ym, Om, !0) * Ym, am, OQ(Qm, am, Xm, Ym, mm.afterMs, !0, nm) * Ym, gm)
    }

    function gQ(mm) {
      return Math.abs(mm.pitch) >= pm.b
    }
    class YQ {
      constructor(mm, xm, Qm, am, Xm) {
        this.nodes = mm, this.prevNodes = Qm, this.nextNodes = am, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = mm.map(((mm, Qm) => this.nodeTangent(xm, Xm, Qm)))
      }
      sample(mm, xm, Qm) {
        const {
          index: am,
          toIndex: Xm,
          segmentMs: Om,
          curved: nm
        } = mm, gm = this.fromAngles, Ym = this.toAngles, cm = this.nodeAngles(am, Qm.position, xm, gm), Km = this.nodeAngles(Xm, Qm.position, xm, Ym);
        if (Om > 0 && "aim" !== cm && "aim" !== Km && this.liveTangent(mm, gm)) return Qm.heading = (0, pm.r)(gm.heading), void(Qm.pitch = gm.pitch);
        if ("none" === cm && "none" === Km) return;
        !nm && Om > 0 && ("tangent" === cm && this.liveTangent(mm, gm), "tangent" === Km && this.liveTangent(mm, Ym)), "none" === cm ? (0, pm.m)(Ym, gm) : "none" === Km && (0, pm.m)(gm, Ym);
        const ym = nm && mm.beforeIndex >= 0 && "none" !== this.nodeAngles(mm.beforeIndex, Qm.position, xm, this.beforeAngles),
          em = nm && mm.afterIndex >= 0 && "none" !== this.nodeAngles(mm.afterIndex, Qm.position, xm, this.afterAngles),
          Fm = (0, pm.z)(gm.heading, Ym.heading),
          bm = nQ(mm, ym ? (0, pm.z)(gm.heading, this.beforeAngles.heading) : 0, gm.heading, Fm, em ? (0, pm.z)(Fm, this.afterAngles.heading) : 0, ym, em);
        Qm.heading = (0, pm.r)(bm), Qm.pitch = (0, pm.l)(nQ(mm, this.beforeAngles.pitch, gm.pitch, Ym.pitch, this.afterAngles.pitch, ym, em))
      }
      nodeAngles(mm, xm, Qm, am) {
        const Xm = this.rawNodeAngles(mm, xm, Qm, am);
        return "none" !== Xm && gQ(am) && !this.borrowHeading(this.prevNodes[mm], xm, Qm, am) && this.borrowHeading(this.nextNodes[mm], xm, Qm, am), Xm
      }
      borrowHeading(mm, xm, Qm, am) {
        const Xm = this.borrowedAngles;
        return !(mm < 0 || "none" === this.rawNodeAngles(mm, xm, Qm, Xm) || gQ(Xm)) && (am.heading = Xm.heading, !0)
      }
      rawNodeAngles(mm, xm, Qm, am) {
        const Xm = this.nodes[mm].keyframe;
        if (Xm.lookDirection) return (0, pm.n)(Xm.lookDirection, am), "aim";
        if (void 0 !== Xm.lookAt) {
          const mm = Qm(Xm.lookAt);
          if (mm) return (0, pm.o)(xm, mm, am), "aim"
        }
        const Om = this.tangents[mm];
        return Om ? ((0, pm.m)(Om, am), "tangent") : "none"
      }
      liveTangent(mm, xm) {
        const Qm = this.nodes[mm.index].position,
          am = this.nodes[mm.toIndex].position,
          Xm = this.derivative;
        for (let Om = 0; Om < 3; Om++) Xm[Om] = mQ(Qm[Om], mm.fromTangent[Om], am[Om], mm.toTangent[Om], mm.u);
        return Rx(Xm) > 1e-9 ? ((0, pm.n)(Xm, xm), !0) : !(xQ(Qm, am) < Cx) && ((0, pm.n)(aQ(Qm, am, mm.u < .5 ? mm.toTangent : mm.fromTangent, Xm), xm), !0)
      }
      nodeTangent(mm, xm, Qm) {
        var am;
        const Xm = mm[Qm];
        if (Rx(Xm) > 1e-9) return (0, pm.n)(Xm, {
          heading: 0,
          pitch: 0
        });
        const Om = null !== (am = this.restDirectionTo(Qm, Qm + 1, mm, xm)) && void 0 !== am ? am : this.restDirectionTo(Qm, Qm - 1, mm, xm);
        return Om ? (0, pm.n)(Om, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(mm, xm, Qm, am) {
        const Xm = this.nodes[mm],
          Om = this.nodes[xm];
        if (!Om || xQ(Xm.position, Om.position) < Cx) return null;
        const [nm, gm] = xm > mm ? [Xm, Om] : [Om, Xm], Ym = QQ(Qm[xm], nm.position, gm.position, gm.timeMs - nm.timeMs, am, [0, 0, 0]);
        return aQ(nm.position, gm.position, Ym, [0, 0, 0])
      }
    }

    function vQ(mm, xm) {
      const Qm = mm.lookDirection || xm.lookDirection ? function(mm, xm) {
        if (!mm || !xm) return mm === xm;
        const Qm = Rx(mm),
          am = Rx(xm);
        return Math.hypot(mm[0] / Qm - xm[0] / am, mm[1] / Qm - xm[1] / am, mm[2] / Qm - xm[2] / am) < Cx
      }(mm.lookDirection, xm.lookDirection) : (am = mm.lookAt, Xm = xm.lookAt, "object" !== typeof am || "object" !== typeof Xm ? am === Xm : xQ(am, Xm) < Cx);
      var am, Xm;
      return xQ(mm.position, xm.position) < Cx && mm.fov === xm.fov && Qm
    }
    class cQ {
      constructor(mm, xm, Qm) {
        if (this.smooth = xm, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === mm.length) throw new Error("A camera path needs at least one keyframe");
        for (let nm = 1; nm < mm.length; nm++)
          if (!(mm[nm].timeMs > mm[nm - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = mm.map((mm => {
          var xm;
          return {
            timeMs: mm.timeMs,
            position: [...mm.position],
            keyframe: mm,
            easing: (0, bx.m)(null !== (xm = mm.easing) && void 0 !== xm ? xm : "linear")
          }
        }));
        const am = this.nodes[0],
          Xm = this.nodes[this.nodes.length - 1],
          Om = Qm && this.nodes.length > 1;
        Om && !vQ(am.keyframe, Xm.keyframe) && this.nodes.push({
          ...am,
          timeMs: Xm.timeMs + (Xm.timeMs - am.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = Om ? this.nodes[this.nodes.length - 1].timeMs - am.timeMs : 0, this.prevNodes = this.nodes.map(((mm, xm) => this.neighbour(xm, -1))), this.nextNodes = this.nodes.map(((mm, xm) => this.neighbour(xm, 1))), this.prevGaps = this.prevNodes.map(((mm, xm) => mm >= 0 ? this.gapMs(xm, -1) : 0)), this.nextGaps = this.nextNodes.map(((mm, xm) => mm >= 0 ? this.gapMs(xm, 1) : 0)), this.velocities = this.nodes.map(((mm, xm) => {
          const Qm = this.prevNodes[xm],
            am = this.nextNodes[xm];
          return function(mm, xm, Qm, am, Xm, Om) {
            if (Om[0] = 0, Om[1] = 0, Om[2] = 0, !mm && !Qm) return Om;
            const nm = null !== mm && void 0 !== mm ? mm : XQ(null !== Qm && void 0 !== Qm ? Qm : xm, xm),
              gm = null !== Qm && void 0 !== Qm ? Qm : XQ(null !== mm && void 0 !== mm ? mm : xm, xm),
              Ym = mm ? am : Xm,
              cm = Qm ? Xm : am,
              Km = xQ(nm, xm),
              ym = xQ(xm, gm);
            if (Km < Cx || ym < Cx) return Om;
            const em = Math.sqrt(Km),
              Fm = Math.sqrt(ym),
              bm = (em + Fm) / (Ym + cm);
            for (let Vm = 0; Vm < 3; Vm++) {
              const mm = (xm[Vm] - nm[Vm]) / em - (gm[Vm] - nm[Vm]) / (em + Fm) + (gm[Vm] - xm[Vm]) / Fm;
              Om[Vm] = mm * bm
            }
            return Om
          }(Qm >= 0 ? this.nodes[Qm].position : null, mm.position, am >= 0 ? this.nodes[am].position : null, this.prevGaps[xm], this.nextGaps[xm], [0, 0, 0])
        })), this.aim = new YQ(this.nodes, this.velocities, this.prevNodes, this.nextNodes, xm)
      }
      sample(mm, xm, Qm, am) {
        const Xm = this.findSegment(this.pathTime(mm));
        this.samplePosition(Xm, am.position), this.aim.sample(Xm, xm, am);
        const {
          beforeIndex: Om,
          afterIndex: nm
        } = Xm;
        am.fov = nQ(Xm, Om >= 0 ? this.fovAt(Om, Qm) : 0, this.fovAt(Xm.index, Qm), this.fovAt(Xm.toIndex, Qm), nm >= 0 ? this.fovAt(nm, Qm) : 0, Om >= 0, nm >= 0)
      }
      pathTime(mm) {
        const xm = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || mm <= xm) return mm;
        const Qm = mm - xm;
        return xm + Qm - this.loopMs * Math.floor(Qm / this.loopMs)
      }
      findSegment(mm) {
        const xm = this.nodes,
          Qm = this.segment;
        let am = Qm.index;
        for (mm < xm[am].timeMs && (am = 0); am < xm.length - 2 && xm[am + 1].timeMs <= mm;) am++;
        const Xm = Math.min(am + 1, xm.length - 1),
          Om = xm[Xm].timeMs - xm[am].timeMs;
        return Qm.index = am, Qm.toIndex = Xm, Qm.segmentMs = Om, Qm.u = Om > 0 ? (0, bx.l)((mm - xm[am].timeMs) / Om, xm[am].easing) : 1, Qm.curved = this.smooth && Om > 0, Qm.beforeIndex = this.prevNodes[am], Qm.afterIndex = this.nextNodes[Xm], Qm.beforeMs = this.prevGaps[am], Qm.afterMs = this.nextGaps[Xm], Qm
      }
      samplePosition(mm, xm) {
        const {
          fromTangent: Qm,
          toTangent: am,
          curved: Xm
        } = mm, Om = this.nodes[mm.index].position, nm = this.nodes[mm.toIndex].position;
        QQ(this.velocities[mm.index], Om, nm, mm.segmentMs, Xm, Qm), QQ(this.velocities[mm.toIndex], Om, nm, mm.segmentMs, Xm, am);
        const gm = mm.u;
        for (let Ym = 0; Ym < 3; Ym++) xm[Ym] = Xm ? Hx(Om[Ym], Qm[Ym], nm[Ym], am[Ym], gm) : Om[Ym] + (nm[Ym] - Om[Ym]) * gm
      }
      fovAt(mm, xm) {
        var Qm;
        return null !== (Qm = this.nodes[mm].keyframe.fov) && void 0 !== Qm ? Qm : xm
      }
      neighbour(mm, xm) {
        const Qm = this.nodes.length - 1,
          am = mm + xm;
        return am >= 0 && am <= Qm ? am : this.loopMs <= 0 || Qm < 2 ? -1 : am < 0 ? Qm - 1 : 1
      }
      gapMs(mm, xm) {
        const Qm = this.nodes.length - 1;
        if (1 === xm) {
          const xm = mm === Qm ? 0 : mm;
          return this.nodes[xm + 1].timeMs - this.nodes[xm].timeMs
        }
        const am = 0 === mm ? Qm : mm;
        return this.nodes[am].timeMs - this.nodes[am - 1].timeMs
      }
    }

    function KQ(mm, xm, Qm) {
      return null !== Qm && Number.isFinite(Qm) ? (mm.set(xm, Qm), Qm) : mm.get(xm)
    }
    class yQ {
      constructor(mm) {
        this.Jy = mm, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = xm => mm.getEntityPosition(xm), this.readAimPoint = xm => mm.getEntityAimPoint(xm)
      }
      aimPoint(mm) {
        return "string" !== typeof mm ? Jx(mm, 3) ? mm : null : this.resolve(mm, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(mm) {
        const xm = "string" === typeof mm ? this.Jy.getEntityAimPoint(mm) : mm;
        return xm && Jx(xm, 3) ? xm : null
      }
      feetPosition(mm) {
        return this.resolve(mm, this.readFeet, this.lastFeet)
      }
      heading(mm) {
        const xm = KQ(this.lastHeadings, mm, this.Jy.getEntityHeading(mm));
        return void 0 !== xm ? xm : mm === this.Jy.localPlayerId ? 0 : this.heading(this.Jy.localPlayerId)
      }
      pitch(mm) {
        var xm;
        return null !== (xm = KQ(this.lastPitches, mm, this.Jy.getEntityPitch(mm))) && void 0 !== xm ? xm : 0
      }
      lookHeading(mm) {
        var xm;
        return null !== (xm = KQ(this.lastLookHeadings, mm, this.Jy.getEntityLookHeading(mm))) && void 0 !== xm ? xm : this.heading(mm)
      }
      resolve(mm, xm, Qm) {
        const am = xm(mm);
        let Xm = Qm.get(mm);
        return am && Jx(am, 3) ? (Xm || (Xm = [0, 0, 0], Qm.set(mm, Xm)), Xm[0] = am[0], Xm[1] = am[1], Xm[2] = am[2], Xm) : Xm || (mm === this.Jy.localPlayerId ? null : this.resolve(this.Jy.localPlayerId, xm, Qm))
      }
    }
    const eQ = 20 * Math.PI / 180,
      FQ = Math.cos(eQ);
    class bQ {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(mm, xm, Qm, am) {
        this.advance(am);
        const Xm = this.slice;
        mm < xm && (mm < this.nearest[Xm] || !this.holdsAlong(Xm, Qm)) && (this.nearest[Xm] = mm, this.nearestDir.set(Qm, 3 * Xm));
        let Om = Math.min(mm, xm);
        for (let Ym = 0; Ym < 8; Ym++) this.nearest[Ym] < Om && this.holdsAlong(Ym, Qm) && (Om = this.nearest[Ym]);
        const nm = this.distance,
          gm = nm < 0 || Om <= nm ? Om : Om + (nm - Om) * Math.exp(-am / 150);
        return xm - gm < .001 ? (this.reset(), xm) : (this.distance = gm, gm)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      Dmm(mm) {
        this.distance = mm.distance, this.nearest.set(mm.nearest), this.nearestDir.set(mm.nearestDir), this.slice = mm.slice, this.sliceLeftMs = mm.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(mm, xm) {
        const Qm = 3 * mm;
        return xm[0] * this.nearestDir[Qm] + xm[1] * this.nearestDir[Qm + 1] + xm[2] * this.nearestDir[Qm + 2] >= FQ
      }
      advance(mm) {
        if (mm >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= mm; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function VQ(mm) {
      return {
        heading: mm.heading,
        pitch: mm.pitch
      }
    }

    function DQ(mm, xm) {
      Number.isFinite(mm.heading) && Number.isFinite(mm.pitch) || (0, pm.m)(xm, mm)
    }

    function uQ(mm, xm, Qm, am, Xm) {
      if (xm) return void(0, pm.n)(xm, Xm);
      const Om = am.aimPoint(Qm);
      Om && (0, pm.o)(mm, Om, Xm)
    }
    class PQ {
      constructor(mm, xm, Qm, am) {
        this.settings = mm, this.Jy = xm, this.targets = Qm, this.base = void 0, this.base = VQ(am)
      }
      update(mm, xm, Qm) {
        var am;
        const Xm = this.settings;
        Px(Xm.position, Qm.position), uQ(Xm.position, Xm.lookDirection, null !== (am = Xm.lookAt) && void 0 !== am ? am : this.Jy.localPlayerId, this.targets, this.base), xm.apply(this.base, Qm), Qm.fov = jx(Xm, this.Jy)
      }
      continueFrom(mm) {
        mm instanceof PQ && (0, pm.m)(mm.base, this.base)
      }
      reset(mm) {
        DQ(this.base, mm)
      }
    }
    class tQ {
      constructor(mm, xm, Qm, am) {
        this.settings = mm, this.Jy = xm, this.targets = Qm, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.uG = [0, 0, 0], this.started = !1, this.pull = new bQ, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new Mx.e, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = VQ(am), this.goal = [...am.position]
      }
      update(mm, xm, Qm, am) {
        var Xm, Om;
        const nm = this.settings,
          gm = null !== (Xm = nm.target) && void 0 !== Xm ? Xm : this.Jy.localPlayerId,
          Ym = this.targets.feetPosition(gm),
          cm = "eye" === nm.anchor,
          Km = cm && !nm.lookDirection && void 0 === nm.lookAt;
        this.drag.update(am);
        let ym = !1;
        var em, Fm;
        Ym && (ym = this.foundFeet && xQ(this.lastFeet, Ym) > 32 + .1 * mm, Px(Ym, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (em = cm ? this.targets.aimPoint(gm) : null) && void 0 !== em ? em : Ym, gm), Km || this.drag.orbit(this.goal, null !== (Fm = this.targets.aimPoint(gm)) && void 0 !== Fm ? Fm : Ym));
        const bm = null !== (Om = nm.smoothMs) && void 0 !== Om ? Om : 0;
        !this.started || bm < 1 || ym ? (Px(this.goal, this.smoothed), this.uG.fill(0), this.started = !0) : qx(this.smoothed, this.uG, this.goal, bm, mm), ym && this.pull.reset(), Px(this.smoothed, Qm.position);
        const Vm = !0 === nm.avoidTerrain ? this.pullIn(gm, mm, Qm) : 1;
        let Dm = this.goal;
        if ("target" === nm.offsetSpace) Dm = Qm.position;
        else if (Vm < 1) {
          Dm = this.aimOrigin;
          for (let mm = 0; mm < 3; mm++) Dm[mm] = Qm.position[mm] + (this.goal[mm] - this.smoothed[mm]) * Vm
        }
        if (Km) {
          const xm = this.targets.lookHeading(gm),
            Qm = this.targets.pitch(gm),
            am = 1 - Math.exp(-mm / 50),
            Xm = (0, pm.r)(this.eyeHeading + (0, pm.v)(this.eyeHeading, xm) * am),
            Om = this.eyePitch + (Qm - this.eyePitch) * am,
            nm = gm !== this.Jy.localPlayerId && Number.isFinite(Xm) && Number.isFinite(Om) && !ym;
          this.eyeHeading = nm ? Xm : (0, pm.r)(xm), this.eyePitch = nm ? Om : Qm, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var um;
          this.eyeHeading = NaN, this.eyePitch = NaN, uQ(Dm, nm.lookDirection, null !== (um = nm.lookAt) && void 0 !== um ? um : gm, this.targets, this.base)
        }
        xm.apply(Km && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, Qm), Qm.fov = jx(nm, this.Jy)
      }
      continueFrom(mm) {
        mm instanceof tQ && jm(mm.settings.target, this.settings.target) && ((0, pm.m)(mm.base, this.base), Px(mm.goal, this.goal), Px(mm.lastFeet, this.lastFeet), this.foundFeet = mm.foundFeet, Px(mm.smoothed, this.smoothed), Px(mm.uG, this.uG), this.started = mm.started, this.eyeHeading = mm.eyeHeading, this.eyePitch = mm.eyePitch, mm.settings.anchor === this.settings.anchor && this.drag.Dmm(mm.drag), !0 === mm.settings.avoidTerrain && this.pull.Dmm(mm.pull))
      }
      reset(mm) {
        DQ(this.base, mm), this.uG.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(mm, xm, Qm) {
        const am = this.targets.aimPoint(mm),
          Xm = Qm.position,
          Om = am ? xQ(am, Xm) : NaN;
        if (!am || !(Om > 0)) return this.pull.reset(), 1;
        const nm = this.toCamera;
        for (let Ym = 0; Ym < 3; Ym++) nm[Ym] = (Xm[Ym] - am[Ym]) / Om;
        const gm = this.pull.update(function(mm, xm, Qm, am) {
          const Xm = mm.raycastTerrain(xm, Qm, am);
          return null !== Xm && Number.isFinite(Xm) ? Math.min(am, Math.max(0, Xm - .2)) : am
        }(this.Jy, am, nm, Om), Om, nm, xm);
        if (gm >= Om) return 1;
        for (let Ym = 0; Ym < 3; Ym++) Xm[Ym] = am[Ym] + nm[Ym] * gm;
        return gm / Om
      }
      placeGoal(mm, xm) {
        const Qm = this.settings.offset;
        let am = Qm[0],
          Xm = Qm[2];
        if ("target" === this.settings.offsetSpace) {
          const mm = this.targets.heading(xm),
            Om = Math.cos(mm),
            nm = Math.sin(mm);
          am = Qm[0] * Om + Qm[2] * nm, Xm = -Qm[0] * nm + Qm[2] * Om
        }
        this.goal[0] = mm[0] + am, this.goal[1] = mm[1] + Qm[1], this.goal[2] = mm[2] + Xm
      }
    }
    class JQ {
      constructor(mm, xm, Qm, am) {
        var Xm, Om;
        this.settings = mm, this.Jy = xm, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = mm.keyframes.length > 0 ? new cQ(mm.keyframes, null === (Xm = mm.smooth) || void 0 === Xm || Xm, null !== (Om = mm.loop) && void 0 !== Om && Om) : null, this.base = tx(am, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.resolveTarget = mm => Qm.aimPoint(mm)
      }
      update(mm, xm, Qm) {
        this.elapsedMs += mm;
        const am = jx(this.settings, this.Jy);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, am, this.base) : this.base.fov = am, Px(this.base.position, Qm.position), Qm.fov = this.base.fov, xm.apply(this.base, Qm)
      }
      continueFrom(mm) {
        mm instanceof JQ && jm(mm.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = mm.elapsedMs, tx(mm.base, this.base))
      }
      reset(mm) {
        DQ(this.base, mm), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function AQ(mm, xm) {
      return function(mm, xm) {
        return jm(mm, xm, Wm)
      }(mm, xm)
    }
    class ZQ {
      constructor(mm, xm, Qm) {
        var am;
        this.settings = mm, this.Jy = xm, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const Xm = null !== Qm && Qm.settings.mode === mm.mode,
          Om = Xm ? Qm.pose : xm.getDefaultPose();
        this.pose = tx(Om, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.lastGoodPose = tx(Xm ? Qm.lastGoodPose : Om, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.look = new Lx(mm.playerLook), this.targets = null !== (am = null === Qm || void 0 === Qm ? void 0 : Qm.targets) && void 0 !== am ? am : new yQ(xm);
        const nm = tx(Om, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        });
        Xm && Qm.look.unapply(nm, nm), this.mode = function(mm, xm, Qm, am) {
          switch (mm.mode) {
            case "fixed":
              return new PQ(mm, xm, Qm, am);
            case "follow":
              return new tQ(mm, xm, Qm, am);
            case "path":
              return new JQ(mm, xm, Qm, am);
            case "frame":
              return new zx(mm, xm, Qm, am)
          }
        }(mm, xm, this.targets, nm), Xm && (this.look.continueFrom(Qm.look), this.mode.continueFrom(Qm.mode))
      }
      update(mm, xm) {
        return this.look.update(mm, xm), this.mode.update(mm, this.look, this.pose, xm), Ax(this.pose) ? tx(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), tx(this.lastGoodPose, this.pose), this.mode.reset(Ax(this.lastGoodPose) ? this.lastGoodPose : this.Jy.getDefaultPose())), this.pose
      }
    }

    function kQ(mm) {
      return [0, 0, mm[2], mm[3]]
    }
    class oQ {
      constructor(mm) {
        this.Jy = mm, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new Dx, this.shot = null, this.blend = null, this.mixed = {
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
      setSettings(mm) {
        const xm = function(mm) {
          if ("object" !== typeof mm || null === mm) return {
            mode: "default"
          };
          const xm = {
              blendInMs: Tx(mm.blendInMs, 0, qm),
              blendEasing: Ux(mm.blendEasing),
              transition: Ix(mm.transition),
              letterbox: Ex(mm.letterbox),
              hideHud: Ex(mm.hideHud)
            },
            Qm = {
              mode: "default",
              ...xm
            };
          if ("default" === mm.mode || "fixed" === mm.mode && !Jx(mm.position, 3)) return Qm;
          const am = {
            ...xm,
            fov: Tx(mm.fov, zm, Lm),
            playerFacing: (Xm = mm.playerFacing, kx.includes(Xm) ? Xm : void 0),
            playerLook: Nx(mm.playerLook)
          };
          var Xm, Om, nm;
          switch (mm.mode) {
            case "fixed":
              return {
                ...mm, ...am, position: rx(mm.position), lookAt: dx(mm.lookAt), lookDirection: hx(mm.lookDirection)
              };
            case "follow":
              return {
                ...mm, ...am, target: "string" === typeof mm.target ? mm.target : void 0, anchor: (nm = mm.anchor, ox.includes(nm) ? nm : void 0), lookAt: dx(mm.lookAt), offset: (Om = mm.offset, Array.isArray(Om) ? [Sx(Om[0], -Cm, Cm, 0), Sx(Om[1], -Cm, Cm, 0), Sx(Om[2], -Cm, Cm, 0)] : [0, 0, 0]), lookDirection: hx(mm.lookDirection), smoothMs: Tx(mm.smoothMs, 0, Rm)
              };
            case "path":
              return {
                ...mm, ...am, keyframes: lx(mm.keyframes)
              };
            case "frame":
              return {
                ...mm, ...am, targets: fx(mm.targets), viewHeading: Tx(mm.viewHeading, -Yx, Yx), viewElevation: Tx(mm.viewElevation, 0, vx), padding: Tx(mm.padding, 0, gx), closestDistance: Tx(mm.closestDistance, 0, gx), furthestDistance: Tx(mm.furthestDistance, 0, gx), smoothMs: Tx(mm.smoothMs, 0, Rm)
              };
            default:
              return Qm
          }
        }(mm);
        if (jm(xm, this.pending ? this.pending.settings : this.settings)) return;
        const Qm = AQ(this.settings, xm);
        if (void 0 !== xm.transition && !Qm) return this.pending = {
          settings: xm,
          shot: "default" === xm.mode ? null : new ZQ(xm, this.Jy, null)
        }, void this.fade.fadeOut(xm.transition);
        const am = null !== this.pending;
        this.pending = null, !am && Qm || this.fade.fadeIn(xx), this.show(xm, !1)
      }
      show(mm, xm) {
        var Qm, am;
        if (jm(mm, this.settings)) return;
        const Xm = !xm && AQ(this.settings, mm);
        this.settings = mm;
        const Om = null !== this.blend && this.blend.elapsedMs > 0,
          nm = tx(this.hasOutput ? this.output : this.Jy.getDefaultPose(), {
            position: [0, 0, 0],
            heading: 0,
            pitch: 0,
            fov: 0
          });
        if (this.shot = "default" === mm.mode ? null : new ZQ(mm, this.Jy, xm ? null : this.shot), Xm) return;
        const gm = xm || !this.shot && !this.hasOutput ? 0 : null !== (Qm = mm.blendInMs) && void 0 !== Qm ? Qm : 0;
        if (gm <= 0) return void(this.blend = null);
        const Ym = (0, bx.m)(null !== (am = mm.blendEasing) && void 0 !== am ? am : "easeInOut");
        this.blend = {
          from: nm,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: gm,
          easing: Om ? kQ(Ym) : Ym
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
      update(mm, xm) {
        const Qm = Number.isFinite(mm) && mm > 0 ? mm : 0;
        if (this.fade.advance(Qm) && null !== this.pending) {
          const {
            settings: mm
          } = this.pending;
          this.pending = null, this.show(mm, !0)
        }
        this.loadingPositions.length = 0;
        const am = this.pending;
        if (null !== am && void 0 !== am && am.shot) {
          const mm = "path" === am.settings.mode ? 0 : Qm;
          this.noteLoadingPosition(am.shot.update(mm, ux).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const Xm = this.shot ? this.shot.update(Qm, xm) : this.Jy.getDefaultPose();
        this.shot && this.noteLoadingPosition(Xm.position);
        const Om = this.blend;
        if (!Om) return this.writeOutput(Xm);
        Om.elapsedMs += Qm;
        const nm = Math.min(1, Om.elapsedMs / Om.durationMs);
        if (Om.headingDelta = Number.isFinite(Om.headingDelta) ? (0, pm.z)(Om.headingDelta, Xm.heading - Om.from.heading) : (0, pm.v)(Om.from.heading, Xm.heading), function(mm, xm, Qm, am, Xm) {
            for (let Om = 0; Om < 3; Om++) Xm.position[Om] = mm.position[Om] + (xm.position[Om] - mm.position[Om]) * am;
            Xm.heading = (0, pm.r)(mm.heading + Qm * am), Xm.pitch = mm.pitch + (xm.pitch - mm.pitch) * am, Xm.fov = mm.fov + (xm.fov - mm.fov) * am
          }(Om.from, Xm, Om.headingDelta, (0, bx.l)(nm, Om.easing), this.mixed), nm >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else Om.fromScripted && this.noteLoadingPosition(Om.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(mm) {
        if (mm.every(Number.isFinite)) {
          const xm = this.loadingPositions;
          xm.push(Px(mm, this.loadingSlots[xm.length]))
        }
      }
      writeOutput(mm) {
        const xm = this.output;
        Ax(mm) ? tx(mm, xm) : this.hasOutput || tx(this.Jy.getDefaultPose(), xm), xm.pitch = (0, pm.l)(xm.pitch);
        const Qm = this.Jy.getDefaultFov(),
          am = Number.isFinite(Qm) && Qm > 0 && Qm < 180,
          Xm = am ? Math.min(zm, Qm) : zm,
          Om = am ? Math.max(Lm, Qm) : Lm;
        return xm.fov = Number.isFinite(xm.fov) ? Math.min(Om, Math.max(Xm, xm.fov)) : Om, this.hasOutput = !0, xm
      }
    }
    var SQ = Qm(44412),
      TQ = Qm(5038),
      rQ = Qm(454);

    function dQ(mm, xm) {
      switch (mm) {
        case rQ.t.next:
          return 1;
        case rQ.t.previous:
          return -1;
        case rQ.t.view:
          return xm.viewClickSwitches ? 1 : 0;
        default:
          return null
      }
    }
    class sQ {
      constructor(mm, xm) {
        this.now = mm, this.core = xm, this.serverSeq = void 0, this.sent = 0, this.lastClickAt = -1 / 0, this.afterReset = !1, this.predicted = null
      }
      shown() {
        var mm, xm;
        return null !== (mm = null === (xm = this.predicted) || void 0 === xm ? void 0 : xm.settings) && void 0 !== mm ? mm : null
      }
      serverCamera(mm) {
        const xm = this.afterReset || null === mm || void 0 === mm ? void 0 : mm.switchSeq;
        this.afterReset = !1;
        const Qm = "number" === typeof xm && Number.isInteger(xm) && xm >= 0 ? xm : void 0,
          am = this.serverSeq;
        if (this.serverSeq = Qm, void 0 === Qm || void 0 !== am && Qm < am) return this.sent = null !== Qm && void 0 !== Qm ? Qm : 0, this.drop(), !0;
        this.sent = Math.max(this.sent, Qm);
        const Xm = this.predicted;
        return null === Xm || ("follow" !== (null === mm || void 0 === mm ? void 0 : mm.mode) ? (this.drop(), !0) : !(Qm < Xm.seq) && (this.predicted = null, !0))
      }
      click(mm, xm, Qm, am) {
        var Xm, Om;
        if (!xm || null === dQ(mm, xm) || void 0 === this.serverSeq) return null;
        const nm = this.now();
        nm - this.lastClickAt > 1500 && (this.drop(), this.sent = this.serverSeq), this.lastClickAt = nm;
        const gm = ++this.sent,
          Ym = function(mm, xm, Qm, am) {
            const Xm = dQ(mm, xm),
              {
                order: Om
              } = xm;
            if (null === Xm || 0 === Xm || "follow" !== Qm.mode || void 0 === Qm.target) return null;
            const nm = (0, rQ.Pc)(Om, Qm.target, Xm);
            if (null === nm || nm === Qm.target) return null;
            const gm = am(nm);
            if (null === gm) return null;
            const [Ym, cm, Km] = gm, ym = Om.includes(Qm.target) ? am(Qm.target) : null, em = null !== ym && Math.hypot(ym[0] - Ym, ym[1] - cm, ym[2] - Km) <= rQ.w;
            return {
              ...Qm,
              target: nm,
              blendInMs: em ? rQ.z : 0
            }
          }(mm, xm, null !== (Xm = null === (Om = this.predicted) || void 0 === Om ? void 0 : Om.settings) && void 0 !== Xm ? Xm : Qm, am);
        if ("follow" !== (null === Ym || void 0 === Ym ? void 0 : Ym.mode) || void 0 === Ym.target) return null;
        this.predicted = {
          seq: gm,
          settings: Ym
        };
        const cm = Number(Ym.target);
        var Km;
        Number.isInteger(cm) && (null === (Km = this.core) || void 0 === Km || Km.predict(cm, gm));
        return Ym
      }
      expire() {
        return !(null === this.predicted || this.now() - this.lastClickAt <= 1500) && (this.drop(), !0)
      }
      reset() {
        this.predicted = null, this.serverSeq = void 0, this.sent = 0, this.lastClickAt = -1 / 0, this.afterReset = !0
      }
      drop() {
        var mm;
        null !== this.predicted && (this.predicted = null, null === (mm = this.core) || void 0 === mm || mm.clear())
      }
    }

    function GQ(mm) {
      if (!Gx(mm)) return null;
      const xm = Number(mm);
      return (0 | xm) === xm ? xm : null
    }
    class fQ {
      constructor(mm) {
        this.api = mm, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.Tm = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = Pm.gd, this.localName = String(Pm.gd)
      }
      readView() {
        this.defaultPoseRead = !1, this.Tm = null;
        const mm = this.api.queries.directorView() >= Pm.Eb.BYTES ? this.api.scratchData(Pm.Eb.BYTES, "the director's view") : null;
        null !== mm && (this.defaultFov = (0, Bm.u)(Pm.Eb.fov(mm, 0)), this.baseFov = (0, Bm.u)(Pm.Eb.baseFov(mm, 0)), this.aspect = Pm.Eb.aspect(mm, 0), this.bodyHeading = Pm.Eb.bodyHeading(mm, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(mm) {
        this.viewHeading = mm
      }
      get localPlayerId() {
        const mm = Pm.u.localId(this.api.apiView, 0);
        return mm !== this.localId && (this.localId = mm, this.localName = String(mm)), this.localName
      }
      getEntityPosition(mm) {
        return this.readEntity(mm) ? this.entityFeet : null
      }
      getEntityAimPoint(mm) {
        return this.readEntity(mm) ? this.entityAim : null
      }
      getEntityHeading(mm) {
        const xm = GQ(mm);
        if (null === xm) return null;
        const Qm = Pm.u.localId(this.api.apiView, 0);
        return xm === Qm && Qm !== Pm.gd ? this.viewHeading : this.readEntity(mm) ? this.entityHeading : null
      }
      getEntityPitch(mm) {
        return this.readEntity(mm) ? this.entityPitch : null
      }
      getEntityLookHeading(mm) {
        return this.readEntity(mm) ? this.entityLookHeading : null
      }
      raycastTerrain(mm, xm, Qm) {
        const am = this.api.queries.cameraSweep(mm[0], mm[1], mm[2], xm[0], xm[1], xm[2], Qm);
        return am < Qm - 1e-6 ? am : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const mm = this.defaultPose;
        mm.fov = this.defaultFov;
        const xm = this.api.queries.directorDefaultPose() >= Pm.tb.BYTES ? this.api.scratchData(Pm.tb.BYTES, "the director's default pose") : null;
        if (null === xm) return mm;
        for (let Qm = 0; Qm < 3; Qm++) mm.position[Qm] = Pm.tb.eye(xm, 0, Qm);
        return mm.heading = Pm.tb.heading(xm, 0), mm.pitch = Pm.tb.pitch(xm, 0), mm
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
      readEntity(mm) {
        const xm = GQ(mm);
        if (null === xm) return !1;
        if (xm === this.Tm) return this.entityLive;
        this.Tm = xm;
        const Qm = this.api.queries.directorEntity(xm) >= Pm.xb.BYTES ? this.api.scratchData(Pm.xb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== Qm, null === Qm) return !1;
        for (let Om = 0; Om < 3; Om++) this.entityFeet[Om] = Pm.xb.feet(Qm, 0, Om), this.entityAim[Om] = this.entityFeet[Om];
        this.entityAim[1] += Pm.xb.eyeHeight(Qm, 0), this.entityHeading = Pm.xb.heading(Qm, 0);
        const am = Pm.xb.pitch(Qm, 0);
        this.entityPitch = Number.isNaN(am) ? null : am;
        const Xm = Pm.xb.lookHeading(Qm, 0);
        return this.entityLookHeading = Number.isNaN(Xm) ? null : Xm, !0
      }
    }
    const hQ = {
        mode: "default"
      },
      UQ = {
        show: () => {},
        clear: () => {}
      };

    function NQ() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class wQ {
      constructor(mm) {
        this.options = mm, this.Jy = void 0, this.director = void 0, this.latest = hQ, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          jU: 0,
          mN: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = Pm.rb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.wG = new Int32Array(3 * Pm.Vd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * Pm.Vd), this.switchPrediction = void 0, this.Jy = new fQ(mm.api), this.director = new oQ(this.Jy), this.switchPrediction = new sQ((() => this.now()), mm.watched)
      }
      settingsChanged(mm) {
        let xm = hQ;
        if (mm.length > 0) try {
          xm = (0, SQ.d)(mm)
        } catch {}
        this.latest = xm, this.switchPrediction.serverCamera(xm) && (this.pending = xm)
      }
      predictSpectatorSwitch(mm, xm) {
        const Qm = this.switchPrediction.click(mm, xm, this.latest, (mm => this.Jy.getEntityPosition(mm)));
        null !== Qm && (this.pending = Qm)
      }
      call(mm, xm, Qm, am, Xm, Om) {
        var nm, gm;
        this.holding = !1;
        const Ym = this.answeredPose && 0 === (am & Pm.Bb.Held);
        let cm;
        try {
          cm = this.answer(mm, xm, Qm, am, Xm, Om), this.threw = !1
        } catch (Km) {
          this.options.reportError(Km);
          cm = !this.threw && this.answeredPose && !Ym ? this.sendLastPose() : Pm.rb.None, this.threw = !0
        }
        return this.answeredPose = cm !== Pm.rb.None, this.holding = this.answeredPose && !Ym, null === (nm = (gm = this.options).showFacing) || void 0 === nm || nm.call(gm, this.holding ? this.facing : null), cm
      }
      holdsView() {
        return this.holding
      }
      answer(mm, xm, Qm, am, Xm, Om) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          Jy: nm
        } = this;
        nm.readView();
        if (0 !== (am & Pm.Bb.Held) || nm.setViewHeading((0, pm.r)(nm.bodyHeading)), this.switchPrediction.expire() && (this.pending = this.latest), void 0 !== this.pending) {
          const mm = this.pending;
          this.pending = void 0, this.director.setSettings(mm), this.syncShownSettings()
        }
        this.readLook((0, TQ.c)(xm), (0, TQ.c)(Qm), am, (0, TQ.c)(Xm), (0, TQ.c)(Om));
        const gm = this.director.update(mm / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !gm) return Pm.rb.None;
        const Ym = this.lastPose;
        return Px(gm.position, Ym.position), Ym.heading = (0, pm.r)(gm.heading), Ym.pitch = (0, pm.l)(gm.pitch), Ym.fovRadians = (0, Bm.g)(gm.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return Pm.rb.Pose;
        switch (this.facing) {
          case "camera":
            return Pm.rb.FaceCamera;
          case "cursor":
            return Pm.rb.FaceCursor;
          default:
            return Pm.rb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: mm,
          heading: xm,
          pitch: Qm,
          fovRadians: am
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(mm[0], mm[1], mm[2], xm, Qm, am) ? Pm.rb.None : this.lastAnswer
      }
      afterFrame(mm) {
        mm ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = hQ, this.switchPrediction.reset(), this.idle()
      }
      restart() {
        const mm = this.holding;
        this.idle(), this.holding = mm
      }
      idle() {
        var mm, xm, Qm;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new oQ(this.Jy), this.pending = null !== (mm = this.switchPrediction.shown()) && void 0 !== mm ? mm : this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (xm = (Qm = this.options).showFacing) || void 0 === xm || xm.call(Qm, null), this.setCentres(0)
      }
      syncShownSettings() {
        const mm = this.director.getSettings();
        if (mm === this.shownSettings) return;
        this.shownSettings = mm;
        const xm = function(mm) {
          var xm;
          const Qm = "default" === mm.mode ? "movement" : null !== (xm = mm.playerFacing) && void 0 !== xm ? xm : "movement";
          return "cursor" === Qm ? {
            facing: Qm,
            mouseTurns: null
          } : {
            facing: Qm,
            mouseTurns: "default" !== mm.mode && void 0 !== mm.playerLook ? "look" : "view"
          }
        }(mm);
        this.facing = xm.facing, this.mouseTurns = xm.mouseTurns
      }
      readLook(mm, xm, Qm, am, Xm) {
        const Om = this.look;
        (0, Mx.h)(Om);
        const nm = 0 !== (Qm & Pm.Bb.LookPointed);
        if (null === this.mouseTurns && !nm) return Om.jU = 0, Om.mN = 0, void(Om.pointedAt = void 0);
        let gm;
        nm && (this.pointedAt.heading = am, this.pointedAt.pitch = Xm, gm = this.pointedAt);
        const {
          Jy: Ym
        } = this;
        Ym.setViewHeading(function(mm, xm, Qm, am, Xm, Om) {
          return Om.jU = 0, Om.mN = 0, Om.pointedAt = void 0, void 0 !== am ? Xm ? (Om.pointedAt = am, mm) : (0, pm.r)(am.heading) : Xm ? (Om.jU = xm, Om.mN = Qm, mm) : (0, pm.r)(mm + xm)
        }(Ym.getViewHeading(), mm, xm, gm, "look" === this.mouseTurns, Om))
      }
      writeCentres(mm) {
        const xm = this.next,
          Qm = Math.min(mm.length, Pm.Vd);
        for (let am = 0; am < Qm; am++)
          for (let Qm = 0; Qm < 3; Qm++) xm[3 * am + Qm] = Math.floor(mm[am][Qm] / Pm.I);
        this.setCentres(Qm)
      }
      setCentres(mm) {
        const {
          wG: xm,
          next: Qm
        } = this;
        let am = mm === this.centresLen;
        for (let Xm = 0; am && Xm < 3 * mm; Xm++) am = xm[Xm] === Qm[Xm];
        am || (xm.fill(0), xm.set(Qm.subarray(0, 3 * mm)), this.centresLen = mm, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const mm = this.options.cmd();
        null !== mm && (0, Pm.bg)(mm, 0, this.wG, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var mm, xm, Qm;
        return null !== (mm = null === (xm = (Qm = this.options).screen) || void 0 === xm ? void 0 : xm.call(Qm)) && void 0 !== mm ? mm : UQ
      }
      hidden() {
        var mm;
        return (null !== (mm = this.options.isPageHidden) && void 0 !== mm ? mm : NQ)()
      }
      now() {
        var mm, xm, Qm;
        return null !== (mm = null === (xm = (Qm = this.options).now) || void 0 === xm ? void 0 : xm.call(Qm)) && void 0 !== mm ? mm : performance.now()
      }
    }
    var IQ = Qm(898);
    var EQ = Qm(42281);
    const BQ = Pm.I * Pm.I * Pm.I,
      pQ = Math.log2(Pm.I),
      lQ = Pm.I - 1,
      MQ = 65535,
      iQ = Pm.Y.BYTES / 4,
      WQ = new Uint16Array(BQ);

    function jQ(mm, xm, Qm) {
      return mm * Pm.I * Pm.I + xm * Pm.I + Qm
    }
    class qQ {
      constructor(mm) {
        this.chunk = mm
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(mm, xm, Qm) {
        return jQ(mm, xm, Qm)
      }
    }
    class zQ {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class LQ {
      constructor(mm, xm, Qm, am) {
        this.table = mm, this.slot = xm, this.generation = Qm, this.epoch = am, this.xF = new qQ(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = WQ, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get Jmm() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get Pmm() {
        const mm = this.gameVoxels(),
          xm = this.layers ??= new Uint16Array(Pm.I);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let Qm = 0; 0 !== this.staleLayers; Qm++) {
          const am = 1 << Qm;
          0 !== (this.staleLayers & am) && (this.staleLayers &= ~am, xm[Qm] = CQ(mm, Qm))
        }
        return xm
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const mm = this.voxelData(),
          xm = this.writes;
        if (null === xm || 0 === xm.ids.size) return mm;
        if (xm.from !== mm) {
          const Qm = xm.patched ??= new Uint16Array(BQ);
          Qm.set(mm);
          for (const [mm, am] of xm.ids) Qm[mm] = am;
          xm.from = mm
        }
        return xm.patched
      }
      written(mm) {
        var xm;
        return null === (xm = this.writes) || void 0 === xm ? void 0 : xm.ids.get(mm)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(mm, xm, Qm) {
        const am = this.writes ??= new zQ;
        am.ids.set(mm, xm), Qm && am.cleared.add(mm), null !== am.from && (am.patched[mm] = xm);
        const Xm = 1 << (mm >> pQ & lQ);
        am.layers |= Xm, this.staleLayers |= Xm, this.writeCount++
      }
      clearWrites() {
        const mm = this.writes;
        null !== mm && (this.staleLayers |= mm.layers, mm.ids.clear(), mm.cleared.clear(), mm.layers = 0, mm.from = null)
      }
      dataCleared(mm) {
        var xm;
        return !0 === (null === (xm = this.writes) || void 0 === xm ? void 0 : xm.cleared.has(mm))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const mm = this.table.slotWords(),
          xm = this.slot * iQ;
        if (this.epoch !== this.table.epoch || xm + iQ > mm.length || 0 === mm[xm + 3] || mm[xm + 2] !== this.generation) return this.data = WQ, this.dataPtr = 0, WQ;
        this.version = mm[xm + 1];
        const Qm = mm[xm + 0],
          am = mm.buffer;
        return Qm === this.dataPtr && am === this.dataBuffer || (this.dataPtr = Qm, this.dataBuffer = am, this.data = this.table.voxelsAt(am, Qm)), this.data
      }
    }

    function CQ(mm, xm) {
      const Qm = mm[xm * Pm.I];
      for (let am = 0; am < Pm.I; am++) {
        const Xm = jQ(am, xm, 0);
        for (let xm = 0; xm < Pm.I; xm++)
          if (mm[Xm + xm] !== Qm) return MQ
      }
      return Qm
    }
    const RQ = new Uint32Array(0);

    function HQ(mm, xm, Qm) {
      return jQ(mm & lQ, xm & lQ, Qm & lQ)
    }
    class ma {
      constructor(mm, xm) {
        this.memory = mm, this.apiView = xm, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = RQ, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = RQ, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(mm, xm, Qm, am, Xm, Om) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, Om === Pm.$.ResetAll) return this.chunks.clear(), this.epoch++, "reset";
        if (Om !== Pm.$.Stored && Om !== Pm.$.Unloaded) throw new um.d(`ChunkSlot flags ${Om}`);
        const nm = (0, EQ.b)(mm, xm, Qm);
        if (nm < 0) return null;
        if (Om === Pm.$.Unloaded) return this.chunks.delete(nm), null;
        const gm = this.chunks.get(nm);
        return (null === gm || void 0 === gm ? void 0 : gm.slot) === am && gm.generation === Xm || this.chunks.set(nm, new LQ(this, am, Xm, this.epoch)), void 0 === gm ? "arrived" : null
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const mm = this.apiView(),
          xm = Pm.u.chunkSlotsPtr(mm, 0),
          Qm = Pm.u.chunkSlotsLen(mm, 0);
        xm === this.slotsPtr && Qm === this.slotsLen || (this.slotsPtr = xm, this.slotsLen = Qm, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const mm = this.apiView(),
          xm = Pm.u.walkThroughPtr(mm, 0),
          Qm = Pm.u.walkThroughLen(mm, 0);
        xm === this.walkPtr && Qm === this.walkLen || (this.walkPtr = xm, this.walkLen = Qm, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const mm of this.written) mm.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const mm = this.memory().buffer;
        var xm;
        mm !== this.slotsBuffer && (this.slotsBuffer = mm, this.slots = null !== (xm = (0, um.p)(Uint32Array, mm, this.slotsPtr, this.slotsLen * iQ, "the chunk directory")) && void 0 !== xm ? xm : RQ);
        return this.slots
      }
      voxelsAt(mm, xm) {
        try {
          var Qm;
          return null !== (Qm = (0, um.p)(Uint16Array, mm, xm, BQ, "a chunk's voxels")) && void 0 !== Qm ? Qm : WQ
        } catch (am) {
          if (!(am instanceof um.d)) throw am;
          return this.corruption ??= am, WQ
        }
      }
      chunk(mm, xm, Qm) {
        var am;
        return null !== (am = this.chunks.get((0, EQ.b)(mm, xm, Qm))) && void 0 !== am ? am : null
      }
      isLoaded(mm, xm, Qm) {
        return void 0 !== this.chunkAt(Math.floor(mm), Math.floor(xm), Math.floor(Qm))
      }
      qY(mm, xm, Qm) {
        var am;
        const Xm = Math.floor(mm),
          Om = Math.floor(xm),
          nm = Math.floor(Qm),
          gm = this.chunkAt(Xm, Om, nm);
        if (!gm) return 0;
        const Ym = HQ(Xm, Om, nm);
        return null !== (am = gm.written(Ym)) && void 0 !== am ? am : gm.voxelData()[Ym]
      }
      setOverlay(mm, xm, Qm, am) {
        let Xm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Om = this.chunkAt(mm, xm, Qm);
        return !!Om && (Om.hasWrites() || this.written.push(Om), Om.write(HQ(mm, xm, Qm), am, Xm), !0)
      }
      version(mm, xm, Qm) {
        var am, Xm;
        return null !== (am = null === (Xm = this.chunks.get((0, EQ.b)(mm, xm, Qm))) || void 0 === Xm ? void 0 : Xm.Jmm) && void 0 !== am ? am : null
      }
      scan(mm, xm, Qm, am, Xm, Om, nm, gm) {
        const Ym = Pm.I;
        let cm = 0;
        for (let Km = Math.floor(xm / Ym); Km * Ym < Xm; Km++) {
          const ym = Km * Ym,
            em = Math.min(Xm - ym, Ym);
          for (let Xm = Math.floor(mm / Ym); Xm * Ym < am; Xm++) {
            const Fm = Xm * Ym,
              bm = Math.min(am - Fm, Ym);
            for (let am = Math.floor(Qm / Ym); am * Ym < Om; am++) {
              const Vm = this.chunks.get((0, EQ.b)(Xm, Km, am));
              if (!Vm) continue;
              const Dm = am * Ym,
                um = Math.max(Qm - Dm, 0),
                Pm = Math.min(Om - Dm, Ym),
                tm = Vm.Pmm,
                Jm = Vm.gameVoxels();
              for (let Qm = Math.max(xm - ym, 0); Qm < em; Qm++) {
                const xm = tm[Qm];
                if (xm === MQ || 0 !== nm[xm]) {
                  cm++;
                  for (let xm = Math.max(mm - Fm, 0); xm < bm; xm++) {
                    const mm = jQ(xm, Qm, 0);
                    for (let am = um; am < Pm; am++) {
                      const Xm = Jm[mm + am];
                      0 !== nm[Xm] && gm.push(Fm + xm, ym + Qm, Dm + am, Xm)
                    }
                  }
                }
              }
            }
          }
        }
        return cm
      }
      columnTops(mm, xm, Qm, am, Xm, Om, nm, gm, Ym) {
        ! function(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km) {
          const ym = IQ.g.vy,
            em = Xm - Qm;
          let Fm = em * (Om - am);
          cm.fill(0, 0, Fm);
          for (let bm = Math.floor((gm - 1) / ym);
            (bm + 1) * ym > nm; bm--) {
            const Vm = bm * ym;
            for (let Dm = Math.floor(Qm / ym); Dm * ym < Xm; Dm++) {
              const um = Dm * ym,
                Pm = Math.max(Qm - um, 0),
                tm = Math.min(Xm - um, ym);
              for (let Xm = Math.floor(am / ym); Xm * ym < Om; Xm++) {
                const Jm = mm(Dm, bm, Xm);
                if (!Jm) continue;
                const Am = Xm * ym,
                  Zm = Math.max(am - Am, 0),
                  km = Math.min(Om - Am, ym),
                  om = Jm.Pmm,
                  Sm = Jm.xF,
                  Tm = Sm.data;
                for (let mm = Math.min(gm - 1 - Vm, ym - 1); mm >= Math.max(nm - Vm, 0); mm--) {
                  const Xm = om[mm],
                    Om = Xm === xm;
                  if (Om || 0 !== Ym[Xm]) {
                    for (let xm = Pm; xm < tm; xm++)
                      for (let nm = Zm; nm < km; nm++) {
                        const gm = (Am + nm - am) * em + um + xm - Qm;
                        if (0 !== cm[gm]) continue;
                        const ym = Om ? Tm[Sm.index(xm, mm, nm)] : Xm;
                        0 !== Ym[ym] && (cm[gm] = ym, Km[gm] = Vm + mm, Fm--)
                      }
                    if (0 === Fm) return
                  }
                }
              }
            }
          }
        }(((mm, xm, Qm) => {
          var am;
          return null !== (am = this.chunks.get((0, EQ.b)(mm, xm, Qm))) && void 0 !== am ? am : null
        }), MQ, mm, xm, Qm, am, Xm, Om, nm, gm, Ym)
      }
      dataCleared(mm, xm, Qm) {
        var am;
        const Xm = Math.floor(mm),
          Om = Math.floor(xm),
          nm = Math.floor(Qm);
        return !0 === (null === (am = this.chunkAt(Xm, Om, nm)) || void 0 === am ? void 0 : am.dataCleared(HQ(Xm, Om, nm)))
      }
      isWalkThrough(mm) {
        if (!Number.isInteger(mm) || mm < 0 || mm > 65535) return !1;
        const xm = this.walkWords(),
          Qm = mm >>> 5;
        return Qm < xm.length && 1 === (xm[Qm] >>> (31 & mm) & 1)
      }
      walkWords() {
        const mm = this.memory().buffer;
        var xm;
        mm !== this.walkBuffer && (this.walkBuffer = mm, this.walk = null !== (xm = (0, um.p)(Uint32Array, mm, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== xm ? xm : RQ);
        return this.walk
      }
      chunkAt(mm, xm, Qm) {
        if ((0 | mm) !== mm || (0 | xm) !== xm || (0 | Qm) !== Qm) return;
        const am = (0, EQ.b)(mm >> pQ, xm >> pQ, Qm >> pQ);
        return am !== this.lastKey && (this.lastKey = am, this.lastChunk = this.chunks.get(am)), this.lastChunk
      }
    }
    var xa = Qm(45687),
      Qa = Qm(54634),
      aa = Qm(10442),
      Xa = Qm(10535);
    const Oa = (0, Xa.t)("Placed Water", 1),
      na = (aa.k.Water.id, aa.k.Ice.id, aa.k["River Water"].id, aa.k[Oa].id, new Set(Xa.v.filter((mm => {
        let {
          family: xm
        } = mm;
        return "water" === xm
      })).flatMap((mm => {
        let {
          source: xm,
          reach: Qm
        } = mm;
        return [xm, ...(0, Xa.p)(xm, Qm), (0, Xa.l)(xm)]
      })).map((mm => aa.k[mm].id))), [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0]
      ]);
    var ga = Qm(54640);
    const Ya = {
        WY: .25,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 2,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: 0,
        canAutoStep: !1,
        canAutoStepByBlock: Object.fromEntries(nm.Ub.map((mm => [mm, !0]))),
        pose: "sitting",
        effect: {
          name: "Boating",
          icon: "Boating"
        },
        speedMultiplier: .25,
        fluidSpeedMultiplier: 40,
        airSpeedMultiplier: 32,
        speedMultiplierByBlock: Object.fromEntries(nm.Ub.map((mm => [mm, 40]))),
        movementForceMultiplier: .03,
        maxPushDistance: 7.3,
        standingFriction: .4,
        disableFootstepSounds: !0
      },
      va = {
        [Gm.g.WOOD]: {},
        [Gm.g.OBSIDIAN]: {
          effect: {
            name: "Boating",
            icon: "Obsidian Boating"
          }
        },
        [Gm.g.SPEED]: {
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
      ca = {
        turnRate: 3,
        corneringSpeedDamping: .25,
        gripStrength: 10,
        gripInFluid: !1
      },
      Ka = {
        WY: 2.5,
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
        steering: ca
      },
      ya = {
        ...ca,
        gripStrength: 5,
        turnRate: 2.2
      },
      ea = {
        WY: 3,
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
        steering: ya,
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .025,
          maxIntensity: .5,
          durationMs: 250
        }
      };

    function Fa(mm, xm) {
      return {
        ...ea,
        speedMultiplier: xm,
        fluidSpeedMultiplier: .02,
        effect: {
          name: "Driving",
          icon: mm
        },
        horizontalBounciness: 0,
        steering: {
          ...ya,
          turnRate: 1.65
        }
      }
    }
    const ba = {
      [Gm.h.KART]: {},
      [Gm.h.OFF_ROADER]: ea,
      [Gm.h.CAR]: {
        WY: 2.75,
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
          ...ca,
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
        speedMultiplierByBlock: Object.fromEntries(["Dirt", "Messy Dirt", "Rocky Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Overgrown Grass Block", "Overgrown Pine Grass Block", "Overgrown Jungle Grass Block", "Dry Grass Block", "Overgrown Dry Grass Block", "Sand", "Red Sand", "Gravel", "Clay", "Snow", "Packed Snow"].map((mm => [mm, .6])))
      },
      [Gm.h.GOLD_MINING_DRILL]: Fa("Gold Mining Drill", 5),
      [Gm.h.IRON_MINING_DRILL]: Fa("Iron Mining Drill", 4),
      [Gm.h.DIAMOND_MINING_DRILL]: Fa("Diamond Mining Drill", 6),
      [Gm.h.MOONSTONE_MINING_DRILL]: Fa("Moonstone Mining Drill", 7),
      [Gm.h.ARMORED_CAR]: {
        WY: 4.5,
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
          ...ca,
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

    function Va(mm) {
      return {
        model: "cameraDirection",
        maxSpeed: mm,
        minSpeed: .5,
        pitchAcceleration: .0125,
        friction: 0,
        impulseDecayTicks: 100,
        biasMagnitude: 1.5,
        excessVelocityBleedPerTick: .5
      }
    }
    const Da = {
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
          activeMovementType: Gm.o.GLIDING,
          durationMs: null,
          exitsVehicleOnEnd: !1
        },
        airborneMovement: Va(13)
      },
      ua = {
        [Gm.k.WOOD]: {},
        [Gm.k.IRON]: {
          airborneMovement: Va(17)
        },
        [Gm.k.GOLD]: {
          airborneMovement: Va(21)
        },
        [Gm.k.DIAMOND]: {
          airborneMovement: Va(25)
        }
      },
      Pa = {
        gravityMultiplier: 0,
        upwardImpulseOnUse: 20,
        ...Ja("Red"),
        airborneMode: {
          activeMovementType: Gm.o.FLOATING,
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
      ta = {
        [Gm.c.YELLOW]: Ja("Yellow"),
        [Gm.c.WHITE]: Ja("White"),
        [Gm.c.RED]: Ja("Red"),
        [Gm.c.PURPLE]: Ja("Purple"),
        [Gm.c.PINK]: Ja("Pink"),
        [Gm.c.ORANGE]: Ja("Orange"),
        [Gm.c.MAGENTA]: Ja("Magenta"),
        [Gm.c.LIME]: Ja("Lime"),
        [Gm.c.LIGHT_GRAY]: Ja("Light Gray"),
        [Gm.c.LIGHT_BLUE]: Ja("Light Blue"),
        [Gm.c.GREEN]: Ja("Green"),
        [Gm.c.GRAY]: Ja("Gray"),
        [Gm.c.CYAN]: Ja("Cyan"),
        [Gm.c.BROWN]: Ja("Brown"),
        [Gm.c.BLUE]: Ja("Blue"),
        [Gm.c.BLACK]: Ja("Black")
      };

    function Ja(mm) {
      return {
        effect: {
          name: "Floating",
          icon: `${mm} Balloon`,
          duration: 16e3
        }
      }
    }
    const Aa = {
      [Gm.q.ROTATION_1]: {
        fixedHeading: 0
      },
      [Gm.q.ROTATION_2]: {
        fixedHeading: Math.PI / 2
      },
      [Gm.q.ROTATION_3]: {
        fixedHeading: Math.PI
      },
      [Gm.q.ROTATION_4]: {
        fixedHeading: -Math.PI / 2
      }
    };
    var Za = function(mm) {
      return mm[mm.Unset = 0] = "Unset", mm[mm.Off = 1] = "Off", mm[mm.On = 2] = "On", mm
    }(Za || {});
    class ka {
      constructor(mm, xm) {
        this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
          ...ga.c,
          ...mm
        };
        const Qm = {};
        for (const Ym in xm) {
          const mm = Number(Ym);
          Qm[mm] = {
            ...this.baseSettings,
            ...xm[mm]
          }
        }
        this.tierSettings = {
          ...Qm
        };
        const am = {},
          Xm = {};
        for (const Ym in this.baseSettings) {
          const mm = this.baseSettings[Ym];
          if ("number" !== typeof mm) continue;
          let xm = mm,
            Qm = mm;
          for (const am in this.tierSettings) {
            const mm = this.tierSettings[am][Ym];
            "number" === typeof mm && (mm > Qm && (Qm = mm), mm < xm && (xm = mm))
          }
          am[Ym] = xm, Xm[Ym] = Qm
        }
        this.minSettings = {
          ...am
        }, this.maxSettings = {
          ...Xm
        };
        const Om = this.buildTierLookups((mm => mm.speedMultiplierByBlock), oa),
          nm = this.buildTierLookups((mm => mm.canAutoStepByBlock), Sa);
        this.baseBlockLookups = {
          speedMultiplier: Om.base,
          canAutoStep: nm.base
        };
        const gm = {};
        for (const Ym in this.tierSettings) {
          const mm = Number(Ym);
          gm[mm] = {
            speedMultiplier: Om.tiers[mm],
            canAutoStep: nm.tiers[mm]
          }
        }
        this.tierBlockLookups = gm
      }
      getAllSettingsForTier(mm) {
        return null === mm ? this.baseSettings : this.tierSettings[mm]
      }
      getBlockLookupsForTier(mm) {
        return null === mm ? this.baseBlockLookups : this.tierBlockLookups[mm]
      }
      getMinSetting(mm) {
        return this.minSettings[mm]
      }
      getMaxSetting(mm) {
        return this.maxSettings[mm]
      }
      buildTierLookups(mm, xm) {
        const Qm = mm(this.baseSettings),
          am = xm(Qm),
          Xm = {};
        for (const Om in this.tierSettings) {
          const nm = Number(Om),
            gm = mm(this.tierSettings[nm]);
          Xm[nm] = gm === Qm ? am : xm(gm)
        }
        return {
          base: am,
          tiers: Xm
        }
      }
    }

    function oa(mm) {
      return (0, nm.Zb)(mm) ? null : (0, nm.H)(aa.m, (xm => {
        var Qm;
        return null !== (Qm = mm[(0, aa.j)(xm)]) && void 0 !== Qm ? Qm : 1
      }), Float64Array)
    }

    function Sa(mm) {
      return (0, nm.Zb)(mm) ? null : (0, nm.H)(aa.m, (xm => {
        const Qm = mm[(0, aa.j)(xm)];
        return void 0 === Qm ? Za.Unset : Qm ? Za.On : Za.Off
      }), Uint8Array)
    }
    const Ta = {
      [Gm.p.DEFAULT]: new ka(ga.c, {}),
      [Gm.p.BOAT]: new ka(Ya, va),
      [Gm.p.GLIDER]: new ka(Da, ua),
      [Gm.p.BALLOON]: new ka(Pa, ta),
      [Gm.p.SLEEPING]: new ka({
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
      }, Aa),
      [Gm.p.RIDING_MOB]: new ka({
        WY: 1,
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
      [Gm.p.CAR]: new ka(Ka, ba),
      [Gm.p.HOVERCRAFT]: new ka({
        WY: .5,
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
    const ra = (0, aa.l)("Water"),
      da = (0, aa.l)("Lava"),
      sa = ((0, aa.l)("Air"), (0, aa.l)("River Water"), (0, aa.l)(Oa), {
        physicsState: {
          type: Gm.p.CAR,
          tier: Gm.h.KART
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      }),
      Ga = {
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .75, -.35]
        }]
      };

    function fa(mm, xm, Qm) {
      return {
        meshItemName: `INTERNAL_MESH_${mm}`,
        physicsState: {
          type: Gm.p.CAR,
          tier: xm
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
            icon: mm
          },
          ...Qm
        }
      }
    }
    const ha = (Ua = Gm.p.CAR, Na = Gm.h.OFF_ROADER, Ta[Ua].getAllSettingsForTier(Na));
    var Ua, Na;
    const wa = {
      Boat: {
        meshItemName: "INTERNAL_MESH_Boat",
        physicsState: {
          type: Gm.p.BOAT,
          tier: Gm.g.WOOD
        },
        validBlockIds: [ra, da],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      "Obsidian Boat": {
        meshItemName: "INTERNAL_MESH_Obsidian Boat",
        physicsState: {
          type: Gm.p.BOAT,
          tier: Gm.g.OBSIDIAN
        },
        validBlockIds: [ra, da],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Speedboat: {
        meshItemName: "INTERNAL_MESH_Speedboat",
        physicsState: {
          type: Gm.p.BOAT,
          tier: Gm.g.SPEED
        },
        validBlockIds: [ra],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Hovercraft: {
        meshItemName: "INTERNAL_MESH_Hovercraft",
        physicsState: {
          type: Gm.p.HOVERCRAFT,
          tier: null
        },
        validBlockIds: "solidBlocksOrFluid",
        meshSize: 4,
        placeSound: null
      },
      "Yellow Kart": {
        ...sa,
        meshItemName: "INTERNAL_MESH_Yellow Kart"
      },
      "White Kart": {
        ...sa,
        meshItemName: "INTERNAL_MESH_White Kart"
      },
      "Red Kart": {
        ...sa,
        meshItemName: "INTERNAL_MESH_Red Kart"
      },
      "Purple Kart": {
        ...sa,
        meshItemName: "INTERNAL_MESH_Purple Kart"
      },
      "Pink Kart": {
        ...sa,
        meshItemName: "INTERNAL_MESH_Pink Kart"
      },
      "Orange Kart": {
        ...sa,
        meshItemName: "INTERNAL_MESH_Orange Kart"
      },
      "Magenta Kart": {
        ...sa,
        meshItemName: "INTERNAL_MESH_Magenta Kart"
      },
      "Lime Kart": {
        ...sa,
        meshItemName: "INTERNAL_MESH_Lime Kart"
      },
      "Light Gray Kart": {
        ...sa,
        meshItemName: "INTERNAL_MESH_Light Gray Kart"
      },
      "Light Blue Kart": {
        ...sa,
        meshItemName: "INTERNAL_MESH_Light Blue Kart"
      },
      "Green Kart": {
        ...sa,
        meshItemName: "INTERNAL_MESH_Green Kart"
      },
      "Gray Kart": {
        ...sa,
        meshItemName: "INTERNAL_MESH_Gray Kart"
      },
      "Cyan Kart": {
        ...sa,
        meshItemName: "INTERNAL_MESH_Cyan Kart"
      },
      "Brown Kart": {
        ...sa,
        meshItemName: "INTERNAL_MESH_Brown Kart"
      },
      "Blue Kart": {
        ...sa,
        meshItemName: "INTERNAL_MESH_Blue Kart"
      },
      "Black Kart": {
        ...sa,
        meshItemName: "INTERNAL_MESH_Black Kart"
      },
      "Off Roader": {
        meshItemName: "INTERNAL_MESH_Off Roader",
        physicsState: {
          type: Gm.p.CAR,
          tier: Gm.h.OFF_ROADER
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
        ...Ga,
        meshItemName: "INTERNAL_MESH_Gold Mining Drill",
        physicsState: {
          type: Gm.p.CAR,
          tier: Gm.h.GOLD_MINING_DRILL
        }
      },
      "Iron Mining Drill": {
        ...Ga,
        meshItemName: "INTERNAL_MESH_Iron Mining Drill",
        physicsState: {
          type: Gm.p.CAR,
          tier: Gm.h.IRON_MINING_DRILL
        }
      },
      "Diamond Mining Drill": {
        ...Ga,
        meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
        physicsState: {
          type: Gm.p.CAR,
          tier: Gm.h.DIAMOND_MINING_DRILL
        }
      },
      "Moonstone Mining Drill": {
        ...Ga,
        meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
        physicsState: {
          type: Gm.p.CAR,
          tier: Gm.h.MOONSTONE_MINING_DRILL
        }
      },
      "Armored Car": {
        meshItemName: "INTERNAL_MESH_Armored Car",
        physicsState: {
          type: Gm.p.CAR,
          tier: Gm.h.ARMORED_CAR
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
          type: Gm.p.CAR,
          tier: Gm.h.CAR
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      "City Mini": fa("City Mini", Gm.h.CAR),
      "Muscle Car": fa("Muscle Car", Gm.h.CAR),
      "Police Car": fa("Police Car", Gm.h.CAR),
      "F1 Racer": fa("F1 Racer", Gm.h.KART),
      Truck: fa("Truck", Gm.h.ARMORED_CAR),
      "Monster Truck": fa("Monster Truck", Gm.h.OFF_ROADER),
      "Amphibious Buggy": {
        ...fa("Amphibious Buggy", Gm.h.OFF_ROADER, {
          WY: .5,
          jumpMultiplier: .5 * ha.jumpMultiplier / ha.WY,
          fluidDragVertical: 2,
          fluidDragHorizontal: .5,
          fluidSpeedMultiplier: .6,
          steering: {
            ...ha.steering,
            gripInFluid: !0
          }
        }),
        validBlockIds: "solidBlocksOrFluid",
        parkedBodySize: {
          width: .5,
          height: 1.2
        }
      },
      Motorcycle: fa("Motorcycle", Gm.h.KART)
    };
    Object.values(wa).map((mm => mm.meshItemName));
    const Ia = {
        meshAttachment: {
          size: .12,
          offset: [0, 1.8, -.24],
          rotation: [0, 0, 0]
        }
      },
      Ea = {
        "Yellow Balloon": {
          ...Ia,
          physicsState: {
            type: Gm.p.BALLOON,
            tier: Gm.c.YELLOW
          }
        },
        "White Balloon": {
          ...Ia,
          physicsState: {
            type: Gm.p.BALLOON,
            tier: Gm.c.WHITE
          }
        },
        "Red Balloon": {
          ...Ia,
          physicsState: {
            type: Gm.p.BALLOON,
            tier: Gm.c.RED
          }
        },
        "Purple Balloon": {
          ...Ia,
          physicsState: {
            type: Gm.p.BALLOON,
            tier: Gm.c.PURPLE
          }
        },
        "Pink Balloon": {
          ...Ia,
          physicsState: {
            type: Gm.p.BALLOON,
            tier: Gm.c.PINK
          }
        },
        "Orange Balloon": {
          ...Ia,
          physicsState: {
            type: Gm.p.BALLOON,
            tier: Gm.c.ORANGE
          }
        },
        "Magenta Balloon": {
          ...Ia,
          physicsState: {
            type: Gm.p.BALLOON,
            tier: Gm.c.MAGENTA
          }
        },
        "Lime Balloon": {
          ...Ia,
          physicsState: {
            type: Gm.p.BALLOON,
            tier: Gm.c.LIME
          }
        },
        "Light Gray Balloon": {
          ...Ia,
          physicsState: {
            type: Gm.p.BALLOON,
            tier: Gm.c.LIGHT_GRAY
          }
        },
        "Light Blue Balloon": {
          ...Ia,
          physicsState: {
            type: Gm.p.BALLOON,
            tier: Gm.c.LIGHT_BLUE
          }
        },
        "Green Balloon": {
          ...Ia,
          physicsState: {
            type: Gm.p.BALLOON,
            tier: Gm.c.GREEN
          }
        },
        "Gray Balloon": {
          ...Ia,
          physicsState: {
            type: Gm.p.BALLOON,
            tier: Gm.c.GRAY
          }
        },
        "Cyan Balloon": {
          ...Ia,
          physicsState: {
            type: Gm.p.BALLOON,
            tier: Gm.c.CYAN
          }
        },
        "Brown Balloon": {
          ...Ia,
          physicsState: {
            type: Gm.p.BALLOON,
            tier: Gm.c.BROWN
          }
        },
        "Blue Balloon": {
          ...Ia,
          physicsState: {
            type: Gm.p.BALLOON,
            tier: Gm.c.BLUE
          }
        },
        "Black Balloon": {
          ...Ia,
          physicsState: {
            type: Gm.p.BALLOON,
            tier: Gm.c.BLACK
          }
        }
      };
    const Ba = {
        meshAttachment: {
          size: 3,
          offset: [0, .72, .3],
          rotation: [-Math.PI / 2, Math.PI, Math.PI]
        }
      },
      pa = {
        "Wood Hang Glider": {
          ...Ba,
          physicsState: {
            type: Gm.p.GLIDER,
            tier: Gm.k.WOOD
          }
        },
        "Iron Hang Glider": {
          ...Ba,
          physicsState: {
            type: Gm.p.GLIDER,
            tier: Gm.k.IRON
          }
        },
        "Gold Hang Glider": {
          ...Ba,
          physicsState: {
            type: Gm.p.GLIDER,
            tier: Gm.k.GOLD
          }
        },
        "Diamond Hang Glider": {
          ...Ba,
          physicsState: {
            type: Gm.p.GLIDER,
            tier: Gm.k.DIAMOND
          }
        }
      };
    const la = new Set(Object.values(Ea).map((mm => mm.physicsState.type))),
      Ma = new Set(Object.values(pa).map((mm => mm.physicsState.type)));

    function ia(mm) {
      return mm === Gm.p.DEFAULT || function(mm) {
        return la.has(mm) || Ma.has(mm)
      }(mm)
    }
    var Wa = Qm(16),
      ja = Qm(45696),
      qa = Qm(42787),
      za = Qm(39661),
      La = Qm(45703);
    const Ca = {
        now: () => performance.now(),
        after: (mm, xm) => {
          const Qm = setTimeout(xm, mm);
          return () => {
            clearTimeout(Qm)
          }
        }
      },
      Ra = La.f / La.m * 1e3 + 200;
    class Ha {
      constructor(mm, xm, Qm) {
        this.send = mm, this.isSuspended = xm, this.clock = Qm, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(mm, xm) {
        const Qm = (0, La.p)(mm, xm);
        null !== Qm && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(mm)}: 100 are already waiting to be sent`) : (this.held.push({
          message: Qm,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(Qm))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < La.f || this.clock.now() - this.sentAt[0] >= Ra
      }
      sendNow(mm) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > La.f && this.sentAt.shift(), this.send(mm)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= La.j) return;
        const mm = this.held.map((mm => {
          let {
            message: xm
          } = mm;
          return xm.dY
        }));
        this.held.length = 0, console.warn(`Dropping ${mm.length} game messages, the oldest held over ${La.j} ms: ${JSON.stringify(mm)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const mm = this.isSuspended() ? 250 : this.sentAt[0] + Ra - this.clock.now();
        this.cancelFlush = this.clock.after(mm, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const mm = this.held[0];
            this.held.shift(), this.sendNow(mm.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
    var mX = Qm(5154),
      xX = Qm.n(mX);
    const QX = [1, 1, 1];

    function aX(mm) {
      if (!mm) return [...QX];
      try {
        const [xm, Qm, am] = xX()(mm).rgb().array();
        return [xm / 255, Qm / 255, am / 255]
      } catch (xm) {
        return console.warn(`Invalid groundArrowPath colour "${mm}":`, xm), [...QX]
      }
    }
    var XX = Qm(8598),
      OX = Qm(922);
    const nX = {
        underground: {
          hz: 450,
          dry: .45,
          wet: .7
        },
        cabin: {
          hz: 900,
          dry: .7,
          wet: 0
        }
      },
      gX = new Map,
      YX = new WeakMap;

    function vX(mm, xm) {
      let {
        howl: Qm,
        id: am,
        restore: Xm,
        input: Om,
        masterGain: nm
      } = xm;
      Qm.off("stop", Xm, am), Qm.off("end", Xm, am), YX.delete(mm), mm.disconnect(Om), mm.connect(nm)
    }

    function cX(mm, xm, Qm) {
      const am = gX.get(Qm);
      if ((null === am || void 0 === am ? void 0 : am.context) === mm) return am;
      const {
        hz: Xm,
        dry: Om,
        wet: nm
      } = nX[Qm], gm = mm.createBiquadFilter();
      gm.type = "lowpass", gm.frequency.value = Xm;
      const Ym = mm.createGain();
      if (Ym.gain.value = Om, gm.connect(Ym).connect(xm), nm > 0) {
        const Qm = mm.createConvolver();
        Qm.buffer = function(mm) {
          const xm = Math.round(2.2 * mm.sampleRate),
            Qm = mm.createBuffer(2, xm, mm.sampleRate);
          for (let am = 0; am < 2; am++) {
            const mm = Qm.getChannelData(am);
            for (let Qm = 0; Qm < xm; Qm++) mm[Qm] = (2 * Math.random() - 1) * (1 - Qm / xm) ** 3
          }
          return Qm
        }(mm);
        const am = mm.createGain();
        am.gain.value = nm, gm.connect(Qm).connect(am).connect(xm)
      }
      return gX.set(Qm, gm), gm
    }
    var KX = Qm(39485);
    const yX = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      eX = [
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
      FX = eX.map((mm => {
        let [xm] = mm;
        return xm
      })),
      bX = Uint8Array.from(eX, (mm => {
        let [, xm] = mm;
        return xm
      })),
      VX = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      DX = 8,
      uX = [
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
    var PX = Qm(14109),
      tX = Qm(39477),
      JX = Qm(2338),
      AX = Qm(42804);
    const ZX = "waterEnter",
      kX = "waterDive",
      oX = "waterSwim",
      SX = "waterUnder",
      TX = "waterMove",
      rX = "waterBubble",
      dX = [SX, TX],
      sX = [ZX, kX, oX, rX, ...dX];

    function GX(mm, xm) {
      const Qm = mm.getDurationMs();
      return Qm > 0 ? mm.loudness * Math.max(0, 1 - (xm - mm.startMs) / Qm) : 0
    }
    class fX {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = mm, this.maxPerGroup = xm, this.voices = []
      }
      admit(mm) {
        if (this.voices = this.voices.filter((mm => mm.isAlive())), null !== mm.group) {
          const xm = this.voices.filter((xm => xm.group === mm.group));
          if (xm.length >= this.maxPerGroup && !this.dropLeastWorth(xm, mm)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, mm)) && (this.voices.push(mm), !0)
      }
      dropLeastWorth(mm, xm) {
        let Qm = null,
          am = 1 / 0;
        for (const Xm of mm) {
          if (!Xm.canStop()) continue;
          const mm = GX(Xm, xm.startMs);
          mm < am && (Qm = Xm, am = mm)
        }
        return !(!Qm || xm.loudness < am) && (this.voices.splice(this.voices.indexOf(Qm), 1), Qm.stop(), !0)
      }
    }
    class hX {
      constructor(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : OX.d;
        this.sound = mm, this.onError = xm, this.idle = Qm, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = mm => {
          this.cancelIdle = null;
          try {
            if (mm.timeRemaining() >= 1) {
              let mm = this.queue.shift();
              for (; void 0 !== mm && !this.load(mm);) mm = this.queue.shift()
            }
          } catch (xm) {
            this.onError(xm)
          } finally {
            this.schedule()
          }
        }
      }
      preload(mm) {
        const xm = [...mm].sort(((mm, xm) => mm - xm));
        for (const Qm of xm) this.asked.has(Qm) || (this.asked.add(Qm), this.queue.push(Qm));
        this.schedule()
      }
      cancel() {
        var mm;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (mm = this.cancelIdle) || void 0 === mm || mm.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(mm) {
        const xm = this.sound(mm, !1),
          Qm = this.sound(mm, !0),
          [am, Xm] = "unloaded" === xm.state() && "unloaded" !== Qm.state() ? [Qm, xm] : [xm, Qm],
          Om = this.gen,
          nm = () => {
            try {
              Om === this.gen && "unloaded" === Xm.state() && Xm.load()
            } catch (mm) {
              this.onError(mm)
            }
          },
          gm = am.state();
        return "unloaded" === gm ? (am.once("load", nm), am.load(), !0) : "unloaded" === Xm.state() && ("loading" === gm ? (am.once("load", nm), !1) : (Xm.load(), !0))
      }
    }
    var UX = Qm(44571);

    function NX(mm) {
      var xm;
      const Qm = function(mm) {
        let xm = 0,
          Qm = FX.length;
        for (; xm < Qm;) {
          const am = xm + Qm >>> 1;
          FX[am] < mm ? xm = am + 1 : Qm = am
        }
        return xm
      }(mm);
      if ("" === mm || null === (xm = FX[Qm]) || void 0 === xm || !xm.startsWith(mm)) return null;
      if (FX[Qm] === mm) return [Qm, 1];
      let am = Qm + 1;
      for (; am < FX.length && FX[am].startsWith(mm);) am++;
      return [Qm, am - Qm]
    }

    function wX(mm) {
      let [xm, Qm] = mm, am = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === Qm ? xm : xm + Math.floor(am() * Qm)
    }

    function IX(mm) {
      for (const xm of uX)
        if (xm[0] <= mm && mm < xm[0] + xm[1]) return xm;
      return null
    }

    function EX(mm) {
      const xm = [];
      for (const Qm of mm) {
        const mm = NX(Qm);
        if (null !== mm)
          for (let Qm = mm[0]; Qm < mm[0] + mm[1]; Qm++) xm.push(Qm)
      }
      return xm
    }

    function BX(mm) {
      const xm = [];
      for (let Qm = 0; Qm < bX.length; Qm++) bX[Qm] === mm && xm.push(Qm);
      return xm
    }
    const pX = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      lX = IQ.g.rF * IQ.g.playerEyeToHeightRatio,
      MX = [0, 0, -1, 0, 1, 0],
      iX = yX.indexOf("note");

    function WX(mm) {
      return mm >= 0 ? Math.min(1, mm) : 0
    }
    class jX {
      constructor(mm, xm, Qm, am, Xm) {
        this.group = mm, this.loudness = xm, this.startMs = Qm, this.howl = am, this.host = Xm, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const mm = this.host.alive(this.id);
        return mm ? 1e3 * this.howl.duration(this.id) / mm.rate : 0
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
    class qX {
      constructor(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          am = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = mm, this.listener = xm, this.now = Qm, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new fX, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: mm => this.aliveVoice(mm),
          started: mm => this.started.has(mm),
          drop: mm => {
            var xm;
            null === (xm = this.live.get(mm)) || void 0 === xm || xm.howl.stop(mm), this.forget(mm)
          }
        }, this.handlers = {
          playSound: (mm, xm, Qm, am, Xm, Om, nm, gm, Ym) => {
            if (am >= FX.length) return;
            const cm = 0 !== (Xm & Pm.je.Loop);
            (0, JX.o)("audio") && FX[am].startsWith("water") && (0, JX.j)("audio", `water: play ${FX[am]} volume ${nm.toFixed(2)}${cm?" loop":""}${Xm&Pm.je.TwoD?"":" spatial (not the local player's)"}`), Xm & Pm.je.TwoD ? this.start(am, !1, nm, Om, gm, cm, IX(am)) : this.startSpatial(am, nm, Om, gm, cm, mm, xm, Qm, Ym, this.earDistSq(mm, xm, Qm), IX(am))
          },
          soundPos: (mm, xm, Qm, am) => {
            const Xm = this.core.get(am);
            var Om;
            void 0 !== Xm && (null === (Om = this.live.get(Xm)) || void 0 === Om || Om.howl.pos(Qm, xm, mm, Xm))
          },
          soundSet: (mm, xm, Qm, am) => {
            const Xm = this.core.get(mm),
              Om = void 0 === Xm ? void 0 : this.live.get(Xm);
            void 0 !== Xm && Om && (this.setRel(Xm, xm), Om.rate = Qm, Om.howl.rate(Qm, Xm), Om.spatial && Om.howl.pannerAttr({
              refDistance: am
            }, Xm))
          },
          soundFade: (mm, xm, Qm, am) => {
            const Xm = this.core.get(mm);
            void 0 !== Xm && this.fade(Xm, xm, Qm, 0 !== (am & Pm.fe.StopAfter))
          },
          soundStop: mm => {
            const xm = this.core.get(mm);
            void 0 !== xm && (this.stopSound(xm), this.forget(xm))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new hX(((mm, xm) => this.howl(mm, xm)), (mm => {
          this.errors++, console.error("Audio preload failed", mm)
        }), am)
      }
      preload(mm) {
        this.loader.preload(mm)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let mm = 0; mm < FX.length; mm++) {
          if (tX.d.has(yX[bX[mm]])) continue;
          const xm = [];
          for (const Qm of [!1, !0]) {
            const am = zX(mm, Qm),
              Xm = this.howls.get(am);
            void 0 !== Xm && "loading" !== Xm.state() && xm.push({
              key: am,
              howl: Xm
            })
          }
          if (xm.some((mm => {
              let {
                howl: xm
              } = mm;
              return "loaded" === xm.state()
            })))
            for (const {
                key: mm,
                howl: Qm
              }
              of xm) this.howls.delete(mm), "loaded" === Qm.state() ? (0, PX.i)(Qm) : Qm.unload()
        }
      }
      onAudioEvent(mm, xm, Qm, am) {
        if (mm < Pm.n.PlaySound || mm > Pm.n.SoundReset) return !1;
        try {
          return (0, Pm.ve)(mm, xm, Qm, am, this.handlers)
        } catch (Xm) {
          return this.errors++, console.error("Audio event failed", Xm), !0
        }
      }
      applyListener(mm) {
        const xm = 0 !== Pm.y.underwater(mm, 0);
        xm !== this.underwater && (this.underwater = xm, this.listener.muffle(xm));
        const Qm = 0 !== Pm.y.waterNear(mm, 0);
        if (Qm !== this.waterNear && (this.waterNear = Qm, Qm)) try {
          for (const mm of EX(dX)) {
            const xm = this.howl(mm, !1);
            "unloaded" === xm.state() && xm.load()
          }
        } catch (Om) {
          this.errors++, console.error("Audio preload failed", Om)
        }
        const am = this.nextPose;
        for (let nm = 0; nm < 3; nm++) am[2 - nm] = Pm.y.listener(mm, 0, nm), am[5 - nm] = Pm.y.forward(mm, 0, nm), am[8 - nm] = Pm.y.up(mm, 0, nm);
        0 === am[3] && 0 === am[4] && 0 === am[5] && am.set(this.posed ? this.pose.subarray(3) : MX, 3);
        for (let nm = 0; nm < 9; nm++)
          if (!Number.isFinite(am[nm])) return;
        const Xm = this.pose;
        if (this.posed) {
          let mm = !0;
          for (let xm = 0; xm < 9 && mm; xm++) mm = am[xm] === Xm[xm];
          if (mm) return
        }
        this.listener.apply(am) && (Xm.set(am), this.posed = !0)
      }
      playGame(mm, xm, Qm, am, Xm, Om, nm) {
        const gm = NX(mm);
        if (null === gm) return UX.e;
        const Ym = wX(gm),
          cm = gm[1] > 1 ? gm : null;
        if (!Qm) {
          const {
            howl: mm,
            id: Qm
          } = this.start(Ym, !1, xm, 0, 1, nm, cm);
          return this.gameSound(mm, Qm, !1)
        }
        const Km = Qm[0],
          ym = Qm[1] + lX,
          em = Qm[2];
        if (!Number.isFinite(Km) || !Number.isFinite(ym) || !Number.isFinite(em)) return UX.e;
        let Fm;
        if (am) {
          const mm = Km - am[0],
            xm = ym - am[1],
            Qm = em - am[2];
          if (Fm = mm * mm + xm * xm + Qm * Qm, Fm > Xm * Xm) return UX.e
        } else Fm = this.earDistSq(Km, ym, em);
        const bm = this.startSpatial(Ym, xm, 0, 1, nm, Km, ym, em, Om, Fm, cm);
        return bm ? this.gameSound(bm.howl, bm.id, !0) : UX.e
      }
      setMaster(mm, xm) {
        this.level = WX(mm);
        const Qm = xm ? this.level : 0;
        if (Qm !== this.master) {
          this.master = Qm;
          for (const [mm, xm] of this.live) LX(xm), xm.gain = xm.rel * this.master, (0, PX.f)(xm.howl, xm.gain, mm)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const mm of [...this.core.values()]) this.stopSound(mm);
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const mm of [...this.live.keys()]) this.stopSound(mm), this.forget(mm);
        this.core.clear()
      }
      gameSound(mm, xm, Qm) {
        const am = {
          stop: () => (this.stopSound(xm), am),
          fade: (mm, Qm, Xm) => {
            var Om, nm;
            const gm = this.level > 0 ? Qm / this.level : Qm > 0 && null !== (Om = null === (nm = this.live.get(xm)) || void 0 === nm ? void 0 : nm.rel) && void 0 !== Om ? Om : 0;
            return this.fade(xm, gm, Xm, !1), am
          },
          rate: Qm => {
            const Xm = this.live.get(xm);
            return Xm && (Xm.rate = function(mm) {
              return mm > 0 && mm < 1 / 0 ? mm : 1
            }(Qm), mm.rate(Xm.rate, xm)), am
          },
          getVolume: () => {
            var mm, Qm;
            return (null !== (mm = null === (Qm = this.live.get(xm)) || void 0 === Qm ? void 0 : Qm.rel) && void 0 !== mm ? mm : 0) * this.level
          },
          getRelativeVolume: () => {
            var mm, Qm;
            return null !== (mm = null === (Qm = this.live.get(xm)) || void 0 === Qm ? void 0 : Qm.rel) && void 0 !== mm ? mm : 0
          },
          setRelativeVolume: mm => (this.setRel(xm, mm), am),
          fadeRelativeVolume: (mm, Qm) => (this.fade(xm, mm, Qm, !1), am),
          setPannerAttr: Xm => {
            if (Qm && this.live.has(xm)) {
              const Qm = {
                ...pX,
                refDistance: 3
              };
              for (const [mm, xm] of Object.entries(Xm)) "number" !== typeof xm && "string" !== typeof xm || (Qm[mm] = xm);
              mm.pannerAttr({
                coneOuterAngle: Qm.coneOuterAngle
              }, xm), mm.pannerAttr(Qm, xm)
            }
            return am
          },
          setPosition: Xm => (Qm && this.live.has(xm) && Number.isFinite(Xm[0] + Xm[1] + Xm[2]) && mm.pos(Xm[2], Xm[1], Xm[0], xm), am),
          setMuffle: Qm => (this.live.has(xm) && this.listener.muffleSound(mm, xm, Qm), am)
        };
        return am
      }
      startSpatial(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km) {
        const ym = this.howl(mm, !0);
        let em = null;
        if (!Xm) {
          if (this.failed.has(ym)) return null;
          const Qm = bX[mm] === iX ? null : (Fm = FX[mm]).replace(/[_\-\s]*\d+$/, "") || Fm,
            am = function(mm, xm, Qm) {
              return Qm <= 0 ? 0 : mm * Qm / Math.max(xm, Qm)
            }(WX(xm), Math.sqrt(cm), Ym);
          if (em = new jX(Qm, am, this.now(), ym, this.voiceHost), !this.voices.admit(em)) return null
        }
        var Fm;
        this.loadOnFirstPlay(ym, Km, !0);
        const bm = function(mm, xm, Qm, am, Xm) {
          if ("loaded" !== mm.state() || 0 !== mm._queue.length || !Number.isFinite(xm + Qm + am)) return Xm();
          mm._pos = [am, Qm, xm];
          try {
            return Xm()
          } finally {
            mm._pos = null
          }
        }(ym, Om, nm, gm, (() => this.start(mm, !0, xm, Qm, am, Xm, Km)));
        return em && (em.id = bm.id, em.direct = "loaded" === ym.state() && !ym._playLock), ym.pannerAttr({
          coneOuterAngle: 360
        }, bm.id), ym.pannerAttr({
          ...pX,
          refDistance: Ym
        }, bm.id), ym.pos(gm, nm, Om, bm.id), !Xm && this.posed && (0, AX.d)() && (0, AX.c)(yX[bX[mm]], FX[mm], Om - this.pose[2], gm - this.pose[0]), bm
      }
      aliveVoice(mm) {
        const xm = this.live.get(mm);
        if (!xm) return;
        const Qm = xm.howl._soundById(mm);
        if (Qm && !Qm._ended) return xm;
        this.forget(mm)
      }
      earDistSq(mm, xm, Qm) {
        if (!this.posed) return 0;
        const am = mm - this.pose[2],
          Xm = xm - this.pose[1],
          Om = Qm - this.pose[0];
        return am * am + Xm * Xm + Om * Om
      }
      start(mm, xm, Qm, am, Xm, Om, nm) {
        const gm = WX(Qm),
          Ym = this.howl(mm, xm);
        this.loadOnFirstPlay(Ym, nm, xm);
        const cm = gm * this.master,
          Km = (0, PX.e)(Ym, cm);
        return this.live.set(Km, {
          howl: Ym,
          rel: gm,
          gain: cm,
          fadeFrom: cm,
          fadeAt: 0,
          fadeMs: 0,
          waitingFadeMs: 0,
          rate: Xm,
          handle: am,
          spatial: xm,
          stopTimer: void 0
        }), 0 !== am && this.core.set(am, Km), 1 !== Xm && Ym.rate(Xm, Km), Om && Ym.loop(!0, Km), {
          howl: Ym,
          id: Km
        }
      }
      loadOnFirstPlay(mm, xm, Qm) {
        "unloaded" === mm.state() && (mm.load(), null !== xm && this.loadPick(xm, Qm))
      }
      loadPick(mm, xm) {
        let [Qm, am] = mm;
        for (let Om = Qm; Om < Qm + am; Om++) {
          var Xm;
          const mm = this.howl(Om, xm);
          "unloaded" === mm.state() && "loading" !== (null === (Xm = this.howls.get(zX(Om, !xm))) || void 0 === Xm ? void 0 : Xm.state()) && mm.load()
        }
      }
      howl(mm, xm) {
        const Qm = zX(mm, xm);
        let am = this.howls.get(Qm);
        if (!am) {
          const Xm = this.createHowl(FX[mm], xm);
          Xm.on("end", (mm => {
            Xm.loop(mm) || this.forget(mm)
          })), Xm.on("stop", (mm => {
            this.forget(mm)
          })), Xm.on("play", (mm => {
            const xm = this.live.get(mm);
            xm && (this.started.add(mm), xm.waitingFadeMs > 0 && this.runFade(xm, mm, xm.fadeFrom, xm.waitingFadeMs))
          })), Xm.on("loaderror", (mm => {
            if ("loaded" !== Xm.state()) {
              this.failed.add(Xm);
              for (const [mm, xm] of this.live) xm.howl === Xm && this.forget(mm)
            } else "number" === typeof mm && this.forget(mm)
          })), this.howls.set(Qm, Xm), am = Xm
        }
        return am
      }
      setRel(mm, xm) {
        const Qm = this.live.get(mm);
        Qm && (CX(Qm), LX(Qm), Qm.rel = WX(xm), Qm.gain = Qm.rel * this.master, (0, PX.f)(Qm.howl, Qm.gain, mm))
      }
      fade(mm, xm, Qm, am) {
        const Xm = this.live.get(mm);
        if (!Xm) return;
        CX(Xm);
        const {
          howl: Om
        } = Xm, nm = Xm.waitingFadeMs > 0 ? Xm.fadeFrom : this.gainNow(Xm);
        Xm.rel = WX(xm), Xm.gain = Xm.rel * this.master;
        const gm = Qm > 0 ? Math.min(Qm, 65535) : 0,
          Ym = "loaded" !== Om.state() || Om._playLock,
          cm = !this.started.has(mm) && (Ym || Om._queue.length > 0),
          Km = 0 === gm || nm === Xm.gain || Ym && !cm && Om._queue.some((mm => "fade" === mm.event));
        LX(Xm), Km ? (0, PX.f)(Om, Xm.gain, mm) : cm ? (Xm.fadeFrom = nm, Xm.waitingFadeMs = gm) : this.runFade(Xm, mm, nm, gm), am && (Km ? this.stopSound(mm) : Xm.stopTimer = setTimeout((() => {
          Xm.stopTimer = void 0, this.stopSound(mm)
        }), gm))
      }
      stopSound(mm) {
        const xm = this.live.get(mm);
        xm && (xm.waitingFadeMs > 0 && (xm.waitingFadeMs = 0, (0, PX.f)(xm.howl, 0, mm)), xm.howl.stop(mm))
      }
      runFade(mm, xm, Qm, am) {
        mm.waitingFadeMs = 0, mm.fadeFrom = Qm, mm.fadeAt = this.now(), mm.fadeMs = am, mm.howl.fade(Qm, mm.gain, am, xm)
      }
      gainNow(mm) {
        if (mm.fadeMs > 0) {
          const xm = (this.now() - mm.fadeAt) / mm.fadeMs;
          if (xm < 1) return mm.fadeFrom + (mm.gain - mm.fadeFrom) * Math.max(0, xm);
          mm.fadeMs = 0
        }
        return mm.gain
      }
      forget(mm) {
        this.started.delete(mm);
        const xm = this.live.get(mm);
        xm && (CX(xm), this.live.delete(mm), 0 !== xm.handle && this.core.get(xm.handle) === mm && this.core.delete(xm.handle))
      }
    }

    function zX(mm, xm) {
      return 2 * mm + (xm ? 1 : 0)
    }

    function LX(mm) {
      mm.fadeMs = 0, mm.waitingFadeMs = 0
    }

    function CX(mm) {
      void 0 !== mm.stopTimer && (clearTimeout(mm.stopTimer), mm.stopTimer = void 0)
    }
    var RX = Qm(44397);

    function HX(mm, xm) {
      return xm.set(mm), xm
    }
    class mO {
      constructor(mm, xm, Qm, am) {
        this.key = mm, this.model = xm, this.host = am, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.dN = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.UF = !1, this.capacity = Math.max(1, Math.ceil(Qm)), this.records = new Float32Array(this.capacity * xa.e), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * Pm.wc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(am.cmd())
      }
      setOrigin(mm, xm, Qm) {
        this.origin[0] = mm, this.origin[1] = xm, this.origin[2] = Qm
      }
      markDirty(mm) {
        !this.UF && mm >= 0 && mm < this.capacity && mm < Pm.wc.Max && this.iG(mm, mm + 1)
      }
      commit(mm) {
        if (this.UF) return;
        (mm = Math.min(Math.max(Math.floor(mm), 0), this.capacity, Pm.wc.Max)) > this.count && this.iG(this.count, mm), this.count = mm;
        const {
          origin: xm,
          sentOrigin: Qm,
          dirtyList: am
        } = this, Xm = this.dN !== mm, Om = Qm[0] !== xm[0] || Qm[1] !== xm[1] || Qm[2] !== xm[2];
        if (0 === am.length && !Xm && !Om) return;
        const nm = this.host.cmd();
        if (!nm || !this.make(nm)) return;
        const gm = am.length,
          {
            records: Ym,
            tailView: cm
          } = this;
        for (let Km = 0; Km < gm; Km++) {
          const mm = am[Km],
            xm = mm * xa.e,
            Qm = Km * Pm.wc.Bytes,
            Xm = 0 !== Ym[xm + xa.i] ? Pm.wc.Hidden : 0;
          cm.setUint32(Qm, (mm | Xm) >>> 0, !0), cm.setFloat32(Qm + 4, Ym[xm], !0), cm.setFloat32(Qm + 8, Ym[xm + 1], !0), cm.setFloat32(Qm + 12, Ym[xm + 2], !0)
        }
        if ((0, Pm._e)(nm, 0, this.key, mm, xm, gm, this.tailOf(gm))) {
          for (let mm = 0; mm < gm; mm++) this.isDirty[am[mm]] = 0;
          am.length = 0, this.dN = mm, Qm[0] = xm[0], Qm[1] = xm[1], Qm[2] = xm[2]
        }
      }
      grow(mm) {
        (mm = Math.ceil(mm)) <= this.capacity || this.UF || (this.records = HX(this.records, new Float32Array(mm * xa.e)), this.isDirty = HX(this.isDirty, new Uint8Array(mm)), this.tail = new Uint8Array(mm * Pm.wc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = mm)
      }
      dispose() {
        this.UF || (this.UF = !0, this.host.UF(this, this.made ? this.key : null))
      }
      make(mm) {
        if (!this.made && mm) {
          const {
            item: xm,
            scale: Qm,
            yaw: am
          } = this.model;
          this.made = (0, Pm.bf)(mm, 0, this.key, xm, Qm, am)
        }
        return this.made
      }
      tailOf(mm) {
        const xm = mm * Pm.wc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === xm || (this.tailCut = this.tail.subarray(0, xm)), this.tailCut
      }
      iG(mm, xm) {
        const {
          dirtyList: Qm,
          isDirty: am
        } = this;
        for (let Xm = mm; Xm < xm; Xm++) 0 === am[Xm] && (am[Xm] = 1, Qm.push(Xm))
      }
    }
    var xO = Qm(45712);
    const QO = new TextEncoder,
      aO = new Uint8Array(0),
      XO = [0, 0, 0];
    class OO {
      constructor(mm, xm) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: mm,
          serverId: xm,
          owes: mm => {
            this.owing.add(mm)
          },
          settled: (mm, xm) => {
            this.owing.delete(mm), xm && this.live.delete(mm)
          }
        }
      }
      create(mm, xm) {
        return function(mm) {
          return bm.h.includes(mm)
        }(mm) ? this.add({
          lifeform: em.f.indexOf(mm)
        }, xm) : null
      }
      createCosmetic(mm, xm) {
        const Qm = xO.COSMETIC_MODEL_KEYS.get(mm);
        return void 0 === Qm ? null : this.add({
          attachment: Qm
        }, xm)
      }
      add(mm, xm) {
        const Qm = new nO(++this.keys, mm, xm, this.host);
        return this.live.add(Qm), Qm
      }
      disposeAll() {
        for (const mm of [...this.live]) mm.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const mm = this.host.cmd();
        for (const xm of this.owing)
          if (!xm.sync(mm)) return
      }
    }
    class nO {
      constructor(mm, xm, Qm, am) {
        this.key = mm, this.source = xm, this.scale = Qm, this.host = am, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = aO, this.perch = null, this.opacity = 1, this.owed = 1, this.UF = !1, this.sync()
      }
      setPose(mm, xm) {
        this.UF || (this.feet[0] = mm[0], this.feet[1] = mm[1], this.feet[2] = mm[2], this.yaw = xm, this.owed |= 2, this.sync())
      }
      setVisible(mm) {
        this.UF || mm === this.visible || (this.visible = mm, this.owed |= 4, this.sync())
      }
      setClip(mm) {
        this.UF || mm === this.clip || (this.clip = mm, this.clipBytes = null === mm ? aO : QO.encode(mm), this.owed |= 16, this.sync())
      }
      setPerch(mm) {
        this.UF || (this.perch = mm, this.owed |= 32, this.sync())
      }
      setOpacity(mm) {
        !this.UF && mm !== this.opacity && Number.isFinite(mm) && (this.opacity = mm, this.owed |= 64, this.sync())
      }
      dispose() {
        this.UF || (this.UF = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(mm) ? (this.host.settled(this, this.UF), !0) : (this.host.owes(this), !1)
      }
      write(mm) {
        if (!mm) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, Pm.lf)(mm, 0, this.key, this.source.lifeform, this.scale) : (0, Pm.Ge)(mm, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: xm,
          perch: Qm
        } = this, am = (2 & xm ? Pm.Yc.Pose : 0) | (4 & xm ? Pm.Yc.Visible : 0) | (16 & xm ? Pm.Yc.Clip : 0) | (32 & xm ? Pm.Yc.Perch : 0) | (64 & xm ? Pm.Yc.Opacity : 0);
        if (0 !== am) {
          var Xm, Om;
          if (!(0, Pm.hf)(mm, 0, this.key, am, this.visible ? 1 : 0, Qm ? 1 : 0, this.feet, this.yaw, Qm ? this.host.serverId(Qm.Tm) : 0, null !== (Xm = null === Qm || void 0 === Qm ? void 0 : Qm.offset) && void 0 !== Xm ? Xm : XO, null !== (Om = null === Qm || void 0 === Qm ? void 0 : Qm.yaw) && void 0 !== Om ? Om : 0, this.opacity, 16 & xm ? this.clipBytes : aO)) return !1;
          this.owed &= -119
        }
        if (8 & this.owed) {
          if (!(0, Pm.ff)(mm, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var gO = Qm(44736);

    function YO(mm, xm, Qm, am) {
      return (0, gO.e)(), (0, Pm.cg)(mm, xm, Qm, am)
    }
    var vO = Qm(44387),
      cO = Qm(44746);
    const KO = [0, 0, 0],
      yO = [0, 0, 0],
      eO = [0, 0, 0],
      FO = [0, 0, 0],
      bO = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      VO = [0, 0, 0],
      DO = [0, 0],
      uO = [1, 1, 1],
      PO = 1 / 3;
    const tO = Qa.h;

    function JO(mm) {
      const xm = Qa.d[mm],
        Qm = xm && Qa.h[xm.mainMultiblock];
      return Qm && {
        main: Qm,
        x: xm.compX,
        y: xm.compY,
        z: xm.compZ
      }
    }

    function AO(mm) {
      if (null === mm || void 0 === mm) return Pm.gd;
      const xm = +mm;
      return Number.isInteger(xm) && xm >= -2147483648 && xm <= 2147483647 && String(xm) === String(mm) ? xm : Pm.gd
    }

    function ZO(mm, xm, Qm) {
      return (0, Pm.kg)(mm, 0, xm, null !== Qm && void 0 !== Qm ? Qm : Number.NaN)
    }
    class kO {
      constructor(mm) {
        this.deps = mm, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new OO((() => this.deps.cmd()), AO), this.owedFrees = [], this.pendingStyle = void 0, this.pendingLava = new Float32Array(4 * xa.k), this.lavaOwed = !1, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new Ha((mm => {
          const xm = this.deps.sendCmd();
          null !== xm && YO(xm, 0, vO.e.GameCodeMessage, (0, SQ.h)((0, vO.C)(mm)))
        }), (() => this.deps.connectionSuspended()), Ca), this.poolHost = {
          cmd: () => this.deps.cmd(),
          UF: (mm, xm) => {
            this.livePools.delete(mm), null !== xm && (this.owedFrees.push(xm), this.flushOwed())
          }
        }, this.api = mm.api, this.live = mm.live, this.chunks = mm.chunks, this.items = mm.items, this.tables = mm.tables
      }
      isLocal(mm) {
        return null !== mm && void 0 !== mm && +mm === this.api.localId
      }
      assertLocal(mm, xm) {
        if (!this.isLocal(mm)) throw new Error(`Attempted to ${xm} for a player that is not the local player`)
      }
      gJ(mm) {
        const xm = this.api.gJ(mm);
        if (!xm) throw new Error(`Entity ${mm} has no replicated position`);
        return xm
      }
      checkValid(mm) {
        return !!this.deps.isSessionLive() && (null === mm || void 0 === mm || this.api.checkValid(mm))
      }
      isAlive(mm) {
        return !1 !== this.api.isAlive(mm)
      }
      getItemStat(mm, xm, Qm) {
        return this.isLocal(mm) || null !== mm && "Player" === this.api.getEntityType(mm) ? this.tables.getItemStat(xm, Qm) : this.tables.getDefaultItemStat(xm, Qm)
      }
      getClientOption(mm, xm) {
        return this.assertLocal(mm, "get a client option"), this.tables.getClientOption(xm)
      }
      openShop(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qm = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(mm, "open shop"), Ym.k.LK("showShopFromServer", {
          toggle: xm,
          mX: Qm
        }, !0)
      }
      sendMessage(mm, xm, Qm) {
        this.assertLocal(mm, "send a message");
        const am = "string" === typeof xm ? [{
          str: xm,
          style: Qm
        }] : xm;
        Ym.k.LK("chat", {
          content: am
        }, !0)
      }
      getEntityType(mm) {
        return this.api.getEntityType(mm)
      }
      getEntityName(mm) {
        const xm = AO(mm);
        return xm === Pm.gd ? void 0 : (0, RX.i)(this.api, xm)
      }
      hasEffect(mm, xm) {
        const Qm = AO(mm);
        return Qm !== Pm.gd && (0, RX.e)(this.api, Qm, xm)
      }
      getMetaInfo(mm) {
        return this.tables.getMetaInfo(mm)
      }
      getPlayerDbId(mm) {
        return this.assertLocal(mm, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(mm, xm, Qm) {
        if (!this.chunks.dataCleared(mm, xm, Qm)) return (0, RX.d)(this.api, mm, xm, Qm)
      }
      zy(mm, xm, Qm, am) {
        this.setBlockId(mm, xm, Qm, this.tables.getItemId(am))
      }
      setOtherEntitySetting(mm, xm, Qm, am) {
        if (!this.isLocal(mm)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(Pm.qd, Qm)) throw new Error(`Unknown other-entity setting ${Qm}`);
        const Xm = Pm.qd[Qm],
          Om = AO(xm);
        if (Om === Pm.gd || !this.deps.beforeWrite()) return;
        const nm = (0, SQ.h)(am);
        if (nm.length > 16384) throw new Error(`The other-entity setting ${Qm}'s value is over 16384 bytes`);
        const gm = this.api.memoryView(Uint8Array, this.api.scratch(), nm.length, "set_other_entity_setting's value");
        gm && (gm.set(nm), this.api.queries.setOtherEntitySetting(Om, Xm, nm.length))
      }
      getPositionView(mm) {
        return this.live.position(+mm)
      }
      readDrawnPosition(mm, xm) {
        return this.api.readDrawnPosition(AO(mm), xm)
      }
      getDrawnHeading(mm) {
        const xm = this.drawnEntity(mm);
        if (!xm) return null;
        if (1 === Pm.xb.headingIsDrawn(xm, 0)) return Pm.xb.heading(xm, 0);
        const Qm = this.api.apiView;
        return this.isLocal(mm) && 0 === (Pm.u.playerFlags(Qm, 0) & Pm.Nd.FreeCam) ? Pm.u.heading(Qm, 0) : null
      }
      getDrawnEyeHeight(mm) {
        const xm = this.drawnEntity(mm),
          Qm = xm ? Pm.xb.eyeHeight(xm, 0) : 0;
        return Qm > 0 ? Qm : null
      }
      getServerOpacity(mm) {
        const xm = this.drawnEntity(mm);
        return xm ? Pm.xb.opacity(xm, 0) : 1
      }
      isArmourPartWorn(mm, xm) {
        const Qm = this.drawnEntity(mm);
        return null !== Qm && 0 !== (Pm.xb.armourWorn(Qm, 0) & 1 << em.b.indexOf(xm))
      }
      drawnEntity(mm) {
        const xm = AO(mm);
        return xm === Pm.gd || this.api.queries.directorEntity(xm) < Pm.xb.BYTES ? null : this.api.scratchData(Pm.xb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(mm) {
        const xm = AO(mm);
        return xm !== Pm.gd && 1 === this.api.queries.entityDrawn(xm)
      }
      getPlayerIds() {
        return cO.e.ids()
      }
      getPlayerCosmetics(mm) {
        var xm;
        return null !== (xm = (0, cO.h)(mm)) && void 0 !== xm ? xm : null
      }
      getLocalPlayerMovement() {
        const mm = Pm.u.playerFlags(this.api.apiView, 0);
        return 0 === (mm & Pm.Nd.Replay) && this.api.readDrawnPosition(this.api.localId, eO) ? {
          onGround: 0 !== (mm & Pm.Nd.OnGround),
          jumpHeld: 0 !== (mm & Pm.Nd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return !ia(mm = this.deps.localPhysicsType()) && mm !== Gm.p.SLEEPING;
        var mm
      }
      yI(mm) {
        return this.isLocal(mm) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var mm, xm;
        return "Gun" === (null === (mm = this.aliveHeld()) || void 0 === mm || null === (xm = mm.typeObj) || void 0 === xm ? void 0 : xm.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var mm, xm;
        const Qm = (0, qa.e)(Wa.e.get("crosshairGameView"), Wa.e.get("crosshairShownOverride"));
        if (null !== Qm) return Qm;
        const am = null === (mm = this.aliveHeld()) || void 0 === mm ? void 0 : mm.typeObj,
          Xm = "Gun" === (null === am || void 0 === am ? void 0 : am.type),
          Om = Xm || !0 === (null === am || void 0 === am ? void 0 : am.showsAimingUi),
          nm = 0 === (Pm.u.playerFlags(this.api.apiView, 0) & Pm.Nd.ZoomFirstPerson),
          gm = null !== (xm = this.tables.getClientOption("gunshotOrigin")) && void 0 !== xm ? xm : null;
        return (0, qa.j)({
          gun: Xm,
          aimable: Om
        }, nm, (0, za.b)(), gm)
      }
      setCrosshairShown(mm) {
        Wa.e.set({
          crosshairShownOverride: mm
        })
      }
      getInventoryFreeSlotCount(mm) {
        return this.isLocal(mm) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(mm) {
        return this.isLocal(mm) ? this.items.selectedSlot : null
      }
      getItemSlot(mm, xm) {
        return this.isLocal(mm) ? this.items.slot(xm) : null
      }
      swapInventorySlots(mm, xm) {
        return this.items.swap(mm, xm)
      }
      isPlayerCrouching(mm) {
        if (this.isLocal(mm)) return 0 !== (Pm.u.playerFlags(this.api.apiView, 0) & Pm.Nd.Crouching);
        const xm = AO(mm);
        return xm !== Pm.gd && 1 === this.api.queries.entityCrouching(xm)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (Pm.u.playerFlags(this.api.apiView, 0) & Pm.Nd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.XE()
      }
      getActionRay() {
        const mm = this.api.apiView;
        for (let xm = 0; xm < 3; xm++) bO.origin[xm] = Pm.u.Amm(mm, 0, xm), bO.direction[xm] = Pm.u.actionDir(mm, 0, xm);
        return bO
      }
      canModifyBlockAt(mm, xm, Qm) {
        return 1 === this.api.queries.canModify(mm, xm, Qm)
      }
      isSolidToPlayerBlockId(mm) {
        return this.tables.isSolidBlockId(mm) && !this.chunks.isWalkThrough(mm)
      }
      blockNameToBlockId(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(mm, xm)
      }
      blockIdToBlockName(mm) {
        return this.tables.nameOfId(mm)
      }
      Zmm(mm, xm, Qm, am, Xm) {
        return 1 === this.api.queries.terrainBlocked(am, mm, xm, Qm, AO(null !== Xm && void 0 !== Xm ? Xm : null))
      }
      getChunkVersion(mm, xm, Qm) {
        return this.chunks.version(mm, xm, Qm)
      }
      scanBlocks(mm, xm, Qm, am, Xm, Om, nm, gm) {
        return this.chunks.scan(mm, xm, Qm, am, Xm, Om, nm, gm)
      }
      readColumnTops(mm, xm, Qm, am, Xm, Om, nm, gm, Ym) {
        this.chunks.columnTops(mm, xm, Qm, am, Xm, Om, nm, gm, Ym)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(mm, xm, Qm) {
        return this.chunks.isLoaded(mm, xm, Qm)
      }
      getBlockId(mm, xm, Qm) {
        return this.chunks.qY(mm, xm, Qm)
      }
      playSound(mm, xm, Qm, am, Xm) {
        let Om = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(mm)) return null;
        const nm = this.playSoundFrom(xm, Qm, Xm, Om);
        return 1 === am ? nm : nm.rate(am)
      }
      preloadSounds(mm) {
        var xm, Qm;
        null === (xm = (Qm = this.deps).preloadSounds) || void 0 === xm || xm.call(Qm, mm)
      }
      prepareSoundMuffle(mm) {
        ! function(mm) {
          (0, XX.whenAudioOutput)((() => {
            (0, OX.d)((() => {
              const {
                ctx: xm,
                masterGain: Qm
              } = XX.howlerOutput;
              xm && Qm && cX(xm, Qm, mm)
            }))
          }))
        }(mm)
      }
      setLavaMuffle(mm) {
        (0, KX.f)(mm)
      }
      playSoundFrom(mm, xm, Qm, am) {
        var Xm, Om;
        const nm = this.deps.playSound;
        if (!nm) return UX.e;
        const gm = null === Qm || void 0 === Qm ? void 0 : Qm.OX,
          Ym = null !== (Xm = null === Qm || void 0 === Qm ? void 0 : Qm.maxHearDist) && void 0 !== Xm ? Xm : 15,
          cm = null !== (Om = null === Qm || void 0 === Qm ? void 0 : Qm.refDistance) && void 0 !== Om ? Om : 3;
        let Km = null;
        if (Array.isArray(gm)) KO[0] = gm[0], KO[1] = gm[1], KO[2] = gm[2], Km = KO;
        else if (void 0 !== gm && null !== gm) {
          const mm = AO(gm);
          if (!this.api.isLocal(mm)) {
            if (!this.api.readPosition(mm, KO)) return UX.e;
            Km = KO
          }
        }
        return nm(mm, xm, Km, Km && this.ear(), Ym, cm, am)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, yO)) yO[1] += lX;
        else {
          const mm = this.api.apiView;
          if (0 === Pm.u.viewProj(mm, 0, 3) && 0 === Pm.u.viewProj(mm, 0, 7) && 0 === Pm.u.viewProj(mm, 0, 11)) return null;
          for (let xm = 0; xm < 3; xm++) yO[xm] = Pm.u.eye(mm, 0, xm)
        }
        return Number.isFinite(yO[0] + yO[1] + yO[2]) ? yO : null
      }
      setBlockId(mm, xm, Qm, am) {
        if (!Number.isInteger(am) || am < 0 || am > 65535) throw new Error(`Invalid block id ${am}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(mm, xm, Qm)) return;
        const Xm = Math.floor(mm),
          Om = Math.floor(xm),
          nm = Math.floor(Qm),
          gm = this.predictedCells(Xm, Om, nm, am);
        if (1 === this.api.queries.zy(Xm, Om, nm, am)) {
          for (let mm = 0; mm < gm.length; mm += 5) this.chunks.setOverlay(gm[mm], gm[mm + 1], gm[mm + 2], gm[mm + 3], 1 === gm[mm + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      showOwnInFirstPerson(mm) {
        return (0, ja.f)(Wa.e.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, mm)
      }
      createParticles(mm, xm) {
        return this.deps.particles.create(mm, xm)
      }
      playParticleEffect(mm) {
        this.deps.particles.playEffect(mm)
      }
      burstParticlePreset(mm, xm, Qm) {
        this.deps.particles.burstPreset(mm, xm, Qm)
      }
      createGameMesh(mm, xm, Qm) {
        const am = ++this.meshKeys,
          Xm = this.deps.cmd();
        if (!Xm) return am;
        const {
          look: Om,
          colour: nm
        } = function(mm) {
          switch (mm.kind) {
            case void 0:
            case "flatEmissive":
              return mm.onTop ? {
                look: Pm.dc.FlatOnTop,
                colour: [...mm.rgb, mm.alpha]
              } : mm.opaque ? {
                look: Pm.dc.FlatOpaque,
                colour: [...mm.rgb, 1]
              } : {
                look: Pm.dc.Flat,
                colour: [...mm.rgb, mm.alpha]
              };
            case "chevronPath":
              return {
                look: Pm.dc.Chevrons, colour: [...aX(mm.colour), mm.alpha]
              };
            case "furnaceFire":
              return {
                look: Pm.dc.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(xm), gm = Math.floor(mm.positions.length / 3), Ym = function(mm, xm) {
          const Qm = Math.floor(mm.positions.length / 3),
            am = mm.indices.length,
            Xm = Qm * (xm ? 5 : 3),
            Om = new Uint8Array(4 * (Xm + am)),
            nm = new DataView(Om.buffer);
          for (let cm = 0; cm < 3 * Qm; cm++) nm.setFloat32(4 * cm, mm.positions[cm], !0);
          if (xm) {
            var gm;
            const xm = null !== (gm = mm.uvs) && void 0 !== gm ? gm : [];
            for (let mm = 0; mm < 2 * Qm; mm++) {
              var Ym;
              nm.setFloat32(4 * (3 * Qm + mm), null !== (Ym = xm[mm]) && void 0 !== Ym ? Ym : 0, !0)
            }
          }
          for (let cm = 0; cm < am; cm++) nm.setUint32(4 * (Xm + cm), mm.indices[cm], !0);
          return Om
        }(mm, (0, xa.o)(xm));
        return (0, Pm.Se)(Xm, 0, am, Om, nm, Qm, gm, mm.indices.length, Ym) && this.liveMeshes.add(am), am
      }
      setGameMesh(mm, xm) {
        var Qm;
        const am = this.deps.cmd();
        if (!am) return;
        let Xm = 0;
        xm.anchor && (Xm |= Pm.gc.Anchor, VO[0] = xm.anchor[0], VO[1] = xm.anchor[1], VO[2] = xm.anchor[2]), void 0 !== xm.visible && (Xm |= Pm.gc.Visible), xm.uvOffset && (Xm |= Pm.gc.UvOffset, DO[0] = xm.uvOffset[0], DO[1] = xm.uvOffset[1]);
        const Om = null !== (Qm = xm.visibility) && void 0 !== Qm ? Qm : 1;
        void 0 !== xm.visibility && (Xm |= Pm.gc.Visibility), xm.scale && (Xm |= Pm.gc.Scale, uO[0] = xm.scale[0], uO[1] = xm.scale[1], uO[2] = xm.scale[2]), 0 !== Xm && (0, Pm.Ve)(am, 0, mm, Xm, xm.visible ? 1 : 0, VO, DO, Om, uO)
      }
      disposeGameMesh(mm) {
        const xm = this.deps.cmd();
        xm && !(0, Pm.Te)(xm, 0, mm) || this.liveMeshes.delete(mm)
      }
      hasPackModel(mm) {
        var xm, Qm, am;
        return null !== (xm = null === (Qm = (am = this.deps).hasPackModel) || void 0 === Qm ? void 0 : Qm.call(am, mm)) && void 0 !== xm && xm
      }
      disposeGameOutput() {
        const mm = mm => {
          try {
            mm()
          } catch (xm) {
            console.error("Error freeing client game output", xm)
          }
        };
        for (const xm of [...this.liveMeshes]) mm((() => {
          this.disposeGameMesh(xm)
        }));
        for (const xm of [...this.livePools]) mm((() => {
          xm.dispose()
        }));
        mm((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), mm((() => {
          this.setGroundArrowStyle(null)
        })), mm((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), mm((() => {
          this.setCrosshairShown(null)
        })), mm((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), mm((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(mm, xm) {
        const Qm = this.tables.idOf(mm.item);
        if (void 0 === Qm) return null;
        const am = new mO(++this.poolKeys, {
          item: Qm,
          scale: mm.scale,
          yaw: mm.yaw
        }, xm, this.poolHost);
        return this.livePools.add(am), am
      }
      createMobModel(mm, xm) {
        return this.mobModels.create(mm, xm)
      }
      createCosmeticModel(mm, xm) {
        return this.mobModels.createCosmetic(mm, xm)
      }
      setRouteChevrons(mm) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !mm || 0 === mm.cells.length) return;
        const xm = `${mm.colour} ${mm.alpha}`;
        xm !== this.routeLook && (this.routeLook = xm, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(mm) {
          const [xm, Qm, am] = mm[0].pos, Xm = [], Om = [], nm = [];
          return mm.forEach(((mm, gm) => {
            let {
              pos: Ym,
              way: [cm, Km]
            } = mm;
            const ym = Ym[0] - xm + .5,
              em = Ym[1] - Qm + .04,
              Fm = Ym[2] - am + .5,
              [bm, Vm] = [.35 * -Km, .35 * cm],
              [Dm, um] = [gm * PO, (gm + 1) * PO],
              Pm = Xm.length / 3;
            Xm.push(ym - .5 * cm + bm, em, Fm - .5 * Km + Vm), Xm.push(ym - .5 * cm - bm, em, Fm - .5 * Km - Vm), Xm.push(ym + .5 * cm + bm, em, Fm + .5 * Km + Vm), Xm.push(ym + .5 * cm - bm, em, Fm + .5 * Km - Vm), Om.push(0, Dm, 1, Dm, 0, um, 1, um), nm.push(Pm, Pm + 1, Pm + 2, Pm + 1, Pm + 3, Pm + 2)
          })), {
            positions: Xm,
            uvs: Om,
            indices: nm
          }
        }(mm.cells), {
          kind: "chevronPath",
          colour: mm.colour,
          alpha: mm.alpha
        }, mm.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(mm) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(mm, 250) / 1e3 * 1.2 * PO) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(mm) {
        this.pendingStyle = mm, this.flushOwed()
      }
      setLavaLights(mm, xm) {
        const Qm = 4 * Math.max(0, Math.min(xm, xa.k));
        for (let am = 0; am < this.pendingLava.length; am++) this.pendingLava[am] = am < Qm ? mm[am] : 0;
        this.lavaOwed = !0, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const mm = this.owedFrees;
        if (0 === mm.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn && !this.lavaOwed) return;
        const xm = this.deps.cmd();
        if (!xm) return mm.length = 0, this.pendingFar = void 0, this.pendingTurn = void 0, void(this.lavaOwed = !1);
        let Qm = 0;
        for (; Qm < mm.length && (0, Pm.af)(xm, 0, mm[Qm]);) Qm++;
        mm.splice(0, Qm);
        const am = this.pendingStyle;
        if (void 0 !== am) {
          (am ? (0, Pm.lg)(xm, 0, am.width, am.alpha, 1, am.endAtSolidFace ? 1 : 0) : (0, Pm.lg)(xm, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const Xm = this.pendingFar;
        void 0 !== Xm && (0, Pm.hg)(xm, 0, null !== Xm && void 0 !== Xm ? Xm : 0, null === Xm ? 1 : 0) && (this.pendingFar = void 0);
        const Om = this.pendingTurn;
        void 0 !== Om && (0, Pm.ze)(xm, 0, Om.direction, Om.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, Pm.pg)(xm, 0, this.pendingLava) && (this.lavaOwed = !1)
      }
      setNametagOffset(mm, xm) {
        const Qm = this.deps.cmd(),
          am = AO(mm);
        Qm && am !== Pm.gd && (0, Pm.wg)(Qm, 0, am, xm)
      }
      setFacingTolerance(mm, xm) {
        const Qm = this.deps.cmd(),
          am = AO(mm);
        Qm && am !== Pm.gd && ZO(Qm, am, xm)
      }
      forEachEntity(mm) {
        const {
          api: xm
        } = this;
        for (let Qm = 0; Qm < xm.idStr.length; Qm++) {
          const am = xm.idStr[Qm];
          null === am || Sm(xm.kinds[Qm]) || mm(am)
        }
      }
      getEntityInfo(mm) {
        return this.deps.entityInfo.get(mm)
      }
      isEntityInteractable(mm) {
        const xm = AO(mm);
        return xm !== Pm.gd && 1 === this.api.queries.entityInteractable(xm)
      }
      isLocalPlayer(mm) {
        return this.isLocal(mm)
      }
      getLineOwner(mm) {
        var xm;
        const Qm = null === (xm = this.deps.entityInfo.get(mm)) || void 0 === xm ? void 0 : xm.meshOpts;
        if (!Qm) return null;
        try {
          const {
            lineToEId: mm
          } = JSON.parse(Qm);
          return null !== mm && void 0 !== mm ? mm : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const mm = this.api.apiView;
        return FO[0] = Pm.u.eye(mm, 0, 0), FO[1] = Pm.u.eye(mm, 0, 1), FO[2] = Pm.u.eye(mm, 0, 2), FO
      }
      getCameraFar() {
        return Pm.u.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(mm) {
        null !== mm && (this.farSet = !0), this.pendingFar = mm, this.flushOwed()
      }
      turnCamera(mm, xm) {
        this.writeTurn({
          direction: [mm[0], mm[1], mm[2]],
          ms: xm
        })
      }
      writeTurn(mm) {
        const xm = this.deps.cmd();
        this.pendingTurn = xm && !(0, Pm.ze)(xm, 0, mm.direction, mm.ms) ? mm : void 0
      }
      clearPickupDelay(mm) {
        const xm = this.deps.cmd(),
          Qm = AO(mm);
        xm && Qm !== Pm.gd && (0, Pm.Ce)(xm, 0, Qm)
      }
      sendChat(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Qm = this.deps.sendCmd();
        return null !== Qm && YO(Qm, 0, vO.e.Chat, (0, SQ.h)((0, vO.m)({
          DK: mm,
          uK: xm
        })))
      }
      sendMessageToServer(mm, xm) {
        this.gameMessages.push(mm, xm)
      }
      predictedCells(mm, xm, Qm, am) {
        const Xm = this.chunks,
          Om = [],
          nm = (mm, xm, Qm, am, Xm) => {
            Om.push(mm, xm, Qm, am, this.tables.blockRootId(Xm) === this.tables.blockRootId(am) ? 0 : 1)
          },
          gm = Xm.qY(mm, xm, Qm),
          Ym = JO(gm);
        if (Ym) {
          const [am, Om, cm] = [mm - Ym.x, xm - Ym.y, Qm - Ym.z], Km = tO[Xm.qY(am, Om, cm)], ym = null === Km || void 0 === Km ? void 0 : Km.positions.some((mm => mm.id === gm && mm.x === Ym.x && mm.y === Ym.y && mm.z === Ym.z));
          for (const mm of (ym && Km ? Km : Ym.main).positions) Xm.qY(am + mm.x, Om + mm.y, cm + mm.z) === mm.id && nm(am + mm.x, Om + mm.y, cm + mm.z, 0, mm.id)
        }
        const cm = JO(am);
        if (cm)
          for (const ym of cm.main.positions) {
            const [am, Om, gm] = [mm + ym.x - cm.x, xm + ym.y - cm.y, Qm + ym.z - cm.z];
            nm(am, Om, gm, ym.id, Xm.qY(am, Om, gm))
          } else nm(mm, xm, Qm, am, gm);
        const Km = this.tables;
        if ((0 !== Km.attachedTopOf(gm) || 0 !== Km.attachedTopOf(am)) && Xm.isLoaded(mm, xm + 1, Qm)) {
          let Ym = Xm.qY(mm, xm + 1, Qm);
          for (let am = 0; am < Om.length; am += 5) Om[am] === mm && Om[am + 1] === xm + 1 && Om[am + 2] === Qm && (Ym = Om[am + 3]);
          const cm = this.attachedTopWrite(gm, am, Ym);
          void 0 !== cm && nm(mm, xm + 1, Qm, cm, Ym)
        }
        return Om
      }
      attachedTopWrite(mm, xm, Qm) {
        const am = this.tables,
          Xm = am.attachedTopOf(mm),
          Om = am.attachedTopOf(xm),
          nm = 0 !== Xm && 0 !== Qm && am.blockRootId(Qm) === am.blockRootId(Xm);
        return 0 !== Xm && 0 !== Om && am.blockRootId(mm) === am.blockRootId(xm) ? nm && Qm !== Om ? Om : void 0 : 0 === Om || !nm && 0 !== Qm ? nm ? 0 : void 0 : Om
      }
    }
    const oO = Pm.sc + Pm.tc * Pm.Ac.BYTES,
      SO = 2147483647,
      TO = new TextDecoder,
      rO = new TextEncoder,
      dO = Object.freeze({
        YY: 0,
        ZY: null,
        amountAddedToSlot: 0
      }),
      sO = new Proxy({}, {
        get: () => () => Pm.pd
      });

    function GO(mm) {
      return Number.isInteger(mm) && mm >= 0 && mm <= 65535
    }

    function fO(mm) {
      return Number.isInteger(mm) && mm >= 0 && mm <= 4294967295
    }
    class hO {
      constructor(mm) {
        this.deps = mm, this.sQ = [0, 0, 0], this.inaccuracy = 0, this.blockScreen = null, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(Pm.tc), this.ids = new Uint16Array(Pm.tc), this.amounts = new Uint16Array(Pm.tc), this.attrRead = new Float64Array(Pm.tc).fill(-1), this.stale = new Uint16Array(Pm.tc), this.staleVersion = new Uint32Array(Pm.tc), this.instances = new Uint32Array(Pm.tc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(mm) {
        var xm;
        return Number.isInteger(mm) && mm >= 0 && mm < this.len && 0 !== this.ids[mm] && null !== (xm = this.facades[mm]) && void 0 !== xm ? xm : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const mm = [];
        for (let xm = 0; xm < Math.min(Pm.wd, this.len); xm++) mm.push(this.slot(xm));
        return mm
      }
      freeSlots() {
        let mm = 0;
        for (let xm = 0; xm < Math.min(Pm.wd - Pm.i, this.len); xm++) 0 === this.ids[xm] && mm++;
        return mm
      }
      amountOf(mm) {
        let xm = 0;
        for (let am = 0; am < Math.min(Pm.wd, this.len); am++) {
          const Xm = this.slot(am);
          var Qm;
          if ((null === Xm || void 0 === Xm ? void 0 : Xm.name) === mm) xm += null !== (Qm = Xm.amount) && void 0 !== Qm ? Qm : 1
        }
        return xm
      }
      instance(mm) {
        var xm;
        return null !== (xm = this.instances[mm]) && void 0 !== xm ? xm : 0
      }
      watch(mm) {
        return this.listeners.add(mm), () => {
          this.listeners.delete(mm)
        }
      }
      touch() {
        this.version++
      }
      flush(mm) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const Qm of [...this.listeners]) try {
            Qm()
          } catch (xm) {
            mm(xm)
          }
        }
      }
      chestOpened(mm, xm, Qm) {
        this.sQ[0] = mm, this.sQ[1] = xm, this.sQ[2] = Qm, this.version++
      }
      refresh() {
        const mm = this.deps.api.apiView,
          xm = Pm.u.inventoryViewPtr(mm, 0),
          Qm = Pm.u.inventoryVersion(mm, 0),
          am = Pm.u.selectedSlot(mm, 0);
        am !== this.selected && (this.selected = am, this.version++);
        const Xm = Pm.u.slotIcon(mm, 0);
        if (Xm !== this.slotIconId && (this.slotIconId = Xm, this.iconChanged = !0), xm === this.viewPtr && Qm === this.viewVersion) return;
        this.viewPtr = xm, this.viewVersion = Qm;
        const Om = this.deps.api.memoryData(xm, oO, 4, "the inventory view"),
          nm = Om ? Math.min(Om.getUint32(0, !0), Pm.tc) : 0;
        nm !== this.len && (this.len = nm, this.version++);
        let gm = 0;
        for (let Ym = 0; Ym < Pm.tc; Ym++) {
          const mm = Pm.sc + Ym * Pm.Ac.BYTES,
            xm = null !== Om && Ym < nm ? Pm.Ac.item(Om, mm) : 0;
          if (0 === xm || null === Om) {
            0 !== this.ids[Ym] && (this.ids[Ym] = 0, this.attrRead[Ym] = -1, this.instances[Ym]++, this.version++);
            continue
          }
          const Qm = Pm.Ac.amount(Om, mm),
            am = Pm.Ac.attrVersion(Om, mm);
          xm === this.ids[Ym] && Qm === this.amounts[Ym] || this.fill(Ym, xm, Qm), am !== this.attrRead[Ym] && (this.stale[gm] = Ym, this.staleVersion[gm] = am, gm++)
        }
        gm > 0 && this.fetchAttributes(gm)
      }
      fill(mm, xm, Qm) {
        const {
          tables: am
        } = this.deps, Xm = xm !== this.ids[mm];
        let Om = this.facades[mm];
        Om || (Om = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[mm] = Om), Xm && (Om.name = am.nameOfId(xm), Om.typeObj = am.itemType(xm), Om.attributes = {
          customAttributes: {}
        }, this.attrRead[mm] = -1, this.instances[mm]++), Om.amount = 0 === Qm ? null : Qm, this.ids[mm] = xm, this.amounts[mm] = Qm, this.version++
      }
      fetchAttributes(mm) {
        const {
          api: xm,
          onError: Qm
        } = this.deps, am = xm.memoryView(Uint16Array, xm.scratch(), mm, "item_attributes_batch's slots");
        if (!am) return void this.markRead(mm);
        am.set(this.stale.subarray(0, mm));
        const Xm = xm.queries.itemAttributesBatch(mm),
          Om = 4294967295 === Xm ? null : xm.memoryData(xm.scratch(), Xm, 4, "item_attributes_batch's answer");
        if (!Om) return void this.markRead(mm);
        const nm = new Uint8Array(Om.buffer, Om.byteOffset, Xm);
        for (let Ym = 0; Ym + 8 <= Xm;) {
          const mm = Om.getUint16(Ym, !0),
            xm = Om.getUint32(Ym + 4, !0),
            am = nm.subarray(Ym + 8, Ym + 8 + xm);
          Ym += 8 + (0, Dm.He)(xm);
          const Xm = this.facades[mm];
          if (Xm && 0 !== this.ids[mm] && 0 !== xm) {
            try {
              Xm.attributes = JSON.parse(TO.decode(am))
            } catch (gm) {
              Qm(gm)
            }
            this.version++
          }
        }
        this.markRead(mm)
      }
      markRead(mm) {
        for (let xm = 0; xm < mm; xm++) this.attrRead[this.stale[xm]] = this.staleVersion[xm]
      }
      swap(mm, xm) {
        return GO(mm) && GO(xm) && this.settle(this.queries().invSwap(mm, xm))
      }
      move(mm, xm, Qm) {
        return GO(mm) && GO(xm) && fO(Qm) && this.settle(this.queries().invMove(mm, xm, Qm))
      }
      quickMove(mm, xm, Qm, am) {
        var Xm, Om;
        if (!GO(mm) || !GO(xm) || !GO(Qm) || null !== am && !fO(am)) return null;
        const nm = this.queries().invQuickMove(mm, xm, Qm, null === am ? -1 : Math.min(am, SO)),
          gm = nm === Pm.pd ? Pm.Ob : null !== (Xm = null === (Om = this.extras()) || void 0 === Om ? void 0 : Om[1]) && void 0 !== Xm ? Xm : Pm.Ob;
        return this.settle(nm), gm === Pm.Ob ? null : gm
      }
      remove(mm, xm, Qm) {
        return GO(mm) && fO(xm) && this.settle(this.queries().invRemove(mm, xm, Qm ? 1 : 0))
      }
      selectSlot(mm) {
        return GO(mm) && this.settle(this.queries().selectSlot(mm))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(mm, xm, Qm) {
        if (!GO(mm) || !Number.isInteger(xm)) return !1;
        const [am, Xm, Om] = Qm;
        return this.settle(this.queries().invEnchant(mm, xm, Math.floor(am), Math.floor(Xm), Math.floor(Om)))
      }
      craft(mm, xm, Qm) {
        let am;
        try {
          am = this.deps.tables.getItemId(mm)
        } catch {
          return dO
        }
        if (!GO(xm) || null !== Qm && (Number.isNaN(Qm) || Qm < 0)) return dO;
        const Xm = null === Qm || Qm > SO ? -1 : Math.floor(Qm),
          Om = this.queries().craft(am, xm, Xm);
        let nm = dO;
        const gm = Om === Pm.pd ? null : this.extras();
        if (gm) {
          const [mm, xm, Qm] = gm;
          nm = {
            YY: mm,
            ZY: xm === Pm.Ob ? null : xm,
            amountAddedToSlot: Qm
          }
        }
        return this.settle(Om), nm
      }
      salvage(mm, xm, Qm) {
        let am;
        try {
          am = this.deps.tables.getItemId(xm)
        } catch {
          return !1
        }
        return GO(mm) && Number.isInteger(Qm) && this.settle(this.queries().salvage(mm, am, Math.max(Math.min(Qm, SO), -SO)))
      }
      craftingView(mm, xm, Qm) {
        var am;
        if (this.stopped) return null;
        const {
          api: Xm,
          onError: Om
        } = this.deps, nm = mm ? rO.encode(mm) : null;
        if (null !== nm) {
          if (nm.length > 1024) return Om(new Error(`The crafting station ${mm}'s name is over 1024 bytes`)), null;
          const xm = Xm.memoryView(Uint8Array, Xm.scratch(), nm.length, "crafting_view's station");
          if (!xm) return null;
          xm.set(nm)
        }
        const gm = GO(xm) && GO(Qm),
          Ym = Xm.queries.craftingView(null !== (am = null === nm || void 0 === nm ? void 0 : nm.length) && void 0 !== am ? am : 0, gm ? xm : 0, gm ? Qm : 0);
        return Ym < Pm.pb.BYTES ? (Xm.reportCorruption(`crafting_view's answer of ${Ym} bytes`), null) : Xm.memoryData(Xm.scratch(), Ym, 1, "crafting_view's answer")
      }
      queries() {
        var mm, xm;
        return !1 === (null === (mm = (xm = this.deps).beforeOp) || void 0 === mm ? void 0 : mm.call(xm)) ? (this.stopped = !0, sO) : this.deps.api.queries
      }
      extras() {
        const {
          api: mm
        } = this.deps;
        return mm.memoryView(Uint32Array, mm.scratch(), 3, "a sync query's extra words")
      }
      settle(mm) {
        if (mm === Pm.od)(0, gO.e)();
        else if (mm !== Pm.pd) {
          const xm = this.deps.cmd();
          xm && function(mm, xm, Qm) {
            return (0, gO.e)(), (0, Pm.Lg)(mm, xm, Qm)
          }(xm, 0, mm) || this.deps.onError(new Error(`Sync op ${mm}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), mm !== Pm.pd
      }
    }
    const UO = 1 / .6,
      NO = [0, 1, 0],
      wO = [0, 0, 0],
      IO = new Uint8Array(0),
      EO = 1.2 * IQ.g.SF,
      BO = new TextEncoder,
      pO = [0, 0, 0],
      lO = [0, 0, 0],
      MO = new Map;

    function iO(mm) {
      let xm = MO.get(mm);
      return xm || (MO.size >= 64 && MO.clear(), xm = BO.encode(`{"emitRate":${mm}}`), MO.set(mm, xm)), xm
    }

    function WO(mm) {
      return Number.isFinite(mm) && mm > 0 ? mm : 0
    }

    function jO(mm, xm) {
      for (let Qm = 0; Qm < 3; Qm++) {
        const am = Math.abs(xm[Qm]);
        pO[Qm] = mm[Qm] - am, lO[Qm] = 2 * am
      }
      return Number.isFinite(pO[0] + pO[1] + pO[2] + lO[0] + lO[1] + lO[2])
    }

    function qO(mm, xm) {
      return "pos1" === mm || "pos2" === mm ? void 0 : xm
    }

    function zO(mm, xm, Qm) {
      return mm.length > Pm.Kd.MaxOpts ? (Qm(new Error(`${xm}'s particle opts are over ${Pm.Kd.MaxOpts} bytes of JSON`)), null) : mm
    }
    const LO = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class CO {
      constructor(mm) {
        this.deps = mm, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(mm, xm) {
        var Qm;
        const am = this.sink(),
          Xm = null !== (Qm = xm.half) && void 0 !== Qm ? Qm : wO;
        if (!am || this.live >= Pm.Kd.MaxLiveKeys || this.nextKey > Pm.Kd.MaxKey || !jO(xm.pos, Xm)) return LO;
        const Om = this.nextKey,
          nm = zO(function(mm) {
            var xm, Qm, am;
            const Xm = JSON.stringify({
              texture: "string" === typeof mm.texture ? mm.texture : "smokePuff",
              capacity: mm.capacity,
              minLifeTime: mm.minLifeTime,
              maxLifeTime: mm.maxLifeTime,
              minSize: mm.minSize,
              maxSize: mm.maxSize,
              minEmitPower: mm.minEmitPower,
              maxEmitPower: mm.maxEmitPower,
              emitRate: WO(mm.emitRate),
              gravity: null !== (xm = mm.gravity) && void 0 !== xm ? xm : wO,
              dir1: null !== (Qm = mm.dir1) && void 0 !== Qm ? Qm : NO,
              dir2: null !== (am = mm.dir2) && void 0 !== am ? am : NO,
              colorGradients: mm.colorGradients,
              blendMode: mm.blendMode,
              shrinkFrom: mm.shrinkFrom
            });
            return BO.encode(Xm)
          }(mm), "createParticles", this.deps.onError),
          gm = mm.isLocal ? Pm.Kd.Local : 0;
        return nm && (0, Pm.yf)(am, 0, Om, 0, Pm.Kd.PresetNone, gm, pO, lO, nm) ? (this.nextKey++, this.live++, this.started = !0, new RO(this, this.session, Om, mm, Xm)) : LO
      }
      playEffect(mm) {
        const xm = this.sink(),
          {
            pos1: Qm,
            pos2: am
          } = mm;
        if (!xm || !Qm || !am) return;
        for (let Om = 0; Om < 3; Om++) pO[Om] = Math.min(Qm[Om], am[Om]), lO[Om] = Math.abs(am[Om] - Qm[Om]);
        if (!Number.isFinite(pO[0] + pO[1] + pO[2] + lO[0] + lO[1] + lO[2])) return;
        const Xm = zO(BO.encode(JSON.stringify(mm, qO)), "playParticleEffect", this.deps.onError);
        Xm && (0, Pm.rf)(xm, 0, 0, Pm.Kd.PresetNone, Pm.Kd.HasBox, 0, pO, lO, Xm)
      }
      burstPreset(mm, xm, Qm) {
        const am = this.sink(),
          Xm = Math.min(Math.floor(Qm), Pm.Kd.MaxBurst);
        if (!am || !Object.hasOwn(Pm.kc, mm) || !(Xm > 0)) return;
        const Om = EO;
        for (let nm = 0; nm < 3; nm++) pO[nm] = xm[nm] - Om / 2, lO[nm] = Om;
        Number.isFinite(pO[0] + pO[1] + pO[2]) && (0, Pm.rf)(am, 0, 0, Pm.kc[mm], Pm.Kd.HasBox, Xm, pO, lO, IO)
      }
      sessionEnded() {
        this.session++;
        const mm = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !mm || (0, Pm.zf)(mm, 0)
      }
      isSession(mm) {
        return mm === this.session
      }
      sinkFor(mm) {
        return this.isSession(mm) ? this.deps.cmd() : null
      }
      stop(mm, xm) {
        const Qm = this.sinkFor(mm);
        Qm && (0, Pm.Af)(Qm, 0, xm) && this.live--
      }
    }
    class RO {
      constructor(mm, xm, Qm, am, Xm) {
        this.owner = mm, this.session = xm, this.key = Qm, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(Xm[0]), Math.abs(Xm[1]), Math.abs(Xm[2])], this.rate = WO(am.emitRate), this.emitted = this.rate > 0;
        const Om = am.maxLifeTime * UO * 1e3 + 250;
        this.stopDelayMs = Om >= 0 ? Math.min(Om, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(mm, xm) {
        const Qm = this.sink();
        if (Qm) {
          if (xm)
            for (let mm = 0; mm < 3; mm++) this.half[mm] = Math.abs(xm[mm]);
          jO(mm, this.half) && (0, Pm.Ef)(Qm, 0, this.key, Pm.Kd.HasBox, pO, lO, IO)
        }
      }
      setEmitRate(mm) {
        const xm = this.sink(),
          Qm = WO(mm);
        xm && Qm !== this.rate && (0, Pm.Ef)(xm, 0, this.key, 0, wO, wO, iO(Qm)) && (this.rate = Qm, this.emitted ||= Qm > 0)
      }
      emit(mm) {
        const xm = this.sink(),
          Qm = Math.min(Math.floor(mm), Pm.Kd.MaxBurst);
        xm && Qm > 0 && (0, Pm.rf)(xm, 0, this.key, Pm.Kd.PresetNone, 0, Qm, wO, wO, IO) && (this.emitted = !0)
      }
      emitPoints(mm, xm, Qm) {
        const am = this.sink(),
          Xm = Math.min(Math.floor(Qm), Pm.Kd.MaxPoints, Math.floor(xm.length / 4));
        if (!am || !(Xm > 0) || !Number.isFinite(mm[0] + mm[1] + mm[2])) return;
        const Om = new Uint8Array(xm.buffer, xm.byteOffset, Xm * Pm.Kd.PointBytes);
        (0, Pm.uf)(am, 0, this.key, Xm, mm, Om) && (this.emitted = !0)
      }
      setDirections(mm, xm) {
        const Qm = this.sink();
        if (!Qm || !Number.isFinite(mm[0] + mm[1] + mm[2] + xm[0] + xm[1] + xm[2])) return;
        const am = BO.encode(JSON.stringify({
          dir1: [mm[0], mm[1], mm[2]],
          dir2: [xm[0], xm[1], xm[2]]
        }));
        (0, Pm.Ef)(Qm, 0, this.key, 0, wO, wO, am)
      }
      stop() {
        const mm = this.sink();
        this.stopped = !0, mm && (this.emitted ? (this.rate > 0 && (0, Pm.Ef)(mm, 0, this.key, 0, wO, wO, iO(0)), setTimeout((() => {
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
    const HO = bm.k,
      mn = new TextDecoder;

    function xn(mm, xm) {
      const {
        serverIds: Qm,
        kinds: am
      } = mm;
      let Xm = 0;
      for (let Om = 0; Om < Qm.length; Om++) {
        const mm = Qm[Om];
        if (mm !== Pm.gd && !Sm(am[Om])) {
          if (Xm === xm.length) {
            const mm = new Int32Array(Math.max(64, 2 * Xm));
            mm.set(xm), xm = mm
          }
          xm[Xm++] = mm
        }
      }
      return {
        ids: xm,
        count: Xm
      }
    }

    function Qn(mm, xm) {
      return mm.length >= xm ? mm : new Int32Array(Math.max(xm, 2 * mm.length))
    }

    function an(mm, xm, Qm, am) {
      for (let Xm = 0; Xm < Qm; Xm += 4096) {
        const Om = Math.min(4096, Qm - Xm),
          nm = mm.memoryView(Int32Array, mm.scratch(), Om, "entity_info_batch's ids");
        if (!nm) return !1;
        nm.set(xm.subarray(Xm, Xm + Om));
        const gm = mm.queries.entityInfoBatch(Om),
          Ym = 4294967295 === gm ? null : mm.memoryData(mm.scratch(), gm, 4, "entity_info_batch's records");
        if (!Ym) return !1;
        for (let mm = 0; mm + Pm.Vb.BYTES <= gm;) {
          const xm = Pm.Vb.len(Ym, mm);
          am(Pm.Vb.serverId(Ym, mm), Xn(Ym, mm, xm)), mm += Pm.Vb.BYTES + (0, Dm.He)(xm)
        }
      }
      return !0
    }

    function Xn(mm, xm, Qm) {
      var am, Xm, Om;
      const nm = Pm.Vb.kind(mm, xm),
        gm = 0 === nm ? null : Tm(nm);
      if (null === gm) return null;
      const Ym = Pm.Vb.variation(mm, xm),
        cm = Pm.Vb.pose(mm, xm),
        Km = Pm.Vb.meta(mm, xm),
        ym = Pm.Vb.mesh(mm, xm),
        em = 0 !== (Pm.Vb.flags(mm, xm) & Pm.Ub.HasOpts),
        Fm = HO[gm];
      return Object.freeze({
        type: gm,
        variation: Ym === Pm.ld ? void 0 : null !== (am = null !== (Xm = null === Fm || void 0 === Fm ? void 0 : Fm[Ym]) && void 0 !== Xm ? Xm : null === Fm || void 0 === Fm ? void 0 : Fm[0]) && void 0 !== am ? am : "default",
        pose: cm === Pm.qc ? void 0 : null !== (Om = Pm.Kb[cm]) && void 0 !== Om ? Om : Pm.Kb[0],
        metaInfo: Km === Pm.qc ? void 0 : Pm.Vc[Km],
        meshKind: ym === Pm.qc ? void 0 : Pm.Sc[ym],
        meshOpts: em ? mn.decode(new Uint8Array(mm.buffer, mm.byteOffset + xm + Pm.Vb.BYTES, Qm)) : void 0
      })
    }
    const On = 1,
      nn = 2;
    class gn {
      constructor(mm) {
        this.deps = mm, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(mm, xm) {
        this.wanted = xm ? this.wanted | mm : this.wanted & ~mm;
        const Qm = 0 !== this.wanted;
        if (Qm === this.held) return;
        const am = this.deps.cmd();
        null !== am ? (0, Pm.Og)(am, 0, Qm ? 1 : 0) ? (this.held = Qm, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class Yn {
      constructor(mm) {
        this.deps = mm, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(mm) {
        var xm;
        return this.complete || this.fill(), null !== (xm = this.entries.get("string" === typeof mm ? mm : String(mm))) && void 0 !== xm ? xm : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(mm) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const mm = new Int32Array(2 * this.pending.length);
            mm.set(this.pending), this.pending = mm
          }
          this.pending[this.pendingCount++] = mm
        }
      }
      removed(mm) {
        this.entries.size > 0 && this.entries.delete(String(mm))
      }
      refresh() {
        const mm = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (mm > 0 && this.complete) {
          const {
            api: xm
          } = this.deps;
          let Qm = 0;
          const am = this.ids = Qn(this.ids, mm);
          for (let Xm = 0; Xm < mm; Xm++) {
            const mm = this.pending[Xm],
              Om = xm.indexById.get(mm);
            void 0 === Om || Sm(xm.kinds[Om]) ? this.entries.delete(String(mm)) : am[Qm++] = mm
          }
          Qm > 0 && !this.batch(am, Qm) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(On, !1)
      }
      fill() {
        const {
          api: mm
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: mm
          } = this.deps, xm = mm.on;
          mm.want(On, !0), !xm && mm.on && (this.refill = this.midFrame)
        }
        const {
          ids: xm,
          count: Qm
        } = xn(mm, this.ids);
        this.ids = xm, Qm > 0 && !this.batch(xm, Qm) && (this.refill = !0)
      }
      batch(mm, xm) {
        return an(this.deps.api, mm, xm, ((mm, xm) => {
          null === xm ? this.entries.delete(String(mm)) : this.entries.set(String(mm), xm)
        }))
      }
    }
    var vn = Qm(8532);

    function cn(mm) {
      if ("message" !== mm.type || mm.DK !== vn.Wc.NewClientOptions || mm.payloadKind !== Dm.oc.Msgpack) return null;
      const xm = (0, SQ.d)(mm.payload);
      if (null === xm || "object" !== typeof xm || Array.isArray(xm)) throw new Error("NewClientOptions whose body isn't an object of options");
      return xm
    }
    var Kn = Qm(729),
      yn = Qm(1753),
      en = Qm(42792);

    function Fn(mm, xm, Qm, am, Om, nm, gm) {
      var cm, Km, ym;
      switch (mm) {
        case Pm.me.ToggleMenu: {
          var em;
          const mm = null !== (em = Pm.N[xm]) && void 0 !== em ? em : null;
          Om.blockScreen = null === mm ? null : {
            pos: Qm,
            menu: "inventory",
            opt: mm
          }, Xm.d.toggleDialog("inventory", mm);
          break
        }
        case Pm.me.EditBoard:
          Ym.k.LK("EditBoard", {
            pos: 0 === xm ? null : Qm
          });
          break;
        case Pm.me.EditCodeBlock:
        case Pm.me.ViewCodeBlock:
          Ym.k.LK("EditCodeBlock", {
            pos: Qm,
            canChangePos: mm === Pm.me.EditCodeBlock,
            source: "code_block"
          });
          break;
        case Pm.me.EditCustomLobbyBlock:
          Ym.k.LK("EditCustomLobbyBlock", {
            pos: Qm
          });
          break;
        case Pm.me.OpenIronChest:
          Om.blockScreen = {
            pos: Qm,
            menu: "ironChestPasskeyInput",
            opt: null
          }, Ym.k.LK("OpenIronChest", {
            pos: Qm
          });
          break;
        case Pm.me.EditNameTag:
          Ym.k.LK("EditNameTag", null !== (cm = null === (Km = Om.held()) || void 0 === Km || null === (ym = Km.attributes.customAttributes) || void 0 === ym ? void 0 : ym.text) && void 0 !== cm ? cm : "");
          break;
        case Pm.me.EditBook: {
          var Fm, bm, Vm;
          const mm = null === (Fm = Om.held()) || void 0 === Fm ? void 0 : Fm.attributes;
          Ym.k.LK("EditBook", {
            pages: (0, Kn.M)(null === mm || void 0 === mm || null === (bm = mm.customAttributes) || void 0 === bm ? void 0 : bm.pages),
            title: null !== (Vm = null === mm || void 0 === mm ? void 0 : mm.customDisplayName) && void 0 !== Vm ? Vm : "Title",
            isPublished: !(null === mm || void 0 === mm || !mm.customDescription)
          });
          break
        }
        case Pm.me.CantChangeBlock:
          0 === xm && (0, yn.h)(),
            function(mm, xm) {
              const Qm = xm.getClientOption("cantChangeError"),
                am = xm.getClientOption(mm ? "cantBuildError" : "cantBreakError"),
                Xm = mm ? Qm : am;
              (xm.getClientOption("canChange") || Xm || "You cannot modify this block" !== Qm) && Ym.k.LK("showBottomMessage", {
                message: am || Qm,
                type: "Error"
              })
            }(1 === xm, nm);
          break;
        case Pm.me.MiddleBarStart:
          Ym.k.LK("middleScreenBarInitiate", {
            duration: am,
            Om: 1 === Qm[0],
            horizBarRemOffset: xm
          });
          break;
        case Pm.me.MiddleBarStop:
          Ym.k.LK("middleScreenBarRemove");
          break;
        case Pm.me.Hitmarker:
          Ym.k.LK("localGunHitmarker", {
            tm: 1 === xm
          });
          break;
        case Pm.me.ShotsLeft:
          Ym.k.LK("localPlayerNewShotsLeft", am);
          break;
        case Pm.me.AimingOverlay:
          Ym.k.LK("aimingOverlay", 3 === (3 & xm) ? "sniper" : "none");
          break;
        case Pm.me.BottomMessage:
          Ym.k.LK("showBottomMessage", JSON.parse(gm()));
          break;
        case Pm.me.Crosshair:
          Om.inaccuracy = (0, TQ.c)(am), (0, en.d)().crosshairAccuracy(Om.inaccuracy);
          break;
        case Pm.me.ChargeStage:
          break;
        case Pm.me.EmoteWheelClose:
          Ym.k.LK("requestEmoteWheelClose");
          break;
        case Pm.me.BlockMined:
          Ym.k.LK("localBlockMined");
          break;
        default:
          throw new um.d(`UiEvent of no kind: what ${mm}`)
      }
    }

    function bn(mm, xm) {
      var Qm;
      xm || (xm = {});
      const am = null !== (Qm = xm.customAttributes) && void 0 !== Qm ? Qm : {};
      var Xm, Om, nm;
      "Gun" === (null === mm || void 0 === mm ? void 0 : mm.type) && (am.shotsLeft = null !== (Xm = null !== (Om = am.shotsLeft) && void 0 !== Om ? Om : null === (nm = am.gunStats) || void 0 === nm ? void 0 : nm.clipSize) && void 0 !== Xm ? Xm : mm.clipSize);
      if (am.enchantmentTier && (am.enchantmentTier = am.enchantmentTier.toString()), am.enchantments)
        for (const ym in am.enchantments) {
          const mm = am.enchantments[ym];
          if ("number" !== typeof mm) {
            const xm = parseInt(mm);
            isNaN(xm) || xm < 0 ? am.enchantments[ym] = void 0 : am.enchantments[ym] = xm > 1e9 ? 1e9 : xm
          }
        }
      if (am.enchantmentData)
        for (const ym in am.enchantmentData) {
          const mm = am.enchantmentData[ym];
          if (!mm) continue;
          if ("object" !== typeof mm) {
            am.enchantmentData[ym] = void 0;
            continue
          }
          const xm = mm.icon,
            Qm = mm.description;
          var gm, Ym, cm, Km;
          if ("string" !== typeof xm) am.enchantmentData[ym].icon = null !== (gm = null === xm || void 0 === xm || null === (Ym = xm.toString) || void 0 === Ym ? void 0 : Ym.call(xm)) && void 0 !== gm ? gm : void 0;
          if ("string" !== typeof Qm) am.enchantmentData[ym].description = null !== (cm = null === Qm || void 0 === Qm || null === (Km = Qm.toString) || void 0 === Km ? void 0 : Km.call(Qm)) && void 0 !== cm ? cm : void 0
        }
      return xm.customAttributes = am, xm
    }
    var Vn = Qm(39737),
      Dn = Qm(2742),
      un = Qm(42873),
      Pn = Qm(39771),
      tn = Qm(8514);
    const Jn = 10,
      An = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      Zn = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      kn = {
        gun: !1,
        aimable: !1,
        chargeName: null,
        dashName: null
      };

    function Sn(mm, xm) {
      let Qm, am = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Om = () => (Qm = (0, Dn.h)(Qm, xm()), Qm);
      return {
        current: Om,
        watch(xm) {
          const Qm = () => {
              xm(Om())
            },
            nm = [mm.watch(Qm)];
          return null !== am && nm.push((0, Dn.i)((mm => {
            mm.some(am) && Qm()
          }))), null !== Xm && nm.push(Xm(Qm)), () => {
            for (const mm of nm) mm()
          }
        }
      }
    }

    function Tn(mm) {
      return mm && {
        name: mm.name,
        amount: mm.amount,
        attributes: mm.attributes
      }
    }
    const rn = new WeakMap;

    function dn(mm) {
      let xm = rn.get(mm);
      return void 0 === xm && (xm = (0, Pn.creativeItemIds)().map((xm => ({
        name: mm.nameOfId(xm),
        amount: mm.isStackableId(xm) ? 1 : null,
        attributes: bn("Gun" === (0, Pn.itemTypeOf)(xm) ? {
          type: "Gun",
          clipSize: (0, Pn.clipSizeOf)(xm)
        } : void 0)
      }))), rn.set(mm, xm)), xm
    }

    function sn(mm, xm, Qm, am) {
      const Xm = xm => (mm.flush(am), xm),
        Om = Qm => {
          var am, Xm, Om, nm, gm, Ym, cm;
          const Km = mm.slot(Qm);
          if (!Km) return null;
          const {
            rootName: ym,
            metaStr: em
          } = xm.getMetaInfo(Km.name);
          return {
            name: Km.name,
            amount: Km.amount,
            attributes: Km.attributes,
            instance: mm.instance(Qm),
            displayName: null !== (am = Km.attributes.customDisplayName) && void 0 !== am ? am : xm.getDisplayName(ym),
            requiresAmmo: "RequiresAmmo" === em,
            clipSize: null !== (Xm = null !== (Om = null === (nm = Km.attributes.customAttributes) || void 0 === nm || null === (gm = nm.gunStats) || void 0 === gm ? void 0 : gm.clipSize) && void 0 !== Om ? Om : null === (Ym = xm.getGunStats(ym)) || void 0 === Ym ? void 0 : Ym.clipSize) && void 0 !== Xm ? Xm : null === (cm = Km.typeObj) || void 0 === cm ? void 0 : cm.clipSize
          }
        },
        nm = function(mm, xm) {
          let Qm = null,
            am = {
              focus: null,
              recipes: [],
              detail: null
            },
            Xm = -1,
            Om = !1;
          const nm = new Set;
          return {
            read() {
              var nm, gm, Ym;
              if (null === Qm) return null !== am.focus && (am = {
                ...am,
                focus: null
              }), am;
              const cm = Xm === mm.changes;
              if (am.focus === Qm && cm) return am;
              const Km = cm && Om && (null === (nm = am.focus) || void 0 === nm ? void 0 : nm.station) === Qm.station ? am.recipes : null;
              if (Xm = mm.changes, 0 === mm.length) return am = {
                focus: Qm,
                recipes: [],
                detail: null
              }, am;
              let ym = 0;
              if (null !== Qm.recipe) try {
                ym = xm.getItemId(Qm.recipe.name)
              } catch {}
              const em = mm.craftingView(Qm.station, ym, null !== (gm = null === (Ym = Qm.recipe) || void 0 === Ym ? void 0 : Ym.gY) && void 0 !== gm ? gm : 0);
              return Om = null !== em, am = null === em ? {
                focus: Qm,
                recipes: [],
                detail: null
              } : function(mm, xm, Qm, am) {
                const Xm = null === am ? function(mm, xm) {
                    let Qm = Pm.pb.BYTES;
                    const am = [];
                    for (let Xm = Pm.pb.recipes(mm, 0); Xm > 0; Xm--) {
                      const Xm = Pm.lb.flags(mm, Qm),
                        Om = {
                          name: xm.nameOfId(Pm.lb.item(mm, Qm)),
                          gY: Pm.lb.recipe(mm, Qm),
                          requires: [],
                          produces: Pm.lb.produces(mm, Qm),
                          haveIngredients: 0 !== (Xm & Pm.kb.HaveIngredients),
                          listed: 0 !== (Xm & Pm.kb.Listed)
                        };
                      Qm = Nn(mm, Qm, ((Qm, am, Xm) => {
                        Om.requires.push({
                          items: hn(mm, am, Qm, xm),
                          amt: Xm
                        })
                      })), am.push(Om)
                    }
                    return {
                      recipes: am,
                      at: Qm
                    }
                  }(mm, xm) : {
                    recipes: am,
                    at: Un(mm)
                  },
                  {
                    recipes: Om
                  } = Xm;
                let {
                  at: nm
                } = Xm;
                const gm = Pm.pb.flags(mm, 0);
                if (null === Qm.recipe || 0 === (gm & Pm.nb.Detail)) return {
                  focus: Qm,
                  recipes: Om,
                  detail: null
                };
                const Ym = {},
                  cm = {};
                for (let em = Pm.pb.ingredients(mm, 0); em > 0; em--) {
                  const Qm = Pm.hb.item(mm, nm),
                    am = Pm.hb.from(mm, nm),
                    Xm = Pm.hb.amount(mm, nm);
                  nm += Pm.hb.BYTES;
                  const Om = am === Pm.K ? null : hn(mm, nm, am, xm);
                  if (null !== Om && (nm += 2 * am), 0 === Qm) continue;
                  const gm = xm.nameOfId(Qm);
                  Ym[gm] = Xm, null !== Om && (cm[gm] = Om)
                }
                const {
                  name: Km,
                  gY: ym
                } = Qm.recipe;
                return {
                  focus: Qm,
                  recipes: Om,
                  detail: {
                    name: Km,
                    gY: ym,
                    craftAllTimes: Pm.pb.craftAllTimes(mm, 0),
                    roomForOne: 0 !== (gm & Pm.nb.RoomForOne),
                    resultStackable: Boolean(xm.getItemStat(Km, "stackable")),
                    amounts: Ym,
                    ingredientsCraftedFrom: cm
                  }
                }
              }(em, xm, Qm, Km), am
            },
            setFocus(mm) {
              Qm = mm;
              for (const xm of [...nm]) xm()
            },
            watchFocus: mm => (nm.add(mm), () => {
              nm.delete(mm)
            })
          }
        }(mm, xm);
      return {
        states: {
          inventory: Sn(mm, (() => {
            const Qm = mm.length;
            if (0 === Qm) return An;
            const am = [];
            for (let xm = 0; xm < Pm.wd; xm++) am.push(Tn(mm.slot(xm)));
            const Xm = mm.slotIcon,
              Om = am[mm.selectedSlot];
            0 !== Xm && Om && (am[mm.selectedSlot] = {
              ...Om,
              icon: xm.nameOfId(Xm)
            });
            const nm = (0, hm.c)((mm => xm.getClientOption(mm)));
            let gm = [],
              Ym = null;
            if (Qm > Pm.wd) {
              for (let xm = Pm.wd; xm < Qm; xm++) gm.push(Tn(mm.slot(xm)));
              Ym = {
                type: null,
                pos: [...mm.sQ],
                numSlots: Qm - Pm.wd,
                ironChest: null
              }
            } else nm && (gm = dn(xm));
            return {
              player: am,
              chestOrCreative: gm,
              chest: Ym,
              creative: nm,
              selectedSlot: mm.selectedSlot,
              freeSlots: mm.freeSlots()
            }
          }), (0, Dn.d)(...hm.b)),
          hotbar: Sn(mm, (() => {
            if (0 === mm.length) return Zn;
            const xm = [];
            for (let mm = 0; mm < Jn; mm++) xm.push(Om(mm));
            return {
              items: xm,
              ammo: mm.amountOf("Ammo"),
              selectedSlot: mm.selectedSlot
            }
          }), (0, Dn.c)("DisplayName", "GunStats")),
          crafting: Sn(mm, nm.read, null, nm.watchFocus),
          heldItemAim: Sn(mm, (() => {
            var am;
            if (!Qm()) return kn;
            const Xm = null === (am = mm.held()) || void 0 === am ? void 0 : am.typeObj,
              Om = "Gun" === (null === Xm || void 0 === Xm ? void 0 : Xm.type),
              nm = void 0 !== Xm && void 0 !== xm.getItemStat(Xm.name, "dashImpulse");
            return {
              gun: Om,
              aimable: Om || !0 === (null === Xm || void 0 === Xm ? void 0 : Xm.showsAimingUi),
              chargeName: "Chargeable" === (null === Xm || void 0 === Xm ? void 0 : Xm.type) ? Xm.name : null,
              dashName: nm ? Xm.name : null
            }
          }), null, (mm => function(mm, xm) {
            let Qm = mm();
            return (0, tn.q)((() => {
              const am = mm();
              am !== Qm && (Qm = am, xm(am))
            }))
          }(Qm, mm)))
        },
        events: {
          hotbarSlotRequested: (0, Dn.b)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, Dn.b)("ScrollInventorySlot"),
          numberKeyPressed: (0, Dn.b)("numkeyPressed"),
          inventoryDropRequested: (0, Dn.b)("DropInvenItem"),
          chestToggled: (0, Dn.b)("chestToggleFromServer"),
          chestRefreshed: (0, Dn.b)("chestRefreshedFromServer", fn),
          inventorySynced: (0, Dn.b)("syncedInvenFromServer", fn),
          enchantingTableOpened: (0, Dn.b)("enchantingTable", (mm => {
            let {
              position: Qm,
              qY: am
            } = mm;
            return {
              position: [...Qm],
              blockName: xm.getMetaInfo(am).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(xm) {
            mm.selectSlot(xm), mm.flush(am)
          },
          removeInventoryItem(xm) {
            let {
              slot: Qm,
              amount: am,
              drop: Om
            } = xm;
            return Xm(mm.remove(Qm, am, Om))
          },
          swapInventorySlots(xm) {
            let {
              a: Qm,
              b: am
            } = xm;
            return Xm(mm.swap(Qm, am))
          },
          moveInventoryItem(xm) {
            let {
              from: Qm,
              to: am,
              amount: Om
            } = xm;
            return Xm(mm.move(Qm, am, Om))
          },
          quickMoveInventoryItem(xm) {
            let {
              slot: Qm,
              start: am,
              end: Om,
              amount: nm
            } = xm;
            return Xm(mm.quickMove(Qm, am, Om, nm))
          },
          closeChest() {
            mm.closeChest(), mm.flush(am), Ym.k.LK("chestClosedByPlayer")
          },
          focusCrafting(mm) {
            nm.setFocus(mm)
          },
          craftRecipe(xm) {
            let {
              name: Qm,
              gY: am,
              times: Om
            } = xm;
            return Xm(mm.craft(Qm, am, Om))
          },
          salvageItem(xm) {
            let {
              slot: Qm,
              name: am,
              amount: Om
            } = xm;
            return Xm(mm.salvage(Qm, am, Om))
          },
          enchantItem(xm) {
            let {
              slot: Qm,
              level: am,
              tablePos: Xm
            } = xm;
            mm.enchant(Qm, am, Xm)
          }
        },
        queries: {
          enchantingOffer(Qm) {
            let {
              slot: am,
              blockName: Xm
            } = Qm;
            return function(mm, xm, Qm, am) {
              const Xm = mm.slot(Qm);
              if (!Xm || !xm.getClientOption("canCraft") || !(0, Vn.l)(am) || (0, Vn.h)(Xm.attributes)) return Gn;
              const Om = (0, Pn.enchantmentPerksOf)(xm.getItemId(Xm.name));
              if (0 === Om.length) return Gn;
              const nm = [];
              for (let gm = 0; gm < un.d; gm++) {
                const {
                  commonProb: mm,
                  uncommonProb: xm,
                  rareProb: Qm,
                  epicProb: Xm,
                  legendaryProb: Om,
                  level: Ym
                } = (0, Vn.e)(am, gm);
                nm.push({
                  level: Ym,
                  odds: [mm, xm, Qm, Xm, Om].map((mm => 100 * mm))
                })
              }
              return {
                perks: [...Om],
                options: nm
              }
            }(mm, xm, am, Xm)
          }
        }
      }
    }
    const Gn = Object.freeze({
      perks: [],
      options: []
    });

    function fn() {
      return null
    }

    function hn(mm, xm, Qm, am) {
      const Xm = [];
      for (let Om = 0; Om < Qm; Om++) {
        const Qm = mm.getUint16(xm + 2 * Om, !0);
        0 !== Qm && Xm.push(am.nameOfId(Qm))
      }
      return Xm
    }

    function Un(mm) {
      let xm = Pm.pb.BYTES;
      for (let Qm = Pm.pb.recipes(mm, 0); Qm > 0; Qm--) xm = Nn(mm, xm);
      return xm
    }

    function Nn(mm, xm, Qm) {
      let am = Pm.lb.requires(mm, xm);
      for (xm += Pm.lb.BYTES; am > 0; am--) {
        const am = Pm.mb.items(mm, xm);
        null === Qm || void 0 === Qm || Qm(am, xm + Pm.mb.BYTES, Pm.mb.amount(mm, xm)), xm += Pm.mb.BYTES + 2 * am
      }
      return xm
    }
    class wn {
      constructor(mm) {
        this.api = mm, this.positions = new Map, this.targeted = {
          kE: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          sG: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(mm) {
        let xm = this.positions.get(mm);
        return xm || (this.api.checkValid(mm) || this.api.isLocal(mm) ? (xm = [NaN, NaN, NaN], this.api.readPosition(mm, xm), this.positions.set(mm, xm), xm) : null)
      }
      XE() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [xm, Qm] of this.positions) this.api.readPosition(xm, Qm) || this.api.checkValid(xm) || this.api.isLocal(xm) || this.positions.delete(xm);
        const mm = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (Pm.u.playerFlags(mm, 0) & Pm.Nd.Breaking) && Pm.u.breakingProgress(mm, 0) >= 0, this.isBreaking)
          for (let xm = 0; xm < 3; xm++) this.breaking[xm] = Pm.u.breakingPos(mm, 0, xm)
      }
      refreshTarget() {
        const mm = this.api.apiView,
          xm = Pm.u.targetBlockId(mm, 0);
        if (this.hasTarget = xm !== Pm.hd, this.hasTarget) {
          const Qm = this.targeted;
          Qm.kE = xm;
          for (let xm = 0; xm < 3; xm++) Qm.position[xm] = Pm.u.targetBlock(mm, 0, xm), Qm.normal[xm] = Pm.u.targetNormal(mm, 0, xm), Qm.sG[xm] = Pm.u.targetAdjacent(mm, 0, xm)
        }
      }
      despawned(mm) {
        const xm = this.positions.get(mm);
        xm && !this.api.isLocal(mm) && (xm.fill(NaN), this.positions.delete(mm))
      }
    }
    var In = Qm(44421),
      En = Qm(44401),
      Bn = Qm(42492),
      pn = Qm(39491);
    const Mn = 1,
      Wn = 2;
    class jn {
      constructor() {
        this.game = new pn.b, this.client = new pn.b, this.held = 0, this.movesFly = null
      }
      setGame(mm) {
        if (null === mm || "object" !== typeof mm) return !1;
        const {
          key: xm,
          value: Qm
        } = mm;
        return "string" === typeof xm && (this.game.setBooleanType(xm, Boolean(Qm)), !0)
      }
      setClient(mm, xm) {
        this.client.setBooleanType(mm, xm)
      }
      clearGame() {
        this.game = new pn.b, this.movesFly = null
      }
      setMovesFly(mm) {
        this.movesFly = mm
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? Mn : 0) | (this.client._getTotalBooleanVal() ? Wn : 0)
      }
      write(mm) {
        const xm = this.perms(),
          {
            movesFly: Qm
          } = this;
        if (xm === this.held && null === Qm) return !0;
        let am = Pm.Xb.Keep;
        return null !== Qm && (am = Qm ? Pm.Xb.On : Pm.Xb.Off), !(!mm || !(0, Pm.Me)(mm, 0, am, xm, Qm ? 1 : 0)) && (this.held = xm, this.movesFly = null, !0)
      }
    }
    var qn = Qm(44602);
    class zn {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = mm, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: cm.d,
          get y() {
            return xm()
          }
        }
      }
      get hasView() {
        const mm = this.api.apiView,
          xm = Pm.u.viewProj;
        return 0 !== xm(mm, 0, 3) || 0 !== xm(mm, 0, 7) || 0 !== xm(mm, 0, 11) || 0 !== xm(mm, 0, 15)
      }
      get cameraPosition() {
        const mm = this.api.apiView,
          {
            eye: xm
          } = this;
        for (let Qm = 0; Qm < 3; Qm++) xm[Qm] = Pm.u.eye(mm, 0, Qm);
        return xm
      }
      get cameraDirection() {
        const mm = this.api.apiView,
          xm = Pm.u.viewProj,
          Qm = xm(mm, 0, 3),
          am = xm(mm, 0, 7),
          Xm = xm(mm, 0, 11),
          Om = Math.hypot(Qm, am, Xm),
          {
            forward: nm
          } = this;
        return Om > 0 && (nm[0] = Qm / Om, nm[1] = am / Om, nm[2] = Xm / Om), nm
      }
      get cameraHeading() {
        return Pm.u.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return Pm.u.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return Pm.u.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return Pm.u.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(mm) {
        return this.screenPos(mm, !0)
      }
      screenPos(mm, xm) {
        this.clip(mm, xm);
        const {
          clipX: Qm,
          clipY: am,
          clipW: Xm
        } = this;
        if (Xm > 0) {
          const mm = Qm / Xm * 50,
            xm = -am / Xm * 50;
          return Math.abs(mm) <= this.screenBandPct.x && Math.abs(xm) <= this.screenBandPct.y ? {
            x: 50 + mm,
            y: 50 + xm
          } : this.clampToBand(mm, xm)
        }
        const Om = this.cameraPosition,
          nm = Math.hypot(mm[0] - Om[0], mm[1] - Om[1], mm[2] - Om[2]),
          gm = this.api.apiView,
          Ym = Pm.u.viewProj,
          cm = nm > 0 ? Qm / nm : 0,
          Km = nm > 0 ? -am / nm : 0,
          ym = Math.hypot(Ym(gm, 0, 1), Ym(gm, 0, 5), Ym(gm, 0, 9)),
          em = cm / Math.hypot(Ym(gm, 0, 0), Ym(gm, 0, 4), Ym(gm, 0, 8)),
          Fm = Km / ym,
          bm = !(Math.abs(em) >= .001 || Math.abs(Fm) >= .001);
        return this.clampToBand(cm, bm ? -(ym || 1) : Km)
      }
      projectDirectionToScreenPos(mm) {
        if (!this.hasView) return;
        const xm = this.cameraPosition,
          Qm = this.along;
        for (let am = 0; am < 3; am++) Qm[am] = xm[am] + 10 * mm[am];
        return this.screenPos(Qm, !1)
      }
      projectWorldPosToViewport(mm) {
        this.clip(mm, !0);
        const {
          clipX: xm,
          clipY: Qm,
          clipW: am
        } = this;
        return am > 0 ? {
          x: 50 + xm / am * 50,
          y: 50 - Qm / am * 50
        } : null
      }
      clip(mm, xm) {
        xm && (0, qn.c)();
        const Qm = this.api.apiView,
          am = mm[0] - Pm.u.origin(Qm, 0, 0),
          Xm = mm[1] - Pm.u.origin(Qm, 0, 1),
          Om = mm[2] - Pm.u.origin(Qm, 0, 2),
          nm = Pm.u.viewProj;
        this.clipX = nm(Qm, 0, 0) * am + nm(Qm, 0, 4) * Xm + nm(Qm, 0, 8) * Om + nm(Qm, 0, 12), this.clipY = nm(Qm, 0, 1) * am + nm(Qm, 0, 5) * Xm + nm(Qm, 0, 9) * Om + nm(Qm, 0, 13), this.clipW = nm(Qm, 0, 3) * am + nm(Qm, 0, 7) * Xm + nm(Qm, 0, 11) * Om + nm(Qm, 0, 15)
      }
      clampToBand(mm, xm) {
        return (0, cm.g)(mm, xm, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var Ln = Qm(8546);
    const Cn = new TextEncoder,
      Rn = new Uint8Array(Pm.U * Pm.Q);
    class Hn {
      constructor() {
        this.buttons = [], this.held = !0
      }
      set(mm) {
        this.buttons = mm, this.held = !1
      }
      attached() {
        this.held = 0 === this.buttons.length
      }
      write(mm) {
        if (this.held) return;
        const xm = new Uint8Array(Pm.U),
          Qm = new Uint8Array(Pm.U);
        let am = 0,
          Xm = 0;
        for (const {
            id: Om,
            keycode: nm
          }
          of this.buttons) {
          if (am === Pm.U) break;
          const {
            read: mm,
            written: gm
          } = Cn.encodeInto(Om, Rn.subarray(Xm, Xm + Pm.Q));
          if (mm < Om.length) continue;
          const Ym = Ln.l[nm];
          xm[am] = "number" === typeof Ym ? Ym : 0, Qm[am] = gm, am++, Xm += gm
        }
        this.held = (0, Pm.xe)(mm, 0, am, xm, Qm, Rn.subarray(0, Xm))
      }
    }

    function mg(mm, xm, Qm) {
      const am = Cn.encode(xm);
      return am.length <= Pm.Q && function(mm, xm, Qm, am) {
        return (0, gO.e)(), (0, Pm.Kf)(mm, xm, Qm, am)
      }(mm, 0, Qm ? 1 : 0, am)
    }
    const xg = {
        message: [{
          translationKey: "general:bunnyHoppingDisabled"
        }],
        timeoutLength: 2e3,
        type: "Error"
      },
      Qg = new TextDecoder,
      ag = new TextEncoder,
      Xg = new Uint8Array(0),
      Og = [0, 0, 0],
      ng = {
        off: Pm.Od.Off,
        key: Pm.Od.Key,
        touch: Pm.Od.Touch
      };
    class gg {
      constructor(mm) {
        var xm;
        this.options = mm, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new Hn, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = Gm.p.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new jn, this.stopped = () => !1, this.onError = void 0, this.netBatch = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.report = mm => {
          if ((0, um.k)(mm)) throw mm;
          this.onError(mm)
        }, this.api = mm.api, this.tables = mm.tables, this.onError = null !== (xm = mm.onError) && void 0 !== xm ? xm : mm => {
          console.error("Error in client game callback", mm)
        };
        const Qm = mm.batchUpdates;
        this.netBatch = Qm ? function(mm, xm) {
          return {
            joins: mm => "message" === mm.type && mm.DK === vn.Wc.NewClientOptions,
            run: Qm => {
              const am = {};
              try {
                mm((() => {
                  try {
                    Qm()
                  } catch (mm) {
                    am.threw = !0, am.error = mm
                  }
                }))
              } catch (Xm) {
                xm(Xm)
              }
              if (am.threw) throw am.error
            }
          }
        }(Qm, this.onError) : void 0, this.renderFrame = new zn(this.api, mm.screenBandY), this.live = new wn(this.api), this.chunks = new ma(this.api.memory, (() => this.api.apiView)), this.items = new hO({
          api: this.api,
          tables: mm.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: mm.beforeOp
        });
        const am = () => this.stopped() ? null : this.cmd,
          Xm = () => this.sessionLive;
        this.entityInfoWatch = new gn({
          cmd: am,
          onError: this.onError
        }), this.entityInfo = new Yn({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: Xm
        }), this.particles = new CO({
          cmd: am,
          isSessionLive: Xm,
          onError: this.onError
        }), this.clientApi = new kO({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: mm.tables,
          cmd: am,
          sendCmd: () => this.sendCmd(),
          isSessionLive: Xm,
          beforeWrite: () => {
            var xm;
            if (this.stopped()) return !1;
            const Qm = this.generation;
            return !1 !== (null === (xm = mm.beforeWrite) || void 0 === xm ? void 0 : xm.call(mm)) && Qm === this.generation
          },
          playerDbId: () => {
            const mm = this.session;
            if (null === mm) throw new Error("No game session has started, so the local player has no DB id");
            return mm.playerDbId
          },
          playSound: mm.playSound,
          preloadSounds: mm.preloadSounds,
          hasPackModel: mm.hasPackModel,
          connectionSuspended: mm.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new wQ({
          api: this.api,
          reportError: xm => {
            var Qm;
            this.report(xm), null === (Qm = mm.reportCameraFault) || void 0 === Qm || Qm.call(mm, xm)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: mm.cameraScreen,
          showFacing: mm.showCameraFacing,
          watched: {
            predict: (mm, xm) => {
              this.predictFollowTarget(mm, xm)
            },
            clear: () => {
              this.clearFollowPrediction()
            }
          }
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= sn(this.items, this.tables, (() => this.localPlayerAlive()), this.report), this.itemSources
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
      clickCodeBlock(mm) {
        const xm = this.sessionLive ? this.sendCmd() : null;
        return null !== xm && (Qm = xm, am = 0, Xm = mm[0], Om = mm[1], nm = mm[2], (0, gO.e)(), (0, Pm.Ee)(Qm, am, Xm, Om, nm));
        var Qm, am, Xm, Om, nm
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(mm) {
        const xm = this.liveCmd();
        return null === xm ? (this.pendingZoom = mm, !1) : (this.pendingZoom = null, (0, Pm.Hg)(xm, 0, mm, 1))
      }
      PU(mm) {
        const xm = this.stopped() ? null : this.cmd;
        return null !== xm && (0, Pm.Ag)(xm, 0, mm ? 1 : 0)
      }
      respawn() {
        const mm = this.sessionLive ? this.sendCmd() : null;
        return null !== mm && (xm = mm, Qm = 0, (0, gO.e)(), (0, Pm._f)(xm, Qm));
        var xm, Qm
      }
      bindCustomButtonKeys(mm) {
        this.customButtons.set(mm)
      }
      pressCustomButton(mm, xm) {
        const Qm = this.sessionLive ? this.sendCmd() : null;
        return null !== Qm && mg(Qm, mm, xm)
      }
      predictSpectatorSwitch(mm, xm) {
        this.sessionLive && this.scriptedCamera.predictSpectatorSwitch(mm, xm)
      }
      padMove(mm, xm, Qm, am, Xm, Om) {
        const nm = this.liveCmd();
        return null !== nm && (0, Pm.nf)(nm, 0, mm, xm, Qm, am, Xm, Om)
      }
      thirdPersonFor(mm) {
        const xm = this.liveCmd();
        return null !== xm && (0, Pm.Ng)(xm, 0, null !== mm && void 0 !== mm ? mm : 1 / 0)
      }
      predictFollowTarget(mm, xm) {
        const Qm = this.liveCmd();
        return null !== Qm && (0, Pm.Gf)(Qm, 0, mm, xm, 0)
      }
      clearFollowPrediction() {
        const mm = this.liveCmd();
        return null !== mm && (0, Pm.Gf)(mm, 0, 0, 0, 1)
      }
      send(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const am = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== am && YO(am, Qm ? Dm.xd : 0, mm, (0, SQ.h)(xm))
      }
      socketAttached(mm) {
        this.openSocket = mm, this.socketLeftSinceAttach = !1
      }
      socketDetached(mm) {
        this.openSocket === mm && (this.openSocket = 0)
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
      attach(mm) {
        const xm = () => mm.isStopped;
        this.stopped = xm, this.cmd = mm.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const Qm = this.api.apiView;
        this.overflowGen = Pm.u.eventOverflowGen(Qm, 0), this.resyncOwed = 0 !== Pm.u.eventOverflowMask(Qm, 0), mm.setGameHost(this), mm.setEventWalker((mm => {
          this.api.walk(mm, this, xm)
        }))
      }
      watchPromptPick(mm) {
        this.promptWatch = mm, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : Yg(Pm.u.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? Pm.zc.None : Pm.u.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : Pm.u.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === mm || mm >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, mm, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(mm) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(mm)
      }
      netEvent(mm) {
        "connection" === mm.type ? mm.phase === Dm.N.Activated && mm.conn !== this.activeConn && mm.conn > this.closedThrough ? (this.endSession(), this.activeConn = mm.conn, this.endGameGrants(), this.dropGameCamera()) : mm.phase !== Dm.N.Left && mm.phase !== Dm.N.Closed || mm.conn !== this.activeConn ? mm.phase === Dm.N.Resumed && 0 !== this.activeConn && mm.conn > this.closedThrough && (this.activeConn = mm.conn) : this.closeGame() : mm.conn === this.activeConn && 0 !== mm.conn && (mm.DK === En.o ? this.gunHit(mm.payload) : mm.DK === vn.Wc.EditItemCraftingRecipes || mm.DK === En.J ? this.items.touch() : (this.serverOptions(mm), this.gameMessage(mm)));
        const xm = this.options.onNetEvent;
        xm && this.guard((() => {
          xm(mm)
        }))
      }
      serverOptions(mm) {
        const xm = this.options.serverOptions,
          Qm = xm ? this.decoded(cn, mm) : null;
        if (xm && Qm) {
          this.guard((() => {
            xm.applyNewClientOptions(Qm)
          }));
          const mm = Qm.holdThirdPerson;
          void 0 !== mm && (this.thirdPersonWanted = mm, this.writeOwedThirdPerson())
        }
      }
      gameMessage(mm) {
        let xm = null;
        try {
          xm = function(mm) {
            if ("message" !== mm.type || mm.DK !== vn.Wc.GameCodeMessage || mm.payloadKind !== Dm.oc.Msgpack) return null;
            const xm = (0, SQ.d)(mm.payload);
            if (null === xm || "object" !== typeof xm || "string" !== typeof xm.messageType) throw new Error("GameCodeMessage without a messageType");
            return xm
          }(mm)
        } catch (Qm) {
          this.sessionLive && this.onError(Qm)
        }
        if (xm) {
          const {
            messageType: mm,
            data: Qm
          } = xm;
          if ((0, Nm.e)(mm)) return void this.guard((() => {
            (0, Nm.b)(mm, Qm)
          }));
          "freeCamPerms" === mm && this.freeCam.setGame(Qm) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (xm => {
            xm.onReceivedMessageFromServer(mm, Qm)
          }))
        }
      }
      decoded(mm, xm) {
        try {
          return mm(xm)
        } catch (Qm) {
          return this.onError(Qm), null
        }
      }
      setClientFreeCameraGrant(mm, xm) {
        this.freeCam.setClient(mm, xm), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(mm) {
        this.freeCam.setMovesFly(mm), this.writeFreeCam()
      }
      setBlockHighlight(mm) {
        this.highlight = mm, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const mm = this.thirdPersonWanted;
        mm !== this.thirdPersonHeld && this.thirdPersonFor(mm ? void 0 : 0) && (this.thirdPersonHeld = mm)
      }
      writeOwedHighlight() {
        const mm = this.liveCmd();
        if (null === mm || !this.highlightOwed) return;
        const xm = this.highlight;
        this.highlightOwed = null === xm ? !(0, Pm.We)(mm, 0, Og, Og, 0) : !(0, Pm.We)(mm, 0, xm.pos, xm.normal, 1)
      }
      localPlayerBound(mm) {
        var xm, Qm;
        if (0 === this.activeConn || this.sessionLive && mm === this.boundId) return;
        const am = this.sessionLive;
        let Xm, Om, gm, Ym;
        this.endSession(), am && this.restartGameCamera();
        try {
          var cm;
          this.session = null;
          const mm = this.options.sessionInfo(this.activeConn);
          if (this.session = mm, !mm) return;
          Xm = mm.gameNameWithVariation, Om = null !== (cm = (0, nm.ob)(Xm)) && void 0 !== cm ? cm : void 0, gm = (0, fm.i)(mm.lobbyName), Ym = (0, fm.w)(mm.lobbyName)
        } catch (tm) {
          return void this.onError(tm)
        }
        const Km = {
          localPlayerId: String(mm)
        };
        let ym = {},
          em = [];
        try {
          var Fm, bm;
          ym = null !== (Fm = null === (bm = this.options.gameFactory((0, nm.qb)(Xm))) || void 0 === bm ? void 0 : bm(Ym, gm, Om, Km)) && void 0 !== Fm ? Fm : {}
        } catch (tm) {
          this.report(tm)
        }
        try {
          var Vm, Dm;
          em = function(mm, xm) {
            return Object.values({
              ...mm,
              ...xm
            }).filter((mm => null !== mm))
          }(null === (Vm = (Dm = this.options).defaultPlugins) || void 0 === Vm ? void 0 : Vm.call(Dm, Ym, gm, Om, Km), ym.plugins)
        } catch (tm) {
          this.report(tm)
        }
        const um = [ym, ...em];
        this.owners = um, this.tickers = um.filter((mm => void 0 !== mm.Py)), this.renderers = um.filter((mm => void 0 !== mm.onAfterRender)), this.receivers = um.filter((mm => void 0 !== mm.onReceivedMessageFromServer)), this.writeAltVeto(um), this.writeHooks(um), this.writePublicLobby(Ym), this.writeLocalDbId(null !== (xm = null === (Qm = this.session) || void 0 === Qm ? void 0 : Qm.playerDbId) && void 0 !== xm ? xm : null), this.boundId = mm, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(um, (mm => {
          var xm;
          null === (xm = mm.onCreate) || void 0 === xm || xm.call(mm, this.clientApi)
        }));
        const Pm = this.generation;
        setTimeout((() => {
          if (Pm !== this.generation) return;
          (0, hm.c)((mm => this.tables.getClientOption(mm))) && dn(this.tables)
        }), 0)
      }
      chunkSlot(mm, xm, Qm, am, Xm, Om) {
        const nm = this.chunks.apply(mm, xm, Qm, am, Xm, Om);
        "arrived" === nm ? (0, Um.h)() : "reset" === nm && (0, Um.e)()
      }
      entityAdded(mm) {
        var xm;
        this.entityInfo.stale(mm), null === (xm = this.options.replayEntities) || void 0 === xm || xm.entityAdded(mm)
      }
      entityInfoChanged(mm) {
        var xm;
        this.entityInfo.stale(mm), null === (xm = this.options.replayEntities) || void 0 === xm || xm.entityInfoChanged(mm)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const mm = performance.now();
          this.round(this.tickers, vg), (0, tn.b)(performance.now() - mm)
        }
      }
      afterWalk(mm) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const xm = this.options.replayEntities;
        xm && this.guard((() => {
          this.entityInfoWatch.want(nn, xm.wantsWatch), xm.flush(this.entityInfoWatch.on)
        }));
        const Qm = this.api.apiView,
          am = Pm.u.frameMs(Qm, 0);
        Bn.m.frame(am, Pm.u.heading(Qm, 0), Pm.u.pitch(Qm, 0), Bn.h[mm]);
        const Xm = (0, tn.g)(mm, am);
        if (null !== Xm) {
          const mm = this.renderFrame;
          this.guard((() => {
            (0, en.d)().turnDamageIndicators(mm.cameraHeading), (0, en.d)().turnSoundCues(mm.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(Xm)
          })), this.round(this.renderers, (xm => {
            xm.onAfterRender(Xm, mm)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== Xm)
        } catch (nm) {
          this.report(nm)
        }
        this.showZoom(), this.items.flush(this.report), this.writePromptWatch(), this.writeCustomButtons();
        const Om = this.ticks;
        this.ticks = 0, (0, tn.f)(Om, mm, Xm, this.report)
      }
      entityRemoved(mm) {
        this.live.despawned(mm), this.entityInfo.removed(mm)
      }
      ackEventOverflow() {
        const mm = this.api.apiView,
          xm = Pm.u.eventOverflowGen(mm, 0),
          Qm = xm - this.overflowGen >>> 0;
        if (0 === Qm && !this.resyncOwed) return;
        this.overflowGen = xm;
        const am = Pm.u.eventOverflowMask(mm, 0),
          Xm = this.cmd;
        0 === am || null === Xm || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, Pm.Je)(Xm, 0, am);
        const Om = this.options.onEventOverflow;
        0 !== Qm && Om && this.guard((() => {
          Om(am, Qm)
        }))
      }
      gameCall(mm, xm, Qm, am, Xm, Om, nm, gm, Ym) {
        if (mm === Pm.pc.Director) try {
          return this.scriptedCamera.call(xm, Qm, am, Xm, Om, nm)
        } catch (cm) {
          return this.report(cm), Pm.rb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return mm === Pm.pc.AltVeto ? Pm.j.Allow : 0;
        try {
          return this.callGames(mm, xm, Qm, am, Xm, Om, nm, gm)
        } catch (cm) {
          throw (0, um.k)(cm) && (this.fault = cm), cm
        }
      }
      takeFault() {
        const mm = this.fault;
        return this.fault = void 0, mm
      }
      callGames(mm, xm, Qm, am, Xm, Om, nm, gm) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: Ym
        } = this.options, cm = String(this.boundId);
        switch (mm) {
          case Pm.pc.AltVeto:
          case Pm.pc.AltAction: {
            const gm = 0 !== nm,
              [Km, ym, em] = gm ? [xm, Qm, am] : [void 0, void 0, void 0],
              Fm = gm ? Ym.nameOfId(Xm) : "Air",
              bm = Yg(Om);
            if (mm === Pm.pc.AltAction) return this.first((mm => {
              var xm;
              return null === (xm = mm.onPlayerAltAction) || void 0 === xm ? void 0 : xm.call(mm, cm, Km, ym, em, Fm, bm)
            })), 0;
            const Vm = this.first((mm => {
              var xm;
              return null === (xm = mm.onPlayerAttemptAltAction) || void 0 === xm ? void 0 : xm.call(mm, cm, Km, ym, em, Fm, bm)
            }));
            return "preventAction" === Vm ? Pm.j.Prevent : "preventPlacement" === Vm ? Pm.j.PreventPlacement : Pm.j.Allow
          }
          case Pm.pc.Click: {
            const mm = gm,
              Km = 0 !== (mm & Pm.ab.Alt),
              ym = 0 !== (mm & Pm.ab.HasPos),
              em = ym ? Ym.nameOfId(Xm) : "Air",
              [Fm, bm, Vm] = ym ? [xm, Qm, am] : [null, null, null],
              Dm = Yg(Om),
              um = 0 !== (mm & Pm.ab.Up),
              tm = Yg(nm);
            if (0 === (mm & Pm.ab.AttackOnly) && this.first((mm => {
                var xm, Qm;
                return um ? null === (xm = mm.onPlayerClickUp) || void 0 === xm ? void 0 : xm.call(mm, cm, Km, Fm, bm, Vm, em, Dm) : null === (Qm = mm.onPlayerClick) || void 0 === Qm ? void 0 : Qm.call(mm, cm, Km, Fm, bm, Vm, em, Dm)
              })), !um && !Km && null !== tm) {
              const mm = this.clientApi.getPositionView(tm),
                xm = mm ? [mm[0], mm[1], mm[2]] : [0, 0, 0];
              this.first((mm => {
                var Qm;
                return null === (Qm = mm.onPlayerAttackEntity) || void 0 === Qm ? void 0 : Qm.call(mm, cm, tm, xm)
              }))
            }
            return 0
          }
          case Pm.pc.ChangeBlock: {
            const mm = Ym.nameOfId(Xm),
              nm = Ym.nameOfId(Om);
            return this.first((Xm => {
              var Om;
              return null === (Om = Xm.onPlayerChangeBlock) || void 0 === Om ? void 0 : Om.call(Xm, cm, xm, Qm, am, mm, nm)
            })), 0
          }
          case Pm.pc.DropItem: {
            const mm = Ym.nameOfId(xm);
            return this.first((xm => {
              var Xm;
              return null === (Xm = xm.onPlayerDropItem) || void 0 === Xm ? void 0 : Xm.call(xm, cm, mm, Qm, am)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${mm}`)), 0
        }
      }
      changeBlockFail(mm, xm, Qm, am, Xm, Om, nm) {
        const gm = Xm === Pm.$c ? null : Qg.decode(this.api.eventBytes(Om, Math.min(Xm, nm)));
        this.failures.push({
          xm: [mm, xm, Qm],
          Qm: am,
          am: gm
        })
      }
      changeBlockFailEnd() {
        const mm = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (xm => {
          var Qm;
          null === (Qm = xm.onChangeBlockFail) || void 0 === Qm || Qm.call(xm, mm)
        })), this.LK("blockChangeRefused", null), this.LK("EditBoard", {
          pos: null
        }), this.LK("EditCodeBlock", {
          pos: null,
          canChangePos: null
        }), this.guard((() => {
          ! function(mm, xm) {
            const {
              blockScreen: Qm
            } = xm;
            if (null === Qm) return;
            const [am, Om, nm] = Qm.pos;
            if (!mm.some((mm => {
                let {
                  xm: xm
                } = mm;
                return xm[0] === am && xm[1] === Om && xm[2] === nm
              }))) return;
            xm.blockScreen = null;
            const gm = Xm.d.topDialog();
            (null === gm || void 0 === gm ? void 0 : gm.menu) === Qm.menu && gm.opt === Qm.opt && Xm.d.closeDialog()
          }(mm, this.items)
        }))
      }
      inventoryEvent(mm, xm, Qm, am, Xm, Om) {
        mm === Pm.Cc.ChestOpened ? this.items.chestOpened(Qm, am, Xm) : mm !== Pm.Cc.Synced && mm !== Pm.Cc.ChestClosed && mm !== Pm.Cc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(mm, xm, Qm, am) {
            switch (mm) {
              case Pm.Cc.Synced:
                Ym.k.LK("syncedInvenFromServer");
                break;
              case Pm.Cc.ChestOpened:
              case Pm.Cc.ChestClosed:
                Ym.k.LK("chestToggleFromServer", mm === Pm.Cc.ChestOpened, !0);
                break;
              case Pm.Cc.ChestRefreshed:
                Ym.k.LK("chestRefreshedFromServer");
                break;
              case Pm.Cc.EnchantingTable:
                Ym.k.LK("enchantingTable", {
                  qY: am,
                  position: Qm
                });
                break;
              case Pm.Cc.HotbarRequest:
                Ym.k.LK("setSelectedInventorySlotI", xm, !0);
                break;
              case Pm.Cc.Scrolled:
                Ym.k.LK("ScrollInventorySlot", xm);
                break;
              case Pm.Cc.NumberKey:
                Ym.k.LK("numkeyPressed", xm + 1);
                break;
              case Pm.Cc.DropRequested:
                Ym.k.LK("DropInvenItem", 0 !== xm);
                break;
              default:
                throw new um.d(`InventoryEvent of no kind: what ${mm}`)
            }
          }(mm, xm, [Qm, am, Xm], Om)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(mm, xm, Qm, am) {
        this.LK("shotPlayer", {
          playerId: String(mm),
          damage: xm,
          wasCrit: 0 !== am,
          distance: Qm
        })
      }
      localHurt(mm, xm, Qm) {
        if (0 === (Qm & Dm.Sb.Watched)) this.LK("closeShopOnDamaged", null);
        else if (!(0, Im.h)()) return;
        this.guard((() => {
          Ym.k.LK("damagedByOtherPlayer", {
            MQ: null,
            direction: Number.isNaN(xm) ? null : xm,
            BO: mm
          })
        }))
      }
      attackHit(mm, xm, Qm, am, Xm) {
        this.guard((() => {
          Ym.k.LK("yourAttackHit", {
            tm: am,
            screenPos: this.renderFrame.projectDirectionToScreenPos([mm, xm, Qm]),
            hitSelf: Xm
          })
        }))
      }
      physicsType(mm) {
        this.localPhysicsType = mm, this.LK("PlayerPhysicsTypeUpdate", mm)
      }
      vehicleEffect(mm, xm, Qm, am, Xm) {
        this.guard((() => {
          mm === Dm.Sd.UPDATE ? (0, Em.h)(xm, {
            icon: Qm,
            level: am,
            displayName: null,
            durationMs: Xm
          }) : wm.d.remove(xm)
        }))
      }
      zoomChanged(mm) {
        this.zoom = mm, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.LK("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.LK("showBottomMessage", xg)
      }
      showZoom() {
        const mm = this.scriptedCamera.holdsView();
        !this.zoomUnshown || mm && this.zoomHeld || (this.zoomUnshown = !1, this.LK("cameraZoomSet", this.zoom)), this.zoomHeld = mm
      }
      gunHit(mm) {
        this.guard((() => {
          const {
            MQ: xm,
            iQ: Qm
          } = (0, In.e)(En.o, mm);
          Ym.k.LK("damagedByOtherPlayer", {
            MQ: xm,
            direction: Qm
          })
        }))
      }
      uiEvent(mm, xm, Qm, am, Xm, Om, nm, gm) {
        this.guard((() => {
          Fn(mm, xm, [Qm, am, Xm], Om, this.items, this.options.tables, (() => Qg.decode(this.api.eventBytes(nm, gm))))
        }))
      }
      writeAltVeto(mm) {
        const xm = this.cmd;
        if (!xm) return;
        let Qm;
        try {
          Qm = function(mm, xm) {
            const Qm = new Set;
            let am = !1;
            for (const Xm of mm)
              if (Xm.onPlayerAttemptAltAction) {
                if (am = !0, !Xm.altVetoBlocks) return {
                  mode: Pm.qe.All,
                  roots: []
                };
                for (const mm of Xm.altVetoBlocks) Qm.add(xm.getMetaInfo(mm).rootId)
              } return am ? Qm.size > Pm.Pc ? {
              mode: Pm.qe.All,
              roots: []
            } : {
              mode: Pm.qe.Filter,
              roots: [...Qm]
            } : {
              mode: Pm.qe.Off,
              roots: []
            }
          }(mm, this.options.tables)
        } catch (Xm) {
          this.onError(Xm), Qm = {
            mode: Pm.qe.All,
            roots: []
          }
        }
        if (Qm.mode === Pm.qe.Off && !this.vetoSet) return;
        const am = new Uint8Array(new Uint32Array(Qm.roots).buffer);
        (0, Pm.dg)(xm, 0, Qm.mode, Qm.roots.length, am) ? this.vetoSet = Qm.mode !== Pm.qe.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(mm) {
        const xm = this.cmd;
        if (!xm) return;
        const Qm = function(mm) {
          let xm = 0;
          for (const Qm of mm) Qm.onPlayerAltAction && (xm |= 1 << Pm.pc.AltAction), (Qm.onPlayerClick || Qm.onPlayerClickUp || Qm.onPlayerAttackEntity) && (xm |= 1 << Pm.pc.Click), Qm.onPlayerChangeBlock && (xm |= 1 << Pm.pc.ChangeBlock), Qm.onPlayerDropItem && (xm |= 1 << Pm.pc.DropItem);
          return xm
        }(mm);
        (0 !== Qm || this.hooksSet) && ((0, Pm.mg)(xm, 0, Qm) ? this.hooksSet = 0 !== Qm : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const mm = this.cmd;
        mm && !this.stopped() && this.customButtons.write(mm)
      }
      writePromptWatch() {
        const mm = this.cmd,
          xm = this.promptWatch;
        xm !== this.promptWatchSent && mm && !this.stopped() && (0, Pm.Rg)(mm, 0, ng[xm]) && (this.promptWatchSent = xm)
      }
      writePublicLobby(mm) {
        const xm = this.cmd;
        xm && mm !== this.writtenPublicLobby && ((0, Pm.Dg)(xm, 0, mm ? 1 : 0) ? this.writtenPublicLobby = mm : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(mm) {
        const xm = this.cmd;
        xm && ((0, Pm.tg)(xm, 0, null === mm ? 0 : 1, null === mm ? Xg : ag.encode(mm)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(mm) {
        const xm = this.generation;
        for (const am of this.owners) {
          if (xm !== this.generation) break;
          try {
            const xm = mm(am);
            if (void 0 !== xm) return xm
          } catch (Qm) {
            this.report(Qm)
          }
        }
      }
      LK(mm, xm) {
        this.guard((() => {
          Ym.k.LK(mm, xm)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (mm) {
          this.report(mm)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (mm) {
          this.report(mm)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = Gm.p.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const mm = this.owners;
        let xm;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (am) {
          xm = am
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (am) {
          xm ??= am
        }
        this.round(mm, cg, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (am) {
          xm ??= am
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (am) {
          xm ??= am
        }
        const Qm = this.options.onSessionEnd;
        if (Qm) try {
          Qm()
        } catch (am) {
          this.onError(am)
        }
        void 0 !== xm && this.report(xm)
      }
      round(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const am = this.generation;
        for (const Om of mm) {
          if (am !== this.generation) break;
          try {
            xm(Om)
          } catch (Xm) {
            Qm ? this.onError(Xm) : this.report(Xm)
          }
        }
      }
      guard(mm) {
        try {
          mm()
        } catch (xm) {
          this.report(xm)
        }
      }
    }

    function Yg(mm) {
      return mm === Pm.dd ? null : String(mm)
    }

    function vg(mm) {
      mm.Py(Dm.Ld)
    }

    function cg(mm) {
      var xm;
      null === (xm = mm.onClose) || void 0 === xm || xm.call(mm)
    }

    function Kg(mm, xm) {
      mm.watch((() => {
        const Qm = function(mm) {
          const xm = [],
            Qm = Math.min(Jn, mm.length);
          for (let Xm = 0; Xm < Qm; Xm++) {
            var am;
            const Qm = null === (am = mm.slot(Xm)) || void 0 === am ? void 0 : am.typeObj,
              Om = Qm ? (0, Pn.gunTypeOf)(Qm.id) : void 0;
            void 0 !== Om && xm.push(VX[Om])
          }
          return xm
        }(mm);
        Qm.length > 0 && (xm.preload(Qm.flatMap((mm => BX(mm)))), xm.preload(BX(DX)))
      }))
    }
    const yg = "lavaEnter",
      eg = "lavaExit",
      Fg = "lavaPop",
      bg = [yg, eg, Fg];
    const Vg = [...bg, ...sX];
    var Dg = Qm(14127),
      ug = Qm(39471),
      Pg = Qm(14117),
      tg = Qm(14111);

    function Jg(mm) {
      const xm = (0, ug.countDecodesAs)(new XX.Howl({
          src: [...(0, Pg.s)(mm).src],
          pool: 15,
          preload: !1
        }), "sound"),
        Qm = xm.load.bind(xm);
      return xm.load = () => (xm._preload = !0, (0, tg.e)(mm), Qm()), xm
    }

    function Ag(mm, xm, Qm) {
      const am = mm.listener;
      if (am.positionX) Zg(am.positionX, xm, Qm, 0), Zg(am.positionY, xm, Qm, 1), Zg(am.positionZ, xm, Qm, 2), Zg(am.forwardX, xm, Qm, 3), Zg(am.forwardY, xm, Qm, 4), Zg(am.forwardZ, xm, Qm, 5), Zg(am.upX, xm, Qm, 6), Zg(am.upY, xm, Qm, 7), Zg(am.upZ, xm, Qm, 8);
      else {
        let mm = !1;
        for (let am = 0; am < 9; am++) mm ||= xm[am] !== Qm[am];
        mm && (am.setPosition(xm[0], xm[1], xm[2]), am.setOrientation(xm[3], xm[4], xm[5], xm[6], xm[7], xm[8]), Qm.set(xm))
      }
    }

    function Zg(mm, xm, Qm, am) {
      xm[am] !== Qm[am] && (mm.value = xm[am], Qm[am] = xm[am])
    }
    class kg {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(mm) {
        this.pose.set(mm);
        const xm = XX.Howler.ctx;
        return !!xm && (xm !== this.watchedCtx && (this.watchedCtx = xm, this.written.fill(Number.NaN), xm.addEventListener("statechange", (() => {
          "running" === xm.state && Ag(xm, this.pose, this.written)
        }))), "running" === xm.state && Ag(xm, mm, this.written), !0)
      }
      muffle(mm) {
        (0, KX.i)(mm)
      }
      muffleSound(mm, xm, Qm) {
        ! function(mm, xm, Qm) {
          var am;
          const Xm = mm,
            Om = Xm._webAudio ? null === (am = Xm._soundById(xm)) || void 0 === am ? void 0 : am._node : void 0,
            {
              ctx: nm,
              masterGain: gm
            } = XX.howlerOutput;
          if (!Om || !nm || !gm) return;
          const Ym = YX.get(Om);
          if ((null === Ym || void 0 === Ym ? void 0 : Ym.id) === xm && Ym.muffle === Qm) return;
          if (Ym && vX(Om, Ym), null === Qm) return;
          const cm = cX(nm, gm, Qm);
          Om.disconnect(gm), Om.connect(cm);
          const Km = () => {
            const mm = YX.get(Om);
            (null === mm || void 0 === mm ? void 0 : mm.id) === xm && vX(Om, mm)
          };
          YX.set(Om, {
            howl: Xm,
            id: xm,
            muffle: Qm,
            restore: Km,
            input: cm,
            masterGain: gm
          }), Xm.once("stop", Km, xm), Xm.loop(xm) || Xm.once("end", Km, xm)
        }(mm, xm, Qm)
      }
    }
    var og = Qm(4826);
    class Sg {
      constructor(mm) {
        this.screen = mm, this.hidesHud = !1
      }
      show(mm, xm) {
        this.screen.setFade(mm.colour, mm.alpha), this.screen.setLetterbox(!0 === xm.letterbox, mm.alpha < 1), this.setHudHidden(!0 === xm.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(mm) {
        this.hidesHud !== mm && (this.hidesHud = mm, Wa.e.set({
          isUiHiddenByCamera: mm
        }))
      }
    }
    let Tg = null,
      rg = null;

    function dg() {
      return null === Tg && (Tg = document.createElement("div"), Tg.className = "WasmCameraLayer", Tg.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(Tg)), Tg
    }

    function sg() {
      return rg ??= new Sg(new og.e(dg)), rg
    }

    function Gg() {
      var mm;
      null === (mm = rg) || void 0 === mm || mm.clear(), fg(null)
    }

    function fg(mm) {
      Wa.e.get("scriptedCameraFacing") !== mm && Wa.e.set({
        scriptedCameraFacing: mm
      })
    }
    var hg = Qm(10575),
      Ug = Qm(10480),
      Ng = Qm(44454),
      wg = Qm(44782),
      Ig = Qm(6955);
    const Eg = Object.entries(Pm.oc).reduce(((mm, xm) => {
      let [Qm, am] = xm;
      return mm[am] = Qm, mm
    }), []);

    function Bg(mm, xm) {
      var Qm;
      return 0 !== ((null !== (Qm = mm.itemFlags[xm]) && void 0 !== Qm ? Qm : 0) & Pm.Gc.Stackable)
    }
    const pg = /^(0|[1-9][0-9]*)$/,
      lg = {
        displayName: (mm, xm) => (0, Pn.displayNameOf)(xm),
        description: (mm, xm) => (0, Pn.descriptionOf)(xm),
        type: (mm, xm) => (0, Pn.itemTypeOf)(xm),
        clipSize: (mm, xm) => (0, Pn.clipSizeOf)(xm),
        armourReduction: (mm, xm) => (0, Pn.armourReductionOf)(xm),
        dashImpulse: (mm, xm) => (0, Pn.dashImpulseOf)(xm),
        scopeType: (mm, xm) => (0, Pn.scopeTypeOf)(xm),
        stackable: Bg,
        harvestType: (mm, xm) => Eg[mm.blockHarvestTypes[xm]],
        harvestLevel: (mm, xm) => {
          const Qm = mm.blockHarvestLevels[xm];
          return Qm === Pm.Mc ? void 0 : Qm
        },
        harvests: (mm, xm) => {
          var Qm;
          const am = null !== (Qm = mm.itemHarvests[xm]) && void 0 !== Qm ? Qm : 0;
          return 0 !== am ? Eg[am] : void 0 === (0, Pn.harvestsNullLevelOf)(xm) ? void 0 : null
        },
        level: (mm, xm) => {
          var Qm, am;
          const Xm = null !== (Qm = mm.itemLevels[xm]) && void 0 !== Qm ? Qm : Pm.Mc;
          return Xm !== Pm.Mc ? Xm : null !== (am = (0, Pn.harvestsNullLevelOf)(xm)) && void 0 !== am ? am : void 0
        }
      };

    function Mg(mm, xm, Qm) {
      return Wg(new Uint8Array(Math.floor(mm.length / xm)), mm, xm, Qm)
    }

    function ig(mm, xm, Qm) {
      return Wg(new Uint16Array(Math.floor(mm.length / xm)), mm, xm, Qm)
    }

    function Wg(mm, xm, Qm, am) {
      const Xm = new DataView(xm.buffer, xm.byteOffset, xm.byteLength);
      for (let Om = 0; Om < mm.length; Om++) mm[Om] = am(Xm, Om * Qm);
      return mm
    }
    class jg {
      constructor(mm, xm) {
        this.options = xm, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = mm => {
          const xm = this.idOf(mm);
          if (void 0 === xm) throw new Error(`No item is named ${mm}, an item's root`);
          return xm
        };
        const Qm = xm => {
            const Qm = xm();
            return new Uint8Array(mm.memory().buffer, mm.scratch(), Qm).slice()
          },
          am = (new TextDecoder).decode(Qm((() => mm.queries.itemNames()))).split("\n"),
          Xm = Qm((() => mm.queries.blockProps())),
          Om = Qm((() => mm.queries.itemProps()));
        this.props = {
          blockFlags: Mg(Xm, Pm.G.BYTES, Pm.G.flags),
          blockHarvestTypes: Mg(Xm, Pm.G.BYTES, Pm.G.harvestType),
          blockHarvestLevels: Mg(Xm, Pm.G.BYTES, Pm.G.harvestLevel),
          blockAttachedTops: ig(Xm, Pm.G.BYTES, Pm.G.attachedTop),
          itemFlags: Mg(Om, Pm.Kc.BYTES, Pm.Kc.flags),
          itemHarvests: Mg(Om, Pm.Kc.BYTES, Pm.Kc.harvests),
          itemLevels: Mg(Om, Pm.Kc.BYTES, Pm.Kc.level)
        }, (0, Ig.k)(Object.freeze(am)), (0, wg.e)()
      }
      idOf(mm) {
        if ("number" === typeof mm) return void 0 === (0, Ig.f)(mm) ? void 0 : mm;
        const xm = (0, Ig.e)(mm);
        return void 0 === xm && pg.test(mm) ? void 0 === (0, Ig.f)(+mm) ? void 0 : +mm : xm
      }
      getMetaInfo(mm) {
        if (!mm || mm === hg.e) return hg.i;
        const xm = this.idOf(mm);
        if (void 0 === xm) throw new Error(`Item ${mm} not found in registry`);
        return this.metaOf(xm)
      }
      blockRootId(mm) {
        return 0 !== mm && void 0 !== (0, Ig.f)(mm) ? this.metaOf(mm).rootId : mm
      }
      metaOf(mm) {
        return this.metas[mm] ??= (0, Ug.k)((0, Ig.f)(mm), mm, this.rootIdOf, (0, Pn.rootMetaDescOf)(mm))
      }
      getItemId(mm) {
        if (!mm || mm === hg.e) return 0;
        const xm = this.idOf(mm);
        if (void 0 === xm) throw new Error(`Invalid block name. You sent ${mm}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return xm
      }
      getItemName(mm) {
        if (!mm || mm === hg.e) return hg.e;
        const xm = this.idOf(mm);
        if (void 0 === xm) throw new Error(`Item ${mm} not found in registry`);
        return (0, Ig.f)(xm)
      }
      blockNameToBlockId(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (mm === hg.e) return 0;
        let Qm = this.idOf(mm);
        if (void 0 === Qm || !this.isBlockId(Qm)) {
          const xm = mm.indexOf("|"),
            am = xm > 0 ? (0, Ig.e)(mm.slice(0, xm)) : void 0;
          Qm = void 0 !== am && this.isBlockId(am) && (0, Pn.rootMetaDescOf)(am) === mm ? am : void 0
        }
        if (void 0 !== Qm) return Qm;
        if (!xm) throw new Error(`Invalid block name. You sent ${mm}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(mm) {
        return mm > 0 && mm < this.props.blockFlags.length
      }
      nameOfId(mm) {
        return 0 !== mm && (0, Ig.f)(mm) || hg.e
      }
      itemType(mm) {
        const xm = mm ? this.idOf(mm) : void 0;
        if (!xm) return null;
        let Qm = this.types.get(xm);
        return void 0 === Qm && (Qm = Object.freeze({
          id: xm,
          name: (0, Ig.f)(xm),
          meta: this.getMetaInfo(xm),
          stackable: Bg(this.props, xm),
          type: (0, Pn.itemTypeNameOf)(xm),
          clipSize: (0, Pn.clipSizeOf)(xm),
          scopeType: (0, Pn.scopeTypeOf)(xm),
          showsAimingUi: (0, Pn.showsAimingUi)(xm)
        }), this.types.set(xm, Qm)), Qm
      }
      getItemStat(mm, xm) {
        if (Ng.d.has(xm)) {
          const Qm = "minChargeStateToUse" === xm ? this.getMetaInfo(mm).rootName : this.getItemName(mm),
            am = this.options.get((0, Ng.h)(Qm, xm));
          if (null !== am && void 0 !== am) return am
        }
        return this.defaultStat(mm, xm, this.statOf(xm))
      }
      getDisplayName(mm) {
        return this.getItemStat(mm, "displayName")
      }
      getDefaultItemStat(mm, xm) {
        return this.defaultStat(mm, xm, this.statOf(xm))
      }
      statOf(mm) {
        const xm = lg[mm];
        return void 0 === xm && function(mm, xm) {
          throw new Error(`ClientApi.${mm} is not available yet in the wasm client (${xm})`)
        }(`getItemStat("${mm}")`, `a table of the stat: the wasm client answers ${Object.keys(lg).join(", ")}`), xm
      }
      defaultStat(mm, xm, Qm) {
        const am = this.idOf(mm),
          Xm = void 0 === am ? void 0 : Qm(this.props, am);
        return null !== Xm && void 0 !== Xm || "displayName" !== xm ? Xm : this.getItemName(mm)
      }
      getClientOption(mm) {
        return this.options.get(mm)
      }
      getGunStats(mm) {
        return this.getClientOption(`${mm}GunStats`)
      }
      watchClientOption(mm, xm) {
        return this.options.subscribe(mm, xm)
      }
      isSolidBlockId(mm) {
        var xm;
        return 0 !== ((null !== (xm = this.props.blockFlags[mm]) && void 0 !== xm ? xm : 0) & Pm.C.Solid)
      }
      isStackableId(mm) {
        return Bg(this.props, mm)
      }
      isFluidBlockId(mm) {
        var xm;
        return 0 !== ((null !== (xm = this.props.blockFlags[mm]) && void 0 !== xm ? xm : 0) & Pm.C.Fluid)
      }
      canPlaceOverBlockId(mm) {
        var xm;
        return 0 !== ((null !== (xm = this.props.blockFlags[mm]) && void 0 !== xm ? xm : 0) & Pm.C.PlaceOver)
      }
      attachedTopOf(mm) {
        var xm;
        return null !== (xm = this.props.blockAttachedTops[mm]) && void 0 !== xm ? xm : 0
      }
      isDroplessBlockId(mm) {
        return (0, Pn.dropsNothing)(mm)
      }
    }

    function qg(mm, xm) {
      const Qm = new Map;
      return (am, Xm) => {
        const Om = xm.idOf(am),
          nm = void 0 === Om ? null : (am => {
            let Xm = Qm.get(am);
            if (void 0 === Xm) {
              const Om = mm.queries.salvageRecipe(am),
                nm = new DataView(mm.memory().buffer, mm.scratch(), Om),
                gm = [];
              for (let mm = 0; mm + Pm.$d.BYTES <= Om; mm += Pm.$d.BYTES) gm.push(Object.freeze({
                item: xm.nameOfId(Pm.$d.item(nm, mm)),
                amt: Pm.$d.amount(nm, mm)
              }));
              Xm = 0 === gm.length ? null : Object.freeze(gm), Qm.set(am, Xm)
            }
            return Xm
          })(Om);
        if (null === nm || void 0 === Xm) return nm;
        const gm = Xm <= 0 ? 1 : Xm;
        return nm.map((mm => {
          let {
            item: xm,
            amt: Qm
          } = mm;
          return {
            item: xm,
            amt: Qm * gm
          }
        }))
      }
    }
    var zg = Qm(42273),
      Lg = Qm(1588),
      Cg = Qm(39705),
      Rg = Qm(10882),
      Hg = Qm(10867),
      mY = Qm(42624),
      xY = Qm(1186),
      QY = Qm(6662),
      aY = Qm(43273),
      XY = Qm(54647);
    const OY = -1,
      nY = new Uint8Array(0),
      gY = new TextEncoder;

    function YY(mm) {
      if (null === mm) return null;
      const xm = gY.encode(mm);
      return xm.byteLength < Dm.Lc ? xm : xm.subarray(0, Dm.Lc - 1)
    }
    class vY {
      constructor(mm) {
        this.deps = mm, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = OY, this.keyframesSettled = !1, this.reloadFrom = OY
      }
      reloadKeyframes() {
        var mm, xm;
        this.keyframesVersion = OY, this.reloadFrom = null !== (mm = null === (xm = this.view()) || void 0 === xm ? void 0 : xm.version) && void 0 !== mm ? mm : OY
      }
      setPlayback(mm) {
        const xm = 1 === this.deps.core.Q_(mm);
        return xm && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = OY, this.reloadFrom = OY), xm
      }
      async open(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const am = await this.deps.replay.open(mm, xm, Qm);
        return "opening" === am && (this.reloadKeyframes(), this.deps.recorder.prefetch()), am
      }
      follow(mm) {
        this.deps.replay.follow(mm)
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(mm)), xm)
      }
      setSpeed(mm) {
        this.deps.replay.setSpeed(mm)
      }
      setCameraMode(mm) {
        this.deps.replay.setCameraMode(XY.d.indexOf(mm))
      }
      view() {
        var mm;
        const xm = Pm.u.replayViewPtr(this.deps.apiView(), 0);
        if (0 === xm) return this.lastView = null, null;
        const Qm = new DataView(this.deps.buffer(), xm, Pm.Sd.BYTES),
          am = Pm.Sd.version(Qm, 0),
          Xm = this.lastView;
        if (null !== Xm && Xm.version === am) return Xm;
        const Om = Pm.Sd.markIn(Qm, 0),
          nm = {
            version: am,
            state: Pm.Sd.state(Qm, 0),
            cameraMode: null !== (mm = XY.d[Pm.Sd.cameraMode(Qm, 0)]) && void 0 !== mm ? mm : "recording",
            Py: Pm.Sd.Py(Qm, 0),
            totalTicks: Pm.Sd.totalTicks(Qm, 0),
            speed: Pm.Sd.speed(Qm, 0),
            mark: Om === Pm.Pd ? null : {
              inTick: Om,
              outTick: Pm.Sd.markOut(Qm, 0)
            },
            editVersion: Pm.Sd.editVersion(Qm, 0)
          };
        return this.lastView = nm, nm
      }
      keyframes() {
        const mm = this.view();
        if (null === mm) return [];
        mm.version !== this.reloadFrom && (this.reloadFrom = OY);
        const xm = this.reloadFrom === OY && mm.state !== Dm.sd.Cropping && mm.state !== Dm.sd.None,
          Qm = xm ? mm.editVersion : mm.version;
        if (Qm === this.keyframesVersion && xm === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: am
        } = this.deps, Xm = am.W4(), Om = am.DF(), nm = [];
        if (0 !== Om && Xm > 0) {
          const mm = new DataView(this.deps.buffer(), Om, Xm * Dm.vc);
          for (let xm = 0; xm < Xm; xm++) {
            const Qm = xm * Dm.vc,
              am = xm => mm.getFloat64(Qm + xm, !0);
            nm.push({
              Py: mm.getUint32(Qm + Dm.Hc, !0),
              position: [am(Dm.Dc), am(Dm.Dc + 8), am(Dm.Dc + 16)],
              direction: [am(Dm.yc), am(Dm.yc + 8), am(Dm.yc + 16)],
              easing: [am(Dm.Ac), am(Dm.Ac + 8), am(Dm.Ac + 16), am(Dm.Ac + 24)]
            })
          }
        }
        return this.keyframesVersion = Qm, this.keyframesSettled = xm, this.lastKeyframes = nm, nm
      }
      addKeyframe() {
        const mm = this.deps.apiView(),
          xm = [Pm.u.eye(mm, 0, 0), Pm.u.eye(mm, 0, 1), Pm.u.eye(mm, 0, 2)];
        return this.deps.replay.addKeyframe(xm, function(mm, xm) {
          const Qm = Math.cos(xm);
          return [Qm * Math.sin(mm), -Math.sin(xm), Qm * Math.cos(mm)]
        }(Pm.u.heading(mm, 0), Pm.u.pitch(mm, 0)))
      }
      setKeyframe(mm) {
        return this.deps.replay.setKeyframe(mm.Py, Float64Array.from([...mm.position, ...mm.direction, ...mm.easing]))
      }
      moveKeyframe(mm, xm) {
        return this.deps.replay.moveKeyframe(mm, xm)
      }
      deleteKeyframes(mm, xm) {
        return this.deps.replay.deleteKeyframes(mm, xm)
      }
      setMark(mm) {
        var xm, Qm;
        return this.deps.replay.setMark(null !== (xm = null === mm || void 0 === mm ? void 0 : mm.inTick) && void 0 !== xm ? xm : -1, null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.outTick) && void 0 !== Qm ? Qm : -1)
      }
      crop(mm, xm) {
        const Qm = this.deps.replay.crop(mm, xm);
        return Qm && this.reloadKeyframes(), Qm
      }
      save(mm) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(mm)
      }
      recorderControl(mm) {
        this.deps.recorder.control(mm)
      }
      recorderPrefs(mm, xm) {
        this.deps.recorder.prefs(mm, xm)
      }
      recorderOption(mm, xm) {
        const Qm = this.deps.cmd();
        return null !== Qm && (0, Pm.Tf)(Qm, 0, mm, null === xm ? nY : gY.encode(xm))
      }
      recordFlyingText(mm, xm, Qm, am) {
        const Xm = this.deps.cmd(),
          Om = Math.max(0, Math.min(4294967295, Math.round(am)));
        return null !== Xm && (0, Pm.Of)(Xm, 0, xm, Qm, Om, gY.encode(mm))
      }
      recordPlayerKilled(mm, xm, Qm, am) {
        const Xm = this.deps.cmd();
        return null !== Xm && (0, Pm.Wf)(Xm, 0, mm, xm, Math.max(0, Qm), gY.encode(am))
      }
      recordKillfeed(mm, xm, Qm) {
        var am, Xm;
        const Om = this.deps.cmd(),
          nm = function(mm) {
            const xm = mm.reduce(((mm, xm) => {
                var Qm;
                return mm + vn.bc + (null !== (Qm = null === xm || void 0 === xm ? void 0 : xm.byteLength) && void 0 !== Qm ? Qm : 0)
              }), 0),
              Qm = new Uint8Array(xm),
              am = new DataView(Qm.buffer);
            let Xm = 0;
            for (const nm of mm) {
              var Om;
              am.setUint16(Xm, null !== (Om = null === nm || void 0 === nm ? void 0 : nm.byteLength) && void 0 !== Om ? Om : Dm.Lc, !0), Xm += vn.bc, null !== nm && (Qm.set(nm, Xm), Xm += nm.byteLength)
            }
            return Qm
          }([YY(mm.name), YY(mm.colour), YY(xm.name), YY(xm.colour), YY(Qm)]);
        return null !== Om && (0, Pm.Rf)(Om, 0, null !== (am = mm.id) && void 0 !== am ? am : Pm.gd, null !== (Xm = xm.id) && void 0 !== Xm ? Xm : Pm.gd, nm)
      }
      recorderSession(mm, xm) {
        this.deps.recorder.session({
          session: xm,
          lobbyType: mm.lobbyType,
          game: mm.gameNameWithVariation,
          lobby: mm.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.O4()
      }
      filePartDone(mm, xm) {
        this.deps.recorder.filePartDone(mm, xm)
      }
      fileDone(mm) {
        this.deps.recorder.fileDone(mm)
      }
    }
    const cY = -2147483648;
    class KY {
      constructor(mm) {
        var xm;
        this.deps = mm, this.state = un.b, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (xm = mm.now) && void 0 !== xm ? xm : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var mm, xm, Qm;
        return null === (mm = null === (xm = (Qm = this.deps).live) || void 0 === xm ? void 0 : xm.call(Qm)) || void 0 === mm || mm
      }
      activated(mm) {
        var xm, Qm;
        this.live && (this.viewerShown(!0 === (null === (xm = (Qm = this.deps).viewerOpen) || void 0 === xm ? void 0 : xm.call(Qm))), this.deps.client.recorderSession(mm, (0, XY.g)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var mm, xm;
        this.live && (this.state.recording || !0 !== (null === (mm = (xm = this.deps).viewerOpen) || void 0 === mm ? void 0 : mm.call(xm))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(Dm.$c.ToggleRecording)) : this.deps.notify(Hg.d.appCantSave) : this.deps.notify(Hg.d.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(Dm.$c.SaveClip) : this.deps.notify(Hg.d.appCantSave) : this.deps.notify(Hg.d.clippingNotOn)
      }
      viewerShown(mm) {
        this.live && this.deps.client.recorderControl(mm ? Dm.$c.ViewerOpened : Dm.$c.ViewerClosed)
      }
      setPrefs(mm, xm) {
        if (this.live) {
          const Qm = mm && this.deps.canDownload();
          Qm && this.releaseOptions(), this.deps.client.recorderPrefs(Qm, xm)
        }
      }
      setAllOptions(mm) {
        var xm;
        this.live && (null === (xm = this.heldOptions) || void 0 === xm || xm.clear(), mm.forEach(((mm, xm) => {
          this.sendOption(xm, mm)
        })))
      }
      setOption(mm, xm) {
        this.live && (this.heldOptions ? this.heldOptions.set(mm, xm) : this.sendOption(mm, xm))
      }
      releaseOptions() {
        const mm = this.heldOptions;
        if (mm) {
          this.heldOptions = null;
          for (const [xm, Qm] of mm) this.sendOption(xm, Qm)
        }
      }
      sendOption(mm, xm) {
        var Qm;
        this.deps.client.recorderOption(mm, void 0 === xm || null === xm ? null : null !== (Qm = JSON.stringify(xm)) && void 0 !== Qm ? Qm : null)
      }
      recordFlyingText(mm, xm, Qm, am) {
        this.live && this.deps.client.recordFlyingText(mm, xm, Qm, am)
      }
      recordPlayerKilled(mm, xm, Qm, am) {
        this.live && this.deps.client.recordPlayerKilled(mm, xm, Qm, am)
      }
      recordKillfeed(mm, xm, Qm) {
        this.live && this.deps.client.recordKillfeed(mm, xm, Qm)
      }
      Py() {
        let mm = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, mm = {
            ...mm,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const xm = Math.floor((this.now() - this.recordingSince) / 1e3);
          xm !== mm.seconds && (mm = {
            ...mm,
            seconds: xm
          })
        }
        this.set(mm)
      }
      onEvent(mm) {
        var xm, Qm;
        const {
          notify: am
        } = this.deps, Xm = Hg.d;
        switch (mm.what) {
          case Dm._c.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), am(Xm.recordingStarted);
            break;
          case Dm._c.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && am(Xm.recordingStopped), this.saveState(Dm.hd.Recording, "saving");
            break;
          case Dm._c.RecordingDiscarded:
            this.stopRecording(), am(Xm.recordingDiscarded);
            break;
          case Dm._c.RecordingTurnedOff:
            this.stopRecording(), am(Xm.recordingTurnedOff);
            break;
          case Dm._c.LimitReached:
            this.deps.canDownload() && am(Xm.limitReached);
            break;
          case Dm._c.ClipSaved:
            this.saveState(Dm.hd.Clip, "saving");
            break;
          case Dm._c.ClipEmpty:
            am(Xm.clipEmpty);
            break;
          case Dm._c.ClippingNotOn:
            am(Xm.clippingNotOn);
            break;
          case Dm._c.Disallowed:
            am(Xm.disallowed);
            break;
          case Dm._c.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case Dm._c.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case Dm._c.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case Dm._c.SaveBusy:
            null === (xm = (Qm = this.deps).onSaveState) || void 0 === xm || xm.call(Qm, mm.kind, "busy"), am(Xm.saveBusy);
            break;
          case Dm._c.CloseViewerFirst:
            am(Xm.closeViewerFirst)
        }
      }
      fileReady(mm, xm) {
        if (!this.deps.canDownload()) return this.saveState(mm, "failed"), void this.deps.notify(Hg.d.appCantSave);
        this.deps.download(xm), this.saveState(mm, "done"), this.deps.notify(mm === Dm.hd.Clip ? Hg.d.clipSaved : Hg.d.recordingSaved)
      }
      failed(mm) {
        this.saveState(mm, "failed"), this.deps.notify(mm === Dm.hd.Clip ? Hg.d.clipFailed : Hg.d.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(un.b)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(mm, xm) {
        var Qm, am;
        null === (Qm = (am = this.deps).onSaveState) || void 0 === Qm || Qm.call(am, mm, xm)
      }
      set(mm) {
        mm !== this.state && (this.state = mm, this.deps.onState(mm))
      }
    }
    const yY = new TextDecoder;

    function eY(mm, xm, Qm, am) {
      const Xm = [];
      for (let Om = 0; Om < am; Om++) {
        if (xm + vn.bc > Qm) return null;
        const am = mm.getUint16(xm, !0);
        if (xm += vn.bc, am !== Dm.Lc) {
          if (xm + am > Qm) return null;
          Xm.push(yY.decode(new Uint8Array(mm.buffer, mm.byteOffset + xm, am))), xm += am
        } else Xm.push(null)
      }
      return xm === Qm ? Xm : null
    }

    function FY(mm, xm) {
      let Qm = new DataView(new ArrayBuffer(0)),
        am = !0;
      const Xm = {
        replayFailed: (xm, Qm, am) => {
          mm.replayFailed({
            reason: xm,
            code: Qm,
            version: am
          })
        },
        replayOption: (xm, Xm, Om, nm) => {
          const gm = function(mm, xm, Qm, am) {
            switch (xm) {
              case Dm.ld.Cleared:
                return 0 === am ? null : void 0;
              case Dm.ld.Text:
                return yY.decode(new Uint8Array(mm.buffer, mm.byteOffset + Qm, am));
              case Dm.ld.Int:
                return am === Int32Array.BYTES_PER_ELEMENT ? mm.getInt32(Qm, !0) : void 0;
              case Dm.ld.Double:
                return am === Float64Array.BYTES_PER_ELEMENT ? mm.getFloat64(Qm, !0) : void 0;
              default:
                return
            }
          }(Qm, Xm, Om, nm);
          void 0 !== gm ? mm.replayOption({
            key: xm,
            value: gm
          }) : am = !1
        },
        replayUiEvent: (xm, Xm, Om, nm, gm, Ym) => {
          const cm = function(mm, xm, Qm, am, Xm, Om, nm) {
            const gm = Om + nm;
            switch (xm) {
              case Dm.pd.FlyingText: {
                const nm = eY(mm, Om, gm, 1);
                return null !== nm && null !== nm[0] ? {
                  what: xm,
                  pQ: Qm,
                  BQ: am,
                  angle: Xm,
                  contentJson: nm[0]
                } : null
              }
              case Dm.pd.PlayerKilled: {
                const am = eY(mm, Om, gm, 3);
                return am ? {
                  what: xm,
                  killstreak: Qm,
                  dead: am[0],
                  killer: am[1],
                  withItem: am[2]
                } : null
              }
              case Dm.pd.Killfeed: {
                const Qm = eY(mm, Om, gm, 7);
                return Qm ? {
                  what: xm,
                  killerId: Qm[0],
                  killerName: Qm[1],
                  killerColour: Qm[2],
                  victimId: Qm[3],
                  victimName: Qm[4],
                  victimColour: Qm[5],
                  withItem: Qm[6]
                } : null
              }
              default:
                return null
            }
          }(Qm, xm, Xm, Om, nm, gm, Ym);
          null !== cm ? mm.replayUiEvent(cm) : am = !1
        },
        replayFilePart: (Qm, Xm, Om, nm) => {
          const gm = xm();
          Om + nm > gm.byteLength ? am = !1 : mm.filePart(Qm, Xm, new Uint8Array(gm, Om, nm).slice())
        },
        replayFileReady: (xm, Qm, am, Xm) => {
          mm.fileReady({
            save: xm,
            kind: Qm,
            parts: am,
            bytes: Xm
          })
        },
        recorderEvent: (xm, Qm, am) => {
          mm.recorderEvent({
            what: xm,
            kind: Qm,
            save: am
          })
        },
        replayOpened: (xm, am, Xm) => {
          mm.replayOpened(yY.decode(new Uint8Array(Qm.buffer, Qm.byteOffset + am, Xm)))
        }
      };
      return (mm, xm, Om, nm) => !(mm < Dm.cb.ReplayFailed || mm > Dm.cb.RecorderEvent) && (Qm = xm, am = !0, (0, Pm.ve)(mm, xm, Om, nm, Xm) && am)
    }

    function bY(mm) {
      let xm = null;
      const Qm = FY(mm, (() => {
        if (null === xm) throw new Error("a recorder event read outside recorderEventReader's call");
        return xm.buffer
      }));
      return (mm, am) => {
        xm = am;
        try {
          ! function(mm, xm) {
            const Qm = mm.slice(),
              am = new DataView(Qm.buffer);
            for (let Xm = 0; Xm < Qm.byteLength;) {
              if (Xm + Dm.ab > Qm.byteLength) throw new Error(`the recorder module's events end mid-head at ${Xm}`);
              const mm = am.getUint32(Xm, !0),
                Om = 65535 & mm,
                nm = mm >>> 16,
                gm = Xm + Dm.ab;
              if (gm + nm > Qm.byteLength || !xm(Om, am, gm, nm)) throw new Error(`the recorder module wrote a malformed event ${Om} (${nm} bytes) at ${Xm}`);
              Xm = gm + (0, Dm.He)(nm)
            }
          }(mm, Qm)
        } finally {
          xm = null
        }
      }
    }
    class VY {
      constructor(mm, xm) {
        this.acks = mm, this.handlers = xm, this.parts = new Map
      }
      onPart(mm, xm, Qm) {
        let am = this.parts.get(mm);
        am || (am = [], this.parts.set(mm, am)), am[xm] = Qm, this.acks.filePartDone(mm, xm)
      }
      onReady(mm) {
        var xm;
        const Qm = null !== (xm = this.parts.get(mm.save)) && void 0 !== xm ? xm : [];
        this.parts.delete(mm.save);
        const am = function(mm, xm, Qm) {
          if (mm.length !== xm) return null;
          let am = 0;
          for (let nm = 0; nm < xm; nm++) {
            if (void 0 === mm[nm]) return null;
            am += mm[nm].byteLength
          }
          if (am !== Qm) return null;
          if (1 === xm) return mm[0];
          const Xm = new Uint8Array(Qm);
          let Om = 0;
          for (const nm of mm) Xm.set(nm, Om), Om += nm.byteLength;
          return Xm
        }(Qm, mm.parts, mm.bytes);
        this.acks.fileDone(mm.save), null === am ? this.handlers.fileIncomplete(mm.save, mm.kind) : this.handlers.fileReady(mm.save, mm.kind, am)
      }
      onDiscarded(mm) {
        this.parts.delete(mm)
      }
    }

    function DY() {
      return Qm.e(86).then((() => Qm(65713)))
    }
    class uY {
      constructor(mm) {
        var xm;
        this.deps = mm, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: Qm
        } = mm;
        this.recorder = new KY({
          client: Qm,
          live: () => {
            var mm;
            return !0 !== (null === (mm = this.viewer) || void 0 === mm ? void 0 : mm.inPlayback)
          },
          viewerOpen: mm.viewerOpen,
          notify: mm.notify,
          download: xm => {
            var Qm;
            null === (Qm = mm.download) || void 0 === Qm || Qm.call(mm, xm)
          },
          canDownload: null !== (xm = mm.canDownload) && void 0 !== xm ? xm : () => !0,
          onState: mm.onRecorderState,
          onSaveState: mm.onSaveState
        }), this.parts = new VY(Qm, {
          fileReady: (mm, xm, Qm) => {
            var am;
            xm === Dm.hd.Edited ? null === (am = this.viewer) || void 0 === am || am.saveDone(Qm) : this.recorder.fileReady(xm, Qm)
          },
          fileIncomplete: (mm, xm) => {
            this.saveFailed(xm)
          }
        });
        const am = {
          replayFailed: mm => {
            var xm;
            null === (xm = this.viewer) || void 0 === xm || xm.onFailed(mm)
          },
          replayOption: xm => {
            var Qm;
            null === (Qm = mm.onReplayOption) || void 0 === Qm || Qm.call(mm, xm)
          },
          replayUiEvent: xm => {
            var Qm;
            null === (Qm = mm.onReplayUiEvent) || void 0 === Qm || Qm.call(mm, xm)
          },
          filePart: (mm, xm, Qm) => {
            this.parts.onPart(mm, xm, Qm)
          },
          fileReady: mm => {
            this.parts.onReady(mm)
          },
          replayOpened: xm => {
            var Qm;
            null === (Qm = mm.onReplayOpened) || void 0 === Qm || Qm.call(mm, xm)
          },
          recorderEvent: mm => {
            var xm;
            switch (mm.what) {
              case Dm._c.FileDiscarded:
                this.parts.onDiscarded(mm.save);
                break;
              case Dm._c.SaveFailed:
                this.saveFailed(mm.kind);
                break;
              case Dm._c.SaveBusy:
                if (null !== (xm = this.viewer) && void 0 !== xm && xm.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(mm);
                break;
              default:
                this.recorder.onEvent(mm)
            }
          }
        };
        this.sink = function(mm, xm) {
          return {
            onReplayEvent: FY(mm, xm)
          }
        }(am, mm.buffer), this.recorderEvents = bY(am)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var mm;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (mm = this.deps.loadViewer) && void 0 !== mm ? mm : DY)().catch((mm => {
          throw this.viewerChunk = null, mm
        })), this.viewerChunk.then((mm => (this.viewer ??= new mm.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var mm, xm;
            null === (mm = (xm = this.deps).onViewerChange) || void 0 === mm || mm.call(xm)
          }
        }), this.viewer))))
      }
      activated(mm) {
        this.recorder.activated(mm)
      }
      afterFrame(mm) {
        try {
          mm > 0 && this.recorder.Py()
        } finally {
          var xm;
          null === (xm = this.viewer) || void 0 === xm || xm.afterFrame()
        }
      }
      end() {
        var mm;
        null === (mm = this.viewer) || void 0 === mm || mm.end()
      }
      saveFailed(mm) {
        var xm;
        mm === Dm.hd.Edited ? null === (xm = this.viewer) || void 0 === xm || xm.saveFailed(!1) : this.recorder.failed(mm)
      }
    }
    var PY = Qm(44409),
      tY = Qm(44428),
      JY = Qm(8541),
      AY = Qm(44610);
    class ZY {
      constructor(mm) {
        this.deps = mm, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(mm, xm) {
        if (!this.deps.live() || 0 === mm && 0 === xm) return;
        const Qm = (0, TQ.l)(0, performance.now()),
          am = this.deps.dragScale();
        (0, AY.h)((() => {
          (0, TQ.q)(Dm.Cb.MouseDown, 0, 0, 0, Qm), (0, TQ.q)(Dm.Cb.MouseMove, 0, mm * am, xm * am, 0), (0, TQ.q)(Dm.Cb.MouseUp, 0, 0, 0, Qm)
        }))
      }
      move(mm) {
        var xm, Qm;
        this.analogue[0] = null !== (xm = null === mm || void 0 === mm ? void 0 : mm.x) && void 0 !== xm ? xm : 0, this.analogue[1] = null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.y) && void 0 !== Qm ? Qm : 0, this.send()
      }
      holdVertical(mm, xm) {
        const Qm = "freeCamUp" === mm ? Pm.$b.Up : Pm.$b.Down;
        this.keys = xm ? this.keys | Qm : this.keys & ~Qm, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const mm = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== mm && !(0, Pm.Oe)(mm, 0, this.analogue, this.keys)
      }
    }
    var kY = Qm(7196),
      oY = Qm(1131),
      SY = Qm(89),
      TY = Qm(13756),
      rY = Qm(39644),
      dY = Qm(13691),
      sY = Qm(6571);

    function GY() {
      const mm = Wa.e.get("clientEscMenuOptions"),
        xm = (0, oY.t)(mm);
      return {
        mouse: (0, SY.isMobile)() ? xm : mm.mouseSensitivity,
        touch: xm,
        fovPercent: (0, oY.p)(mm)
      }
    }

    function fY() {
      const mm = (0, TY.c)(),
        xm = GY().mouse;
      return xm > 0 ? mm / xm : 1
    }

    function hY(mm) {
      const xm = () => {
        mm.setSoundPrefs(Wa.e.get("soundVolume"), Wa.e.get("soundOnFromAd"))
      };
      let Qm = null;
      const am = () => {
        const {
          showFog: xm,
          enableLighting: am,
          fogChunkDistance: Xm,
          chunkFadeIn: Om
        } = Wa.e.get("clientEscMenuOptions"), nm = {
          showFog: xm,
          lighting: am,
          fogChunks: Xm,
          chunkFade: Om,
          cellLight: (0, kY.k)("cellLight") ? (0, kY.k)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        Qm && (0, Dm.oe)(Qm) === (0, Dm.oe)(nm) && Qm.fogChunks === Xm || (Qm = nm, mm.setEnvPrefs(Qm))
      };
      let Xm = null;
      const Om = () => {
        const xm = function() {
          const mm = Wa.e.get("clientEscMenuOptions");
          return {
            nametagsHidden: Wa.e.get("areNametagsHidden"),
            crouchToggle: mm.crouchIsToggle,
            bhopDisabled: mm.disableBunnyHopping,
            disableBobbing: mm.disableBobbing,
            ezTowering: mm.ezTowering,
            ezBridging: mm.ezBridging,
            showChunkBorders: mm.showChunkBorders,
            touchWalk: !(0, dY.g)(),
            edgeGuard: mm.touchEdgeGuard,
            nametagCutDistance: (0, rY.d)(),
            plainOthers: (0, sY.l)()
          }
        }();
        (0, nm.Xc)(Xm, xm) || (Xm = xm, mm.setUiPrefs(xm))
      };
      let gm = null;
      const cm = () => {
        const xm = GY();
        (0, nm.Xc)(gm, xm) || (gm = xm, mm.setLookPrefs(xm))
      };
      xm(), am(), Om(), cm();
      const Km = [(0, Ym.n)("appManagerUpdated|soundVolume", xm), (0, Ym.n)("appManagerUpdated|soundOnFromAd", xm), (0, Ym.n)("appManagerUpdated|clientEscMenuOptions", (() => {
        am(), Om(), cm()
      })), (0, Ym.n)(dY.d, Om), (0, Ym.n)("appManagerUpdated|enabledDebugFeatures", am), (0, Ym.n)("appManagerUpdated|areNametagsHidden", Om), (0, Ym.n)("appManagerUpdated|showDistantNametags", Om), (0, oY.v)(cm)];
      return () => {
        for (const mm of Km) mm()
      }
    }
    var UY = Qm(44579),
      NY = Qm(44584);
    var wY = (0, NY.b)("lend"),
      IY = (0, NY.b)("starting"),
      EY = (0, NY.b)("generation"),
      BY = (0, NY.b)("end");
    class pY {
      constructor(mm) {
        this.deps = mm, Object.defineProperty(this, BY, {
          value: lY
        }), Object.defineProperty(this, wY, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, IY, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, EY, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, UY.b)(this, wY)[wY] || (0, UY.b)(this, IY)[IY]
      }
      async start(mm) {
        if (this.active) return "busy";
        const xm = (0, UY.b)(this, EY)[EY];
        (0, UY.b)(this, IY)[IY] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, UY.b)(this, IY)[IY] = !1
        }
        if (xm !== (0, UY.b)(this, EY)[EY]) return "refused";
        const Qm = this.deps.beginSave();
        if (!Qm) return "refused";
        const am = Number(BigInt.asUintN(32, mm)),
          Xm = Number(BigInt.asUintN(32, mm >> 32n));
        let Om = "refused";
        return this.deps.recorderCall(((mm, xm) => {
          const nm = Qm.editState,
            gm = mm.stage(nm.length);
          0 !== gm ? (new Uint8Array(xm.buffer, gm, nm.length).set(nm), mm.Tmm(Qm.headLen, am, Xm) && (Om = "sealing")) : Om = "tooLarge"
        }), !0), "sealing" !== Om ? (Qm.end(), Om) : ((0, UY.b)(this, wY)[wY] = Qm, "sealing")
      }
      beforeRecorderStep() {
        const mm = (0, UY.b)(this, wY)[wY];
        if (!mm) return null;
        let xm = -1,
          Qm = 0;
        if (!this.deps.recorderCall((mm => {
            xm = mm.rmm(), xm > 0 && (Qm = mm.dmm())
          }))) return (0, UY.b)(this, BY)[BY](mm, "stopped");
        if (xm < 0) return (0, UY.b)(this, BY)[BY](mm, "read");
        if (0 === xm) return null;
        const am = mm.head(Qm, xm);
        let Xm = !1;
        if (am && this.deps.recorderCall(((mm, Qm) => {
            const Om = mm.stage(xm);
            0 !== Om && (new Uint8Array(Qm.buffer, Om, xm).set(am), Xm = !0)
          }), !0), Xm) return null;
        const Om = mm.givenUp();
        this.deps.recorderCall((mm => {
          mm.Gmm()
        }));
        const nm = (0, UY.b)(this, BY)[BY](mm, Om ? "givenUp" : "stopped");
        return Om && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), nm
      }
      stop() {
        (0, UY.b)(this, EY)[EY]++;
        const mm = (0, UY.b)(this, wY)[wY];
        mm && (this.deps.recorderCall((mm => {
          mm.Gmm()
        })), (0, UY.b)(this, BY)[BY](mm, "stopped"))
      }
    }

    function lY(mm, xm) {
      return (0, UY.b)(this, wY)[wY] = null, mm.end(), xm
    }

    function MY(mm, xm) {
      const Qm = new Uint8Array(4),
        am = new DataView(Qm.buffer);
      return am.setUint8(0, mm ? 1 : 0), am.setUint16(2, Math.max(0, Math.min(65535, Math.round(xm))), !0), Qm
    }

    function iY(mm, xm) {
      return mm > function(mm) {
        return 16777216 + 314572.8 * Math.max(0, mm)
      }(xm) + 33554432
    }
    let WY = null;

    function jY(mm) {
      return WY ??= async function(mm) {
        const xm = mm.loadInFlight();
        xm && await xm.catch((() => {}));
        if (mm.trapped()) return "trapped";
        if (mm.busy() || !iY(mm.memoryBytes(), mm.clipSeconds())) return "RK";
        mm.unload();
        let Qm = !1;
        try {
          Qm = await mm.load()
        } catch {
          Qm = !1
        }
        if (!Qm) return mm.trapped() ? "trapped" : mm.UF() ? "UF" : "failed";
        return "recycled"
      }(mm).finally((() => {
        WY = null
      })), WY
    }
    const qY = "Replay recording couldn't load, so try again.",
      zY = "Replay recording stopped working, so reload the page to record replays again.",
      LY = new Set([Dm.$c.ToggleRecording, Dm.$c.SaveClip]);
    let CY = 0;
    const RY = new WeakSet;
    var HY = (0, NY.b)("bindings"),
      mv = (0, NY.b)("module"),
      xv = (0, NY.b)("memory"),
      Qv = (0, NY.b)("trapped"),
      av = (0, NY.b)("busyAtStep"),
      Xv = (0, NY.b)("UF"),
      Ov = (0, NY.b)("recycleDue"),
      nv = (0, NY.b)("loading"),
      gv = (0, NY.b)("generation"),
      Yv = (0, NY.b)("viewDrawn"),
      vv = (0, NY.b)("refusedByGame"),
      cv = (0, NY.b)("loadedAhead"),
      Kv = (0, NY.b)("clip"),
      yv = (0, NY.b)("session"),
      ev = (0, NY.b)("control"),
      Fv = (0, NY.b)("deferred"),
      bv = (0, NY.b)("coreU8"),
      Vv = (0, NY.b)("coreU32"),
      Dv = (0, NY.b)("moduleU8"),
      uv = (0, NY.b)("edited"),
      Pv = (0, NY.b)("sendSession"),
      tv = (0, NY.b)("checkNotInEvents"),
      Jv = (0, NY.b)("clipping"),
      Av = (0, NY.b)("busy"),
      Zv = (0, NY.b)("useHeldClipping"),
      kv = (0, NY.b)("loadAhead"),
      ov = (0, NY.b)("reportLoad"),
      Sv = (0, NY.b)("unloadOvertaken"),
      Tv = (0, NY.b)("dropLoadAhead"),
      rv = (0, NY.b)("use"),
      dv = (0, NY.b)("ensureLoaded"),
      sv = (0, NY.b)("loadOnce"),
      Gv = (0, NY.b)("recycleAfterStep"),
      fv = (0, NY.b)("settleRecycle"),
      hv = (0, NY.b)("load"),
      Uv = (0, NY.b)("attach"),
      Nv = (0, NY.b)("resendHeld"),
      wv = (0, NY.b)("recycle"),
      Iv = (0, NY.b)("send"),
      Ev = (0, NY.b)("unload"),
      Bv = (0, NY.b)("moduleGone"),
      pv = (0, NY.b)("dropModule"),
      lv = (0, NY.b)("coreBytes"),
      Mv = (0, NY.b)("coreWords"),
      iv = (0, NY.b)("moduleBytes"),
      Wv = (0, NY.b)("loadFailed"),
      jv = (0, NY.b)("call"),
      qv = (0, NY.b)("guard"),
      zv = (0, NY.b)("trapOn");
    class Lv {
      constructor(mm) {
        this.deps = mm, Object.defineProperty(this, zv, {
          value: oc
        }), Object.defineProperty(this, qv, {
          value: kc
        }), Object.defineProperty(this, jv, {
          value: Zc
        }), Object.defineProperty(this, Wv, {
          value: Ac
        }), Object.defineProperty(this, iv, {
          value: Jc
        }), Object.defineProperty(this, Mv, {
          value: tc
        }), Object.defineProperty(this, lv, {
          value: Pc
        }), Object.defineProperty(this, pv, {
          value: uc
        }), Object.defineProperty(this, Bv, {
          value: Dc
        }), Object.defineProperty(this, Ev, {
          value: Vc
        }), Object.defineProperty(this, Iv, {
          value: bc
        }), Object.defineProperty(this, wv, {
          value: Fc
        }), Object.defineProperty(this, Nv, {
          value: ec
        }), Object.defineProperty(this, Uv, {
          value: yc
        }), Object.defineProperty(this, hv, {
          value: Kc
        }), Object.defineProperty(this, fv, {
          value: cc
        }), Object.defineProperty(this, Gv, {
          value: vc
        }), Object.defineProperty(this, sv, {
          value: Yc
        }), Object.defineProperty(this, dv, {
          value: gc
        }), Object.defineProperty(this, rv, {
          value: nc
        }), Object.defineProperty(this, Tv, {
          value: Oc
        }), Object.defineProperty(this, Sv, {
          value: Xc
        }), Object.defineProperty(this, ov, {
          value: ac
        }), Object.defineProperty(this, kv, {
          value: Qc
        }), Object.defineProperty(this, Zv, {
          value: xc
        }), Object.defineProperty(this, Av, {
          value: mc
        }), Object.defineProperty(this, Jv, {
          value: Hv
        }), Object.defineProperty(this, tv, {
          value: Rv
        }), Object.defineProperty(this, Pv, {
          value: Cv
        }), Object.defineProperty(this, HY, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, mv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, xv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Qv, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, av, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Xv, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Ov, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, nv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, gv, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Yv, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, vv, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, cv, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Kv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, yv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ev, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Fv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, bv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Vv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Dv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, uv, {
          writable: !0,
          value: void 0
        }), (0, UY.b)(this, uv)[uv] = new pY({
          ensureLoaded: () => (0, UY.b)(this, dv)[dv]("edited"),
          recorderCall: (mm, xm) => {
            xm && (0, UY.b)(this, tv)[tv]("an edited save's stage");
            const Qm = (0, UY.b)(this, jv)[jv](((xm, Qm) => (mm(xm, Qm), !0)));
            return null !== Qm && void 0 !== Qm && Qm
          },
          beginSave: mm.beginSave,
          givenUp: mm.givenUp
        })
      }
      get active() {
        return null !== (0, UY.b)(this, mv)[mv]
      }
      get trapped() {
        return (0, UY.b)(this, Qv)[Qv]
      }
      get busy() {
        return (0, UY.b)(this, av)[av]
      }
      get loading() {
        return null !== (0, UY.b)(this, nv)[nv]
      }
      prefetch() {
        (0, UY.b)(this, Xv)[Xv] || (0, UY.b)(this, Qv)[Qv] || (0, UY.b)(this, mv)[mv] || (0, UY.b)(this, nv)[nv] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, UY.b)(this, Yv)[Yv] = !0, (0, UY.b)(this, Zv)[Zv]("clip")
      }
      gateOpened() {
        (0, UY.b)(this, vv)[vv] && (0, UY.b)(this, Zv)[Zv]("gate")
      }
      gateClosed() {
        (0, UY.b)(this, Tv)[Tv]()
      }
      prefs(mm, xm) {
        (0, UY.b)(this, Kv)[Kv] = {
          on: mm,
          seconds: xm
        }, (0, UY.b)(this, Iv)[Iv](Dm.Zc.Prefs, MY(mm, xm)), mm || (0, UY.b)(this, Tv)[Tv](), (0, UY.b)(this, Zv)[Zv]("clip")
      }
      control(mm) {
        const xm = function(mm) {
          return new Uint8Array([mm, 0, 0, 0])
        }(mm);
        if (LY.has(mm)) {
          if (!(0, UY.b)(this, Qv)[Qv]) return (0, UY.b)(this, mv)[mv] ? void(0, UY.b)(this, Iv)[Iv](Dm.Zc.Control, xm) : ((0, UY.b)(this, ev)[ev] = xm, void(0, UY.b)(this, rv)[rv]("press"));
          this.deps.failed(zY)
        } else(0, UY.b)(this, Xv)[Xv] || this.deps.coreCommand(Dm.Zc.Control, xm)
      }
      session(mm) {
        (0, UY.b)(this, yv)[yv] = mm, (0, UY.b)(this, Pv)[Pv](mm)
      }
      filePartDone(mm, xm) {
        (0, UY.b)(this, Iv)[Iv](Dm.Zc.FilePartDone, function(mm, xm) {
          const Qm = new Uint8Array(8),
            am = new DataView(Qm.buffer);
          return am.setUint32(0, mm, !0), am.setUint32(4, xm, !0), Qm
        }(mm, xm))
      }
      fileDone(mm) {
        return (0, UY.b)(this, Iv)[Iv](Dm.Zc.FileDone, function(mm) {
          const xm = new Uint8Array(4);
          return new DataView(xm.buffer).setUint32(0, mm, !0), xm
        }(mm)), (0, UY.b)(this, Gv)[Gv]()
      }
      saveEdited(mm) {
        return (0, UY.b)(this, tv)[tv]("saveEdited"), (0, UY.b)(this, uv)[uv].start(mm)
      }
      afterFrame() {
        if (!(0, UY.b)(this, mv)[mv]) return;
        "read" === (0, UY.b)(this, uv)[uv].beforeRecorderStep() && (0, UY.b)(this, Gv)[Gv]();
        const mm = (0, UY.b)(this, Ov)[Ov];
        (0, UY.b)(this, Ov)[Ov] = null;
        const xm = (0, UY.b)(this, mv)[mv],
          Qm = (0, UY.b)(this, xv)[xv];
        if (!xm || !Qm) return void(null === mm || void 0 === mm || mm.resolve((0, UY.b)(this, Qv)[Qv] ? "trapped" : "RK"));
        const {
          core: am
        } = this.deps, Xm = am.RH(2);
        let Om, nm, gm, Ym, cm = 0,
          Km = 0;
        if (0 !== Xm) {
          var ym, em;
          const mm = (0, UY.b)(this, Mv)[Mv]();
          cm = null !== (ym = mm[Xm >>> 2]) && void 0 !== ym ? ym : 0, Km = null !== (em = mm[1 + (Xm >>> 2)]) && void 0 !== em ? em : 0
        }
        try {
          if (Km > 0) {
            const mm = xm.feed(Km);
            0 !== mm && (0, UY.b)(this, iv)[iv](Qm).set((0, UY.b)(this, lv)[lv]().subarray(cm, cm + Km), mm)
          }
          Om = xm.step(), nm = xm.Nmm(), gm = xm.wmm(), Ym = xm.Imm()
        } catch (bm) {
          if (!(0, UY.b)(this, zv)[zv](bm)) throw null === mm || void 0 === mm || mm.resolve("RK"), bm;
          return void(null === mm || void 0 === mm || mm.resolve("trapped"))
        }
        if (Om > 0) {
          const mm = am.WH(2, Om);
          0 !== mm && (0, UY.b)(this, lv)[lv]().set((0, UY.b)(this, iv)[iv](Qm).subarray(nm, nm + Om), mm)
        }
        if (gm > 0) {
          (0, UY.b)(this, Fv)[Fv] = [];
          try {
            this.deps.events(new Uint8Array(Qm.buffer, Ym, gm), Qm)
          } catch (bm) {
            throw null === mm || void 0 === mm || mm.resolve("RK"), bm
          } finally {
            const mm = (0, UY.b)(this, Fv)[Fv];
            (0, UY.b)(this, Fv)[Fv] = null;
            for (const [xm, Qm] of mm)(0, UY.b)(this, Iv)[Iv](xm, Qm)
          }
        }
        const Fm = (0, UY.b)(this, Av)[Av]();
        if (!(0, UY.b)(this, Jv)[Jv]() && !Fm) return (0, UY.b)(this, Ev)[Ev](), void(null === mm || void 0 === mm || mm.resolve("RK"));
        Fm !== (0, UY.b)(this, av)[av] && null !== (0, UY.b)(this, mv)[mv] && ((0, UY.b)(this, av)[av] = Fm, this.deps.busyOrModuleChanged()), null === mm || void 0 === mm || mm.resolve((0, UY.b)(this, wv)[wv]())
      }
      dispose() {
        (0, UY.b)(this, Xv)[Xv] = !0, (0, UY.b)(this, Ev)[Ev]()
      }
    }

    function Cv(mm) {
      (0, UY.b)(this, Iv)[Iv](Dm.Zc.Session, function(mm) {
        const xm = new TextEncoder,
          Qm = xm.encode(mm.game).subarray(0, 65535),
          am = xm.encode(mm.lobby).subarray(0, 65535),
          Xm = new Uint8Array(22 + Qm.length + 2 + am.length),
          Om = new DataView(Xm.buffer);
        Om.setFloat64(0, mm.unixMs, !0), Om.setBigUint64(8, BigInt.asUintN(64, mm.session), !0), Om.setUint8(16, mm.lobbyType);
        let nm = 20;
        for (const gm of [Qm, am]) Om.setUint16(nm, gm.length, !0), Xm.set(gm, nm + 2), nm += 2 + gm.length;
        return Xm
      }({
        ...mm,
        unixMs: this.deps.unixNow()
      }))
    }

    function Rv(mm) {
      false
    }

    function Hv() {
      var mm, xm;
      return null !== (mm = null === (xm = (0, UY.b)(this, Kv)[Kv]) || void 0 === xm ? void 0 : xm.on) && void 0 !== mm && mm
    }

    function mc() {
      const mm = (0, UY.b)(this, mv)[mv];
      let xm = !0;
      if (mm) try {
        xm = mm.busy()
      } catch (Qm) {
        if (!(0, UY.b)(this, zv)[zv](Qm)) throw Qm
      }
      return xm || (0, UY.b)(this, uv)[uv].active
    }

    function xc(mm) {
      (0, UY.b)(this, Jv)[Jv]() && ((0, UY.b)(this, Yv)[Yv] ? (0, UY.b)(this, rv)[rv](mm) : (0, UY.b)(this, kv)[kv]())
    }

    function Qc() {
      if ((0, UY.b)(this, cv)[cv] || (0, UY.b)(this, Xv)[Xv] || (0, UY.b)(this, Qv)[Qv] || (0, UY.b)(this, mv)[mv] || (0, UY.b)(this, nv)[nv] || !this.deps.loadsAhead()) return;
      (0, UY.b)(this, cv)[cv] = !0;
      const mm = (0, UY.b)(this, gv)[gv],
        xm = ++CY,
        Qm = performance.now();
      this.deps.load().then((am => {
        (0, UY.b)(this, ov)[ov](am, "clip", "loading", Qm), mm !== (0, UY.b)(this, gv)[gv] && (0, UY.b)(this, Sv)[Sv](xm)
      }), (mm => {
        console.warn("[bloxd-wasm-client] the recorder module didn't load ahead of the first view, so the first view loads it:", mm)
      }))
    }

    function ac(mm, xm, Qm, am) {
      try {
        const Xm = mm.fmm();
        if ("object" !== typeof Xm || null === Xm || RY.has(Xm)) return;
        RY.add(Xm), this.deps.loaded(xm, Qm, performance.now() - am)
      } catch (Xm) {
        console.warn("[bloxd-wasm-client] recorder_load wasn't reported:", Xm)
      }
    }

    function Xc(mm) {
      mm === CY && this.deps.unload()
    }

    function Oc() {
      !(0, UY.b)(this, cv)[cv] || (0, UY.b)(this, mv)[mv] || (0, UY.b)(this, nv)[nv] || (0, UY.b)(this, Ev)[Ev]()
    }
    async function nc(mm) {
      if (!(0, UY.b)(this, Xv)[Xv]) return this.deps.allowed() ? void await (0, UY.b)(this, dv)[dv](mm) : ((0, UY.b)(this, ev)[ev] = null, void((0, UY.b)(this, vv)[vv] = !0));
      (0, UY.b)(this, ev)[ev] = null
    }

    function gc(mm) {
      return (0, UY.b)(this, Qv)[Qv] || (0, UY.b)(this, Xv)[Xv] ? Promise.resolve(!1) : (0, UY.b)(this, mv)[mv] ? Promise.resolve(!0) : ((0, UY.b)(this, vv)[vv] = !1, (0, UY.b)(this, nv)[nv] ??= (0, UY.b)(this, sv)[sv](mm), (0, UY.b)(this, nv)[nv])
    }
    async function Yc(mm) {
      let xm = !1;
      try {
        return xm = await (0, UY.b)(this, hv)[hv](mm), xm
      } finally {
        xm || ((0, UY.b)(this, ev)[ev] = null), (0, UY.b)(this, nv)[nv] = null
      }
    }

    function vc() {
      if (!(0, UY.b)(this, mv)[mv]) return Promise.resolve((0, UY.b)(this, Qv)[Qv] ? "trapped" : "RK");
      if (!(0, UY.b)(this, Ov)[Ov]) {
        let mm = () => {};
        const xm = new Promise((xm => {
          mm = xm
        }));
        (0, UY.b)(this, Ov)[Ov] = {
          promise: xm,
          resolve: mm
        }
      }
      return (0, UY.b)(this, Ov)[Ov].promise
    }

    function cc(mm) {
      const xm = (0, UY.b)(this, Ov)[Ov];
      (0, UY.b)(this, Ov)[Ov] = null, null === xm || void 0 === xm || xm.resolve(mm)
    }
    async function Kc(mm) {
      let xm = (0, UY.b)(this, HY)[HY];
      if (!xm) {
        const Qm = (0, UY.b)(this, gv)[gv],
          Xm = ++CY,
          Om = (0, UY.b)(this, Yv)[Yv] ? "in_game" : "loading",
          nm = performance.now();
        try {
          xm = await this.deps.load()
        } catch (am) {
          return Qm === (0, UY.b)(this, gv)[gv] && await (0, UY.b)(this, Wv)[Wv](am), !1
        }
        if ((0, UY.b)(this, ov)[ov](xm, mm, Om, nm), Qm !== (0, UY.b)(this, gv)[gv]) return (0, UY.b)(this, Sv)[Sv](Xm), !1;
        const gm = xm,
          Ym = (0, UY.b)(this, qv)[qv]((() => gm.K9()));
        if (void 0 === Ym) return !1;
        const cm = this.deps.core.G9();
        if (Ym !== cm) return await (0, UY.b)(this, Wv)[Wv](new Error(`recorder port version ${Ym}, the core's ${cm}`)), !1;
        (0, UY.b)(this, HY)[HY] = xm
      }
      const Qm = xm;
      try {
        if (!(0, UY.b)(this, qv)[qv]((() => ((0, UY.b)(this, mv)[mv] = new Qm.Umm, (0, UY.b)(this, xv)[xv] = Qm.fmm(), !0)))) return !1;
        (0, UY.b)(this, Nv)[Nv]();
        const mm = (0, UY.b)(this, ev)[ev];
        return (0, UY.b)(this, ev)[ev] = null, mm && (0, UY.b)(this, Iv)[Iv](Dm.Zc.Control, mm), (0, UY.b)(this, Uv)[Uv]()
      } catch (am) {
        return (0, UY.b)(this, Ev)[Ev](), await (0, UY.b)(this, Wv)[Wv](am), !1
      }
    }

    function yc() {
      return this.deps.core.jH(0), 1 === this.deps.core.jH(1) || ((0, UY.b)(this, Ev)[Ev](), this.deps.failed(qY), !1)
    }

    function ec() {
      (0, UY.b)(this, Kv)[Kv] && (0, UY.b)(this, Iv)[Iv](Dm.Zc.Prefs, MY((0, UY.b)(this, Kv)[Kv].on, (0, UY.b)(this, Kv)[Kv].seconds)), (0, UY.b)(this, yv)[yv] && (0, UY.b)(this, Pv)[Pv]((0, UY.b)(this, yv)[yv])
    }

    function Fc() {
      return jY({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var mm, xm;
          return null !== (mm = null === (xm = (0, UY.b)(this, Kv)[Kv]) || void 0 === xm ? void 0 : xm.seconds) && void 0 !== mm ? mm : 0
        },
        trapped: () => (0, UY.b)(this, Qv)[Qv],
        busy: () => (0, UY.b)(this, Av)[Av](),
        loadInFlight: () => (0, UY.b)(this, nv)[nv],
        UF: () => (0, UY.b)(this, Xv)[Xv],
        unload: () => {
          (0, UY.b)(this, Ev)[Ev]()
        },
        load: () => (0, UY.b)(this, dv)[dv]("recycle")
      })
    }

    function bc(mm, xm) {
      (0, UY.b)(this, Fv)[Fv] ? (0, UY.b)(this, Fv)[Fv].push([mm, xm]): (0, UY.b)(this, jv)[jv](((Qm, am) => {
        const Xm = Qm.hmm(xm.length);
        0 !== Xm && (new Uint8Array(am.buffer, Xm, xm.length).set(xm), Qm.command(mm, xm.length))
      }))
    }

    function Vc() {
      (0, UY.b)(this, gv)[gv]++, (0, UY.b)(this, cv)[cv] = !1, (0, UY.b)(this, fv)[fv]("RK"), (0, UY.b)(this, uv)[uv].stop(), this.deps.core.jH(0), (0, UY.b)(this, pv)[pv](), (0, UY.b)(this, Qv)[Qv] || ((0, UY.b)(this, HY)[HY] = null, this.deps.unload()), (0, UY.b)(this, Bv)[Bv]()
    }

    function Dc() {
      (0, UY.b)(this, av)[av] = !1, this.deps.busyOrModuleChanged()
    }

    function uc() {
      (0, UY.b)(this, jv)[jv]((mm => {
        mm.free()
      })), (0, UY.b)(this, mv)[mv] = null, (0, UY.b)(this, xv)[xv] = null, (0, UY.b)(this, Dv)[Dv] = null
    }

    function Pc() {
      var mm;
      const xm = this.deps.coreBuffer();
      return (null === (mm = (0, UY.b)(this, bv)[bv]) || void 0 === mm ? void 0 : mm.buffer) !== xm && ((0, UY.b)(this, bv)[bv] = new Uint8Array(xm)), (0, UY.b)(this, bv)[bv]
    }

    function tc() {
      var mm;
      const xm = this.deps.coreBuffer();
      return (null === (mm = (0, UY.b)(this, Vv)[Vv]) || void 0 === mm ? void 0 : mm.buffer) !== xm && ((0, UY.b)(this, Vv)[Vv] = new Uint32Array(xm, 0, xm.byteLength >>> 2)), (0, UY.b)(this, Vv)[Vv]
    }

    function Jc(mm) {
      var xm;
      const Qm = mm.buffer;
      return (null === (xm = (0, UY.b)(this, Dv)[Dv]) || void 0 === xm ? void 0 : xm.buffer) !== Qm && ((0, UY.b)(this, Dv)[Dv] = new Uint8Array(Qm)), (0, UY.b)(this, Dv)[Dv]
    }
    async function Ac(mm) {
      await this.deps.staleOr(mm, (() => {
        this.deps.failed(qY)
      }))
    }

    function Zc(mm) {
      const xm = (0, UY.b)(this, mv)[mv],
        Qm = (0, UY.b)(this, xv)[xv];
      if (xm && Qm) return (0, UY.b)(this, qv)[qv]((() => mm(xm, Qm)))
    }

    function kc(mm) {
      if (!(0, UY.b)(this, Qv)[Qv]) try {
        return mm()
      } catch (xm) {
        if (!(0, UY.b)(this, zv)[zv](xm)) throw xm;
        return
      }
    }

    function oc(mm) {
      return mm instanceof WebAssembly.RuntimeError && ((0, UY.b)(this, Qv)[Qv] = !0, (0, UY.b)(this, mv)[mv] = null, (0, UY.b)(this, xv)[xv] = null, (0, UY.b)(this, Dv)[Dv] = null, (0, UY.b)(this, HY)[HY] = null, (0, UY.b)(this, ev)[ev] = null, (0, UY.b)(this, Bv)[Bv](), (0, UY.b)(this, fv)[fv]("trapped"), this.deps.core.jH(0), (0, UY.b)(this, uv)[uv].stop(), this.deps.crash(this.deps.markTrapped(mm)), this.deps.failed(zY), !0)
    }
    var Sc = Qm(54650);
    const Tc = new Map([
      ["skyblock", () => Qm.e(70).then((() => Qm(65804)))]
    ]);

    function rc(mm) {
      const xm = Tc.get(mm);
      return xm ? xm().then((() => {
        const xm = (0, Sc.c)(mm);
        if (!xm) throw new Error(`${mm}'s replay hook module registered no hook`);
        return xm
      })) : null
    }
    class dc {
      constructor(mm) {
        this.deps = mm, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(mm) {
        if (this.pending.clear(), mm === this.game && null !== this.hook) return void(this.all = !0);
        const xm = ++this.generation;
        this.game = mm, this.hook = null, this.all = !1;
        const Qm = this.deps.loadHook(mm);
        null === Qm || void 0 === Qm || Qm.then((mm => {
          xm === this.generation && (this.hook = mm, this.all = !0)
        }), (mm => {
          xm === this.generation && this.deps.onError(mm)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(mm) {
        null === this.hook || this.all || this.pending.set(mm, !0)
      }
      entityInfoChanged(mm) {
        null === this.hook || this.all || this.pending.has(mm) || this.pending.set(mm, !1)
      }
      flush(mm) {
        const {
          hook: xm
        } = this;
        if (null === xm || !mm || !this.all && 0 === this.pending.size) return;
        const Qm = this.deps.cmd();
        if (null === Qm) return;
        const {
          api: am
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: mm,
            count: xm
          } = xn(am, this.ids);
          this.ids = mm;
          for (let Qm = 0; Qm < xm; Qm++) this.pending.set(mm[Qm], !0)
        }
        const Xm = this.ids = Qn(this.ids, this.pending.size);
        let Om = 0;
        for (const cm of this.pending.keys()) Xm[Om++] = cm;
        const nm = [],
          gm = an(am, Xm, Om, ((mm, xm) => {
            null !== xm && nm.push({
              serverId: mm,
              info: xm,
              spawned: !0 === this.pending.get(mm)
            })
          }));
        if (gm) {
          this.pending.clear();
          for (const {
              serverId: mm,
              info: am,
              spawned: Xm
            }
            of nm) try {
            xm(am, {
              setFacingTolerance: xm => {
                null === xm && Xm || ZO(Qm, mm, xm) || this.pending.set(mm, Xm)
              }
            })
          } catch (Ym) {
            this.deps.onError(Ym)
          }
        }
      }
    }
    var sc = (0, NY.b)("bindings"),
      Gc = (0, NY.b)("module"),
      fc = (0, NY.b)("memory"),
      hc = (0, NY.b)("trapped"),
      Uc = (0, NY.b)("generation"),
      Nc = (0, NY.b)("loading"),
      wc = (0, NY.b)("lend"),
      Ic = (0, NY.b)("givenUp"),
      Ec = (0, NY.b)("afterSave"),
      Bc = (0, NY.b)("opens"),
      pc = (0, NY.b)("saveAskedAt"),
      lc = (0, NY.b)("unload"),
      Mc = (0, NY.b)("dropModule"),
      ic = (0, NY.b)("loadFailed"),
      Wc = (0, NY.b)("saveReadsBody"),
      jc = (0, NY.b)("command"),
      qc = (0, NY.b)("call"),
      zc = (0, NY.b)("guard"),
      Lc = (0, NY.b)("trapOn");
    class Cc {
      constructor(mm) {
        this.deps = mm, Object.defineProperty(this, Lc, {
          value: OK
        }), Object.defineProperty(this, zc, {
          value: XK
        }), Object.defineProperty(this, qc, {
          value: aK
        }), Object.defineProperty(this, jc, {
          value: QK
        }), Object.defineProperty(this, Wc, {
          get: xK,
          set: void 0
        }), Object.defineProperty(this, ic, {
          value: mK
        }), Object.defineProperty(this, Mc, {
          value: Hc
        }), Object.defineProperty(this, lc, {
          value: Rc
        }), Object.defineProperty(this, sc, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Gc, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, fc, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, hc, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Uc, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Nc, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, wc, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ic, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ec, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Bc, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, pc, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, UY.b)(this, Gc)[Gc] && null === (0, UY.b)(this, Ec)[Ec]
      }
      async open(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if ((0, UY.b)(this, hc)[hc]) return Dm.gd.ModuleTrap;
        let am = (0, UY.b)(this, sc)[sc];
        if (!am) {
          const mm = (0, UY.b)(this, Uc)[Uc];
          (0, UY.b)(this, Nc)[Nc]++;
          try {
            am = await this.deps.load()
          } catch (Om) {
            return (0, UY.b)(this, Nc)[Nc]--, mm !== (0, UY.b)(this, Uc)[Uc] ? "stopped" : (0, UY.b)(this, ic)[ic](Om, xm)
          }
          if ((0, UY.b)(this, Nc)[Nc]--, mm !== (0, UY.b)(this, Uc)[Uc]) return (0, UY.b)(this, sc)[sc] || 0 !== (0, UY.b)(this, Nc)[Nc] || (0, UY.b)(this, hc)[hc] || this.deps.unload(), "stopped";
          if ((0, UY.b)(this, hc)[hc]) return Dm.gd.ModuleTrap;
          const Qm = am.K9(),
            Xm = this.deps.core.G9();
          if (Qm !== Xm) return (0, UY.b)(this, ic)[ic](new Error(`replay port version ${Qm}, the core's ${Xm}`), xm);
          (0, UY.b)(this, sc)[sc] = am
        }
        if (!(0, UY.b)(this, Gc)[Gc]) {
          const mm = am;
          if (!(0, UY.b)(this, zc)[zc]((() => {
              (0, UY.b)(this, Gc)[Gc] = new mm.Emm, (0, UY.b)(this, fc)[fc] = mm.Bmm()
            }))) return Dm.gd.ModuleTrap
        }
        let Xm = !1;
        return (0, UY.b)(this, qc)[qc](((xm, am) => {
          null !== (0, UY.b)(this, Ec)[Ec] && xm.step(0, 0);
          const Om = xm.stage(mm.length);
          0 !== Om && (new Uint8Array(am.buffer, Om, mm.length).set(mm), xm.open(), null !== Qm && xm.pmm(Qm), (0, UY.b)(this, Ic)[Ic] = (0, UY.b)(this, wc)[wc], (0, UY.b)(this, Ec)[Ec] = null, (0, UY.b)(this, Bc)[Bc]++, Xm = !0)
        })) ? Xm ? "opening" : Dm.gd.TooLarge : Dm.gd.ModuleTrap
      }
      beforeFrame(mm) {
        const xm = (0, UY.b)(this, Gc)[Gc],
          Qm = (0, UY.b)(this, fc)[fc];
        if (!xm || !Qm || null !== (0, UY.b)(this, Ec)[Ec]) return;
        const {
          core: am
        } = this.deps, Xm = am.o4(mm);
        if (Xm < 0) return;
        const Om = Math.floor(Xm);
        let nm, gm;
        try {
          nm = xm.step(Om, Xm - Om), gm = xm.Nmm()
        } catch (cm) {
          return void(0, UY.b)(this, Lc)[Lc](cm)
        }
        const Ym = am.WH(1, nm);
        if (0 === Ym) {
          const mm = (0, UY.b)(this, qc)[qc]((mm => {
            mm.close()
          }));
          if (!mm) return;
          return (0, UY.b)(this, Wc)[Wc] ? (0, UY.b)(this, Ec)[Ec] = "drop" : (0, UY.b)(this, Mc)[Mc](), void am.u4(Dm.gd.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), Ym, nm).set(new Uint8Array(Qm.buffer, gm, nm))
      }
      follow(mm) {
        (0, UY.b)(this, jc)[jc]((xm => {
          xm.pmm(mm)
        }))
      }
      play() {
        (0, UY.b)(this, jc)[jc]((mm => {
          mm.play()
        }))
      }
      pause() {
        (0, UY.b)(this, jc)[jc]((mm => {
          mm.pause()
        }))
      }
      seek(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, UY.b)(this, jc)[jc]((Qm => {
          Qm.seek(mm, xm)
        }))
      }
      setMark(mm, xm) {
        return (0, UY.b)(this, jc)[jc]((Qm => {
          Qm.lmm(mm, xm)
        }))
      }
      addKeyframe(mm, xm) {
        return (0, UY.b)(this, jc)[jc]((Qm => {
          Qm.imm(mm[0], mm[1], mm[2], xm[0], xm[1], xm[2])
        }))
      }
      setKeyframe(mm, xm) {
        return (0, UY.b)(this, jc)[jc]((Qm => {
          Qm.Wmm(mm, xm)
        }))
      }
      moveKeyframe(mm, xm) {
        return (0, UY.b)(this, jc)[jc]((Qm => {
          Qm.jmm(mm, xm)
        }))
      }
      deleteKeyframes(mm, xm) {
        return (0, UY.b)(this, jc)[jc]((Qm => {
          Qm.qmm(mm, xm)
        }))
      }
      crop(mm, xm) {
        return null === (0, UY.b)(this, wc)[wc] && (0, UY.b)(this, jc)[jc]((Qm => {
          Qm.crop(mm, xm)
        }))
      }
      beginSave() {
        const mm = (0, UY.b)(this, pc)[pc];
        if ((0, UY.b)(this, pc)[pc] = null, null !== mm && mm !== (0, UY.b)(this, Bc)[Bc]) return null;
        let xm = 0,
          Qm = null;
        if ((0, UY.b)(this, qc)[qc](((mm, am) => {
            xm = mm.save(), 0 !== xm && (Qm = new Uint8Array(am.buffer, mm.zmm(), mm.Lmm()).slice())
          })), 0 === xm || !Qm) return null;
        const am = {
          headLen: xm,
          editState: Qm,
          givenUp: () => (0, UY.b)(this, Ic)[Ic] === am,
          head: (mm, xm) => {
            if ((0, UY.b)(this, wc)[wc] !== am || !(0, UY.b)(this, Wc)[Wc]) return null;
            let Qm = null;
            return (0, UY.b)(this, qc)[qc](((am, Xm) => {
              const Om = am.Cmm();
              0 !== Om && mm >= 0 && xm >= 0 && mm + xm <= Om && (Qm = new Uint8Array(Xm.buffer, am.Rmm() + mm, xm))
            })), Qm
          },
          end: () => {
            if ((0, UY.b)(this, wc)[wc] !== am) return;
            (0, UY.b)(this, wc)[wc] = null, (0, UY.b)(this, Ic)[Ic] = null, (0, UY.b)(this, qc)[qc]((mm => {
              mm.mxm()
            }));
            const mm = (0, UY.b)(this, Ec)[Ec];
            (0, UY.b)(this, Ec)[Ec] = null, "unload" === mm ? (0, UY.b)(this, lc)[lc]() : "drop" === mm && (0, UY.b)(this, Mc)[Mc]()
          }
        };
        return (0, UY.b)(this, wc)[wc] = am, am
      }
      askSave() {
        (0, UY.b)(this, pc)[pc] = (0, UY.b)(this, Bc)[Bc]
      }
      setSpeed(mm) {
        (0, UY.b)(this, jc)[jc]((xm => {
          xm.xxm(mm)
        }))
      }
      setCameraMode(mm) {
        (0, UY.b)(this, jc)[jc]((xm => {
          xm.Qxm(mm)
        }))
      }
      close() {
        (0, UY.b)(this, jc)[jc]((mm => {
          mm.close()
        }))
      }
      stop() {
        (0, UY.b)(this, Uc)[Uc]++, (0, UY.b)(this, Wc)[Wc] && ((0, UY.b)(this, qc)[qc]((mm => {
          mm.close()
        })), (0, UY.b)(this, Gc)[Gc]) ? (0, UY.b)(this, Ec)[Ec] = "unload" : (0, UY.b)(this, lc)[lc]()
      }
    }

    function Rc() {
      (0, UY.b)(this, Mc)[Mc](), (0, UY.b)(this, hc)[hc] || ((0, UY.b)(this, sc)[sc] = null, this.deps.unload())
    }

    function Hc() {
      (0, UY.b)(this, qc)[qc]((mm => {
        mm.free()
      })), (0, UY.b)(this, Gc)[Gc] = null, (0, UY.b)(this, fc)[fc] = null
    }
    async function mK(mm, xm) {
      return await this.deps.staleOr(mm, (() => {}), {
        beforeReload: xm
      }) ? "reloading" : Dm.gd.ModuleLoad
    }

    function xK() {
      return null !== (0, UY.b)(this, wc)[wc] && (0, UY.b)(this, Ic)[Ic] !== (0, UY.b)(this, wc)[wc]
    }

    function QK(mm) {
      return null === (0, UY.b)(this, Ec)[Ec] && (0, UY.b)(this, qc)[qc](mm)
    }

    function aK(mm) {
      const xm = (0, UY.b)(this, Gc)[Gc],
        Qm = (0, UY.b)(this, fc)[fc];
      return !(!xm || !Qm) && (0, UY.b)(this, zc)[zc]((() => {
        mm(xm, Qm)
      }))
    }

    function XK(mm) {
      if ((0, UY.b)(this, hc)[hc]) return !1;
      try {
        return mm(), !0
      } catch (xm) {
        return (0, UY.b)(this, Lc)[Lc](xm), !1
      }
    }

    function OK(mm) {
      if (!(mm instanceof WebAssembly.RuntimeError)) throw mm;
      (0, UY.b)(this, hc)[hc] = !0, (0, UY.b)(this, Gc)[Gc] = null, (0, UY.b)(this, fc)[fc] = null, (0, UY.b)(this, sc)[sc] = null, this.deps.crash(this.deps.markTrapped(mm)), this.deps.core.u4(Dm.gd.ModuleTrap)
    }
    var nK = Qm(10187),
      gK = Qm(44768);
    const YK = "[bloxd-wasm-client]";
    const vK = String(cY);

    function cK(mm) {
      return null === mm || mm === vK ? void 0 : mm
    }

    function KK(mm) {
      var xm, Qm, am, Xm, Om, nm, gm;
      switch (mm.what) {
        case Dm.pd.FlyingText: {
          let xm;
          try {
            xm = JSON.parse(mm.contentJson)
          } catch (cm) {
            return void console.warn(`${YK} a replay's flying text isn't JSON`, cm)
          }
          Ym.k.LK("forceFlyingMiddleMessage", {
            content: xm,
            BQ: mm.BQ,
            angle: mm.angle,
            pQ: mm.pQ
          });
          break
        }
        case Dm.pd.PlayerKilled:
          (0, gK.f)({
            kind: "killed",
            body: {
              deadEId: null !== (xm = cK(mm.dead)) && void 0 !== xm ? xm : "",
              killerEId: cK(mm.killer),
              withItem: null !== (Qm = mm.withItem) && void 0 !== Qm ? Qm : "",
              killstreak: mm.killstreak
            }
          });
          break;
        case Dm.pd.Killfeed:
          (0, gK.f)({
            kind: "custom",
            body: {
              killer: {
                eId: cK(mm.killerId),
                name: null !== (am = mm.killerName) && void 0 !== am ? am : void 0,
                colour: null !== (Xm = mm.killerColour) && void 0 !== Xm ? Xm : void 0
              },
              victim: {
                eId: cK(mm.victimId),
                name: null !== (Om = mm.victimName) && void 0 !== Om ? Om : void 0,
                colour: null !== (nm = mm.victimColour) && void 0 !== nm ? nm : void 0
              },
              withItem: null !== (gm = mm.withItem) && void 0 !== gm ? gm : ""
            }
          })
      }
    }
    const yK = "[bloxd-wasm-client]";

    function eK(mm) {
      if (void 0 === mm || null === mm || "" === mm) return null;
      const xm = Number(mm);
      return Number.isInteger(xm) && xm > cY && xm <= 2147483647 ? xm : null
    }

    function FK(mm) {
      return {
        id: eK(mm.eId),
        name: "string" === typeof mm.name ? mm.name : null,
        colour: "string" === typeof mm.colour ? mm.colour : null
      }
    }

    function bK(mm) {
      const xm = (0, tY.k)(vn.Wc.PlayerKilled, (xm => {
          var Qm, am;
          const Xm = (0, PY.j)(xm);
          if (!(0, PY.b)(Xm)) return;
          const {
            deadEId: Om,
            killerEId: nm,
            withItem: gm,
            killstreak: Ym
          } = Xm;
          mm.recordPlayerKilled(null !== (Qm = eK(Om)) && void 0 !== Qm ? Qm : cY, null !== (am = eK(nm)) && void 0 !== am ? am : cY, "number" === typeof Ym ? Ym : 0, "string" === typeof gm ? gm : "")
        })),
        Qm = (0, tY.k)(vn.Wc.CustomKillfeed, (xm => {
          const Qm = (0, PY.j)(xm);
          if (!(0, PY.b)(Qm) || !(0, PY.b)(Qm.killer) || !(0, PY.b)(Qm.victim)) return;
          const {
            killer: am,
            victim: Xm,
            withItem: Om
          } = Qm;
          mm.recordKillfeed(FK(am), FK(Xm), "string" === typeof Om ? Om : null)
        }));
      return () => {
        xm(), Qm()
      }
    }

    function VK(mm) {
      let xm = null;
      const Qm = () => {
        const {
          enableClipping: Qm,
          clipDurationSeconds: am
        } = Wa.e.get("clientEscMenuOptions"), Xm = `${Qm}:${am}`;
        Xm !== xm && (xm = Xm, mm.recorder.setPrefs(Qm, am))
      };
      return Qm(), (0, Ym.n)("appManagerUpdated|clientEscMenuOptions", Qm)
    }

    function DK(mm) {
      return !0 === mm.get("canRecordReplays")
    }

    function uK(mm) {
      return !1 === mm.get("canRecordReplays")
    }
    const PK = "replayModule",
      tK = "recorderModule",
      JK = 64 << 20;

    function AK(mm, xm, Qm) {
      return function() {
        return mm.isStopped ? Qm : xm(...arguments)
      }
    }
    const ZK = {
      open: () => Promise.reject(new Error(Hg.d.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function kK() {
      return Qm.e(92).then((() => Qm(65786)))
    }

    function oK(mm) {
      (0, Hg.l)({
        text: mm,
        type: "Error"
      })
    }
    class SK {
      constructor(mm) {
        this.deps = mm, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: xm,
          api: am,
          core: Xm
        } = mm, Om = () => mm.memory().buffer, gm = () => xm.isStopped ? null : xm.rings.cmd, Ym = AK(xm, ((mm, xm) => Xm.WH(mm, xm)), 0), cm = () => Xm.G9();
        let Km = null;
        this.replay = new Cc({
          core: {
            o4: AK(xm, (mm => Xm.o4(mm)), -1),
            WH: Ym,
            G9: cm,
            u4: AK(xm, (mm => {
              Xm.u4(mm)
            }), void 0)
          },
          coreBuffer: Om,
          load: async () => (Km = await Qm.e(93).then((() => Qm(65794))), Km.loadReplayModule()),
          unload: () => {
            var mm;
            null === (mm = Km) || void 0 === mm || mm.unloadReplayModule()
          },
          markTrapped: mm => Km ? Km.markReplayTrapped(mm) : new Error(String(mm)),
          staleOr: (xm, Qm, am) => mm.staleOr(PK, xm, Qm, am),
          crash: xm => {
            mm.reportFault(PK, xm)
          }
        });
        let ym = null;
        const em = () => {
          var mm, xm;
          return null !== (mm = null === (xm = ym) || void 0 === xm ? void 0 : xm.recorderMemoryBytes()) && void 0 !== mm ? mm : 0
        };
        this.recorder = new Lv({
          core: {
            jH: AK(xm, (mm => Xm.jH(mm)), 0),
            RH: AK(xm, (mm => Xm.RH(mm)), 0),
            WH: Ym,
            G9: cm
          },
          coreCommand: (mm, xm) => {
            var Qm, am;
            return null !== (Qm = null === (am = gm()) || void 0 === am ? void 0 : am.writeCmd(mm, 0, xm)) && void 0 !== Qm && Qm
          },
          coreBuffer: Om,
          load: async () => (ym = await kK(), ym.loadRecorderModule()),
          prefetch: () => {
            kK().then((mm => mm.prefetchRecorderModule())).catch((mm => {
              console.warn(`${yK} the recorder module didn't prefetch, so a save loads it:`, mm)
            }))
          },
          unload: () => {
            var mm;
            null === (mm = ym) || void 0 === mm || mm.unloadRecorderModule()
          },
          markTrapped: mm => ym ? ym.markRecorderTrapped(mm) : new Error(String(mm)),
          memoryBytes: em,
          staleOr: (xm, Qm) => mm.staleOr(tK, xm, Qm),
          crash: xm => {
            mm.reportFault(tK, xm)
          },
          allowed: () => DK(mm.options),
          loadsAhead: () => !uK(mm.options) && (0, QY.c)(),
          loaded: (mm, xm, Qm) => {
            (0, Lg.O)({
              cause: mm,
              phase: xm,
              ms: Qm
            })
          },
          failed: mm => {
            this.runtime.recorder.stopped(), oK(mm)
          },
          events: (mm, xm) => {
            this.runtime.recorderEvents(mm, xm)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: oK,
          unixNow: () => Date.now(),
          busyOrModuleChanged: () => {
            Vm()
          }
        });
        const Fm = new vY({
          core: {
            Q_: AK(xm, (mm => Xm.Q_(mm)), 0),
            O4: AK(xm, (() => {
              Xm.O4()
            }), void 0),
            DF: AK(xm, (() => Xm.DF()), 0),
            W4: AK(xm, (() => Xm.W4()), 0)
          },
          buffer: Om,
          apiView: () => am.apiView,
          cmd: gm,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new dc({
          api: am,
          cmd: gm,
          loadHook: rc,
          onError: mm => {
            console.warn(`${yK} the recorded game's replay hooks:`, mm)
          }
        });
        let bm = null;
        const Vm = () => {
            var mm;
            const xm = (0, aY.g)(Dm.recorder.current, this.recorder.busy, em()),
              Qm = null !== (mm = null === xm || void 0 === xm ? void 0 : xm.recState) && void 0 !== mm ? mm : null;
            Qm !== bm && (bm = Qm, (0, xY.Y)())
          },
          Dm = new uY({
            client: Fm,
            buffer: Om,
            setHoldDraws: mm => {
              xm.setHoldDraws(mm)
            },
            notify: Hg.l,
            onRecorderState: () => {
              var mm;
              null === (mm = (0, aY.k)()) || void 0 === mm || mm.recorderChanged(), Vm()
            },
            onViewerChange: () => {
              var mm;
              null === (mm = (0, aY.k)()) || void 0 === mm || mm.viewerChanged()
            },
            onReplayOption: xm => {
              ! function(mm, xm) {
                var Qm, am;
                const Xm = vn.ac[xm.key];
                if (void 0 === Xm) return;
                let Om = null !== (Qm = xm.value) && void 0 !== Qm ? Qm : JSON.parse(JSON.stringify(null !== (am = nK.b[Xm]) && void 0 !== am ? am : null));
                if (null !== xm.value && xm.key < vn.zc.Environment && "string" === typeof Om) try {
                  Om = JSON.parse(Om)
                } catch (nm) {
                  return void console.warn(`${YK} a replay's ${Xm} isn't JSON`, nm)
                }
                mm.applyNewClientOptions({
                  [Xm]: Om
                })
              }(mm.options, xm)
            },
            onReplayUiEvent: KK,
            onReplayOpened: xm => {
              this.entityHooks.opened((0, nm.qb)(xm)), mm.replayShaderPack(xm)
            },
            meshPending: () => {
              var mm, Qm;
              return null !== (mm = null === (Qm = xm.lastHeader) || void 0 === Qm ? void 0 : Qm.renderPending) && void 0 !== mm ? mm : 0
            },
            viewerOpen: mY.b,
            download: mm => {
              (0, Cg.n)(mm)
            },
            canDownload: Cg.j
          });
        this.runtime = Dm, am.replay = Dm.sink, (0, aY.s)(Dm, {
          memoryBytes: em,
          busy: () => this.recorder.busy
        });
        const um = new ZY({
          live: () => {
            var mm;
            return !xm.isStopped && !0 === (null === (mm = Dm.currentViewer) || void 0 === mm ? void 0 : mm.inPlayback)
          },
          cmd: gm,
          dragScale: fY
        });
        var Pm, tm, Jm;
        this.freecam = um, (0, aY.r)(um), this.recordedOptions = function(mm, xm) {
          const Qm = vn.ac,
            am = Qm.map(((Qm, am) => xm.subscribe(Qm, (xm => {
              mm.setOption(am, xm)
            }))));
          return {
            sendAll() {
              mm.setAllOptions(Qm.map((mm => xm.get(mm))))
            },
            stop() {
              for (const mm of am) mm()
            }
          }
        }(Dm.recorder, mm.options), this.stops = [(0, tn.j)((mm => {
          um.flush();
          try {
            this.replay.beforeFrame(mm)
          } catch (xm) {
            this.deps.reportFault("replayFrame", xm)
          }
        })), (0, tn.r)(((mm, xm) => {
          try {
            this.recorder.afterFrame(), xm && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (Qm) {
            this.deps.reportFault("recorderFrame", Qm)
          }
          try {
            Dm.afterFrame(mm)
          } catch (Qm) {
            this.deps.reportFault("replayRuntime", Qm)
          }
        })), VK(Dm), (Pm = mm.options, tm = () => {
          this.recorder.gateOpened()
        }, Jm = () => {
          this.recorder.gateClosed()
        }, Pm.subscribe("canRecordReplays", (() => {
          DK(Pm) ? tm() : uK(Pm) && Jm()
        }))), () => {
          this.recordedOptions.stop()
        }, bK(Dm.recorder), (0, JY.f)((mm => {
          let {
            action: xm,
            down: Qm
          } = mm;
          var am;
          Qm && (null === (am = (0, aY.k)()) || void 0 === am || am.keyDown(xm))
        }))];
        const Am = () => {
          const mm = Dm.currentViewer;
          return !0 === (null === mm || void 0 === mm ? void 0 : mm.isOpen) ? mm : null
        };
        (0, Rg.g)({
          open: (mm, xm) => this.open(mm, xm),
          replayKey: () => {
            var mm, xm;
            return null !== (mm = null === (xm = Am()) || void 0 === xm ? void 0 : xm.id) && void 0 !== mm ? mm : null
          },
          maxBytes: JK,
          saveRefusal: () => {
            var mm, xm;
            return null !== (mm = null === (xm = Am()) || void 0 === xm ? void 0 : xm.saveRefusal) && void 0 !== mm ? mm : null
          },
          encode: () => {
            var mm, xm;
            return null !== (mm = null === (xm = Am()) || void 0 === xm ? void 0 : xm.save()) && void 0 !== mm ? mm : Promise.resolve(null)
          },
          fileHandle: () => {
            var mm, xm;
            return null !== (mm = null === (xm = Dm.currentViewer) || void 0 === xm ? void 0 : xm.fileHandle) && void 0 !== mm ? mm : null
          },
          markSaved: (mm, xm) => {
            var Qm;
            null === (Qm = Dm.currentViewer) || void 0 === Qm || Qm.markSaved(mm, xm)
          }
        })
      }
      netEvent(mm) {
        if ("connection" === mm.type)
          if (mm.phase === Dm.N.Activated) {
            this.activeConn = mm.conn;
            const xm = this.deps.sessionInfo(mm.conn);
            null !== xm && (this.runtime.activated({
              lobbyType: (0, fm.i)(xm.lobbyName),
              gameNameWithVariation: xm.gameNameWithVariation,
              lobbyName: xm.lobbyName
            }), this.recordedOptions.sendAll())
          } else mm.phase !== Dm.N.Left && mm.phase !== Dm.N.Closed || mm.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const mm of this.stops) mm();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, aY.o)() === this.runtime && (0, aY.s)(null), (0, aY.l)() === this.freecam && (0, aY.r)(null), (0, Rg.g)(ZK), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(mm, xm) {
        const {
          running: Qm
        } = this.deps;
        if (Qm.isStopped) throw new Error(Hg.d.coreStopped.text);
        if (mm.byteLength > JK) throw new Error(Hg.d.cantOpen.text);
        const am = performance.now();
        let Xm;
        try {
          Xm = await async function(mm) {
            const xm = await mm.loadViewer();
            return xm.inPlayback || (0, tn.z)().leaveGame(null), xm
          }(this.runtime)
        } catch (Om) {
          throw console.warn(`${yK} the replay viewer didn't load`, Om), new Error(Hg.d.viewerLoadFailed.text)
        }
        if (Qm.isStopped) throw new Error(Hg.d.coreStopped.text);
        await Xm.open(mm, xm), (0, Lg.S)(performance.now() - am)
      }
    }
    var TK = Qm(41997),
      rK = Qm(42078),
      dK = Qm(44638),
      sK = Qm(44734),
      GK = Qm(4176),
      fK = Qm(44668);
    class hK extends Error {
      constructor() {
        super("a newer request for this sky image took its place"), this.name = "SkyDecodeSuperseded"
      }
    }
    class UK extends Error {
      constructor() {
        super(`sky image decode abandoned, unsettled after ${dK.e} ms`), this.name = "SkyDecodeAbandoned"
      }
    }

    function NK(mm) {
      if ("undefined" === typeof Worker) throw new Error("no Worker");
      const xm = URL.createObjectURL(new Blob([mm], {
        type: "text/javascript"
      }));
      let Qm;
      try {
        Qm = new Worker(xm)
      } catch (am) {
        throw URL.revokeObjectURL(xm), am
      }
      return {
        worker: Qm,
        stop: () => {
          Qm.terminate(), URL.revokeObjectURL(xm)
        }
      }
    }
    const wK = new class {
        constructor() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : NK;
          this.start = mm, this.running = null, this.jobs = new Map, this.nextJob = 1, this.deadline = null
        }
        decode(mm, xm) {
          return new Promise(((Qm, am) => {
            let Xm;
            try {
              var Om;
              Xm = null !== (Om = this.running) && void 0 !== Om ? Om : this.started()
            } catch (Ym) {
              return void am(Ym)
            }
            const nm = this.nextJob++;
            this.jobs.set(nm, {
              resolve: Qm,
              reject: am
            }), this.deadline ??= setTimeout((() => {
              this.stop(new Error("no answer in 2000 ms"))
            }), 2e3);
            const gm = mm.slice();
            Xm.worker.postMessage({
              job: nm,
              png: gm.buffer,
              maxSide: xm
            }, [gm.buffer])
          }))
        }
        started() {
          const mm = this.start('"use strict"\n\nasync function greyTexels(png, maxSide) {\n\tconst bytes = new Uint8Array(png)\n\tconst view = new DataView(png)\n\tconst signature = [137, 80, 78, 71, 13, 10, 26, 10]\n\tif (bytes.length < 8 || signature.some((b, i) => bytes[i] !== b)) {\n\t\tthrow new Error("not a PNG")\n\t}\n\tlet at = 8\n\tlet width = 0\n\tlet height = 0\n\tlet depth = 0\n\tlet colour = 0\n\tlet palette = null\n\tlet ended = false\n\tconst idat = []\n\twhile (!ended && at + 12 <= bytes.length) {\n\t\tconst length = view.getUint32(at)\n\t\tconst type = String.fromCharCode(bytes[at + 4], bytes[at + 5], bytes[at + 6], bytes[at + 7])\n\t\tconst data = bytes.subarray(at + 8, at + 8 + length)\n\t\tif (data.length !== length) {\n\t\t\tthrow new Error("a PNG chunk runs past the file")\n\t\t}\n\t\tif (type === "IHDR") {\n\t\t\twidth = view.getUint32(at + 8)\n\t\t\theight = view.getUint32(at + 12)\n\t\t\tdepth = data[8]\n\t\t\tcolour = data[9]\n\t\t\t// Greyscale or indexed at 1, 2, 4 or 8 bits, deflate, adaptive filters, not interlaced\n\t\t\tif (length !== 13 || ![1, 2, 4, 8].includes(depth) || (colour !== 0 && colour !== 3) || data[10] !== 0 || data[11] !== 0 || data[12] !== 0) {\n\t\t\t\tthrow new Error("not a greyscale or grey-palette PNG of 1-8 bits, uninterlaced")\n\t\t\t}\n\t\t} else if (type === "PLTE") {\n\t\t\t// Indexed only, every entry grey (red = green = blue): a texel is its entry\'s level, the bitmap path\'s red\n\t\t\tif (colour !== 3 || length % 3 !== 0 || length / 3 > 1 << depth) {\n\t\t\t\tthrow new Error("a PNG palette that doesn\'t fit its header")\n\t\t\t}\n\t\t\tpalette = new Uint8Array(length / 3)\n\t\t\tfor (let i = 0; i < palette.length; i++) {\n\t\t\t\tif (data[i * 3] !== data[i * 3 + 1] || data[i * 3] !== data[i * 3 + 2]) {\n\t\t\t\t\tthrow new Error("a PNG palette with colour")\n\t\t\t\t}\n\t\t\t\tpalette[i] = data[i * 3]\n\t\t\t}\n\t\t} else if (type === "IDAT") {\n\t\t\tidat.push(data)\n\t\t} else if (type === "IEND") {\n\t\t\tended = true\n\t\t} else if (["tRNS", "gAMA", "iCCP", "sRGB", "cHRM", "sBIT", "cICP"].includes(type)) {\n\t\t\tthrow new Error("a PNG with " + type + ", which could change its decode")\n\t\t}\n\t\tat += 12 + length\n\t}\n\tif (!ended || width < 1 || height < 1 || width > maxSide || height > maxSide) {\n\t\tthrow new Error("a PNG of " + width + "x" + height + ", or cut short: not a face R8 texels show unscaled")\n\t}\n\tif (typeof DecompressionStream === "undefined") {\n\t\tthrow new Error("no DecompressionStream")\n\t}\n\tif (colour === 3 && palette === null) {\n\t\tthrow new Error("an indexed PNG with no palette")\n\t}\n\tconst stream = new Blob(idat).stream().pipeThrough(new DecompressionStream("deflate"))\n\tconst rows = new Uint8Array(await new Response(stream).arrayBuffer())\n\t// A row\'s bytes: its samples packed most significant first; the filters work on bytes, a byte back (all depths here)\n\tconst rowBytes = Math.ceil((width * depth) / 8)\n\tconst stride = rowBytes + 1\n\tif (rows.length !== stride * height) {\n\t\tthrow new Error("a PNG\'s image data is " + rows.length + " bytes, not " + stride * height)\n\t}\n\tconst texels = new Uint8Array(width * height)\n\tlet line = new Uint8Array(rowBytes)\n\tlet above = new Uint8Array(rowBytes)\n\tconst mask = (1 << depth) - 1\n\t// A greyscale sample\'s level: scaled to 8 bits as the PNG spec (and the bitmap path) does; 255, 85, 17 or 1 a step\n\tconst step = 255 / mask\n\tfor (let y = 0; y < height; y++) {\n\t\tconst filter = rows[y * stride]\n\t\tconst from = y * stride + 1\n\t\tfor (let x = 0; x < rowBytes; x++) {\n\t\t\tconst left = x > 0 ? line[x - 1] : 0\n\t\t\tconst up = above[x]\n\t\t\tconst upLeft = x > 0 ? above[x - 1] : 0\n\t\t\tlet predicted\n\t\t\tif (filter === 0) {\n\t\t\t\tpredicted = 0\n\t\t\t} else if (filter === 1) {\n\t\t\t\tpredicted = left\n\t\t\t} else if (filter === 2) {\n\t\t\t\tpredicted = up\n\t\t\t} else if (filter === 3) {\n\t\t\t\tpredicted = (left + up) >> 1\n\t\t\t} else if (filter === 4) {\n\t\t\t\tconst p = left + up - upLeft\n\t\t\t\tconst pa = Math.abs(p - left)\n\t\t\t\tconst pb = Math.abs(p - up)\n\t\t\t\tconst pc = Math.abs(p - upLeft)\n\t\t\t\tpredicted = pa <= pb && pa <= pc ? left : pb <= pc ? up : upLeft\n\t\t\t} else {\n\t\t\t\tthrow new Error("a PNG row filter " + filter)\n\t\t\t}\n\t\t\tline[x] = (rows[from + x] + predicted) & 255\n\t\t}\n\t\tconst to = y * width\n\t\tif (depth === 8 && colour === 0) {\n\t\t\ttexels.set(line, to)\n\t\t} else {\n\t\t\tfor (let x = 0; x < width; x++) {\n\t\t\t\tconst bit = x * depth\n\t\t\t\tconst sample = (line[bit >> 3] >> (8 - depth - (bit & 7))) & mask\n\t\t\t\tif (colour === 3) {\n\t\t\t\t\tif (sample >= palette.length) {\n\t\t\t\t\t\tthrow new Error("a PNG palette index past its palette")\n\t\t\t\t\t}\n\t\t\t\t\ttexels[to + x] = palette[sample]\n\t\t\t\t} else {\n\t\t\t\t\ttexels[to + x] = sample * step\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\tconst swap = above\n\t\tabove = line\n\t\tline = swap\n\t}\n\treturn { width, height, texels }\n}\n\nlet queue = Promise.resolve()\nself.onmessage = (event) => {\n\tconst { job, png, maxSide } = event.data\n\tqueue = queue.then(async () => {\n\t\ttry {\n\t\t\tconst { width, height, texels } = await greyTexels(png, maxSide)\n\t\t\tself.postMessage({ job, width, height, texels }, [texels.buffer])\n\t\t} catch (error) {\n\t\t\tself.postMessage({ job, error: String(error && error.message ? error.message : error) })\n\t\t}\n\t})\n}\n');
          return mm.worker.onmessage = mm => {
            this.answered(mm.data)
          }, mm.worker.onerror = () => {
            this.stop(new Error("the R8 texels worker failed"))
          }, mm.worker.onmessageerror = () => {
            this.stop(new Error("an R8 texels answer couldn't be read"))
          }, this.running = mm, mm
        }
        answered(mm) {
          const xm = null !== mm && void 0 !== mm ? mm : {},
            Qm = "number" === typeof xm.job ? this.jobs.get(xm.job) : void 0;
          if (void 0 === Qm) return;
          this.jobs.delete(xm.job);
          const {
            width: am,
            height: Xm,
            texels: Om
          } = xm;
          "number" === typeof am && "number" === typeof Xm && Om instanceof Uint8Array && Om.length === am * Xm && am > 0 ? Qm.resolve({
            texels: Om,
            width: am,
            height: Xm
          }) : Qm.reject(new Error("string" === typeof xm.error ? xm.error : "an R8 texels answer of the wrong shape")), 0 === this.jobs.size && this.stop(null)
        }
        stop(mm) {
          const xm = this.running;
          this.running = null, null !== this.deadline && (clearTimeout(this.deadline), this.deadline = null);
          const Qm = [...this.jobs.values()];
          this.jobs.clear();
          for (const am of Qm) am.reject(null !== mm && void 0 !== mm ? mm : new Error("the R8 texels worker stopped"));
          null === xm || void 0 === xm || xm.stop()
        }
      },
      IK = {
        takes: dK.C,
        decode: (mm, xm) => wK.decode(mm, xm),
        register: mm => {
          let {
            texels: xm,
            width: Qm,
            height: am
          } = mm;
          return (0, dK.x)(xm, Qm, am)
        }
      },
      EK = new Set;

    function BK(mm, xm) {
      const Qm = xm instanceof Error ? xm.message : String(xm);
      !EK.has(Qm) && EK.size < 4 && (EK.add(Qm), console.warn(`skyTexels: ${mm} didn't decode to R8 texels; the stars load as bitmaps`, xm))
    }
    const pK = [1e3, 3e3, 9e3];
    class lK {
      constructor(mm) {
        this.host = mm, this.sets = new Map, this.table = [], this.generation = 0, this.UF = !1
      }
      onEvent(mm) {
        const xm = function(mm) {
          if (mm.byteLength !== Dm.Ad) return null;
          const xm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength);
          return {
            want: xm.getUint16(0, !0),
            release: xm.getUint16(2, !0)
          }
        }(mm);
        xm && !this.UF && (xm.release !== Dm.Ed && this.release(xm.release), xm.want !== Dm.Ed && this.want(xm.want))
      }
      reset(mm) {
        if (!this.UF) {
          for (const [mm, xm] of this.sets) "ready" === xm.state && this.releaseAll(xm.distinct), this.sets.delete(mm);
          this.table = mm, this.generation++
        }
      }
      dispose() {
        if (this.UF) return;
        this.UF = !0, this.generation++, this.table = [];
        const mm = [...this.sets.values()];
        this.sets.clear();
        let xm = null;
        for (const am of mm)
          for (const mm of "ready" === am.state ? am.distinct : []) try {
            this.host.jW(mm)
          } catch (Qm) {
            xm ??= {
              error: Qm
            }
          }
        if (xm) throw xm.error
      }
      isReady(mm) {
        var xm;
        return "ready" === (null === (xm = this.sets.get(mm)) || void 0 === xm ? void 0 : xm.state)
      }
      want(mm) {
        const xm = this.sets.get(mm);
        if ("loading" === (null === xm || void 0 === xm ? void 0 : xm.state)) return xm.wanted = !0, void this.capAnswer(mm, xm);
        if ("ready" === (null === xm || void 0 === xm ? void 0 : xm.state)) return void this.host.sendReady(iK(mm, xm.images, xm.size));
        const Qm = this.table[mm];
        if (!Qm || 1 !== Qm.urls.length && Qm.urls.length !== vn.Rc.CubeFaces) return this.host.sendReady(WK(mm)), void this.host.onLoadFailed(mm, "", new Error(`no image set ${mm}`));
        const am = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(mm, am), this.load(mm, Qm, am, this.generation, 0), this.capAnswer(mm, am)
      }
      capAnswer(mm, xm) {
        this.host.wait(4e3, (() => {
          this.sets.get(mm) === xm && xm.wanted && this.host.sendReady(WK(mm))
        }))
      }
      load(mm, xm, Qm, am, Xm) {
        const Om = [...new Set(xm.urls)];
        Promise.allSettled(Om.map((mm => this.host.loadImage(mm, xm)))).then((nm => {
          const gm = nm.flatMap((mm => "fulfilled" === mm.status ? [mm.value] : [])),
            Ym = am === this.generation && this.sets.get(mm) === Qm,
            cm = nm.findIndex((mm => "rejected" === mm.status));
          if (!Ym || !Qm.wanted) return this.UF ? void this.releaseAfterDispose(gm.map(MK)) : (this.releaseAll(gm.map(MK)), void(Ym && this.sets.delete(mm)));
          cm < 0 ? this.loaded(mm, xm, Om, gm) : (this.releaseAll(gm.map(MK)), this.host.sendReady(WK(mm)), Xm < pK.length ? this.host.wait(pK[Xm], (() => {
            am === this.generation && this.sets.get(mm) === Qm && (Qm.wanted ? this.load(mm, xm, Qm, am, Xm + 1) : this.sets.delete(mm))
          })) : (this.sets.delete(mm), this.host.onLoadFailed(mm, Om[cm], nm[cm].reason)))
        }))
      }
      loaded(mm, xm, Qm, am) {
        const [Xm] = am, Om = [Xm.width, Xm.height], nm = am.every((mm => mm.width === Om[0] && mm.height === Om[1])), gm = xm.urls.length === vn.Rc.CubeFaces;
        if (!nm || Om[0] <= 0 || Om[1] <= 0 || Om[0] > 65535 || Om[1] > 65535 || gm && Om[0] !== Om[1]) {
          this.releaseAll(am.map(MK)), this.sets.delete(mm), this.host.sendReady(WK(mm));
          const Qm = am.map((mm => `${mm.width}x${mm.height}`));
          return void this.host.onLoadFailed(mm, xm.urls[0], new Error(`set ${mm}'s images can't make its texture: ${Qm.join(", ")}`))
        }
        const Ym = xm.urls.map((mm => am[Qm.indexOf(mm)].id)),
          cm = am.map(MK);
        this.sets.set(mm, {
          state: "ready",
          images: Ym,
          distinct: cm,
          size: Om
        }), this.host.sendReady(iK(mm, Ym, Om))
      }
      release(mm) {
        const xm = this.sets.get(mm);
        "loading" === (null === xm || void 0 === xm ? void 0 : xm.state) ? xm.wanted = !1: "ready" === (null === xm || void 0 === xm ? void 0 : xm.state) && (this.releaseAll(xm.distinct), this.sets.delete(mm))
      }
      releaseAll(mm) {
        for (const xm of mm) this.host.jW(xm)
      }
      releaseAfterDispose(mm) {
        for (const xm of mm) try {
          this.host.jW(xm)
        } catch {}
      }
    }

    function MK(mm) {
      return mm.id
    }

    function iK(mm, xm, Qm) {
      const am = new Uint8Array(vn.Rc.SkyImagesReadyBytes),
        Xm = new DataView(am.buffer);
      return Xm.setUint16(0, mm, !0), Xm.setUint16(2, xm.length, !0), Xm.setUint16(4, Qm[0], !0), Xm.setUint16(6, Qm[1], !0), xm.slice(0, vn.Rc.CubeFaces).forEach(((mm, xm) => {
        Xm.setUint32(8 + 4 * xm, mm, !0)
      })), am
    }

    function WK(mm) {
      const xm = new Uint8Array(vn.Rc.SkyImagesReadyBytes),
        Qm = new DataView(xm.buffer);
      return Qm.setUint16(0, mm, !0), Qm.setUint16(2, vn.Rc.Failed, !0), xm
    }
    const jK = new class {
      constructor() {
        this.waiting = [], this.inSlots = new Set, this.byKey = new Map, this.hung = 0, this.olderByKey = new Map
      }
      counts() {
        return {
          running: this.inSlots.size,
          hung: this.hung,
          waiting: this.waiting.length
        }
      }
      request(mm, xm) {
        let {
          downloads: Qm = !1
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return new Promise(((am, Xm) => {
          const Om = {
              resolve: am,
              reject: Xm
            },
            nm = this.byKey.get(mm);
          if (void 0 !== nm) {
            var gm;
            const xm = nm.request,
              am = Qm && (null !== (gm = this.olderByKey.get(mm)) && void 0 !== gm ? gm : 0) >= 1;
            if ("waiting" === nm.state || "running" === nm.state || am) return nm.request = Om, void(null === xm || void 0 === xm || xm.reject(new hK));
            nm.request = null, nm.older = !0, this.countOlder(mm, 1), null === xm || void 0 === xm || xm.reject(new hK)
          }
          const Ym = {
            key: mm,
            state: "waiting",
            make: xm,
            request: Om,
            older: !1,
            slotTimer: null,
            abandonTimer: null
          };
          this.byKey.set(mm, Ym), this.waiting.push(Ym), this.pump()
        }))
      }
      pump() {
        for (; this.waiting.length > 0 && this.inSlots.size < 1;) this.start(this.waiting.shift())
      }
      start(mm) {
        let xm;
        mm.state = "running", this.inSlots.add(mm), mm.slotTimer = setTimeout((() => {
          mm.slotTimer = null, mm.state = "overdue", this.freeOverdueSlots()
        }), fK.e), mm.abandonTimer = setTimeout((() => {
          mm.abandonTimer = null, this.leave(mm), mm.state = "abandoned";
          const xm = mm.request;
          mm.request = null, null === xm || void 0 === xm || xm.reject(new UK), this.freeOverdueSlots()
        }), dK.e);
        try {
          xm = mm.make()
        } catch (Qm) {
          xm = Promise.reject(Qm)
        }
        xm.then((xm => {
          this.settle(mm, xm, null)
        }), (xm => {
          this.settle(mm, null, xm)
        }))
      }
      leave(mm) {
        this.inSlots.delete(mm), "hung" === mm.state && this.hung--
      }
      countOlder(mm, xm) {
        var Qm;
        const am = (null !== (Qm = this.olderByKey.get(mm)) && void 0 !== Qm ? Qm : 0) + xm;
        am > 0 ? this.olderByKey.set(mm, am) : this.olderByKey.delete(mm)
      }
      freeOverdueSlots() {
        for (const mm of this.inSlots) {
          if (this.hung >= 1) break;
          "overdue" === mm.state && (this.inSlots.delete(mm), mm.state = "hung", this.hung++)
        }
        this.pump()
      }
      settle(mm, xm, Qm) {
        for (const Om of [mm.slotTimer, mm.abandonTimer]) null !== Om && clearTimeout(Om);
        mm.slotTimer = null, mm.abandonTimer = null, this.leave(mm), mm.older && this.countOlder(mm.key, -1);
        const am = this.byKey.get(mm.key);
        am === mm && this.byKey.delete(mm.key);
        const Xm = mm.request;
        if (mm.request = null, null === xm) null === Xm || void 0 === Xm || Xm.reject(Qm);
        else if (null !== Xm) Xm.resolve(xm);
        else if (void 0 !== am && am !== mm && null !== am.request) {
          const Qm = am.request;
          am.request = null, "waiting" === am.state && (this.waiting.splice(this.waiting.indexOf(am), 1), this.byKey.delete(mm.key)), Qm.resolve(xm)
        } else xm.close();
        this.freeOverdueSlots()
      }
    };
    async function qK(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : IK;
      const {
        orientation: am
      } = xm;
      let Xm, Om;
      try {
        Xm = await (0, GK.C)(mm)
      } catch (gm) {
        throw new dK.g("fetch", mm, {
          cause: gm
        })
      }
      if (!0 === xm.r8 && "none" === am && Qm.takes()) {
        const xm = await async function(mm, xm, Qm, am) {
          let Xm;
          try {
            Xm = await am.decode(mm, Qm)
          } catch (nm) {
            return BK(xm, nm), null
          }
          const Om = am.register(Xm);
          return null === Om ? (BK(xm, new Error("the renderer no longer takes R8 texels")), null) : {
            id: Om,
            width: Xm.width,
            height: Xm.height
          }
        }(Xm, mm, 1024, Qm);
        if (null !== xm) return xm
      }
      try {
        Om = await jK.request({}, (() => LK(Xm, am)))
      } catch (gm) {
        throw new dK.g("decode", mm, {
          cause: gm
        })
      }
      const nm = Xm.byteLength <= Om.width * Om.height * 4 ? Xm : null;
      return {
        id: (0, dK.t)(Om, null !== nm && void 0 !== nm ? nm : new Uint8Array(0), zK(nm, mm, am), mm),
        width: Om.width,
        height: Om.height
      }
    }

    function zK(mm, xm, Qm) {
      const am = {};
      return () => jK.request(am, (async () => LK(null !== mm && void 0 !== mm ? mm : await (0, GK.C)(xm), Qm)), {
        downloads: null === mm
      })
    }
    async function LK(mm, xm) {
      const Qm = new Blob([mm.slice()]);
      let am = await createImageBitmap(Qm, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        imageOrientation: xm
      });
      const Xm = 1024 / Math.max(am.width, am.height);
      if (Xm < 1) {
        const mm = am;
        try {
          am = await createImageBitmap(mm, {
            resizeWidth: Math.max(1, Math.round(mm.width * Xm)),
            resizeHeight: Math.max(1, Math.round(mm.height * Xm)),
            resizeQuality: "high",
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } finally {
          mm.close()
        }
      }
      return am
    }
    var CK = Qm(3154),
      RK = Qm(39356),
      HK = (Qm(954), Qm(6670));
    const my = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/;

    function xy(mm) {
      return mm.map((mm => mm.replace(my, "/textures/skyBoxes/$1/1024/$2")))
    }
    const Qy = CK.i.length,
      ay = new Set([...CK.i, "earth"]);

    function Xy(mm) {
      const xm = [],
        Qm = [],
        am = (mm, am) => {
          if ("custom" === am.type) {
            Qm.push({
              id: mm,
              kind: vn.Rc.KindCustom,
              set: xm.length,
              earth: null
            });
            const Xm = [am.px, am.py, am.pz, am.nx, am.ny, am.nz];
            xm.push({
              urls: xy(Xm),
              orientation: "none"
            })
          } else Qm.push({
            id: mm,
            kind: vn.Rc.KindEarth,
            set: 0,
            earth: am
          })
        };
      CK.i.forEach(((xm, Qm) => {
        var Xm;
        am(Qm, null !== (Xm = Oy(mm[xm])) && void 0 !== Xm ? Xm : RK.s[xm])
      }));
      const Xm = Oy(mm.earth);
      "earth" === (null === Xm || void 0 === Xm ? void 0 : Xm.type) && am(Qy, Xm);
      const Om = new TextEncoder,
        nm = [],
        gm = [];
      for (const [Fm, bm] of Object.entries(mm)) {
        const mm = ay.has(Fm) ? null : Oy(bm);
        if (null === mm) continue;
        const xm = Om.encode(Fm);
        xm.length > 255 ? gm.push(`Ignoring texture pack skybox ${Fm}, whose name is over 255 bytes`) : nm.length === vn.Rc.MaxAdded ? gm.push(`Ignoring texture pack skybox ${Fm}, past the ${vn.Rc.MaxAdded} skies a pack can add`) : (nm.push(xm), am(vn.Rc.AddedId, mm))
      }
      const Ym = xm.length;
      xm.push({
        urls: RK.g.map((mm => RK.k + mm)),
        orientation: "none",
        r8: !0
      }), xm.push({
        urls: [RK.o],
        orientation: "flipY"
      }), xm.push({
        urls: [RK.c],
        orientation: "flipY"
      });
      const cm = vn.Rc.SkyTableHeaderBytes + Qm.length * vn.Rc.SkyTableEntryBytes,
        Km = new Uint8Array(cm + nm.reduce(((mm, xm) => mm + 1 + xm.length), 0)),
        ym = new DataView(Km.buffer);
      ym.setUint16(0, Ym, !0), ym.setUint16(2, Ym + 1, !0), ym.setUint16(4, Ym + 2, !0), ym.setUint16(6, Qm.length, !0), Qm.forEach(((mm, xm) => {
        const Qm = vn.Rc.SkyTableHeaderBytes + xm * vn.Rc.SkyTableEntryBytes;
        ym.setUint16(Qm, mm.id, !0), ym.setUint8(Qm + 2, mm.kind);
        const am = Qm + 4;
        mm.earth ? function(mm, xm, Qm) {
          const am = mm;
          let Xm = 0,
            Om = 0;
          for (const [nm, gm] of ny) {
            const mm = am[nm];
            "number" === typeof mm && Number.isFinite(mm) && (xm.setFloat32(Qm + 4 * gm, mm, !0), Xm |= 1 << gm)
          }
          for (const [nm, gm, Ym] of gy) {
            const mm = am[nm];
            Array.isArray(mm) && 3 === mm.length && mm.every((mm => "number" === typeof mm && Number.isFinite(mm))) && (mm.forEach(((mm, am) => {
              xm.setFloat32(Qm + Ym + 4 * am, mm, !0)
            })), Xm |= gm)
          }
          Yy.forEach(((mm, Om) => {
            let [nm, gm] = mm;
            const Ym = am[nm];
            "number" === typeof Ym && Number.isFinite(Ym) && (xm.setFloat32(Qm + vn.P.CameraOffsetAt + 4 * Om, Ym, !0), Xm |= gm)
          }));
          for (const [nm, gm] of vy) {
            const mm = am[nm];
            null !== mm && void 0 !== mm && (Xm |= gm, mm && (Om |= gm >>> 14))
          }
          xm.setUint32(Qm + vn.P.PresentAt, Xm, !0), xm.setUint8(Qm + vn.P.FlagsAt, Om)
        }(mm.earth, ym, am) : ym.setUint16(am, mm.set, !0)
      }));
      let em = cm;
      for (const Fm of nm) Km[em] = Fm.length, Km.set(Fm, em + 1), em += 1 + Fm.length;
      return {
        payload: Km,
        sets: xm,
        leftOut: gm
      }
    }

    function Oy(mm) {
      if ("object" !== typeof mm || null === mm) return null;
      const xm = mm;
      if ("earth" === xm.type) return mm;
      return "custom" === xm.type && ["px", "py", "pz", "nx", "ny", "nz"].every((mm => {
        const Qm = xm[mm];
        return "string" === typeof Qm && Qm.length > 0
      })) ? mm : null
    }
    const ny = [
        ["inclination", vn.P.Inclination],
        ["turbidity", vn.P.Turbidity],
        ["luminance", vn.P.Luminance],
        ["rayleigh", vn.P.Rayleigh],
        ["mieCoefficient", vn.P.MieCoefficient],
        ["mieDirectionalG", vn.P.MieDirectionalG],
        ["distance", vn.P.Distance],
        ["azimuth", vn.P.Azimuth]
      ],
      gy = [
        ["sunPosition", vn.P.SunPosition, vn.P.SunPositionAt],
        ["up", vn.P.Up, vn.P.UpAt],
        ["vertexTint", vn.P.VertexTint, vn.P.VertexTintAt]
      ],
      Yy = [
        ["xCameraOffset", vn.P.CameraOffsetX],
        ["yCameraOffset", vn.P.CameraOffsetY],
        ["zCameraOffset", vn.P.CameraOffsetZ]
      ],
      vy = [
        ["useSunPosition", vn.P.UseSunPosition],
        ["dithering", vn.P.Dithering],
        ["infiniteDistance", vn.P.InfiniteDistance]
      ];

    function cy(mm, xm, Qm) {
      const am = new yy({
        writeCmd: mm,
        warn: xm,
        followPack: Ky(Qm, xm)
      });
      return am.start(), am
    }

    function Ky(mm, xm) {
      return Qm => {
        let am = () => {};
        const Xm = mm((mm => {
          am(), am = () => {}, null !== mm ? am = mm.subscribe((mm => {
            Qm(function(mm, xm, Qm) {
              if ("object" !== typeof mm || null === mm) return null;
              const am = mm.skyBoxes;
              if ("object" !== typeof am || null === am) return null;
              if ("player" === xm) return am;
              return Object.fromEntries(Object.entries(am).filter((mm => {
                let [xm, am] = mm;
                return !! function(mm) {
                  if ("object" !== typeof mm || null === mm) return !1;
                  return "earth" === mm.type || Object.entries(mm).every((mm => {
                    let [xm, Qm] = mm;
                    return "type" === xm || ("" === (am = Qm) || null !== function(mm) {
                      var xm, Qm, am;
                      return "string" !== typeof mm ? null : null !== (xm = null === (Qm = ey.exec(mm)) || void 0 === Qm || null === (am = Qm.groups) || void 0 === am ? void 0 : am.base64) && void 0 !== xm ? xm : null
                    }(am));
                    var am
                  }))
                }(am) || (Qm(`Ignoring texture pack skybox ${xm}, whose faces are not all data URLs`, null), !1)
              })))
            }(mm.pack, null === mm.gameSource ? "player" : "customGame", xm))
          })) : Qm(null)
        }));
        return () => {
          Xm(), am()
        }
      }
    }
    class yy {
      constructor(mm) {
        var xm, Qm, am;
        this.host = mm, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.UF = !1, this.wait = null !== (xm = mm.wait) && void 0 !== xm ? xm : (mm, xm) => {
          setTimeout(xm, mm)
        }, this.loader = new lK({
          loadImage: null !== (Qm = mm.loadImage) && void 0 !== Qm ? Qm : qK,
          jW: null !== (am = mm.jW) && void 0 !== am ? am : dK.A,
          sendReady: mm => {
            this.queue.push({
              kind: vn.Rc.SkyImagesReady,
              payload: mm
            })
          },
          onLoadFailed: (xm, Qm, am) => {
            mm.warn(`sky image set ${xm} (${Qm}) didn't load: the last sky stays`, am)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(sK.d, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((mm => {
          this.write(null !== mm && void 0 !== mm ? mm : {})
        }))
      }
      onEvent(mm) {
        this.loader.onEvent(mm)
      }
      drain() {
        if (0 === this.queue.length) return;
        let mm = 0;
        for (; mm < this.queue.length && this.host.writeCmd(this.queue[mm].kind, 0, this.queue[mm].payload);) mm++;
        mm > 0 && this.queue.splice(0, mm)
      }
      dispose() {
        this.UF = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(mm) {
        if (this.UF) return;
        const xm = Xy(mm);
        if (!(this.written && (Qm = this.written, am = xm, Qm.payload.length === am.payload.length && Qm.payload.every(((mm, xm) => mm === am.payload[xm])) && Qm.sets.length === am.sets.length && Qm.sets.every(((mm, xm) => {
            const Qm = am.sets[xm];
            return mm.orientation === Qm.orientation && mm.urls.length === Qm.urls.length && mm.urls.every(((mm, xm) => mm === Qm.urls[xm]))
          }))))) {
          var Qm, am;
          for (const mm of xm.leftOut) this.host.warn(mm, null);
          this.written = xm, this.loader.reset(xm.sets), this.queue = this.queue.filter((mm => mm.kind !== vn.Rc.SkyImagesReady)), this.queue.push({
            kind: vn.Rc.SkyTable,
            payload: xm.payload
          })
        }
      }
    }
    const ey = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var Fy = Qm(4772);

    function by(mm, xm) {
      return 1e3 / mm >= .85 * xm
    }

    function Vy(mm) {
      return null !== mm && mm >= 48
    }

    function Dy(mm) {
      return 1e3 / (Vy(mm) ? mm : 60)
    }
    const uy = {
      main_saturated: "high_refresh_main_saturated",
      main_partial: "high_refresh_main_partial",
      downstream: "high_refresh_downstream",
      unclear: "high_refresh_unclear"
    };

    function Py(mm, xm) {
      let {
        busyMs: Qm,
        frameMs: am
      } = mm;
      if (Qm / xm < .9) return null;
      const Xm = am - Qm;
      return Qm / am >= .85 || Xm < 3 ? "main_saturated" : Xm < xm + 2 ? "main_partial" : null
    }

    function ty(mm, xm) {
      let {
        busyMs: Qm,
        frameMs: am
      } = mm;
      return Qm / xm <= .6 || am - Qm >= xm + 6 ? "downstream" : "unclear"
    }

    function Jy(mm) {
      let {
        frameMs: xm,
        refreshHz: Qm,
        windowRefreshHz: am,
        slowFrames: Xm
      } = mm;
      if (null === xm) return "unknown";
      const Om = Vy(Qm);
      if (Om && by(xm, Qm)) return "cap";
      if (!Om && by(xm, 48)) return "unknown";
      const nm = Dy(Qm);
      var gm;
      if (Om && Qm > 60 && by(xm, 60)) return null === Xm ? uy.unclear : uy[null !== (gm = Py(Xm, nm)) && void 0 !== gm ? gm : ty(Xm, nm)];
      if (null === Xm) return "unknown";
      const Ym = Py(Xm, nm);
      if (null !== Ym) return Ym;
      const cm = Om ? null : null !== Qm && void 0 !== Qm ? Qm : am;
      return null !== cm && !Vy(am) && by(xm, cm) ? "throttled" : ty(Xm, nm)
    }
    var Ay = Qm(1595),
      Zy = Qm(2491),
      ky = Qm(1670);
    const oy = {
      perMin: null,
      timeShare: null,
      scriptShare: null
    };
    class Sy {
      constructor() {
        var mm, xm;
        this.supported = "undefined" !== typeof PerformanceObserver && null !== (mm = null === (xm = PerformanceObserver.supportedEntryTypes) || void 0 === xm ? void 0 : xm.includes("long-animation-frame")) && void 0 !== mm && mm, this.totals = {
          count: 0,
          durationMs: 0,
          scriptMs: 0,
          foregroundMs: 0
        }, this.visibleSinceMs = null, this.worst = null, this.inGameAtLastWorstFrameWindow = !1, this.observer = null, this.blockingFromMs = 1 / 0, this.blockingMs = 0, this.spanEndMs = -1, this.sumsFromMs = 1 / 0, this.blockedMs = 0, this.scripts = new Zy.g
      }
      start(mm) {
        this.supported && (this.worst = Ay.thisPageLoadSampled ? new ky.f(mm, (mm => {
          let {
            values: xm,
            context: Qm
          } = mm;
          (0, Ay.logClientMeasurement)(ky.c, xm, Qm)
        })) : null, this.visibleSinceMs = document.hidden ? null : performance.now(), this.observer = new PerformanceObserver((mm => {
          this.onEntries(mm.getEntries())
        })), this.observer.observe({
          type: "long-animation-frame"
        }), window.addEventListener("visibilitychange", (() => {
          const mm = performance.now();
          var xm;
          document.hidden ? (this.closeVisibleSpan(mm), this.closeWorstFrameWindow(), null === (xm = this.worst) || void 0 === xm || xm.flush()) : this.visibleSinceMs = mm
        }), {
          capture: !0
        }))
      }
      markFrame(mm) {
        this.blockingFromMs = mm, this.blockingMs = 0
      }
      blockingSinceMark() {
        return null === this.observer ? null : (this.onEntries(this.observer.takeRecords()), this.blockingMs)
      }
      endSpan(mm) {
        this.spanEndMs = mm
      }
      blockersSinceMark() {
        return null === this.blockingSinceMark() ? null : (this.startSums(), this.scripts.blockers(this.blockedMs))
      }
      startSums() {
        this.sumsFromMs !== this.blockingFromMs && (this.sumsFromMs = this.blockingFromMs, this.blockedMs = 0, this.scripts.reset())
      }
      addToSpan(mm) {
        this.startSums();
        const xm = this.blockingFromMs,
          Qm = this.spanEndMs > xm ? this.spanEndMs : 1 / 0;
        if (mm.startTime >= Qm) return;
        const am = mm.startTime + mm.duration,
          Xm = mm.blockingDuration - Math.max(0, am - Qm);
        this.blockedMs += Math.max(0, Math.min(Xm, Math.min(am, Qm) - Math.max(mm.startTime, xm)));
        for (const Om of mm.scripts) this.scripts.add(Om, xm, Qm)
      }
      snapshotAndReset() {
        const mm = performance.now();
        this.closeVisibleSpan(mm), this.closeWorstFrameWindow();
        const xm = this.supported ? function(mm) {
          const {
            count: xm,
            durationMs: Qm,
            scriptMs: am,
            foregroundMs: Xm
          } = mm;
          return Xm < 5e3 ? oy : {
            perMin: 6e4 * xm / Xm,
            timeShare: Math.min(1, Qm / Xm),
            scriptShare: Math.min(1, am / Xm)
          }
        }(this.totals) : oy;
        return this.totals = {
          count: 0,
          durationMs: 0,
          scriptMs: 0,
          foregroundMs: 0
        }, this.visibleSinceMs = document.hidden || null === this.observer ? null : mm, xm
      }
      closeWorstFrameWindow() {
        if (null === this.worst) return;
        const mm = "inGame" === Wa.e.get("gameState");
        this.worst.closeWindow(mm && this.inGameAtLastWorstFrameWindow), this.inGameAtLastWorstFrameWindow = mm
      }
      onEntries(mm) {
        if (!document.hidden)
          for (const Qm of mm) {
            var xm;
            this.totals.count++, this.totals.durationMs += Qm.duration, this.totals.scriptMs += (0, ky.p)(Qm), null === (xm = this.worst) || void 0 === xm || xm.onEntry(Qm), Qm.startTime + Qm.duration > this.blockingFromMs && (this.blockingMs += Qm.blockingDuration, this.addToSpan(Qm))
          }
      }
      closeVisibleSpan(mm) {
        null !== this.visibleSinceMs && (this.totals.foregroundMs += mm - this.visibleSinceMs, this.visibleSinceMs = null)
      }
    }
    var Ty = Qm(2528);
    const ry = 5e3;
    class dy {
      constructor(mm) {
        this.onProbe = mm, this.stopWorker = null, this.probedVisit = !1, this.workerClockOffsetMs = 0, this.recentFastestMs = [], this.bucketEndsAtMs = -1 / 0
      }
      get probed() {
        return this.probedVisit
      }
      get running() {
        return null !== this.stopWorker
      }
      followVisit(mm) {
        if (this.probedVisit = null !== mm && function(mm) {
            return Ty.c.indexOf(mm[mm.length - 1]) % 4 === 0
          }(mm) && !(0, sY.h)(), this.probedVisit && null === this.stopWorker) this.startWorker();
        else if (!this.probedVisit) {
          var xm;
          null === (xm = this.stopWorker) || void 0 === xm || xm.call(this)
        }
      }
      startWorker() {
        let mm;
        const xm = URL.createObjectURL(new Blob(['\nlet timer = 0\nlet intended = 0\nlet echoed = []\nconst schedule = () => {\n\tintended += -Math.log(1 - Math.random()) * 50\n\ttimer = setTimeout(() => {\n\t\tconst now = performance.now()\n\t\tif (now - intended <= 20) {\n\t\t\tpostMessage([now, echoed])\n\t\t\techoed = []\n\t\t} else {\n\t\t\tintended = now\n\t\t}\n\t\tschedule()\n\t}, Math.max(0, intended - performance.now()))\n}\nonmessage = (event) => {\n\tif (typeof event.data === "boolean") {\n\t\tclearTimeout(timer)\n\t\techoed = []\n\t\tif (event.data) {\n\t\t\tintended = performance.now()\n\t\t\tschedule()\n\t\t}\n\t\treturn\n\t}\n\techoed.push(event.data, performance.now() - event.data)\n}\npostMessage(performance.timeOrigin)\n'], {
          type: "text/javascript"
        }));
        try {
          mm = new Worker(xm)
        } catch (Xm) {
          return URL.revokeObjectURL(xm), void console.warn("Main-thread busy probe: worker didn't start, so main_busy_share stays null", Xm)
        }
        const Qm = () => {
            mm.postMessage(!document.hidden)
          },
          am = () => {
            document.removeEventListener("visibilitychange", Qm), mm.terminate(), URL.revokeObjectURL(xm), this.stopWorker === am && (this.stopWorker = null)
          };
        this.stopWorker = am, mm.onerror = mm => {
          console.warn("Main-thread busy probe: worker failed, so main_busy_share stays null", mm.message), am()
        }, mm.onmessage = Qm => {
          if ("number" === typeof Qm.data) return URL.revokeObjectURL(xm), void(this.workerClockOffsetMs = Qm.data - performance.timeOrigin);
          const [am, Xm] = Qm.data;
          mm.postMessage(am);
          for (let mm = 0; mm < Xm.length; mm += 2) {
            const xm = Xm[mm + 1];
            this.onProbe(Xm[mm] + this.workerClockOffsetMs, xm - this.baselineRoundTripMs(xm))
          }
        }, document.addEventListener("visibilitychange", Qm), Qm()
      }
      baselineRoundTripMs(mm) {
        const xm = performance.now();
        if (xm >= this.bucketEndsAtMs) {
          const mm = 6,
            Qm = Math.min(mm, Math.floor((xm - this.bucketEndsAtMs) / ry) + 1);
          for (let xm = 0; xm < Qm; xm++) this.recentFastestMs.push(1 / 0);
          this.recentFastestMs.splice(0, this.recentFastestMs.length - mm), this.bucketEndsAtMs = xm + ry
        }
        const Qm = this.recentFastestMs.length - 1;
        return this.recentFastestMs[Qm] = Math.min(this.recentFastestMs[Qm], mm), Math.min(...this.recentFastestMs)
      }
    }
    const sy = 4096;
    class Gy {
      constructor() {
        this.spanEndMs = new Float64Array(sy), this.spanCounted = new Uint8Array(sy), this.spanHead = 0, this.spanCount = 0, this.pending = [], this.spare = [], this.probes = [], this.delaySumMs = 0
      }
      onFrameStart(mm, xm) {
        this.spanCount === sy && (this.spanHead = this.spanHead + 1 & 4095, this.spanCount--);
        const Qm = this.spanHead + this.spanCount & 4095;
        for (this.spanEndMs[Qm] = mm, this.spanCounted[Qm] = xm ? 1 : 0, this.spanCount++; this.spanEndMs[this.spanHead] < mm - 5e3;) this.spanHead = this.spanHead + 1 & 4095, this.spanCount--;
        if (0 === this.pending.length) return;
        const am = this.pending;
        this.pending = this.spare, this.spare = am;
        for (let Xm = 0; Xm < am.length; Xm += 2) this.onProbe(am[Xm], am[Xm + 1]);
        am.length = 0
      }
      onProbe(mm, xm) {
        const Qm = this.spanCount;
        if (0 === Qm || mm > this.spanEnd(Qm - 1)) return this.pending.push(mm, xm), void(this.pending.length > 400 && this.pending.splice(0, 2));
        let am = Qm - 1;
        for (; am > 0 && this.spanEnd(am - 1) >= mm;) am--;
        0 !== am && 0 !== this.spanCounted[this.spanHead + am & 4095] && (this.probes.push([this.spanEnd(am) - this.spanEnd(am - 1), xm > 1]), this.delaySumMs += xm)
      }
      spanEnd(mm) {
        return this.spanEndMs[this.spanHead + mm & 4095]
      }
      snapshotAndReset(mm, xm) {
        const {
          probes: Qm
        } = this, am = mm && Qm.length >= 50, Xm = {
          busyShare: am ? fy(Qm) : null,
          meanDelayMs: am ? this.delaySumMs / Qm.length : null,
          slowFrames: am ? hy(Qm, xm) : null
        };
        return Qm.length = 0, this.delaySumMs = 0, Xm
      }
    }

    function fy(mm) {
      return mm.filter((mm => {
        let [, xm] = mm;
        return xm
      })).length / mm.length
    }

    function hy(mm, xm) {
      const Qm = mm.filter((mm => {
          let [Qm] = mm;
          return Qm >= 1.5 * xm
        })),
        am = Qm.length >= 20 ? Qm : mm;
      let Xm = 0;
      for (const [nm] of am) Xm += 1 / nm;
      const Om = am.length / Xm;
      return {
        busyMs: fy(am) * Om,
        frameMs: Om
      }
    }
    class Uy {
      constructor() {
        this.channel = null, this.onRendered = null, this.lastVerdict = "frame_unknown", this.periodMs = 0, this.prevStartMs = -1, this.animated = !1, this.busySinceMs = -1, this.inTask = !1, this.taskUnended = !1, this.busyMs = 0, this.busyUntilMs = -1, this.missed = 0, this.missedMainIdle = 0
      }
      measure(mm) {
        var xm;
        mm !== (null !== this.channel) && (null === (xm = this.channel) || void 0 === xm || xm.port1.close(), this.channel = null, this.reset(), this.periodMs = 0, mm && (this.channel = new MessageChannel, this.channel.port1.onmessage = () => {
          this.rendered(performance.now())
        }))
      }
      listenRendered(mm) {
        this.onRendered = mm
      }
      get verdict() {
        return this.lastVerdict
      }
      onAnimationFrame(mm) {
        null !== this.channel && (this.animated = !0, this.inTask = !1, this.busySinceMs < 0 && (this.busySinceMs = mm), this.channel.port2.postMessage(null))
      }
      onTask(mm) {
        null !== this.channel && (this.busySinceMs >= 0 && !this.inTask && this.rendered(mm), this.busySinceMs < 0 && (this.busySinceMs = mm, this.inTask = !0), this.taskUnended = !0, this.channel.port2.postMessage(null))
      }
      onTaskEnd(mm) {
        this.taskUnended = !1, this.inTask && this.closeSpan(mm)
      }
      rendered(mm) {
        var xm;
        this.closeSpan(mm), null === (xm = this.onRendered) || void 0 === xm || xm.call(this, mm)
      }
      onUndrawnFrame(mm, xm) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, mm), this.addBusy(mm, xm)
      }
      onFrameStart(mm, xm) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, mm), this.lastVerdict = this.verdictOf(mm), this.prevStartMs = mm, this.animated = !1, this.taskUnended = !1, this.busyMs = 0, this.busyUntilMs = mm, !xm || "frame_main" !== this.lastVerdict && "frame_main_idle" !== this.lastVerdict || (this.missed++, "frame_main_idle" === this.lastVerdict && this.missedMainIdle++)
      }
      reset() {
        this.prevStartMs = -1, this.busySinceMs = -1, this.inTask = !1, this.taskUnended = !1, this.lastVerdict = "frame_unknown"
      }
      snapshotAndReset(mm, xm) {
        const {
          missed: Qm,
          missedMainIdle: am,
          periodMs: Xm
        } = this;
        if (this.missed = 0, this.missedMainIdle = 0, null === mm) return null;
        const Om = mm < 48 || null !== xm && xm > 1.26 * mm;
        return this.periodMs = Om ? 0 : 1e3 / mm, null === this.channel || 0 === Xm || 0 === this.periodMs ? null : Math.max(Xm / this.periodMs, this.periodMs / Xm) <= 1.26 ? {
          missed: Qm,
          missedMainIdle: am
        } : null
      }
      closeSpan(mm) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, mm), this.busySinceMs = -1, this.inTask = !1
      }
      addBusy(mm, xm) {
        const Qm = Math.max(mm, this.busyUntilMs);
        xm > Qm && (this.busyMs += xm - Qm, this.busyUntilMs = xm)
      }
      verdictOf(mm) {
        const {
          periodMs: xm,
          prevStartMs: Qm
        } = this;
        if (null === this.channel || 0 === xm || Qm < 0 || !this.animated) return "frame_unknown";
        const am = mm - Qm;
        return am < 1.5 * xm ? "frame_on_time" : am - this.busyMs >= xm ? "frame_main_idle" : this.taskUnended ? "frame_unknown" : "frame_main"
      }
    }
    var Ny = Qm(1189);
    const wy = {
      frameMs: null,
      tickMs: null,
      frameLimiter: "unknown",
      mainBusyShare: null,
      mainProbeDelayMs: null,
      longAnimationFramesPerMin: null,
      longAnimationFrameTimeShare: null,
      longAnimationFrameScriptShare: null,
      framesOver50msPerMin: null,
      framesOver100msPerMin: null,
      missedFramesPerMin: null,
      missedFramesMainIdlePerMin: null,
      gpuPassMs: null,
      gpuSubmitToDoneMs: null
    };
    class Iy {
      constructor(mm) {
        this.minFrameIntervals = mm, this.frameTimeSumMs = 0, this.frameTimeCount = 0, this.framesOver50ms = 0, this.framesOver100ms = 0, this.tickMsSum = 0, this.foregroundFrames = 0, this.missedFrames = new Uy, this.judgesEveryVisit = !1, this.longAnimationFrameTracker = new Sy, this.busyShare = new Gy, this.busyProbe = new dy(((mm, xm) => {
          this.busyShare.onProbe(mm, xm)
        })), this.intervalsToSkip = 0, this.gpuSource = null, this.stopFollowingVisits = null
      }
      start(mm, xm) {
        this.gpuSource = mm, this.longAnimationFrameTracker.start(xm), this.followVisit((0, Ny.s)()), this.stopFollowingVisits = (0, Ny.o)((mm => {
          this.followVisit(mm)
        }))
      }
      followVisit(mm) {
        this.busyProbe.followVisit(mm), this.missedFrames.measure(this.judgesEveryVisit || this.busyProbe.probed)
      }
      judgeFrames(mm) {
        this.judgesEveryVisit = !0, this.missedFrames.listenRendered(mm), this.missedFrames.measure(!0)
      }
      stop() {
        var mm;
        null === (mm = this.stopFollowingVisits) || void 0 === mm || mm.call(this), this.busyProbe.followVisit(null), this.missedFrames.measure(!1)
      }
      qP(mm) {
        this.tickMsSum += mm
      }
      onGpuSampleStarted() {
        this.intervalsToSkip = 2
      }
      onFrameStart(mm, xm, Qm) {
        const am = null !== xm && 0 === this.intervalsToSkip;
        this.intervalsToSkip = Math.max(0, this.intervalsToSkip - 1), this.busyShare.onFrameStart(mm, am), this.missedFrames.onFrameStart(mm, am), am && (this.frameTimeSumMs += xm, this.frameTimeCount++, xm > 50 && (this.framesOver50ms++, xm > 100 && this.framesOver100ms++)), Qm && this.foregroundFrames++
      }
      reset() {
        var mm;
        null === (mm = this.gpuSource) || void 0 === mm || mm.reset(), this.missedFrames.reset()
      }
      snapshotAndReset(mm, xm) {
        var Qm, am, Xm;
        const Om = this.frameTimeCount >= this.minFrameIntervals,
          nm = Om ? this.frameTimeSumMs / this.frameTimeCount : null,
          gm = mm => Om && this.frameTimeSumMs >= 5e3 ? 6e4 * mm / this.frameTimeSumMs : null,
          Ym = this.longAnimationFrameTracker.snapshotAndReset(),
          cm = this.busyShare.snapshotAndReset(this.busyProbe.running, Dy(mm)),
          Km = null === (Qm = this.gpuSource) || void 0 === Qm ? void 0 : Qm.snapshotAndReset(),
          ym = this.missedFrames.snapshotAndReset(xm, mm),
          em = {
            frameMs: nm,
            tickMs: Om ? this.tickMsSum / this.foregroundFrames : null,
            frameLimiter: this.busyProbe.probed ? Jy({
              frameMs: nm,
              refreshHz: mm,
              windowRefreshHz: xm,
              slowFrames: cm.slowFrames
            }) : null,
            mainBusyShare: cm.busyShare,
            mainProbeDelayMs: cm.meanDelayMs,
            longAnimationFramesPerMin: Ym.perMin,
            longAnimationFrameTimeShare: Ym.timeShare,
            longAnimationFrameScriptShare: Ym.scriptShare,
            framesOver50msPerMin: gm(this.framesOver50ms),
            framesOver100msPerMin: gm(this.framesOver100ms),
            missedFramesPerMin: null === ym ? null : gm(ym.missed),
            missedFramesMainIdlePerMin: null === ym ? null : gm(ym.missedMainIdle),
            gpuPassMs: null !== (am = null === Km || void 0 === Km ? void 0 : Km.passMs) && void 0 !== am ? am : null,
            gpuSubmitToDoneMs: null !== (Xm = null === Km || void 0 === Km ? void 0 : Km.submitToDoneMs) && void 0 !== Xm ? Xm : null
          };
        return this.frameTimeSumMs = 0, this.frameTimeCount = 0, this.framesOver50ms = 0, this.framesOver100ms = 0, this.tickMsSum = 0, this.foregroundFrames = 0, em
      }
    }
    class Ey {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : By;
        this.onChange = mm, this.dropped = !1, this.streak = 0, this.streakStartMs = 0, this.firstFrameMs = -1, this.framesMs = 0
      }
      onInterval(mm, xm) {
        -1 === this.firstFrameMs && (this.firstFrameMs = mm - xm), this.framesMs += xm
      }
      discardWindow() {
        this.firstFrameMs = -1, this.framesMs = 0
      }
      onWindow(mm, xm, Qm, am) {
        const {
          firstFrameMs: Xm,
          framesMs: Om
        } = this, nm = null === Qm ? null : Qm + .5 * (null !== am && void 0 !== am ? am : 0);
        this.discardWindow(), null === mm || Om < 5e3 || !this.countsTowardChange(mm, xm, nm) ? this.streak = 0 : (0 === this.streak++ && (this.streakStartMs = Xm), this.streak < 2 || (this.dropped = !this.dropped, this.streak = 0, this.onChange({
          change: this.dropped ? "refresh_drop_30" : "refresh_recovered",
          atMs: this.streakStartMs
        })))
      }
      countsTowardChange(mm, xm, Qm) {
        return this.dropped ? mm >= 48 : 30 === mm && null !== xm && xm >= 48 && null !== Qm && Qm < 12.5
      }
    }

    function By(mm) {
      Ym.k.LK("refreshRateChange", mm)
    }
    class py {
      constructor() {
        this.paused = null, this.cpuFrameMsSum = 0, this.cpuFrameMsCount = 0, this.renderTickStartMs = -1, this.dropNextInterval = !1, this.prevRenderTickBeginMs = -1, this.prevAnimationFrameMs = -1, this.prevAnimationFrameIntervalMs = -1, this.adjacentPairMaxMs = new Float64Array(8192), this.adjacentPairs = 0, this.frameIntervalSumMs = 0, this.frameIntervalSumSqMs = 0, this.frameIntervalCount = 0, this.refreshRateVoteCounts = new Map, this.latchedRefreshHz = null, this.limiterTelemetry = new Iy(30), this.refreshDrops = new Ey
      }
      get started() {
        return null !== this.paused
      }
      start(mm, xm, Qm) {
        this.paused = mm, this.limiterTelemetry.start(xm, Qm)
      }
      onAnimationFrame(mm) {
        if (this.limiterTelemetry.missedFrames.onAnimationFrame(mm), this.isSampling()) {
          if (-1 !== this.prevAnimationFrameMs) {
            const xm = mm - this.prevAnimationFrameMs;
            if (xm < 1.5 || xm > 400) return void this.resetAnimationFrameChain(); - 1 !== this.prevAnimationFrameIntervalMs && this.adjacentPairs < 8192 && (this.adjacentPairMaxMs[this.adjacentPairs++] = Math.max(xm, this.prevAnimationFrameIntervalMs)), this.refreshDrops.onInterval(mm, xm), this.prevAnimationFrameIntervalMs = xm
          }
          this.prevAnimationFrameMs = mm
        } else this.discardRefreshWindow()
      }
      onFrameStart(mm) {
        if (!this.isSampling()) return this.limiterTelemetry.onFrameStart(mm, null, !1), void this.resetRenderTickChain();
        const xm = mm - this.prevRenderTickBeginMs;
        if (this.limiterTelemetry.onFrameStart(mm, -1 !== this.prevRenderTickBeginMs && xm <= 400 ? xm : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
          const xm = mm - this.prevRenderTickBeginMs;
          xm >= 1.5 && xm <= 400 && (this.frameIntervalSumMs += xm, this.frameIntervalSumSqMs += xm * xm, this.frameIntervalCount++)
        }
        this.dropNextInterval = !1, this.prevRenderTickBeginMs = mm, this.renderTickStartMs = mm
      }
      onFrameEnd(mm) {
        this.onFrameCpu(mm - this.renderTickStartMs)
      }
      onFrameCpu(mm) {
        document.hidden || this.renderTickStartMs < 0 ? this.renderTickStartMs = -1 : (this.renderTickStartMs = -1, mm >= 0 && mm < 100 ? (this.cpuFrameMsSum += mm, this.cpuFrameMsCount++) : mm >= 100 && (this.dropNextInterval = !0))
      }
      onGpuSampleStarted() {
        this.limiterTelemetry.onGpuSampleStarted()
      }
      qP(mm) {
        this.isSampling() && this.limiterTelemetry.qP(mm)
      }
      onVisibilityChange() {
        this.resetRenderTickChain(), this.discardRefreshWindow()
      }
      snapshotAndReset() {
        var mm;
        const xm = this.cpuFrameMsCount > 0 ? this.cpuFrameMsSum / this.cpuFrameMsCount : null;
        this.cpuFrameMsSum = 0, this.cpuFrameMsCount = 0;
        let Qm = null;
        this.isSampling() || this.discardRefreshWindow(), this.adjacentPairs >= 30 && (Qm = function(mm) {
          const xm = Math.max(3, Math.floor(.1 * (mm.length - 1))),
            Qm = ly(1e3 / mm[xm]),
            am = function(mm) {
              const xm = 3,
                Qm = 1.1 * mm[xm];
              let am = xm + 1;
              for (; am < mm.length && mm[am] <= Qm;) am++;
              return mm[xm + Math.floor((am - 1 - xm) / 2)]
            }(mm),
            Xm = ly(1e3 / am);
          if (Xm <= Qm) return Qm;
          const Om = mm.every((mm => Number.isInteger(mm)));
          return function(mm, xm) {
            const Qm = Math.max(.1 * xm, 1);
            let am = 0;
            for (const Xm of mm) {
              const mm = Math.max(1, Math.round(Xm / xm));
              Math.abs(Xm - mm * xm) <= Qm && am++
            }
            return am / mm.length
          }(mm, Om ? 1e3 / Xm : am) >= .9 ? Xm : Qm
        }(this.adjacentPairMaxMs.subarray(0, this.adjacentPairs).sort()));
        let am = null,
          Xm = null;
        if (this.frameIntervalCount >= 30 && (am = this.frameIntervalSumMs / this.frameIntervalCount, am > 0)) {
          const mm = am * am,
            xm = Math.max(0, this.frameIntervalSumSqMs / this.frameIntervalCount - mm);
          Xm = Math.sqrt(xm) / am
        }
        var Om;
        null !== Qm && this.refreshRateVoteCounts.set(Qm, (null !== (Om = this.refreshRateVoteCounts.get(Qm)) && void 0 !== Om ? Om : 0) + 1);
        this.latchedRefreshHz = this.computeHighestConfirmedRefreshHz();
        const nm = null === Qm ? null : this.latchedRefreshHz;
        let gm = null;
        if (null !== nm && null !== am && null !== xm) {
          1e3 / am < .85 * nm && (gm = Math.min(1, Math.max(0, xm / am)))
        }
        this.adjacentPairs = 0, this.frameIntervalSumMs = 0, this.frameIntervalSumSqMs = 0, this.frameIntervalCount = 0;
        const Ym = this.limiterTelemetry.snapshotAndReset(null !== (mm = this.latchedRefreshHz) && void 0 !== mm ? mm : this.provisionalRefreshHz(), Qm);
        return this.refreshDrops.onWindow(Qm, this.latchedRefreshHz, xm, Ym.tickMs), {
          cpuFrameMs: xm,
          refreshHz: nm,
          cpuBottleneck: gm,
          frameIntervalCv: Xm,
          ...Ym
        }
      }
      provisionalRefreshHz() {
        let mm = null,
          xm = 2;
        for (const [Qm, am] of this.refreshRateVoteCounts) am > xm && (mm = Qm, xm = am);
        return mm
      }
      isSampling() {
        return !document.hidden && null !== this.paused && !this.paused()
      }
      resetRenderTickChain() {
        this.prevRenderTickBeginMs = -1, this.renderTickStartMs = -1, this.dropNextInterval = !1, this.limiterTelemetry.reset()
      }
      resetAnimationFrameChain() {
        this.prevAnimationFrameMs = -1, this.prevAnimationFrameIntervalMs = -1
      }
      discardRefreshWindow() {
        this.resetAnimationFrameChain(), this.adjacentPairs = 0, this.refreshDrops.discardWindow()
      }
      computeHighestConfirmedRefreshHz() {
        let mm = 0;
        for (const Qm of this.refreshRateVoteCounts.values()) mm += Qm;
        if (mm < 20) return this.latchedRefreshHz;
        let xm = this.latchedRefreshHz;
        for (const [Qm, am] of this.refreshRateVoteCounts) {
          am >= 5 && am >= .05 * mm && (null === xm || Qm > xm) && (xm = Qm)
        }
        return xm
      }
    }

    function ly(mm) {
      let xm = Fy.c[0],
        Qm = Math.abs(mm - xm);
      for (const am of Fy.c) {
        const Xm = Math.abs(mm - am);
        Xm < Qm && (xm = am, Qm = Xm)
      }
      return xm
    }
    var My = Qm(6434),
      iy = Qm(6446);
    class Wy {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.inFlight = [], this.answered = null, this.stopReplies = void 0, this.stopReplies = (0, tY.k)(En.B, (mm => {
          this.onReply((0, PY.f)(En.B, mm), performance.now())
        }))
      }
      onFrame(mm, xm) {
        null === this.id ? this.id = mm : mm !== this.id && (this.id = mm, this.sentMs = document.hidden ? null : xm, document.hidden || (this.inFlight.push({
          id: mm,
          sentMs: xm
        }), this.inFlight.length > 8 && this.inFlight.shift()))
      }
      onVisibilityChange() {
        this.sentMs = null, this.inFlight.length = 0
      }
      onReply(mm, xm) {
        var Qm, am;
        if ("number" === typeof mm && mm > (null !== (Qm = null === (am = this.answered) || void 0 === am ? void 0 : am.id) && void 0 !== Qm ? Qm : 0)) {
          const Qm = this.inFlight.find((xm => {
            let {
              id: Qm
            } = xm;
            return Qm === mm
          }));
          this.answered = {
            id: mm,
            roundTripMs: void 0 === Qm ? null : Math.round(xm - Qm.sentMs)
          }, this.inFlight = this.inFlight.filter((xm => {
            let {
              id: Qm
            } = xm;
            return Qm > mm
          }))
        }
        mm === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(xm - this.sentMs), (0, yn.l)(this.roundTripMs, xm), this.sentMs = null)
      }
      take() {
        const mm = this.roundTripMs;
        return this.roundTripMs = null, mm
      }
      lastAnswered() {
        return this.answered
      }
      stop() {
        this.stopReplies()
      }
    }
    var jy = Qm(39639);
    class qy {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(mm, xm, Qm, am) {
        const Xm = mm - this.sampled >>> 0,
          Om = xm - this.timed >>> 0,
          nm = Qm - this.frameUs >>> 0,
          gm = this.primed;
        return this.sampled = mm, this.timed = xm, this.frameUs = Qm, this.primed = !0, !(!gm || Xm > jy.h || Om > jy.h) && (am && nm <= Om * jy.f && (this.windowTimed += Om, this.windowUs += nm), am && Xm > 0)
      }
      reset() {}
      snapshotAndReset() {
        const mm = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: mm,
          submitToDoneMs: null
        }
      }
    }
    const zy = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class Ly {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(mm, xm) {
        const Qm = Math.min(4096, this.count + xm);
        this.samples.fill(mm, this.count, Qm), this.count = Qm
      }
      clear() {
        this.count = 0
      }
      take() {
        const mm = this.count;
        if (this.count = 0, mm < 30) return {
          lagP50Ms: null,
          lagP90Ms: null
        };
        const xm = this.samples.subarray(0, mm).sort(),
          Qm = Qm => xm[Math.min(mm - 1, Math.floor(Qm * mm))];
        return {
          lagP50Ms: Qm(.5),
          lagP90Ms: Qm(.9)
        }
      }
    }
    class Cy {
      constructor() {
        this.held = 0, this.drawn = 0
      }
      add(mm) {
        "held" === mm ? this.held++ : this.drawn++
      }
      clear() {
        this.held = 0, this.drawn = 0
      }
      take() {
        const mm = this.held + this.drawn,
          xm = mm >= 60 ? this.held / mm : null;
        return this.clear(), xm
      }
    }
    class Ry {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new Ly, this.frames = new Cy
      }
      onFrame(mm, xm, Qm) {
        const am = mm.headerWord(vn.gb.Pacing),
          Xm = mm.headerWord(vn.gb.PacingLagUs),
          Om = (am >>> vn.Db.LagsShift) - (this.word >>> vn.Db.LagsShift) & vn.Db.CountMask,
          nm = Om > 0 ? (Xm - this.lagUs >>> 0) / Om / 1e3 : 0,
          gm = this.primed && Om <= 64 && nm <= 6e4;
        this.word = am, this.lagUs = Xm, this.primed = !0, xm && this.atDefault() && (gm && Om > 0 && this.lags.add(nm, Om), "paced" === Qm ? this.frames.add("held") : "drawn" === Qm && this.frames.add("drawn"))
      }
      onPeekHeld(mm) {
        mm && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & vn.Db.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(mm) {
        return mm ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), zy)
      }
    }
    var Hy = Qm(54658);
    const me = {
      busyness: null,
      tasksPerMin: null,
      keptPerMin: null,
      replacedPerMin: null
    };
    class xe {
      constructor(mm) {
        this.source = mm, this.now = {
          results: 0,
          workerMs: 0,
          RK: 0,
          replaced: 0
        }, this.before = {
          results: 0,
          workerMs: 0,
          RK: 0,
          replaced: 0
        }, this.beforeMs = -1, this.generated = !1
      }
      snapshot(mm, xm) {
        if (!this.source(this.now)) return this.beforeMs = -1, me;
        const {
          now: Qm,
          before: am
        } = this, Xm = mm - this.beforeMs, Om = this.beforeMs < 0;
        if (this.before = Qm, this.now = am, this.beforeMs = mm, this.generated ||= Qm.results > 0, Om || Xm <= 0 || !xm || !this.generated) return me;
        const nm = mm => 6e4 * mm / Xm,
          gm = (0, Hy.c)(Qm.RK, am.RK),
          Ym = (0, Hy.c)(Qm.replaced, am.replaced),
          cm = gm + Ym > 0;
        return {
          busyness: Math.min(1, (0, Hy.c)(Qm.workerMs, am.workerMs) / Xm),
          tasksPerMin: nm((0, Hy.c)(Qm.results, am.results)),
          keptPerMin: cm ? nm(gm) : null,
          replacedPerMin: cm ? nm(Ym) : null
        }
      }
    }
    var Qe = Qm(44573);
    class ae {
      constructor(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => -1,
          am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
        this.tracker = mm, this.stalled = xm, this.lastBlockingLinkRead = Qm, this.firstDrawn = am, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new Qe.c
      }
      animationFrame() {
        this.gap.animationFrame()
      }
      paced() {
        this.gap.paced()
      }
      peeked(mm) {
        this.gap.ran(mm, "held:peek", mm)
      }
      frameTook(mm, xm, Qm, am, Xm) {
        const Om = Math.max(xm, Qm, am, Xm),
          nm = Om === Xm ? "held:draw" : Om === am ? "held:prep" : Om === Qm ? "held:tick" : "held:net";
        this.gap.ran(mm, nm, Om)
      }
      reset() {
        this.lastDrawnMs = -1, this.gap.pause()
      }
      newGame() {
        this.reset(), this.firstDrawnMs = -1
      }
      drawn(mm) {
        this.endGap(mm, !0)
      }
      unloading() {
        this.endGap(performance.now(), !1), this.reset()
      }
      paused(mm) {
        this.lastDrawnMs >= 0 && this.endGap(mm, !0, !1), this.reset()
      }
      endGap(mm, xm) {
        if ((!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && !this.tracker.isSampling()) return void this.reset();
        const Qm = this.tracker.limiterTelemetry.longAnimationFrameTracker,
          am = this.lastDrawnMs < 0 ? 0 : mm - this.lastDrawnMs;
        this.lastDrawnMs = mm, xm && this.firstDrawnMs < 0 && (this.firstDrawnMs = mm, this.firstDrawn(mm));
        const Xm = !this.stallPending && am > 5e3,
          Om = this.firstDrawnMs >= 0 && mm - this.firstDrawnMs <= Zy.b,
          nm = Xm ? this.gap.words(xm, mm, this.lastBlockingLinkRead(mm), Om) : "",
          gm = Xm ? this.gap.heldRunMs(xm, mm) : 0,
          Ym = Xm ? (0, Zy.o)(am, this.gap.heldRun) : "",
          cm = Xm ? this.gap.focusWord() : null,
          Km = Xm ? (0, Zy.w)(mm - this.firstDrawnMs) : "",
          ym = Xm ? this.gap.seenTimers(mm) : null;
        this.gap.restart(mm), this.stallPending || (null !== ym ? (this.stallPending = !0, Qm.endSpan(mm), setTimeout((() => {
          this.stallPending = !1;
          const mm = Qm.blockersSinceMark(),
            xm = null === mm ? Ym : (0, Zy.l)(am, mm, gm),
            Xm = `${(0,Zy.s)(am)} ${Km} ${xm}${null===cm?"":` ${cm}`}`;
          this.stalled(am, Qm.blockingSinceMark(), `${nm} ${Xm}`, ym, mm)
        }), 0)) : Qm.markFrame(mm))
      }
      stop() {
        this.gap.stop()
      }
    }
    var Xe = Qm(54662),
      Oe = Qm(896),
      ne = Qm(1977),
      ge = Qm(44754),
      Ye = Qm(44528);
    const ve = 5e3;
    class ce {
      constructor() {
        this.ms = 0, this.frames = 0, this.long = 0, this.stalls = 0
      }
      add(mm) {
        this.ms += mm, this.frames++, mm > Oe.gb && this.long++, mm >= Oe.ib && this.stalls++
      }
      get isLongEnough() {
        return this.ms >= 1e3
      }
      send(mm, xm) {
        this.isLongEnough && xm((0, Oe.Bc)(mm, {
          ms: this.ms,
          frames: this.frames,
          longFrames: this.long,
          stalls: this.stalls
        }), this.ms)
      }
      take(mm) {
        this.ms += mm.ms, this.frames += mm.frames, this.long += mm.long, this.stalls += mm.stalls, mm.reset()
      }
      reset() {
        this.ms = 0, this.frames = 0, this.long = 0, this.stalls = 0
      }
    }
    class Ke {
      constructor() {
        this.newer = new ce, this.older = new ce, this.newerEndedMs = -1
      }
      get ms() {
        return this.newer.ms + this.older.ms
      }
      add(mm, xm) {
        this.newer.add(mm), this.newerEndedMs = xm
      }
      release(mm, xm) {
        if (this.newer.ms < 1e3 && xm < this.newerEndedMs + 1e3) return;
        mm.take(this.older);
        const Qm = this.older;
        this.older = this.newer, this.newer = Qm
      }
      releaseAll(mm) {
        mm.take(this.older), mm.take(this.newer)
      }
      drop() {
        this.newer.reset(), this.older.reset()
      }
    }
    class ye {
      constructor() {
        this.after = new ce, this.lastMs = -1 / 0, this.firstSinceDrawnMs = 1 / 0, this.lastBeforeDrawnMs = -1 / 0
      }
      came(mm) {
        this.lastMs = mm, this.firstSinceDrawnMs = Math.min(this.firstSinceDrawnMs, mm)
      }
      get justCame() {
        return this.firstSinceDrawnMs !== 1 / 0
      }
      drawn() {
        this.lastBeforeDrawnMs = this.lastMs, this.firstSinceDrawnMs = 1 / 0
      }
      msBefore(mm, xm) {
        const Qm = (mm + xm) / 2;
        return mm - (this.firstSinceDrawnMs <= Qm ? this.firstSinceDrawnMs : this.lastBeforeDrawnMs)
      }
      reset() {
        this.after.reset(), this.lastMs = -1 / 0, this.firstSinceDrawnMs = 1 / 0, this.lastBeforeDrawnMs = -1 / 0
      }
    }
    class ee {
      constructor() {
        this.hits = new ye, this.kills = new ye, this.clear = new ce, this.before = new ce, this.held = new Ke, this.fought = !1, this.firstStartMs = -1, this.clearFromMs = -1 / 0, this.lastStartMs = -1
      }
      hit(mm) {
        this.hits.came(mm), this.foughtNow()
      }
      killed(mm) {
        this.kills.came(mm), this.foughtNow()
      }
      died(mm) {
        this.killed(mm), this.clearFromMs = 1 / 0
      }
      respawned(mm) {
        this.clearFromMs = mm + 2e3
      }
      drawn(mm, xm) {
        xm && this.firstStartMs < 0 && (this.firstStartMs = mm), xm && this.lastStartMs >= 0 && this.count(this.lastStartMs, mm), this.hits.drawn(), this.kills.drawn(), this.lastStartMs = xm ? mm : -1
      }
      cut() {
        this.lastStartMs = -1
      }
      get hasFight() {
        return this.hits.after.isLongEnough || this.kills.after.isLongEnough
      }
      take(mm) {
        const {
          hasFight: xm
        } = this;
        return xm && (this.hits.after.send("fight_after_hit", mm), this.kills.after.send("fight_after_kill", mm), this.held.releaseAll(this.clear), this.clear.send("fight_clear", mm), this.before.send("fight_before", mm), this.before.reset()), this.startOver(), xm
      }
      newGame() {
        this.startOver(), this.before.reset(), this.fought = !1, this.firstStartMs = -1, this.clearFromMs = -1 / 0
      }
      startOver() {
        this.hits.reset(), this.kills.reset(), this.clear.reset(), this.held.drop(), this.lastStartMs = -1
      }
      foughtNow() {
        this.held.drop(), this.fought = !0
      }
      count(mm, xm) {
        const Qm = xm - mm;
        if (Qm > ve) return;
        const am = this.hits.msBefore(mm, xm),
          Xm = this.kills.msBefore(mm, xm);
        am < 1e3 && this.hits.after.add(Qm), Xm < 1e3 && this.kills.after.add(Qm);
        this.hits.justCame || this.kills.justCame || Math.min(am, Xm) < 2e3 || mm < this.clearFromMs || (this.held.release(this.fought ? this.clear : this.before, xm), (this.fought ? this.wantsClear() : this.wantsBefore(mm)) && this.held.add(Qm, xm))
      }
      wantsClear() {
        return this.clear.ms + this.held.ms < Math.max(this.hits.after.ms, this.kills.after.ms)
      }
      wantsBefore(mm) {
        return mm >= this.firstStartMs + 1e4 && this.before.ms + this.held.ms < 6e4
      }
    }
    const Fe = Math.random() < .02,
      be = {
        begun: 0
      };

    function Ve(mm) {
      return Fe ? function(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : be;
        const Qm = new ee;
        let am = null,
          Xm = null;
        const Om = xm => {
            am ??= (0, ne.b)(), Qm[xm](mm.frameNowMs())
          },
          nm = (0, Im.m)((() => {
            Om("hit")
          })),
          gm = (0, tY.k)(vn.Wc.PlayerKilled, (mm => {
            const xm = (0, PY.j)(mm);
            (0, PY.b)(xm) && (0, ge.e)(xm.killerEId) && Om("killed")
          })),
          Ym = (0, tY.k)(vn.Wc.CustomKillfeed, (mm => {
            const xm = (0, PY.j)(mm);
            if ((0, PY.b)(xm) && (0, PY.b)(xm.victim) && (0, PY.b)(xm.killer)) {
              const {
                killer: mm,
                victim: Qm
              } = xm;
              void 0 !== Qm.eId && null !== Qm.eId && (0, ge.e)(mm.eId) && Om("killed")
            }
          })),
          cm = Ye.d.events.localPlayerAliveSet.watch((xm => {
            xm ? Qm.respawned(mm.frameNowMs()) : Om("died")
          })),
          Km = () => {
            Qm.take(((mm, xm) => {
              null !== Xm && (0, Lg.W)({
                milestone: "fight_ms",
                ms: xm,
                value: mm,
                location: Xm
              })
            })) && (am = null, Xm = null)
          },
          ym = () => {
            Km(), am = null
          };
        return {
          drawn: Om => {
            Qm.drawn(Om, mm.inGame() && !(0, Im.e)()), Qm.hasFight && null !== am && null === Xm && xm.begun < 8 && (Xm = am, xm.begun++, (0, Lg.W)({
              milestone: "fight_ms",
              ms: 0,
              value: Oe.eb,
              location: am
            }))
          },
          cut: () => {
            Qm.cut()
          },
          newGame: () => {
            Qm.newGame()
          },
          take: Km,
          gameLeft: ym,
          stop: () => {
            ym(), nm(), gm(), Ym(), cm()
          }
        }
      }(mm) : null
    }
    class De {
      constructor() {
        this.steps = [], this.cancel = null, this.waitingSinceMs = 0, this.onIdle = mm => {
          this.cancel = null;
          const xm = !0 === mm.didTimeout || performance.now() - this.waitingSinceMs >= 500;
          let Qm = !1;
          for (; this.steps.length > 0 && (mm.timeRemaining() >= 4 || !Qm && xm) && (this.runStep(), Qm = !0, (0, OX.c)()););
          Qm && (this.waitingSinceMs = performance.now()), this.schedule()
        }
      }
      start(mm) {
        this.drain(), this.steps = mm, this.waitingSinceMs = performance.now(), this.schedule()
      }
      drain() {
        this.unschedule();
        try {
          for (; this.steps.length > 0;) this.runStep()
        } catch (mm) {
          queueMicrotask((() => {
            throw mm
          }))
        }
      }
      runStep() {
        const mm = this.steps,
          xm = mm.shift();
        if (void 0 !== xm) try {
          xm() || this.steps !== mm || mm.unshift(xm)
        } catch (Qm) {
          throw this.steps = [], Qm
        }
      }
      schedule() {
        if (this.steps.length > 0 && null === this.cancel) {
          let mm = !1;
          const xm = Math.max(1, 500 - (performance.now() - this.waitingSinceMs)),
            Qm = (0, OX.d)((xm => {
              mm = !0, this.onIdle(xm)
            }), {
              timeoutMs: xm
            });
          mm || (this.cancel = Qm)
        }
      }
      unschedule() {
        var mm;
        null === (mm = this.cancel) || void 0 === mm || mm.call(this), this.cancel = null
      }
    }
    var ue = Qm(43),
      Pe = Qm(2282),
      te = Qm(13611),
      Je = Qm(42728);

    function Ae(mm, xm, Qm, am) {
      return Qm > mm.worstMs && (mm.worstMs = Qm, mm.worstVerdict = am), xm - mm.firstFrameMs > 500
    }
    var Ze = Qm(1361),
      ke = Qm(44548);

    function oe(mm) {
      let xm = (0, ke.B)(),
        Qm = null;
      const am = (0, ke.L)(((am, Xm) => {
        xm = am, xm ? mm.opened("open_lock") : ((0, ke.l)() && document.hasFocus() && mm.pressed(Xm), null !== Qm && (mm.opened(Qm), Qm = null))
      }));
      let Xm = Wa.e.get("menuStack");
      const Om = Ym.k.subscribe("appManagerUpdated|menuStack", (am => {
        const Om = function(mm, xm) {
          const Qm = (0, Ze.M)(xm);
          return null === Qm || mm.includes(Qm) ? null : "dialog" === Qm.kind ? "open_dialog" : "page" === Qm.kind && Qm.page === rQ.r.SHOP ? "open_shop" : "open_menu"
        }(Xm, am);
        Xm = am, null !== Om && (!xm || (0, ke.B)() ? mm.opened(Om) : Qm = Om)
      }));
      return () => {
        am(), Ym.k.unsubscribe(Om)
      }
    }
    class Se {
      constructor(mm) {
        this.deps = mm, this.controls = [], this.lastOpenMs = -1 / 0
      }
      opened(mm) {
        this.lastOpenMs = mm
      }
      add(mm, xm, Qm, am) {
        (function(mm) {
          return Oe.Xb.includes(mm)
        })(mm) && this.controls.push(this.picked(`${mm}:${xm}`, Qm, 1, am))
      }
      drawn(mm, xm, Qm) {
        if (!this.controls.some((xm => {
            let {
              atMs: Qm
            } = xm;
            return mm >= Qm
          }))) return;
        const am = xm <= ve && this.deps.inGame() && !this.deps.screenUp();
        this.controls = this.controls.flatMap((Xm => {
          if (mm < Xm.atMs) return [Xm];
          if (!am || Xm.atMs - this.lastOpenMs < 5e3) {
            const {
              value: xm,
              fromDrawnFrame: Qm,
              picks: am
            } = Xm;
            return am < 3 ? [this.picked(xm, Qm, am + 1, mm)] : []
          }
          return Xm.firstFrameMs < 0 && (Xm.firstFrameMs = Xm.fromDrawnFrame ? mm - xm : mm), Ae(Xm, mm, xm, Qm) ? (this.deps.report({
            milestone: "open_control_frame",
            ms: Xm.worstMs,
            value: `${Xm.value}:${Xm.worstVerdict}`
          }), []) : [Xm]
        }))
      }
      stop() {
        this.controls = []
      }
      picked(mm, xm, Qm, am) {
        return {
          value: mm,
          fromDrawnFrame: xm,
          picks: Qm,
          atMs: am + 5e3 + 6e4 * this.deps.random(),
          firstFrameMs: -1,
          worstMs: 0,
          worstVerdict: "frame_unknown"
        }
      }
    }
    var Te = Qm(1203);
    const re = new Set(["open_emote_wheel_undrawn", "open_emote_wheel_recent", "open_emote_wheel_idle", "open_third_person"]);
    const de = Math.random() < .02,
      se = 1e3,
      Ge = new Set(["forward", "backward", "left", "right", "sprint", "jump", "crouch"].flatMap((mm => ue.k[mm]))),
      fe = new Map;
    class he {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fe;
        this.deps = mm, this.page = xm, this.press = null, this.open = null, this.ending = null, this.emoteWheelAndZoom = null, this.controls = void 0, this.lastDrawnMs = -1 / 0, this.drewLast = !1, this.unlisten = null, this.onPointer = mm => {
          if ((0, Pe.u)(mm)) return;
          if (this.deps.taskBegan(), mm.target instanceof Element && null !== mm.target.closest(".JoystickZone")) return;
          const xm = mm.target instanceof HTMLCanvasElement;
          "pointerdown" !== mm.type && xm || (this.press = {
            atMs: mm.timeStamp,
            forLockOnly: xm
          })
        }, this.onKeyDown = mm => {
          this.deps.taskBegan(), mm.repeat || (this.press = {
            atMs: mm.timeStamp,
            forLockOnly: Ge.has(mm.code)
          })
        }, this.onKeyUp = mm => {
          this.deps.taskBegan(), "Escape" === mm.key && (this.press = {
            atMs: mm.timeStamp,
            forLockOnly: !0
          })
        }, this.controls = new Se(mm)
      }
      listen() {
        const mm = new AbortController,
          {
            signal: xm
          } = mm,
          Qm = [
            ["pointerdown", this.onPointer],
            ["pointerup", this.onPointer],
            ["click", this.onPointer],
            ["keydown", this.onKeyDown],
            ["keyup", this.onKeyUp]
          ];
        for (const [nm, gm] of Qm) window.addEventListener(nm, gm, {
          capture: !0,
          passive: !0,
          signal: xm
        });
        const am = ["pointerlockchange", "fullscreenchange"];
        for (const nm of am) window.addEventListener(nm, this.deps.taskBegan, {
          capture: !0,
          passive: !0,
          signal: xm
        });
        for (const nm of ["pointerdown", "pointerup", "click", "keydown", "keyup", ...am]) window.addEventListener(nm, this.deps.taskEnded, {
          passive: !0,
          signal: xm
        });
        const Xm = oe({
            pressed: mm => {
              this.press = {
                atMs: mm,
                forLockOnly: !1
              }
            },
            opened: mm => {
              this.opened(mm, performance.now())
            }
          }),
          Om = (0, Je.i)((() => {
            (0, Je.c)() && this.opened("open_chat", performance.now())
          }));
        this.emoteWheelAndZoom = function(mm) {
          let xm = -1 / 0,
            Qm = -1 / 0,
            am = !1,
            Xm = 0;
          const Om = Qm => {
              (am || 0 !== (4 & Qm.buttons) || Qm.altKey) && Qm.deltaY > 0 && Qm.target instanceof HTMLCanvasElement && Qm.timeStamp - xm > mm.maxNotchAgeMs && (xm = Qm.timeStamp)
            },
            nm = mm => {
              am = 0 !== (4 & mm.buttons), "mouseup" !== mm.type && am && 1 === mm.button && mm.target instanceof HTMLCanvasElement && (Qm = mm.timeStamp)
            },
            gm = (0, Te.e)("pointermove", (mm => {
              1 === mm.button && nm(mm)
            }));
          window.addEventListener("wheel", Om, {
            capture: !0,
            passive: !0
          }), window.addEventListener("mousedown", nm, {
            capture: !0,
            passive: !0
          }), window.addEventListener("mouseup", nm, {
            capture: !0,
            passive: !0
          });
          const cm = Ym.k.subscribe("cameraZoomSet", (Qm => {
            const am = Xm,
              Om = xm;
            Xm = Qm, xm = -1 / 0, am > 0 || Qm <= 0 || mm.leftFirstPerson(Om)
          }));
          return (0, te.I)((xm => {
            mm.emoteWheelOpened(function(mm) {
              return null === mm ? "open_emote_wheel_undrawn" : mm < 6e4 ? "open_emote_wheel_recent" : "open_emote_wheel_idle"
            }(xm), Qm)
          })), {
            forgetInput: () => {
              xm = -1 / 0, Qm = -1 / 0, am = !1
            },
            stop: () => {
              gm(), window.removeEventListener("wheel", Om, {
                capture: !0
              }), window.removeEventListener("mousedown", nm, {
                capture: !0
              }), window.removeEventListener("mouseup", nm, {
                capture: !0
              }), Ym.k.unsubscribe(cm), (0, te.I)(null)
            }
          }
        }({
          maxNotchAgeMs: se,
          emoteWheelOpened: (mm, xm) => {
            this.emoteWheelOpened(mm, xm, performance.now())
          },
          leftFirstPerson: mm => {
            this.leftFirstPerson(mm, performance.now())
          }
        }), this.unlisten = () => {
          var xm;
          mm.abort(), null === (xm = this.emoteWheelAndZoom) || void 0 === xm || xm.stop(), Xm(), Om()
        }
      }
      stop() {
        var mm;
        null === (mm = this.unlisten) || void 0 === mm || mm.call(this), this.unlisten = null, this.hidden(), this.controls.stop()
      }
      drawn(mm, xm) {
        const Qm = mm - this.lastDrawnMs;
        this.lastDrawnMs = mm, this.drewLast = !0, this.controls.drawn(mm, Qm, xm);
        const {
          open: am,
          ending: Xm
        } = this;
        if (null !== Xm && (this.ending = null, Qm <= ve && this.deps.inGame() && (Ae(Xm, mm, Qm, xm), this.reportWorst(Xm))), null !== am) {
          if (am.firstFrameMs < 0) {
            if (am.firstFrameMs = mm, Qm > ve || "open_third_person" === am.moment) return
          } else if (Qm > ve || !this.deps.inGame()) return void(this.open = null);
          Ae(am, mm, Qm, xm) && (this.reportWorst(am), this.open = null, this.controls.add(am.moment, am.turn, am.inDrawnFrame, mm))
        }
      }
      reportWorst(mm) {
        this.deps.report({
          milestone: "open_worst_frame",
          ms: mm.worstMs,
          value: `${mm.moment}:${mm.turn}:${mm.worstVerdict}`
        })
      }
      undrawn() {
        this.drewLast = !1
      }
      rendered(mm) {
        this.drewLast = !1;
        const {
          open: xm
        } = this;
        if (null === xm || xm.shown || xm.firstFrameMs < 0) return;
        xm.shown = !0;
        const Qm = mm - xm.pressMs;
        Qm > 5e3 ? this.open = null : this.deps.report({
          milestone: "open_draw",
          ms: Qm,
          value: `${xm.moment}:${xm.turn}`
        })
      }
      hidden() {
        var mm;
        this.open = null, this.ending = null, this.press = null, null === (mm = this.emoteWheelAndZoom) || void 0 === mm || mm.forgetInput(), this.lastDrawnMs = -1 / 0, this.drewLast = !1
      }
      opened(mm, xm) {
        if (this.controls.opened(xm), !this.deps.inGame()) return;
        const Qm = this.countOpen(mm),
          {
            press: am
          } = this;
        this.open = null, null === am || xm - am.atMs > se || am.forLockOnly && "open_lock" !== mm || this.watch(mm, Qm, am.atMs) && (this.press = null)
      }
      emoteWheelOpened(mm, xm, Qm) {
        var am, Xm;
        if (this.controls.opened(Qm), !this.deps.inGame()) return;
        const {
          open: Om
        } = this, nm = Math.max(null !== (am = null === (Xm = this.press) || void 0 === Xm ? void 0 : Xm.atMs) && void 0 !== am ? am : -1 / 0, xm);
        if (null !== Om && re.has(Om.moment) && Om.pressMs === nm) return;
        const gm = this.countOpen(mm);
        (null === Om || re.has(Om.moment)) && (this.open = null, Qm - nm <= se && this.watch(mm, gm, nm))
      }
      leftFirstPerson(mm, xm) {
        if (this.controls.opened(xm), !this.deps.inGame()) return;
        const {
          open: Qm
        } = this;
        if (null !== Qm && re.has(Qm.moment) && (this.ending = Qm, this.open = null), xm - mm > se) return;
        const am = this.countOpen("open_third_person");
        null === this.open && this.watch("open_third_person", am, mm)
      }
      countOpen(mm) {
        var xm;
        const Qm = null !== (xm = this.page.get(mm)) && void 0 !== xm ? xm : {
          seen: 0,
          timed: 0
        };
        return this.page.set(mm, Qm), {
          counts: Qm,
          turn: 0 === Qm.seen++ ? "turn_first" : "turn_later"
        }
      }
      watch(mm, xm, Qm) {
        let {
          counts: am,
          turn: Xm
        } = xm;
        if (am.timed >= 3) return !1;
        am.timed++;
        const Om = this.drewLast && this.deps.inFrame() && "open_third_person" !== mm;
        return this.open = {
          moment: mm,
          turn: Xm,
          inDrawnFrame: Om,
          pressMs: Qm,
          firstFrameMs: Om ? this.lastDrawnMs : -1,
          shown: !1,
          worstMs: 0,
          worstVerdict: "frame_unknown"
        }, !0
      }
    }
    var Ue = Qm(2162),
      Ne = Qm(989),
      we = Qm(8522),
      Ie = Qm(44760);
    const Ee = {
      webgpu: "webgpu",
      webgl: "webgl2",
      webgl1: "webgl1"
    };
    class Be {
      constructor(mm) {
        this.deps = mm, this.hiddenAtMs = -1, this.hiddenFromStart = void 0, this.menuSeen = !1, this.sent = 0, this.show = null, this.shows = 0, this.hiddenAtMs = mm.startedHiddenAtMs, this.hiddenFromStart = mm.startedHiddenAtMs >= 0
      }
      visibilityChanged(mm, xm) {
        if (mm) return this.end(xm, !0), this.hiddenAtMs = xm, void(this.hiddenFromStart = !1);
        if (this.hiddenAtMs < 0) return;
        const Qm = xm - this.hiddenAtMs,
          am = this.hiddenFromStart,
          Xm = am ? Ie.f : this.deps.hideCauses.causeAt(this.hiddenAtMs);
        this.hiddenAtMs = -1, this.hiddenFromStart = !1, this.shows = Math.min(this.shows + 1, 5), this.deps.hideCauses.shown(xm);
        const Om = this.deps.menuOpen(),
          nm = Om && !this.menuSeen;
        this.menuSeen ||= Om, !this.deps.sampled || Qm < 1e3 || this.sent >= 5 || (this.show = {
          showMs: xm,
          hiddenMs: Qm,
          showIndex: this.shows,
          hideCause: Xm,
          startedHidden: am,
          menuOpen: Om,
          firstMenuShow: nm,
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
      animationFrame(mm) {
        this.deps.sampled && !this.menuSeen && (this.menuSeen = this.deps.menuOpen());
        const xm = this.show;
        if (null !== xm) {
          if (xm.firstRafMs < 0) xm.firstRafMs = mm;
          else {
            const Qm = mm - xm.lastRafMs;
            xm.firstGapMs < 0 && (xm.firstGapMs = Qm), xm.longestGapMs = Math.max(xm.longestGapMs, Qm)
          }
          xm.lastRafMs = mm, mm - xm.showMs >= 2e3 && this.end(mm, !1)
        }
      }
      frameRan(mm, xm) {
        const Qm = this.show;
        null !== Qm && ("skipped" === xm ? Qm.frameSkipped = !0 : (0, we.e)(xm) && Qm.coreRenderUs < 0 && (Qm.coreRenderUs = mm.headerWord(vn.gb.RenderUs)))
      }
      stop() {
        var mm, xm;
        null === (mm = this.show) || void 0 === mm || null === (xm = mm.longFrames) || void 0 === xm || xm.stop(), this.show = null, this.deps.hideCauses.stop()
      }
      end(mm, xm) {
        const Qm = this.show;
        if (null === Qm) return;
        this.show = null, this.sent++;
        const am = {
          hidden_ms: Math.round(Qm.hiddenMs),
          window_ms: Math.round(mm - Qm.showMs),
          show_index: Qm.showIndex
        };
        Number.isNaN(Qm.hideCause.blurToHideMs) || (am.blur_to_hide_ms = Math.round(Qm.hideCause.blurToHideMs)), Number.isNaN(Qm.hideCause.lockLossToHideMs) || (am.lock_loss_to_hide_ms = Math.round(Qm.hideCause.lockLossToHideMs)), Qm.firstRafMs >= 0 && (am.show_to_first_raf_ms = Math.round(Math.max(0, Qm.firstRafMs - Qm.showMs))), Qm.firstGapMs >= 0 && (am.first_gap_ms = Math.round(Qm.firstGapMs), am.longest_gap_2s_ms = Math.round(Qm.longestGapMs)), null !== Qm.longFrames && (am.loaf_blocking_2s_ms = Math.round(Qm.longFrames.blockingBetween(Qm.showMs, Math.min(mm, Qm.showMs + 2e3))), Qm.longFrames.stop()), Qm.coreRenderUs >= 0 && (am.core_render_us = Qm.coreRenderUs), this.deps.send({
          values: am,
          context: {
            client: "wasm",
            renderer: Ee[this.deps.backend],
            device_lost: String(this.deps.renderLosses() !== Qm.lossesAtShow),
            frame_skipped: String(Qm.frameSkipped),
            menu_open_at_show: String(Qm.menuOpen),
            first_menu_show_this_page: String(Qm.firstMenuShow),
            in_game: String(Qm.inGame),
            rehid: String(xm),
            started_hidden: String(Qm.startedHidden),
            hide_reason: Qm.hideCause.reason
          }
        })
      }
    }

    function pe() {
      var mm, xm;
      if ("undefined" === typeof PerformanceObserver || null === (mm = null === (xm = PerformanceObserver.supportedEntryTypes) || void 0 === xm ? void 0 : xm.includes("long-animation-frame")) || void 0 === mm || !mm) return null;
      const Qm = [],
        am = mm => {
          Qm.push(...mm)
        },
        Xm = new PerformanceObserver((mm => {
          am(mm.getEntries())
        }));
      return Xm.observe({
        type: "long-animation-frame"
      }), {
        blockingBetween(mm, xm) {
          am(Xm.takeRecords());
          let Om = 0;
          for (const am of Qm) am.startTime + am.duration > mm && am.startTime < xm && (Om += am.blockingDuration);
          return Om
        },
        stop() {
          Xm.disconnect()
        }
      }
    }
    var le = Qm(39642),
      Me = Qm(44563);
    var ie = Qm(6675),
      We = Qm(4765),
      je = Qm(811),
      qe = Qm(892),
      ze = Qm(936),
      Le = Qm(941),
      Ce = Qm(7520),
      Re = Qm(7492),
      He = Qm(765),
      mF = Qm(6529),
      xF = Qm(7954),
      QF = Qm(42585),
      aF = Qm(6444),
      XF = Qm(42395),
      OF = Qm(42346),
      nF = Qm(39637);
    const gF = {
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
    class YF {
      constructor(mm) {
        this.update = mm, this.data = {}, this.fields = (vF ??= (0, We.f)(), vF), this.next = 0, this.deviceLabels = void 0, this.deviceLabels = (0, Ce.b)({
          refreshHz: mm.frame.refreshHz,
          msaa: mm.shell.msaa(),
          autoMsaaOff: (0, nF.e)()
        })
      }
      step(mm) {
        const xm = Math.min(this.fields.length, this.next + mm);
        for (; this.next < xm; this.next++) {
          const mm = this.fields[this.next].name;
          this.data[mm] = cF(mm, this.update, this.deviceLabels)
        }
        return this.next === this.fields.length
      }
    }
    let vF = null;

    function cF(mm, xm, Qm) {
      var am, Xm, Om, nm, gm;
      const {
        shell: Ym,
        frame: cm,
        pacing: Km,
        fps: ym,
        initialFps: em,
        lightFailures: Fm,
        colyseusPing: bm,
        page: Vm,
        spotDrawn: Dm,
        worn: um,
        worldgen: Pm
      } = xm, {
        canvas: tm
      } = Ym;
      let Jm;
      if ((0, je.Kb)(mm)) Jm = (0, My.d)(mm);
      else if ((0, My.k)(mm)) Jm = Vm[mm];
      else if ((0, Ce.c)(mm)) Jm = Qm[mm];
      else switch (mm) {
        case "fps":
          Jm = ym;
          break;
        case "CY":
          Jm = em;
          break;
        case "Qv":
          Jm = (0, HK.w)((0, Me.c)().n);
          break;
        case "av":
          Jm = Math.max(tm.width, tm.height);
          break;
        case "Xv":
          Jm = Math.min(tm.width, tm.height);
          break;
        case "Ov":
          Jm = navigator.hardwareConcurrency || null;
          break;
        case "nv":
          Jm = (0, SY.getWebGpuSupported)();
          break;
        case "gv":
          Jm = null === Ym.fallbackReason ? null : gF[Ym.fallbackReason];
          break;
        case "Yv":
          Jm = cm.cpuFrameMs;
          break;
        case "vv":
          Jm = cm.refreshHz;
          break;
        case "cv":
          Jm = cm.cpuBottleneck;
          break;
        case "Kv":
          Jm = cm.frameIntervalCv;
          break;
        case "yv":
          Jm = cm.frameMs;
          break;
        case "ev":
          Jm = cm.tickMs;
          break;
        case "Jv":
          Jm = cm.mainBusyShare;
          break;
        case "Av":
          Jm = cm.mainProbeDelayMs;
          break;
        case "Fv":
          Jm = cm.longAnimationFramesPerMin;
          break;
        case "bv":
          Jm = cm.longAnimationFrameTimeShare;
          break;
        case "Vv":
          Jm = cm.longAnimationFrameScriptShare;
          break;
        case "Dv":
          Jm = cm.framesOver50msPerMin;
          break;
        case "uv":
          Jm = cm.framesOver100msPerMin;
          break;
        case "Pv":
          Jm = cm.missedFramesPerMin;
          break;
        case "tv":
          Jm = cm.missedFramesMainIdlePerMin;
          break;
        case "Zv":
          Jm = cm.gpuPassMs;
          break;
        case "kv":
          Jm = cm.gpuSubmitToDoneMs;
          break;
        case "ov":
          Jm = Km.lagP50Ms;
          break;
        case "Sv":
          Jm = Km.lagP90Ms;
          break;
        case "Tv":
          Jm = Km.heldShare;
          break;
        case "Bv":
          Jm = (0, Fy.g)(Fm);
          break;
        case "xv":
          Jm = bm;
          break;
        case "rv":
        case "dv":
        case "sv":
        case "Gv":
        case "fv":
        case "hv":
        case "Uv":
        case "Nv":
        case "wv":
        case "Iv":
        case "Ev":
        case "Wv":
        case "jv":
          Jm = null;
          break;
        case "pv":
          Jm = Pm.busyness;
          break;
        case "lv":
          Jm = Pm.tasksPerMin;
          break;
        case "Mv":
          Jm = Pm.keptPerMin;
          break;
        case "iv":
          Jm = Pm.replacedPerMin;
          break;
        case "qv":
          Jm = um.wearers;
          break;
        case "bc":
          Jm = (0, SY.getPlatformType)();
          break;
        case "Vc":
          Jm = (0, SY.getGpuVendor)();
          break;
        case "Dc":
          Jm = XF.c[Ym.backend];
          break;
        case "uc":
          Jm = (0, He.c)();
          break;
        case "Pc":
          Jm = (0, SY.getOperatingSystem)();
          break;
        case "tc":
          Jm = (0, SY.getTrafficSource)();
          break;
        case "Jc":
          Jm = null !== (am = Wa.e.get("gameEntrySource")) && void 0 !== am ? am : qe.g;
          break;
        case "Ac":
          Jm = null !== (Xm = cm.frameLimiter) && void 0 !== Xm ? Xm : qe.g;
          break;
        case "Zc":
          Jm = (0, ze.k)();
          break;
        case "kc":
          Jm = null !== (Om = (0, Le.f)()) && void 0 !== Om ? Om : qe.g;
          break;
        case "oc":
          Jm = (0, ze.e)(tm.width, tm.height);
          break;
        case "Sc":
          Jm = (0, We.j)(-(new Date).getTimezoneOffset());
          break;
        case "Uc":
          Jm = null !== (nm = Ym.fallbackReason) && void 0 !== nm ? nm : qe.g;
          break;
        case "Ic":
          Jm = "ready";
          break;
        case "Ec":
          Jm = (0, SY.getSoftwareRenderer)();
          break;
        case "rc":
          Jm = (0, mF.e)();
          break;
        case "dc":
          Jm = (0, xF.f)().replayState;
          break;
        case "sc":
          Jm = (0, xF.f)().replaySelection;
          break;
        case "Gc":
          Jm = null !== Ym.shaderPackReach() ? "true" : "false";
          break;
        case "fc":
          Jm = QF.shaderPackPage.presetLabel(null !== Ym.shaderPackReach());
          break;
        case "hc": {
          const mm = Ym.shaderPackImpl();
          Jm = null === mm ? "none" : (0, OF.i)(mm, Dm);
          break
        }
        case "Bc":
          Jm = null !== (gm = Ym.shaderPackReach()) && void 0 !== gm && gm.sceneDepth ? "true" : "false";
          break;
        case "lc":
          Jm = (0, OF.m)(Ym.shaderPackReach());
          break;
        case "Mc":
          Jm = (0, aF.b)();
          break;
        case "Wc":
          Jm = Ne.B;
          break;
        case "Hc":
          Jm = (0, My.o)();
          break;
        case "mK":
          Jm = Re.c;
          break;
        case "xK":
          Jm = um.shownBand;
          break;
        case "QK":
          Jm = um.nearBand;
          break;
        case "Tc": {
          const mm = Ym.pM();
          Jm = null === mm ? qe.g : String(mm);
          break
        }
        case "Nc":
        case "wc":
          Jm = qe.g;
          break;
        default:
          throw new Error(`Unhandled field name: ${mm}`)
      }
      if (void 0 === Jm) throw new Error(`Metric ${mm} has no value`);
      return Jm
    }

    function KF(mm) {
      return new yF(mm)
    }
    class yF {
      constructor(mm) {
        var xm, am, Xm;
        this.shell = mm, this.tracker = new py, this.gpu = new qy, this.pacing = new Ry, this.worldgen = void 0, this.flushTimer = void 0, this.sending = new De, this.firstFlushPoll = null, this.inGameAtLastFlush = !1, this.ranSinceFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.spotFramesAtLastFlush = null, this.unsentPage = null, this.game = null, this.joinedSinceNone = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new Wy, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.gameJoinedMs = 0, this.mainStall = new ae(this.tracker, ((mm, xm, Qm, am, Xm) => {
          this.shell.mainStalled(mm, xm, Qm, am, Xm)
        }), (mm => this.shell.xW(mm)), (mm => {
          this.shell.firstDrawn(mm)
        })), this.showFrames = void 0, this.opens = void 0, this.fights = void 0, this.pollFirstFlush = () => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || this.flush(), this.stopFirstFlushPoll())
        }, this.onVisibility = mm => {
          var xm, Qm;
          (this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now()), this.showFrames.visibilityChanged(document.hidden, mm.timeStamp), document.hidden) && (null === (xm = this.opens) || void 0 === xm || xm.hidden(), null === (Qm = this.fights) || void 0 === Qm || Qm.take(), this.ranSinceFlush = !1, this.sending.drain(), this.shell.sendWrittenCmds())
        }, this.onBeforeUnload = () => {
          var mm;
          this.mainStall.unloading(), null === (mm = this.fights) || void 0 === mm || mm.cut()
        }, this.onPageHide = () => {
          var mm;
          null === (mm = this.fights) || void 0 === mm || mm.take(), this.sending.drain()
        }, this.showFrames = function(mm) {
          const xm = Ay.thisPageLoadSampled;
          let Qm = 0;
          xm && "webgpu" !== mm.backend && mm.canvas.addEventListener("webglcontextlost", (() => {
            Qm++
          }));
          const am = new Ie.c,
            Xm = new Be({
              sampled: xm,
              backend: mm.backend,
              menuOpen: Ue.s,
              inGame: () => mm.inGame(),
              renderLosses: () => Qm + Ne.E.inPage(),
              startedHiddenAtMs: document.hidden ? performance.now() : -1,
              longFrames: pe,
              hideCauses: am,
              send: mm => {
                let {
                  values: xm,
                  context: Qm
                } = mm;
                (0, Ay.logClientMeasurement)("tab_show_frames", xm, Qm)
              }
            });
          return xm && am.listen(), Xm
        }(mm), this.opens = function(mm, xm) {
          if (!de) return null;
          const Qm = new he({
            inGame: () => mm.inGame(),
            inFrame: () => mm.inFrame(),
            screenUp: () => Wa.e.get("menuStack").length > 0 || (0, Je.c)() || (0, te.c)(),
            random: Math.random,
            taskBegan: () => {
              xm.missedFrames.onTask(performance.now())
            },
            taskEnded: () => {
              xm.missedFrames.onTaskEnd(performance.now())
            },
            report: Lg.W
          });
          return Qm.listen(), xm.judgeFrames((mm => {
            Qm.rendered(mm)
          })), Qm
        }(mm, this.tracker.limiterTelemetry), this.fights = Ve(mm), this.worldgen = new xe(mm.readWorldgenCounts), (0, le.j)(mm.backend, mm.canvas, mm.adapterVendor), this.tracker.start((() => !mm.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), window.addEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), xm = "wasm", am = () => {
          const {
            n: xm,
            sampleCount: Qm
          } = (0, Me.c)();
          return `${mm.backend}, quality steps aim at up to ${ie.b.target.maxFps} fps, pixel n ${xm}, msaa ${Qm}`
        }, Xm = xm => {
          xm.setLoadCounts(mm.readLoadCounts), this.frameDebug = xm, null !== this.game && xm.joined(!0, this.gameJoinedMs)
        }, (0, JX.o)("frame") && Qm.e(44).then((() => Qm(65813))).then((mm => {
          let {
            startFrameDebug: Qm
          } = mm;
          Xm(Qm(xm, am()))
        }), (mm => {
          console.error("[debug:frame] the frame topic didn't load", mm)
        })), this.flushTimer = setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), this.armFirstFlushPoll()
      }
      animationFrame(mm) {
        var xm;
        this.mainStall.animationFrame(), this.showFrames.animationFrame(mm), this.tracker.onAnimationFrame(mm), null === (xm = this.frameDebug) || void 0 === xm || xm.animationFrame()
      }
      lastAnsweredPing() {
        return this.ping.lastAnswered()
      }
      sendsWent(mm, xm, Qm) {
        this.ping.onFrame(mm.headerWord(vn.gb.PingSent), xm), this.sendsStartMs = xm, this.sendsEndMs = Qm
      }
      frameRan(mm, xm, Qm, am) {
        var Xm, Om, nm;
        this.ping.onFrame(mm.headerWord(vn.gb.PingSent), Qm);
        const gm = this.tracker;
        this.pacing.onFrame(mm, gm.isSampling(), am);
        const Ym = mm.headerWord(vn.gb.TickUs) / 1e3 + (0, tn.C)();
        var cm;
        (gm.qP(Ym), this.showFrames.frameRan(mm, am), null !== this.game) && (null === (cm = this.frameDebug) || void 0 === cm || cm.inGame());
        const Km = this.sendsStartMs >= xm ? this.sendsEndMs - this.sendsStartMs : 0,
          ym = Math.max(0, Qm - xm - Ym - Km);
        if ("drawn" !== am) {
          var em, Fm;
          if (null === (em = this.frameDebug) || void 0 === em || em.wasmFrame(mm, xm, Qm, am, gm.isSampling(), Ym), gm.limiterTelemetry.missedFrames.onUndrawnFrame(xm, Qm), null === (Fm = this.opens) || void 0 === Fm || Fm.undrawn(), "paced" === am) this.pacedCpuMs += ym, this.mainStall.paced();
          else if ("skipped" === am) {
            var bm;
            this.mainStall.reset(), null === (bm = this.fights) || void 0 === bm || bm.cut()
          }
          return void this.frameTook(mm, Qm - xm, Ym)
        }
        this.followGame(), null === (Xm = this.frameDebug) || void 0 === Xm || Xm.wasmFrame(mm, xm, Qm, am, gm.isSampling(), Ym), this.mainStall.drawn(xm), this.frameTook(mm, Qm - xm, Ym), gm.onFrameStart(xm), null === (Om = this.opens) || void 0 === Om || Om.drawn(xm, gm.limiterTelemetry.missedFrames.verdict), null === (nm = this.fights) || void 0 === nm || nm.drawn(xm);
        this.gpu.onFrame(mm.headerWord(vn.gb.GpuSampled), mm.headerWord(vn.gb.GpuTimed), mm.headerWord(vn.gb.GpuFrameUs), gm.isSampling()) && gm.onGpuSampleStarted(), gm.onFrameCpu(ym + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(xm)
      }
      frameTook(mm, xm, Qm) {
        this.mainStall.frameTook(xm, mm.headerWord(vn.gb.NetDrainUs) / 1e3, Qm, mm.headerWord(vn.gb.RenderPrepUs) / 1e3, mm.headerWord(vn.gb.RenderDrawUs) / 1e3)
      }
      peeked(mm, xm) {
        this.mainStall.peeked(xm - mm)
      }
      framePaced() {
        var mm;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (mm = this.frameDebug) || void 0 === mm || mm.wasmPeekPaced(this.tracker.isSampling())
      }
      joinedGameChanging() {
        null === this.shell.joinedGame() && (this.joinedSinceNone = !0), this.shell.canSend() && this.sending.drain(), this.armFirstFlushPoll()
      }
      stop() {
        var mm, xm, Qm;
        clearInterval(this.flushTimer), this.stopFirstFlushPoll(), this.sending.drain(), null === (mm = this.frameDebug) || void 0 === mm || mm.left(), document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), window.removeEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), this.mainStall.stop(), this.showFrames.stop(), null === (xm = this.opens) || void 0 === xm || xm.stop(), null === (Qm = this.fights) || void 0 === Qm || Qm.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const mm = this.shell.joinedGame();
        if (mm !== this.game) {
          var xm;
          const Om = null === this.game;
          if (this.game = mm, null !== mm) {
            var Qm;
            const mm = Om || this.joinedSinceNone;
            mm && (this.gameJoinedMs = performance.now()), null === (Qm = this.frameDebug) || void 0 === Qm || Qm.joined(mm)
          } else {
            var am;
            null === (am = this.frameDebug) || void 0 === am || am.left()
          }
          var Xm;
          if (this.joinedSinceNone = !1, this.tracker.snapshotAndReset(), null === (xm = this.fights) || void 0 === xm || xm.gameLeft(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.armFirstFlushPoll(), this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, Om) this.mainStall.newGame(), null === (Xm = this.fights) || void 0 === Xm || Xm.newGame();
          else this.mainStall.reset()
        }
        return null !== mm
      }
      armFirstFlushPoll() {
        this.firstFlushPoll ??= setInterval(this.pollFirstFlush, 250)
      }
      stopFirstFlushPoll() {
        null !== this.firstFlushPoll && (clearInterval(this.firstFlushPoll), this.firstFlushPoll = null)
      }
      countFpsFrame(mm) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = mm
        }
        this.fpsFrames++;
        const xm = mm - this.fpsSpanStartMs;
        if (!(xm < iy.e)) {
          if (!document.hidden) {
            const Qm = 1e3 * this.fpsFrames / xm;
            this.firstSpanFps ??= Qm, this.initialFps = this.firstSpanFps, this.fpsOverTime = Qm, (0, yn.i)({
              fps: Qm,
              startMs: this.fpsSpanStartMs,
              endMs: mm
            })
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = mm
        }
      }
      flush() {
        this.sending.drain();
        const mm = this.followGame(),
          {
            cpuFrameMs: xm,
            refreshHz: Qm,
            cpuBottleneck: am,
            frameIntervalCv: Xm,
            ...Om
          } = this.tracker.snapshotAndReset(),
          nm = this.shell.inGame(),
          gm = nm && this.inGameAtLastFlush,
          Ym = gm ? Om : function(mm) {
            let {
              frameLimiter: xm
            } = mm;
            return {
              ...wy,
              frameLimiter: null === xm ? null : "unknown"
            }
          }(Om),
          cm = this.pacing.snapshotAndReset(gm),
          Km = (0, Xe.k)();
        this.inGameAtLastFlush = nm;
        const ym = this.shell.canSend(),
          em = this.worldgen.snapshot(performance.now(), this.ranSinceFlush && ym);
        this.ranSinceFlush = !document.hidden && ym, this.pendingLightFailures += this.shell.takeFailedMeshJobs();
        const Fm = this.shell.shaderPackSpotFrames(),
          bm = this.spotFramesAtLastFlush,
          Vm = null !== Fm && null !== bm && Fm !== bm && Fm > 0;
        if (this.spotFramesAtLastFlush = Fm, !mm || !ym) return;
        const Dm = !this.hasFlushedSinceConnect;
        this.hasFlushedSinceConnect = !0;
        const um = performance.now(),
          tm = (0, My.A)((0, My.y)(um), this.unsentPage),
          Jm = new YF({
            shell: this.shell,
            frame: {
              cpuFrameMs: xm,
              refreshHz: Qm,
              cpuBottleneck: am,
              frameIntervalCv: Xm,
              ...Ym
            },
            pacing: cm,
            fps: this.fpsOverTime,
            initialFps: this.initialFps,
            lightFailures: this.pendingLightFailures,
            colyseusPing: this.ping.take(),
            page: tm,
            spotDrawn: Vm,
            worn: Km,
            worldgen: em
          }),
          Am = this.game;
        let Zm = null,
          km = !1;
        this.sending.start([() => Jm.step(40), () => (Zm = function(mm) {
          const xm = (0, SQ.h)((0, vO.i)(mm)),
            Qm = new Uint8Array(Pm.be.BYTES + xm.length);
          return new DataView(Qm.buffer).setUint16(0, vO.e.AnalyticsUpdate, !0), Qm.set(xm, Pm.be.BYTES), Qm
        }(Jm.data), !0), () => (km = null !== Zm && this.send(Am, tm, Zm), !0), () => (km && (0, My.v)(Jm.data, "wasm", um), !0)]), (document.hidden || Dm) && this.sending.drain()
      }
      send(mm, xm, Qm) {
        return this.shell.joinedGame() === mm && this.shell.canSend() ? function(mm, xm, Qm) {
          return (0, gO.e)(), mm(Pm.l.Send, xm, Qm)
        }(this.shell.writeCmd, Dm.xd, Qm) ? (this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, Fy.f), !0) : (this.unsentPage = xm, 0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"), !1) : (this.unsentPage = xm, !1)
      }
    }
    var eF = Qm(1851),
      FF = Qm(1117),
      bF = Qm(1210),
      VF = Qm(822),
      DF = Qm(42745),
      uF = Qm(8336);
    const PF = new Set(["forward", "backward", "left", "right"].flatMap((mm => ue.k[mm]))),
      tF = new Set(["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"]);
    class JF {
      constructor(mm) {
        this.deps = mm, this.held = new Set, this.keys = new Set, this.since = null, this.maxSpeed = 0, this.padInHold = !1, this.padHolds = 0, this.stillHolds = 0, this.reported = !1
      }
      get timing() {
        return null !== this.since
      }
      get done() {
        return this.reported
      }
      keyDown(mm, xm, Qm) {
        const am = AF(mm, xm);
        !this.reported && null !== am && this.deps.inTouchLayout() && (this.held.add(am), this.keys.add(`${mm||"none"}/${xm}`), this.since ??= Qm)
      }
      keyUp(mm, xm) {
        const Qm = AF(mm, xm);
        null !== Qm && this.held.delete(Qm), 0 === this.held.size && this.endHold()
      }
      releaseAll() {
        this.held.clear(), this.endHold()
      }
      endHold() {
        this.since = null, this.maxSpeed = 0, this.padInHold = !1
      }
      sample(mm) {
        if (this.reported || null === this.since) return;
        const xm = this.deps.inTouchLayout() && !this.deps.joystickPushed() ? this.deps.speed() : null;
        if (null === xm) return void this.releaseAll();
        if (mm - this.since >= 500 && (this.maxSpeed = Math.max(this.maxSpeed, xm)), this.padInHold ||= this.deps.padActive(), mm - this.since < 1500) return;
        const Qm = this.maxSpeed > .5;
        this.padInHold && this.padHolds++, Qm || this.stillHolds++, (Qm || this.stillHolds >= 3) && (this.reported = !0, this.deps.report({
          moved: Qm,
          keys: [...this.keys].join(","),
          holds: this.stillHolds + (Qm ? 1 : 0),
          maxSpeed: this.maxSpeed,
          padHolds: this.padHolds
        })), this.releaseAll()
      }
    }

    function AF(mm, xm) {
      if ("" !== mm) return PF.has(mm) ? mm : null;
      const Qm = xm.toLowerCase();
      return tF.has(Qm) ? Qm : null
    }

    function ZF() {
      const mm = [..."function" === typeof navigator.getGamepads ? navigator.getGamepads() : []].flatMap((mm => mm ? [mm.id.slice(0, 60)] : []));
      return mm.length > 0 ? mm.join(" | ") : "none"
    }

    function kF(mm) {
      const xm = mm.moved ? "touch layout walk keys moved" : "touch layout walk keys still";
      (0, Ay.logClientLineFromEveryPage)(xm, {
        ...(0, bF.b)(),
        client: "wasm",
        keys: mm.keys.slice(0, 120),
        holds: String(mm.holds),
        max_speed: mm.maxSpeed.toFixed(2),
        active_device: Wa.e.get("activeInputDevice"),
        pads: ZF().slice(0, 160),
        pad_holds: String(mm.padHolds),
        focused: String(document.hasFocus()),
        site: VF.siteUsed,
        mobile: String((0, SY.isMobile)()),
        uc: (0, He.c)(),
        android: String((0, FF.b)(navigator.userAgent, navigator.platform)),
        android_webview: String((0, FF.h)(navigator.userAgent))
      })
    }

    function oF(mm) {
      const xm = new JF({
        speed: () => function(mm) {
          if (null === mm || void 0 === mm || !mm.isCoreRunning || !mm.localPlayerAlive()) return null;
          const xm = mm.api.apiView;
          return Math.hypot(Pm.u.localVel(xm, 0, 0), Pm.u.localVel(xm, 0, 2))
        }(mm()),
        inTouchLayout: () => Wa.e.get("isTouchScreen") && "inGame" === Wa.e.get("gameState") && !(0, Ue.s)(),
        joystickPushed: DF.e,
        padActive: eF.k,
        report: kF
      });
      let Qm = 0;
      const am = () => {
          window.clearInterval(Qm), Qm = 0
        },
        Xm = mm => {
          mm.repeat || (0, uF.d)(mm.target) || (xm.keyDown(mm.code, mm.key, performance.now()), xm.timing && 0 === Qm && (Qm = window.setInterval((() => {
            xm.sample(performance.now()), xm.done ? gm() : xm.timing || am()
          }), 100)))
        },
        Om = mm => {
          xm.keyUp(mm.code, mm.key)
        },
        nm = () => {
          xm.releaseAll()
        };
      window.addEventListener("keydown", Xm, {
        capture: !0,
        passive: !0
      }), window.addEventListener("keyup", Om, {
        capture: !0,
        passive: !0
      }), window.addEventListener("blur", nm);
      const gm = () => {
        am(), window.removeEventListener("keydown", Xm, {
          capture: !0
        }), window.removeEventListener("keyup", Om, {
          capture: !0
        }), window.removeEventListener("blur", nm)
      };
      return gm
    }
    var SF = Qm(10470);
    const TF = (0, aa.l)("Noticeboard"),
      rF = (0, aa.l)("Standing Noticeboard|meta|rot4|lrud");

    function dF(mm) {
      return TF <= mm && mm <= rF
    }
    const sF = new Uint8Array(rF - TF + 1);
    for (let Yb = TF; Yb <= rF; Yb++) sF[Yb - TF] = (0, SF.o)(aa.k[Yb].meta.metaStr);
    const GF = 64,
      fF = GF * GF,
      [hF, UF, NF, wF] = [0, 1, 2, 3];

    function IF(mm) {
      var xm, Qm;
      return "string" === typeof(null === mm || void 0 === mm || null === (xm = mm.persisted) || void 0 === xm || null === (Qm = xm.shared) || void 0 === Qm ? void 0 : Qm.text)
    }

    function EF(mm, xm) {
      let [Qm, , am] = xm;
      const [Xm, , Om] = SF.u[mm][UF];
      return Qm * Xm + am * Om
    }

    function BF(mm, xm, Qm) {
      return Qm[1] - xm[1] || EF(mm, xm) - EF(mm, Qm)
    }

    function pF(mm, xm, Qm, am, Xm) {
      var Om;
      let nm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : mm(xm[0], xm[1], xm[2]);
      if (!(sF[nm - TF] & 1 << Qm)) return null;
      const [gm, Ym, cm] = SF.u[Xm][Qm], Km = [xm[0] + gm, xm[1] + Ym, xm[2] + cm], ym = mm(Km[0], Km[1], Km[2]), em = null === (Om = aa.k[ym]) || void 0 === Om ? void 0 : Om.meta;
      return (null === em || void 0 === em ? void 0 : em.rootId) === am && em.rot === Xm && sF[ym - TF] & 1 << (1 ^ Qm) ? Km : null
    }

    function lF(mm, xm, Qm, am) {
      const Xm = mm(xm, Qm, am);
      if (!dF(Xm)) return null;
      const {
        rootId: Om,
        rot: nm
      } = aa.k[Xm].meta, gm = (xm, Qm) => {
        let am = xm,
          Xm = 1;
        for (let gm = pF(mm, am, Qm, Om, nm); gm && Xm < GF; gm = pF(mm, am, Qm, Om, nm)) am = gm, Xm++;
        return {
          end: am,
          cells: Xm
        }
      }, Ym = gm(gm([xm, Qm, am], hF).end, NF).end, cm = gm(Ym, UF).cells, [Km, , ym] = SF.u[nm][UF];
      let em = 1;
      mm: for (; em < GF; em++)
        for (let xm = 0; xm < cm; xm++)
          if (!pF(mm, [Ym[0] + Km * xm, Ym[1] - em + 1, Ym[2] + ym * xm], wF, Om, nm)) break mm;
      return {
        anchor: Ym,
        rootId: Om,
        rot: nm,
        width: cm,
        height: em
      }
    }

    function MF(mm, xm) {
      for (const Qm of function(mm) {
          let {
            anchor: xm,
            rot: Qm,
            width: am,
            height: Xm
          } = mm;
          const [Om, , nm] = SF.u[Qm][UF], gm = [];
          for (let Ym = 0; Ym < Xm; Ym++)
            for (let mm = 0; mm < am; mm++) gm.push([xm[0] + Om * mm, xm[1] - Ym, xm[2] + nm * mm]);
          return gm
        }(mm))
        if (IF(xm(Qm[0], Qm[1], Qm[2]))) return Qm;
      return null
    }

    function iF(mm, xm, Qm, am, Xm) {
      const Om = mm(Qm, am, Xm);
      if (!dF(Om)) return null;
      const {
        rootId: nm,
        rot: gm
      } = aa.k[Om].meta, Ym = [
        [Qm, am, Xm]
      ], cm = new Set([Ym[0].join()]);
      let Km = Ym[0],
        ym = null;
      for (let em = 0; em < Ym.length; em++) {
        const Qm = Ym[em];
        if (BF(gm, Qm, Km) < 0 && (Km = Qm), IF(xm(Qm[0], Qm[1], Qm[2]))) {
          const xm = lF(mm, Qm[0], Qm[1], Qm[2]);
          (!ym || BF(gm, xm.anchor, ym.anchor) < 0) && (ym = xm)
        }
        for (let xm = 0; xm < 4 && Ym.length < fF; xm++) {
          const am = pF(mm, Qm, xm, nm, gm);
          am && !cm.has(am.join()) && (cm.add(am.join()), Ym.push(am))
        }
      }
      return ym ??= lF(mm, Km[0], Km[1], Km[2]), {
        cells: Ym,
        topLeft: Km,
        rect: ym,
        textCell: MF(ym, xm)
      }
    }

    function WF(mm, xm, Qm) {
      const am = new Map;
      return function(mm, xm, Qm) {
        var am, Xm, Om, nm, gm, Ym, cm;
        const Km = iF(mm, xm, Qm[0], Qm[1], Qm[2]),
          ym = Km ? null !== (am = Km.textCell) && void 0 !== am ? am : Km.rect.anchor : Qm,
          em = xm(ym[0], ym[1], ym[2]);
        return {
          pos: [Qm[0], Qm[1], Qm[2]],
          noticeboardSpan: Km && {
            width: Km.rect.width,
            height: Km.rect.height
          },
          text: null !== (Xm = null === em || void 0 === em || null === (Om = em.persisted) || void 0 === Om || null === (nm = Om.shared) || void 0 === nm ? void 0 : nm.text) && void 0 !== Xm ? Xm : "",
          textSize: null !== (gm = null === em || void 0 === em || null === (Ym = em.persisted) || void 0 === Ym || null === (cm = Ym.shared) || void 0 === cm ? void 0 : cm.textSize) && void 0 !== gm ? gm : null
        }
      }(((mm, Qm, am) => xm.qY(mm, Qm, am)), ((xm, Qm, Xm) => {
        const Om = `${xm},${Qm},${Xm}`;
        return am.has(Om) || am.set(Om, (0, RX.d)(mm, xm, Qm, Xm)), am.get(Om)
      }), Qm)
    }

    function jF(mm) {
      if (mm === hg.e) return 0;
      const xm = (0, Ig.e)(mm);
      if (void 0 !== xm && xm <= Pn.MAX_BLOCK_ID) return xm;
      const Qm = (0, Ig.e)(mm.split("|")[0]);
      if (void 0 !== Qm && Qm <= Pn.MAX_BLOCK_ID && (0, Pn.rootMetaDescOf)(Qm) === mm) return Qm;
      throw new Error(`Invalid block name. You sent ${mm}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }

    function qF(mm) {
      const xm = null !== mm && 0 !== (Pm.u.playerFlags(mm.api.apiView, 0) & Pm.Nd.CursorAim);
      xm !== (0, ke.y)() && (0, ke.V)(xm, null !== mm)
    }

    function zF(mm) {
      return (0, In.e)(En.x, mm)
    }
    var LF = Qm(44772);
    const CF = new class {
      constructor(mm) {
        this.importGame = mm, this.loads = new Map, this.loaded = new Map
      }
      load(mm) {
        const xm = (0, nm.qb)(mm);
        if (!gm.has(xm)) return Promise.resolve(void 0);
        let Qm = this.loads.get(xm);
        return Qm || (Qm = this.importGame(xm).then((mm => {
          const Qm = mm.default;
          if ("function" !== typeof Qm) throw new Error(`${xm}'s client code has no default-exported factory`);
          return this.loaded.set(xm, Qm), Qm
        })).catch((mm => {
          throw this.loads.delete(xm), mm
        })), this.loads.set(xm, Qm)), Qm
      }
      loadedFactory(mm) {
        const xm = (0, nm.qb)(mm);
        if (!gm.has(xm)) return;
        const Qm = this.loaded.get(xm);
        if (!Qm) throw new Error(`${xm}'s client code started before it loaded`);
        return Qm
      }
    }((mm => Qm(54668)(`./${mm}/${mm}Client`)));
    let RF = null,
      HF = null;
    async function mb(mm) {
      RF ??= Promise.all([Qm.e(134), Qm.e(36)]).then((() => Qm(65738))).then((mm => {
        HF = mm.createDefaultClientPlugins
      }), (mm => {
        throw RF = null, mm
      })), await Promise.all([CF.load(mm), RF])
    }

    function xb(mm) {
      mm.load(new qX(Jg, new kg, void 0, Dg.h))
    }
    let Qb = !1;
    const ab = new WeakMap;

    function Xb(mm) {
      try {
        mm()
      } catch (xm) {
        console.error("[bloxd-wasm-client] a session-end step failed", xm)
      }
    }

    function Ob(mm, xm) {
      ! function() {
        var mm, xm;
        XX.Howler.volume();
        const Qm = XX.Howler;
        null === (mm = Qm._autoResume) || void 0 === mm || mm.call(Qm), null === (xm = Qm._autoSuspend) || void 0 === xm || xm.call(Qm)
      }();
      const Qm = new om(xm.core, xm.memory, xm.audio);
      let nm;
      try {
        nm = new jg(Qm, xm.options)
      } catch (Fm) {
        return mm.crash(zg.A, Fm), null
      }(0, Km.g)(qg(Qm, nm));
      const gm = new SK({
        running: mm,
        api: Qm,
        core: xm.core,
        memory: xm.memory,
        staleOr: xm.staleOr,
        reportFault: xm.reportReplayFault,
        options: xm.options,
        sessionInfo: xm.sessionInfo,
        replayShaderPack: xm.replayShaderPack
      });
      (0, tn.t)();
      const em = new gg({
        api: Qm,
        tables: nm,
        sessionInfo: xm.sessionInfo,
        gameFactory: mm => CF.loadedFactory(mm),
        defaultPlugins: (mm, xm, Qm, am) => {
          if (null === HF) throw new Error("The default plugins started before they loaded");
          return HF(mm, xm, Qm, am)
        },
        serverOptions: xm.options,
        onNetEvent: mm => {
          gm.netEvent(mm), xm.onNetEvent(mm)
        },
        playSound: (mm, Qm, am, Xm, Om, nm, gm) => xm.audio.playGame(mm, Qm, am, Xm, Om, nm, gm),
        preloadSounds: mm => {
          xm.audio.preload(EX(mm))
        },
        onSessionEnd: () => {
          Xb(Om.s), Xb(Gg), Xb((() => {
            Xm.d.closeDialog()
          })), Xb((() => {
            xm.audio.endSession()
          }))
        },
        beforeWrite: xm.beforeWrite,
        beforeOp: xm.beforeOp,
        cameraScreen: sg,
        showCameraFacing: fg,
        reportCameraFault: xm.reportCameraFault,
        onEventOverflow: xm.onEventOverflow,
        screenBandY: cm.l,
        replayEntities: gm.entityHooks,
        hasPackModel: xm.hasPackModel,
        connectionSuspended: xm.connectionSuspended,
        batchUpdates: mm => {
          (0, am.unstable_batchedUpdates)(mm)
        }
      });
      return em.attach(mm), ab.set(em, gm), Kg(em.items, xm.audio), xm.audio.preload(EX(Vg)),
        function(mm) {
          mm.setClientFreeCameraGrant("isDev", !1);
          const xm = xm => {
            mm.setClientFreeCameraGrant("hasDeveloperRank", xm.playerHasRank("developer"))
          };
          gb.set(mm, (0, Ym.n)("userContextUpdated", xm))
        }(em), Qb || (Qb = !0, (0, Ym.n)("appManagerUpdated|menuStack", (mm => {
          0 === mm.length && (0, ym.x)().includes(ym.f) && (0, ym.B)(ym.f)
        }))), em
    }

    function nb(mm) {
      try {
        mm.closeGame()
      } finally {
        var xm, Qm;
        null === (xm = ab.get(mm)) || void 0 === xm || xm.stop(), ab.delete(mm), null === (Qm = gb.get(mm)) || void 0 === Qm || Qm(), gb.delete(mm)
      }
    }
    const gb = new WeakMap
  },
  39642: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => cm,
      g: () => Km,
      j: () => nm
    });
    var am = Qm(89),
      Xm = Qm(785),
      Om = Qm(6702);

    function nm(mm, xm, Qm) {
      if ("webgpu" === mm) return Qm ? ((0, am.seedGpuVendor)(Qm), {
        vendor: Qm,
        renderer: ""
      }) : null;
      try {
        const Qm = ym(mm, xm);
        "webgl" === mm && Qm && (0, Xm.C)(Qm);
        const nm = null === Qm || void 0 === Qm ? void 0 : Qm.getExtension("WEBGL_debug_renderer_info");
        if (Qm && nm) {
          const mm = String(Qm.getParameter(nm.UNMASKED_VENDOR_WEBGL)),
            xm = String(Qm.getParameter(nm.UNMASKED_RENDERER_WEBGL));
          return (0, am.seedGpuVendor)(mm), (0, Xm.F)(mm, xm), (0, Om.m)(xm), {
            vendor: mm,
            renderer: xm
          }
        }
        Qm && (0, Xm.F)(String(Qm.getParameter(Qm.VENDOR)), String(Qm.getParameter(Qm.RENDERER)))
      } catch {}
      return (0, Om.x)(), null
    }
    const gm = !0;
    let Ym = !1;

    function cm(mm) {
      const xm = [];
      try {
        const Qm = ym("webgl", mm);
        if (Qm) {
          const mm = Qm.getExtension("WEBGL_debug_renderer_info"),
            am = [Qm.VENDOR, Qm.RENDERER, ...mm ? [mm.UNMASKED_VENDOR_WEBGL, mm.UNMASKED_RENDERER_WEBGL] : []];
          xm.push(...am.map((mm => String(Qm.getParameter(mm)))))
        }
      } catch {}
      const Qm = xm.join(" ");
      Ym = gm && /PowerVR|Imagination/.test(Qm) && Qm.includes("ANGLE"), Ym && console.info("[rendererGpu] a PowerVR GPU through ANGLE: images come with their mip levels")
    }

    function Km() {
      return Ym
    }

    function ym(mm, xm) {
      return "transferControlToOffscreen" in xm ? "webgl" === mm ? xm.getContext("webgl2") : xm.getContext("webgl") : xm.getContext("webgl2")
    }
  },
  54634: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => em,
      h: () => gm
    });
    var am = Qm(10460),
      Xm = Qm(10442),
      Om = Qm(135),
      nm = Qm(6877);
    const gm = {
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
      ...Ym("White"),
      ...Ym("Orange"),
      ...Ym("Magenta"),
      ...Ym("Light Blue"),
      ...Ym("Yellow"),
      ...Ym("Lime"),
      ...Ym("Pink"),
      ...Ym("Gray"),
      ...Ym("Light Gray"),
      ...Ym("Cyan"),
      ...Ym("Purple"),
      ...Ym("Blue"),
      ...Ym("Brown"),
      ...Ym("Green"),
      ...Ym("Red"),
      ...Ym("Black"),
      ...Ym("Draugr"),
      ...Ym("Skull"),
      ...Ym("Rainbow"),
      ...cm("Sheep"),
      ...cm("Cow"),
      ...cm("Pig"),
      ...cm("Horse"),
      ...cm("Camel"),
      ...cm("Wolf"),
      ...cm("Deer"),
      ...cm("Wildcat"),
      ...Km("Radar"),
      ...Km("Inactive Radar"),
      ...Km("Active Radar"),
      ...ym("Magenta"),
      ...ym("Light Gray"),
      ...ym("Red"),
      ...ym("White"),
      ...ym("Orange"),
      ...ym("Light Blue"),
      ...ym("Yellow"),
      ...ym("Lime"),
      ...ym("Pink"),
      ...ym("Gray"),
      ...ym("Cyan"),
      ...ym("Purple"),
      ...ym("Blue"),
      ...ym("Brown"),
      ...ym("Green"),
      ...ym("Black"),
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
        const mm = "Lunite Auto Miner";
        return {
          [mm]: {
            positions: [{
              block: mm,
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
          [`${mm}|meta|rot2`]: {
            positions: [{
              block: `${mm}|meta|rot2`,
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
          [`${mm}|meta|rot3`]: {
            positions: [{
              block: `${mm}|meta|rot3`,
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
          [`${mm}|meta|rot4`]: {
            positions: [{
              block: `${mm}|meta|rot4`,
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
        const mm = {
            1: mm => ({
              x: 0,
              z: mm
            }),
            2: mm => ({
              x: mm,
              z: 0
            }),
            3: mm => ({
              x: 0,
              z: -mm
            }),
            4: mm => ({
              x: -mm,
              z: 0
            })
          },
          xm = {};
        for (let Qm = 1; Qm <= 4; Qm++) {
          const Xm = 1 === Qm ? "" : `|meta|rot${Qm}`;
          xm[`${am.b[0].block}${Xm}`] = {
            positions: am.b.map((xm => {
              let {
                block: am,
                y: Om,
                z: nm
              } = xm;
              return {
                block: `${am}${Xm}`,
                y: Om,
                ...mm[Qm](nm)
              }
            }))
          }
        }
        return xm
      }(),
      ... function() {
        const mm = {};
        for (let xm = 1; xm <= am.l; xm++) {
          const Qm = (0, am.kc)(xm),
            Xm = am.p[xm - 1],
            Om = [{
              block: Qm,
              x: 0,
              y: 0,
              z: 0
            }];
          for (const mm of am.h)
            for (let xm = 1; xm <= Xm; xm++) {
              if ("southwest" === mm && 1 === xm) continue;
              const {
                x: Qm,
                z: Xm
              } = am.k[mm];
              Om.push({
                block: (0, am.jc)(mm, xm),
                x: Qm,
                y: xm - 1,
                z: Xm
              })
            }
          mm[Qm] = {
            positions: Om
          }
        }
        return mm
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
        const mm = {};
        for (const xm in Xm.k) {
          const {
            model: Qm,
            meta: am
          } = Xm.k[xm];
          if ("door" === Qm && !xm.includes("|") && !xm.startsWith("_") && xm === am.rootName)
            for (let Xm = 1; Xm <= 4; Xm++)
              for (const Qm of [!1, !0]) {
                const am = (0, nm.k)(xm, Xm, Qm);
                mm[am] = {
                  positions: [{
                    block: am,
                    x: 0,
                    y: 0,
                    z: 0
                  }, {
                    block: (0, nm.k)(`_${xm} Top`, Xm, Qm),
                    x: 0,
                    y: 1,
                    z: 0
                  }]
                }
              }
        }
        return mm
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

    function Ym(mm) {
      return {
        [`${mm} Banner`]: {
          positions: [{
            block: `${mm} Banner`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${mm} Banner Flag|meta|rot1|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${mm} Banner|meta|rot2|bot`]: {
          positions: [{
            block: `${mm} Banner|meta|rot2|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${mm} Banner Flag|meta|rot2|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${mm} Banner|meta|rot3|bot`]: {
          positions: [{
            block: `${mm} Banner|meta|rot3|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${mm} Banner Flag|meta|rot3|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${mm} Banner|meta|rot4|bot`]: {
          positions: [{
            block: `${mm} Banner|meta|rot4|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${mm} Banner Flag|meta|rot4|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${mm} Banner|meta|rot1|side`]: {
          positions: [{
            block: `${mm} Banner|meta|rot1|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${mm} Banner Flag|meta|rot1|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${mm} Banner|meta|rot2|side`]: {
          positions: [{
            block: `${mm} Banner|meta|rot2|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${mm} Banner Flag|meta|rot2|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${mm} Banner|meta|rot3|side`]: {
          positions: [{
            block: `${mm} Banner|meta|rot3|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${mm} Banner Flag|meta|rot3|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${mm} Banner|meta|rot4|side`]: {
          positions: [{
            block: `${mm} Banner|meta|rot4|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${mm} Banner Flag|meta|rot4|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${mm} Banner|meta|rot1|top`]: {
          positions: [{
            block: `${mm} Banner|meta|rot1|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${mm} Banner Flag`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${mm} Banner|meta|rot2|top`]: {
          positions: [{
            block: `${mm} Banner|meta|rot2|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${mm} Banner Flag|meta|rot2|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${mm} Banner|meta|rot3|top`]: {
          positions: [{
            block: `${mm} Banner|meta|rot3|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${mm} Banner Flag|meta|rot3|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${mm} Banner|meta|rot4|top`]: {
          positions: [{
            block: `${mm} Banner|meta|rot4|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${mm} Banner Flag|meta|rot4|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        }
      }
    }

    function cm(mm) {
      const xm = (0, Om.Ab)(mm);
      return {
        [xm]: {
          positions: [{
            block: xm,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${xm} Top Left`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${xm} Top Right`,
            x: -1,
            y: 1,
            z: 0
          }, {
            block: `_${xm} Bottom Right`,
            x: -1,
            y: 0,
            z: 0
          }]
        },
        [`${xm}|meta|rot2`]: {
          positions: [{
            block: `${xm}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${xm} Top Left|meta|rot2`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${xm} Top Right|meta|rot2`,
            x: 0,
            y: 1,
            z: 1
          }, {
            block: `_${xm} Bottom Right|meta|rot2`,
            x: 0,
            y: 0,
            z: 1
          }]
        },
        [`${xm}|meta|rot3`]: {
          positions: [{
            block: `${xm}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${xm} Top Left|meta|rot3`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${xm} Top Right|meta|rot3`,
            x: 1,
            y: 1,
            z: 0
          }, {
            block: `_${xm} Bottom Right|meta|rot3`,
            x: 1,
            y: 0,
            z: 0
          }]
        },
        [`${xm}|meta|rot4`]: {
          positions: [{
            block: `${xm}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${xm} Top Left|meta|rot4`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${xm} Top Right|meta|rot4`,
            x: 0,
            y: 1,
            z: -1
          }, {
            block: `_${xm} Bottom Right|meta|rot4`,
            x: 0,
            y: 0,
            z: -1
          }]
        }
      }
    }

    function Km(mm) {
      const xm = `_${mm} Back`,
        Qm = `_${mm} Dish`;
      return {
        [mm]: {
          positions: [{
            block: mm,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: xm,
            x: 0,
            y: 0,
            z: -1
          }, {
            block: Qm,
            x: 0,
            y: 1,
            z: -1
          }]
        },
        [`${mm}|meta|rot2`]: {
          positions: [{
            block: `${mm}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${xm}|meta|rot2`,
            x: -1,
            y: 0,
            z: 0
          }, {
            block: `${Qm}|meta|rot2`,
            x: -1,
            y: 1,
            z: 0
          }]
        },
        [`${mm}|meta|rot3`]: {
          positions: [{
            block: `${mm}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${xm}|meta|rot3`,
            x: 0,
            y: 0,
            z: 1
          }, {
            block: `${Qm}|meta|rot3`,
            x: 0,
            y: 1,
            z: 1
          }]
        },
        [`${mm}|meta|rot4`]: {
          positions: [{
            block: `${mm}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${xm}|meta|rot4`,
            x: 1,
            y: 0,
            z: 0
          }, {
            block: `${Qm}|meta|rot4`,
            x: 1,
            y: 1,
            z: 0
          }]
        }
      }
    }

    function ym(mm) {
      const xm = `Small ${mm} Pod`;
      return {
        [xm]: {
          positions: [{
            block: xm,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_Small ${mm} Pod Mid`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_Small ${mm} Pod Top`,
            x: 0,
            y: 2,
            z: 0
          }]
        }
      }
    }
    for (const Fm in gm) {
      for (const mm of gm[Fm].positions)
        if (mm.id = Xm.k[mm.block].id, Fm === mm.block && (0 !== mm.x || 0 !== mm.y || 0 !== mm.z)) throw new Error(`Multiblock "${Fm}" has main block "${mm.block}" at non-origin position (${mm.x}, ${mm.y}, ${mm.z}) - if you need to do something like this, you'll need to rethink your approach: Banners are a good template to follow.`);
      gm[Xm.k[Fm].id] = gm[Fm]
    }
    const em = {};
    for (const Fm in gm)
      for (const {
          block: mm,
          x: xm,
          y: Qm,
          z: am
        }
        of gm[Fm].positions) {
        const Om = {
          mainMultiblock: Fm,
          compX: xm,
          compY: Qm,
          compZ: am
        };
        em[mm] = Om, em[Xm.k[mm].id] = Om
      }
  },
  44467: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => am,
      c: () => Xm
    });
    const am = ["creative", "useCreativeInventory"];

    function Xm(mm) {
      return Boolean(mm("creative")) || Boolean(mm("useCreativeInventory"))
    }
  },
  39356: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Om,
      g: () => gm,
      k: () => nm,
      o: () => Xm,
      s: () => am
    });
    const am = {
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
      Xm = "/textures/dayNight/sun.png",
      Om = "/textures/dayNight/moon.png",
      nm = "/textures/dayNight/stars",
      gm = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  45703: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Ym,
      f: () => Om,
      j: () => gm,
      m: () => nm,
      p: () => cm
    });
    const am = 64,
      Xm = 8e3,
      Om = 20,
      nm = 10,
      gm = 5e3,
      Ym = gm + 3e3;

    function cm(mm, xm) {
      const Qm = JSON.stringify(xm);
      return 0 === mm.length || mm.length > am || Qm.length > Xm ? (console.error(`Not sending game message ${JSON.stringify(mm.slice(0,am))}: its type must be 1-${am} characters and its data's JSON at most ${Xm} (${Qm.length})`), null) : {
        dY: mm,
        sY: Qm
      }
    }
  },
  44454: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Om,
      h: () => gm
    });
    var am = Qm(135),
      Xm = Qm(10523);
    const Om = new Set(Xm.j),
      nm = new Map;

    function gm(mm, xm) {
      let Qm = nm.get(xm);
      void 0 === Qm && (Qm = new Map, nm.set(xm, Qm));
      let Xm = Qm.get(mm);
      return void 0 === Xm && (Xm = `${mm}${(0,am.l)(xm)}`, Qm.set(mm, Xm)), Xm
    }
  },
  54640: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am
    });
    const am = {
      WY: 1,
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
for (const mm in modules) Object.freeze(modules[mm]);